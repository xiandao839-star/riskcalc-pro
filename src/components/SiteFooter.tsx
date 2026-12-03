import Link from "next/link";
import { Shield } from "lucide-react";
import { Locale, NAV_COPY } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/seo";

interface SiteFooterProps {
  locale?: Locale;
}

export function SiteFooter({ locale = "en" }: SiteFooterProps) {
  const nav = NAV_COPY[locale];
  const homeHref = locale === "en" ? "/" : "/vi";

  return (
    <footer className="border-t border-[#232B3B] mt-14 bg-[#0B0E14]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-7 border-b border-[#232B3B]">
          <div className="md:col-span-5 flex flex-col gap-2.5">
            <Link
              href={homeHref}
              className="inline-flex items-center gap-2 text-[#F8FAFC] font-bold tracking-tight w-fit"
            >
              <span className="w-7 h-7 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                <Shield className="w-3.5 h-3.5" />
              </span>
              <span>
                RiskCalc <span className="text-[#10B981]">Pro</span>
              </span>
            </Link>
            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              {nav.footerDesc}
            </p>
          </div>

          <div className="md:col-span-7">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3">
              {nav.footerToolsHeading}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#94A3B8]">
              <li>
                <Link
                  href={homeHref}
                  className="hover:text-[#10B981] transition-colors"
                >
                  {nav.homeLabel}
                </Link>
              </li>
              {nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#10B981] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p className="max-w-2xl leading-relaxed">{nav.footerDisclaimer}</p>
          <p className="shrink-0">© 2026 {SITE_CONFIG.name}</p>
        </div>
      </div>
    </footer>
  );
}
