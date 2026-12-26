import { notFound, redirect } from "next/navigation";

import { pageForgeIdSchema } from "@internal/types";

import { sitePath } from "@/lib/pageforge/routes";

export default async function Page({ params }: { params: Promise<{ siteId: string }> }) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  redirect(sitePath(id.data));
}
