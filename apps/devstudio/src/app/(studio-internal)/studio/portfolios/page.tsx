import { notFound } from "next/navigation";

import { listManagedPortfolios } from "@internal/lib/services/managed-portfolios";
import { Button } from "@mystudio/ui/button";
import { PageBanner } from "@mystudio/ui/page-banner";
import { StudioPage } from "@mystudio/ui/studio";

import { CreatePortfolioDialog } from "@/components/pageforge/portfolios/public/create/CreatePortfolioDialog";

import { createManagedPortfolioAction } from "./actions";

export default async function PortfolioManager({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const raw = Number((await searchParams).page ?? 0);
  const page = Number.isSafeInteger(raw) && raw >= 0 ? Math.min(raw, 100000) : 0;
  const result = await listManagedPortfolios(page).catch(() => notFound());
  return (
    <StudioPage width="xl">
      <PageBanner
        actions={
          <Button href="/studio" variant="subtle">
            My portfolio
          </Button>
        }
        description="Create temporary portfolios, import content and manage publishing."
        eyebrow="Platform administration"
        title="Manage portfolios"
      />
      <CreatePortfolioDialog createAction={createManagedPortfolioAction} />
      <section className="editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px]">
        <h2>Managed portfolios</h2>
        {!result.ok ? (
          <p role="alert">
            Could not load portfolios. Apply the managed portfolio migration and try again.
          </p>
        ) : (
          <>
            <ul className="list-none p-0">
              {result.portfolios.map((row) => (
                <li
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] py-6"
                  key={row.id}
                >
                  <div>
                    <h3 className="mb-2">{row.name}</h3>
                    <p className="leading-[1.7] wrap-anywhere text-[var(--muted-foreground)]">
                      /{row.username} · {row.portfolioType} ·{" "}
                      {row.isPublic ? "Published" : "Private draft"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 [&_a]:text-[var(--primary)]">
                    <a href={`/studio/portfolios/${row.id}`}>Edit portfolio ↗</a>
                    {row.isPublic && <a href={`/${row.username}`}>Public page ↗</a>}
                  </div>
                </li>
              ))}
            </ul>
            {!result.portfolios.length && <p>No temporary portfolios yet.</p>}
            <nav aria-label="Managed portfolio pages" className="mt-4 flex gap-4">
              {page > 0 && <a href={`?page=${page - 1}`}>Previous page</a>}
              {result.hasNext && <a href={`?page=${page + 1}`}>Next page</a>}
            </nav>
          </>
        )}
      </section>
    </StudioPage>
  );
}
