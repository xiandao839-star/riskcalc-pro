import type { Metadata } from "next";
import { HomePageView } from "@/components/HomePageView";
import { SITE_CONFIG, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: SITE_CONFIG.viTitle,
  description: SITE_CONFIG.viDescription,
  alternates: buildAlternates("home", "vi"),
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: `${SITE_CONFIG.url}/vi`,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.viTitle,
    description: SITE_CONFIG.viDescription,
  },
};

export default function ViHomePage() {
  return <HomePageView locale="vi" />;
}
