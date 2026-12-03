import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { CalculatorTabs } from "@/components/CalculatorTabs";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  FaqItem,
  SITE_CONFIG,
  getBreadcrumbSchema,
  getCustomFaqSchema,
  getPageWebApplicationSchema,
} from "@/lib/seo";

const PAGE_PATH = "/tinh-lot-vang-xauusd";
const PAGE_TITLE =
  "Tính Lot Vàng XAUUSD Chuẩn Xác Real-Time — Cách Tính Lot Vàng An Toàn";
const PAGE_DESC =
  "Công cụ tính Lot Vàng XAUUSD chuẩn xác 100% theo số dư tài khoản, % rủi ro và khoảng cách Stop Loss (Pips hoặc Giá). Tự động xuất bảng lợi nhuận R:R 1:1 đến 1:5.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "tính lot vàng xauusd",
    "cách tính lot vàng chuẩn",
    "công cụ tính lot xauusd",
    "1 lot vàng bao nhiêu tiền",
    "1 pip vàng bao nhiêu đô",
    "quản lý vốn giao dịch vàng",
  ],
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
};

const XAU_FAQS: FaqItem[] = [
  {
    question: "1 Standard Lot Vàng (XAUUSD) tương đương bao nhiêu ounce và bao nhiêu đô mỗi pip?",
    answer:
      "Trên hầu hết các sàn Forex quốc tế (Exness, IC Markets, XM, FTMO...), 1.00 Standard Lot XAUUSD có quy mô hợp đồng là 100 troy ounce vàng. Khi giá vàng biến động 1.00 USD (tức 10 pips, mỗi pip = 0.10 giá), tài khoản của bạn lời hoặc lỗ đúng $100. Như vậy 1 pip vàng với 1.00 Lot bằng $10, với 0.10 Lot bằng $1 và với 0.01 Lot bằng $0.10.",
  },
  {
    question: "Tài khoản $1,000 nên đánh vàng bao nhiêu Lot để không bị cháy?",
    answer:
      "Với tài khoản $1,000 và nguyên tắc rủi ro 1% mỗi lệnh ($10), nếu bạn đặt Stop Loss 50 pips (5 giá vàng), khối lượng chuẩn là: 10 / (50 × 10) = 0.02 Lot. Nếu SL rộng 100 pips (10 giá), bạn chỉ nên vào đúng 0.01 Lot. Tuyệt đối tránh vào 0.10–0.20 Lot trên tài khoản $1,000 vì chỉ cần vàng quét 5–10 giá là bạn mất ngay 10%–20% vốn.",
  },
  {
    question: "Sự khác nhau giữa Pips và Giá ($) khi đặt Stop Loss cho XAUUSD là gì?",
    answer:
      "Nhiều trader mới hay nhầm lẫn giữa Pips và Giá trên biểu đồ vàng. Ví dụ vàng đi từ 2,650.00 lên 2,655.00 là tăng 5 giá ($5), tương đương 50 pips (nếu tính 1 pip = 0.1) hoặc 500 points (nếu sàn hiển thị 2 chữ số thập phân). Trên RiskCalc Pro, bạn có thể bấm nút chuyển đổi trực tiếp giữa 'Pips' và 'Giá ($)' ngay cạnh ô Stop Loss để không bao giờ nhập sai.",
  },
  {
    question: "Giao dịch vàng XAUUSD vào phiên Mỹ cần lưu ý gì về Stop Loss và Lot Size?",
    answer:
      "Phiên Mỹ (đặc biệt khung 19h30 – 22h00 giờ Việt Nam khi có tin CPI, Non-Farm Payroll, FOMC) thường khiến XAUUSD giãn spread và giật râu nến 10–20 giá chỉ trong vài phút. Khi SL phải nới rộng hơn bình thường, hãy giảm khối lượng Lot tương ứng bằng công cụ tính tự động để tổng tiền rủi ro ($) luôn cố định.",
  },
];

