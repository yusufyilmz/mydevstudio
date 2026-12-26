import type { ReactNode } from "react";

import { Skeleton } from "@mystudio/ui/skeleton";
import { Spinner } from "@mystudio/ui/spinner";

/** One state of creating a draft: what happened, what is kept and what to do next. */
export function DraftStatus({
  actions,
  busy = false,
  description,
  destructive = false,
  title,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  /** Shows progress instead of actions. */
  busy?: boolean;
  destructive?: boolean;
}) {
  return (
    <div
      className={`grid w-full gap-sm rounded-xl border bg-card p-md shadow-xs ${destructive ? "border-destructive" : "border-border"}`}
      data-slot="draft-status"
      role={destructive ? "alert" : "status"}
    >
      <p className="flex items-center gap-sm font-medium">
        {busy && <Spinner aria-hidden="true" />}
        {title}
      </p>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {busy && (
        <div aria-hidden="true" className="grid gap-xs">
          <Skeleton className="h-2 w-full" />
          <Skeleton className="h-2 w-5/6" />
        </div>
      )}
      {actions && <div className="flex flex-wrap items-center gap-sm">{actions}</div>}
    </div>
  );
}
