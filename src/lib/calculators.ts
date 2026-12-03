export type InstrumentCategory = "Kim loại" | "Forex" | "Chỉ số" | "Crypto";

export interface InstrumentConfig {
  symbol: string;
  name: string;
  category: InstrumentCategory;
  /** Value in USD of 1 unit of stopLoss (1 pip or 1 point/dollar) for 1.00 Standard Lot */
  valuePerUnitPerLot: number;
  unitLabel: string;
  unitHint: string;
  contractSizeLabel: string;
  defaultSl: number;
  /** Optional alternate mode (e.g. XAUUSD: Pips vs Price USD) */
  altUnit?: {
    unitLabel: string;
    valuePerUnitPerLot: number;
    unitHint: string;
    defaultSl: number;
  };
}

export const INSTRUMENTS: InstrumentConfig[] = [
  {
    symbol: "XAUUSD",
    name: "Vàng / USD",
    category: "Kim loại",
    valuePerUnitPerLot: 10,
    unitLabel: "Pips",
    unitHint: "1 pip = 0.1 giá ($10 / 1 Lot)",
    contractSizeLabel: "100 oz / Lot",
    defaultSl: 50,
    altUnit: {
      unitLabel: "Giá ($)",
      valuePerUnitPerLot: 100,
      unitHint: "1 giá = $1.0 ($100 / 1 Lot)",
      defaultSl: 5,
    },
  },
  {
    symbol: "EURUSD",
    name: "Euro / USD",
    category: "Forex",
    valuePerUnitPerLot: 10,
    unitLabel: "Pips",
    unitHint: "1 pip = 0.0001 ($10 / 1 Lot)",
    contractSizeLabel: "100,000 đơn vị / Lot",
    defaultSl: 20,
  },
  {
    symbol: "GBPUSD",
    name: "Bảng Anh / USD",
    category: "Forex",
    valuePerUnitPerLot: 10,
    unitLabel: "Pips",
    unitHint: "1 pip = 0.0001 ($10 / 1 Lot)",
    contractSizeLabel: "100,000 đơn vị / Lot",
    defaultSl: 25,
  },
  {
    symbol: "USDJPY",
    name: "USD / Yên Nhật",
    category: "Forex",
    valuePerUnitPerLot: 6.67,
    unitLabel: "Pips",
    unitHint: "1 pip = 0.01 (~$6.67 / 1 Lot ở tỷ giá 150)",
    contractSizeLabel: "100,000 đơn vị / Lot",
    defaultSl: 25,
  },
  {
    symbol: "AUDUSD",
    name: "Đô Úc / USD",
    category: "Forex",
    valuePerUnitPerLot: 10,
    unitLabel: "Pips",
    unitHint: "1 pip = 0.0001 ($10 / 1 Lot)",
    contractSizeLabel: "100,000 đơn vị / Lot",
    defaultSl: 20,
  },
  {
    symbol: "US100",
    name: "Nasdaq 100 (NDX)",
    category: "Chỉ số",
    valuePerUnitPerLot: 1,
    unitLabel: "Điểm",
    unitHint: "1 điểm = $1.0 / 1 Lot CFD tiêu chuẩn",
    contractSizeLabel: "1 Hợp đồng / Lot",
    defaultSl: 40,
  },
  {
    symbol: "US30",
    name: "Dow Jones 30",
    category: "Chỉ số",
    valuePerUnitPerLot: 1,
    unitLabel: "Điểm",
    unitHint: "1 điểm = $1.0 / 1 Lot CFD tiêu chuẩn",
    contractSizeLabel: "1 Hợp đồng / Lot",
    defaultSl: 60,
  },
  {
    symbol: "BTCUSD",
    name: "Bitcoin / USD",
    category: "Crypto",
    valuePerUnitPerLot: 1,
    unitLabel: "Giá ($)",
    unitHint: "1 giá = $1.0 / 1 Lot (1 BTC)",
    contractSizeLabel: "1 BTC / Lot",
    defaultSl: 500,
  },
  {
    symbol: "ETHUSD",
    name: "Ethereum / USD",
    category: "Crypto",
    valuePerUnitPerLot: 1,
    unitLabel: "Giá ($)",
    unitHint: "1 giá = $1.0 / 1 Lot (1 ETH)",
    contractSizeLabel: "1 ETH / Lot",
    defaultSl: 30,
  },
];

