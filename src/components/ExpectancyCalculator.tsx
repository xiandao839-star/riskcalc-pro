"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import {
  calculateExpectancy,
  formatCurrency,
  formatNumber,
} from "@/lib/calculators";

const WINRATE_PRESETS = [35, 40, 45, 50, 60];
const RR_PRESETS = [1.5, 2, 2.5, 3];
const TRADE_PRESETS = [20, 50, 100, 200];

export function ExpectancyCalculator() {
  const [winrateStr, setWinrateStr] = useState<string>("45");
  const [rrStr, setRrStr] = useState<string>("2");
  const [tradesStr, setTradesStr] = useState<string>("100");
  const [riskStr, setRiskStr] = useState<string>("1");
  const [balanceStr, setBalanceStr] = useState<string>("10000");

  const winratePercent = parseFloat(winrateStr) || 0;
  const rrRatio = parseFloat(rrStr) || 0;
  const numTrades = parseInt(tradesStr, 10) || 0;
  const riskPerTradePercent = parseFloat(riskStr) || 0;
  const startingBalance = parseFloat(balanceStr) || 0;

  const handleReset = () => {
    setWinrateStr("45");
    setRrStr("2");
    setTradesStr("100");
    setRiskStr("1");
    setBalanceStr("10000");
  };

  const result = useMemo(
    () =>
      calculateExpectancy({
        winratePercent,
        rrRatio,
        numTrades,
        riskPerTradePercent,
        startingBalance,
      }),
    [winratePercent, rrRatio, numTrades, riskPerTradePercent, startingBalance]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Inputs */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-4">
          <div>
            <h2 className="text-base font-semibold text-[#F8FAFC]">
              Thông số hệ thống giao dịch
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Mô phỏng lợi thế toán học &amp; rủi ro chuỗi thua
            </p>
          </div>
          <button
            type="button"
            id="exp-reset-btn"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-2.5 py-1.5 rounded-lg border border-[#232B3B] hover:bg-[#171E2B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>

        {/* Winrate */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="exp-winrate"
              className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
            >
              Tỷ lệ thắng (Winrate %)
            </label>
            <span className="text-xs font-mono text-[#64748B]">
              Hòa vốn: {formatNumber(result.breakevenWinratePercent, 1)}%
            </span>
          </div>
          <div className="relative">
            <input
              id="exp-winrate"
              type="number"
              inputMode="decimal"
              min="1"
              max="99"
              step="1"
              value={winrateStr}
              onChange={(e) => setWinrateStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-3.5 pr-9 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              %
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {WINRATE_PRESETS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWinrateStr(String(w))}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  winratePercent === w
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {w}%
              </button>
            ))}
          </div>
        </div>

        {/* R:R Ratio */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="exp-rr"
            className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Tỷ lệ R:R trung bình (1 : X)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              1 :
            </span>
            <input
              id="exp-rr"
              type="number"
              inputMode="decimal"
              min="0.1"
              max="20"
              step="0.1"
              value={rrStr}
              onChange={(e) => setRrStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-10 pr-4 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {RR_PRESETS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRrStr(String(r))}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  rrRatio === r
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                1:{r}
              </button>
            ))}
          </div>
        </div>

        {/* Number of Trades */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="exp-trades"
            className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            Tổng số lệnh mô phỏng
          </label>
          <input
            id="exp-trades"
            type="number"
            inputMode="numeric"
            min="1"
            max="2000"
            step="10"
            value={tradesStr}
            onChange={(e) => setTradesStr(e.target.value)}
            className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
          />
          <div className="grid grid-cols-4 gap-1.5">
            {TRADE_PRESETS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTradesStr(String(t))}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  numTrades === t
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {t} lệnh
              </button>
            ))}
          </div>
        </div>

        {/* Risk & Sample Balance */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="exp-risk"
              className="text-xs font-medium text-[#94A3B8]"
            >
              % Rủi ro / lệnh
            </label>
            <input
              id="exp-risk"
              type="number"
              inputMode="decimal"
              min="0.1"
              max="20"
              step="0.25"
              value={riskStr}
              onChange={(e) => setRiskStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="exp-balance"
              className="text-xs font-medium text-[#94A3B8]"
            >
              Vốn ban đầu ($)
            </label>
            <input
              id="exp-balance"
              type="number"
              inputMode="decimal"
              min="100"
              step="500"
              value={balanceStr}
              onChange={(e) => setBalanceStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
        </div>
      </div>

      {/* Right: Results */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Main Expectancy Card */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-5 border-b border-[#232B3B]">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Kỳ vọng toán học (Expectancy / lệnh)
              </span>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span
                  id="exp-value-r"
                  className={`text-4xl font-bold font-mono tabular-nums ${
                    result.expectancyR > 0
                      ? "text-[#10B981]"
                      : result.expectancyR < 0
                      ? "text-[#EF4444]"
                      : "text-[#F8FAFC]"
                  }`}
                >
                  {result.expectancyR > 0 ? "+" : ""}
                  {formatNumber(result.expectancyR, 2)}R
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono tabular-nums">
                Trung bình{" "}
                <span
                  className={
                    result.expectancyPercentPerTrade >= 0
                      ? "text-[#10B981]"
                      : "text-[#EF4444]"
                  }
                >
                  {result.expectancyPercentPerTrade >= 0 ? "+" : ""}
                  {formatNumber(result.expectancyPercentPerTrade, 2)}%
                </span>{" "}
                tài khoản / lệnh
              </p>
            </div>

            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Lợi nhuận dự kiến sau {numTrades} lệnh
              </span>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span
                  id="exp-total-profit"
                  className={`text-4xl font-bold font-mono tabular-nums ${
                    result.expectedProfitUsd >= 0
                      ? "text-[#10B981]"
                      : "text-[#EF4444]"
                  }`}
                >
                  {result.expectedProfitUsd >= 0 ? "+" : ""}
                  {formatCurrency(result.expectedProfitUsd, 0)}
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-1 font-mono tabular-nums">
                {result.totalExpectedR >= 0 ? "+" : ""}
                {formatNumber(result.totalExpectedR, 1)}R (
                {result.expectedProfitPercent >= 0 ? "+" : ""}
                {formatNumber(result.expectedProfitPercent, 1)}%) • Số dư mới:{" "}
                {formatCurrency(result.projectedBalanceUsd, 0)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-5">
            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <span className="text-xs text-[#94A3B8]">Profit Factor</span>
              <div
                className={`mt-1 text-xl font-bold font-mono tabular-nums ${
                  result.profitFactor >= 1.5
                    ? "text-[#10B981]"
                    : result.profitFactor >= 1
                    ? "text-[#F8FAFC]"
                    : "text-[#EF4444]"
                }`}
              >
                {formatNumber(result.profitFactor, 2)}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <span className="text-xs text-[#94A3B8]">Risk of Ruin (20% DD)</span>
              <div
                className={`mt-1 text-xl font-bold font-mono tabular-nums ${
                  result.riskOfRuinPercent <= 5
                    ? "text-[#10B981]"
                    : result.riskOfRuinPercent <= 25
                    ? "text-[#F59E0B]"
                    : "text-[#EF4444]"
                }`}
              >
                {formatNumber(result.riskOfRuinPercent, 1)}%
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <span className="text-xs text-[#94A3B8]">Thắng / Thua dự kiến</span>
              <div className="mt-1 text-xl font-bold font-mono tabular-nums text-[#F8FAFC]">
                <span className="text-[#10B981]">{result.expectedWins}</span>
                <span className="text-[#64748B] mx-1">/</span>
                <span className="text-[#EF4444]">{result.expectedLosses}</span>
              </div>
            </div>
          </div>

          {/* Verdict Banner */}
          <div
            className={`mt-5 flex items-start gap-3 p-3.5 rounded-lg border text-xs ${
              result.verdict === "positive"
                ? "bg-[#10B981]/10 border-[#10B981]/30 text-[#A7F3D0]"
                : "bg-[#EF4444]/10 border-[#EF4444]/30 text-[#FCA5A5]"
            }`}
          >
            {result.verdict === "positive" ? (
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
            )}
            <span>
              {result.verdict === "positive"
                ? `Hệ thống có lợi thế dương (+${formatNumber(
                    result.expectancyR,
                    2
                  )}R/lệnh). Chỉ cần giữ đều khối lượng rủi ro ${riskPerTradePercent}%/lệnh để vượt qua các chuỗi thua tự nhiên.`
                : `Hệ thống có kỳ vọng âm hoặc hòa vốn (${formatNumber(
                    result.expectancyR,
                    2
                  )}R/lệnh). Bạn cần nâng Winrate trên ${formatNumber(
                    result.breakevenWinratePercent,
                    1
                  )}% hoặc cải thiện tỷ lệ R:R.`}
            </span>
          </div>
        </div>

        {/* Losing Streak Probability Table */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#EF4444]" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Xác suất gặp chuỗi thua liên tiếp trong {numTrades} lệnh
              </h3>
            </div>
            <TrendingUp className="w-4 h-4 text-[#64748B]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {result.losingStreaks.map((item) => (
              <div
                key={item.streakLength}
                className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B] flex flex-col gap-1"
              >
                <span className="text-xs text-[#94A3B8]">
                  Thua {item.streakLength} lệnh liên tiếp
                </span>
                <span
                  className={`text-xl font-bold font-mono tabular-nums ${
                    item.probabilityPercent >= 60
                      ? "text-[#EF4444]"
                      : item.probabilityPercent >= 25
                      ? "text-[#F59E0B]"
                      : "text-[#10B981]"
                  }`}
                >
                  {formatNumber(item.probabilityPercent, 1)}%
                </span>
                <span className="text-[11px] font-mono text-[#64748B]">
                  Drawdown: -{formatNumber(item.streakLength * riskPerTradePercent, 1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
