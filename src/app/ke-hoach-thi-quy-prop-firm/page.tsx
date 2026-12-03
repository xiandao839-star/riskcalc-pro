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

const PAGE_PATH = "/ke-hoach-thi-quy-prop-firm";
const PAGE_TITLE =
  "Kế Hoạch Thi Quỹ Prop Firm & Tính Drawdown Ngày (FTMO, The5ers, Funding Pips)";
const PAGE_DESC =
  "Công cụ lập kế hoạch quản lý vốn thi quỹ Prop Firm ($5k – $100k): Tính giới hạn lỗ ngày (Daily Drawdown), số lệnh thua liên tiếp tối đa và số lệnh thắng cần thiết để qua vòng.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "quản lý vốn thi quỹ prop firm",
    "tính drawdown ngày",
    "kế hoạch thi quỹ FTMO",
    "cách qua vòng the5ers funding pips",
    "rủi ro mỗi lệnh thi quỹ",
    "prop firm risk calculator",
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

const PROP_FAQS: FaqItem[] = [
  {
    question: "Nên đi rủi ro bao nhiêu % mỗi lệnh khi thi quỹ Prop Firm?",
    answer:
      "Mức rủi ro vàng để vượt qua bài thi FTMO, The5ers hay Funding Pips là từ 0.5% đến 1% mỗi lệnh. Ở mức 0.5%/lệnh, bạn chịu được tới 10 lệnh thua liên tiếp trong ngày (Daily DD 5%) và 20 lệnh thua liên tiếp tổng (Max DD 10%), gần như loại bỏ nguy cơ trượt quỹ vì tâm lý hoặc chuỗi thua tự nhiên.",
  },
  {
    question: "Daily Drawdown (lỗ ngày) 5% được quỹ tính theo Balance hay Equity?",
    answer:
      "Đa số các quỹ lớn (FTMO, Funding Pips, FundedNext) tính giới hạn lỗ ngày dựa trên mức cao hơn giữa Balance đầu ngày và Equity đầu ngày, và kiểm tra liên tục theo Equity đang thả nổi (Floating PnL). Vì vậy bạn luôn phải đặt cứng Stop Loss trước khi vào lệnh để tránh bị quét vi phạm ngay cả khi lệnh chưa đóng.",
  },
  {
    question: "Rủi ro 0.5%/lệnh với mục tiêu 8% cần thắng bao nhiêu lệnh để qua vòng 1?",
    answer:
      "Nếu tỷ lệ R:R trung bình của bạn là 1:2, mỗi lệnh thắng mang về +1% tài khoản -> bạn cần thắng ròng đúng 8 lệnh để đạt 8%. Nếu R:R là 1:3 (+1.5%/lệnh), bạn chỉ cần thắng ròng 6 lệnh là vượt qua vòng 1 mà vẫn giữ tài khoản cực kỳ an toàn.",
  },
  {
    question: "Khi tài khoản đang bị âm 3%–4% tổng quỹ thì có nên giữ nguyên mức rủi ro không?",
    answer:
      "Không nên. Khi tài khoản sụt giảm về vùng -3% đến -4%, các trader quỹ chuyên nghiệp thường kích hoạt quy tắc giảm một nửa rủi ro (ví dụ giảm từ 1% xuống 0.5% hoặc từ 0.5% xuống 0.25%) cho đến khi hồi phục lại mốc vốn ban đầu để bảo vệ tuyệt đối hạn mức Max Drawdown.",
  },
];

