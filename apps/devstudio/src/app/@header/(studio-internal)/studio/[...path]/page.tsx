import { StudioRouteHeader } from "@/components/studio/StudioRouteHeader";

export default async function StudioPageHeaderSlot({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return <StudioRouteHeader path={`/studio/${path.join("/")}`} />;
}
