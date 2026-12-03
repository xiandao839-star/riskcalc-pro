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

const PAGE_PATH = "/tinh-gia-thanh-ly-futures";
const PAGE_TITLE =
  "Tính Giá Thanh Lý Futures & Đòn Bẩy Crypto (x1 – x125) Chuẩn Xác";
const PAGE_DESC =
  "Công cụ tính giá thanh lý Crypto Futures (Long/Short) theo Margin USDT và đòn bẩy x1–x125. Tự động tính Giá trị vị thế, Lãi/Lỗ ($ & % ROE), R:R và cảnh báo cháy lệnh.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  keywords: [
    "tính giá thanh lý futures",
    "công cụ tính đòn bẩy crypto",
    "tính liquidation price binance okx bybit",
    "tính lãi lỗ crypto futures",
    "quản lý vốn đánh futures",
    "isolated margin liquidation calculator",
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

const FUTURES_FAQS: FaqItem[] = [
  {
    question: "Đòn bẩy x10, x20 và x50 cách giá thanh lý bao nhiêu phần trăm?",
    answer:
      "Ở chế độ Isolated Margin với tỷ lệ ký quỹ duy trì (MMR) khoảng 0.4%: đòn bẩy x10 chịu được biến động ngược chiều khoảng 9.6%; đòn bẩy x20 chịu được khoảng 4.6%; còn đòn bẩy x50 chỉ chịu được vỏn vẹn 1.6% biến động giá trước khi bị thanh lý toàn bộ vốn ký quỹ.",
  },
  {
    question: "Nên chọn chế độ Isolated Margin hay Cross Margin khi đánh Crypto Futures?",
    answer:
      "Người mới và trader muốn kiểm soát rủi ro chặt chẽ nên ưu tiên Isolated Margin vì mức lỗ tối đa bị khóa cứng trong phần vốn ký quỹ của riêng lệnh đó. Cross Margin dùng toàn bộ số dư ví Futures để gồng lỗ — nếu không đặt Stop Loss, một cú quét mạnh của BTC có thể thanh lý sạch toàn bộ tài khoản.",
  },
  {
    question: "Tại sao giá thanh lý thực tế trên sàn Binance/OKX/Bybit có thể lệch nhẹ so với ước tính?",
    answer:
      "Giá thanh lý trên sàn phụ thuộc thêm vào bậc tỷ lệ ký quỹ duy trì (Maintenance Margin Tier — vị thế càng lớn MMR càng tăng), phí đóng lệnh thanh lý (Liquidation Fee) và phí Funding Rate tích lũy theo mỗi 8 giờ. Vì vậy luôn đặt Stop Loss cách xa giá thanh lý một khoảng an toàn.",
  },
  {
    question: "Đòn bẩy cao có giúp kiếm nhiều tiền hơn không?",
    answer:
      "Đòn bẩy chỉ giúp giảm số vốn ký quỹ (Margin) cần bỏ ra để mở cùng một quy mô vị thế, chứ không làm thay đổi quy tắc rủi ro. Nếu bạn tăng đòn bẩy mà vẫn giữ nguyên Margin lớn, giá thanh lý sẽ áp sát Entry và chỉ một nhịp nhiễu giá nhỏ cũng khiến bạn mất trắng lệnh.",
  },
];

