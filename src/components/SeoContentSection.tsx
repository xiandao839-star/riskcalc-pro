import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/seo";

export function SeoContentSection() {
  return (
    <div className="mt-16 sm:mt-20 space-y-16">
      {/* User Guide Section */}
      <section
        id="huong-dan"
        aria-labelledby="heading-huong-dan"
        className="space-y-6"
      >
        <div className="max-w-2xl">
          <h2
            id="heading-huong-dan"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]"
          >
            Hướng dẫn sử dụng bộ công cụ RiskCalc Pro
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-2 leading-relaxed">
            Quản lý vốn kỷ luật là yếu tố sống còn giúp trader tồn tại và tăng
            trưởng bền vững trên thị trường Forex, Vàng (XAUUSD), Crypto Futures
            và các vòng thử thách Prop Firm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="bg-[#131822] border border-[#232B3B] rounded-2xl p-6 space-y-3">
            <span className="inline-block text-xs font-mono font-semibold text-[#10B981]">
              01 / FOREX &amp; XAUUSD
            </span>
            <h3 className="text-lg font-semibold text-[#F8FAFC]">
              Cách tính Lot Size chuẩn xác
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Chọn cặp tiền hoặc tài sản cần giao dịch (XAUUSD, EURUSD, US100,
              BTCUSD...), nhập số dư tài khoản, tỷ lệ rủi ro mong muốn (khuyến
              nghị 0.5% – 2%) và khoảng cách Stop Loss. Công cụ tự động xuất ra
              số Standard Lot, Mini Lot, Micro Lot và bảng lợi nhuận theo R:R
              1:1 đến 1:5.
            </p>
            <div className="pt-2 border-t border-[#232B3B] text-xs font-mono text-[#CBD5E1]">
              Lot = (Số dư × % Rủi ro) / (SL × Giá trị 1 Pip)
            </div>
          </article>

          <article className="bg-[#131822] border border-[#232B3B] rounded-2xl p-6 space-y-3">
            <span className="inline-block text-xs font-mono font-semibold text-[#10B981]">
              02 / CRYPTO FUTURES
            </span>
            <h3 className="text-lg font-semibold text-[#F8FAFC]">
              Kiểm soát đòn bẩy &amp; giá thanh lý
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Chọn chiều LONG hoặc SHORT, nhập vốn ký quỹ (Margin), mức đòn bẩy
              từ x1 đến x125 cùng 3 mốc giá Entry, Stop Loss và Take Profit. Hệ
              thống tự động ước tính giá thanh lý (Isolated Margin), tổng giá
              trị vị thế, lãi/lỗ dự kiến (USD &amp; % ROE) và cảnh báo ngay nếu
              SL nằm sau giá thanh lý.
            </p>
            <div className="pt-2 border-t border-[#232B3B] text-xs font-mono text-[#CBD5E1]">
              Vị thế = Margin × Đòn bẩy · Luôn đặt SL trước Liquidation
            </div>
          </article>

          <article className="bg-[#131822] border border-[#232B3B] rounded-2xl p-6 space-y-3">
            <span className="inline-block text-xs font-mono font-semibold text-[#10B981]">
              03 / PROP FIRM PLANNER
            </span>
            <h3 className="text-lg font-semibold text-[#F8FAFC]">
              Lập kế hoạch vượt qua quỹ Prop Firm
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Chọn quy mô quỹ ($5k – $100k), mục tiêu lợi nhuận (8% / 10%), giới
              hạn lỗ ngày (5%) và lỗ tổng (10%). Công cụ tính rõ bạn chịu được
              tối đa bao nhiêu lệnh thua liên tiếp trước khi vi phạm quy tắc
              quỹ, đồng thời chỉ ra chính xác số lệnh thắng cần thiết để vượt
              vòng theo từng tỷ lệ R:R.
            </p>
            <div className="pt-2 border-t border-[#232B3B] text-xs font-mono text-[#CBD5E1]">
              Khuyến nghị thi quỹ: Rủi ro 0.5% – 1%/lệnh · R:R ≥ 1:2
            </div>
          </article>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        aria-labelledby="heading-faq"
        className="space-y-6"
      >
        <div className="max-w-2xl">
          <h2
            id="heading-faq"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]"
          >
            Câu hỏi thường gặp về quản lý vốn (FAQ)
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-2 leading-relaxed">
            Giải đáp nhanh các thắc mắc phổ biến về công thức tính Lot Size,
            giá thanh lý Futures và chiến lược quản trị rủi ro khi thi quỹ.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group bg-[#131822] border border-[#232B3B] rounded-2xl transition-colors open:border-[#334155]"
            >
              <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 cursor-pointer list-none select-none">
                <h3 className="text-sm sm:text-base font-semibold text-[#F8FAFC] leading-snug">
                  {item.question}
                </h3>
                <ChevronDown className="w-4 h-4 text-[#94A3B8] shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-5 sm:px-6 pb-5 pt-4 text-sm text-[#94A3B8] leading-relaxed border-t border-[#232B3B]/60 mt-1">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
