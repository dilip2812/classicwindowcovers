import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FileText,
  FileDown,
  LogIn,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  HelpCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import SpecSheetCard from "@/components/SpecSheetCard";

export const metadata: Metadata = {
  title: "Dealer Resources & Order Forms | Classic Window Coverings",
  description:
    "Download official 2024 order forms, technical spec sheets, frame profiles, warranty documentation, and access the WindowWare Plus portal.",
};

export default function DealerResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      {/* HERO */}
      <section className="relative bg-[#0B1D33] text-white py-16 sm:py-24 overflow-hidden border-b border-[#1B365D]/40">
        <div className="absolute inset-0 bg-radial-[at_top_right] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D8B572] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              Trade Partner Operations
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Dealer Resources & Order Desk
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Access official fillable order forms, architectural cut-sheets, frame blueprints, and warranty documentation. Engineered specifically for measure and installation crews.
            </p>
          </div>
        </div>
      </section>

      {/* QUICK LOGIN PORTAL BANNER */}
      <section className="bg-slate-100/90 border-b border-slate-200/80 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#0B1D33] text-[#D8B572] flex items-center justify-center shrink-0 shadow-sm">
              <LogIn className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1D33]">
                Online Quoting & Ordering via WindowWare Plus
              </p>
              <p className="text-xs text-slate-500">
                Authorized dealers can enter quotes and track active orders online 24/7.
              </p>
            </div>
          </div>

          <a
            href="https://classicwindowcoverings.windowwareplus.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1D33] hover:bg-[#1B365D] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 shrink-0 shadow-sm"
          >
            <span>Launch WindowWare Portal</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#D8B572]" />
          </a>
        </div>
      </section>

      {/* SECTION 1: ORDER FORMS */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block mb-2">
              Order Submissions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Fillable Order Forms & Dealer Application
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Download these editable PDFs to your device, complete opening dimensions, and email directly to <strong>info@ClassicWindowCoverings.com</strong> or fax to <strong>770-886-0475</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpecSheetCard
              title="The Savannah Order Form"
              category="Solid Hardwood"
              description="Fillable multi-line order form for solid hardwood shutters, frame selections (L/Z), custom paint codes, and specialty shapes."
              fileName="2024_Savannah_Order_Form.pdf"
              fileSize="1.9 MB"
              downloadUrl="/assets/docs/2024_Savannah_Fillable_Order_Form_nm.pdf"
              isFillable={true}
            />

            <SpecSheetCard
              title="The Charleston Order Form"
              category="Composite Hybrid"
              description="Fillable multi-line order form for composite & wood hybrid moisture-resistant shutters, louvers, and frame styles."
              fileName="2024_Charleston_Order_Form.pdf"
              fileSize="1.9 MB"
              downloadUrl="/assets/docs/2024_Charleston_Fillable_Order_Form_nm.pdf"
              isFillable={true}
            />

            <SpecSheetCard
              title="Dealer Application Form"
              category="Wholesale Onboarding"
              description="Official credit and wholesale dealer onboarding form for retail showrooms, interior designers, and professional installers."
              fileName="Dealer_Application_Editable.pdf"
              fileSize="82 KB"
              downloadUrl="/assets/docs/CLASWIN-0019-Dealer-App-form_Editable.pdf"
              isFillable={true}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: TECHNICAL REFERENCES & BLUEPRINTS */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block mb-2">
              Technical Cut-Sheets
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Engineering Documentation & CAD Profiles
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Submittal specifications, clearance charts, and architectural drawings for architectural project approvals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SpecSheetCard
              title="The Savannah Spec Sheet"
              category="Hardwood Specs"
              description="American hardwood properties, louver clearances, divider rail specs, and minimum/maximum panel sizes."
              fileName="The-Savannah-Spec-Sheet.pdf"
              fileSize="249 KB"
              downloadUrl="/assets/docs/The-Savannah-Spec-Sheet.pdf"
            />

            <SpecSheetCard
              title="The Charleston Spec Sheet"
              category="Hybrid Specs"
              description="Solid-composite core engineering, moisture tolerances, heat deflection ratings, and hinge placements."
              fileName="The-Charleston-Spec-Sheet.pdf"
              fileSize="233 KB"
              downloadUrl="/assets/docs/The-Charleston-Spec-Sheet.pdf"
            />

            <SpecSheetCard
              title="Architectural Shutter Profiles"
              category="CAD Profiles"
              description="Scale cross-sections for all L-frames (L1, L2, L3, L4, L6) and Z-frames (Z1, Z3, Z6, Z7, Z8)."
              fileName="Shutter-Profiles.pdf"
              fileSize="1.4 MB"
              downloadUrl="/assets/docs/Shutter-Profiles.pdf"
            />

            <SpecSheetCard
              title="Classic Window Coverings Warranty"
              category="Warranty"
              description="Comprehensive manufacturing warranty coverage terms, structural guarantees, and maintenance recommendations."
              fileName="Classic-Window-Coverings-Warranty.pdf"
              fileSize="208 KB"
              downloadUrl="/assets/docs/Classic-Window-Coverings-Warranty.pdf"
            />
          </div>
        </div>
      </section>

      {/* DEALER FAQ & SUPPORT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block">
                Trade Customer Service Desk
              </span>
              <h3 className="text-3xl font-extrabold text-[#0B1D33] tracking-tight">
                Direct Support for Measure & Install Crews
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Have questions about measuring an out-of-square opening, selecting the correct Z-frame flange, or expediting a schedule? Call our Buford desk directly.
              </p>

              <div className="pt-2 space-y-3 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Toll Free Phone:</span>
                  <a href="tel:18008081294" className="font-bold text-[#0B1D33] hover:text-[#1B365D]">
                    1-800-808-1294
                  </a>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Order Desk Fax:</span>
                  <span className="font-semibold font-mono text-[#0B1D33]">770-886-0475</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Direct Email:</span>
                  <a href="mailto:info@ClassicWindowCoverings.com" className="font-bold text-[#1B365D] hover:underline">
                    info@ClassicWindowCoverings.com
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Frequently Asked Trade Questions
              </span>

              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)]">
                  <p className="font-bold text-[#0B1D33] text-base mb-2">
                    What is standard production lead time?
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Standard production lead times typically range from 2 to 3 weeks depending on whether custom paint/stain matching is specified. We maintain consistent schedules throughout peak building seasons.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)]">
                  <p className="font-bold text-[#0B1D33] text-base mb-2">
                    How do custom paint match requests work?
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    For The Savannah Collection, simply provide any Sherwin-Williams or Benjamin Moore paint code on your order sheet, or mail a physical sample of custom trim to our Buford plant for spectrophotometer color matching.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)]">
                  <p className="font-bold text-[#0B1D33] text-base mb-2">
                    How do I receive login credentials for WindowWare Plus?
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Once your dealer application is verified, our trade onboarding desk issues your unique company code, username, and password with your pre-negotiated wholesale pricing tier pre-loaded.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
