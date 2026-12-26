import { StudioRouteHeader } from "@/components/studio/StudioRouteHeader";

export default async function ReviewHeaderSlot({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <StudioRouteHeader path={`/${username}/review`} />;
}
