"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  RotateCcw,
  ShieldCheck,
  Target,
} from "lucide-react";
import {
  calculatePropFirm,
  formatCurrency,
  formatNumber,
} from "@/lib/calculators";
import type { Locale } from "@/lib/i18n";

const FUND_SIZES = [5000, 10000, 25000, 50000, 100000];
const RR_OPTIONS = [1, 1.5, 2, 2.5, 3];

interface PropFirmCalculatorProps {
  locale?: Locale;
}

export function PropFirmCalculator({
  locale = "en",
}: PropFirmCalculatorProps = {}) {
  const [accountSize, setAccountSize] = useState<number>(100000);
  const [targetStr, setTargetStr] = useState<string>("8");
  const [dailyLossStr, setDailyLossStr] = useState<string>("5");
  const [maxDdStr, setMaxDdStr] = useState<string>("10");
  const [riskStr, setRiskStr] = useState<string>("1");
  const [avgRR, setAvgRR] = useState<number>(2);

  const isEn = locale === "en";
  const profitTargetPercent = parseFloat(targetStr) || 0;
  const dailyLossLimitPercent = parseFloat(dailyLossStr) || 0;
  const maxDrawdownPercent = parseFloat(maxDdStr) || 0;
  const riskPerTradePercent = parseFloat(riskStr) || 0;

  const handleReset = () => {
    setAccountSize(100000);
    setTargetStr("8");
    setDailyLossStr("5");
    setMaxDdStr("10");
    setRiskStr("1");
    setAvgRR(2);
  };

  const result = useMemo(
    () =>
      calculatePropFirm({
        accountSize,
        profitTargetPercent,
        dailyLossLimitPercent,
        maxDrawdownPercent,
        riskPerTradePercent,
        avgRR,
      }),
    [
      accountSize,
      profitTargetPercent,
      dailyLossLimitPercent,
      maxDrawdownPercent,
      riskPerTradePercent,
      avgRR,
    ]
  );

  const safetyLabel = isEn
    ? result.safetyLevel === "safe"
      ? "Safe Risk Profile"
      : result.safetyLevel === "moderate"
      ? "Balanced Risk"
      : "High Breach Risk"
    : result.safetyLevel === "safe"
    ? "An toàn cao"
    : result.safetyLevel === "moderate"
    ? "Cân bằng"
    : "Nguy cơ cháy cao";

  const safetyNote = isEn
    ? result.safetyLevel === "safe"
      ? "Solid cushion against natural losing streaks and daily drawdown rules."
      : result.safetyLevel === "moderate"
      ? "Manageable if you cap yourself at 2 losses per day."
      : "Just 1 to 2 straight losses can breach daily drawdown. Drop risk to 0.5% - 1%."
    : result.safetyLevel === "safe"
    ? "Biên độ chịu lỗ rộng, đủ an toàn để vượt qua chuỗi thua tự nhiên."
    : result.safetyLevel === "moderate"
    ? "Ổn nếu giữ kỷ luật dừng giao dịch sau tối đa 2 lệnh thua/ngày."
    : "Chỉ 1 đến 2 lệnh thua liên tiếp là chạm lỗ ngày. Nên hạ rủi ro xuống 0.5% - 1%.";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left: Inputs */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
              {isEn ? "Challenge Rules" : "Thông số bài thi quỹ"}
            </h2>
            <p className="text-[11px] text-[#94A3B8]">
              FTMO · The5ers · Funding Pips · FundedNext
            </p>
          </div>
          <button
            type="button"
            id="prop-reset-btn"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-2.5 py-1 rounded-lg border border-[#232B3B] hover:bg-[#171E2B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isEn ? "Reset" : "Đặt lại"}
          </button>
        </div>

        {/* Account Size */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="prop-account-size"
            className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            {isEn ? "Account Size" : "Quy mô quỹ"}
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {FUND_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setAccountSize(size)}
                className={`py-2 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  accountSize === size
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981]"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                ${size / 1000}k
              </button>
            ))}
          </div>
          <div className="relative mt-0.5">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              $
            </span>
            <input
              id="prop-account-size"
              type="number"
              inputMode="numeric"
              min="1000"
              step="1000"
              value={accountSize}
              onChange={(e) => setAccountSize(Number(e.target.value) || 0)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-8 pr-4 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
        </div>

        {/* Target / Daily DD / Max DD */}
        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="prop-target"
              className="text-xs font-medium text-[#10B981]"
            >
              {isEn ? "Target (%)" : "Mục tiêu (%)"}
            </label>
            <input
              id="prop-target"
              type="number"
              inputMode="decimal"
              min="1"
              max="50"
              step="0.5"
              value={targetStr}
              onChange={(e) => setTargetStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <div className="flex gap-1">
              {[8, 10].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setTargetStr(String(v))}
                  className={`flex-1 text-[11px] font-mono py-0.5 rounded border cursor-pointer ${
                    profitTargetPercent === v
                      ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981]"
                      : "bg-[#0B0E14] border-[#232B3B] text-[#64748B]"
                  }`}
                >
                  {v}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="prop-daily-loss"
              className="text-xs font-medium text-[#EF4444]"
            >
              {isEn ? "Daily DD (%)" : "Lỗ ngày (%)"}
            </label>
            <input
              id="prop-daily-loss"
              type="number"
              inputMode="decimal"
              min="1"
              max="20"
              step="0.5"
              value={dailyLossStr}
              onChange={(e) => setDailyLossStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#EF4444] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <div className="flex gap-1">
              {[4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setDailyLossStr(String(v))}
                  className={`flex-1 text-[11px] font-mono py-0.5 rounded border cursor-pointer ${
                    dailyLossLimitPercent === v
                      ? "bg-[#EF4444]/15 border-[#EF4444] text-[#EF4444]"
                      : "bg-[#0B0E14] border-[#232B3B] text-[#64748B]"
                  }`}
                >
                  {v}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="prop-max-dd"
              className="text-xs font-medium text-[#EF4444]"
            >
              {isEn ? "Max DD (%)" : "Lỗ tổng (%)"}
            </label>
            <input
              id="prop-max-dd"
              type="number"
              inputMode="decimal"
              min="1"
              max="30"
              step="0.5"
              value={maxDdStr}
              onChange={(e) => setMaxDdStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#EF4444] focus:outline-none rounded-lg px-3 py-2 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <div className="flex gap-1">
              {[8, 10].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setMaxDdStr(String(v))}
                  className={`flex-1 text-[11px] font-mono py-0.5 rounded border cursor-pointer ${
                    maxDrawdownPercent === v
                      ? "bg-[#EF4444]/15 border-[#EF4444] text-[#EF4444]"
                      : "bg-[#0B0E14] border-[#232B3B] text-[#64748B]"
                  }`}
                >
                  {v}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Risk per trade */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="prop-risk"
              className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
            >
              {isEn ? "Risk per Trade (%)" : "% Rủi ro mỗi lệnh"}
            </label>
            <span className="text-xs font-mono tabular-nums text-[#F8FAFC]">
              {formatCurrency(result.riskPerTradeUsd)} /{" "}
              {isEn ? "trade" : "lệnh"}
            </span>
          </div>
          <div className="relative">
            <input
              id="prop-risk"
              type="number"
              inputMode="decimal"
              min="0.1"
              max="10"
              step="0.25"
              value={riskStr}
              onChange={(e) => setRiskStr(e.target.value)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-3.5 pr-9 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              %
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {[0.25, 0.5, 1, 1.5, 2].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRiskStr(String(r))}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  riskPerTradePercent === r
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        {/* Average R:R */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
            {isEn ? "Average R:R per Win" : "Tỷ lệ R:R kỳ vọng"}
          </span>
          <div className="grid grid-cols-5 gap-1.5">
            {RR_OPTIONS.map((rr) => (
              <button
                key={rr}
                type="button"
                onClick={() => setAvgRR(rr)}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  avgRR === rr
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                1:{rr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Results */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pb-4 border-b border-[#232B3B]">
            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <div className="flex items-center gap-1.5 text-xs text-[#EF4444] font-medium">
                <Flame className="w-3.5 h-3.5" />
                {isEn ? "Daily Breach" : "Cháy ngày"}
              </div>
              <div
                id="prop-daily-losses"
                className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#EF4444]"
              >
                {result.maxConsecutiveLossesDaily}
                <span className="text-xs font-normal text-[#94A3B8] ml-1.5">
                  {isEn ? "losses" : "lệnh"}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] mt-1 font-mono">
                {isEn ? "Limit:" : "Hạn mức:"} -
                {formatCurrency(result.dailyLossLimitUsd, 0)}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#232B3B]">
              <div className="flex items-center gap-1.5 text-xs text-[#F59E0B] font-medium">
                <AlertTriangle className="w-3.5 h-3.5" />
                {isEn ? "Max Breach" : "Cháy quỹ"}
              </div>
              <div
                id="prop-total-losses"
                className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#F8FAFC]"
              >
                {result.maxConsecutiveLossesTotal}
                <span className="text-xs font-normal text-[#94A3B8] ml-1.5">
                  {isEn ? "losses" : "lệnh"}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] mt-1 font-mono">
                {isEn ? "Limit:" : "Hạn mức:"} -
                {formatCurrency(result.maxDrawdownUsd, 0)}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0B0E14] border border-[#10B981]/30">
              <div className="flex items-center gap-1.5 text-xs text-[#10B981] font-medium">
                <Target className="w-3.5 h-3.5" />
                {isEn ? `Pass (1:${avgRR})` : `Qua vòng (1:${avgRR})`}
              </div>
              <div
                id="prop-wins-needed"
                className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#10B981]"
              >
                {result.winsNeededToPass}
                <span className="text-xs font-normal text-[#94A3B8] ml-1.5">
                  {isEn ? "wins" : "lệnh thắng"}
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] mt-1 font-mono">
                {isEn ? "Target:" : "Mục tiêu:"} +
                {formatCurrency(result.profitTargetUsd, 0)}
              </p>
            </div>
          </div>

          <div
            className={`mt-4 flex items-start gap-2.5 p-3.5 rounded-lg border text-xs ${
              result.safetyLevel === "safe"
                ? "bg-[#10B981]/10 border-[#10B981]/30 text-[#A7F3D0]"
                : result.safetyLevel === "moderate"
                ? "bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#FDE68A]"
                : "bg-[#EF4444]/10 border-[#EF4444]/30 text-[#FCA5A5]"
            }`}
          >
            {result.safetyLevel === "safe" ? (
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  result.safetyLevel === "danger"
                    ? "text-[#EF4444]"
                    : "text-[#F59E0B]"
                }`}
              />
            )}
            <div>
              <div className="font-semibold">{safetyLabel}</div>
              <p className="opacity-90 mt-0.5">{safetyNote}</p>
            </div>
          </div>
        </div>

        {/* R:R Pass Breakdown */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                {isEn
                  ? "Net Wins Needed by R:R"
                  : "Số lệnh thắng qua vòng theo R:R"}
              </h3>
            </div>
            <span className="text-xs font-mono text-[#64748B]">
              {isEn ? "Risk:" : "Rủi ro:"} {formatNumber(riskPerTradePercent, 2)}%
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#232B3B] text-[11px] uppercase tracking-wider text-[#64748B]">
                  <th className="py-2 pr-3 font-medium">R:R</th>
                  <th className="py-2 px-3 font-medium text-right">
                    {isEn ? "Profit / Win" : "Lãi / lệnh thắng"}
                  </th>
                  <th className="py-2 pl-3 font-medium text-right">
                    {isEn ? "Wins to Pass" : "Số lệnh qua vòng"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#232B3B]/60 text-sm font-mono tabular-nums">
                {result.rrBreakdown.map((row) => (
                  <tr
                    key={row.rr}
                    className={`transition-colors ${
                      row.rr === avgRR
                        ? "bg-[#10B981]/10"
                        : "hover:bg-[#171E2B]/60"
                    }`}
                  >
                    <td className="py-2.5 pr-3 font-semibold text-[#F8FAFC]">
                      {row.label}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#10B981]">
                      +{formatCurrency(row.profitPerWinUsd, 0)}
                    </td>
                    <td className="py-2.5 pl-3 text-right font-semibold text-[#F8FAFC]">
                      {row.winsNeeded} {isEn ? "wins" : "lệnh"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
