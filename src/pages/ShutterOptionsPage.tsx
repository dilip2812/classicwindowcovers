import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Sliders,
  CheckCircle2,
  FileDown,
  ArrowRight,
  Maximize2,
  Sparkles,
  Layers,
  Shield,
  Check,
} from "lucide-react";
import SpecSheetCard from "@/components/SpecSheetCard";

export const metadata: Metadata = {
  title: "Shutter Options & Anatomy | Louvers, Tilts & Frame Profiles",
  description:
    "Explore customizable shutter options from Classic Window Coverings. Louver sizes 2.5, 3.5, 4.5 inch, Superview hidden tilt, L & Z decorative frames, French door cutouts.",
};

export default function ShutterOptionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO */}
      <section className="relative bg-white text-[#0B1D33] py-16 lg:py-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1B365D] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-4">
            Custom Manufacturing Specifications
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            Shutter Options & Engineering
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Every window opening is unique. We provide an exhaustive system of louver sizes, hidden tilt rods, decorative framing profiles, and precision hardware to accommodate any architectural casing.
          </p>
        </div>
      </section>

      {/* 1. LOUVER SIZES */}
      <section id="louvers" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Optical Clarity & Daylight Control
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Louver Size Options
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Our louvers are shaped with a subtle aerodynamic airfoil curve that balances structural rigidity with smooth 180-degree rotation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 2.5" */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Historic & Cottage
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">
                2 ½” Louver
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The historic Southern plantation profile. Delivers smaller shadow lines and cozy, intimate light filtering. Recommended for historic renovations, small bathroom casements, and cottage windows.
              </p>
            </div>

            {/* 3.5" */}
            <div className="p-8 rounded-2xl bg-white border-2 border-[#1B365D] shadow-md space-y-3 relative">
              <span className="absolute -top-3 right-6 text-[10px] font-bold uppercase tracking-wider bg-[#1B365D] text-white px-3 py-0.5 rounded">
                Industry Benchmark
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B365D]">
                Contemporary Standard
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">
                3 ½” Louver
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The modern homeowner&apos;s favorite. Balances clear outdoor sightlines with substantial solar shading. Strikes the ideal balance between window scale and visible glass surface.
              </p>
            </div>

            {/* 4.5" */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Architectural Expansive
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">
                4 ½” Louver
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dramatic, expansive viewing panels that maximize outdoor scenery. When opened horizontally, the louvers virtually disappear, filling the room with daylight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TILT CONTROLS */}
      <section id="tilts" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Louver Mechanics
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Superview (Hidden) vs Classic Tilt Rod
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D]">
                    Concealed Linkage
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    Superview (Hidden Rear Tilt Rod)
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded bg-white text-[10px] font-bold text-slate-700 shadow-sm border border-slate-200">
                  Unobstructed
                </span>
              </div>

              <div className="relative h-64 w-full rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-center">
                <Image
                  src="/assets/gallery/Superview.png"
                  alt="Superview Hidden Tilt Rod"
                  fill
                  className="object-contain p-2"
                />
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                The Superview mechanism connects all louvers via an unobtrusive, precision-machined aluminum linkage mounted discretely on the back edge of the shutter panel near the hinge side. Operating one louver quietly tilts the entire bank.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Traditional Timeless
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    Classic Center Front Tilt Rod
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded bg-white text-[10px] font-bold text-slate-700 shadow-sm border border-slate-200">
                  Colonial
                </span>
              </div>

              <div className="relative h-64 w-full rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-center">
                <Image
                  src="/assets/gallery/Classic-Tilt-Rod.png"
                  alt="Classic Center Tilt Rod"
                  fill
                  className="object-contain p-2"
                />
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Featuring a solid matching wood tilt rod secured to the front center of each louver using heavy-duty stainless steel staples. Also available with our <strong>Split Tilt Rod</strong> configuration to independently close lower louvers for privacy while keeping top louvers open for daylight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DECORATIVE FRAMING */}
      <section id="frames" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Architectural Surrounds
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Decorative Wood Frames: L & Z Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
              <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-100 overflow-hidden">
                <Image
                  src="/assets/gallery/L1-L2-Z1-Z6-Z7-frame.png"
                  alt="L1, L2, Z1, Z6, Z7 frame profiles"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                L1, L2, Z1, Z6, Z7
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Standard inside and outside frames with integrated light stops.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
              <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-100 overflow-hidden">
                <Image
                  src="/assets/gallery/L3-L4-Frame.png"
                  alt="L3, L4 Frame profiles"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                L3 & L4 Frames
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deep-reveal casing frames designed for deep window returns.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
              <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-100 overflow-hidden">
                <Image
                  src="/assets/gallery/Z3-frame.png"
                  alt="Z3 Frame Profile"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                Z3 Flange Frame
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Stepped casing molding creating an elegant framed picture look.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
              <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-100 overflow-hidden">
                <Image
                  src="/assets/gallery/Z8-frame.png"
                  alt="Z8 Frame Profile"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                Z8 Wide Flange Frame
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Extra-wide 2” flange frame for forgiving out-of-square openings.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-[#0B1D33] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-bold text-white mb-1">
                Download Complete Architectural Shutter Profiles CAD Blueprint
              </h4>
              <p className="text-xs text-slate-300">
                Includes exact cross-sectional millimeter dimensions for all L-frames, Z-frames, hang strips, and T-posts.
              </p>
            </div>
            <a
              href="/assets/docs/Shutter-Profiles.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C49E55] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-[#D8B572] transition-colors shrink-0 shadow-md"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Profiles PDF (1.4 MB)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. DOOR CUTOUTS & SPECIALTY SHAPES */}
      <section id="specialty" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Custom Millwork
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              French Door Cutouts & Specialty Shapes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 space-y-4 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                French Door Lever Handle Cutouts
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                French doors require special clearance so lever handles and deadbolts can turn freely. We offer both <strong>Radius (Curved)</strong> and <strong>Rectangular</strong> precision cutouts backed with solid structural rails.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 space-y-4 shadow-sm">
              <div className="relative h-44 w-full rounded-xl bg-white border border-slate-200 overflow-hidden">
                <Image
                  src="/assets/gallery/specialty-shapes-1.png"
                  alt="Specialty Shape Shutters"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                True Radius Arches, Sunbursts & Rakes
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our CNC equipment mills arched frames to templates provided by your measure team with operable fan sunburst louvers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
