import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CalculatorTabs } from "@/components/CalculatorTabs";
import { SeoContentSection } from "@/components/SeoContentSection";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HOME_COPY, Locale } from "@/lib/i18n";
import { getHomeSchemas } from "@/lib/seo";

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const copy = HOME_COPY[locale];
  const schemas = getHomeSchemas(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApp) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
      />

      <SiteHeader locale={locale} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Tight Hero Header so mobile shows calculator immediately */}
        <section className="mb-4 sm:mb-5">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            {copy.h1}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
            {copy.subtitle}
          </p>
        </section>

        {/* Interactive Calculator Workbench + Partner Banner */}
        <CalculatorTabs
          locale={locale}
          defaultTab="lot-size"
          defaultPair="XAUUSD"
        />

        {/* Direct Links to Specialized Tools */}
        <section
          aria-label={locale === "en" ? "Specialized calculators" : "Công cụ chuyên biệt"}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          {copy.featuredTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group bg-[#131822] border border-[#232B3B] hover:border-[#10B981]/50 rounded-xl p-4 flex flex-col justify-between gap-2.5 transition-colors"
            >
              <div>
                <h2 className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#10B981] transition-colors">
                  {tool.title}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                  {tool.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                {copy.openTool}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </section>

        {/* Concise Guide & FAQ */}
        <SeoContentSection locale={locale} />
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
