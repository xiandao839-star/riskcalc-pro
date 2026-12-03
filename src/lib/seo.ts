export const SITE_CONFIG = {
  name: "RiskCalc Pro",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://riskcalc-pro.vercel.app",
  title:
    "RiskCalc Pro — Công Cụ Tính Lot Size Forex, Đòn Bẩy Crypto & Thi Quỹ Prop Firm",
  description:
    "Bộ công cụ tính quản lý vốn giao dịch chuẩn xác 100% real-time: Tính Lot Size Forex/Vàng XAUUSD/US100, tính đòn bẩy & giá thanh lý Crypto Futures, và lập kế hoạch thi quỹ Prop Firm (FTMO, The5ers, Funding Pips).",
  keywords: [
    "tính lot size forex",
    "công cụ tính lot vàng XAUUSD",
    "quản lý vốn forex",
    "tính giá thanh lý crypto futures",
    "tính đòn bẩy futures",
    "kế hoạch thi quỹ prop firm",
    "tính rủi ro FTMO",
    "position size calculator tiếng việt",
    "tính R:R giao dịch",
    "RiskCalc Pro",
  ],
};

export const SITE_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/tinh-lot-vang-xauusd", priority: 0.9 },
  { path: "/tinh-gia-thanh-ly-futures", priority: 0.9 },
  { path: "/ke-hoach-thi-quy-prop-firm", priority: 0.9 },
  { path: "/tinh-ky-vong-winrate-rr", priority: 0.9 },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Công thức tính Lot Size chuẩn trong Forex và Vàng (XAUUSD) là gì?",
    answer:
      "Công thức chuẩn là: Số Lot = Số tiền rủi ro ($) / (Khoảng cách Stop Loss × Giá trị 1 Pip hoặc 1 Điểm trên 1 Standard Lot). Với Vàng (XAUUSD), 1 Standard Lot = 100 oz nên mỗi 1 giá ($1) biến động tương ứng $100 (1 pip = $0.1 tương ứng $10/lot). Ví dụ: Tài khoản $10,000, rủi ro 1% ($100), SL 50 pips (5 giá) -> Lot Size = 100 / (50 × 10) = 0.20 Lot.",
  },
  {
    question: "Nên đặt mức rủi ro bao nhiêu phần trăm (%) mỗi lệnh để an toàn?",
    answer:
      "Các trader chuyên nghiệp và quỹ đầu tư thường giữ mức rủi ro từ 0.5% đến 1% tài khoản cho mỗi lệnh giao dịch (tối đa 2% với tài khoản cá nhân nhỏ). Khi thi quỹ Prop Firm có giới hạn lỗ ngày 5% và lỗ tổng 10%, mức rủi ro tối ưu nhất là 0.5% – 1% mỗi lệnh để chịu được chuỗi 5 đến 10 lệnh thua liên tiếp mà không vi phạm quy tắc quỹ.",
  },
  {
    question: "Giá thanh lý (Liquidation Price) trong Crypto Futures được tính như thế nào?",
    answer:
      "Với chế độ ký quỹ cô lập (Isolated Margin), giá thanh lý ước tính phụ thuộc vào Giá Entry, Đòn bẩy và Tỷ lệ ký quỹ duy trì (MMR, thường từ 0.4% đến 0.5% với BTC/ETH). Lệnh Long có giá thanh lý ≈ Entry × (1 - 1/Đòn bẩy + MMR); lệnh Short có giá thanh lý ≈ Entry × (1 + 1/Đòn bẩy - MMR). Luôn đặt Stop Loss trước giá thanh lý để tránh mất toàn bộ tiền ký quỹ và phí thanh lý.",
  },
  {
    question: "Tại sao cần lập kế hoạch thi quỹ Prop Firm trước khi vào lệnh?",
    answer:
      "Hầu hết trader trượt vòng thử thách Prop Firm (FTMO, The5ers, Funding Pips...) không phải vì chiến lược kém mà vì vào khối lượng quá lớn dẫn đến chạm giới hạn lỗ ngày (Daily Drawdown 4%–5%). Việc tính trước số lệnh thua liên tiếp tối đa và số lệnh thắng cần thiết theo tỷ lệ R:R giúp bạn kiểm soát tâm lý, kỷ luật khối lượng và vượt qua vòng thi ổn định.",
  },
  {
    question: "Tỷ lệ R:R (Risk:Reward) bao nhiêu là hiệu quả cho người giao dịch?",
    answer:
      "Tỷ lệ R:R tối thiểu nên đạt từ 1:2 trở lên. Ở mức R:R 1:2, bạn chỉ cần tỷ lệ thắng (Winrate) trên 33.4% là đã bắt đầu có lợi nhuận dài hạn. Khi kết hợp R:R 1:2 với mức rủi ro 1%/lệnh trong bài thi Prop Firm mục tiêu 8%, bạn chỉ cần thắng ròng đúng 4 lệnh là vượt qua vòng thử thách.",
  },
  {
    question: "RiskCalc Pro có miễn phí và có lưu trữ dữ liệu tài khoản không?",
    answer:
      "RiskCalc Pro hoàn toàn miễn phí và không yêu cầu đăng nhập. Toàn bộ phép tính được xử lý tức thì ngay trên trình duyệt của bạn (client-side real-time), đảm bảo tốc độ phản hồi ngay lập tức và bảo mật tuyệt đối thông tin tài chính cá nhân.",
  },
];

export function getWebApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, iOS, Android",
    inLanguage: "vi",
    description: SITE_CONFIG.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Tính Lot Size Forex, Vàng XAUUSD, Chỉ số US100/US30 và Crypto",
      "Bảng quy đổi lợi nhuận theo các mức R:R 1:1, 1:2, 1:3, 1:5",
      "Tính Đòn bẩy (x1 - x125), Giá thanh lý, Lãi/Lỗ và R:R Crypto Futures",
      "Lập Kế hoạch Thi Quỹ Prop Firm (FTMO, The5ers, Funding Pips)",
      "Tính Kỳ vọng toán học (Expectancy), Winrate & Risk of Ruin",
    ],
  };
}

export function getPageWebApplicationSchema(params: {
  name: string;
  path: string;
  description: string;
  featureList: string[];
}) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    url: `${baseUrl}${params.path}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, iOS, Android",
    inLanguage: "vi",
    description: params.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: params.featureList,
  };
}

export function getCustomFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getFaqPageSchema() {
  return getCustomFaqSchema(FAQ_ITEMS);
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}
