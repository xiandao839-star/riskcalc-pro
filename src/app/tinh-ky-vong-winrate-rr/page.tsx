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

const PAGE_PATH = "/tinh-ky-vong-winrate-rr";
const content = TOOL_CONTENT.expectancy.vi;

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDesc,
  keywords: content.keywords,
  alternates: buildAlternates("expectancy", "vi"),
  openGraph: {
    type: "website",
    locale: "vi_VN",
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

export default function TinhKyVongWinratePage() {
  const schemas = [
    getPageWebApplicationSchema({
      name: content.schemaName,
      path: PAGE_PATH,
      description: content.metaDesc,
      locale: "vi",
      featureList: content.features,
    }),
    getCustomFaqSchema(content.faqs),
    getBreadcrumbSchema([
      { name: "Trang chủ", path: "/vi" },
      { name: content.breadcrumb, path: PAGE_PATH },
    ]),
  ];

  return (
    <ToolLandingView
      locale="vi"
      breadcrumbLabel={content.breadcrumb}
      h1={content.h1}
      subtitle={content.subtitle}
      guideHeading={content.guideHeading}
      guideBlocks={content.guideBlocks}
      faqHeading={content.faqHeading}
      faqs={content.faqs}
      schemas={schemas}
    >
      <ExpectancyCalculator locale="vi" />
      <PartnerBanner locale="vi" />
    </ToolLandingView>
  );
}
