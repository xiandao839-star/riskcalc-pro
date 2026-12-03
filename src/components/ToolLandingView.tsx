import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import type { Locale } from "@/lib/i18n";
import type { FaqItem } from "@/lib/seo";

export interface GuideBlock {
  title: string;
  formula?: string;
  bullets: string[];
}

interface ToolLandingViewProps {
  locale: Locale;
  breadcrumbLabel: string;
  h1: string;
  subtitle: string;
  guideHeading: string;
  guideBlocks: GuideBlock[];
  faqHeading: string;
  faqs: FaqItem[];
  schemas: Record<string, unknown>[];
  children: React.ReactNode;
}

export function ToolLandingView({
  locale,
  breadcrumbLabel,
  h1,
  subtitle,
  guideHeading,
  guideBlocks,
  faqHeading,
  faqs,
  schemas,
  children,
}: ToolLandingViewProps) {
  const homeHref = locale === "en" ? "/" : "/vi";
  const homeLabel = locale === "en" ? "Home" : "Trang chủ";

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <SiteHeader locale={locale} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Compact Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#94A3B8] mb-2.5"
        >
          <Link href={homeHref} className="hover:text-[#10B981] transition-colors">
            {homeLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          <span className="text-[#F8FAFC] font-medium">{breadcrumbLabel}</span>
        </nav>

        {/* Tight Hero */}
        <section className="mb-4 sm:mb-5">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            {h1}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">{subtitle}</p>
        </section>

        {/* Calculator + Partner Banner */}
        {children}

        {/* Concise Bullet Guide */}
        <article className="mt-12 border-t border-[#232B3B] pt-9">
          <h2 className="text-lg sm:text-xl font-bold text-[#F8FAFC] mb-5">
            {guideHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guideBlocks.map((block, idx) => (
              <div
                key={idx}
                className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 flex flex-col gap-3"
              >
                <h3 className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
                  {block.title}
                </h3>
                {block.formula && (
                  <div className="p-3 rounded-lg bg-[#0B0E14] border border-[#232B3B] font-mono text-xs text-[#10B981]">
                    {block.formula}
                  </div>
                )}
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8] list-disc pl-4 leading-relaxed">
                  {block.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>

        {/* Practical FAQ */}
        <section className="mt-10 border-t border-[#232B3B] pt-9">
          <h2 className="text-lg sm:text-xl font-bold text-[#F8FAFC] mb-5">
            {faqHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx < 2}
                className="group bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5"
              >
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    {faq.question}
                  </h3>
                  <ChevronDown className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 pt-2.5 border-t border-[#232B3B]/70 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
