"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import {
  FuturesSide,
  calculateCryptoFutures,
  formatCurrency,
  formatNumber,
  formatPrice,
} from "@/lib/calculators";
import type { Locale } from "@/lib/i18n";

const LEVERAGE_PRESETS = [5, 10, 20, 50, 100, 125];

interface CryptoFuturesCalculatorProps {
  locale?: Locale;
}

export function CryptoFuturesCalculator({
  locale = "en",
}: CryptoFuturesCalculatorProps = {}) {
  const [side, setSide] = useState<FuturesSide>("LONG");
  const [marginStr, setMarginStr] = useState<string>("500");
  const [leverage, setLeverage] = useState<number>(10);
  const [entryStr, setEntryStr] = useState<string>("95000");
  const [slStr, setSlStr] = useState<string>("93000");
  const [tpStr, setTpStr] = useState<string>("100000");

  const isEn = locale === "en";
  const margin = parseFloat(marginStr) || 0;
  const entryPrice = parseFloat(entryStr) || 0;
  const stopLossPrice = parseFloat(slStr) || 0;
  const takeProfitPrice = parseFloat(tpStr) || 0;

  const handleSideChange = (nextSide: FuturesSide) => {
    if (nextSide === side) return;
    setSide(nextSide);
    if (entryPrice > 0) {
      if (nextSide === "SHORT" && stopLossPrice < entryPrice) {
        const slDiff = Math.abs(entryPrice - stopLossPrice);
        const tpDiff = Math.abs(takeProfitPrice - entryPrice);
        setSlStr(String(Math.round((entryPrice + slDiff) * 100) / 100));
        setTpStr(
          String(Math.max(0, Math.round((entryPrice - tpDiff) * 100) / 100))
        );
      } else if (nextSide === "LONG" && stopLossPrice > entryPrice) {
        const slDiff = Math.abs(stopLossPrice - entryPrice);
        const tpDiff = Math.abs(entryPrice - takeProfitPrice);
        setSlStr(
          String(Math.max(0, Math.round((entryPrice - slDiff) * 100) / 100))
        );
        setTpStr(String(Math.round((entryPrice + tpDiff) * 100) / 100));
      }
    }
  };

  const handleReset = () => {
    setSide("LONG");
    setMarginStr("500");
    setLeverage(10);
    setEntryStr("95000");
    setSlStr("93000");
    setTpStr("100000");
  };

  const result = useMemo(
    () =>
      calculateCryptoFutures({
        side,
        margin,
        leverage,
        entryPrice,
        stopLossPrice,
        takeProfitPrice,
      }),
    [side, margin, leverage, entryPrice, stopLossPrice, takeProfitPrice]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left: Inputs */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {isEn ? "Futures Position Setup" : "Thiết lập vị thế Futures"}
            </h2>
            <p className="text-[11px] text-[#94A3B8]">
              {isEn ? "Isolated Margin (0.4% MMR)" : "Isolated Margin (MMR 0.4%)"}
            </p>
          </div>
          <button
            type="button"
            id="futures-reset-btn"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-2.5 py-1 rounded-lg border border-[#232B3B] hover:bg-[#171E2B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isEn ? "Reset" : "Đặt lại"}
          </button>
        </div>

        {/* Long / Short */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
          <button
            type="button"
            id="futures-long-btn"
            onClick={() => handleSideChange("LONG")}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-semibold transition-all cursor-pointer ${
              side === "LONG"
                ? "bg-[#10B981] text-[#0B0E14]"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            {isEn ? "LONG" : "LONG (Mua)"}
          </button>
          <button
            type="button"
            id="futures-short-btn"
            onClick={() => handleSideChange("SHORT")}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-semibold transition-all cursor-pointer ${
              side === "SHORT"
                ? "bg-[#EF4444] text-white"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            <ArrowDownRight className="w-4 h-4" />
            {isEn ? "SHORT" : "SHORT (Bán)"}
          </button>
        </div>

        {/* Margin */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="futures-margin"
            className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            {isEn ? "Initial Margin (USDT)" : "Vốn lệnh / Ký quỹ (USDT)"}
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              $
            </span>
            <input
              id="futures-margin"
              type="number"
              inputMode="decimal"
              min="1"
              value={marginStr}
              onChange={(e) => setMarginStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-8 pr-14 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B] font-mono">
              USDT
            </span>
          </div>
        </div>

        {/* Leverage */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="futures-leverage"
              className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
            >
              {isEn ? "Leverage" : "Đòn bẩy"}
            </label>
            <span
              className={`text-sm font-bold font-mono tabular-nums px-2 py-0.5 rounded ${
                leverage >= 50
                  ? "bg-[#EF4444]/15 text-[#EF4444]"
                  : leverage >= 20
                  ? "bg-[#F59E0B]/15 text-[#F59E0B]"
                  : "bg-[#10B981]/15 text-[#10B981]"
              }`}
            >
              x{leverage}
            </span>
          </div>
          <input
            id="futures-leverage"
            type="range"
            min="1"
            max="125"
            step="1"
            value={leverage}
            onChange={(e) => setLeverage(Number(e.target.value))}
            className="risk-slider w-full"
          />
          <div className="grid grid-cols-6 gap-1.5">
            {LEVERAGE_PRESETS.map((lev) => (
              <button
                key={lev}
                type="button"
                onClick={() => setLeverage(lev)}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  leverage === lev
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                x{lev}
              </button>
            ))}
          </div>
        </div>

        {/* Entry / SL / TP */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="futures-entry"
              className="text-xs font-medium text-[#94A3B8]"
            >
              {isEn ? "Entry Price" : "Giá Entry"}
            </label>
            <input
              id="futures-entry"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={entryStr}
              onChange={(e) => setEntryStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="futures-sl"
              className="text-xs font-medium text-[#EF4444]"
            >
              {isEn ? "Stop Loss" : "Giá SL"}
            </label>
            <input
              id="futures-sl"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={slStr}
              onChange={(e) => setSlStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#EF4444] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="futures-tp"
              className="text-xs font-medium text-[#10B981]"
            >
              {isEn ? "Take Profit" : "Giá TP"}
            </label>
            <input
              id="futures-tp"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={tpStr}
              onChange={(e) => setTpStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
        </div>

        {result.isSlBeyondLiquidation && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/40 text-xs text-[#FCA5A5]">
            <ShieldAlert className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
            <span>
              {isEn
                ? `Liquidation alert: Your SL is past the est. liquidation price (${formatPrice(result.liquidationPrice)}). Position gets liquidated before SL triggers.`
                : `Cảnh báo thanh lý: SL nằm vượt quá giá thanh lý (${formatPrice(result.liquidationPrice)}). Lệnh sẽ cháy trước khi chạm SL.`}
            </span>
          </div>
        )}
        {(result.isSlWrongSide || result.isTpWrongSide) && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#FCD34D]">
            <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
            <span>
              {isEn
                ? side === "LONG"
                  ? "For LONG trades, SL must be below Entry and TP above Entry."
                  : "For SHORT trades, SL must be above Entry and TP below Entry."
                : side === "LONG"
                ? "Lệnh LONG cần SL thấp hơn Entry và TP cao hơn Entry."
                : "Lệnh SHORT cần SL cao hơn Entry và TP thấp hơn Entry."}
            </span>
          </div>
        )}
      </div>

      {/* Right: Results */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-4 border-b border-[#232B3B]">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                {isEn ? "Est. Liquidation Price" : "Giá thanh lý ước tính"}
              </span>
              <div className="mt-1">
                <span
                  id="futures-liq-price"
                  className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#EF4444]"
                >
                  {result.isValid ? formatPrice(result.liquidationPrice) : "$0"}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono tabular-nums">
                {isEn ? "Distance from Entry:" : "Cách Entry:"}{" "}
                <span className="text-[#F8FAFC] font-medium">
                  {formatNumber(result.distanceToLiqPercent, 2)}%
                </span>
              </p>
            </div>

            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                {isEn ? "Position Size (Notional)" : "Giá trị vị thế"}
              </span>
              <div className="mt-1">
                <span
                  id="futures-position-value"
                  className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#F8FAFC]"
                >
                  {formatCurrency(result.positionValue)}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono tabular-nums">
                {isEn ? "Qty:" : "Khối lượng:"}{" "}
                <span className="text-[#F8FAFC] font-medium">
                  {formatNumber(result.coinQuantity, 4)}{" "}
                  {isEn ? "coins" : "coin"}
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <span className="text-xs text-[#94A3B8]">
                {isEn ? "Est. Profit (TP)" : "Lãi dự kiến (TP)"}
              </span>
              <div className="mt-1 text-xl font-bold font-mono tabular-nums text-[#10B981]">
                {result.potentialProfitUsd >= 0 ? "+" : ""}
                {formatCurrency(result.potentialProfitUsd)}
              </div>
              <div className="text-xs font-mono tabular-nums text-[#10B981]/85 mt-0.5">
                {result.potentialProfitRoe >= 0 ? "+" : ""}
                {formatNumber(result.potentialProfitRoe, 2)}% ROE
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <span className="text-xs text-[#94A3B8]">
                {isEn ? "Est. Loss (SL)" : "Lỗ dự kiến (SL)"}
              </span>
              <div className="mt-1 text-xl font-bold font-mono tabular-nums text-[#EF4444]">
                -{formatCurrency(Math.abs(result.potentialLossUsd))}
              </div>
              <div className="text-xs font-mono tabular-nums text-[#EF4444]/85 mt-0.5">
                -{formatNumber(Math.abs(result.potentialLossRoe), 2)}% ROE
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <span className="text-xs text-[#94A3B8]">
                {isEn ? "Risk / Reward" : "Tỷ lệ R:R"}
              </span>
              <div
                className={`mt-1 text-xl font-bold font-mono tabular-nums ${
                  result.riskRewardRatio >= 2
                    ? "text-[#10B981]"
                    : result.riskRewardRatio >= 1
                    ? "text-[#F8FAFC]"
                    : "text-[#EF4444]"
                }`}
              >
                {result.riskRewardRatio > 0
                  ? `1 : ${formatNumber(result.riskRewardRatio, 2)}`
                  : "-"}
              </div>
              <div className="text-xs text-[#64748B] mt-0.5">
                {result.riskRewardRatio >= 2
                  ? isEn
                    ? "Strong R:R"
                    : "R:R tốt"
                  : result.riskRewardRatio >= 1.5
                  ? isEn
                    ? "Acceptable"
                    : "Ổn"
                  : result.riskRewardRatio > 0
                  ? isEn
                    ? "Low R:R (< 1:1.5)"
                    : "R:R thấp (< 1:1.5)"
                  : isEn
                  ? "Enter valid SL & TP"
                  : "Nhập SL & TP hợp lệ"}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Bar */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              {isEn ? "Risk vs Reward Split" : "Tỷ trọng Rủi ro / Lợi nhuận"}
            </h3>
            <span className="text-xs font-mono text-[#94A3B8]">
              {side} x{leverage}
            </span>
          </div>

          {result.potentialLossUsd > 0 && result.potentialProfitUsd > 0 ? (
            <div className="flex flex-col gap-2.5">
              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#0B0E14]">
                <div
                  className="bg-[#EF4444] transition-all duration-300"
                  style={{
                    width: `${
                      (result.potentialLossUsd /
                        (result.potentialLossUsd + result.potentialProfitUsd)) *
                      100
                    }%`,
                  }}
                />
                <div
                  className="bg-[#10B981] transition-all duration-300"
                  style={{
                    width: `${
                      (result.potentialProfitUsd /
                        (result.potentialLossUsd + result.potentialProfitUsd)) *
                      100
                    }%`,
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                <span className="text-[#EF4444]">
                  SL: {formatPrice(stopLossPrice)} (-
                  {formatCurrency(result.potentialLossUsd)})
                </span>
                <span className="text-[#94A3B8]">
                  Entry: {formatPrice(entryPrice)}
                </span>
                <span className="text-[#10B981]">
                  TP: {formatPrice(takeProfitPrice)} (+
                  {formatCurrency(result.potentialProfitUsd)})
                </span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#64748B]">
              {isEn
                ? "Enter valid Entry, SL, and TP prices to visualize your R:R split."
                : "Nhập giá Entry, SL và TP hợp lệ để xem tỷ trọng R:R."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
