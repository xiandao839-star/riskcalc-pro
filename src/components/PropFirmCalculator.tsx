"use client";

import { useMemo, useState } from "react";
import { RotateCcw, ShieldAlert, ShieldCheck, ShieldHalf } from "lucide-react";
import {
  calculatePropFirm,
  formatCurrency,
  formatNumber,
} from "@/lib/calculators";

const FUND_SIZES = [5000, 10000, 25000, 50000, 100000];
const TARGET_PRESETS = [5, 8, 10];
const DAILY_LOSS_PRESETS = [4, 5];
const MAX_DD_PRESETS = [8, 10, 12];
const RISK_PRESETS = [0.5, 1, 1.5, 2];
const RR_PRESETS = [1.5, 2, 2.5, 3];

export function PropFirmCalculator() {
  const [accountSize, setAccountSize] = useState<string>("50000");
  const [profitTarget, setProfitTarget] = useState<string>("8");
  const [dailyLossLimit, setDailyLossLimit] = useState<string>("5");
  const [maxDrawdown, setMaxDrawdown] = useState<string>("10");
  const [riskPerTrade, setRiskPerTrade] = useState<string>("1");
  const [avgRR, setAvgRR] = useState<string>("2");

  const handleReset = () => {
    setAccountSize("50000");
    setProfitTarget("8");
    setDailyLossLimit("5");
    setMaxDrawdown("10");
    setRiskPerTrade("1");
    setAvgRR("2");
  };

  const result = useMemo(
    () =>
      calculatePropFirm({
        accountSize: parseFloat(accountSize) || 0,
        profitTargetPercent: parseFloat(profitTarget) || 0,
        dailyLossLimitPercent: parseFloat(dailyLossLimit) || 0,
        maxDrawdownPercent: parseFloat(maxDrawdown) || 0,
        riskPerTradePercent: parseFloat(riskPerTrade) || 0,
        avgRR: parseFloat(avgRR) || 0,
      }),
    [accountSize, profitTarget, dailyLossLimit, maxDrawdown, riskPerTrade, avgRR]
  );

  const safetyStyles = {
    safe: {
      bg: "bg-[#10B981]/10 border-[#10B981]/35",
      text: "text-[#10B981]",
      Icon: ShieldCheck,
    },
    moderate: {
      bg: "bg-[#F59E0B]/10 border-[#F59E0B]/35",
      text: "text-[#F59E0B]",
      Icon: ShieldHalf,
    },
    danger: {
      bg: "bg-[#EF4444]/10 border-[#EF4444]/35",
      text: "text-[#EF4444]",
      Icon: ShieldAlert,
    },
  }[result.safetyLevel];

  const SafetyIcon = safetyStyles.Icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Input Panel */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#F8FAFC]">
              Thông số bài thi Prop Firm
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Phù hợp FTMO, The5ers, Funding Pips, Alpha Capital...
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

        {/* Account Size */}
        <div className="space-y-2">
          <label
            htmlFor="prop-account-size"
            className="text-sm font-medium text-[#E2E8F0] block"
          >
            Quy mô quỹ ($)
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {FUND_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setAccountSize(String(size))}
                className={`py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer border ${
                  Number(accountSize) === size
                    ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/50"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                ${size / 1000}k
              </button>
            ))}
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              $
            </span>
            <input
              id="prop-account-size"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={accountSize}
              onChange={(e) => setAccountSize(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-8 pr-4 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>
        </div>

        {/* Target / Daily Loss / Max Drawdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="prop-target"
              className="text-xs font-medium text-[#10B981] block"
            >
              Mục tiêu (%)
            </label>
            <input
              id="prop-target"
              type="number"
              inputMode="decimal"
              min="0.5"
              step="0.5"
              value={profitTarget}
              onChange={(e) => setProfitTarget(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <div className="flex gap-1">
              {TARGET_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setProfitTarget(String(val))}
                  className={`flex-1 py-0.5 rounded text-[11px] font-mono cursor-pointer border ${
                    Number(profitTarget) === val
                      ? "bg-[#171E2B] text-[#F8FAFC] border-[#334155]"
                      : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B]"
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="prop-daily-loss"
              className="text-xs font-medium text-[#EF4444] block"
            >
              Lỗ ngày (%)
            </label>
            <input
              id="prop-daily-loss"
              type="number"
              inputMode="decimal"
              min="0.5"
              step="0.5"
              value={dailyLossLimit}
              onChange={(e) => setDailyLossLimit(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#EF4444] focus:outline-none rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <div className="flex gap-1">
              {DAILY_LOSS_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setDailyLossLimit(String(val))}
                  className={`flex-1 py-0.5 rounded text-[11px] font-mono cursor-pointer border ${
                    Number(dailyLossLimit) === val
                      ? "bg-[#171E2B] text-[#F8FAFC] border-[#334155]"
                      : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B]"
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="prop-max-dd"
              className="text-xs font-medium text-[#EF4444] block"
            >
              Lỗ tổng (%)
            </label>
            <input
              id="prop-max-dd"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              value={maxDrawdown}
              onChange={(e) => setMaxDrawdown(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#EF4444] focus:outline-none rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <div className="flex gap-1">
              {MAX_DD_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMaxDrawdown(String(val))}
                  className={`flex-1 py-0.5 rounded text-[11px] font-mono cursor-pointer border ${
                    Number(maxDrawdown) === val
                      ? "bg-[#171E2B] text-[#F8FAFC] border-[#334155]"
                      : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B]"
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Risk per trade */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="prop-risk"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              % Rủi ro mỗi lệnh
            </label>
            <span className="text-xs font-mono text-[#F8FAFC]">
              {formatCurrency(result.riskPerTradeUsd)} / lệnh
            </span>
          </div>
          <div className="relative">
            <input
              id="prop-risk"
              type="number"
              inputMode="decimal"
              min="0.1"
              max="10"
              step="0.1"
              value={riskPerTrade}
              onChange={(e) => setRiskPerTrade(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-3.5 pr-9 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              %
            </span>
          </div>
          <input
            aria-label="Thanh trượt rủi ro mỗi lệnh thi quỹ"
            type="range"
            min="0.25"
            max="3"
            step="0.25"
            value={Math.min(3, Math.max(0.25, parseFloat(riskPerTrade) || 0.25))}
            onChange={(e) => setRiskPerTrade(e.target.value)}
            className="w-full risk-slider"
          />
          <div className="grid grid-cols-4 gap-1.5">
            {RISK_PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setRiskPerTrade(String(val))}
                className={`py-1 rounded-md text-xs font-mono cursor-pointer border transition-colors ${
                  Number(riskPerTrade) === val
                    ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                {val}%
              </button>
            ))}
          </div>
        </div>

        {/* Average R:R */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="prop-rr"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              Tỷ lệ R:R kỳ vọng (1 : X)
            </label>
            <span className="text-xs font-mono text-[#10B981]">
              +{formatCurrency(result.profitPerWinUsd)} / lệnh thắng
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {RR_PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAvgRR(String(val))}
                className={`py-1.5 rounded-lg text-xs font-mono cursor-pointer border transition-colors ${
                  Number(avgRR) === val
                    ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                1:{val}
              </button>
            ))}
          </div>
          <input
            id="prop-rr"
            type="number"
            inputMode="decimal"
            min="0.5"
            step="0.5"
            value={avgRR}
            onChange={(e) => setAvgRR(e.target.value)}
            className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl px-3.5 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
          />
        </div>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Safety Assessment Banner */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 flex items-start gap-3.5 ${safetyStyles.bg}`}
        >
          <SafetyIcon className={`w-5 h-5 shrink-0 mt-0.5 ${safetyStyles.text}`} />
          <div>
            <p className={`text-sm font-semibold ${safetyStyles.text}`}>
              Đánh giá kế hoạch: {result.safetyLabel}
            </p>
            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 leading-relaxed">
              {result.safetyNote}
            </p>
          </div>
        </div>

        {/* Core 3 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5">
            <p className="text-xs font-medium text-[#94A3B8]">
              Thua liên tiếp chạm lỗ ngày
            </p>
            <p
              id="result-prop-daily-losses"
              className="text-3xl font-bold font-mono tabular-nums text-[#EF4444] mt-2"
            >
              {result.maxConsecutiveLossesDaily}{" "}
              <span className="text-sm font-normal text-[#94A3B8]">lệnh</span>
            </p>
            <p className="text-xs text-[#64748B] font-mono mt-1.5">
              Giới hạn: -{formatCurrency(result.dailyLossLimitUsd, 0)}
            </p>
          </div>

          <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5">
            <p className="text-xs font-medium text-[#94A3B8]">
              Thua liên tiếp cháy quỹ
            </p>
            <p
              id="result-prop-total-losses"
              className="text-3xl font-bold font-mono tabular-nums text-[#EF4444] mt-2"
            >
              {result.maxConsecutiveLossesTotal}{" "}
              <span className="text-sm font-normal text-[#94A3B8]">lệnh</span>
            </p>
            <p className="text-xs text-[#64748B] font-mono mt-1.5">
              Giới hạn: -{formatCurrency(result.maxDrawdownUsd, 0)}
            </p>
          </div>

          <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5">
            <p className="text-xs font-medium text-[#94A3B8]">
              Lệnh thắng để qua vòng
            </p>
            <p
              id="result-prop-wins-needed"
              className="text-3xl font-bold font-mono tabular-nums text-[#10B981] mt-2"
            >
              {result.winsNeededToPass}{" "}
              <span className="text-sm font-normal text-[#94A3B8]">lệnh</span>
            </p>
            <p className="text-xs text-[#64748B] font-mono mt-1.5">
              Mục tiêu: +{formatCurrency(result.profitTargetUsd, 0)}
            </p>
          </div>
        </div>

        {/* R:R Pass Breakdown Table */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Lộ trình vượt qua vòng thi theo từng mức R:R
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Với rủi ro cố định{" "}
                <span className="font-mono text-[#F8FAFC]">
                  {formatNumber(parseFloat(riskPerTrade) || 0, 2)}% (
                  {formatCurrency(result.riskPerTradeUsd)})
                </span>{" "}
                mỗi lệnh
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#232B3B] text-xs font-medium text-[#94A3B8]">
                  <th className="pb-2.5 pr-3">Tỷ lệ R:R</th>
                  <th className="pb-2.5 px-3 text-right">Lãi / 1 lệnh thắng</th>
                  <th className="pb-2.5 pl-3 text-right">
                    Số lệnh thắng ròng để qua vòng
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#232B3B]/60 text-sm font-mono tabular-nums">
                {result.rrBreakdown.map((row) => {
                  const isCurrent = Math.abs(row.rr - (parseFloat(avgRR) || 0)) < 0.01;
                  return (
                    <tr
                      key={row.rr}
                      className={`transition-colors ${
                        isCurrent ? "bg-[#10B981]/8" : "hover:bg-[#171E2B]/70"
                      }`}
                    >
                      <td className="py-3 pr-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${
                            isCurrent
                              ? "bg-[#10B981]/20 text-[#10B981]"
                              : "bg-[#171E2B] text-[#E2E8F0]"
                          }`}
                        >
                          {row.label}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right text-[#10B981] font-semibold">
                        +{formatCurrency(row.profitPerWinUsd)}
                      </td>
                      <td className="py-3 pl-3 text-right text-[#F8FAFC] font-semibold">
                        {row.winsNeeded} lệnh
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
