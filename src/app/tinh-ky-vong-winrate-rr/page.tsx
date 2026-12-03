import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { ExpectancyCalculator } from "@/components/ExpectancyCalculator";
import { PartnerBanner } from "@/components/PartnerBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  FaqItem,
  SITE_CONFIG,
  getBreadcrumbSchema,
  getCustomFaqSchema,
  getPageWebApplicationSchema,
} from "@/lib/seo";

const PAGE_PATH = "/tinh-ky-vong-winrate-rr";
const PAGE_TITLE =
  "Tính Kỳ Vọng Toán Học (Expectancy), Winrate, R:R & Risk of Ruin";
const PAGE_DESC =
  "Công cụ tính Kỳ vọng toán học (Expectancy), Profit Factor, xác suất gặp chuỗi thua liên tiếp (Risk of Ruin) và lợi nhuận dự kiến theo Winrate % và tỷ lệ R:R.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "tính kỳ vọng toán học trading",
    "tính winrate rr",
    "tính risk of ruin",
    "xác suất chuỗi thua liên tiếp",
    "expectancy calculator tiếng việt",
    "profit factor là gì",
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

const EXP_FAQS: FaqItem[] = [
  {
    question: "Kỳ vọng toán học (Expectancy) trong giao dịch là gì?",
    answer:
      "Kỳ vọng toán học (Expectancy) đo lường số đơn vị rủi ro (R) trung bình mà hệ thống giao dịch của bạn kiếm được hoặc mất đi trên mỗi lệnh trong dài hạn. Công thức: Expectancy (R) = (Winrate × R:R) − (Lossrate × 1). Chỉ cần Expectancy > 0 và bạn giữ kỷ luật quản lý vốn, tài khoản sẽ tăng trưởng theo quy luật số lớn.",
  },
  {
    question: "Winrate 40% có thể kiếm được tiền đều đặn không?",
    answer:
      "Hoàn toàn có thể. Với Winrate 40% và tỷ lệ R:R trung bình 1:2.5, kỳ vọng toán học đạt: (0.40 × 2.5) − (0.60 × 1) = +0.40R/lệnh. Sau 100 lệnh với mức rủi ro 1%/lệnh, lợi nhuận kỳ vọng đạt +40R (tương đương +40% tài khoản).",
  },
  {
    question: "Tại sao hệ thống có Winrate 50% vẫn rất dễ gặp chuỗi 5–7 lệnh thua liên tiếp?",
    answer:
      "Theo lý thuyết xác suất, trong một mẫu 100 lệnh độc lập với Winrate 50%, xác suất xuất hiện ít nhất một chuỗi 5 lệnh thua liên tiếp lên đến hơn 81%, và xác suất gặp 7 lệnh thua liên tiếp khoảng 32%. Hiểu con số này giúp bạn không hoảng loạn bỏ hệ thống hay tăng Lot gỡ gạc khi gặp drawdown tự nhiên.",
  },
  {
    question: "Risk of Ruin là gì và làm sao để đưa Risk of Ruin về gần 0%?",
    answer:
      "Risk of Ruin là xác suất tài khoản của bạn chạm mức sụt giảm nghiêm trọng (cháy tài khoản hoặc chạm giới hạn drawdown 20%) trước khi đạt lợi nhuận. Hai cách hiệu quả nhất để kéo Risk of Ruin về dưới 1% là: duy trì kỳ vọng toán học dương rõ rệt và giữ mức rủi ro mỗi lệnh từ 0.5% – 1%.",
  },
];