export default function KeHoachThiQuyPage() {
  const webAppSchema = getPageWebApplicationSchema({
    name: "Công Cụ Lập Kế Hoạch Thi Quỹ Prop Firm — RiskCalc Pro",
    path: PAGE_PATH,
    description: PAGE_DESC,
    featureList: [
      "Tính giới hạn lỗ ngày (Daily Drawdown) và lỗ tổng (Max Drawdown)",
      "Tính số lệnh thua liên tiếp tối đa trước khi cháy ngày/cháy quỹ",
      "Tính số lệnh thắng ròng cần thiết để qua vòng theo từng mức R:R",
      "Đánh giá độ an toàn kế hoạch thi quỹ real-time",
    ],
  });
  const faqSchema = getCustomFaqSchema(PROP_FAQS);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Kế Hoạch Thi Quỹ Prop Firm", path: PAGE_PATH },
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
            Kế Hoạch Thi Quỹ Prop Firm
          </span>
        </nav>

        <section className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            Công Cụ Lập Kế Hoạch Thi Quỹ Prop Firm &amp; Tính Drawdown Ngày
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-3xl leading-relaxed">
            Thiết lập bài toán quản lý vốn cho tài khoản quỹ $5k – $100k (FTMO,
            The5ers, Funding Pips): biết chính xác số lệnh thua liên tiếp tối đa
            trước khi vi phạm Daily/Max Drawdown và số lệnh thắng cần thiết để
            qua vòng.
          </p>
        </section>

        <CalculatorTabs defaultTab="prop-firm" />

        {/* Deep SEO Guide (500+ words) */}
        <article className="mt-14 border-t border-[#232B3B] pt-10 flex flex-col gap-8 text-sm text-[#94A3B8] leading-relaxed">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-3">
              Bí Quyết Quản Lý Vốn Thi Quỹ Prop Firm Để Vượt Vòng Bền Vững
            </h2>
            <p>
              Trên thực tế, quy mô vốn thực sự bạn được phép sử dụng trong một
              tài khoản quỹ <strong className="text-[#F8FAFC]">$100,000</strong>{" "}
              (với Max Drawdown 10%) chỉ là{" "}
              <strong className="text-[#EF4444]">$10,000</strong>. Nếu bạn giao
              dịch với tâm lý sở hữu $100,000 và đặt rủi ro 2%–3%/lệnh, chỉ cần
              2 lệnh thua liên tiếp trong một buổi tối biến động mạnh của Vàng
              hoặc US100 là tài khoản lập tức chạm ngưỡng{" "}
              <strong className="text-[#F8FAFC]">Daily Drawdown 5%</strong> và
              bị loại ngay lập tức.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                So sánh kế hoạch rủi ro 0.5% vs 1% trên quỹ $100,000
              </h3>
              <p className="mb-3">
                Xét bài thi tiêu chuẩn: Mục tiêu vòng 1{" "}
                <span className="font-mono text-[#10B981]">8% ($8,000)</span>,
                lỗ ngày <span className="font-mono text-[#EF4444]">5% ($5,000)</span>,
                lỗ tổng <span className="font-mono text-[#EF4444]">10% ($10,000)</span>,
                tỷ lệ R:R trung bình 1:2:
              </p>
              <ul className="space-y-2 list-disc pl-4">
                <li>
                  <strong className="text-[#F8FAFC]">
                    Kế hoạch 1% / lệnh ($1,000/lệnh):
                  </strong>{" "}
                  Chịu tối đa <strong>5 lệnh thua liên tiếp/ngày</strong> và{" "}
                  <strong>10 lệnh thua tổng</strong>. Chỉ cần thắng ròng đúng{" "}
                  <span className="font-mono text-[#10B981]">4 lệnh</span> (mỗi
                  lệnh +$2,000) là đạt mục tiêu 8% qua vòng 1.
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">
                    Kế hoạch 0.5% / lệnh ($500/lệnh):
                  </strong>{" "}
                  Chịu tối đa <strong>10 lệnh thua liên tiếp/ngày</strong> và{" "}
                  <strong>20 lệnh thua tổng</strong>. Cần thắng ròng{" "}
                  <span className="font-mono text-[#10B981]">8 lệnh</span> (mỗi
                  lệnh +$1,000). Áp lực tâm lý cực thấp, phù hợp nhất cho đa số
                  trader đánh quỹ không giới hạn thời gian thi.
                </li>
              </ul>
            </div>

            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Quy tắc khóa lỗ ngày cá nhân (Personal Daily Stop)
              </h3>
              <p className="mb-3">
                Đừng bao giờ giao dịch sát ngưỡng Daily Drawdown 5% của quỹ. Hãy
                tự đặt một{" "}
                <strong className="text-[#F8FAFC]">
                  giới hạn dừng giao dịch cá nhân ở mức 2% hoặc tối đa 2 lệnh
                  thua mỗi ngày
                </strong>
                .
              </p>
              <p>
                Khi chạm ngưỡng này, hãy đóng biểu đồ và quay lại vào ngày hôm
                sau. Thói quen này giúp bạn tránh hoàn toàn trạng thái giao dịch
                trả thù (Revenge Trading) — nguyên nhân chiếm tới hơn 70% các
                trường hợp cháy quỹ trong ngày.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC] mb-2">
              Kết hợp đồng bộ quy trình trước mỗi lệnh thi quỹ
            </h3>
            <p>
              Sau khi chốt được số tiền rủi ro chuẩn cho mỗi lệnh trên bảng kế
              hoạch quỹ (ví dụ $500 hoặc $1,000), hãy chuyển ngay sang công cụ{" "}
              <Link
                href="/tinh-lot-vang-xauusd"
                className="text-[#10B981] hover:underline"
              >
                Tính Lot Vàng XAUUSD &amp; Forex
              </Link>{" "}
              để quy đổi ra đúng khối lượng Standard Lot theo khoảng cách Stop
              Loss thực tế, và dùng thêm{" "}
              <Link
                href="/tinh-ky-vong-winrate-rr"
                className="text-[#10B981] hover:underline"
              >
                Tính Kỳ Vọng Winrate &amp; Risk of Ruin
              </Link>{" "}
              để đo lường xác suất gặp chuỗi thua dài của hệ thống bạn đang sử
              dụng.
            </p>
          </div>
        </article>

        {/* FAQ */}
        <section className="mt-12 border-t border-[#232B3B] pt-10">
          <h2 className="text-xl font-bold text-[#F8FAFC] mb-6">
            Câu Hỏi Thường Gặp Khi Quản Lý Vốn Thi Quỹ Prop Firm
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROP_FAQS.map((faq, idx) => (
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
