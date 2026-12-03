"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Shield, X } from "lucide-react";
import { Locale, NAV_COPY, getAlternatePath } from "@/lib/i18n";

interface SiteHeaderProps {
  locale?: Locale;
}

export function SiteHeader({ locale = "en" }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = NAV_COPY[locale];
  const homeHref = locale === "en" ? "/" : "/vi";
  const enHref = getAlternatePath(pathname, "en");
  const viHref = getAlternatePath(pathname, "vi");

  return (
    <header className="sticky top-0 z-40 bg-[#0B0E14]/92 backdrop-blur-md border-b border-[#232B3B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-15 flex items-center justify-between gap-3">
        <Link
          href={homeHref}
          className="flex items-center gap-2 text-[#F8FAFC] font-bold tracking-tight shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
            <Shield className="w-4 h-4" />
          </span>
          <span className="text-base sm:text-lg">
            RiskCalc <span className="text-[#10B981]">Pro</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {nav.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#131822] text-[#10B981] border border-[#232B3B]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#131822]/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: EN | VI Switcher + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#131822] border border-[#232B3B] text-xs font-mono"
          >
            <Link
              href={enHref}
              hrefLang="en"
              className={`px-2 py-1 rounded-md font-semibold transition-colors ${
                locale === "en"
                  ? "bg-[#10B981] text-[#0B0E14]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              EN
            </Link>
            <span className="text-[#334155] px-0.5 select-none">|</span>
            <Link
              href={viHref}
              hrefLang="vi"
              className={`px-2 py-1 rounded-md font-semibold transition-colors ${
                locale === "vi"
                  ? "bg-[#10B981] text-[#0B0E14]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              VI
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg bg-[#131822] border border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#232B3B] bg-[#0B0E14] px-4 py-3 flex flex-col gap-1.5"
        >
          <Link
            href={homeHref}
            onClick={() => setMobileOpen(false)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === homeHref
                ? "bg-[#131822] text-[#10B981] border border-[#232B3B]"
                : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#131822]"
            }`}
          >
            {nav.homeLabel}
          </Link>
          {nav.links.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#131822] text-[#10B981] border border-[#232B3B]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#131822]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
