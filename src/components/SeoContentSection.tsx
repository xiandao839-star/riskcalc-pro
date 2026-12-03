import { ChevronDown, BookOpen, HelpCircle } from "lucide-react";
import { HOME_COPY, Locale } from "@/lib/i18n";

interface SeoContentSectionProps {
  locale?: Locale;
}

export function SeoContentSection({ locale = "en" }: SeoContentSectionProps) {
  const copy = HOME_COPY[locale];

  return (
    <div className="mt-12 sm:mt-16 flex flex-col gap-12">
      {/* Concise Bullet Guide */}
      <section
        id="guide"
        aria-labelledby="guide-heading"
        className="border-t border-[#232B3B] pt-10"
      >
        <div className="flex items-center gap-2 mb-5">
          <BookOpen className="w-4 h-4 text-[#10B981]" />
          <h2
            id="guide-heading"
            className="text-lg sm:text-xl font-bold tracking-tight text-[#F8FAFC]"
          >
            {copy.guideHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {copy.guideItems.map((item, idx) => (
            <article
              key={idx}
              className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 flex flex-col gap-2.5"
            >
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8] list-disc pl-4 leading-relaxed">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Practical Trader FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-[#232B3B] pt-10"
      >
        <div className="flex items-center gap-2 mb-5">
          <HelpCircle className="w-4 h-4 text-[#10B981]" />
          <h2
            id="faq-heading"
            className="text-lg sm:text-xl font-bold tracking-tight text-[#F8FAFC]"
          >
            {copy.faqHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {copy.faqs.map((item, idx) => (
            <details
              key={idx}
              open={idx < 2}
              className="group bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5 open:border-[#334155] transition-colors"
            >
              <summary className="flex items-start justify-between gap-4 cursor-pointer list-none select-none">
                <h3 className="text-sm font-semibold text-[#F8FAFC] leading-snug">
                  {item.question}
                </h3>
                <ChevronDown className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-2.5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-[#232B3B]/70 pt-2.5">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
