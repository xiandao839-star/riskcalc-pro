export type Locale = "en" | "vi";

export interface RoutePair {
  key: "home" | "xauusd" | "futures" | "prop" | "expectancy";
  en: string;
  vi: string;
  priority: number;
}

export const ROUTE_PAIRS: RoutePair[] = [
  { key: "home", en: "/", vi: "/vi", priority: 1.0 },
  {
    key: "xauusd",
    en: "/en/xauusd-lot-size-calculator",
    vi: "/tinh-lot-vang-xauusd",
    priority: 0.9,
  },
  {
    key: "futures",
    en: "/en/crypto-futures-liquidation-calculator",
    vi: "/tinh-gia-thanh-ly-futures",
    priority: 0.9,
  },
  {
    key: "prop",
    en: "/en/prop-firm-drawdown-calculator",
    vi: "/ke-hoach-thi-quy-prop-firm",
    priority: 0.9,
  },
  {
    key: "expectancy",
    en: "/en/winrate-expectancy-calculator",
    vi: "/tinh-ky-vong-winrate-rr",
    priority: 0.9,
  },
];

export function getRoutePair(key: RoutePair["key"]): RoutePair {
  return ROUTE_PAIRS.find((r) => r.key === key) ?? ROUTE_PAIRS[0];
}

export function getAlternatePath(
  pathname: string,
  targetLocale: Locale
): string {
  const normalized = pathname === "/en" ? "/" : pathname.replace(/\/$/, "") || "/";
  const match = ROUTE_PAIRS.find(
    (r) => r.en === normalized || r.vi === normalized
  );
  if (match) {
    return targetLocale === "en" ? match.en : match.vi;
  }
  return targetLocale === "en" ? "/" : "/vi";
}

export const NAV_COPY: Record<
  Locale,
  {
    homeLabel: string;
    links: { href: string; label: string }[];
    footerToolsHeading: string;
    footerDesc: string;
    footerDisclaimer: string;
  }
> = {
  en: {
    homeLabel: "All Calculators",
    links: [
      { href: "/en/xauusd-lot-size-calculator", label: "XAUUSD Lot Size" },
      {
        href: "/en/crypto-futures-liquidation-calculator",
        label: "Futures Liquidation",
      },
      { href: "/en/prop-firm-drawdown-calculator", label: "Prop Firm Planner" },
      { href: "/en/winrate-expectancy-calculator", label: "Winrate & R:R" },
    ],
    footerToolsHeading: "Trading Calculators",
    footerDesc:
      "Fast position sizing, crypto futures liquidation, and prop firm risk tools. Runs locally in your browser with no sign-up.",
    footerDisclaimer:
      "Disclaimer: Results are for risk planning only and exclude live broker spread, swap, or funding fees. Leveraged trading carries high risk.",
  },
  vi: {
    homeLabel: "Tất cả công cụ",
    links: [
      { href: "/tinh-lot-vang-xauusd", label: "Tính Lot Vàng" },
      { href: "/tinh-gia-thanh-ly-futures", label: "Thanh Lý Futures" },
      { href: "/ke-hoach-thi-quy-prop-firm", label: "Thi Quỹ Prop Firm" },
      { href: "/tinh-ky-vong-winrate-rr", label: "Kỳ Vọng & R:R" },
    ],
    footerToolsHeading: "Công cụ quản lý vốn",
    footerDesc:
      "Tính nhanh Lot Size XAUUSD, giá thanh lý Crypto Futures và kế hoạch Drawdown thi quỹ. Chạy trực tiếp trên trình duyệt, không cần đăng nhập.",
    footerDisclaimer:
      "Lưu ý: Số liệu dùng để tính rủi ro tham khảo, chưa gồm spread, swap hoặc phí funding thực tế của sàn. Giao dịch đòn bẩy có rủi ro cao.",
  },
};

export const HOME_COPY: Record<
  Locale,
  {
    h1: string;
    subtitle: string;
    featuredTools: { href: string; title: string; desc: string }[];
    openTool: string;
    guideHeading: string;
    guideItems: { title: string; bullets: string[] }[];
    faqHeading: string;
    faqs: { question: string; answer: string }[];
  }
