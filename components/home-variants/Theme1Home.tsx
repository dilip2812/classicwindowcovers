"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  Layers,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sliders,
  Cpu,
  BarChart2,
  FileDown,
  Sparkles,
  ChevronRight,
  ExternalLink,
  PackageCheck,
  Check,
  UserCheck,
  Phone,
  LayoutGrid,
} from "lucide-react";
import SpecSheetCard from "@/components/SpecSheetCard";

export default function Theme1Home() {
  const [activeTab, setActiveTab] = useState<"savannah" | "charleston">("savannah");
  const [openingCount, setOpeningCount] = useState<number>(12);

  // Wholesale profitability estimator
  const wholesaleMargin = 45;
  const estDealerRevenue = openingCount * 650;
  const estDealerProfit = Math.round(estDealerRevenue * (wholesaleMargin / 100));

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F7FA] dark:bg-[#161D31] text-[#5D596C] dark:text-[#B6B1D0] transition-colors duration-200">
      {/* HERO: MODULAR DASHBOARD HERO */}
      <section className="pt-10 pb-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content Card (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#7367F0]/10 text-[#7367F0] dark:text-[#A39CF4] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>WHOLESALE PLANTATION SHUTTER PORTAL</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2F2B3D] dark:text-white leading-[1.14]">
                Enterprise Shutter Manufacturing.{" "}
                <span className="text-[#7367F0] block">
                  Built for Trade Margins.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#6F6B7D] dark:text-[#9A96A8] leading-relaxed max-w-2xl font-normal">
                Direct-to-the-trade shutter fabrication in Buford, GA since 2001. We deliver 100% solid hardwood and moisture-proof composite shutters backed by 24/7 WindowWare Plus quoting, automated CNC mortising, and strict wholesale dealer protection.
              </p>

              {/* Key Metric Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="bg-white dark:bg-[#283046] p-4 rounded-2xl shadow-[0_4px_18px_rgba(0,0,0,0.06)] border border-slate-100 dark:border-white/5 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#7367F0]/10 text-[#7367F0] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#2F2B3D] dark:text-white">45%–55%</p>
                    <p className="text-[11px] text-[#6F6B7D] dark:text-[#9A96A8] font-medium">Dealer Margins</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#283046] p-4 rounded-2xl shadow-[0_4px_18px_rgba(0,0,0,0.06)] border border-slate-100 dark:border-white/5 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#2F2B3D] dark:text-white">2–3 Wks</p>
                    <p className="text-[11px] text-[#6F6B7D] dark:text-[#9A96A8] font-medium">Factory Lead Time</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#283046] p-4 rounded-2xl shadow-[0_4px_18px_rgba(0,0,0,0.06)] border border-slate-100 dark:border-white/5 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#2F2B3D] dark:text-white">±0.5mm</p>
                    <p className="text-[11px] text-[#6F6B7D] dark:text-[#9A96A8] font-medium">CNC Precision</p>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/become-a-dealer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#7367F0] hover:bg-[#685dd8] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-[0_4px_14px_rgba(115,103,240,0.4)]"
                >
                  <span>Register Dealer Account</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#trade-calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#283046] hover:bg-slate-50 dark:hover:bg-white/10 text-[#2F2B3D] dark:text-white border border-slate-200 dark:border-white/10 text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <BarChart2 className="w-4 h-4 text-[#7367F0]" />
                  <span>Margin Calculator</span>
                </a>
              </div>
            </div>

            {/* Right Card: Interactive Product Showcase Card (5 Cols) */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white dark:bg-[#283046] rounded-3xl p-6 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-slate-100 dark:border-white/10 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#7367F0] bg-[#7367F0]/10 px-3 py-1 rounded-full">
                    Signature Shutter Lines
                  </span>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Direct Wholesale Only
                  </span>
                </div>

                {/* Tab Pill Toggle */}
                <div className="grid grid-cols-2 p-1.5 rounded-xl bg-[#F8F7FA] dark:bg-[#161D31] text-xs font-bold">
                  <button
                    onClick={() => setActiveTab("savannah")}
                    className={`py-2.5 rounded-lg transition-all ${
                      activeTab === "savannah"
                        ? "bg-white dark:bg-[#283046] text-[#7367F0] shadow-sm"
                        : "text-[#6F6B7D] dark:text-[#9A96A8] hover:text-[#2F2B3D]"
                    }`}
                  >
                    The Savannah (Wood)
                  </button>
                  <button
                    onClick={() => setActiveTab("charleston")}
                    className={`py-2.5 rounded-lg transition-all ${
                      activeTab === "charleston"
                        ? "bg-white dark:bg-[#283046] text-[#7367F0] shadow-sm"
                        : "text-[#6F6B7D] dark:text-[#9A96A8] hover:text-[#2F2B3D]"
                    }`}
                  >
                    The Charleston (Hybrid)
                  </button>
                </div>

                {/* Tab Content */}
                {activeTab === "savannah" ? (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div className="relative h-60 w-full rounded-2xl bg-[#F8F7FA] dark:bg-[#161D31] border border-slate-100 dark:border-white/5 overflow-hidden p-4">
                      <Image
                        src="/assets/products/savanah-collection-1.png"
                        alt="The Savannah Hardwood"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#2F2B3D] dark:text-white">
                        100% Solid Select Hardwood
                      </h4>
                      <p className="text-xs text-[#6F6B7D] dark:text-[#9A96A8] mt-1 leading-relaxed">
                        Handcrafted from furniture-grade timber with computerized mortise-and-tenon joinery. Unlimited custom paint & stain matching.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/10 text-xs font-bold">
                      <Link href="/the-savannah" className="text-[#7367F0] hover:underline flex items-center gap-1">
                        <span>Full Savannah Specs</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[#2F2B3D] dark:text-white font-mono">14 Lacquer Coats</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div className="relative h-60 w-full rounded-2xl bg-[#F8F7FA] dark:bg-[#161D31] border border-slate-100 dark:border-white/5 overflow-hidden p-4">
                      <Image
                        src="/assets/products/charelston-collection.png"
                        alt="The Charleston Hybrid"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#2F2B3D] dark:text-white">
                        Engineered Wood & Composite Hybrid
                      </h4>
                      <p className="text-xs text-[#6F6B7D] dark:text-[#9A96A8] mt-1 leading-relaxed">
                        Solid wood core encased in a durable, moisture-impermeable armor. Engineered for bathrooms, coastal humidity, and high-heat environments.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/10 text-xs font-bold">
                      <Link href="/the-charleston" className="text-[#7367F0] hover:underline flex items-center gap-1">
                        <span>Full Charleston Specs</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-emerald-600 font-mono">100% Moisture Proof</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRADE MARGIN CALCULATOR WIDGET */}
      <section id="trade-calculator" className="py-16 bg-white dark:bg-[#283046] border-y border-slate-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7367F0] block mb-1">
              Wholesale Economics
            </span>
            <h2 className="text-3xl font-extrabold text-[#2F2B3D] dark:text-white tracking-tight">
              Interactive Dealer Profitability Calculator
            </h2>
            <p className="text-sm text-[#6F6B7D] dark:text-[#9A96A8] mt-1">
              Slide your monthly window opening volume to project estimated wholesale earnings with Classic Window Coverings factory pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Slider Control */}
            <div className="lg:col-span-6 bg-[#F8F7FA] dark:bg-[#161D31] p-8 rounded-3xl border border-slate-100 dark:border-white/5 space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-[#2F2B3D] dark:text-white">
                  Monthly Shutter Openings:
                </label>
                <span className="text-2xl font-extrabold text-[#7367F0] font-mono">
                  {openingCount} Openings
                </span>
              </div>

              <input
                type="range"
                min="2"
                max="50"
                value={openingCount}
                onChange={(e) => setOpeningCount(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#7367F0]"
              />

              <div className="flex justify-between text-xs text-[#6F6B7D] dark:text-[#9A96A8] font-medium">
                <span>2 (Boutique Studio)</span>
                <span>25 (Regional Retailer)</span>
                <span>50+ (High Volume)</span>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#283046] border border-slate-100 dark:border-white/10 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#6F6B7D] dark:text-[#9A96A8]">Average Retail Installed Value:</span>
                  <span className="font-bold text-[#2F2B3D] dark:text-white font-mono">${estDealerRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6F6B7D] dark:text-[#9A96A8]">Factory Direct Wholesale Margin:</span>
                  <span className="font-bold text-emerald-600 font-mono">~{wholesaleMargin}%</span>
                </div>
              </div>
            </div>

            {/* Projected Earnings Card */}
            <div className="lg:col-span-6 bg-[#7367F0] text-white p-8 sm:p-10 rounded-3xl shadow-[0_12px_36px_rgba(115,103,240,0.35)] space-y-6 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-white/80 block mb-1">
                  Estimated Monthly Trade Profit
                </span>
                <p className="text-4xl sm:text-5xl font-extrabold tracking-tight font-mono">
                  ${estDealerProfit.toLocaleString()}
                  <span className="text-sm font-normal text-white/80 font-sans"> / mo</span>
                </p>
                <p className="text-xs text-white/80 mt-1 font-mono">
                  Approx. ${(estDealerProfit * 12).toLocaleString()} / year in gross shutter profit
                </p>
              </div>

              <p className="text-xs text-white/90 leading-relaxed">
                By ordering directly from our Buford, GA plant, you bypass distributor markups and protect your margins while offering customers 2–3 week delivery.
              </p>

              <div>
                <Link
                  href="/become-a-dealer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#7367F0] font-bold text-xs uppercase tracking-wider hover:bg-slate-50 transition-colors shadow-md"
                >
                  <span>Lock In Wholesale Tier</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEC SHEET HUB */}
      <section className="py-20 bg-[#F8F7FA] dark:bg-[#161D31]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7367F0] block mb-1">
                Dealer Documentation
              </span>
              <h2 className="text-3xl font-extrabold text-[#2F2B3D] dark:text-white tracking-tight">
                Order Forms & Engineering Cut-Sheets
              </h2>
            </div>
            <Link
              href="/dealer-resources"
              className="text-xs font-bold uppercase tracking-wider text-[#7367F0] hover:underline flex items-center gap-1"
            >
              <span>All 7 Factory Downloads</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpecSheetCard
              title="The Savannah Order Form"
              category="Solid Hardwood"
              description="Official fillable dealer order form for solid hardwood custom shutters, frames, and custom paint codes."
              fileName="2024_Savannah_Order_Form.pdf"
              fileSize="1.9 MB"
              downloadUrl="/assets/docs/2024_Savannah_Fillable_Order_Form_nm.pdf"
              isFillable={true}
            />

            <SpecSheetCard
              title="The Charleston Order Form"
              category="Composite Hybrid"
              description="Official fillable dealer order form for solid wood & composite hybrid moisture-resistant shutters."
              fileName="2024_Charleston_Order_Form.pdf"
              fileSize="1.9 MB"
              downloadUrl="/assets/docs/2024_Charleston_Fillable_Order_Form_nm.pdf"
              isFillable={true}
            />

            <SpecSheetCard
              title="Dealer Application Form"
              category="Trade Onboarding"
              description="Official registration and wholesale dealer onboarding form for retail showrooms and installers."
              fileName="Dealer_Application_Editable.pdf"
              fileSize="82 KB"
              downloadUrl="/assets/docs/CLASWIN-0019-Dealer-App-form_Editable.pdf"
              isFillable={true}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