export interface LotSizeInput {
  accountBalance: number;
  riskPercent: number;
  stopLoss: number;
  valuePerUnitPerLot: number;
}

export interface RRProjection {
  ratio: number;
  label: string;
  profitAmount: number;
  accountGainPercent: number;
  newBalance: number;
}

export interface LotSizeResult {
  isValid: boolean;
  riskAmount: number;
  standardLots: number;
  miniLots: number;
  microLots: number;
  valuePerUnitForPosition: number;
  projections: RRProjection[];
}

export function calculateLotSize(input: LotSizeInput): LotSizeResult {
  const { accountBalance, riskPercent, stopLoss, valuePerUnitPerLot } = input;
  const isValid =
    accountBalance > 0 &&
    riskPercent > 0 &&
    stopLoss > 0 &&
    valuePerUnitPerLot > 0;

  if (!isValid) {
    return {
      isValid: false,
      riskAmount: 0,
      standardLots: 0,
      miniLots: 0,
      microLots: 0,
      valuePerUnitForPosition: 0,
      projections: [1, 2, 3, 5].map((ratio) => ({
        ratio,
        label: `1:${ratio}`,
        profitAmount: 0,
        accountGainPercent: 0,
        newBalance: Math.max(0, accountBalance),
      })),
    };
  }

  const riskAmount = (accountBalance * riskPercent) / 100;
  const standardLots = riskAmount / (stopLoss * valuePerUnitPerLot);
  const miniLots = standardLots * 10;
  const microLots = standardLots * 100;
  const valuePerUnitForPosition = standardLots * valuePerUnitPerLot;

  const projections: RRProjection[] = [1, 2, 3, 5].map((ratio) => {
    const profitAmount = riskAmount * ratio;
    const accountGainPercent = riskPercent * ratio;
    return {
      ratio,
      label: `1:${ratio}`,
      profitAmount,
      accountGainPercent,
      newBalance: accountBalance + profitAmount,
    };
  });

  return {
    isValid: true,
    riskAmount,
    standardLots,
    miniLots,
    microLots,
    valuePerUnitForPosition,
    projections,
  };
}

export type FuturesSide = "LONG" | "SHORT";

export interface CryptoFuturesInput {
  side: FuturesSide;
  margin: number;
  leverage: number;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice: number;
  /** Maintenance Margin Rate, default 0.004 (0.4%) */
  mmr?: number;
}

export interface CryptoFuturesResult {
  isValid: boolean;
  positionValue: number;
  coinQuantity: number;
  liquidationPrice: number;
  distanceToLiqPercent: number;
  potentialProfitUsd: number;
  potentialProfitRoe: number;
  potentialLossUsd: number;
  potentialLossRoe: number;
  riskRewardRatio: number;
  isSlBeyondLiquidation: boolean;
  isSlWrongSide: boolean;
  isTpWrongSide: boolean;
}