export default function TinhLotVangPage() {
  const webAppSchema = getPageWebApplicationSchema({
    name: "Công Cụ Tính Lot Vàng XAUUSD — RiskCalc Pro",
    path: PAGE_PATH,
    description: PAGE_DESC,
    featureList: [
      "Tính Lot Size Vàng XAUUSD theo Pips hoặc Giá ($)",
      "Quy đổi Standard Lot, Mini Lot, Micro Lot tức thì",
      "Bảng dự phóng lợi nhuận R:R 1:1, 1:2, 1:3, 1:5",
    ],
  });
  const faqSchema = getCustomFaqSchema(XAU_FAQS);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Tính Lot Vàng XAUUSD", path: PAGE_PATH },
  ]);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#94A3B8] mb-5"
        >
          <Link href="/" className="hover:text-[#10B981] transition-colors">
            Trang chủ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          <span className="text-[#F8FAFC] font-medium">
            Tính Lot Vàng XAUUSD
          </span>
        </nav>

        <section className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            Công Cụ Tính Lot Vàng XAUUSD Chuẩn Xác Real-Time
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-3xl leading-relaxed">
            Nhập số dư tài khoản, phần trăm rủi ro và khoảng cách cắt lỗ theo
            Pips hoặc Giá ($) để biết chính xác số Lot Vàng XAUUSD cần vào —
            kiểm soát rủi ro tuyệt đối trước mỗi phiên giao dịch.
          </p>
        </section>

        <CalculatorTabs defaultTab="lot-size" defaultPair="XAUUSD" />

        {/* Deep SEO Guide Section (500+ words) */}
        <article className="mt-14 border-t border-[#232B3B] pt-10 flex flex-col gap-8 text-sm text-[#94A3B8] leading-relaxed">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-3">
              Cách Tính Lot Vàng (XAUUSD) Chuẩn Cho Trader Forex &amp; Quỹ
            </h2>
            <p>
              Vàng (<strong className="text-[#F8FAFC]">XAUUSD</strong>) là cặp
              tài sản có biên độ dao động mạnh nhất trên thị trường ngoại hối,
              trung bình từ 20 đến 45 giá (200 – 450 pips) mỗi ngày. Chính vì
              tốc độ biến động lớn, sai lầm phổ biến nhất khiến phần lớn trader
              cá nhân cháy tài khoản không nằm ở điểm vào lệnh, mà ở việc{" "}
              <strong className="text-[#F8FAFC]">
                vào khối lượng Lot cố định theo cảm tính
              </strong>{" "}
              (ví dụ lệnh nào cũng đi 0.10 Lot bất kể Stop Loss 3 giá hay 12
              giá).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Công thức chuẩn tính khối lượng Lot Vàng
              </h3>
              <p className="mb-3">
                Để mọi lệnh giao dịch đều chịu chung một mức rủi ro tài chính cố
                định, bạn áp dụng công thức quản lý vốn theo phần trăm tài
                khoản:
              </p>
              <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B] font-mono text-xs text-[#10B981] mb-3">
                Số Lot XAUUSD = Tiền Rủi Ro ($) ÷ (SL theo Pips × $10)
              </div>
              <p>
                Hoặc nếu bạn đo Stop Loss trực tiếp theo{" "}
                <strong className="text-[#F8FAFC]">Giá ($)</strong> (ví dụ Entry
                2,650 — SL 2,644 là 6 giá), công thức rút gọn cực kỳ dễ nhớ là:{" "}
                <strong className="text-[#F8FAFC]">
                  Số Lot = Tiền Rủi Ro ($) ÷ (SL theo Giá × $100)
                </strong>
                .
              </p>
            </div>

            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Ví dụ thực tế với tài khoản $10,000 và $2,000
              </h3>
              <ul className="space-y-2.5 list-disc pl-4">
                <li>
                  <strong className="text-[#F8FAFC]">
                    Trường hợp 1 (Scalping M15 — Vốn $10,000):
                  </strong>{" "}
                  Rủi ro 1% = <span className="font-mono text-[#EF4444]">$100</span>.
                  Khoảng cách SL = 40 pips (4 giá). Khối lượng chuẩn = 100 ÷ (40
                  × 10) = <span className="font-mono text-[#10B981]">0.25 Lot</span>.
                  Nếu đạt TP ở tỷ lệ R:R 1:3 (12 giá), lợi nhuận thu về đúng{" "}
                  <span className="font-mono text-[#10B981]">+$300 (+3%)</span>.
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">
                    Trường hợp 2 (Swing H4 — Vốn $2,000):
                  </strong>{" "}
                  Rủi ro 1.5% = <span className="font-mono text-[#EF4444]">$30</span>.
                  Khoảng cách SL rộng = 100 pips (10 giá). Khối lượng chuẩn = 30
                  ÷ (100 × 10) ={" "}
                  <span className="font-mono text-[#10B981]">0.03 Lot</span>.
                  Nhờ giảm Lot theo độ rộng SL, tài khoản vẫn an toàn ngay cả
                  khi vàng rung lắc mạnh trong phiên Mỹ.
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC] mb-2">
              3 nguyên tắc sống còn khi quản lý vốn đánh Vàng XAUUSD
            </h3>
            <p>
              Thứ nhất, luôn cộng thêm 2–3 pips dự phòng cho phí giãn Spread khi
              đặt Stop Loss, đặc biệt vào thời điểm giao phiên Á–Âu và đầu phiên
              Mỹ. Thứ hai, không nhồi thêm lệnh (DCA/Martingale) khi vị thế đầu
              tiên đang âm — tổng rủi ro của tất cả các lệnh đang mở cùng lúc
              trên XAUUSD không nên vượt quá 2% vốn. Thứ ba, kết hợp công cụ{" "}
              <Link
                href="/tinh-ky-vong-winrate-rr"
                className="text-[#10B981] hover:underline"
              >
                Tính Kỳ Vọng Winrate &amp; R:R
              </Link>{" "}
              hoặc{" "}
              <Link
                href="/ke-hoach-thi-quy-prop-firm"
                className="text-[#10B981] hover:underline"
              >
                Kế Hoạch Thi Quỹ Prop Firm
              </Link>{" "}
              để đảm bảo khối lượng Lot Vàng của bạn phù hợp với mục tiêu lợi
              nhuận dài hạn.
            </p>
          </div>
        </article>

        {/* FAQ */}
        <section className="mt-12 border-t border-[#232B3B] pt-10">
          <h2 className="text-xl font-bold text-[#F8FAFC] mb-6">
            Câu Hỏi Thường Gặp Khi Tính Lot Vàng XAUUSD
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {XAU_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx < 2}
                className="group bg-[#131822] border border-[#232B3B] rounded-xl p-5"
              >
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    {faq.question}
                  </h3>
                  <ChevronDown className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 pt-3 border-t border-[#232B3B]/70 text-sm text-[#94A3B8] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
