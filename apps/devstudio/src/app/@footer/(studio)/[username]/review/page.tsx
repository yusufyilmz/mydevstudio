import { StudioRouteFooter } from "@/components/studio/StudioRouteFooter";

export default async function ReviewFooterSlot({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <StudioRouteFooter path={`/${username}/review`} />;
}