export function calculateCryptoFutures(
  input: CryptoFuturesInput
): CryptoFuturesResult {
  const {
    side,
    margin,
    leverage,
    entryPrice,
    stopLossPrice,
    takeProfitPrice,
    mmr = 0.004,
  } = input;

  const isValid = margin > 0 && leverage >= 1 && entryPrice > 0;
  if (!isValid) {
    return {
      isValid: false,
      positionValue: 0,
      coinQuantity: 0,
      liquidationPrice: 0,
      distanceToLiqPercent: 0,
      potentialProfitUsd: 0,
      potentialProfitRoe: 0,
      potentialLossUsd: 0,
      potentialLossRoe: 0,
      riskRewardRatio: 0,
      isSlBeyondLiquidation: false,
      isSlWrongSide: false,
      isTpWrongSide: false,
    };
  }

  const positionValue = margin * leverage;
  const coinQuantity = positionValue / entryPrice;

  const rawLiq =
    side === "LONG"
      ? entryPrice * (1 - 1 / leverage + mmr)
      : entryPrice * (1 + 1 / leverage - mmr);
  const liquidationPrice = Math.max(0, rawLiq);

  const distanceToLiqPercent =
    entryPrice > 0
      ? (Math.abs(entryPrice - liquidationPrice) / entryPrice) * 100
      : 0;

  const isSlWrongSide =
    stopLossPrice > 0 &&
    ((side === "LONG" && stopLossPrice >= entryPrice) ||
      (side === "SHORT" && stopLossPrice <= entryPrice));

  const isTpWrongSide =
    takeProfitPrice > 0 &&
    ((side === "LONG" && takeProfitPrice <= entryPrice) ||
      (side === "SHORT" && takeProfitPrice >= entryPrice));

  const priceDiffTp =
    takeProfitPrice > 0
      ? side === "LONG"
        ? takeProfitPrice - entryPrice
        : entryPrice - takeProfitPrice
      : 0;

  const priceDiffSl =
    stopLossPrice > 0
      ? side === "LONG"
        ? entryPrice - stopLossPrice
        : stopLossPrice - entryPrice
      : 0;

  const potentialProfitUsd = priceDiffTp * coinQuantity;
  const potentialProfitRoe = (potentialProfitUsd / margin) * 100;

  const potentialLossUsd = priceDiffSl * coinQuantity;
  const potentialLossRoe = (potentialLossUsd / margin) * 100;

  const riskRewardRatio =
    potentialLossUsd > 0 && potentialProfitUsd > 0
      ? potentialProfitUsd / potentialLossUsd
      : 0;

  const isSlBeyondLiquidation =
    stopLossPrice > 0 &&
    !isSlWrongSide &&
    ((side === "LONG" && stopLossPrice <= liquidationPrice) ||
      (side === "SHORT" && stopLossPrice >= liquidationPrice));

  return {
    isValid: true,
    positionValue,
    coinQuantity,
    liquidationPrice,
    distanceToLiqPercent,
    potentialProfitUsd,
    potentialProfitRoe,
    potentialLossUsd,
    potentialLossRoe,
    riskRewardRatio,
    isSlBeyondLiquidation,
    isSlWrongSide,
    isTpWrongSide,
  };
}

export interface PropFirmInput {
  accountSize: number;
  profitTargetPercent: number;
  dailyLossLimitPercent: number;
  maxDrawdownPercent: number;
  riskPerTradePercent: number;
  avgRR: number;
}

export interface PropFirmRRRow {
  rr: number;
  label: string;
  winsNeeded: number;
  profitPerWinUsd: number;
}

export interface PropFirmResult {
  isValid: boolean;
  riskPerTradeUsd: number;
  profitTargetUsd: number;
  dailyLossLimitUsd: number;
  maxDrawdownUsd: number;
  maxConsecutiveLossesDaily: number;
  maxConsecutiveLossesTotal: number;
  winsNeededToPass: number;
  profitPerWinUsd: number;
  safetyLevel: "safe" | "moderate" | "danger";
  safetyLabel: string;
  safetyNote: string;
  rrBreakdown: PropFirmRRRow[];
}

