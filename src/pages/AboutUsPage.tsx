import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Award,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  Zap,
  Building2,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Manufacturing & Facility | Custom Shutters Since 2001",
  description:
    "Learn about Classic Window Coverings. Founded in 2001 in Georgia. Premier direct-to-the-trade custom plantation shutter manufacturer in Buford, GA.",
};

export default function AboutUsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      {/* HERO */}
      <section className="relative bg-[#0B1D33] text-white py-16 sm:py-24 overflow-hidden border-b border-[#1B365D]/40">
        <div className="absolute inset-0 bg-radial-[at_top_right] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D8B572] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              Established 2001 • Buford, Georgia
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Two Decades of American Millwork & Shutter Innovation
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Founded over 20 years ago in Gwinnett County, Georgia, Classic Window Coverings is dedicated exclusively to custom plantation shutter fabrication, computerized millwork, and wholesale trade partner success.
            </p>
          </div>
        </div>
      </section>

      {/* STORY & FACILITY */}
      <section className="py-20 sm:py-28 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative h-[420px] sm:h-[480px] w-full rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(11,29,51,0.08)] border border-slate-200/80">
                <Image
                  src="/assets/gallery/about-us-img.png"
                  alt="Precision Millwork Buford Georgia"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-[#0B1D33]/90 backdrop-blur-md border border-white/10 text-white">
                  <p className="text-sm font-bold flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#D8B572]" />
                    Automated Facility in Buford, Georgia
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    4837 Newton Terrace • Direct wholesale fabrication since 2001.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block">
                Company Heritage & Evolution
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
                From Classic Custom Shutters to a Southeast Industry Leader
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Founded in 2001 as <strong>Classic Custom Shutters</strong>, the foundation of our company was built solely on artisanal plantation shutter manufacturing. As resources evolved and market demand for architectural window coverings accelerated across the Southeast, we expanded to become <strong>Classic Window Coverings</strong>.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                This expansion enabled us to invest heavily in computer-automated machinery, robotic louver mortising equipment, and high-volume climate-controlled spray finishing booths—without ever sacrificing the hand-sanding, joinery inspections, and bespoke accuracy our trade partners depend on.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Today, our team has built an unmatched reputation as one of the largest and most dependable shutter manufacturers in the Southeast, serving authorized dealers, interior design firms, and architectural specifiers throughout Georgia, Florida, the Carolinas, Alabama, and Tennessee.
              </p>

              <div className="pt-3 grid grid-cols-2 gap-4 border-t border-slate-100">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-3xl font-extrabold text-[#0B1D33]">20+ Years</p>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Continuous Regional Fabrication</p>
                </div>
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-3xl font-extrabold text-[#C49E55]">100%</p>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Direct-to-the-Trade Wholesale Only</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR COMMITMENTS */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C49E55] block mb-2">
              Operational Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Four Principles That Drive Our Buford Plant
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Every shutter panel is engineered to withstand decades of sun exposure, seasonal humidity, and daily operation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <span className="text-xs font-bold text-[#C49E55] uppercase tracking-wider font-mono">01</span>
              <h3 className="text-base font-bold text-[#0B1D33]">
                Skilled Craftsmen
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Many members of our woodshop crew have been with us for over a decade, bringing deep knowledge of grain stability, mortise joinery, and custom finishes.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <span className="text-xs font-bold text-[#C49E55] uppercase tracking-wider font-mono">02</span>
              <h3 className="text-base font-bold text-[#0B1D33]">
                Robotic CNC Milling
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Computerized louver boring and panel sizing eliminate human measurement error, guaranteeing tight tolerances across every opening on the job.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <span className="text-xs font-bold text-[#C49E55] uppercase tracking-wider font-mono">03</span>
              <h3 className="text-base font-bold text-[#0B1D33]">
                Protected Wholesale Margins
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Factory-direct manufacturing eliminates third-party distributor markups, allowing us to pass healthy profit margins to our authorized dealer network.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(11,29,51,0.04)] space-y-4">
              <span className="text-xs font-bold text-[#C49E55] uppercase tracking-wider font-mono">04</span>
              <h3 className="text-base font-bold text-[#0B1D33]">
                Dependable Lead Times
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We respect your client installation deadlines. Our organized production schedules deliver 2–3 week turnarounds you can stake your reputation on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BUFORD PLANT LOCATION CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0B1D33] text-white flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#1B365D]/60 relative overflow-hidden shadow-[0_8px_32px_rgba(11,29,51,0.12)]">
            <div className="absolute inset-0 bg-radial-[at_top_right] from-[#1B365D] via-transparent to-transparent opacity-60 pointer-events-none" />

            <div className="relative z-10 space-y-4 max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#D8B572] text-[11px] font-semibold uppercase tracking-wider border border-white/15">
                Buford Facility
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Visit Our Buford Manufacturing Plant
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                We welcome verified dealers, interior designers, and trade partners to tour our facility, inspect our machinery, and meet our customer service team.
              </p>
              <div className="pt-2 text-xs text-slate-300 space-y-1.5">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D8B572] shrink-0" />
                  <span>4837 Newton Terrace, Buford, GA 30518</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D8B572] shrink-0" />
                  <span>Monday – Friday: 8:00 AM to 4:30 PM EST</span>
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/become-a-dealer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C49E55] hover:bg-[#b08b42] text-white font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm"
              >
                <span>Apply for Dealer Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-semibold uppercase tracking-wider transition-all duration-200"
              >
                <span>Contact Facility</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
