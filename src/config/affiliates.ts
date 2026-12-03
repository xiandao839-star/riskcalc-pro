export type PartnerCategory = "forex" | "crypto" | "prop";

export interface AffiliatePartner {
  id: string;
  category: PartnerCategory;
  badge: string;
  name: string;
  tagline: string;
  bonusText: string;
  ctaLabel: string;
  url: string;
  enabled: boolean;
}

/**
 * Cấu hình đối tác tập trung (Affiliate Config).
 * Chỉ cần điền link ref thật vào trường `url` và bật/tắt `enabled: true/false`
 * để tự động áp dụng cho toàn bộ website RiskCalc Pro.
 */
export const AFFILIATE_PARTNERS: AffiliatePartner[] = [
  {
    id: "forex-gold-partner",
    category: "forex",
    badge: "Sàn Forex & Vàng",
    name: "Exness Pro — Giao Dịch Vàng XAUUSD",
    tagline:
      "Spread Vàng XAUUSD siêu thấp, khớp lệnh tức thì, nạp rút tự động 24/7 không phí ẩn.",
    bonusText: "Miễn phí qua đêm (Swap-Free) cho XAUUSD & Forex",
    ctaLabel: "Mở tài khoản ưu đãi",
    url: "#",
    enabled: true,
  },
  {
    id: "crypto-futures-partner",
    category: "crypto",
    badge: "Sàn Crypto Futures",
    name: "OKX / Bybit Futures — Đòn Bẩy x125",
    tagline:
      "Thanh khoản phái sinh top đầu thế giới, biểu đồ chuẩn xác, hỗ trợ Isolated & Cross Margin.",
    bonusText: "Hoàn phí giao dịch 20% + Quà chào mừng tới $30,000",
    ctaLabel: "Nhận hoàn phí 20%",
    url: "#",
    enabled: true,
  },
  {
    id: "prop-firm-partner",
    category: "prop",
    badge: "Quỹ Cấp Vốn Prop Firm",
    name: "Funding Pips / FTMO — Quỹ Tới $200,000",
    tagline:
      "Chia lợi nhuận lên đến 90%, rút lợi nhuận định kỳ nhanh chóng, quy tắc Drawdown minh bạch.",
    bonusText: "Giảm 10% phí đăng ký thi quỹ + Hoàn phí vòng 1",
    ctaLabel: "Đăng ký thi quỹ",
    url: "#",
    enabled: true,
  },
];
