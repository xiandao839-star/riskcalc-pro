"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Check, Copy, RotateCcw, TrendingUp } from "lucide-react";
import {
  INSTRUMENTS,
  calculateLotSize,
  formatCurrency,
  formatNumber,
} from "@/lib/calculators";
import type { Locale } from "@/lib/i18n";

const RISK_PRESETS = [0.25, 0.5, 1, 1.5, 2, 3];

interface LotSizeCalculatorProps {
  locale?: Locale;
  defaultPair?: string;
}

export function LotSizeCalculator({
  locale = "en",
  defaultPair = "XAUUSD",
}: LotSizeCalculatorProps = {}) {
  const initialInstrument =
    INSTRUMENTS.find((item) => item.symbol === defaultPair) ?? INSTRUMENTS[0];

  const [symbol, setSymbol] = useState<string>(initialInstrument.symbol);
  const [useAltUnit, setUseAltUnit] = useState<boolean>(false);
  const [balanceStr, setBalanceStr] = useState<string>("10000");
  const [riskStr, setRiskStr] = useState<string>("1");
  const [slStr, setSlStr] = useState<string>(
    String(initialInstrument.defaultSl)
  );
  const [copied, setCopied] = useState<boolean>(false);

  const isEn = locale === "en";

  const selectedInstrument = useMemo(
    () => INSTRUMENTS.find((i) => i.symbol === symbol) ?? INSTRUMENTS[0],
    [symbol]
  );

  const activeUnit =
    useAltUnit && selectedInstrument.altUnit
      ? selectedInstrument.altUnit
      : {
          unitLabel: selectedInstrument.unitLabel,
          valuePerUnitPerLot: selectedInstrument.valuePerUnitPerLot,
          unitHint: selectedInstrument.unitHint,
          defaultSl: selectedInstrument.defaultSl,
        };

  const displayUnitLabel = isEn
    ? activeUnit.unitLabel === "Giá ($)"
      ? "Price ($)"
      : activeUnit.unitLabel === "Điểm"
      ? "Points"
      : "Pips"
    : activeUnit.unitLabel;

  const handleSelectInstrument = (nextSymbol: string) => {
    const inst = INSTRUMENTS.find((i) => i.symbol === nextSymbol);
    setSymbol(nextSymbol);
    setUseAltUnit(false);
    if (inst) {
      setSlStr(String(inst.defaultSl));
    }
  };

  const handleToggleUnit = (alt: boolean) => {
    setUseAltUnit(alt);
    if (alt && selectedInstrument.altUnit) {
      setSlStr(String(selectedInstrument.altUnit.defaultSl));
    } else {
      setSlStr(String(selectedInstrument.defaultSl));
    }
  };

  const handleReset = () => {
    setSymbol(initialInstrument.symbol);
    setUseAltUnit(false);
    setBalanceStr("10000");
    setRiskStr("1");
    setSlStr(String(initialInstrument.defaultSl));
  };

  const balance = parseFloat(balanceStr) || 0;
  const riskPercent = parseFloat(riskStr) || 0;
  const stopLoss = parseFloat(slStr) || 0;

  const result = useMemo(
    () =>
      calculateLotSize({
        accountBalance: balance,
        riskPercent,
        stopLoss,
        valuePerUnitPerLot: activeUnit.valuePerUnitPerLot,
      }),
    [balance, riskPercent, stopLoss, activeUnit.valuePerUnitPerLot]
  );

  const handleCopy = async () => {
    if (!result.isValid) return;
    const summary = `${selectedInstrument.symbol} | Lot: ${formatNumber(
      result.standardLots,
      2
    )} | Risk: ${formatCurrency(result.riskAmount)} (${riskPercent}%) | SL: ${stopLoss} ${displayUnitLabel}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Left: Inputs */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#232B3B] pb-3">
          <h2 className="text-sm sm:text-base font-semibold text-[#F8FAFC]">
            {isEn ? "Trade Parameters" : "Thông số lệnh"}
          </h2>
          <button
            type="button"
            id="lot-reset-btn"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-2.5 py-1 rounded-lg border border-[#232B3B] hover:bg-[#171E2B] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isEn ? "Reset" : "Đặt lại"}
          </button>
        </div>

        {/* Instrument */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="lot-instrument"
            className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
          >
            {isEn ? "Instrument / Pair" : "Cặp tiền / Tài sản"}
          </label>
          <select
            id="lot-instrument"
            value={symbol}
            onChange={(e) => handleSelectInstrument(e.target.value)}
            className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors cursor-pointer"
          >
            {INSTRUMENTS.map((item) => (
              <option key={item.symbol} value={item.symbol}>
                {item.symbol} ({item.name})
              </option>
            ))}
          </select>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
            <span>
              {isEn
                ? `$${activeUnit.valuePerUnitPerLot} per ${displayUnitLabel.toLowerCase()} / 1.00 Lot`
                : activeUnit.unitHint}
            </span>
            <span className="font-mono text-[#94A3B8]">
              {selectedInstrument.contractSizeLabel}
            </span>
          </div>
        </div>

        {/* Account Balance */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="lot-balance"
              className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
            >
              {isEn ? "Account Balance (USD)" : "Số dư tài khoản (USD)"}
            </label>
            <div className="flex gap-1">
              {[1000, 10000, 50000, 100000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBalanceStr(String(preset))}
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                    balance === preset
                      ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981]"
                      : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  ${preset / 1000}k
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              $
            </span>
            <input
              id="lot-balance"
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              value={balanceStr}
              onChange={(e) => setBalanceStr(e.target.value)}
              placeholder="10000"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-8 pr-4 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
          </div>
        </div>

        {/* Risk % */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="lot-risk"
              className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
            >
              {isEn ? "Risk per Trade (%)" : "% Rủi ro mỗi lệnh"}
            </label>
            <span className="text-xs font-mono tabular-nums text-[#EF4444]">
              {isEn ? "Risk:" : "Rủi ro:"} {formatCurrency(result.riskAmount)}
            </span>
          </div>
          <div className="relative">
            <input
              id="lot-risk"
              type="number"
              inputMode="decimal"
              min="0.05"
              max="100"
              step="0.25"
              value={riskStr}
              onChange={(e) => setRiskStr(e.target.value)}
              placeholder="1"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-3.5 pr-9 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              %
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {RISK_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRiskStr(String(preset))}
                className={`text-xs font-mono py-1.5 rounded-md border transition-colors cursor-pointer ${
                  riskPercent === preset
                    ? "bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-semibold"
                    : "bg-[#0B0E14] border-[#232B3B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>

        {/* Stop Loss */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="lot-sl"
              className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]"
            >
              {isEn
                ? `Stop Loss (${displayUnitLabel})`
                : `Khoảng cách SL (${displayUnitLabel})`}
            </label>
            {selectedInstrument.altUnit && (
              <div className="inline-flex rounded-md bg-[#0B0E14] border border-[#232B3B] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => handleToggleUnit(false)}
                  className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                    !useAltUnit
                      ? "bg-[#171E2B] text-[#F8FAFC] font-medium"
                      : "text-[#64748B] hover:text-[#94A3B8]"
                  }`}
                >
                  Pips
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleUnit(true)}
                  className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                    useAltUnit
                      ? "bg-[#171E2B] text-[#F8FAFC] font-medium"
                      : "text-[#64748B] hover:text-[#94A3B8]"
                  }`}
                >
                  {isEn ? "Price ($)" : "Giá ($)"}
                </button>
              </div>
            )}
          </div>
          <div className="relative">
            <input
              id="lot-sl"
              type="number"
              inputMode="decimal"
              min="0.1"
              step="1"
              value={slStr}
              onChange={(e) => setSlStr(e.target.value)}
              placeholder={String(activeUnit.defaultSl)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-lg pl-3.5 pr-16 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC]"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-xs font-medium">
              {displayUnitLabel}
            </span>
          </div>
        </div>

        {riskPercent > 3 && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 text-xs text-[#FCA5A5]">
            <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
            <span>
              {isEn
                ? `Risking ${riskPercent}% per trade is aggressive. Most desk traders cap risk at 0.5% to 2%.`
                : `Rủi ro ${riskPercent}%/lệnh khá cao. Nên giữ mức 0.5% đến 2% để tránh sụt vốn mạnh.`}
            </span>
          </div>
        )}
      </div>

      {/* Right: Results */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#232B3B]">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                {isEn
                  ? `Position Size (${selectedInstrument.symbol})`
                  : `Khối lượng vào lệnh (${selectedInstrument.symbol})`}
              </span>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span
                  id="lot-result-value"
                  className="text-4xl sm:text-5xl font-bold font-mono tabular-nums tracking-tight text-[#10B981]"
                >
                  {result.isValid
                    ? formatNumber(result.standardLots, 2)
                    : "0.00"}
                </span>
                <span className="text-sm font-medium text-[#94A3B8]">
                  Standard Lots
                </span>
              </div>
            </div>
            <button
              type="button"
              id="lot-copy-btn"
              onClick={handleCopy}
              disabled={!result.isValid}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-[#171E2B] border border-[#232B3B] text-[#F8FAFC] hover:border-[#10B981] transition-colors disabled:opacity-40 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#10B981]" />
                  {isEn ? "Copied" : "Đã chép"}
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                  {isEn ? "Copy" : "Sao chép"}
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#64748B]">
                {isEn ? "Risk Amount" : "Tiền rủi ro (SL)"}
              </span>
              <span className="text-lg font-semibold font-mono tabular-nums text-[#EF4444]">
                -{formatCurrency(result.riskAmount)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#64748B]">Mini Lots (0.1)</span>
              <span className="text-lg font-semibold font-mono tabular-nums text-[#F8FAFC]">
                {formatNumber(result.miniLots, 2)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#64748B]">Micro Lots (0.01)</span>
              <span className="text-lg font-semibold font-mono tabular-nums text-[#F8FAFC]">
                {formatNumber(result.microLots, 1)}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-[#64748B]">
                {isEn
                  ? `Value / 1 ${displayUnitLabel}`
                  : `Giá trị / 1 ${displayUnitLabel}`}
              </span>
              <span className="text-lg font-semibold font-mono tabular-nums text-[#F8FAFC]">
                {formatCurrency(result.valuePerUnitForPosition)}
              </span>
            </div>
          </div>
        </div>

        {/* R:R Table */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#10B981]" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                {isEn ? "R:R Profit Targets" : "Bảng lợi nhuận theo R:R"}
              </h3>
            </div>
            <span className="text-xs text-[#64748B] font-mono">
              1R = {formatCurrency(result.riskAmount)}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#232B3B] text-[11px] uppercase tracking-wider text-[#64748B]">
                  <th className="py-2 pr-3 font-medium">R:R</th>
                  <th className="py-2 px-3 font-medium text-right">
                    {isEn ? "Profit ($)" : "Lợi nhuận ($)"}
                  </th>
                  <th className="py-2 px-3 font-medium text-right">
                    {isEn ? "Gain (%)" : "Tăng trưởng (%)"}
                  </th>
                  <th className="py-2 pl-3 font-medium text-right">
                    {isEn ? "New Balance" : "Số dư mới"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#232B3B]/60 text-sm font-mono tabular-nums">
                {result.projections.map((row) => (
                  <tr
                    key={row.ratio}
                    className="hover:bg-[#171E2B]/60 transition-colors"
                  >
                    <td className="py-2.5 pr-3 font-semibold text-[#F8FAFC]">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#171E2B] border border-[#232B3B] text-xs">
                        {row.label}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold text-[#10B981]">
                      +{formatCurrency(row.profitAmount)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#10B981]">
                      +{formatNumber(row.accountGainPercent, 2)}%
                    </td>
                    <td className="py-2.5 pl-3 text-right text-[#CBD5E1]">
                      {formatCurrency(row.newBalance)}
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
