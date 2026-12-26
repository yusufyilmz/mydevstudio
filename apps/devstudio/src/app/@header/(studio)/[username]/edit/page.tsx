import { StudioRouteHeader } from "@/components/studio/StudioRouteHeader";

export default async function EditHeaderSlot({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <StudioRouteHeader path={`/${username}/edit`} />;
}
