import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CalculatorTabs } from "@/components/CalculatorTabs";
import { SeoContentSection } from "@/components/SeoContentSection";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getFaqPageSchema, getWebApplicationSchema } from "@/lib/seo";

const FEATURED_TOOLS = [
  {
    href: "/tinh-lot-vang-xauusd",
    title: "Tính Lot Vàng XAUUSD",
    desc: "Quy đổi chuẩn 1 pip / 1 giá Vàng, tính khối lượng Lot và bảng R:R 1:1–1:5.",
  },
  {
    href: "/tinh-gia-thanh-ly-futures",
    title: "Tính Giá Thanh Lý Futures",
    desc: "Ước tính giá thanh lý Isolated x1–x125, cảnh báo SL vượt ngưỡng thanh lý.",
  },
  {
    href: "/ke-hoach-thi-quy-prop-firm",
    title: "Kế Hoạch Thi Quỹ Prop Firm",
    desc: "Tính giới hạn lỗ ngày (Daily DD), số lệnh chịu lỗ tối đa & lộ trình qua vòng.",
  },
  {
    href: "/tinh-ky-vong-winrate-rr",
    title: "Tính Kỳ Vọng Winrate & R:R",
    desc: "Tính Expectancy, Profit Factor, xác suất chuỗi thua liên tiếp & Risk of Ruin.",
  },
];

export default function HomePage() {
  const webAppSchema = getWebApplicationSchema();
  const faqSchema = getFaqPageSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SiteHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero Header */}
        <section className="mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            RiskCalc Pro — Bộ Công Cụ Tính Quản Lý Vốn Forex, Crypto &amp; Prop
            Firm
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-3xl leading-relaxed">
            Tính toán tức thì khối lượng Lot Size (Vàng XAUUSD, Forex, US100),
            giá thanh lý &amp; đòn bẩy Crypto Futures, và lập kế hoạch vượt vòng
            thi quỹ Prop Firm chuẩn xác 100% theo thời gian thực.
          </p>
        </section>

        {/* Interactive Real-Time Calculator Workbench + PartnerBanner */}
        <CalculatorTabs defaultTab="lot-size" defaultPair="XAUUSD" />

        {/* Internal Links to Specialized SEO Landing Pages */}
        <section
          aria-label="Công cụ chuyên sâu"
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {FEATURED_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group bg-[#131822] border border-[#232B3B] hover:border-[#10B981]/50 rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <h2 className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#10B981] transition-colors">
                  {tool.title}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
                  {tool.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                Mở công cụ
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </section>

        {/* Technical SEO Guide & FAQ */}
        <SeoContentSection />
      </main>

      <SiteFooter />
    </>
  );
}
