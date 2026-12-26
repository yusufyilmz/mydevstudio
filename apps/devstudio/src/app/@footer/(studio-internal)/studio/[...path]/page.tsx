import { StudioRouteFooter } from "@/components/studio/StudioRouteFooter";

export default async function StudioPageFooterSlot({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return <StudioRouteFooter path={`/studio/${path.join("/")}`} />;
}
