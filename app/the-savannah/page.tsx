import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CheckCircle2,
  FileDown,
  ArrowRight,
  ShieldCheck,
  Paintbrush,
  Sparkles,
  Layers,
  Phone,
  Sliders,
  Check,
} from "lucide-react";
import SpecSheetCard from "@/components/SpecSheetCard";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

export const metadata: Metadata = {
  title: "The Savannah Collection | 100% Solid Hardwood Custom Shutters",
  description:
    "Explore The Savannah Collection by Classic Window Coverings. Premium American hardwood plantation shutters crafted in Buford, GA with unlimited paint and stain matching.",
};

const savannahGallery: GalleryItem[] = [
  {
    id: "sav-1",
    title: "The Savannah in Custom Alabaster",
    category: "The Savannah",
    image: "/assets/products/savanah-collection-1.png",
    description: "Full height 3.5” louver hardwood shutters with hidden Superview tilt.",
  },
  {
    id: "sav-2",
    title: "Split Tilt Divider Rail Architecture",
    category: "The Savannah",
    image: "/assets/gallery/Classic-Tilt-Rod.png",
    description: "Classic center tilt rod with split louver control for street-level privacy.",
  },
  {
    id: "sav-3",
    title: "Dining Room Formal Shutter Paneling",
    category: "The Savannah",
    image: "/assets/gallery/dining-room.jpg",
    description: "Precision wood joinery framing wide panoramic double-hung windows.",
  },
  {
    id: "sav-4",
    title: "Natural Furniture Grain & Custom Stain",
    category: "The Savannah",
    image: "/assets/gallery/flowers-on-table.jpg",
    description: "Warm wood tones matching bespoke cabinetry and hardwood flooring.",
  },
];

export default function SavannahPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO */}
      <section className="relative bg-white text-[#0B1D33] py-16 lg:py-24 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1B365D] text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#C49E55]" />
                <span>100% SELECT AMERICAN HARDWOOD</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1D33] leading-tight">
                The Savannah Collection
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                For the traditional elegance of premium custom hardwood shutters, there is no finer choice than the Savannah collection. Handcrafted from furniture-grade timber, every panel delivers generations of beauty, thermal insulation, and architectural distinction.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/become-a-dealer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#1B365D] hover:bg-[#0B1D33] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                >
                  <span>Request Savannah Wholesale Pricing</span>
                  <ArrowRight className="w-4 h-4 text-[#D8B572]" />
                </Link>
                <a
                  href="/assets/docs/2024_Savannah_Fillable_Order_Form_nm.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#1B365D]" />
                  <span>Download Order Form</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl bg-slate-50 border border-slate-200 p-4 shadow-lg flex items-center justify-center">
                <Image
                  src="/assets/products/savanah-collection-1.png"
                  alt="The Savannah Collection Solid Wood Shutters"
                  fill
                  priority
                  className="object-contain p-4 drop-shadow-lg"
                />
                <span className="absolute bottom-4 right-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded bg-white text-slate-700 border border-slate-200 shadow-sm">
                  Buford, GA Plant
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS & JOINERY */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Solid Hardwood Craftsmanship
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Engineered with Internal Mortise & Tenon Assembly
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Unlike mass-market shutters assembled with glue and dowels, every Savannah panel uses deep mortise and tenon joints to guarantee rigidity, preventing sag even on expansive 36” single-panel openings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1B365D] flex items-center justify-center">
                <Paintbrush className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Unlimited Custom Colors
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Available in pure white, warm ivory, custom stains with pronounced wood grain, or matched to any Sherwin-Williams or Benjamin Moore paint code.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1B365D] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Airfoil Louver Selection
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose between 2 ½” (historic), 3 ½” (contemporary classic), or 4 ½” (architectural expansive view). Louvers close tightly with minimal light leakage.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1B365D] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Specialty Architectural Shapes
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The Savannah wood is fully customizable into arches, sunbursts, circles, octagons, french doors with radius cutouts, and raked windows.
              </p>
            </div>
          </div>

          {/* Technical Specs Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden p-6 sm:p-8 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-4 uppercase tracking-wider text-xs text-slate-400">
              The Savannah Technical Matrix
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <tbody className="divide-y divide-slate-100 font-sans">
                  <tr>
                    <td className="py-3 font-bold text-slate-900 w-1/3">Material Specification</td>
                    <td className="py-3 text-slate-600">100% Furniture-Grade Select American Hardwoods</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-900">Joinery Construction</td>
                    <td className="py-3 text-slate-600">Deep Mortise & Tenon internal joinery with structural fasteners</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-900">Available Louver Sizes</td>
                    <td className="py-3 text-slate-600">2 ½”, 3 ½”, and 4 ½” aerodynamic airfoil blades</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-900">Tilt Mechanisms</td>
                    <td className="py-3 text-slate-600">Superview (Rear-Hidden Aluminum Linkage) or Classic Front Center Tilt Rod</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-900">Framing Profiles Supported</td>
                    <td className="py-3 text-slate-600">L-Frames (L1, L2, L3, L4, L6) and Z-Frames (Z1, Z3, Z6, Z7, Z8)</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-slate-900">Finish Options</td>
                    <td className="py-3 text-slate-600">Multi-coat catalyzed polyurethane, custom paint match, and furniture-grade stains</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SHOWCASE */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Installation Portfolio
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1D33] tracking-tight">
              The Savannah in Real Spaces
            </h2>
          </div>

          <GalleryModal items={savannahGallery} />
        </div>
      </section>

      {/* DOWNLOADS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#0B1D33] tracking-tight">
              Savannah Downloads & Measure Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <SpecSheetCard
              title="2024 Savannah Fillable Order Form"
              category="Wood Shutters"
              description="Official fillable dealer order form including frame style selectors, louver sizing, and color matching codes."
              fileName="2024_Savannah_Order_Form.pdf"
              fileSize="1.9 MB"
              downloadUrl="/assets/docs/2024_Savannah_Fillable_Order_Form_nm.pdf"
              isFillable={true}
            />

            <SpecSheetCard
              title="The Savannah Technical Spec Sheet"
              category="Technical Specs"
              description="Engineering cut-sheets, panel width limits, stile and rail dimensions, and joinery tolerances."
              fileName="Savannah_Spec_Sheet.pdf"
              fileSize="249 KB"
              downloadUrl="/assets/docs/The-Savannah-Spec-Sheet.pdf"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
