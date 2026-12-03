import type { Metadata } from "next";
import { HomePageView } from "@/components/HomePageView";
import { SITE_CONFIG, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: SITE_CONFIG.enTitle,
  description: SITE_CONFIG.enDescription,
  alternates: buildAlternates("home", "en"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_CONFIG.url}/`,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.enTitle,
    description: SITE_CONFIG.enDescription,
  },
};

export default function HomePage() {
  return <HomePageView locale="en" />;
}
