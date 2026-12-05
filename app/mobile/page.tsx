import { TrackLanding } from "@/components/TrackLanding";
import { tracks } from "@/data/tracks";
import { pageMetadata } from "@/lib/seo";

const t = tracks.mobile;

export const metadata = pageMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: t.path,
  type: "profile",
});

export default function MobilePage() {
  return <TrackLanding track={t} />;
}
