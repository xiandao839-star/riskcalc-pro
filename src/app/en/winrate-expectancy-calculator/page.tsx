import type { Metadata } from "next";
import { ExpectancyCalculator } from "@/components/ExpectancyCalculator";
import { PartnerBanner } from "@/components/PartnerBanner";
import { ToolLandingView } from "@/components/ToolLandingView";
import { TOOL_CONTENT } from "@/lib/landingContent";
import {
  SITE_CONFIG,
  buildAlternates,
  getBreadcrumbSchema,
  getCustomFaqSchema,
  getPageWebApplicationSchema,
} from "@/lib/seo";

const PAGE_PATH = "/en/winrate-expectancy-calculator";
const content = TOOL_CONTENT.expectancy.en;

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDesc,
  keywords: content.keywords,
  alternates: buildAlternates("expectancy", "en"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: content.metaTitle,
    description: content.metaDesc,
  },
  twitter: {
    card: "summary_large_image",
    title: content.metaTitle,
    description: content.metaDesc,
  },
};

export default function EnExpectancyPage() {
  const schemas = [
    getPageWebApplicationSchema({
      name: content.schemaName,
      path: PAGE_PATH,
      description: content.metaDesc,
      locale: "en",
      featureList: content.features,
    }),
    getCustomFaqSchema(content.faqs),
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: content.breadcrumb, path: PAGE_PATH },
    ]),
  ];

  return (
    <ToolLandingView
      locale="en"
      breadcrumbLabel={content.breadcrumb}
      h1={content.h1}
      subtitle={content.subtitle}
      guideHeading={content.guideHeading}
      guideBlocks={content.guideBlocks}
      faqHeading={content.faqHeading}
      faqs={content.faqs}
      schemas={schemas}
    >
      <ExpectancyCalculator locale="en" />
      <PartnerBanner locale="en" />
    </ToolLandingView>
  );
}
