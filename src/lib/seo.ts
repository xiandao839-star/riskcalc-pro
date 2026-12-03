import type { Metadata } from "next";
import { HOME_COPY, Locale, ROUTE_PAIRS, RoutePair, getRoutePair } from "./i18n";

export const SITE_CONFIG = {
  name: "RiskCalc Pro",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://riskcalc-pro.vercel.app",
  enTitle: "Position Size & Risk Calculator | RiskCalc Pro",
  enDescription:
    "Calculate exact XAUUSD & Forex lot size, crypto futures liquidation price (x1-x125), and prop firm drawdown limits in seconds.",
  viTitle: "Tính Lot Size & Quản Lý Vốn Forex, Crypto, Prop Firm | RiskCalc Pro",
  viDescription:
    "Tính nhanh khối lượng Lot Vàng XAUUSD, giá thanh lý Crypto Futures (x1-x125) và kế hoạch Drawdown thi quỹ Prop Firm.",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildAlternates(
  key: RoutePair["key"],
  locale: Locale
): Metadata["alternates"] {
  const pair = getRoutePair(key);
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const enUrl = `${baseUrl}${pair.en === "/" ? "" : pair.en}`;
  const viUrl = `${baseUrl}${pair.vi}`;

  return {
    canonical: locale === "en" ? (pair.en === "/" ? "/" : pair.en) : pair.vi,
    languages: {
      en: enUrl || `${baseUrl}/`,
      vi: viUrl,
      "x-default": enUrl || `${baseUrl}/`,
    },
  };
}

export function getPageWebApplicationSchema(params: {
  name: string;
  path: string;
  description: string;
  locale: Locale;
  featureList: string[];
}) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    url: `${baseUrl}${params.path === "/" ? "" : params.path}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, iOS, Android",
    inLanguage: params.locale,
    description: params.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: params.featureList,
  };
}

export function getCustomFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getHomeSchemas(locale: Locale) {
  const isEn = locale === "en";
  return {
    webApp: getPageWebApplicationSchema({
      name: isEn
        ? "RiskCalc Pro: Position Size & Risk Calculator"
        : "RiskCalc Pro: Tính Lot Size & Quản Lý Vốn",
      path: isEn ? "/" : "/vi",
      description: isEn ? SITE_CONFIG.enDescription : SITE_CONFIG.viDescription,
      locale,
      featureList: isEn
        ? [
            "Forex, Gold XAUUSD & Index Lot Size Calculator",
            "Crypto Futures Leverage (x1-x125) & Liquidation Calculator",
            "Prop Firm Daily & Max Drawdown Planner",
            "Winrate, Expectancy & Risk of Ruin Calculator",
          ]
        : [
            "Tính Lot Size Forex, Vàng XAUUSD, Chỉ số US100",
            "Tính Đòn bẩy (x1-x125) & Giá thanh lý Crypto Futures",
            "Kế hoạch Drawdown thi quỹ Prop Firm",
            "Tính Kỳ vọng toán học, Winrate & Risk of Ruin",
          ],
    }),
    faq: getCustomFaqSchema(HOME_COPY[locale].faqs),
  };
}

export { ROUTE_PAIRS };
