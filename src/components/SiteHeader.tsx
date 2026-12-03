"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Shield, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/tinh-lot-vang-xauusd", label: "Tính Lot Vàng" },
  { href: "/tinh-gia-thanh-ly-futures", label: "Thanh Lý Futures" },
  { href: "/ke-hoach-thi-quy-prop-firm", label: "Thi Quỹ Prop Firm" },
  { href: "/tinh-ky-vong-winrate-rr", label: "Kỳ Vọng & R:R" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0B0E14]/92 backdrop-blur-md border-b border-[#232B3B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#F8FAFC] font-bold tracking-tight shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-8 h-8 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
            <Shield className="w-4 h-4" />
          </span>
          <span className="text-base sm:text-lg">
            RiskCalc <span className="text-[#10B981]">Pro</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Điều hướng công cụ"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-xs lg:text-sm font-medium transition-colors ${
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

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg bg-[#131822] border border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="md:hidden border-t border-[#232B3B] bg-[#0B0E14] px-4 py-3 flex flex-col gap-1.5"
        >
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#131822] text-[#10B981] border border-[#232B3B]"
                : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#131822]"
            }`}
          >
            Trang chủ (Tất cả công cụ)
          </Link>
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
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
