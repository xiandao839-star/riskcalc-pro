"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, RotateCcw, TrendingDown, TrendingUp } from "lucide-react";
import {
  type FuturesSide,
  calculateCryptoFutures,
  formatCurrency,
  formatNumber,
  formatPrice,
} from "@/lib/calculators";

const MARGIN_PRESETS = [100, 500, 1000, 5000];
const LEVERAGE_PRESETS = [5, 10, 20, 50, 100, 125];

export function CryptoFuturesCalculator() {
  const [side, setSide] = useState<FuturesSide>("LONG");
  const [margin, setMargin] = useState<string>("500");
  const [leverage, setLeverage] = useState<string>("20");
  const [entryPrice, setEntryPrice] = useState<string>("95000");
  const [stopLossPrice, setStopLossPrice] = useState<string>("93500");
  const [takeProfitPrice, setTakeProfitPrice] = useState<string>("99500");

  const handleSideChange = (nextSide: FuturesSide) => {
    if (nextSide === side) return;
    setSide(nextSide);

    const entry = parseFloat(entryPrice) || 0;
    const sl = parseFloat(stopLossPrice) || 0;
    const tp = parseFloat(takeProfitPrice) || 0;
    if (entry > 0) {
      const slDist = Math.abs(entry - sl) || entry * 0.015;
      const tpDist = Math.abs(tp - entry) || entry * 0.045;
      if (nextSide === "LONG") {
        setStopLossPrice(String(Number((entry - slDist).toFixed(4))));
        setTakeProfitPrice(String(Number((entry + tpDist).toFixed(4))));
      } else {
        setStopLossPrice(String(Number((entry + slDist).toFixed(4))));
        setTakeProfitPrice(String(Number((entry - tpDist).toFixed(4))));
      }
    }
  };

  const handleReset = () => {
    setSide("LONG");
    setMargin("500");
    setLeverage("20");
    setEntryPrice("95000");
    setStopLossPrice("93500");
    setTakeProfitPrice("99500");
  };

  const parsedLeverage = Math.min(125, Math.max(1, parseFloat(leverage) || 1));

  const result = useMemo(
    () =>
      calculateCryptoFutures({
        side,
        margin: parseFloat(margin) || 0,
        leverage: parsedLeverage,
        entryPrice: parseFloat(entryPrice) || 0,
        stopLossPrice: parseFloat(stopLossPrice) || 0,
        takeProfitPrice: parseFloat(takeProfitPrice) || 0,
      }),
    [side, margin, parsedLeverage, entryPrice, stopLossPrice, takeProfitPrice]
  );

  const rewardRatioPercent = useMemo(() => {
    const loss = Math.max(0, result.potentialLossUsd);
    const profit = Math.max(0, result.potentialProfitUsd);
    const total = loss + profit;
    if (total <= 0) return 50;
    return Math.min(92, Math.max(8, (profit / total) * 100));
  }, [result.potentialLossUsd, result.potentialProfitUsd]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Input Panel */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#F8FAFC]">
              Thiết lập lệnh Crypto Futures
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Chế độ ký quỹ cô lập (Isolated Margin · MMR 0.4%)
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-2.5 py-1.5 rounded-lg border border-[#232B3B] hover:border-[#334155] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>

        {/* Long / Short Toggle */}
        <div
          className="grid grid-cols-2 gap-2 p-1 bg-[#0B0E14] border border-[#232B3B] rounded-xl"
          role="group"
          aria-label="Chọn chiều vị thế"
        >
          <button
            id="futures-side-long"
            type="button"
            onClick={() => handleSideChange("LONG")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              side === "LONG"
                ? "bg-[#10B981] text-[#04120D] shadow-sm"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            LONG (Mua)
          </button>
          <button
            id="futures-side-short"
            type="button"
            onClick={() => handleSideChange("SHORT")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              side === "SHORT"
                ? "bg-[#EF4444] text-white shadow-sm"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            SHORT (Bán)
          </button>
        </div>

        {/* Margin */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="futures-margin"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              Vốn lệnh (Margin)
            </label>
            <span className="text-xs text-[#94A3B8]">USDT ($)</span>
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              $
            </span>
            <input
              id="futures-margin"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={margin}
              onChange={(e) => setMargin(e.target.value)}
              placeholder="500"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-8 pr-4 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MARGIN_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMargin(String(preset))}
                className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer border ${
                  Number(margin) === preset
                    ? "bg-[#171E2B] text-[#F8FAFC] border-[#334155]"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                ${preset.toLocaleString("en-US")}
              </button>
            ))}
          </div>
        </div>

        {/* Leverage */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="futures-leverage"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              Đòn bẩy (Leverage)
            </label>
            <span
              className={`text-xs font-mono font-semibold ${
                parsedLeverage >= 50
                  ? "text-[#EF4444]"
                  : parsedLeverage >= 20
                    ? "text-[#F59E0B]"
                    : "text-[#10B981]"
              }`}
            >
              x{parsedLeverage}
            </span>
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              x
            </span>
            <input
              id="futures-leverage"
              type="number"
              inputMode="numeric"
              min="1"
              max="125"
              step="1"
              value={leverage}
              onChange={(e) => setLeverage(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-8 pr-4 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>
          <input
            aria-label="Thanh trượt đòn bẩy"
            type="range"
            min="1"
            max="125"
            step="1"
            value={parsedLeverage}
            onChange={(e) => setLeverage(e.target.value)}
            className="w-full risk-slider"
          />
          <div className="grid grid-cols-6 gap-1.5">
            {LEVERAGE_PRESETS.map((lev) => (
              <button
                key={lev}
                type="button"
                onClick={() => setLeverage(String(lev))}
                className={`py-1 rounded-md text-xs font-mono transition-colors cursor-pointer border ${
                  parsedLeverage === lev
                    ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                x{lev}
              </button>
            ))}
          </div>
        </div>

        {/* Prices: Entry, SL, TP */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="futures-entry"
              className="text-xs font-medium text-[#E2E8F0]"
            >
              Giá Entry ($)
            </label>
            <input
              id="futures-entry"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={entryPrice}
              onChange={(e) => setEntryPrice(e.target.value)}
              placeholder="95000"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl px-3 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="futures-sl"
              className="text-xs font-medium text-[#EF4444]"
            >
              Giá SL ($)
            </label>
            <input
              id="futures-sl"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={stopLossPrice}
              onChange={(e) => setStopLossPrice(e.target.value)}
              placeholder="93500"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#EF4444] focus:outline-none rounded-xl px-3 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="futures-tp"
              className="text-xs font-medium text-[#10B981]"
            >
              Giá TP ($)
            </label>
            <input
              id="futures-tp"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={takeProfitPrice}
              onChange={(e) => setTakeProfitPrice(e.target.value)}
              placeholder="99500"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl px-3 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Validation Alerts */}
        {(result.isSlBeyondLiquidation ||
          result.isSlWrongSide ||
          result.isTpWrongSide) && (
          <div className="bg-[#EF4444]/10 border border-[#EF4444]/40 rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#FCA5A5] space-y-1">
              {result.isSlBeyondLiquidation && (
                <p>
                  <strong className="text-[#EF4444]">
                    Nguy cơ thanh lý trước SL:
                  </strong>{" "}
                  Giá Stop Loss đang nằm vượt quá giá thanh lý ước tính (
                  <span className="font-mono">
                    {formatPrice(result.liquidationPrice)}
                  </span>
                  ). Hãy giảm đòn bẩy hoặc dời SL gần Entry hơn.
                </p>
              )}
              {result.isSlWrongSide && (
                <p>
                  Giá Stop Loss không hợp lệ cho lệnh{" "}
                  <strong>{side}</strong> (SL phải{" "}
                  {side === "LONG" ? "thấp hơn" : "cao hơn"} giá Entry).
                </p>
              )}
              {result.isTpWrongSide && (
                <p>
                  Giá Take Profit không hợp lệ cho lệnh{" "}
                  <strong>{side}</strong> (TP phải{" "}
                  {side === "LONG" ? "cao hơn" : "thấp hơn"} giá Entry).
                </p>
              )}
            </div>
          </div>
        )}

        {/* Position & Liquidation Overview */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-5 border-b border-[#232B3B]">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Giá thanh lý ước tính
              </p>
              <p
                id="result-liq-price"
                className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-[#F59E0B] mt-1.5"
              >
                {result.isValid ? formatPrice(result.liquidationPrice) : "$0"}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono tabular-nums">
                Biên độ chịu giá:{" "}
                <span className="text-[#F8FAFC]">
                  {formatNumber(result.distanceToLiqPercent, 2)}%
                </span>{" "}
                từ Entry
              </p>
            </div>

            <div className="sm:border-l sm:border-[#232B3B] sm:pl-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Giá trị vị thế (Position Size)
              </p>
              <p
                id="result-position-value"
                className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-[#F8FAFC] mt-1.5"
              >
                {formatCurrency(result.positionValue)}
              </p>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono tabular-nums">
                Khối lượng:{" "}
                <span className="text-[#F8FAFC]">
                  {result.isValid ? result.coinQuantity.toFixed(4) : "0.0000"}
                </span>{" "}
                coin · Đòn bẩy x{parsedLeverage}
              </p>
            </div>
          </div>

          {/* PnL Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
            <div className="bg-[#0B0E14] border border-[#232B3B] rounded-xl p-4">
              <p className="text-xs text-[#94A3B8]">Lãi dự kiến tại TP</p>
              <div className="flex items-baseline justify-between gap-2 mt-1.5">
                <span
                  id="result-futures-profit"
                  className="text-2xl font-bold font-mono tabular-nums text-[#10B981]"
                >
                  {result.potentialProfitUsd >= 0 ? "+" : ""}
                  {formatCurrency(result.potentialProfitUsd)}
                </span>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[#10B981]/15 text-[#10B981]">
                  {result.potentialProfitRoe >= 0 ? "+" : ""}
                  {formatNumber(result.potentialProfitRoe, 1)}% ROE
                </span>
              </div>
            </div>

            <div className="bg-[#0B0E14] border border-[#232B3B] rounded-xl p-4">
              <p className="text-xs text-[#94A3B8]">Lỗ dự kiến tại SL</p>
              <div className="flex items-baseline justify-between gap-2 mt-1.5">
                <span
                  id="result-futures-loss"
                  className="text-2xl font-bold font-mono tabular-nums text-[#EF4444]"
                >
                  {result.potentialLossUsd > 0 ? "-" : ""}
                  {formatCurrency(Math.abs(result.potentialLossUsd))}
                </span>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[#EF4444]/15 text-[#EF4444]">
                  {result.potentialLossRoe > 0 ? "-" : ""}
                  {formatNumber(Math.abs(result.potentialLossRoe), 1)}% ROE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Risk : Reward Card */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Tỷ lệ Rủi ro / Lợi nhuận (R:R)
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {result.riskRewardRatio >= 2
                  ? "Tỷ lệ R:R rất tốt, tối ưu cho tăng trưởng dài hạn."
                  : result.riskRewardRatio >= 1
                    ? "Tỷ lệ R:R mức trung bình, cân nhắc tối ưu điểm vào."
                    : "Chưa đạt tỷ lệ R:R tối thiểu 1:1."}
              </p>
            </div>
            <span
              id="result-futures-rr"
              className={`text-2xl font-bold font-mono tabular-nums ${
                result.riskRewardRatio >= 2
                  ? "text-[#10B981]"
                  : result.riskRewardRatio >= 1
                    ? "text-[#F59E0B]"
                    : "text-[#EF4444]"
              }`}
            >
              {result.riskRewardRatio > 0
                ? `1 : ${formatNumber(result.riskRewardRatio, 2)}`
                : "—"}
            </span>
          </div>

          <div className="h-2.5 w-full rounded-full bg-[#0B0E14] overflow-hidden flex border border-[#232B3B]">
            <div
              className="h-full bg-[#EF4444] transition-all duration-300"
              style={{ width: `${100 - rewardRatioPercent}%` }}
            />
            <div
              className="h-full bg-[#10B981] transition-all duration-300"
              style={{ width: `${rewardRatioPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mt-2">
            <span>Rủi ro: {formatCurrency(Math.max(0, result.potentialLossUsd))}</span>
            <span>Lợi nhuận: {formatCurrency(Math.max(0, result.potentialProfitUsd))}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
