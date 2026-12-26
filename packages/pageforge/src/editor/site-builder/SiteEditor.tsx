import { getMessages, type Locale } from "@internal/config/i18n";
import type { PageForgeReview, PageForgeSettings, PageForgeUsage } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import {
  Archive,
  ChevronRight,
  Copy,
  Download,
  Globe,
  Languages,
  Layers,
  LayoutGrid,
  Link2,
  PanelsTopLeft,
  Pencil,
  Plus,
  Sparkles,
} from "@mystudio/ui/icons";
import { Input } from "@mystudio/ui/input";
import { Label } from "@mystudio/ui/label";
import { SelectField, SelectGroup, SelectItem, SelectLabel } from "@mystudio/ui/select";
import { TextField } from "@mystudio/ui/text-field";

import { pageForgeStarters, pageForgeTemplateKey } from "../../catalog/templates/templates";
import { SiteHandleField, SiteNameField } from "../shared/SiteFields";
import { NavigationEditor } from "./NavigationEditor";
import { SiteBuilder } from "./SiteBuilder";
import type { SiteLookActions } from "./SiteLookAssistant";
import type { SaveSiteTheme } from "./SiteThemeComparison";
import { SiteMode } from "./SiteTools";
import { sitePanel } from "./styles";

type Site = { id: string; handle: string | null; settings: PageForgeSettings };
type Page = { previewUrl?: string; id: string; title: string; slug: string };
type Manage = (
  operation: "create" | "rename" | "duplicate" | "archive",
  id: string | undefined,
  form: FormData,
) => Promise<void>;

const field = "grid gap-xs";

export function FormError({ error, locale = "en" }: { error?: string; locale?: Locale }) {
  const labels = getMessages(locale).studio.sites;
  const messages: Record<string, string> = {
    archive:
      "Select a valid replacement for Home and remove any links from other pages to the page you want to archive.",
    capacity:
      "Your plan limit has been reached. Existing drafts remain editable. Free a slot or change your plan.",
    copyUnavailable: labels.copyUnavailable,
    duplicate: "That handle or page slug is already taken.",
    invalid: "Check the required fields, slug, language code, and page selections.",
    invalidHandle: labels.invalidHandle,
    paused: "PageForge changes are temporarily paused. Your saved drafts are still available.",
    reserved: labels.reserved,
  };
  return error && Object.hasOwn(messages, error) ? <p role="alert">{messages[error]}</p> : null;
}

function PageAction({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details>
      <summary>
        {icon}
        <span>{title}</span>
        <ChevronRight />
      </summary>
      {children}
    </details>
  );
}

function PageFields({ title, slug }: { title?: string; slug?: string }) {
  return (
    <div className="grid gap-sm">
      <TextField defaultValue={title} label="Page name" maxLength={120} name="title" required />
      <TextField
        autoCapitalize="none"
        defaultValue={slug}
        label="Page slug"
        maxLength={64}
        name="slug"
        pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
        required
      />
    </div>
  );
}

function releaseLabel(id: string, pages: PageForgeReview["livePages"], locale: Locale) {
  if (!pages) return undefined;
  const labels = getMessages(locale).studio.sites;
  const live = pages.find((item) => item.id === id);
  if (!live) return labels.draftOnly;
  return live.changed ? labels.liveEdited : labels.published;
}

