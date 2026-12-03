"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Info, RotateCcw } from "lucide-react";
import {
  INSTRUMENTS,
  calculateLotSize,
  formatCurrency,
  formatNumber,
} from "@/lib/calculators";

const QUICK_SYMBOLS = ["XAUUSD", "EURUSD", "US100", "BTCUSD"];
const BALANCE_PRESETS = [1000, 5000, 10000, 50000, 100000];
const RISK_PRESETS = [0.5, 1, 2, 3];

interface LotSizeCalculatorProps {
  defaultPair?: string;
}

export function LotSizeCalculator({
  defaultPair = "XAUUSD",
}: LotSizeCalculatorProps = {}) {
  const initialInstrument =
    INSTRUMENTS.find((item) => item.symbol === defaultPair) ?? INSTRUMENTS[0];
  const [symbol, setSymbol] = useState<string>(initialInstrument.symbol);
  const [useAltUnit, setUseAltUnit] = useState<boolean>(false);
  const [accountBalance, setAccountBalance] = useState<string>("10000");
  const [riskPercent, setRiskPercent] = useState<string>("1");
  const [stopLoss, setStopLoss] = useState<string>(
    String(initialInstrument.defaultSl)
  );
  const [copied, setCopied] = useState<boolean>(false);

  const instrument = useMemo(
    () => INSTRUMENTS.find((item) => item.symbol === symbol) ?? INSTRUMENTS[0],
    [symbol]
  );

  const activeUnit =
    useAltUnit && instrument.altUnit
      ? instrument.altUnit
      : {
          unitLabel: instrument.unitLabel,
          valuePerUnitPerLot: instrument.valuePerUnitPerLot,
          unitHint: instrument.unitHint,
          defaultSl: instrument.defaultSl,
        };

  const handleSelectSymbol = (nextSymbol: string) => {
    const nextInstrument =
      INSTRUMENTS.find((item) => item.symbol === nextSymbol) ?? INSTRUMENTS[0];
    setSymbol(nextInstrument.symbol);
    setUseAltUnit(false);
    setStopLoss(String(nextInstrument.defaultSl));
  };

  const handleToggleUnit = (alt: boolean) => {
    setUseAltUnit(alt);
    if (alt && instrument.altUnit) {
      setStopLoss(String(instrument.altUnit.defaultSl));
    } else {
      setStopLoss(String(instrument.defaultSl));
    }
  };

  const handleReset = () => {
    setSymbol("XAUUSD");
    setUseAltUnit(false);
    setAccountBalance("10000");
    setRiskPercent("1");
    setStopLoss("50");
  };

  const result = useMemo(
    () =>
      calculateLotSize({
        accountBalance: parseFloat(accountBalance) || 0,
        riskPercent: parseFloat(riskPercent) || 0,
        stopLoss: parseFloat(stopLoss) || 0,
        valuePerUnitPerLot: activeUnit.valuePerUnitPerLot,
      }),
    [accountBalance, riskPercent, stopLoss, activeUnit.valuePerUnitPerLot]
  );

  const handleCopyLot = async () => {
    if (!result.isValid) return;
    try {
      await navigator.clipboard.writeText(result.standardLots.toFixed(2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const numericRisk = parseFloat(riskPercent) || 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Input Panel */}
      <div className="lg:col-span-5 bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#F8FAFC]">
              Thông số lệnh giao dịch
            </h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Tự động tính ngay khi thay đổi giá trị
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F8FAFC] px-2.5 py-1.5 rounded-lg border border-[#232B3B] hover:border-[#334155] transition-colors cursor-pointer"
            title="Đặt lại mặc định"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại
          </button>
        </div>

        {/* Instrument Selector */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="lot-instrument"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              Cặp tiền / Sản phẩm
            </label>
            <span className="text-xs font-mono text-[#94A3B8]">
              {instrument.contractSizeLabel}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {QUICK_SYMBOLS.map((sym) => {
              const active = symbol === sym;
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => handleSelectSymbol(sym)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/50"
                      : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC] hover:border-[#334155]"
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>

          <select
            id="lot-instrument"
            value={symbol}
            onChange={(e) => handleSelectSymbol(e.target.value)}
            className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl px-3.5 py-2.5 text-sm text-[#F8FAFC] font-medium transition-colors"
          >
            {INSTRUMENTS.map((item) => (
              <option key={item.symbol} value={item.symbol}>
                {item.symbol} — {item.name} ({item.category})
              </option>
            ))}
          </select>
        </div>

        {/* Account Balance */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="lot-balance"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              Số dư tài khoản
            </label>
            <span className="text-xs text-[#94A3B8]">USD ($)</span>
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
              step="any"
              value={accountBalance}
              onChange={(e) => setAccountBalance(e.target.value)}
              placeholder="10000"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-8 pr-4 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BALANCE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAccountBalance(String(preset))}
                className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer border ${
                  Number(accountBalance) === preset
                    ? "bg-[#171E2B] text-[#F8FAFC] border-[#334155]"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                ${preset >= 1000 ? `${preset / 1000}k` : preset}
              </button>
            ))}
          </div>
        </div>

        {/* Risk Percentage */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="lot-risk"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              % Rủi ro mỗi lệnh
            </label>
            <span
              className={`text-xs font-mono font-medium ${
                numericRisk > 3
                  ? "text-[#EF4444]"
                  : numericRisk > 2
                    ? "text-[#F59E0B]"
                    : "text-[#10B981]"
              }`}
            >
              {result.isValid ? formatCurrency(result.riskAmount) : "$0.00"}
            </span>
          </div>
          <div className="relative">
            <input
              id="lot-risk"
              type="number"
              inputMode="decimal"
              min="0.05"
              max="100"
              step="0.1"
              value={riskPercent}
              onChange={(e) => setRiskPercent(e.target.value)}
              placeholder="1"
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-3.5 pr-9 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-mono text-sm">
              %
            </span>
          </div>
          <input
            aria-label="Thanh trượt phần trăm rủi ro"
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={Math.min(5, Math.max(0.1, numericRisk || 0.1))}
            onChange={(e) => setRiskPercent(e.target.value)}
            className="w-full risk-slider"
          />
          <div className="flex items-center gap-1.5">
            {RISK_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRiskPercent(String(preset))}
                className={`flex-1 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer border ${
                  Number(riskPercent) === preset
                    ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
                    : "bg-[#0B0E14] text-[#94A3B8] border-[#232B3B] hover:text-[#F8FAFC]"
                }`}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>

        {/* Stop Loss Distance */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="lot-sl"
              className="text-sm font-medium text-[#E2E8F0]"
            >
              Khoảng cách Stop Loss ({activeUnit.unitLabel})
            </label>
            {instrument.altUnit && (
              <div className="inline-flex rounded-lg bg-[#0B0E14] p-0.5 border border-[#232B3B]">
                <button
                  type="button"
                  onClick={() => handleToggleUnit(false)}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                    !useAltUnit
                      ? "bg-[#171E2B] text-[#F8FAFC]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {instrument.unitLabel}
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleUnit(true)}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                    useAltUnit
                      ? "bg-[#171E2B] text-[#F8FAFC]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {instrument.altUnit.unitLabel}
                </button>
              </div>
            )}
          </div>
          <div className="relative">
            <input
              id="lot-sl"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              placeholder={String(activeUnit.defaultSl)}
              className="w-full bg-[#0B0E14] border border-[#232B3B] focus:border-[#10B981] focus:outline-none rounded-xl pl-3.5 pr-16 py-2.5 text-sm font-mono tabular-nums text-[#F8FAFC] transition-colors"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-xs font-medium">
              {activeUnit.unitLabel}
            </span>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
            <Info className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            <span>{activeUnit.unitHint}</span>
          </p>
        </div>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Primary Lot Output */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-[#232B3B]">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Khối lượng cần vào ({instrument.symbol})
              </p>
              <div className="flex items-baseline gap-2.5 mt-1.5">
                <span
                  id="result-lot-size"
                  className="text-4xl sm:text-5xl font-bold font-mono tabular-nums tracking-tight text-[#10B981]"
                >
                  {result.isValid ? formatNumber(result.standardLots, 2) : "0.00"}
                </span>
                <span className="text-base font-medium text-[#94A3B8]">
                  Standard Lots
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-1 font-mono tabular-nums">
                Chính xác: {result.isValid ? result.standardLots.toFixed(4) : "0.0000"} lots
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyLot}
              disabled={!result.isValid}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#171E2B] hover:bg-[#1E293B] text-[#F8FAFC] border border-[#232B3B] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed self-start"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#10B981]" />
                  <span className="text-[#10B981]">Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span>Sao chép Lot</span>
                </>
              )}
            </button>
          </div>

          {/* Secondary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5">
            <div>
              <p className="text-xs text-[#94A3B8]">Số tiền rủi ro</p>
              <p
                id="result-risk-amount"
                className="text-lg font-semibold font-mono tabular-nums text-[#EF4444] mt-1"
              >
                -{formatCurrency(result.riskAmount)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8]">
                Giá trị / 1 {activeUnit.unitLabel}
              </p>
              <p className="text-lg font-semibold font-mono tabular-nums text-[#F8FAFC] mt-1">
                {formatCurrency(result.valuePerUnitForPosition)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8]">Mini Lots (0.1)</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-[#F8FAFC] mt-1">
                {formatNumber(result.miniLots, 2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8]">Micro Lots (0.01)</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-[#F8FAFC] mt-1">
                {formatNumber(result.microLots, 1)}
              </p>
            </div>
          </div>
        </div>

        {/* R:R Profit Projection Table */}
        <div className="bg-[#131822] border border-[#232B3B] rounded-2xl p-5 sm:p-6 flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Bảng quy đổi lợi nhuận theo tỷ lệ R:R
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Lợi nhuận kỳ vọng dựa trên mức rủi ro{" "}
                <span className="font-mono text-[#F8FAFC]">
                  {formatCurrency(result.riskAmount)}
                </span>
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#232B3B] text-xs font-medium text-[#94A3B8]">
                  <th className="pb-2.5 pr-3">Tỷ lệ R:R</th>
                  <th className="pb-2.5 px-3 text-right">Lợi nhuận ($)</th>
                  <th className="pb-2.5 px-3 text-right">Tăng trưởng</th>
                  <th className="pb-2.5 pl-3 text-right">Số dư mới</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#232B3B]/60 text-sm font-mono tabular-nums">
                {result.projections.map((row) => (
                  <tr
                    key={row.ratio}
                    className="hover:bg-[#171E2B]/70 transition-colors"
                  >
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${
                          row.ratio >= 2
                            ? "bg-[#10B981]/15 text-[#10B981]"
                            : "bg-[#171E2B] text-[#E2E8F0]"
                        }`}
                      >
                        {row.label}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-semibold text-[#10B981]">
                      +{formatCurrency(row.profitAmount)}
                    </td>
                    <td className="py-3 px-3 text-right text-[#10B981]">
                      +{formatNumber(row.accountGainPercent, 2)}%
                    </td>
                    <td className="py-3 pl-3 text-right text-[#F8FAFC]">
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
