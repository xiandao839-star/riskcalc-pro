"use client";

import { useState } from "react";
import { Calculator, CandlestickChart, Trophy } from "lucide-react";
import { LotSizeCalculator } from "./LotSizeCalculator";
import { CryptoFuturesCalculator } from "./CryptoFuturesCalculator";
import { PropFirmCalculator } from "./PropFirmCalculator";
import { PartnerBanner } from "./PartnerBanner";
import type { PartnerCategory } from "@/config/affiliates";
import type { Locale } from "@/lib/i18n";

export type CalculatorTabId = "lot-size" | "crypto-futures" | "prop-firm";

interface TabItem {
  id: CalculatorTabId;
  label: Record<Locale, string>;
  shortLabel: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  icon: typeof Calculator;
  partnerCategory: PartnerCategory;
}

const TABS: TabItem[] = [
  {
    id: "lot-size",
    label: { en: "Lot Size", vi: "Tính Lot Size" },
    shortLabel: { en: "Lot Size", vi: "Lot Size" },
    subtitle: {
      en: "Forex · Gold XAUUSD · Indices",
      vi: "Forex · Vàng XAUUSD · Chỉ số",
    },
    icon: Calculator,
    partnerCategory: "forex",
  },
  {
    id: "crypto-futures",
    label: { en: "Futures & Liq Price", vi: "Đòn Bẩy & Thanh Lý" },
    shortLabel: { en: "Futures", vi: "Futures" },
    subtitle: {
      en: "Leverage x1 - x125 · R:R",
      vi: "Đòn bẩy x1 - x125 · R:R",
    },
    icon: CandlestickChart,
    partnerCategory: "crypto",
  },
  {
    id: "prop-firm",
    label: { en: "Prop Firm Planner", vi: "Kế Hoạch Thi Quỹ" },
    shortLabel: { en: "Prop Firm", vi: "Prop Firm" },
    subtitle: {
      en: "FTMO · The5ers · Funding Pips",
      vi: "FTMO · The5ers · Funding Pips",
    },
    icon: Trophy,
    partnerCategory: "prop",
  },
];

interface CalculatorTabsProps {
  locale?: Locale;
  defaultTab?: CalculatorTabId;
  defaultPair?: string;
  showAllPartners?: boolean;
}

export function CalculatorTabs({
  locale = "en",
  defaultTab = "lot-size",
  defaultPair = "XAUUSD",
  showAllPartners = false,
}: CalculatorTabsProps = {}) {
  const [activeTab, setActiveTab] = useState<CalculatorTabId>(defaultTab);
  const currentTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section
      id="calculator"
      aria-label={locale === "en" ? "Risk Calculators" : "Công cụ quản lý vốn"}
      className="w-full"
    >
      {/* Compact Tab Navigation */}
      <div
        role="tablist"
        aria-label={locale === "en" ? "Select calculator" : "Chọn công cụ tính"}
        className="grid grid-cols-3 gap-1.5 sm:gap-2.5 p-1.5 bg-[#131822] border border-[#232B3B] rounded-xl mb-4 sm:mb-5"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`group flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2.5 px-2 sm:px-3.5 py-2 sm:py-2.5 rounded-lg text-left transition-all cursor-pointer border ${
                isActive
                  ? "bg-[#171E2B] text-[#F8FAFC] border-[#10B981]/50 shadow-sm"
                  : "bg-transparent text-[#94A3B8] border-transparent hover:text-[#F8FAFC] hover:bg-[#0B0E14]/60"
              }`}
            >
              <span
                className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0 transition-colors ${
                  isActive
                    ? "bg-[#10B981]/15 text-[#10B981]"
                    : "bg-[#0B0E14] text-[#64748B] group-hover:text-[#94A3B8]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="min-w-0 text-center sm:text-left">
                <span className="block text-xs sm:text-sm font-semibold truncate">
                  <span className="hidden sm:inline">{tab.label[locale]}</span>
                  <span className="sm:hidden">{tab.shortLabel[locale]}</span>
                </span>
                <span className="hidden md:block text-[11px] text-[#94A3B8] truncate">
                  {tab.subtitle[locale]}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {activeTab === "lot-size" && (
          <LotSizeCalculator locale={locale} defaultPair={defaultPair} />
        )}
        {activeTab === "crypto-futures" && (
          <CryptoFuturesCalculator locale={locale} />
        )}
        {activeTab === "prop-firm" && <PropFirmCalculator locale={locale} />}
      </div>

      {/* Centralized Affiliate Partner Banner */}
      <PartnerBanner
        locale={locale}
        category={showAllPartners ? undefined : currentTabMeta.partnerCategory}
      />
    </section>
  );
}
