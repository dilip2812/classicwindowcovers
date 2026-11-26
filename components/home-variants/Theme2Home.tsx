"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Cpu,
  Layers,
  ArrowRight,
  FileDown,
  ExternalLink,
  Activity,
  Sliders,
  Check,
  ChevronRight,
  Printer,
  Table,
  Compass,
  CheckCircle2,
  Maximize2,
  Box,
  Ruler,
  ShieldCheck,
  Building2,
  Wrench,
} from "lucide-react";

interface CadProfile {
  id: string;
  name: string;
  code: string;
  depth: string;
  reveal: string;
  mountType: string;
  image: string;
  description: string;
}

const CAD_PROFILES: CadProfile[] = [
  {
    id: "z8",
    name: "Decorative Bullnose Z-Frame",
    code: "Z-8 PROFILE",
    depth: '1.75" (44.5mm)',
    reveal: '0.625" (15.9mm)',
    mountType: "Inside Mount (Drywall Casing)",
    image: "/assets/gallery/Z8-frame.png",
    description: "Architectural decorative trim that hides drywall imperfections and creates a clean integrated casing reveal.",
  },
  {
    id: "l1",
    name: "Architectural Square L-Frame",
    code: "L-1 PROFILE",
    depth: '2.00" (50.8mm)',
    reveal: '0.250" (6.4mm)',
    mountType: "Inside or Outside Mount",
    image: "/assets/gallery/classic-wood-casing-frame.png",
    description: "Minimalist contemporary square profile engineered for deep jamb window openings and clean modern lines.",
  },
  {
    id: "camellia",
    name: "Camellia Crown Casing Frame",
    code: "CAM-04 PROFILE",
    depth: '2.25" (57.2mm)',
    reveal: '1.125" (28.6mm)',
    mountType: "Outside Mount (Surface Trim)",
    image: "/assets/gallery/camellia-frame.png",
    description: "Classic Southern colonial crown profile providing prominent millwork shadowlines for estate installations.",
  },
];

interface LouverSpec {
  size: string;
  name: string;
  viewThrough: string;
  airFlow: string;
  bestFor: string;
  clearance: string;
}

const LOUVER_SPECS: LouverSpec[] = [
  {
    size: '2.5"',
    name: "Colonial Traditional",
    viewThrough: "62% Open View",
    airFlow: "Controlled Diffusion",
    bestFor: "Historic homes, smaller double-hung windows, cottage aesthetics",
    clearance: '1.25" Frame Depth',
  },
  {
    size: '3.5"',
    name: "Plantation Architectural",
    viewThrough: "78% Open View",
    airFlow: "High Ventilation",
    bestFor: "Standard residential, French doors, master suites (Industry Standard)",
    clearance: '1.75" Frame Depth',
  },
  {
    size: '4.5"',
    name: "Estate Superview",
    viewThrough: "89% Open View",
    airFlow: "Maximum Panorama",
    bestFor: "Floor-to-ceiling windows, modern lakefront & golf estates",
    clearance: '2.25" Frame Depth',
  },
];

