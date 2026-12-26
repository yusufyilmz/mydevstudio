import { isDeepStrictEqual } from "node:util";

import { z } from "zod";

import {
  type PageForgeBuilderKey,
  type PageForgeBuilderWrite,
  type PageForgeDraft,
  type PageForgePageContent,
  type PageForgePageScope,
  type PageForgeSettings,
  type PageForgeTemplateRecord,
  pageForgeAuthoringSlugSchema,
  pageForgeBuilderKeySchema,
  pageForgeBuilderRecordSchema,
  pageForgeBuilderSnapshotSchema,
  pageForgeBuilderWriteSchema,
  pageForgeHandleSchema,
  pageForgeIdSchema,
  pageForgePageContentSchema,
  pageForgePageDocumentReaderSchema,
  pageForgePageReaderSchema,
  pageForgeSettingsSchema,
  pageForgeTransferDraftSchema,
  pageForgeUsageSchema,
} from "@internal/types";
import { type PageForgePageDraft, pageForgePageDraftSchema } from "@internal/types/page";
import type { Json, SupabaseDbClient } from "@internal/types/supabase";

import { PageForgePersistenceError } from "./errors";

type StartingDesign = {
  design: PageForgePageDraft;
  selection: { layout: string; sections: string[] };
};

const templateKind = z.enum(["group-template", "section-template", "page-template"]);
const revisionSchema = z.strictObject({ revision: z.number().int().positive() });

export class PageForgeDraftRepository {
  constructor(
    private readonly client: SupabaseDbClient,
    private readonly ownerId: string,
  ) {}

  async listPresets(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_list_presets", {
      target_site: pageForgeIdSchema.parse(siteId),
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return z
      .array(
        revisionSchema.extend({
          definitionId: pageForgeIdSchema.optional(),
          id: pageForgeIdSchema,
          kind: templateKind,
          name: z.string().trim().min(1).max(120),
          sourcePageId: pageForgeIdSchema.optional(),
        }),
      )
      .parse(data);
  }

