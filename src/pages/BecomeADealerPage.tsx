import React from "react";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Award,
  Zap,
  TrendingUp,
  Truck,
  CheckCircle2,
  FileDown,
  BarChart3,
  Sparkles,
} from "lucide-react";
import DealerApplicationForm from "@/components/DealerApplicationForm";

export const metadata: Metadata = {
  title: "Become an Authorized Dealer | Wholesale Shutter Partnerships",
  description:
    "Apply to become an authorized wholesale shutter dealer with Classic Window Coverings in Buford, Georgia. Direct-to-the-trade pricing and dedicated account support.",
};

export default function BecomeADealerPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      {/* HERO */}
      <section className="relative bg-[#0B1D33] text-white py-16 sm:py-24 text-center border-b border-[#1B365D]/40 overflow-hidden">
        <div className="absolute inset-0 bg-radial-[at_top_center] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D8B572] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5" />
            Wholesale Trade Partnerships
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Partner With Georgia&apos;s Dedicated Shutter Manufacturer
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Expand your window covering business with factory-direct margins, sub-millimeter automated precision, and reliable 2–3 week lead times.
          </p>
        </div>
      </section>

      {/* THREE VALUE PROPOSITIONS */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1D33]">
                Protected Wholesale Margins
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We sell exclusively direct-to-the-trade. We never sell retail, quote homeowners, or compete against our dealers in their local market.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B1D33]/10 text-[#0B1D33] flex items-center justify-center border border-[#0B1D33]/20">
                <BarChart3 className="w-6 h-6 text-[#1B365D]" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1D33]">
                Online Quoting & Tracking
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Full 24/7 access to WindowWare Plus portal for real-time quoting, opening validations, automated error detection, and production status.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C49E55] flex items-center justify-center border border-amber-200">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1D33]">
                Dedicated Account Reps
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct phone access to seasoned shutter estimators who review tricky window measurements and provide CAD assistance before cutting starts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block mb-2">
              Online Registration
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Authorized Wholesale Dealer Application
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Complete the verification form below to establish your direct wholesale trade account.
            </p>
          </div>

          <DealerApplicationForm />
        </div>
      </section>
    </div>
  );
}