export default function Theme2Home() {
  const [activeCad, setActiveCad] = useState<CadProfile>(CAD_PROFILES[0]);
  const [selectedLouver, setSelectedLouver] = useState<LouverSpec>(LOUVER_SPECS[1]);
  const [activeMatrixTab, setActiveMatrixTab] = useState<"specs" | "tolerances">("specs");

  return (
    <div className="flex flex-col min-h-screen bg-[#F0F4F8] dark:bg-[#0B1320] text-[#1E293B] dark:text-[#CBD5E1] transition-colors duration-200">
      
      {/* ========================================================
          1. ENTERPRISE BLUEPRINT TELEMETRY STRIP (FULL WIDTH)
         ======================================================== */}
      <div className="bg-[#002B66] text-white text-[11px] font-mono border-b border-sky-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              BUFORD CNC PLANT
            </span>
            <span className="text-sky-300/60">•</span>
            <span>TOLERANCE: ±0.02&quot; (±0.5mm)</span>
            <span className="text-sky-300/60">•</span>
            <span>SLA: 14-DAY FACTORY TURNAROUND</span>
          </div>

          <div className="flex items-center gap-4 text-sky-200 text-[10px]">
            <span>SYSTEM: ARCH-CAD-2026</span>
            <span className="text-sky-400/40">|</span>
            <span>AWI CUSTOM GRADE MILLWORK</span>
            <span className="text-sky-400/40">|</span>
            <span className="text-emerald-300 font-bold">TRADE ACCOUNT READY</span>
          </div>
        </div>
      </div>

      {/* ========================================================
          2. ARCHITECTURAL BLUEPRINT COMMAND HERO
         ======================================================== */}
      <section className="relative py-12 lg:py-20 border-b border-slate-300/70 dark:border-sky-950/60 bg-gradient-to-b from-white via-[#F0F5FA] to-[#E5EDF5] dark:from-[#0B1320] dark:via-[#0F1B2E] dark:to-[#09101B]">
        {/* Architectural Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#006ae608_1px,transparent_1px),linear-gradient(to_bottom,#006ae608_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#38bdf80a_1px,transparent_1px),linear-gradient(to_bottom,#38bdf80a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content (6 Cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#006AE6]/10 dark:bg-sky-500/15 text-[#0057BF] dark:text-sky-300 text-xs font-mono font-bold border border-[#006AE6]/20">
                <Compass className="w-3.5 h-3.5 text-[#006AE6] dark:text-sky-400" />
                <span>ARCHITECTURAL SPECIFICATION & CAD SYSTEM</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1D33] dark:text-white leading-[1.12]">
                Engineered For Scale.{" "}
                <span className="text-[#006AE6] dark:text-sky-400 block font-mono">
                  Sub-Millimeter Precision.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                Industrial custom shutter fabrication headquartered in Buford, Georgia. Operating high-throughput computerized CNC boring and mortising lines, providing trade dealers and architectural contractors sub-millimeter repeatable tolerances.
              </p>

              {/* Technical Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs pt-1">
                <div className="p-3 rounded bg-white dark:bg-[#131D2D] border border-slate-300/80 dark:border-sky-500/20 shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block">Tolerance</span>
                  <span className="text-base font-extrabold text-[#006AE6] dark:text-sky-400">±0.02&quot;</span>
                  <span className="text-[10px] text-slate-500 block">Repeatable</span>
                </div>
                <div className="p-3 rounded bg-white dark:bg-[#131D2D] border border-slate-300/80 dark:border-sky-500/20 shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block">Lead Time</span>
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">14 Days</span>
                  <span className="text-[10px] text-slate-500 block">Factory Direct</span>
                </div>
                <div className="p-3 rounded bg-white dark:bg-[#131D2D] border border-slate-300/80 dark:border-sky-500/20 shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block">Mortise Joint</span>
                  <span className="text-base font-extrabold text-[#0B1D33] dark:text-white">AWI-Gr1</span>
                  <span className="text-[10px] text-slate-500 block">Structural</span>
                </div>
                <div className="p-3 rounded bg-white dark:bg-[#131D2D] border border-slate-300/80 dark:border-sky-500/20 shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block">Distribution</span>
                  <span className="text-base font-extrabold text-[#006AE6] dark:text-sky-400">100%</span>
                  <span className="text-[10px] text-slate-500 block">Trade Only</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/become-a-dealer"
                  className="px-6 py-3 rounded bg-[#006AE6] hover:bg-[#0057BF] text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors shadow-md shadow-[#006AE6]/20 flex items-center gap-2"
                >
                  <span>Apply For Trade Account</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/assets/docs/Shutter-Profiles.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded bg-white dark:bg-[#152033] hover:bg-slate-100 dark:hover:bg-[#1B2942] text-[#0B1D33] dark:text-white border border-slate-300 dark:border-sky-500/30 font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
                >
                  <FileDown className="w-4 h-4 text-[#006AE6] dark:text-sky-400" />
                  <span>Download CAD Submittals (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right: Live Interactive Architectural CAD Profile Inspector (6 Cols) */}
            <div className="lg:col-span-6">
              <div className="p-6 rounded-xl bg-white dark:bg-[#111C2E] border-2 border-[#006AE6]/30 dark:border-sky-500/30 shadow-xl space-y-4">
                
                {/* CAD Inspector Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-sky-950">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <Box className="w-4 h-4 text-[#006AE6] dark:text-sky-400" />
                    <span className="font-bold text-[#0B1D33] dark:text-white uppercase tracking-wider">
                      LIVE CAD MOLDING INSPECTOR
                    </span>
                  </div>
                  <span className="text-[10px] font-mono bg-sky-50 dark:bg-sky-500/10 text-[#006AE6] dark:text-sky-300 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-500/20">
                    SCALE: 1:1 CAD
                  </span>
                </div>

                {/* Profile Tabs */}
                <div className="grid grid-cols-3 gap-2">
                  {CAD_PROFILES.map((prof) => (
                    <button
                      key={prof.id}
                      onClick={() => setActiveCad(prof)}
                      className={`py-2 px-3 rounded text-xs font-mono font-bold transition-all border ${
                        activeCad.id === prof.id
                          ? "bg-[#006AE6] text-white border-[#006AE6] shadow-sm"
                          : "bg-slate-50 dark:bg-[#162338] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-sky-950 hover:border-sky-400"
                      }`}
                    >
                      {prof.code}
                    </button>
                  ))}
                </div>

                {/* CAD Image & Dimension Box */}
                <div className="relative h-56 w-full rounded bg-[#F8FAFC] dark:bg-[#0B1320] border border-slate-200 dark:border-sky-950 overflow-hidden p-4 flex items-center justify-center">
                  <div className="relative h-44 w-full">
                    <Image
                      src={activeCad.image}
                      alt={activeCad.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-slate-900/80 text-white font-mono text-[10px]">
                    {activeCad.code}
                  </div>
                </div>

                {/* Real-time Engineering Specs */}
                <div className="grid grid-cols-3 gap-3 font-mono text-xs pt-1 border-t border-slate-100 dark:border-sky-950/60">
                  <div className="p-2 rounded bg-slate-50 dark:bg-[#152236]">
                    <span className="text-[10px] text-slate-400 uppercase block">Jamb Depth</span>
                    <span className="font-bold text-[#0B1D33] dark:text-white">{activeCad.depth}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-50 dark:bg-[#152236]">
                    <span className="text-[10px] text-slate-400 uppercase block">Trim Reveal</span>
                    <span className="font-bold text-[#006AE6] dark:text-sky-400">{activeCad.reveal}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-50 dark:bg-[#152236]">
                    <span className="text-[10px] text-slate-400 uppercase block">Mount Type</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 truncate block">
                      {activeCad.mountType.split(" ")[0]}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {activeCad.description}
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          3. LOUVER AERODYNAMICS & DAYLIGHT DIFFUSION ENGINE
         ======================================================== */}
      <section className="py-16 bg-white dark:bg-[#0D1829] border-b border-slate-300/80 dark:border-sky-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-bold text-[#006AE6] dark:text-sky-400 uppercase tracking-wider block mb-1">
                LOUVER ENGINEERING SPECIFICATIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1D33] dark:text-white">
                Hydrodynamic Louver Airflow & Sightline Matrix
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Select louver profile below to simulate clearance
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOUVER_SPECS.map((louver) => {
              const isSelected = selectedLouver.size === louver.size;
              return (
                <div
                  key={louver.size}
                  onClick={() => setSelectedLouver(louver)}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? "bg-[#006AE6]/5 dark:bg-sky-500/10 border-[#006AE6] dark:border-sky-400 shadow-lg"
                      : "bg-slate-50 dark:bg-[#121E31] border-slate-200 dark:border-sky-950/80 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold font-mono text-[#0B1D33] dark:text-white">
                      {louver.size}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                        isSelected
                          ? "bg-[#006AE6] text-white"
                          : "bg-slate-200 dark:bg-[#1A2A42] text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {louver.viewThrough}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#0B1D33] dark:text-white mb-2">
                    {louver.name}
                  </h3>

                  <div className="space-y-2 text-xs font-mono text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200/80 dark:border-sky-950">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Airflow:</span>
                      <span className="font-bold">{louver.airFlow}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Min Clearance:</span>
                      <span className="font-bold text-[#006AE6] dark:text-sky-400">{louver.clearance}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                    {louver.bestFor}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================
          4. COMPARATIVE ENGINEERING MATERIAL PROPERTY MATRIX
         ======================================================== */}
      <section className="py-16 sm:py-20 bg-[#F0F4F8] dark:bg-[#0B1320] border-b border-slate-300/80 dark:border-sky-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#006AE6] dark:text-sky-400 font-mono block mb-1">
              ASTM & AWI VERIFICATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1D33] dark:text-white">
              Comparative Material & Thermal Architecture
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-300 dark:border-sky-950 bg-white dark:bg-[#111C2E] shadow-sm">
            <table className="w-full text-left border-collapse text-xs min-w-[680px]">
              <thead>
                <tr className="bg-[#002B66] text-white font-mono text-[11px] border-b border-sky-900">
                  <th className="p-4 uppercase font-bold w-1/3">Standard / Property</th>
                  <th className="p-4 uppercase font-bold text-sky-300">The Savannah (Hardwood)</th>
                  <th className="p-4 uppercase font-bold text-emerald-300">The Charleston (Composite)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-sky-950/80 font-mono">
                <tr>
                  <td className="p-4 font-bold text-[#0B1D33] dark:text-white">Timber Substrate</td>
                  <td className="p-4">100% Furniture American Basswood</td>
                  <td className="p-4">Engineered Solid Wood Core + Extruded Polymer</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[#0B1D33] dark:text-white">Moisture Tolerance</td>
                  <td className="p-4 text-slate-500">Standard Humidity Living Spaces</td>
                  <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold">100% Waterproof (Bathrooms & Wet-Rooms)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[#0B1D33] dark:text-white">Finish System</td>
                  <td className="p-4">14-Stage Hand-Rubbed Lacquer Finish</td>
                  <td className="p-4">Baked-On Non-Yellowing Polymer Armor</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[#0B1D33] dark:text-white">Color Matching</td>
                  <td className="p-4 font-bold text-[#006AE6] dark:text-sky-400">Unlimited SW & BM Custom Matching</td>
                  <td className="p-4">Curated Designer Whites & Off-Whites</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[#0B1D33] dark:text-white">Specialty Arches</td>
                  <td className="p-4 text-emerald-600 dark:text-emerald-400 font-bold">True Half-Circle, Eyebrows & Sunbursts</td>
                  <td className="p-4 text-slate-500">Standard Rectangles & French Door Cutouts</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[#0B1D33] dark:text-white">Warranty Standard</td>
                  <td className="p-4">Lifetime Structural Warranty</td>
                  <td className="p-4">Lifetime Structural & Moisture Warranty</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. BUFORD AUTOMATED PRODUCTION LINE PIPELINE
         ======================================================== */}
      <section className="py-16 bg-white dark:bg-[#0D1829]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold text-[#006AE6] dark:text-sky-400 uppercase tracking-wider block mb-1">
              BUFORD PRODUCTION PIPELINE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1D33] dark:text-white">
              Automated 4-Stage CNC Line Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            
            <div className="p-5 rounded-lg bg-[#F8FAFC] dark:bg-[#121E31] border border-slate-200 dark:border-sky-950 space-y-3">
              <span className="text-xs font-bold text-[#006AE6] dark:text-sky-400 block">STAGE 01</span>
              <h4 className="font-bold text-[#0B1D33] dark:text-white text-sm">Kiln Equilibrium</h4>
              <p className="text-slate-500 dark:text-slate-400 font-sans text-xs leading-relaxed">
                Raw American Basswood timber cured to 6–8% equilibrium moisture content to prevent warpage.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#F8FAFC] dark:bg-[#121E31] border border-slate-200 dark:border-sky-950 space-y-3">
              <span className="text-xs font-bold text-[#006AE6] dark:text-sky-400 block">STAGE 02</span>
              <h4 className="font-bold text-[#0B1D33] dark:text-white text-sm">Robotic Stile Mortising</h4>
              <p className="text-slate-500 dark:text-slate-400 font-sans text-xs leading-relaxed">
                Computerized high-speed mortise-and-tenon routing with ±0.02&quot; sub-millimeter repeatable joint tolerances.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#F8FAFC] dark:bg-[#121E31] border border-slate-200 dark:border-sky-950 space-y-3">
              <span className="text-xs font-bold text-[#006AE6] dark:text-sky-400 block">STAGE 03</span>
              <h4 className="font-bold text-[#0B1D33] dark:text-white text-sm">Superview Rack Assembly</h4>
              <p className="text-slate-500 dark:text-slate-400 font-sans text-xs leading-relaxed">
                Internal concealed gear linkages installed with dual tension pins for effortless zero-drift operation.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#F8FAFC] dark:bg-[#121E31] border border-slate-200 dark:border-sky-950 space-y-3">
              <span className="text-xs font-bold text-[#006AE6] dark:text-sky-400 block">STAGE 04</span>
              <h4 className="font-bold text-[#0B1D33] dark:text-white text-sm">Catalyzed Finish Curing</h4>
              <p className="text-slate-500 dark:text-slate-400 font-sans text-xs leading-relaxed">
                Electrostatic multi-coat lacquer application cured under automated infrared thermal lamps.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
