"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { getPageForgeCollections } from "@internal/lib/services/pageforge-collections";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import {
  pageForgeCollectionKindSchema,
  pageForgeIdSchema,
  pageForgeSlugSchema,
} from "@internal/types";

import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";
import { collectionsPath } from "@/lib/pageforge/routes";

const revision = z.coerce.number().int().min(0);
const field = (form: FormData, name: string) => z.string().parse(form.get(name));

function failure(error: unknown) {
  if (error instanceof z.ZodError) return "invalid";
  if (error instanceof PageForgePersistenceError) {
    if (error.code === "P0002") notFound();
    if (error.code === "40001") return "stale";
    if (error.code === "23505") return "duplicate";
    if (error.code === "PFG01") return "capacity";
    if (error.code === "PFG02") return "paused";
    if (error.code === "22023") return "invalid";
  }
  throw error;
}

export async function saveCollection(siteId: string, selected: string | undefined, form: FormData) {
  await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  let slug: string;
  try {
    slug = pageForgeSlugSchema.parse(selected ?? form.get("slug"));
    await (await getPageForgeCollections()).save(id, slug, revision.parse(form.get("revision")), {
      kind: pageForgeCollectionKindSchema.parse(form.get("kind")),
      pageIds: z.array(pageForgeIdSchema).parse(form.getAll("page")),
      title: field(form, "title"),
    });
  } catch (error) {
    redirect(collectionsPath(id, selected, undefined, failure(error)));
  }
  redirect(collectionsPath(id, slug, undefined, "saved"));
}

export async function saveCollectionEntry(
  siteId: string,
  collection: string,
  selected: string | undefined,
  form: FormData,
) {
  await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  let slug: string;
  try {
    slug = pageForgeSlugSchema.parse(selected ?? form.get("slug"));
    const availability = form.get("availability");
    const amount = form.get("amount");
    await (await getPageForgeCollections()).saveEntry(
      id,
      collection,
      slug,
      revision.parse(form.get("revision")),
      {
        availability:
          availability === null
            ? undefined
            : z.enum(["available", "unavailable", "inquiry"]).parse(availability),
        body: field(form, "body"),
        byline: form.has("byline") ? field(form, "byline") : undefined,
        location: form.has("location") ? field(form, "location") : undefined,
        price: amount
          ? {
              amount: z.coerce.number().parse(amount),
              currency: z.enum(["EUR", "GBP", "USD", "TRY"]).parse(form.get("currency")),
            }
          : undefined,
        status: z.enum(["draft", "published", "withdrawn"]).parse(form.get("status")),
        summary: field(form, "summary"),
        tags: Array.from(
          new Set(
            field(form, "tags")
              .toLowerCase()
              .split(/[\s,]+/)
              .filter(Boolean),
          ),
        ),
        title: field(form, "title"),
      },
    );
  } catch (error) {
    redirect(collectionsPath(id, collection, selected, failure(error)));
  }
  redirect(collectionsPath(id, collection, slug, "saved"));
}
