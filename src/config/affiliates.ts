import type { Locale } from "@/lib/i18n";

export type PartnerCategory = "forex" | "crypto" | "prop";

export interface AffiliatePartnerCopy {
  badge: string;
  name: string;
  tagline: string;
  bonusText: string;
  ctaLabel: string;
}

export interface AffiliatePartner {
  id: string;
  category: PartnerCategory;
  url: string;
  enabled: boolean;
  copy: Record<Locale, AffiliatePartnerCopy>;
}

/**
 * Centralized affiliate config.
 * Replace `url` with your referral link and toggle `enabled` to update site-wide.
 */
export const AFFILIATE_PARTNERS: AffiliatePartner[] = [
  {
    id: "forex-gold-partner",
    category: "forex",
    url: "#",
    enabled: true,
    copy: {
      en: {
        badge: "Forex & Gold Broker",
        name: "Exness Pro (XAUUSD)",
        tagline:
          "Raw Gold spreads from 0.0 pips, fast execution, and instant 24/7 withdrawals.",
        bonusText: "Swap-Free on XAUUSD & Major Forex pairs",
        ctaLabel: "Open Account",
      },
      vi: {
        badge: "Sàn Forex & Vàng",
        name: "Exness Pro (Vàng XAUUSD)",
        tagline:
          "Spread Vàng XAUUSD thấp, khớp lệnh nhanh, nạp rút tự động 24/7.",
        bonusText: "Miễn phí qua đêm (Swap-Free) cho XAUUSD & Forex",
        ctaLabel: "Mở tài khoản",
      },
    },
  },
  {
    id: "crypto-futures-partner",
    category: "crypto",
    url: "#",
    enabled: true,
    copy: {
      en: {
        badge: "Crypto Futures",
        name: "OKX / Bybit Futures",
        tagline:
          "Deep perpetual liquidity, low maker/taker fees, up to x125 isolated leverage.",
        bonusText: "20% fee rebate + up to $30,000 welcome bonus",
        ctaLabel: "Claim 20% Rebate",
      },
      vi: {
        badge: "Sàn Crypto Futures",
        name: "OKX / Bybit Futures",
        tagline:
          "Thanh khoản Futures sâu, phí giao dịch thấp, hỗ trợ Isolated & Cross đến x125.",
        bonusText: "Hoàn phí 20% + Quà chào mừng tới $30,000",
        ctaLabel: "Nhận hoàn phí 20%",
      },
    },
  },
  {
    id: "prop-firm-partner",
    category: "prop",
    url: "#",
    enabled: true,
    copy: {
      en: {
        badge: "Prop Firm",
        name: "Funding Pips / FTMO",
        tagline:
          "Up to $200,000 funded accounts, 80% to 90% profit split, transparent drawdown rules.",
        bonusText: "10% off challenge fee + Phase 1 refund",
        ctaLabel: "Start Challenge",
      },
      vi: {
        badge: "Quỹ Prop Firm",
        name: "Funding Pips / FTMO",
        tagline:
          "Cấp vốn đến $200,000, chia lãi 80% đến 90%, quy tắc Drawdown rõ ràng.",
        bonusText: "Giảm 10% phí thi quỹ + Hoàn phí vòng 1",
        ctaLabel: "Đăng ký thi quỹ",
      },
    },
  },
];
