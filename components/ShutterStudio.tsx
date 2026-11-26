"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sliders,
  CheckCircle2,
  FileDown,
  ArrowRight,
  ShieldCheck,
  Maximize2,
  Sparkles,
  Info,
  Check,
  Eye,
  Crosshair,
  Compass,
} from "lucide-react";

export default function ShutterStudio() {
  const [collection, setCollection] = useState<"savannah" | "charleston">("savannah");
  const [louverSize, setLouverSize] = useState<"2.5" | "3.5" | "4.5">("3.5");
  const [tiltType, setTiltType] = useState<"superview" | "classic">("superview");
  const [frameType, setFrameType] = useState<"z-frame" | "l-frame">("z-frame");
  const [viewMode, setViewMode] = useState<"panel" | "tilt" | "frame">("panel");

  const collectionData = {
    savannah: {
      name: "The Savannah Collection",
      subtitle: "100% Solid Select American Hardwood",
      badge: "Solid American Hardwood",
      tagline: "Furniture-Grade Joinery & Unlimited Custom Paint/Stain Matching",
      description:
        "Precision-crafted from furniture-grade American hardwoods. Features full mortise-and-tenon internal joinery, unlimited custom paint match (Sherwin-Williams / Benjamin Moore), and rich furniture stains.",
      image: "/assets/products/savanah-collection-1.png",
      specPdf: "/assets/docs/The-Savannah-Spec-Sheet.pdf",
      orderPdf: "/assets/docs/2024_Savannah_Fillable_Order_Form_nm.pdf",
      specs: [
        { label: "Material Composition", value: "100% Select Grade American Hardwoods" },
        { label: "Joinery System", value: "Internal Mortise & Tenon Assembly" },
        { label: "Finish System", value: "Multi-Coat Catalyzed Polyurethane Lacquer" },
        { label: "Color Matching", value: "Unlimited Paint Match & Bespoke Stains" },
        { label: "Max Single Panel Width", value: "Up to 36 Inches" },
        { label: "Thermal Rating", value: "R-Value ~ 4.2 Insulation" },
      ],
    },
    charleston: {
      name: "The Charleston Collection",
      subtitle: "Solid Wood Core & Engineered Composite Hybrid",
      badge: "Moisture-Proof Composite Hybrid",
      tagline: "Solid Wood Core Rigidity with 100% Steam & Moisture Immunity",
      description:
        "Engineered with a solid structural core encased in an impact-resistant polymer armor. Built specifically for high-humidity and moisture-exposed rooms with zero risk of warping, swelling, or delamination.",
      image: "/assets/products/charelston-collection.png",
      specPdf: "/assets/docs/The-Charleston-Spec-Sheet.pdf",
      orderPdf: "/assets/docs/2024_Charleston_Fillable_Order_Form_nm.pdf",
      specs: [
        { label: "Material Composition", value: "Solid Wood Core + Engineered Polymer Shield" },
        { label: "Moisture Resistance", value: "100% Steam, Water & Fog Proof" },
        { label: "Surface Durability", value: "High-Density Scratch & Dent Resistant" },
        { label: "Color Options", value: "Classic Crisp White & Warm Off-White" },
        { label: "Maintenance", value: "Direct Wipe-Clean with Mild Detergents" },
        { label: "Thermal Rating", value: "R-Value ~ 4.6 Insulation" },
      ],
    },
  };

  const louverSpecs = {
    "2.5": {
      title: "2 ½” Louver Blade",
      subtitle: "Colonial & Historic Architecture",
      metric: "63.5 mm Airfoil",
      viewRatio: "Cozy & Intimate Filtering",
      desc: "Historic colonial profile with intimate light control, designed for smaller window openings and cottage casings.",
    },
    "3.5": {
      title: "3 ½” Louver Blade",
      subtitle: "Contemporary Industry Benchmark",
      metric: "88.9 mm Airfoil",
      viewRatio: "Optimized 65% View-Through",
      desc: "The contemporary residential standard. Delivers optimal equilibrium between open exterior sightlines and solar shading.",
    },
    "4.5": {
      title: "4 ½” Louver Blade",
      subtitle: "Panoramic Grand Architectural",
      metric: "114.3 mm Airfoil",
      viewRatio: "Maximum 82% View-Through",
      desc: "Expansive blade profile maximizing view-through clarity and daylight intake. Virtually disappears when opened horizontally.",
    },
  };

  const tiltSpecs = {
    superview: {
      title: "Superview (Hidden Rear Tilt)",
      type: "Concealed Aluminum Linkage",
      image: "/assets/gallery/Superview.png",
      desc: "Precision aluminum mechanism positioned on the rear hinge side. Delivers completely unobstructed frontal viewlines.",
    },
    classic: {
      title: "Classic Front Tilt Rod",
      type: "Traditional Wood Bar",
      image: "/assets/gallery/Classic-Tilt-Rod.png",
      desc: "Solid wood vertical bar pinned with stainless steel staples. Available with split-tilt option for independent top/bottom control.",
    },
  };

  const frameSpecs = {
    "z-frame": {
      title: "Z-Frame Flange Profiles (Z1–Z8)",
      type: "Decorative Drywall Overlap",
      image: "/assets/gallery/Z8-frame.png",
      desc: "Integrated stepped casing molding that covers rough drywall edges, forgiving out-of-square window casings.",
    },
    "l-frame": {
      title: "L-Frame Flush Profiles (L1–L6)",
      type: "Inside & Outside Mount",
      image: "/assets/gallery/L1-L2-Z1-Z6-Z7-frame.png",
      desc: "Clean-lined architectural frame profile providing a flush, minimalist surround for deep jamb returns.",
    },
  };

  const activeCol = collectionData[collection];
  const activeLouv = louverSpecs[louverSize];
  const activeTlt = tiltSpecs[tiltType];
  const activeFrm = frameSpecs[frameType];

  return (
    <section id="interactive-studio" className="py-24 sm:py-32 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold font-mono uppercase tracking-wider mb-3">
              <Crosshair className="w-3.5 h-3.5 text-blue-600" />
              <span>Architectural Specification Studio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Interactive Shutter Configurator
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-2xl font-normal leading-relaxed">
              Configure material grades, louver profiles, tilt linkages, and decorative frame casings. Evaluate real manufacturing tolerances and specifications side-by-side.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={activeCol.orderPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all shadow-sm"
            >
              <FileDown className="w-3.5 h-3.5 text-blue-400" />
              <span>Download Fillable Order Form</span>
            </a>
          </div>
        </div>

        {/* Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* 1. Collection Selector */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                <span>01. Material Collection</span>
                <span className="text-blue-600 font-semibold">{collection === "savannah" ? "Solid Wood" : "Hybrid"}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCollection("savannah");
                    setViewMode("panel");
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    collection === "savannah"
                      ? "border-slate-950 bg-slate-950 text-white shadow-md ring-2 ring-slate-950/10"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-[10px] font-mono uppercase tracking-wider opacity-60 mb-1">
                    Select Hardwood
                  </span>
                  <span className="block text-sm font-extrabold tracking-tight">The Savannah</span>
                  <span className="block text-xs opacity-75 mt-1 font-mono">Custom Paint/Stain</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCollection("charleston");
                    setViewMode("panel");
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    collection === "charleston"
                      ? "border-slate-950 bg-slate-950 text-white shadow-md ring-2 ring-slate-950/10"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-[10px] font-mono uppercase tracking-wider opacity-60 mb-1">
                    Engineered Hybrid
                  </span>
                  <span className="block text-sm font-extrabold tracking-tight">The Charleston</span>
                  <span className="block text-xs opacity-75 mt-1 font-mono">Moisture-Proof</span>
                </button>
              </div>
            </div>

            {/* 2. Louver Blade Size */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                <span>02. Louver Blade Profile</span>
                <span className="text-blue-600 font-semibold">{activeLouv.metric}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(["2.5", "3.5", "4.5"] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setLouverSize(size)}
                    className={`p-3.5 rounded-xl border text-center transition-all ${
                      louverSize === size
                        ? "border-blue-600 bg-blue-50/70 text-blue-900 font-extrabold ring-1 ring-blue-600 shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-xl font-extrabold tracking-tight">{size}&quot;</span>
                    <span className="block text-[10px] text-slate-500 uppercase font-mono mt-0.5">
                      {size === "3.5" ? "Popular" : size === "2.5" ? "Colonial" : "Panoramic"}
                    </span>
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-1">
                <p className="font-bold text-slate-900">{activeLouv.title} ({activeLouv.subtitle})</p>
                <p className="text-slate-500 leading-relaxed">{activeLouv.desc}</p>
                <p className="font-mono text-[11px] text-blue-600 font-semibold pt-1">
                  View-Through Index: {activeLouv.viewRatio}
                </p>
              </div>
            </div>

            {/* 3. Tilt Mechanism & Framing */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                <span>03. Mechanical Controls</span>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2">Tilt Control Mechanism:</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setTiltType("superview");
                      setViewMode("tilt");
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      tiltType === "superview"
                        ? "border-slate-900 bg-slate-900 text-white font-bold shadow-sm"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-xs font-bold">Superview Hidden</span>
                    <span className="block text-[11px] opacity-75">Concealed rear bar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTiltType("classic");
                      setViewMode("tilt");
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      tiltType === "classic"
                        ? "border-slate-900 bg-slate-900 text-white font-bold shadow-sm"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-xs font-bold">Classic Center Rod</span>
                    <span className="block text-[11px] opacity-75">Traditional face bar</span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <span className="block text-xs font-semibold text-slate-600 mb-2">Mounting Frame Architecture:</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setFrameType("z-frame");
                      setViewMode("frame");
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      frameType === "z-frame"
                        ? "border-slate-900 bg-slate-900 text-white font-bold shadow-sm"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-xs font-bold">Z-Frame Flange</span>
                    <span className="block text-[11px] opacity-75">Forgiving overlap</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFrameType("l-frame");
                      setViewMode("frame");
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      frameType === "l-frame"
                        ? "border-slate-900 bg-slate-900 text-white font-bold shadow-sm"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block text-xs font-bold">L-Frame Flush</span>
                    <span className="block text-[11px] opacity-75">Inside jamb mount</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Visual Canvas (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
            {/* Canvas Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 font-bold block mb-1">
                  Active Configuration Preview
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {activeCol.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{activeCol.tagline}</p>
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50 self-start sm:self-auto font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setViewMode("panel")}
                  className={`px-3 py-1.5 rounded-md font-bold transition-all ${
                    viewMode === "panel"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Elevation
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("tilt")}
                  className={`px-3 py-1.5 rounded-md font-bold transition-all ${
                    viewMode === "tilt"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Tilt
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("frame")}
                  className={`px-3 py-1.5 rounded-md font-bold transition-all ${
                    viewMode === "frame"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Profile
                </button>
              </div>
            </div>

            {/* Studio Canvas Display */}
            <div className="relative h-80 sm:h-96 w-full rounded-2xl bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100/80 border border-slate-200 p-6 flex items-center justify-center overflow-hidden">
              {/* Subtle Tech Crosshair Grid */}
              <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />

              <div className="relative h-full w-full max-w-md flex items-center justify-center">
                {viewMode === "panel" && (
                  <Image
                    src={activeCol.image}
                    alt={activeCol.name}
                    fill
                    className="object-contain drop-shadow-xl animate-in fade-in duration-300"
                  />
                )}
                {viewMode === "tilt" && (
                  <Image
                    src={activeTlt.image}
                    alt={activeTlt.title}
                    fill
                    className="object-contain p-4 drop-shadow-md animate-in fade-in duration-300"
                  />
                )}
                {viewMode === "frame" && (
                  <Image
                    src={activeFrm.image}
                    alt={activeFrm.title}
                    fill
                    className="object-contain p-4 drop-shadow-md animate-in fade-in duration-300"
                  />
                )}
              </div>

              {/* Status Floating Chips */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                <span className="px-3 py-1 rounded-md bg-white/95 text-[11px] font-bold text-slate-900 shadow-sm border border-slate-200 font-mono">
                  {activeLouv.title}
                </span>
                <span className="px-3 py-1 rounded-md bg-slate-950/95 text-[11px] font-bold text-white shadow-sm font-mono">
                  {tiltType === "superview" ? "Hidden Tilt Linkage" : "Classic Center Tilt"}
                </span>
              </div>

              <div className="absolute bottom-4 right-4">
                <span className="px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold font-mono shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  BUFORD CNC PRECISION
                </span>
              </div>
            </div>

            {/* Hardware Profile Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => setViewMode("tilt")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  viewMode === "tilt" ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600" : "border-slate-200 bg-slate-50 hover:bg-slate-100/60"
                } flex items-center gap-3`}
              >
                <div className="relative w-16 h-16 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0">
                  <Image
                    src={activeTlt.image}
                    alt={activeTlt.title}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                    Tilt Mechanism
                  </span>
                  <p className="text-xs font-bold text-slate-900">{activeTlt.title}</p>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{activeTlt.type}</p>
                </div>
              </div>

              <div
                onClick={() => setViewMode("frame")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  viewMode === "frame" ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600" : "border-slate-200 bg-slate-50 hover:bg-slate-100/60"
                } flex items-center gap-3`}
              >
                <div className="relative w-16 h-16 rounded-lg bg-white border border-slate-200 overflow-hidden shrink-0">
                  <Image
                    src={activeFrm.image}
                    alt={activeFrm.title}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                    Framing System
                  </span>
                  <p className="text-xs font-bold text-slate-900">{activeFrm.title.split("(")[0]}</p>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{activeFrm.type}</p>
                </div>
              </div>
            </div>

            {/* Technical Matrix Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 py-2.5 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider font-mono flex items-center justify-between">
                <span>Manufacturing Specifications Matrix</span>
                <span className="text-blue-400 font-normal">Buford Plant Standard</span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                {activeCol.specs.map((item, idx) => (
                  <div key={idx} className="px-4 py-2.5 flex justify-between items-center bg-white hover:bg-slate-50 transition-colors">
                    <span className="text-slate-500 font-medium">{item.label}</span>
                    <span className="text-slate-900 font-semibold text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500">
                Need trade pricing tier or corner sample kit? Call <a href="tel:18008081294" className="font-bold text-slate-900 underline hover:text-blue-600">1-800-808-1294</a>
              </div>
              <Link
                href="/become-a-dealer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                <span>Apply for Wholesale Account</span>
                <ArrowRight className="w-4 h-4 text-blue-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
