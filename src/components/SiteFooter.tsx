import Link from "next/link";
import { Shield } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo";

const INTERNAL_LINKS = [
  { href: "/", label: "Trang chủ — Bộ Công Cụ Quản Lý Vốn" },
  { href: "/tinh-lot-vang-xauusd", label: "Tính Lot Vàng XAUUSD & Forex" },
  {
    href: "/tinh-gia-thanh-ly-futures",
    label: "Tính Giá Thanh Lý & Đòn Bẩy Crypto Futures",
  },
  {
    href: "/ke-hoach-thi-quy-prop-firm",
    label: "Kế Hoạch Thi Quỹ Prop Firm & Drawdown",
  },
  {
    href: "/tinh-ky-vong-winrate-rr",
    label: "Tính Kỳ Vọng Toán Học, Winrate & Risk of Ruin",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[#232B3B] mt-16 bg-[#0B0E14]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#232B3B]">
          <div className="md:col-span-5 flex flex-col gap-3">
            <Link
              href="/"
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
              Bộ công cụ tính toán quản lý vốn chuyên sâu miễn phí dành cho
              Trader Forex, Vàng (XAUUSD), Crypto Futures và Prop Firm tại Việt
              Nam. Xử lý 100% real-time trên trình duyệt.
            </p>
          </div>

          <div className="md:col-span-7">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC] mb-3">
              Bộ công cụ quản lý vốn
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#94A3B8]">
              {INTERNAL_LINKS.map((link) => (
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

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p className="max-w-2xl leading-relaxed">
            Lưu ý rủi ro: Mọi số liệu tính toán mang tính chất tham khảo kỹ
            thuật (chưa bao gồm spread, swap hoặc funding rate thực tế). Giao
            dịch đòn bẩy tiềm ẩn rủi ro cao, hãy luôn tuân thủ kỷ luật quản lý
            vốn.
          </p>
          <p className="shrink-0">© 2026 {SITE_CONFIG.name}.</p>
        </div>
      </div>
    </footer>
  );
}