export function calculatePropFirm(input: PropFirmInput): PropFirmResult {
  const {
    accountSize,
    profitTargetPercent,
    dailyLossLimitPercent,
    maxDrawdownPercent,
    riskPerTradePercent,
    avgRR,
  } = input;

  const isValid =
    accountSize > 0 &&
    profitTargetPercent > 0 &&
    dailyLossLimitPercent > 0 &&
    maxDrawdownPercent > 0 &&
    riskPerTradePercent > 0 &&
    avgRR > 0;

  if (!isValid) {
    return {
      isValid: false,
      riskPerTradeUsd: 0,
      profitTargetUsd: 0,
      dailyLossLimitUsd: 0,
      maxDrawdownUsd: 0,
      maxConsecutiveLossesDaily: 0,
      maxConsecutiveLossesTotal: 0,
      winsNeededToPass: 0,
      profitPerWinUsd: 0,
      safetyLevel: "moderate",
      safetyLabel: "Chưa đủ dữ liệu",
      safetyNote: "Vui lòng nhập các thông số lớn hơn 0.",
      rrBreakdown: [],
    };
  }

  const riskPerTradeUsd = (accountSize * riskPerTradePercent) / 100;
  const profitTargetUsd = (accountSize * profitTargetPercent) / 100;
  const dailyLossLimitUsd = (accountSize * dailyLossLimitPercent) / 100;
  const maxDrawdownUsd = (accountSize * maxDrawdownPercent) / 100;

  // Use small epsilon to avoid floating point issues like 5 / 0.5 = 9.999999999
  const maxConsecutiveLossesDaily = Math.floor(
    dailyLossLimitPercent / riskPerTradePercent + 1e-9
  );
  const maxConsecutiveLossesTotal = Math.floor(
    maxDrawdownPercent / riskPerTradePercent + 1e-9
  );

  const profitPerWinUsd = riskPerTradeUsd * avgRR;
  const winsNeededToPass = Math.ceil(
    profitTargetPercent / (riskPerTradePercent * avgRR) - 1e-9
  );

  let safetyLevel: "safe" | "moderate" | "danger" = "safe";
  let safetyLabel = "An toàn cao";
  let safetyNote =
    "Mức rủi ro lý tưởng để chịu chuỗi thua tự nhiên và bảo vệ tài khoản quỹ.";

  if (maxConsecutiveLossesDaily <= 2 || maxConsecutiveLossesTotal <= 5) {
    safetyLevel = "danger";
    safetyLabel = "Rủi ro cháy rất cao";
    safetyNote =
      "Chỉ cần 1–2 lệnh thua liên tiếp là có nguy cơ vi phạm lỗ ngày. Nên giảm rủi ro xuống 0.5% – 1%.";
  } else if (
    maxConsecutiveLossesDaily <= 4 ||
    maxConsecutiveLossesTotal <= 9
  ) {
    safetyLevel = "moderate";
    safetyLabel = "Cân bằng";
    safetyNote =
      "Đủ biên độ an toàn nếu kiểm soát tốt kỷ luật tối đa 2 lệnh/ngày.";
  }

  const rrBreakdown: PropFirmRRRow[] = [1, 1.5, 2, 3].map((rr) => ({
    rr,
    label: `1:${rr}`,
    winsNeeded: Math.ceil(
      profitTargetPercent / (riskPerTradePercent * rr) - 1e-9
    ),
    profitPerWinUsd: riskPerTradeUsd * rr,
  }));

  return {
    isValid: true,
    riskPerTradeUsd,
    profitTargetUsd,
    dailyLossLimitUsd,
    maxDrawdownUsd,
    maxConsecutiveLossesDaily,
    maxConsecutiveLossesTotal,
    winsNeededToPass,
    profitPerWinUsd,
    safetyLevel,
    safetyLabel,
    safetyNote,
    rrBreakdown,
  };
}

