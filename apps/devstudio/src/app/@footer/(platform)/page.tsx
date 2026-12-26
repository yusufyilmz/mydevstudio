import { HomeFooter } from "@/components/platform/home/HomeFooter";

export default async function HomeFooterSlot({
  searchParams,
}: {
  searchParams: Promise<{ chat?: string }>;
}) {
  if ((await searchParams).chat === "preview") return null;
  return <HomeFooter locale="en" />;
}