export default function TinhGiaThanhLyFuturesPage() {
  const webAppSchema = getPageWebApplicationSchema({
    name: "Công Cụ Tính Giá Thanh Lý & Đòn Bẩy Crypto Futures — RiskCalc Pro",
    path: PAGE_PATH,
    description: PAGE_DESC,
    featureList: [
      "Tính giá thanh lý Isolated Margin cho lệnh Long & Short",
      "Hỗ trợ thanh trượt đòn bẩy x1 đến x125",
      "Tính Giá trị vị thế, Lãi/Lỗ ($ và % ROE) và tỷ lệ R:R",
      "Cảnh báo tự động khi Stop Loss vượt quá giá thanh lý",
    ],
  });
  const faqSchema = getCustomFaqSchema(FUTURES_FAQS);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Tính Giá Thanh Lý Futures", path: PAGE_PATH },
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
            Tính Giá Thanh Lý Futures
          </span>
        </nav>

        <section className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            Công Cụ Tính Giá Thanh Lý Crypto Futures &amp; Đòn Bẩy (x1 – x125)
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-3xl leading-relaxed">
            Kiểm tra trước giá thanh lý ước tính (Liquidation Price), quy mô vị
            thế, lãi/lỗ dự kiến ($ và % ROE) và tỷ lệ R:R trước khi bấm lệnh
            Long/Short trên Binance, OKX, Bybit hay Bitget.
          </p>
        </section>

        <CalculatorTabs defaultTab="crypto-futures" />

        {/* Deep SEO Guide (500+ words) */}
        <article className="mt-14 border-t border-[#232B3B] pt-10 flex flex-col gap-8 text-sm text-[#94A3B8] leading-relaxed">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-3">
              Hiểu Đúng Công Thức Tính Giá Thanh Lý &amp; Đòn Bẩy Crypto Futures
            </h2>
            <p>
              Thị trường Crypto Futures vận hành 24/7 với biên độ biến động lớn
              hơn nhiều lần so với chứng khoán hay Forex. Việc sử dụng đòn bẩy
              (Leverage) cao như x20, x50 hay x100 mà không tính trước{" "}
              <strong className="text-[#F8FAFC]">
                Giá thanh lý (Liquidation Price)
              </strong>{" "}
              là nguyên nhân hàng đầu khiến trader bị sàn đóng lệnh cưỡng bức
              ngay trước khi giá đảo chiều đi đúng nhận định.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Công thức tính Liquidation Price (Isolated)
              </h3>
              <p className="mb-3">
                Với tỷ lệ ký quỹ duy trì tiêu chuẩn của các cặp thanh khoản lớn
                (BTCUSDT, ETHUSDT) là{" "}
                <span className="font-mono text-[#F8FAFC]">MMR = 0.4%</span>:
              </p>
              <div className="space-y-2 font-mono text-xs mb-3">
                <div className="p-3 rounded-lg bg-[#0B0E14] border border-[#232B3B] text-[#10B981]">
                  LONG: Giá thanh lý ≈ Entry × (1 − 1/Đòn bẩy + 0.004)
                </div>
                <div className="p-3 rounded-lg bg-[#0B0E14] border border-[#232B3B] text-[#EF4444]">
                  SHORT: Giá thanh lý ≈ Entry × (1 + 1/Đòn bẩy − 0.004)
                </div>
              </div>
              <p>
                Giá trị vị thế (Notional Size) bằng{" "}
                <strong className="text-[#F8FAFC]">Margin × Đòn bẩy</strong>. Lãi
                hoặc lỗ thực tế luôn tính trên tổng Giá trị vị thế này chứ không
                chỉ tính trên tiền ký quỹ ban đầu.
              </p>
            </div>

            <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                Ví dụ thực tế lệnh LONG BTCUSDT x20
              </h3>
              <p className="mb-2">
                Giả sử bạn mở lệnh <strong className="text-[#10B981]">LONG</strong>{" "}
                Bitcoin với vốn ký quỹ (Margin) là{" "}
                <span className="font-mono text-[#F8FAFC]">$500 USDT</span>, đòn
                bẩy <span className="font-mono text-[#F8FAFC]">x20</span> tại giá
                Entry <span className="font-mono text-[#F8FAFC]">$95,000</span>:
              </p>
              <ul className="space-y-2 list-disc pl-4">
                <li>
                  <strong className="text-[#F8FAFC]">Giá trị vị thế:</strong>{" "}
                  $500 × 20 ={" "}
                  <span className="font-mono text-[#F8FAFC]">$10,000</span> (≈
                  0.1053 BTC).
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">
                    Giá thanh lý ước tính:
                  </strong>{" "}
                  95,000 × (1 − 0.05 + 0.004) ={" "}
                  <span className="font-mono text-[#EF4444]">$90,630</span>{" "}
                  (chỉ cần BTC giảm 4.6% là cháy lệnh).
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">
                    Đặt SL $93,100 (-2%) &amp; TP $100,700 (+6%):
                  </strong>{" "}
                  Lỗ tối đa{" "}
                  <span className="font-mono text-[#EF4444]">-$200 (-40% ROE)</span>,
                  lãi kỳ vọng{" "}
                  <span className="font-mono text-[#10B981]">+$600 (+120% ROE)</span>,
                  đạt tỷ lệ R:R chuẩn{" "}
                  <span className="font-mono text-[#10B981]">1 : 3.00</span> và
                  nằm an toàn bên trên giá thanh lý.
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC] mb-2">
              Mẹo quản trị rủi ro tối ưu cho Crypto Futures Trader
            </h3>
            <p>
              Thay vì chọn đòn bẩy theo cảm hứng, hãy xác định trước số tiền tối
              đa bạn sẵn sàng mất nếu chạm Stop Loss (ví dụ 1%–2% tổng tài
              khoản), sau đó điều chỉnh Margin và Đòn bẩy sao cho{" "}
              <strong className="text-[#F8FAFC]">
                Lỗ dự kiến tại SL đúng bằng số tiền rủi ro đó
              </strong>{" "}
              và Giá thanh lý luôn nằm xa phía sau Stop Loss. Ngoài ra, bạn nên
              kiểm tra thêm{" "}
              <Link
                href="/tinh-ky-vong-winrate-rr"
                className="text-[#10B981] hover:underline"
              >
                Kỳ vọng toán học &amp; Risk of Ruin
              </Link>{" "}
              để biết chiến lược Futures của mình có dương kỳ vọng dài hạn hay
              không.
            </p>
          </div>
        </article>

        {/* FAQ */}
        <section className="mt-12 border-t border-[#232B3B] pt-10">
          <h2 className="text-xl font-bold text-[#F8FAFC] mb-6">
            Câu Hỏi Thường Gặp Về Đòn Bẩy &amp; Giá Thanh Lý Futures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FUTURES_FAQS.map((faq, idx) => (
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