  async manageDefinition(
    input: PageForgeBuilderKey & { pageId: string; expectedRevision: number },
    record: PageForgeTemplateRecord | null,
  ) {
    const { siteId, pageId, recordId, kind, expectedRevision } = input;
    const payload = record && pageForgeBuilderRecordSchema.parse(record);
    if (payload && payload.kind !== kind) throw new PageForgePersistenceError("22023");
    const { data, error } = await this.client.rpc("pageforge_manage_definition", {
      expected_revision: z.number().int().nonnegative().parse(expectedRevision),
      payload: payload as Json,
      record_kind: templateKind.parse(kind),
      target_id: pageForgeIdSchema.parse(recordId),
      target_page: pageForgeIdSchema.parse(pageId),
      target_site: pageForgeIdSchema.parse(siteId),
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return revisionSchema.shape.revision.parse(data);
  }

  async readBuilderRecord(input: PageForgeBuilderKey) {
    const key = pageForgeBuilderKeySchema.parse(input);
    const { data, error } = await this.client.rpc("pageforge_read_builder_record", {
      record_kind: key.kind,
      target_id: key.recordId,
      target_site: key.siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    if (data === null) return null;
    const result = pageForgeBuilderSnapshotSchema.parse(data);
    if (result.record.kind !== key.kind) throw new PageForgePersistenceError("22023");
    return result;
  }

  async saveBuilderRecord(input: PageForgeBuilderWrite) {
    const write = pageForgeBuilderWriteSchema.parse(input);
    const key = { kind: write.record.kind, recordId: write.recordId, siteId: write.siteId };
    // A client from an older deployment must be able to read the record it replaces.
    // The RPC still checks the revision atomically under the owner lock.
    let current = write.expectedRevision > 0 ? await this.readBuilderRecord(key) : null;
    if ((current?.revision ?? 0) === write.expectedRevision) {
      const { data, error } = await this.client.rpc("pageforge_save_builder_record", {
        base_page_revision: write.basePageRevision,
        expected_revision: write.expectedRevision,
        payload: write.record,
        target_id: write.recordId,
        target_site: write.siteId,
      });
      if (!error) return revisionSchema.shape.revision.parse(data);
      if (error.code !== "40001" || key.kind !== "page")
        throw new PageForgePersistenceError(error.code);
      // Another copy of this request may have committed between the read and write.
      current = await this.readBuilderRecord(key);
    }
    // A lost response is recoverable only for the exact next page snapshot.
    // Never reapply the write against a newer revision, even if an undo restored its content.
    if (
      key.kind === "page" &&
      current?.revision === write.expectedRevision + 1 &&
      current.basePageRevision === write.basePageRevision &&
      // The RPC drops undefined settings and JSONB can reorder object keys.
      isDeepStrictEqual(current.record, JSON.parse(JSON.stringify(write.record)))
    ) {
      const source = await this.loadPage({ pageId: key.recordId, siteId: key.siteId });
      if (source?.revision === write.basePageRevision) return current.revision;
    }
    throw new PageForgePersistenceError("40001");
  }

  /** Saves a page's first design and records its sections as unedited sample content. */
  async saveStarterDesign(input: PageForgeBuilderWrite) {
    const write = pageForgeBuilderWriteSchema.parse(input);
    if (write.record.kind !== "page" || write.basePageRevision === null)
      throw new PageForgePersistenceError("22023");
    const { data, error } = await this.client.rpc("pageforge_save_starter_design", {
      base_page_revision: write.basePageRevision,
      payload: write.record,
      target_page: write.recordId,
      target_site: write.siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return revisionSchema.shape.revision.parse(data);
  }

  async usage(siteId?: string) {
    const { data, error } = await this.client.rpc("pageforge_usage", { target_site: siteId });
    if (error) throw new PageForgePersistenceError(error.code);
    return data ? pageForgeUsageSchema.parse(data) : null;
  }

  async restorePage(siteId: string, pageId: string) {
    const { data, error } = await this.client.rpc("pageforge_restore_draft_page", {
      target_page: pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  private async allocate(requestId: string, operation: string, input: Json, draft?: Json) {
    const { data, error } = await this.client.rpc("pageforge_allocate", {
      input,
      operation,
      request_id: requestId,
      template_draft: draft,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async createSite(handle: string, settings: PageForgeSettings, requestId?: string) {
    const decoded = pageForgeSettingsSchema.parse(settings);
    if (decoded.homePageId || decoded.navigation.length)
      throw new PageForgePersistenceError("22023");
    if (requestId)
      return this.allocate(requestId, "site", {
        handle: pageForgeHandleSchema.parse(handle),
        settings: decoded,
      });
    const { data, error } = await this.client
      .from("sites")
      .insert({
        handle: pageForgeHandleSchema.parse(handle),
        owner_id: this.ownerId,
        settings: decoded,
      })
      .select("id")
      .single();
    if (error) throw new PageForgePersistenceError(error.code);
    return data.id;
  }

  async createFirstPage(
    title: string,
    slug: string,
    language: string,
    requestId: string,
    start?: StartingDesign,
  ) {
    const settings = pageForgeSettingsSchema.parse({
      homePageId: null,
      language,
      navigation: [],
      schemaVersion: 1,
      theme: "system",
      title,
    });
    const pageId = await this.allocate(
      requestId,
      start ? "first-design" : "first-page",
      {
        ...(start && { selection: start.selection }),
        settings,
        slug: pageForgeAuthoringSlugSchema.parse(slug),
        title: settings.title,
      },
      start && pageForgePageDraftSchema.parse(start.design),
    );
    const { data, error } = await this.client
      .from("site_pages")
      .select("site_id")
      .eq("id", pageId)
      .eq("owner_id", this.ownerId)
      .single();
    if (error) throw new PageForgePersistenceError(error.code);
    return { pageId, siteId: data.site_id };
  }

  async createTitledPage(
    siteId: string,
    title: string,
    slug: string,
    requestId: string,
    start?: StartingDesign,
    exactSlug = false,
  ) {
    return this.allocate(
      requestId,
      // Older databases silently suffix an occupied slug in titled-page.
      start ? "titled-design" : exactSlug ? "titled-path" : "titled-page",
      {
        ...(start && { selection: start.selection }),
        ...(exactSlug && { exactSlug }),
        site: siteId,
        slug: pageForgeAuthoringSlugSchema.parse(slug),
        title,
      },
      start && pageForgePageDraftSchema.parse(start.design),
    );
  }

  async claimHandle(siteId: string, handle: string) {
    const { data, error } = await this.client
      .from("sites")
      .update({ handle: pageForgeHandleSchema.parse(handle) })
      .eq("id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .select("id")
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    if (!data) throw new PageForgePersistenceError("P0002");
  }

  async applyTemplate(
    key: string,
    handle: string | undefined,
    template: z.input<typeof pageForgeTransferDraftSchema>,
    siteId?: string,
    request?: { id: string; selection: Json },
  ) {
    const { pages, settings, builderTheme, resources } =
      pageForgeTransferDraftSchema.parse(template);
    const targetHandle = handle === undefined ? null : pageForgeHandleSchema.parse(handle);
    if (resources || builderTheme || pages.some((page) => page.design)) {
      if (!request || siteId || key !== (resources ? "site-import@3" : "site-import@2"))
        throw new PageForgePersistenceError("22023");
      return this.allocate(
        request.id,
        resources ? "import-bundle" : "import-design",
        { handle: targetHandle, selection: request.selection },
        { builderTheme, pages, settings, ...(resources && { resources }) },
      );
    }
    if (request)
      return this.allocate(
        request.id,
        "template",
        { handle: targetHandle, key, selection: request.selection, site: siteId },
        { pages, settings },
      );
    const { data, error } = await this.client.rpc("pageforge_apply_template", {
      site_settings: settings,
      target_handle: targetHandle ?? "",
      target_site: siteId,
      template_key: key,
      template_pages: pages,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async readSite(siteId: string) {
    const { data, error } = await this.client
      .from("sites")
      .select("id, handle, settings")
      .eq("id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    return (
      data && {
        ...data,
        handle: z.string().nullable().parse(data.handle),
        settings: pageForgeSettingsSchema.parse(data.settings),
      }
    );
  }

  async updateSiteSettings(
    siteId: string,
    settings: PageForgeSettings,
    expected?: PageForgeSettings,
  ) {
    const decoded = pageForgeSettingsSchema.parse(settings);
    if (new Set(decoded.navigation).size !== decoded.navigation.length) {
      throw new PageForgePersistenceError("22023");
    }
    const ids = new Set(decoded.navigation);
    if (decoded.homePageId) ids.add(decoded.homePageId);
    if (ids.size) {
      const pages = await this.client
        .from("site_pages")
        .select("id")
        .eq("site_id", siteId)
        .eq("owner_id", this.ownerId)
        .is("archived_at", null)
        .in("id", [...ids]);
      if (pages.error) throw new PageForgePersistenceError(pages.error.code);
      if (pages.data.length !== ids.size) throw new PageForgePersistenceError("22023");
    }
    const query = this.client
      .from("sites")
      .update({ settings: decoded })
      .eq("id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null);
    // Compare the entire JSONB value in the write to preserve concurrent settings changes.
    if (expected) query.eq("settings", JSON.stringify(expected));
    const { data, error } = await query.select("id").maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    if (!data) throw new PageForgePersistenceError(expected ? "40001" : "P0002");
    return decoded;
  }

  async listSites() {
    const { data, error } = await this.client
      .from("sites")
      .select("id, handle, settings, active_release_id")
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .order("handle");
    if (error) throw new PageForgePersistenceError(error.code);
    return data.map((site) => ({
      handle: z.string().nullable().parse(site.handle),
      id: site.id,
      published: !!site.active_release_id,
      settings: pageForgeSettingsSchema.parse(site.settings),
    }));
  }

  async listPages(siteId: string, archived = false) {
    const query = this.client
      .from("site_pages")
      .select("id, slug, document")
      .eq("site_id", siteId)
      .eq("owner_id", this.ownerId)
      .order("slug");
    const { data, error } = await (archived
      ? query.not("archived_at", "is", null)
      : query.is("archived_at", null));
    if (error) throw new PageForgePersistenceError(error.code);
    return data.map(({ id, slug, document }) => ({
      id,
      slug,
      title: pageForgePageDocumentReaderSchema.parse(document).title,
    }));
  }

  async managePage(
    siteId: string,
    operation: "create" | "rename" | "duplicate" | "archive",
    options: {
      pageId?: string;
      title?: string;
      slug?: string;
      replacementHome?: string;
      expectedRevision?: number;
      expectedBuilderRevision?: number;
      requestId?: string;
    },
  ) {
    const slug =
      options.slug === undefined ? undefined : pageForgeAuthoringSlugSchema.parse(options.slug);
    const title =
      options.title === undefined
        ? undefined
        : z.string().trim().min(1).max(120).parse(options.title);
    if (options.requestId && (operation === "create" || operation === "duplicate")) {
      const allocation = operation === "duplicate" ? "duplicate-page" : operation;
      return this.allocate(options.requestId, allocation, {
        page: options.pageId,
        site: siteId,
        slug,
        title,
      });
    }
    if (options.expectedRevision !== undefined) {
      if (!options.pageId || !(operation === "rename" || operation === "archive"))
        throw new PageForgePersistenceError("22023");
      const change = {
        expected_revision: options.expectedRevision,
        operation,
        page_slug: slug,
        page_title: title,
        target_page: options.pageId,
        target_site: siteId,
      };
      const { data, error } =
        options.expectedBuilderRevision === undefined
          ? await this.client.rpc("reviewed_site_page_change", change)
          : await this.client.rpc("reviewed_builder_page_change", {
              ...change,
              expected_builder_revision: options.expectedBuilderRevision,
            });
      if (error) throw new PageForgePersistenceError(error.code);
      return data;
    }
    const { data, error } = await this.client.rpc("manage_site_page", {
      operation,
      page_slug: slug,
      page_title: title,
      replacement_home: options.replacementHome,
      target_page: options.pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  private async loadPage({ siteId, pageId }: PageForgePageScope) {
    const { data, error } = await this.client
      .from("site_pages")
      .select("slug, revision, document, sites!inner(archived_at), site_sections(id, document)")
      .eq("id", pageId)
      .eq("site_id", siteId)
      .eq("owner_id", this.ownerId)
      .is("archived_at", null)
      .is("sites.archived_at", null)
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    if (!data) return null;
    return {
      content: { document: data.document, sections: data.site_sections },
      revision: data.revision,
      slug: data.slug,
    };
  }

  /** Read both generations for owner preview. Only readPage may feed the v1 edit service. */
  async readPreview(scope: PageForgePageScope) {
    const row = await this.loadPage(scope);
    if (!row) return null;
    return { ...row, content: pageForgePageReaderSchema.parse(row.content) };
  }

  async readPage(scope: PageForgePageScope): Promise<PageForgeDraft | null> {
    const row = await this.loadPage(scope);
    if (!row) return null;
    return {
      ...pageForgePageContentSchema.parse(row.content),
      revision: row.revision,
      slug: row.slug,
    };
  }

  async readRequest({ siteId, pageId }: PageForgePageScope, requestId: string) {
    const { data, error } = await this.client
      .from("site_page_revisions")
      .select("request, revision")
      .eq("site_id", siteId)
      .eq("page_id", pageId)
      .eq("owner_id", this.ownerId)
      .eq("request_id", requestId)
      .maybeSingle();
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }

  async savePage(
    { siteId, pageId }: PageForgePageScope,
    expectedRevision: number,
    requestId: string,
    request: Json,
    content: PageForgePageContent,
  ) {
    const { data, error } = await this.client.rpc("save_site_page", {
      edit_request: request,
      edit_request_id: requestId,
      expected_revision: expectedRevision,
      next_document: content.document,
      next_sections: content.sections,
      target_page: pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return revisionSchema.parse(data);
  }
}
