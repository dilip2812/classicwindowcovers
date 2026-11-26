import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Droplets,
  CheckCircle2,
  FileDown,
  ArrowRight,
  ShieldCheck,
  Sun,
  Layers,
  Sparkles,
  Check,
} from "lucide-react";
import SpecSheetCard from "@/components/SpecSheetCard";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

export const metadata: Metadata = {
  title: "The Charleston Collection | Wood & Composite Hybrid Shutters",
  description:
    "Explore The Charleston Collection by Classic Window Coverings. Engineered with solid wood core and composite exterior for high-humidity and moisture-prone spaces.",
};

const charlestonGallery: GalleryItem[] = [
  {
    id: "char-1",
    title: "Master Bath High-Humidity Protection",
    category: "The Charleston",
    image: "/assets/products/charelston-collection.png",
    description: "Moisture-resistant composite exterior preventing steam warping or paint peeling.",
  },
  {
    id: "char-2",
    title: "Kitchen Sink Window Treatment",
    category: "The Charleston",
    image: "/assets/gallery/kitchen.jpg",
    description: "Water-resistant, easy-to-clean hybrid louvers resilient against cooking splashes.",
  },
  {
    id: "char-3",
    title: "Coastal Porch Sunroom Enclosure",
    category: "The Charleston",
    image: "/assets/gallery/sunroom.jpg",
    description: "UV-stabilized finish engineered to withstand intense southern sunlight without yellowing.",
  },
  {
    id: "char-4",
    title: "Overhead Door Track System",
    category: "The Charleston",
    image: "/assets/products/charleston_door_track-2-1.jpg",
    description: "Smooth glide multi-panel bi-pass track for high-traffic sliding glass patio doors.",
  },
];

export default function CharlestonPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO */}
      <section className="relative bg-white text-[#0B1D33] py-16 lg:py-24 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold tracking-wide">
                <Droplets className="w-3.5 h-3.5 text-emerald-600" />
                <span>ENGINEERED WOOD & COMPOSITE HYBRID</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1D33] leading-tight">
                The Charleston Collection
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Experience the beauty and durability of the Charleston Collection. Custom built with the same meticulous construction techniques as our Savannah line, the Charleston is the premier choice for applications requiring limited moisture tolerance, high humidity resistance, and heavy daily use.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/become-a-dealer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#1B365D] hover:bg-[#0B1D33] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                >
                  <span>Request Charleston Wholesale Pricing</span>
                  <ArrowRight className="w-4 h-4 text-[#D8B572]" />
                </Link>
                <a
                  href="/assets/docs/2024_Charleston_Fillable_Order_Form_nm.pdf"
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
                  src="/assets/products/charelston-collection.png"
                  alt="The Charleston Collection Hybrid Shutters"
                  fill
                  priority
                  className="object-contain p-4 drop-shadow-lg"
                />
                <span className="absolute bottom-4 right-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded bg-white text-slate-700 border border-slate-200 shadow-sm">
                  Moisture Resistant
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE ADVANTAGES */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Material Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D33] tracking-tight">
              Solid Wood Core with Poly-Armor Composite Shield
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Standard faux-wood shutters are heavy, sag over time, and feel like hollow plastic. The Charleston solves this by encasing an engineered solid wood core with a high-density polymer coating. You get genuine wood rigidity with complete immunity to moisture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1B365D] flex items-center justify-center">
                <Droplets className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                100% Steam & Moisture Proof
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Impervious to bathroom condensation, steam showers, kitchen grease, and coastal ocean salt fog. Never swells, rots, or delaminates.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1B365D] flex items-center justify-center">
                <Sun className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                UV-Stable Poly-Enamel
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Formulated with UV inhibitors to prevent chalking, discoloration, or yellowing under direct southern heat and relentless sun exposure.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1B365D] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Scratch & Impact Resistant
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dense outer skin resists dings, pet scratches, and heavy daily kid traffic. Cleans up easily with standard mild soap and warm water.
              </p>
            </div>
          </div>

          {/* Comparison Table: Savannah vs Charleston */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Side-by-Side Collection Comparison
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Help your clients select the exact shutter collection for their room requirements.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-900 font-bold uppercase tracking-wider">
                    <th className="py-3 pr-4">Feature</th>
                    <th className="py-3 px-4 bg-slate-100 rounded-t-lg">The Savannah (Hardwood)</th>
                    <th className="py-3 px-4 bg-blue-50 rounded-t-lg text-[#1B365D]">The Charleston (Hybrid)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 pr-4 font-bold text-slate-900">Primary Core</td>
                    <td className="py-3 px-4 text-slate-700">100% Solid Furniture Hardwood</td>
                    <td className="py-3 px-4 font-semibold text-[#1B365D]">Solid Wood Core + Dense Composite Shield</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-slate-900">Moisture Resistance</td>
                    <td className="py-3 px-4 text-slate-700">Moderate (Living rooms, bedrooms, formal areas)</td>
                    <td className="py-3 px-4 font-semibold text-emerald-700">Maximum (Bathrooms, kitchens, coastal windows)</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-slate-900">Weight per Panel</td>
                    <td className="py-3 px-4 text-slate-700">Lightweight & stiff (allows wide single panels)</td>
                    <td className="py-3 px-4 text-slate-700">Medium balanced weight with wood core rigidity</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-slate-900">Finish Options</td>
                    <td className="py-3 px-4 text-slate-700">Unlimited custom paint match & wood stains</td>
                    <td className="py-3 px-4 text-slate-700">Classic White, Off-White & Smooth Baked Enamel</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B365D] block mb-1">
              Installation Portfolio
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1D33] tracking-tight">
              The Charleston in High-Moisture Rooms
            </h2>
          </div>

          <GalleryModal items={charlestonGallery} />
        </div>
      </section>

      {/* DOWNLOADS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#0B1D33] tracking-tight">
              Charleston Downloads & Specs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <SpecSheetCard
              title="2024 Charleston Fillable Order Form"
              category="Hybrid Shutters"
              description="Official fillable dealer order form for solid-wood & composite hybrid moisture-resistant plantation shutters."
              fileName="2024_Charleston_Order_Form.pdf"
              fileSize="1.9 MB"
              downloadUrl="/assets/docs/2024_Charleston_Fillable_Order_Form_nm.pdf"
              isFillable={true}
            />

            <SpecSheetCard
              title="The Charleston Technical Spec Sheet"
              category="Technical Specs"
              description="Composite core specifications, moisture tolerances, heat deflection ratings, and framing profiles."
              fileName="Charleston_Spec_Sheet.pdf"
              fileSize="233 KB"
              downloadUrl="/assets/docs/The-Charleston-Spec-Sheet.pdf"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