export function SiteEditor({
  links,
  archived,
  restore,
  site,
  usage,
  pages,
  error,
  save,
  saveTheme,
  lookAssistant,
  manage,
  addTemplate,
  images,
  customDomains,
  claimHandle,
  handleSaved,
  settingsSaved,
  livePages,
  locale,
}: {
  links: {
    sites: string;
    create: string;
    release: string;
    collections: string;
    apps: string;
    assistant?: string;
    languages: string;
    domains: string;
    export: string;
    audience?: (id: string) => string;
    page: (id: string) => string;
    preview: (id: string) => string;
  };
  archived: Page[];
  claimHandle?: (form: FormData) => Promise<void>;
  handleSaved?: boolean;
  settingsSaved?: boolean;
  livePages?: PageForgeReview["livePages"];
  locale?: Locale;
  customDomains?: boolean;
  restore: (id: string) => Promise<void>;
  site: Site;
  usage: PageForgeUsage | null;
  pages: Page[];
  error?: string;
  save: (form: FormData) => Promise<void>;
  saveTheme?: SaveSiteTheme;
  lookAssistant?: SiteLookActions;
  manage: Manage;
  addTemplate: (form: FormData) => Promise<void>;
  images?: React.ReactNode;
}) {
  const { settings, handle } = site;
  const firstTemplate = pageForgeStarters.find((starter) => starter.pages.length);
  const defaultTemplate =
    firstTemplate && `${pageForgeTemplateKey(firstTemplate)}/${firstTemplate.pages[0]?.key}`;
  const ordered = [...pages].sort(
    (a, b) => Number(b.id === settings.homePageId) - Number(a.id === settings.homePageId),
  );
  return (
    <SiteBuilder
      add={
        <>
          <Button href={links.create} variant="outline">
            <Plus />
            New blank page
          </Button>
          <PageAction icon={<Link2 />} title="Create a page with a custom URL">
            <form action={manage.bind(null, "create", undefined)} data-new-page="">
              <Input name="requestId" type="hidden" value={crypto.randomUUID()} />
              <PageFields />
              <div>
                <Button type="submit">Create page</Button>
              </div>
            </form>
          </PageAction>
          <PageAction icon={<PanelsTopLeft />} title="Add a page from a template">
            <form action={addTemplate} className="grid gap-sm pt-sm">
              <Input name="requestId" type="hidden" value={crypto.randomUUID()} />
              <Label className={field}>
                Page template
                <SelectField defaultValue={defaultTemplate} name="page">
                  {pageForgeStarters.map((starter) => (
                    <SelectGroup key={starter.id}>
                      <SelectLabel>{starter.label}</SelectLabel>
                      {starter.pages.map((item) => (
                        <SelectItem
                          key={item.key}
                          value={`${pageForgeTemplateKey(starter)}/${item.key}`}
                        >
                          {item.document.title}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectField>
              </Label>
              <TextField label="New page slug" maxLength={64} name="slug" required />
              <div>
                <Button type="submit" variant="outline">
                  Apply page template
                </Button>
              </div>
            </form>
          </PageAction>
        </>
      }
      archived={
        archived.length > 0 && (
          <section className={sitePanel}>
            <h2 className="text-xl font-semibold">Archived pages</h2>
            <ul className="grid gap-xs">
              {archived.map((page) => (
                <li className="flex flex-wrap items-center justify-between" key={page.id}>
                  <span>{page.title}</span>
                  <form action={restore.bind(null, page.id)}>
                    <Button type="submit" variant="outline">
                      Restore {page.title}
                    </Button>
                  </form>
                </li>
              ))}
            </ul>
          </section>
        )
      }
      error={<FormError error={error} locale={locale} />}
      handle={handle}
      homePageId={settings.homePageId}
      images={images}
      initial={{ ...settings.appearance, mode: settings.theme }}
      key={site.id}
      links={{ create: links.create, release: links.release, sites: links.sites }}
      lookAssistant={lookAssistant}
      more={
        <>
          <nav aria-label="Site tools">
            {[
              ...(links.assistant
                ? [
                    {
                      href: links.assistant,
                      icon: <Sparkles />,
                      label: getMessages(locale ?? "en").studio.sites.assistant,
                    },
                  ]
                : []),
              { href: links.collections, icon: <Layers />, label: "Collections" },
              { href: links.apps, icon: <LayoutGrid />, label: "App pages" },
              { href: links.languages, icon: <Languages />, label: "Languages" },
              ...(customDomains && handle
                ? [{ href: links.domains, icon: <Globe />, label: "Custom domain" }]
                : []),
            ].map(({ href, icon, label }) => (
              <Button href={href} key={label} variant="outline">
                {icon}
                {label}
                <ChevronRight />
              </Button>
            ))}
          </nav>
          <section className={sitePanel}>
            <h2 className="text-xl font-semibold">Export site</h2>
            <Button className="w-fit" href={links.export} variant="outline">
              <Download />
              Download configuration
            </Button>
            <p className="text-sm text-muted-foreground">
              Configuration leaves out private content. Content files can include unpublished work.
              Keep them private. Maximum file size is 3.9 MB.
            </p>
            <form action={links.export} className="grid gap-sm" method="post">
              <Label className="flex items-center gap-sm">
                <input name="includeContent" required type="checkbox" value="yes" />
                Include authored text, links, referenced images and all collections, including draft
                and withdrawn entries
              </Label>
              <Button className="w-fit" type="submit" variant="outline">
                <Download />
                Download with content
              </Button>
            </form>
          </section>
        </>
      }
      pages={ordered.map((page) => ({
        href: links.page(page.id),
        id: page.id,
        options: (
          <>
            {links.audience && (
              <Button href={links.audience(page.id)} variant="outline">
                {getMessages(locale ?? "en").pages.audience.access}
              </Button>
            )}
            <PageManagement manage={manage} page={page} pages={pages} site={site} />
          </>
        ),
        previewUrl: page.previewUrl ?? links.preview(page.id),
        releaseLabel: releaseLabel(page.id, livePages, locale ?? "en"),
        slug: page.slug,
        title: page.title,
      }))}
      saveTheme={saveTheme}
      settings={
        <>
          {claimHandle && (
            <section className={sitePanel} id="public-handle">
              <h2 className="text-xl font-semibold">Public address</h2>
              <p>
                Choose the site handle before publishing. Previous handles continue to lead to the
                same site.
              </p>
              {handleSaved && <p role="status">Public address saved.</p>}
              <form action={claimHandle} className="grid max-w-md gap-sm">
                <SiteHandleField
                  defaultValue={handle ?? ""}
                  pattern="[A-Za-z0-9]+(-[A-Za-z0-9]+)*"
                />
                <Button className="w-fit" type="submit">
                  Save handle
                </Button>
              </form>
            </section>
          )}
          <section className={sitePanel} id="settings">
            <h2 className="font-semibold">Site details</h2>
            {settingsSaved && (
              <p role="status">{getMessages(locale ?? "en").studio.sites.settingsSaved}</p>
            )}
            <form action={save} className="grid gap-md" id="site-settings">
              <SiteNameField defaultValue={settings.title} />
              <div className="grid gap-md">
                <SiteMode />
                <TextField
                  defaultValue={settings.language ?? "en"}
                  label="Language code"
                  maxLength={35}
                  name="language"
                  placeholder="en, tr, or es"
                  required
                />
              </div>
              <Label className={field}>
                Homepage
                <SelectField
                  defaultValue={settings.homePageId ?? ""}
                  name="homePageId"
                  placeholder="No homepage"
                  required={pages.length > 0}
                >
                  {pages.map((page) => (
                    <SelectItem key={page.id} value={page.id}>
                      {page.title}
                    </SelectItem>
                  ))}
                </SelectField>
              </Label>
              <NavigationEditor
                key={settings.navigation.join(",")}
                pages={pages}
                selected={settings.navigation}
              />
              <TextField
                defaultValue={settings.footer}
                label="Footer"
                maxLength={300}
                name="footer"
                textarea
              />
              <div>
                <Button type="submit">Save site settings</Button>
              </div>
            </form>
          </section>
          {usage && (
            <p>
              {usage.pages.used} of {usage.pages.limit} page slots used · {usage.images.used} of{" "}
              {usage.images.limit} images · {(usage.storage.used / 1_000_000).toFixed(1)} of{" "}
              {usage.storage.limit / 1_000_000} MB stored
            </p>
          )}
        </>
      }
      title={settings.title}
    />
  );
}

function PageManagement({
  site,
  page,
  pages,
  manage,
}: {
  site: Site;
  page: Page;
  pages: Page[];
  manage: Manage;
}) {
  const home = site.settings.homePageId === page.id;
  const otherPages = pages.filter(({ id }) => id !== page.id);
  return (
    <>
      <PageAction icon={<Pencil />} title="Rename">
        <form
          action={manage.bind(null, "rename", page.id)}
          aria-label="Rename page"
          className="grid gap-sm pt-sm"
        >
          <PageFields slug={page.slug} title={page.title} />
          <div>
            <Button type="submit">Save name and slug</Button>
          </div>
        </form>
      </PageAction>
      <PageAction icon={<Copy />} title="Duplicate">
        <form action={manage.bind(null, "duplicate", page.id)} className="grid gap-sm pt-sm">
          <Input name="requestId" type="hidden" value={crypto.randomUUID()} />
          <PageFields title={`${page.title} copy`.slice(0, 120)} />
          <div>
            <Button type="submit">Duplicate page</Button>
          </div>
        </form>
      </PageAction>
      <PageAction icon={<Archive />} title="Archive">
        <form action={manage.bind(null, "archive", page.id)} className="grid gap-sm pt-sm">
          <p>
            Archiving removes this page from navigation and preserves its draft history. Withdraw
            the live site first if this page is published. Remove links to it from other pages
            first.
          </p>
          {home && (
            <Label className={field}>
              Replacement homepage
              <SelectField
                defaultValue=""
                name="replacementHome"
                placeholder="Choose a page"
                required
              >
                {otherPages.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectField>
            </Label>
          )}
          {home && !otherPages.length && <p>Create another page before archiving Home.</p>}
          <div>
            <Button disabled={home && !otherPages.length} type="submit" variant="destructive">
              Archive page
            </Button>
          </div>
        </form>
      </PageAction>
    </>
  );
}
