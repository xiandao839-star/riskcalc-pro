import type { Locale, RoutePair } from "./i18n";
import type { GuideBlock } from "@/components/ToolLandingView";
import type { FaqItem } from "./seo";

export interface ToolPageContent {
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  breadcrumb: string;
  h1: string;
  subtitle: string;
  guideHeading: string;
  guideBlocks: GuideBlock[];
  faqHeading: string;
  faqs: FaqItem[];
  schemaName: string;
  features: string[];
}

export const TOOL_CONTENT: Record<
  Exclude<RoutePair["key"], "home">,
  Record<Locale, ToolPageContent>
> = {
  xauusd: {
    en: {
      metaTitle: "XAUUSD Lot Size Calculator (Gold Position Sizing)",
      metaDesc:
        "Calculate exact XAUUSD Gold lot size by balance, risk %, and Stop Loss in pips or price ($). Includes 1:1 to 1:5 R:R profit table.",
      keywords: [
        "xauusd lot size calculator",
        "gold lot size calculator",
        "xauusd pip value",
        "gold position size calculator",
        "forex lot calculator",
      ],
      breadcrumb: "XAUUSD Lot Size",
      h1: "XAUUSD Lot Size Calculator",
      subtitle:
        "Calculate exact Gold lot size by Pips or Price ($) with 1:1 to 1:5 R:R targets.",
      guideHeading: "How to Size Gold (XAUUSD) Trades",
      guideBlocks: [
        {
          title: "Gold Lot Size Formula",
          formula: "Lot Size = Risk ($) / (SL in Pips x $10)",
          bullets: [
            "1.00 Standard Lot of XAUUSD = 100 troy oz.",
            "1 pip = $0.10 move ($10 per Standard Lot). $1.00 price move = $100 per Lot.",
            "Switch between Pips and Price ($) directly next to the SL input.",
          ],
        },
        {
          title: "Real Trade Examples",
          bullets: [
            "$10,000 account, 1% risk ($100), 40-pip SL ($4) -> Enter 0.25 Lots. 1:3 TP pays +$300.",
            "$2,000 account, 1% risk ($20), 50-pip SL ($5) -> Enter 0.04 Lots.",
            "During NY news (CPI, NFP), widen SL and cut lot size so dollar risk stays fixed.",
          ],
        },
      ],
      faqHeading: "XAUUSD Sizing FAQ",
      faqs: [
        {
          question: "How much is 1 pip on 1.00 Lot of XAUUSD?",
          answer:
            "On standard brokers (100 oz contract), 1 pip ($0.10 price move) equals $10 on 1.00 Lot, $1 on 0.10 Lot, and $0.10 on 0.01 Lot.",
        },
        {
          question: "What lot size should I use on a $1,000 Gold account?",
          answer:
            "Risking 1% ($10) with a 50-pip ($5) Stop Loss gives 0.02 Lots. With a wider 100-pip ($10) Stop Loss, use 0.01 Lots.",
        },
        {
          question: "Should I measure Gold Stop Loss in Pips or Price ($)?",
          answer:
            "Either works. Moving from 2,650 to 2,645 is a $5 price move or 50 pips. Use the Pips / Price ($) toggle in the calculator to match your chart.",
        },
        {
          question: "Why do traders blow accounts on XAUUSD?",
          answer:
            "Trading a fixed lot size regardless of Stop Loss width. Always adjust lot size to your SL distance so every loss costs the exact same %.",
        },
      ],
      schemaName: "XAUUSD Lot Size Calculator | RiskCalc Pro",
      features: [
        "XAUUSD Gold lot calculation in Pips or Price ($)",
        "Standard, Mini, and Micro lot breakdown",
        "1:1, 1:2, 1:3, and 1:5 R:R profit table",
      ],
    },
    vi: {
      metaTitle: "Tính Lot Vàng XAUUSD Chuẩn (Pips & Giá)",
      metaDesc:
        "Tính nhanh khối lượng Lot Vàng XAUUSD theo số dư, % rủi ro và Stop Loss (Pips hoặc Giá). Xem sẵn bảng lãi theo R:R 1:1 đến 1:5.",
      keywords: [
        "tính lot vàng xauusd",
        "cách tính lot vàng chuẩn",
        "1 lot vàng bao nhiêu đô",
        "1 pip vàng bao nhiêu tiền",
        "tính lot size forex",
      ],
      breadcrumb: "Tính Lot Vàng XAUUSD",
      h1: "Tính Lot Vàng XAUUSD",
      subtitle:
        "Tính nhanh số Lot Vàng theo Pips hoặc Giá ($) kèm bảng lãi R:R 1:1 đến 1:5.",
      guideHeading: "Cách Tính Lot Vàng Thực Chiến",
      guideBlocks: [
        {
          title: "Công thức tính Lot Vàng chuẩn",
          formula: "Số Lot = Tiền Rủi Ro ($) / (SL theo Pips x $10)",
          bullets: [
            "1.00 Standard Lot XAUUSD = 100 oz vàng.",
            "1 pip = 0.10 giá ($10 / 1 Lot). Biến động 1 giá ($1) = $100 / 1 Lot.",
            "Bấm nút đổi Pips / Giá ($) ngay ô SL để nhập khớp với biểu đồ.",
          ],
        },
        {
          title: "Ví dụ vào lệnh thực tế",
          bullets: [
            "Vốn $10,000, rủi ro 1% ($100), SL 40 pips (4 giá) -> Vào 0.25 Lot. Ăn R:R 1:3 lãi +$300.",
            "Vốn $2,000, rủi ro 1% ($20), SL 50 pips (5 giá) -> Vào 0.04 Lot.",
            "Phiên Mỹ có tin CPI/NFP nên nới SL và giảm Lot để giữ nguyên số tiền rủi ro.",
          ],
        },
      ],
      faqHeading: "Câu Hỏi Về Lot Vàng XAUUSD",
      faqs: [
        {
          question: "1 pip vàng trên 1.00 Lot bằng bao nhiêu đô?",
          answer:
            "Với hợp đồng chuẩn 100 oz, 1 pip (0.10 giá) bằng $10 trên 1.00 Lot, $1 trên 0.10 Lot và $0.10 trên 0.01 Lot.",
        },
        {
          question: "Tài khoản $1,000 nên đánh vàng bao nhiêu Lot?",
          answer:
            "Rủi ro 1% ($10) với SL 50 pips (5 giá) thì vào 0.02 Lot. Nếu SL rộng 100 pips (10 giá) chỉ nên vào 0.01 Lot.",
        },
        {
          question: "Pips và Giá ($) trên vàng khác nhau thế nào?",
          answer:
            "Vàng chạy từ 2,650 lên 2,655 là 5 giá ($5), tương đương 50 pips (mỗi pip = 0.1). Bạn có thể chuyển chế độ Pips hoặc Giá ($) ngay trong máy tính.",
        },
        {
          question: "Tại sao đánh vàng rất dễ cháy tài khoản?",
          answer:
            "Do thói quen đi đều 1 khối lượng Lot cố định bất kể SL ngắn hay dài. Luôn chia lại Lot theo độ rộng SL để mỗi lệnh thua chỉ mất đúng 1% vốn.",
        },
      ],
      schemaName: "Công Cụ Tính Lot Vàng XAUUSD | RiskCalc Pro",
      features: [
        "Tính Lot Vàng XAUUSD theo Pips hoặc Giá ($)",
        "Quy đổi Standard, Mini, Micro Lot",
        "Bảng lợi nhuận R:R 1:1, 1:2, 1:3, 1:5",
      ],
    },
  },

  futures: {
    en: {
      metaTitle: "Crypto Futures Liquidation & Leverage Calculator (x1-x125)",
      metaDesc:
        "Calculate Crypto Futures liquidation price, notional size, PnL ($ & ROE%), and R:R for Long/Short positions from x1 to x125.",
      keywords: [
        "crypto futures liquidation calculator",
        "binance liquidation calculator",
        "crypto leverage calculator",
        "isolated margin liquidation price",
        "futures pnl calculator",
      ],
      breadcrumb: "Futures Liquidation",
      h1: "Crypto Futures Liquidation Calculator",
      subtitle:
        "Check isolated liquidation price, position size, ROE%, and R:R from x1 to x125.",
      guideHeading: "Futures Liquidation & Leverage Rules",
      guideBlocks: [
        {
          title: "Isolated Liquidation Formula (0.4% MMR)",
          formula: "Long ~ Entry x (1 - 1/Lev + 0.004) | Short ~ Entry x (1 + 1/Lev - 0.004)",
          bullets: [
            "Position Size (Notional) = Initial Margin x Leverage.",
            "x10 leverage allows ~9.6% adverse move. x20 allows ~4.6%. x50 allows only ~1.6%.",
            "Always set Stop Loss ahead of the liquidation price to avoid liquidation fees.",
          ],
        },
        {
          title: "BTCUSDT x20 Long Example",
          bullets: [
            "Margin $500 at x20 -> $10,000 position (~0.1053 BTC at $95,000).",
            "Est. liquidation sits around $90,630 (-4.6% from entry).",
            "SL at $93,100 (-$200 / -40% ROE) and TP at $100,700 (+$600 / +120% ROE) gives 1:3 R:R safely above liquidation.",
          ],
        },
      ],
      faqHeading: "Crypto Futures FAQ",
      faqs: [
        {
          question: "Isolated vs Cross Margin: which is safer?",
          answer:
            "Isolated Margin caps your max loss strictly to the margin assigned to that single position. Cross Margin risks your entire Futures wallet balance.",
        },
        {
          question: "Why can exchange liquidation price differ slightly?",
          answer:
            "Exchanges adjust Maintenance Margin Rate (MMR) by position tier and deduct funding fees every 8 hours. Keep a buffer between SL and liquidation.",
        },
        {
          question: "Does higher leverage increase profit?",
          answer:
            "Leverage only lowers required margin for the same position size. Cranking leverage without cutting margin pulls liquidation right next to your entry.",
        },
        {
          question: "How do I size a Futures trade properly?",
          answer:
            "Fix your dollar risk first (e.g. $100 max loss at SL), then adjust Margin and Leverage so your SL loss equals $100 and sits well ahead of liquidation.",
        },
      ],
      schemaName: "Crypto Futures Liquidation Calculator | RiskCalc Pro",
      features: [
        "Isolated Margin liquidation estimate for Long & Short",
        "Leverage slider x1 to x125",
        "Dollar PnL, ROE%, and R:R calculation with SL alert",
      ],
    },
    vi: {
      metaTitle: "Tính Giá Thanh Lý Crypto Futures & Đòn Bẩy (x1-x125)",
      metaDesc:
        "Tính nhanh giá thanh lý lệnh Long/Short Crypto Futures, giá trị vị thế, lãi/lỗ ($ & % ROE) và tỷ lệ R:R từ đòn bẩy x1 đến x125.",
      keywords: [
        "tính giá thanh lý futures",
        "công cụ tính đòn bẩy crypto",
        "tính liquidation price binance okx bybit",
        "tính lãi lỗ futures",
        "quản lý vốn crypto futures",
      ],
      breadcrumb: "Tính Giá Thanh Lý Futures",
      h1: "Tính Giá Thanh Lý Futures",
      subtitle:
        "Kiểm tra giá thanh lý Isolated, quy mô vị thế, lãi/lỗ ROE% và R:R từ x1 đến x125.",
      guideHeading: "Quy Tắc Đòn Bẩy & Thanh Lý Futures",
      guideBlocks: [
        {
          title: "Công thức giá thanh lý Isolated (MMR 0.4%)",
          formula: "Long ~ Entry x (1 - 1/Đòn bẩy + 0.004) | Short ~ Entry x (1 + 1/Đòn bẩy - 0.004)",
          bullets: [
            "Giá trị vị thế = Vốn ký quỹ (Margin) x Đòn bẩy.",
            "Đòn bẩy x10 chịu được ~9.6% ngược chiều; x20 chịu ~4.6%; x50 chỉ chịu ~1.6%.",
            "Luôn đặt Stop Loss trước giá thanh lý để tránh mất thêm phí thanh lý.",
          ],
        },
        {
          title: "Ví dụ thực tế LONG BTCUSDT x20",
          bullets: [
            "Margin $500 đòn bẩy x20 -> Giá trị vị thế $10,000 (~0.1053 BTC tại $95,000).",
            "Giá thanh lý ước tính quanh $90,630 (cách Entry -4.6%).",
            "Đặt SL $93,100 (lỗ -$200 / -40% ROE) và TP $100,700 (lãi +$600 / +120% ROE) đạt R:R 1:3 và an toàn trên giá thanh lý.",
          ],
        },
      ],
      faqHeading: "Câu Hỏi Về Crypto Futures",
      faqs: [
        {
          question: "Nên dùng Isolated hay Cross Margin?",
          answer:
            "Isolated khóa mức lỗ tối đa trong đúng phần tiền ký quỹ của lệnh đó. Cross dùng cả ví Futures để gồng lỗ, rất dễ cháy sạch nếu quên SL.",
        },
        {
          question: "Tại sao giá thanh lý trên sàn có thể lệch nhẹ?",
          answer:
            "Tỷ lệ ký quỹ duy trì (MMR) thay đổi theo bậc khối lượng và phí Funding trừ mỗi 8 giờ. Luôn đặt SL cách xa giá thanh lý một khoảng dự phòng.",
        },
        {
          question: "Tăng đòn bẩy có giúp ăn nhiều tiền hơn không?",
          answer:
            "Đòn bẩy chỉ giúp giảm tiền ký quỹ cho cùng 1 quy mô lệnh. Nếu tăng đòn bẩy mà giữ nguyên Margin lớn, giá thanh lý sẽ ép sát Entry.",
        },
        {
          question: "Cách đi vốn Futures an toàn nhất là gì?",
          answer:
            "Chốt trước số tiền tối đa chấp nhận mất nếu dính SL (ví dụ 1% - 2% ví), sau đó chỉnh Margin và Đòn bẩy sao cho lỗ tại SL đúng số tiền đó.",
        },
      ],
      schemaName: "Tính Giá Thanh Lý Crypto Futures | RiskCalc Pro",
      features: [
        "Tính giá thanh lý Isolated cho Long và Short",
        "Thanh trượt đòn bẩy x1 đến x125",
        "Tính Lãi/Lỗ ($ & % ROE), R:R và cảnh báo SL",
      ],
    },
  },

  prop: {
    en: {
      metaTitle: "Prop Firm Drawdown & Risk Calculator (FTMO, The5ers, Funding Pips)",
      metaDesc:
        "Plan your $5k to $100k prop firm challenge. Calculate max losing streak before daily/total breach and exact net wins needed to pass.",
      keywords: [
        "prop firm drawdown calculator",
        "ftmo risk calculator",
        "daily drawdown calculator",
        "prop firm challenge planner",
        "funding pips risk management",
      ],
      breadcrumb: "Prop Firm Planner",
      h1: "Prop Firm Drawdown Calculator",
      subtitle:
        "See max consecutive losses before daily/max breach and exact wins needed to pass.",
      guideHeading: "Prop Firm Risk Blueprint",
      guideBlocks: [
        {
          title: "0.5% vs 1% Risk on a $100k Challenge",
          bullets: [
            "Rules: 8% target ($8,000), 5% daily DD ($5,000), 10% max DD ($10,000), avg R:R 1:2.",
            "At 1% risk ($1,000/trade): 5 straight losses breach daily DD; 4 net wins (+$2,000 each) pass Phase 1.",
            "At 0.5% risk ($500/trade): 10 straight losses before daily breach, 20 before max breach; 8 net wins pass.",
          ],
        },
        {
          title: "Survival Rules Used by Funded Traders",
          bullets: [
            "Treat your true capital as the Max Drawdown ($10,000), not the $100,000 nominal balance.",
            "Set a hard personal daily stop at 2% or 2 straight losses to kill revenge trading.",
            "Cut risk in half (e.g. 1% -> 0.5%) whenever your account drops below -3%.",
          ],
        },
      ],
      faqHeading: "Prop Firm FAQ",
      faqs: [
        {
          question: "What is the best risk % per trade for prop challenges?",
          answer:
            "0.5% to 1% per trade. With no time limit on most modern prop firms, 0.5% gives a massive 20-trade buffer against Max Drawdown.",
        },
        {
          question: "Is daily drawdown calculated on Balance or Equity?",
          answer:
            "Most firms (FTMO, Funding Pips, FundedNext) track daily loss continuously against floating Equity. Always use hard Stop Losses.",
        },
        {
          question: "How many wins to pass an 8% target at 0.5% risk?",
          answer:
            "At 1:2 R:R (+1% per win), you need 8 net wins. At 1:3 R:R (+1.5% per win), you need only 6 net wins.",
        },
        {
          question: "Why do most traders fail Phase 1?",
          answer:
            "Oversizing at 2% to 3% per trade. Two bad sessions in a row trigger the 5% daily loss breach even on a profitable strategy.",
        },
      ],
      schemaName: "Prop Firm Drawdown Calculator | RiskCalc Pro",
      features: [
        "Daily and Max Drawdown consecutive loss counter",
        "Net wins to pass breakdown by R:R (1:1 to 1:3)",
        "Automated risk safety rating",
      ],
    },
    vi: {
      metaTitle: "Kế Hoạch Thi Quỹ Prop Firm & Tính Drawdown Ngày",
      metaDesc:
        "Tính giới hạn lỗ ngày (Daily DD), số lệnh thua tối đa trước khi cháy quỹ và số lệnh thắng cần thiết để qua vòng FTMO, The5ers, Funding Pips.",
      keywords: [
        "quản lý vốn thi quỹ prop firm",
        "tính drawdown ngày",
        "kế hoạch thi quỹ FTMO",
        "rủi ro mỗi lệnh thi quỹ",
        "cách qua vòng funding pips",
      ],
      breadcrumb: "Kế Hoạch Thi Quỹ",
      h1: "Kế Hoạch Thi Quỹ Prop Firm",
      subtitle:
        "Tính số lệnh thua tối đa trước khi cháy ngày/cháy quỹ và số lệnh thắng để qua vòng.",
      guideHeading: "Công Thức Quản Lý Vốn Thi Quỹ",
      guideBlocks: [
        {
          title: "So sánh rủi ro 0.5% và 1% trên quỹ $100k",
          bullets: [
            "Luật chuẩn: Mục tiêu 8% ($8,000), lỗ ngày 5% ($5,000), lỗ tổng 10% ($10,000), R:R 1:2.",
            "Đi 1%/lệnh ($1,000): Chịu tối đa 5 lệnh thua/ngày; cần thắng ròng 4 lệnh (+$2,000/lệnh) là qua vòng.",
            "Đi 0.5%/lệnh ($500): Chịu 10 lệnh thua/ngày, 20 lệnh tổng; cần thắng ròng 8 lệnh, tâm lý rất nhẹ.",
          ],
        },
        {
          title: "Nguyên tắc giữ tài khoản quỹ",
          bullets: [
            "Vốn thật của quỹ $100k chỉ là $10,000 (Max DD), tuyệt đối không đi Lot như ví $100k thật.",
            "Tự khóa giao dịch trong ngày khi lỗ -2% hoặc thua 2 lệnh liên tiếp để tránh gỡ lệnh.",
            "Khi tài khoản âm quá -3%, tự động giảm một nửa rủi ro (1% -> 0.5%) cho đến khi về bờ.",
          ],
        },
      ],
      faqHeading: "Câu Hỏi Về Thi Quỹ Prop Firm",
      faqs: [
        {
          question: "Thi quỹ nên đi rủi ro bao nhiêu % mỗi lệnh?",
          answer:
            "Tối ưu nhất là 0.5% đến 1%/lệnh. Hiện đa số quỹ không giới hạn thời gian thi nên đi 0.5% giúp bạn có biên độ chịu 20 lệnh thua tổng.",
        },
        {
          question: "Lỗ ngày (Daily DD) tính theo Balance hay Equity?",
          answer:
            "Hầu hết quỹ (FTMO, Funding Pips, FundedNext) quét lỗ ngày liên tục theo Equity đang thả nổi. Luôn đặt cứng Stop Loss trước khi vào lệnh.",
        },
        {
          question: "Đi 0.5%/lệnh mục tiêu 8% cần thắng mấy lệnh?",
          answer:
            "Với R:R 1:2 (+1%/lệnh thắng), bạn cần thắng ròng 8 lệnh. Với R:R 1:3 (+1.5%/lệnh), bạn chỉ cần thắng ròng 6 lệnh.",
        },
        {
          question: "Lý do phổ biến nhất khiến trader trượt vòng 1?",
          answer:
            "Vào rủi ro 2% - 3%/lệnh khiến chỉ 2 lệnh thua liên tiếp trong phiên Mỹ đã chạm trần lỗ ngày 5%.",
        },
      ],
      schemaName: "Kế Hoạch Thi Quỹ Prop Firm | RiskCalc Pro",
      features: [
        "Tính số lệnh thua tối đa trước khi cháy ngày và cháy quỹ",
        "Bảng số lệnh thắng qua vòng theo R:R 1:1 đến 1:3",
        "Đánh giá mức độ an toàn kế hoạch rủi ro",
      ],
    },
  },

  expectancy: {
    en: {
      metaTitle: "Winrate, Expectancy & Risk of Ruin Calculator",
      metaDesc:
        "Calculate trading Expectancy (R), Profit Factor, consecutive losing streak odds, Risk of Ruin, and projected profit from Winrate and R:R.",
      keywords: [
        "trading expectancy calculator",
        "winrate rr calculator",
        "risk of ruin calculator",
        "losing streak probability trading",
        "profit factor calculator",
      ],
      breadcrumb: "Winrate & Expectancy",
      h1: "Winrate, Expectancy & Risk of Ruin Calculator",
      subtitle:
        "Test your system edge (R), losing streak probability, and expected profit over N trades.",
      guideHeading: "Trading Math That Actually Matters",
      guideBlocks: [
        {
          title: "Expectancy & Breakeven Formula",
          formula: "Expectancy (R) = (Winrate x R:R) - (1 - Winrate)",
          bullets: [
            "Breakeven Winrate = 1 / (1 + R:R). At 1:2 R:R, you break even at 33.3% winrate.",
            "Example: 45% winrate at 1:2 R:R = +0.35R/trade -> +35R (+$3,500 on $10k at 1% risk) over 100 trades.",
            "Any system with Expectancy > +0.20R and fixed sizing compounds reliably.",
          ],
        },
        {
          title: "Why Losing Streaks Happen",
          bullets: [
            "Even a strong 45% winrate system has an ~89% chance of hitting 5 straight losses in 100 trades.",
            "8 straight losses still carries ~31% odds over 100 trades.",
            "Risking 0.5% to 1% keeps Risk of Ruin near 0% so variance never wipes you out.",
          ],
        },
      ],
      faqHeading: "Expectancy & Risk of Ruin FAQ",
      faqs: [
        {
          question: "Can a 40% winrate strategy be profitable?",
          answer:
            "Yes. With 40% winrate and 1:2.5 R:R, Expectancy is (0.40 x 2.5) - 0.60 = +0.40R per trade (+40R over 100 trades).",
        },
        {
          question: "What is a good Profit Factor?",
          answer:
            "Above 1.5 is solid; above 2.0 is strong. Below 1.0 means the system loses money over time.",
        },
        {
          question: "What does Risk of Ruin measure?",
          answer:
            "It estimates the probability of hitting a severe 20% account drawdown before growing your equity. Keep it under 5%.",
        },
        {
          question: "How many trades do I need for reliable stats?",
          answer:
            "Use at least 30 to 50 logged trades from backtesting or live journaling before drawing conclusions about your edge.",
        },
      ],
      schemaName: "Winrate & Expectancy Calculator | RiskCalc Pro",
      features: [
        "Expectancy in R and % per trade",
        "Exact probability of 3, 5, 8, and 10 consecutive losses",
        "Profit Factor and Risk of Ruin estimate",
      ],
    },
    vi: {
      metaTitle: "Tính Kỳ Vọng Toán Học, Winrate, R:R & Risk of Ruin",
      metaDesc:
        "Tính Kỳ vọng toán học (Expectancy), Profit Factor, xác suất gặp chuỗi thua liên tiếp (Risk of Ruin) và lợi nhuận dự kiến từ Winrate và R:R.",
      keywords: [
        "tính kỳ vọng toán học trading",
        "tính winrate rr",
        "tính risk of ruin",
        "xác suất chuỗi thua liên tiếp",
        "profit factor là gì",
      ],
      breadcrumb: "Kỳ Vọng & R:R",
      h1: "Tính Kỳ Vọng Winrate & Risk of Ruin",
      subtitle:
        "Kiểm tra lợi thế toán học (R), xác suất gặp chuỗi thua liên tiếp và lợi nhuận sau N lệnh.",
      guideHeading: "Bản Chất Toán Học Của Hệ Thống Giao Dịch",
      guideBlocks: [
        {
          title: "Công thức Expectancy & Winrate hòa vốn",
          formula: "Expectancy (R) = (Winrate x R:R) - (1 - Winrate)",
          bullets: [
            "Winrate hòa vốn = 1 / (1 + R:R). Với R:R 1:2, chỉ cần thắng trên 33.3% là có lãi.",
            "Ví dụ: Winrate 45%, R:R 1:2 -> Kỳ vọng +0.35R/lệnh. Sau 100 lệnh đi 1%/lệnh lãi +35% (+$3,500 trên vốn $10k).",
            "Hệ thống có Expectancy từ +0.20R trở lên chỉ cần giữ đều Lot là tăng trưởng bền.",
          ],
        },
        {
          title: "Chuẩn bị trước chuỗi thua tự nhiên",
          bullets: [
            "Ngay cả hệ thống tốt (Winrate 45%) vẫn có ~89% xác suất gặp 5 lệnh thua liên tiếp trong 100 lệnh.",
            "Chuỗi 8 lệnh thua liên tiếp vẫn có xác suất khoảng ~31% trong 100 lệnh.",
            "Đi đều 0.5% - 1%/lệnh giúp kéo Risk of Ruin về gần 0% để vượt qua giai đoạn drawdown.",
          ],
        },
      ],
      faqHeading: "Câu Hỏi Về Kỳ Vọng & Risk of Ruin",
      faqs: [
        {
          question: "Winrate 40% có kiếm được tiền không?",
          answer:
            "Có. Nếu R:R đạt 1:2.5 thì Expectancy = (0.40 x 2.5) - 0.60 = +0.40R/lệnh (+40R sau 100 lệnh).",
        },
        {
          question: "Profit Factor bao nhiêu là tốt?",
          answer:
            "Từ 1.5 trở lên là ổn định, trên 2.0 là rất tốt. Dưới 1.0 nghĩa là hệ thống đang lỗ ròng.",
        },
        {
          question: "Risk of Ruin cho biết điều gì?",
          answer:
            "Là xác suất tài khoản sụt giảm mạnh (20% vốn) trước khi có lãi. Nên giảm % rủi ro mỗi lệnh để đưa chỉ số này dưới 5%.",
        },
        {
          question: "Cần thống kê tối thiểu bao nhiêu lệnh?",
          answer:
            "Nên lấy số liệu từ ít nhất 30 đến 50 lệnh backtest hoặc nhật ký trade thật để phản ánh đúng Winrate và R:R.",
        },
      ],
      schemaName: "Tính Kỳ Vọng Winrate & Risk of Ruin | RiskCalc Pro",
      features: [
        "Tính Kỳ vọng toán học (Expectancy theo R và %)",
        "Xác suất gặp chuỗi 3, 5, 8, 10 lệnh thua liên tiếp",
        "Tính Profit Factor và Risk of Ruin",
      ],
    },
  },
};