export function formatCurrency(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "$0.00";
  const sign = value < 0 ? "-" : "";
  return `${sign}$${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "0";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatPrice(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "$0";
  if (value >= 1000) return formatCurrency(value, 2);
  if (value >= 1) return formatCurrency(value, 3);
  return formatCurrency(value, 5);
}

export interface ExpectancyInput {
  winratePercent: number;
  rrRatio: number;
  numTrades: number;
  riskPerTradePercent: number;
  startingBalance: number;
}

export interface LosingStreakProbability {
  streakLength: number;
  probabilityPercent: number;
}

export interface ExpectancyResult {
  isValid: boolean;
  expectancyR: number;
  expectancyPercentPerTrade: number;
  breakevenWinratePercent: number;
  profitFactor: number;
  expectedWins: number;
  expectedLosses: number;
  totalExpectedR: number;
  expectedProfitPercent: number;
  expectedProfitUsd: number;
  projectedBalanceUsd: number;
  riskOfRuinPercent: number;
  losingStreaks: LosingStreakProbability[];
  verdict: "positive" | "breakeven" | "negative";
}

/**
 * Exact probability of seeing at least one run of `k` consecutive losses
 * in `n` independent trials with loss probability `q` using dynamic programming.
 */
function calcMaxStreakProbability(n: number, k: number, q: number): number {
  if (k <= 0) return 100;
  if (n < k || q <= 0) return 0;
  if (q >= 1) return 100;

  const p = 1 - q;
  // dp[i] = probability of NOT having a streak of k losses in i trials
  const dp = new Array<number>(n + 1).fill(1);
  const qPowK = Math.pow(q, k);

  for (let i = k; i <= n; i++) {
    if (i === k) {
      dp[i] = 1 - qPowK;
    } else {
      dp[i] = dp[i - 1] - dp[i - k - 1] * p * qPowK;
    }
  }

  const prob = (1 - dp[n]) * 100;
  return Math.max(0, Math.min(100, prob));
}

export function calculateExpectancy(input: ExpectancyInput): ExpectancyResult {
  const {
    winratePercent,
    rrRatio,
    numTrades,
    riskPerTradePercent,
    startingBalance,
  } = input;

  const isValid =
    winratePercent > 0 &&
    winratePercent < 100 &&
    rrRatio > 0 &&
    numTrades >= 1 &&
    riskPerTradePercent > 0;

  if (!isValid) {
    return {
      isValid: false,
      expectancyR: 0,
      expectancyPercentPerTrade: 0,
      breakevenWinratePercent: 0,
      profitFactor: 0,
      expectedWins: 0,
      expectedLosses: 0,
      totalExpectedR: 0,
      expectedProfitPercent: 0,
      expectedProfitUsd: 0,
      projectedBalanceUsd: Math.max(0, startingBalance),
      riskOfRuinPercent: 0,
      losingStreaks: [3, 5, 8, 10].map((s) => ({
        streakLength: s,
        probabilityPercent: 0,
      })),
      verdict: "breakeven",
    };
  }

  const winProb = winratePercent / 100;
  const lossProb = 1 - winProb;

  const expectancyR = winProb * rrRatio - lossProb;
  const expectancyPercentPerTrade = expectancyR * riskPerTradePercent;
  const breakevenWinratePercent = (1 / (1 + rrRatio)) * 100;
  const profitFactor = (winProb * rrRatio) / lossProb;

  const expectedWins = Math.round(numTrades * winProb);
  const expectedLosses = numTrades - expectedWins;
  const totalExpectedR = expectancyR * numTrades;
  const expectedProfitPercent = totalExpectedR * riskPerTradePercent;
  const expectedProfitUsd = (startingBalance * expectedProfitPercent) / 100;
  const projectedBalanceUsd = Math.max(0, startingBalance + expectedProfitUsd);

  // Risk of hitting 20% drawdown (or 100% / riskPerTrade units) via Ralph Vince / Perry Kaufman formula
  const unitsToRuin = Math.max(1, Math.floor(20 / riskPerTradePercent));
  let riskOfRuinPercent = 100;
  if (expectancyR > 0) {
    const edge = expectancyR / (winProb * rrRatio + lossProb);
    const ratio = (1 - edge) / (1 + edge);
    riskOfRuinPercent = Math.min(
      100,
      Math.max(0, Math.pow(ratio, unitsToRuin) * 100)
    );
  }

  const clampedTrades = Math.min(Math.round(numTrades), 2000);
  const losingStreaks: LosingStreakProbability[] = [3, 5, 8, 10].map((k) => ({
    streakLength: k,
    probabilityPercent: calcMaxStreakProbability(clampedTrades, k, lossProb),
  }));

  const verdict: "positive" | "breakeven" | "negative" =
    expectancyR > 0.005
      ? "positive"
      : expectancyR < -0.005
      ? "negative"
      : "breakeven";

  return {
    isValid: true,
    expectancyR,
    expectancyPercentPerTrade,
    breakevenWinratePercent,
    profitFactor,
    expectedWins,
    expectedLosses,
    totalExpectedR,
    expectedProfitPercent,
    expectedProfitUsd,
    projectedBalanceUsd,
    riskOfRuinPercent,
    losingStreaks,
    verdict,
  };
}