> = {
  en: {
    h1: "Position Size & Risk Calculator",
    subtitle:
      "Calculate exact lot size, futures liquidation, and prop firm drawdown in seconds.",
    featuredTools: [
      {
        href: "/en/xauusd-lot-size-calculator",
        title: "XAUUSD Lot Size",
        desc: "Switch between Pips and Price ($), get exact Gold lots and 1:1 to 1:5 R:R payouts.",
      },
      {
        href: "/en/crypto-futures-liquidation-calculator",
        title: "Futures Liquidation",
        desc: "Isolated margin x1 to x125. Check liquidation price, ROE%, and SL danger alerts.",
      },
      {
        href: "/en/prop-firm-drawdown-calculator",
        title: "Prop Firm Drawdown",
        desc: "Max losing streak before daily/total breach and exact net wins needed to pass.",
      },
      {
        href: "/en/winrate-expectancy-calculator",
        title: "Winrate & Expectancy",
        desc: "Check edge per trade (R), Profit Factor, losing streak odds, and Risk of Ruin.",
      },
    ],
    openTool: "Open calculator",
    guideHeading: "Quick Usage Guide",
    guideItems: [
      {
        title: "1. Forex, Gold (XAUUSD) & Index Lot Size",
        bullets: [
          "Pick your symbol (XAUUSD, EURUSD, US100, BTCUSD).",
          "Enter account balance, risk % (0.5% to 2%), and Stop Loss distance.",
          "Copy the exact Standard Lot size and check 1:1 to 1:5 profit targets.",
        ],
      },
      {
        title: "2. Crypto Futures Leverage & Liquidation",
        bullets: [
          "Select LONG or SHORT, enter USDT margin, and set leverage (x1 to x125).",
          "Input Entry, Stop Loss, and Take Profit prices.",
          "Verify your SL sits safely ahead of the estimated liquidation price.",
        ],
      },
      {
        title: "3. Prop Firm Drawdown Planner",
        bullets: [
          "Select challenge size ($5k to $100k), profit target, and daily/max loss rules.",
          "Set your risk per trade (0.5% to 1% is standard for FTMO & Funding Pips).",
          "See how many straight losses breach the account and how many wins pass it.",
        ],
      },
    ],
    faqHeading: "Trader FAQ",
    faqs: [
      {
        question: "How is XAUUSD lot size calculated?",
        answer:
          "Lot Size = Dollar Risk / (SL in Pips x $10). For Gold, 1 Standard Lot = 100 oz, so $1 price move (10 pips) = $100. Example: $10,000 account, 1% risk ($100), 50-pip SL ($5) = 0.20 Lots.",
      },
      {
        question: "What risk % per trade is safe for prop firms?",
        answer:
          "Use 0.5% to 1% per trade. With a 5% daily loss limit, 0.5% risk gives you a 10-trade losing buffer per day and 20 losses before hitting 10% max drawdown.",
      },
      {
        question: "How is Isolated Futures liquidation price estimated?",
        answer:
          "Long Liq ~ Entry x (1 - 1/Leverage + MMR). Short Liq ~ Entry x (1 + 1/Leverage - MMR), using 0.4% MMR. Always place your Stop Loss before liquidation.",
      },
      {
        question: "What R:R ratio do I need to stay profitable?",
        answer:
          "At 1:2 R:R, you only need a 33.4% winrate to break even. Pair 1:2 R:R with 1% risk on an 8% prop target and you pass with just 4 net winning trades.",
      },
    ],
  },
  vi: {
    h1: "Tính Lot Size & Quản Lý Vốn",
    subtitle:
      "Tính nhanh khối lượng vào lệnh XAUUSD, giá thanh lý Futures và giới hạn lỗ thi quỹ.",
    featuredTools: [
      {
        href: "/tinh-lot-vang-xauusd",
        title: "Tính Lot Vàng XAUUSD",
        desc: "Đổi nhanh Pips hoặc Giá ($), ra đúng số Lot chuẩn và bảng lãi R:R 1:1 đến 1:5.",
      },
      {
        href: "/tinh-gia-thanh-ly-futures",
        title: "Thanh Lý Crypto Futures",
        desc: "Isolated x1 đến x125. Xem giá thanh lý, lãi/lỗ ROE% và cảnh báo SL chạm thanh lý.",
      },
      {
        href: "/ke-hoach-thi-quy-prop-firm",
        title: "Kế Hoạch Thi Quỹ",
        desc: "Tính số lệnh thua tối đa trước khi cháy ngày/cháy quỹ và số lệnh thắng qua vòng.",
      },
      {
        href: "/tinh-ky-vong-winrate-rr",
        title: "Kỳ Vọng Winrate & R:R",
        desc: "Đo kỳ vọng toán học (R), Profit Factor, xác suất chuỗi thua và Risk of Ruin.",
      },
    ],
    openTool: "Mở công cụ",
    guideHeading: "Hướng Dẫn Nhanh",
    guideItems: [
      {
        title: "1. Tính Lot Size Forex, Vàng (XAUUSD) & Chỉ số",
        bullets: [
          "Chọn cặp giao dịch (XAUUSD, EURUSD, US100, BTCUSD).",
          "Nhập số dư, % rủi ro (nên giữ 0.5% đến 2%) và khoảng cách Stop Loss.",
          "Lấy đúng số Standard Lot cần vào và xem trước tiền lãi ở mức R:R 1:1 đến 1:5.",
        ],
      },
      {
        title: "2. Tính Đòn Bẩy & Giá Thanh Lý Futures",
        bullets: [
          "Chọn LONG hoặc SHORT, nhập vốn ký quỹ USDT và kéo đòn bẩy x1 đến x125.",
          "Điền giá Entry, Stop Loss và Take Profit.",
          "Kiểm tra chắc chắn Stop Loss nằm trước giá thanh lý ước tính.",
        ],
      },
      {
        title: "3. Lập Kế Hoạch Thi Quỹ Prop Firm",
        bullets: [
          "Chọn quy mô quỹ ($5k đến $100k), mục tiêu lợi nhuận và giới hạn lỗ ngày/tổng.",
          "Chọn mức rủi ro mỗi lệnh (0.5% đến 1% là mức an toàn cho FTMO, Funding Pips).",
          "Xem số lệnh thua liên tiếp tối đa và số lệnh thắng cần có để qua vòng.",
        ],
      },
    ],
    faqHeading: "Câu Hỏi Thường Gặp",
    faqs: [
      {
        question: "Công thức tính Lot Vàng XAUUSD là gì?",
        answer:
          "Số Lot = Tiền rủi ro ($) / (SL theo Pips x $10). 1 Lot Vàng = 100 oz, biến động $1 (10 pips) = $100. Ví dụ: Vốn $10,000, rủi ro 1% ($100), SL 50 pips (5 giá) -> vào 0.20 Lot.",
      },
      {
        question: "Thi quỹ Prop Firm nên đi rủi ro bao nhiêu % mỗi lệnh?",
        answer:
          "Nên đi 0.5% đến 1% mỗi lệnh. Với giới hạn lỗ ngày 5%, rủi ro 0.5%/lệnh cho phép chịu 10 lệnh thua liên tiếp trong ngày và 20 lệnh trước khi chạm lỗ tổng 10%.",
      },
      {
        question: "Giá thanh lý Isolated Futures tính như thế nào?",
        answer:
          "Long ~ Entry x (1 - 1/Đòn bẩy + 0.004). Short ~ Entry x (1 + 1/Đòn bẩy - 0.004). Luôn đặt Stop Loss trước giá thanh lý để không bị sàn quét toàn bộ ký quỹ.",
      },
      {
        question: "Tỷ lệ R:R bao nhiêu thì dễ có lãi dài hạn?",
        answer:
          "Từ 1:2 trở lên. Ở R:R 1:2, chỉ cần thắng trên 33.4% số lệnh là bắt đầu có lãi. Khi thi quỹ mục tiêu 8% với rủi ro 1%/lệnh, chỉ cần thắng ròng 4 lệnh là qua vòng.",
      },
    ],
  },
};
