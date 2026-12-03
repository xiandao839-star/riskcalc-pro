import { ExternalLink, Gift } from "lucide-react";
import { AFFILIATE_PARTNERS, PartnerCategory } from "@/config/affiliates";
import type { Locale } from "@/lib/i18n";

interface PartnerBannerProps {
  locale?: Locale;
  category?: PartnerCategory;
}

export function PartnerBanner({
  locale = "en",
  category,
}: PartnerBannerProps) {
  const enabledPartners = AFFILIATE_PARTNERS.filter((p) => p.enabled);
  const partners = category
    ? enabledPartners.filter((p) => p.category === category)
    : enabledPartners;

  if (partners.length === 0) {
    return null;
  }

  const heading =
    locale === "en" ? "Recommended Brokers & Prop Firms" : "Sàn & Quỹ đề xuất";
  const disclosure = locale === "en" ? "Sponsored" : "Đối tác";

  return (
    <aside
      aria-label={heading}
      className="mt-5 bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
          <Gift className="w-3.5 h-3.5 text-[#10B981]" />
          <span>{heading}</span>
        </div>
        <span className="text-[11px] text-[#64748B]">{disclosure}</span>
      </div>

      <div
        className={`grid gap-3 ${
          partners.length === 1
            ? "grid-cols-1"
            : partners.length === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-3"
        }`}
      >
        {partners.map((partner) => {
          const text = partner.copy[locale];
          const isExternal = partner.url.startsWith("http");
          return (
            <div
              key={partner.id}
              className="flex flex-col justify-between gap-3 p-4 rounded-lg bg-[#0B0E14] border border-[#232B3B] hover:border-[#334155] transition-colors"
            >
              <div className="flex flex-col gap-1.5">
                <span className="w-fit text-[11px] font-medium px-2 py-0.5 rounded bg-[#171E2B] text-[#94A3B8] border border-[#232B3B]">
                  {text.badge}
                </span>
                <div className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                  {text.name}
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {text.tagline}
                </p>
                <div className="text-xs font-medium text-[#10B981]">
                  {text.bonusText}
                </div>
              </div>

              <a
                href={partner.url}
                target={isExternal ? "_blank" : undefined}
                rel={
                  isExternal
                    ? "noopener noreferrer sponsored nofollow"
                    : "sponsored nofollow"
                }
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg text-xs font-semibold bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/35 hover:bg-[#10B981] hover:text-[#0B0E14] transition-colors"
              >
                <span>{text.ctaLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
