"use client";

import { useState } from "react";
import { Calculator, CandlestickChart, Trophy } from "lucide-react";
import { LotSizeCalculator } from "./LotSizeCalculator";
import { CryptoFuturesCalculator } from "./CryptoFuturesCalculator";
import { PropFirmCalculator } from "./PropFirmCalculator";
import { PartnerBanner } from "./PartnerBanner";
import type { PartnerCategory } from "@/config/affiliates";

export type CalculatorTabId = "lot-size" | "crypto-futures" | "prop-firm";

interface TabItem {
  id: CalculatorTabId;
  label: string;
  shortLabel: string;
  subtitle: string;
  icon: typeof Calculator;
  partnerCategory: PartnerCategory;
}

const TABS: TabItem[] = [
  {
    id: "lot-size",
    label: "Tính Lot Size",
    shortLabel: "Lot Size",
    subtitle: "Forex · Vàng XAUUSD · Chỉ số",
    icon: Calculator,
    partnerCategory: "forex",
  },
  {
    id: "crypto-futures",
    label: "Đòn Bẩy & Thanh Lý",
    shortLabel: "Crypto Futures",
    subtitle: "Crypto Futures x1 – x125",
    icon: CandlestickChart,
    partnerCategory: "crypto",
  },
  {
    id: "prop-firm",
    label: "Kế Hoạch Thi Quỹ",
    shortLabel: "Prop Firm",
    subtitle: "FTMO · The5ers · Funding Pips",
    icon: Trophy,
    partnerCategory: "prop",
  },
];

interface CalculatorTabsProps {
  defaultTab?: CalculatorTabId;
  defaultPair?: string;
  showAllPartners?: boolean;
}

export function CalculatorTabs({
  defaultTab = "lot-size",
  defaultPair = "XAUUSD",
  showAllPartners = false,
}: CalculatorTabsProps = {}) {
  const [activeTab, setActiveTab] = useState<CalculatorTabId>(defaultTab);
  const currentTabMeta =
    TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section
      id="cong-cu-tinh"
      aria-label="Bộ công cụ tính quản lý vốn"
      className="w-full"
    >
      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label="Chọn công cụ tính quản lý vốn"
        className="grid grid-cols-3 gap-2 sm:gap-3 p-1.5 bg-[#131822] border border-[#232B3B] rounded-2xl mb-6"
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
              className={`group flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-3 px-2.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-left transition-all cursor-pointer border ${
                isActive
                  ? "bg-[#171E2B] text-[#F8FAFC] border-[#10B981]/50 shadow-sm"
                  : "bg-transparent text-[#94A3B8] border-transparent hover:text-[#F8FAFC] hover:bg-[#0B0E14]/60"
              }`}
            >
              <span
                className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors ${
                  isActive
                    ? "bg-[#10B981]/15 text-[#10B981]"
                    : "bg-[#0B0E14] text-[#64748B] group-hover:text-[#94A3B8]"
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="min-w-0 text-center sm:text-left">
                <span className="block text-xs sm:text-sm font-semibold truncate">
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </span>
                <span className="hidden md:block text-[11px] text-[#94A3B8] truncate mt-0.5">
                  {tab.subtitle}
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
          <LotSizeCalculator defaultPair={defaultPair} />
        )}
        {activeTab === "crypto-futures" && <CryptoFuturesCalculator />}
        {activeTab === "prop-firm" && <PropFirmCalculator />}
      </div>

      {/* Centralized Affiliate Partner Banner */}
      <PartnerBanner
        category={showAllPartners ? undefined : currentTabMeta.partnerCategory}
      />
    </section>
  );
}