export default function TinhKyVongWinratePage() {
  const webAppSchema = getPageWebApplicationSchema({
    name: "Công Cụ Tính Kỳ Vọng Toán Học, Winrate & Risk of Ruin — RiskCalc Pro",
    path: PAGE_PATH,
    description: PAGE_DESC,
    featureList: [
      "Tính Kỳ vọng toán học (Expectancy theo R và %)",
      "Tính Winrate hòa vốn (Breakeven Winrate) và Profit Factor",
      "Tính xác suất chính xác gặp chuỗi 3, 5, 8, 10 lệnh thua liên tiếp",
      "Ước tính Risk of Ruin và lợi nhuận dự kiến sau N lệnh",
    ],
  });
  const faqSchema = getCustomFaqSchema(EXP_FAQS);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Tính Kỳ Vọng Winrate & R:R", path: PAGE_PATH },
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
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#94A3B8] mb-5"
        >
          <Link href="/" className="hover:text-[#10B981] transition-colors">
            Trang chủ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
          <span className="text-[#F8FAFC] font-medium">
            Tính Kỳ Vọng Winrate &amp; R:R
          </span>
        </nav>

        <section className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            Công Cụ Tính Kỳ Vọng Toán Học (Expectancy), Winrate &amp; Risk of
            Ruin
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-3xl leading-relaxed">
            Nhập Winrate (%), tỷ lệ R:R trung bình và số lệnh giao dịch để kiểm
            chứng lợi thế toán học của chiến lược, tính xác suất gặp chuỗi thua
            liên tiếp và ước tính lợi nhuận dài hạn.
          </p>
        </section>

        <ExpectancyCalculator />
        <PartnerBanner />

        {/* Deep SEO Guide (500+ words) */}
        <article className="mt-14 border-t border-[#232B3B] pt-10 flex flex-col gap-8 text-sm text-[#94A3B8] leading-relaxed">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-3">
              Tại Sao Trader Chuyên Nghiệp Đánh Giá Chiến Lược Bằng Expectancy
              &amp; Risk of Ruin?
            </h2>
            <p>
              Rất nhiều trader bị ám ảnh bởi việc tìm kiếm phương pháp có{" "}
              <strong className="text-[#F8FAFC]">Winrate 80%–90%</strong>, nhưng
              thực tế một chiến lược thắng 8 lệnh ăn 1R và thua 2 lệnh gồng lỗ
              5R vẫn dẫn đến thua lỗ ròng (-2R). Ngược lại, các quỹ giao dịch
              định lượng và trader chuyên nghiệp chỉ quan tâm đến hai chỉ số cốt
              lõi:{" "}
              <strong className="text-[#10B981]">
                Kỳ vọng toán học (Expectancy)
              </strong>{" "}
              và{" "}
              <strong className="text-[#EF4444]">
                Xác suất chuỗi thua liên tiếp (Risk of Ruin)
              </strong>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Công thức Expectancy &amp; Winrate hòa vốn
              </h3>
              <div className="space-y-2 font-mono text-xs mb-3">
                <div className="p-3 rounded-lg bg-[#0B0E14] border border-[#232B3B] text-[#10B981]">
                  Expectancy (R) = (Winrate × R:R) − (1 − Winrate)
                </div>
                <div className="p-3 rounded-lg bg-[#0B0E14] border border-[#232B3B] text-[#F8FAFC]">
                  Winrate hòa vốn = 1 ÷ (1 + R:R) × 100%
                </div>
              </div>
              <p>
                Ví dụ: Nếu chiến lược của bạn đạt tỷ lệ{" "}
                <strong className="text-[#F8FAFC]">R:R = 1:2</strong>, mức
                Winrate hòa vốn chỉ là{" "}
                <span className="font-mono text-[#10B981]">33.3%</span>. Nếu bạn
                đạt Winrate thực tế{" "}
                <span className="font-mono text-[#10B981]">45%</span>, kỳ vọng
                toán học sẽ là (0.45 × 2) − 0.55 ={" "}
                <span className="font-mono text-[#10B981]">+0.35R / lệnh</span>.
                Sau 100 lệnh rủi ro 1%/lệnh trên vốn $10,000, lợi nhuận dự kiến
                đạt <span className="font-mono text-[#10B981]">+$3,500 (+35%)</span>.
              </p>
            </div>

            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Chuẩn bị tâm lý trước xác suất chuỗi thua liên tiếp
              </h3>
              <p className="mb-3">
                Ngay cả với hệ thống cực tốt có Winrate 45% và R:R 1:2 (+35R/100
                lệnh), xác suất toán học để bạn gặp ít nhất một chuỗi{" "}
                <strong className="text-[#EF4444]">5 lệnh thua liên tiếp</strong>{" "}
                trong 100 lệnh là gần{" "}
                <span className="font-mono text-[#EF4444]">90%</span>, và chuỗi{" "}
                <strong className="text-[#EF4444]">8 lệnh thua liên tiếp</strong>{" "}
                vẫn có xác suất khoảng{" "}
                <span className="font-mono text-[#F59E0B]">31%</span>.
              </p>
              <p>
                Đó là lý do bạn phải giữ mức rủi ro cố định (0.5% – 1%/lệnh) để
                tài khoản đủ sức chịu qua chuỗi thua tất yếu và thu hoạch lợi
                nhuận ở chuỗi thắng tiếp theo.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC] mb-2">
              Ứng dụng vào thực chiến Forex, Crypto và Prop Firm
            </h3>
            <p>
              Hãy lấy số liệu lịch sử từ ít nhất 30–50 lệnh backtest hoặc nhật
              ký giao dịch của bạn nhập vào bảng trên. Nếu Expectancy dương rõ
              rệt (từ +0.20R trở lên), bạn chỉ cần áp dụng nhất quán khối lượng
              từ công cụ{" "}
              <Link
                href="/tinh-lot-vang-xauusd"
                className="text-[#10B981] hover:underline"
              >
                Tính Lot Vàng XAUUSD
              </Link>
              ,{" "}
              <Link
                href="/tinh-gia-thanh-ly-futures"
                className="text-[#10B981] hover:underline"
              >
                Tính Giá Thanh Lý Futures
              </Link>{" "}
              hoặc{" "}
              <Link
                href="/ke-hoach-thi-quy-prop-firm"
                className="text-[#10B981] hover:underline"
              >
                Kế Hoạch Thi Quỹ Prop Firm
              </Link>{" "}
              để biến lợi thế toán học thành lợi nhuận thực tế.
            </p>
          </div>
        </article>

        {/* FAQ */}
        <section className="mt-12 border-t border-[#232B3B] pt-10">
          <h2 className="text-xl font-bold text-[#F8FAFC] mb-6">
            Câu Hỏi Thường Gặp Về Expectancy, Winrate &amp; Risk of Ruin
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXP_FAQS.map((faq, idx) => (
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
