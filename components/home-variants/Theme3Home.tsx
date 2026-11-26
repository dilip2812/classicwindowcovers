"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileDown,
  Sparkles,
  Layers,
  Palette,
  Eye,
} from "lucide-react";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

const editorialGallery: GalleryItem[] = [
  {
    id: "ed1",
    title: "Sunlit Morning Lounge",
    category: "Living Spaces",
    image: "/assets/products/hero-image-v3.jpg",
    description: "Floor-to-ceiling 4.5” Superview hidden tilt shutters in pure custom Alabaster.",
  },
  {
    id: "ed2",
    title: "The Savannah Solid Hardwood Suite",
    category: "The Savannah",
    image: "/assets/products/savanah-collection-1.png",
    description: "Furniture-grade select American timber with concealed gear linkages.",
  },
  {
    id: "ed3",
    title: "En-Suite Moisture Protected",
    category: "The Charleston",
    image: "/assets/products/charelston-collection.png",
    description: "Engineered solid wood core encased in moisture-impermeable polymer armor.",
  },
  {
    id: "ed4",
    title: "Master Suite French Doors",
    category: "Bedrooms",
    image: "/assets/gallery/bedroom.jpg",
    description: "Custom French door handle cutout with decorative architectural Z-frame.",
  },
];

const swatches = [
  { name: "Alabaster White", color: "#F9F8F5", label: "SW 7008" },
  { name: "Chantilly Lace", color: "#FFFFFF", label: "BM OC-65" },
  { name: "French Vanilla", color: "#F3ECE1", label: "Custom Code" },
  { name: "Coastal Mist", color: "#E3EAEF", label: "Coastal Range" },
  { name: "Georgia Walnut", color: "#483222", label: "Hand-Rubbed" },
  { name: "Obsidian Black", color: "#191B20", label: "Matte Lacquer" },
];

export default function Theme3Home() {
  const [activeSwatch, setActiveSwatch] = useState(swatches[0]);

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7] dark:bg-[#0A0D12] text-[#222222] dark:text-[#E2E6EC] transition-colors duration-200">
      {/* EDITORIAL HERO */}
      <section className="pt-12 pb-24 sm:py-28 border-b border-[#E5DFD5] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-8 mb-16">
            <span className="inline-block text-[11px] font-sans font-semibold tracking-[0.3em] uppercase text-[#8C6D3F] dark:text-[#D8B572]">
              Architectural Windows & Plantation Millwork
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-serif font-light tracking-tight leading-[1.12] text-[#141414] dark:text-white">
              The Architecture of Light.{" "}
              <span className="italic block text-[#69512E] dark:text-[#D8B572]">
                Crafted for Discerning Spaces.
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-neutral-600 dark:text-neutral-400 font-light leading-relaxed max-w-2xl mx-auto">
              Classic Window Coverings crafts bespoke plantation shutters for interior design ateliers, high-end window retailers, and architectural firms. Solid American hardwoods, concealed gear mechanisms, and infinite custom finishes.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/become-a-dealer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:px-9 sm:py-4 rounded-full bg-[#18181B] dark:bg-white text-white dark:text-[#18181B] text-xs uppercase tracking-widest font-semibold hover:opacity-90 transition-all shadow-md"
              >
                <span>Apply for Trade Representation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/gallery"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:px-8 sm:py-4 rounded-full bg-transparent hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-white/20 text-xs uppercase tracking-widest font-medium transition-colors"
              >
                <span>Curated Lookbook</span>
              </Link>
            </div>
          </div>

          {/* Full Bleed Editorial Image Showcase */}
          <div className="relative h-[300px] sm:h-[480px] lg:h-[620px] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-white/10">
            <Image
              src="/assets/products/hero-image-v3.jpg"
              alt="Architectural Digest Plantation Shutter"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-white/90 dark:bg-black/80 backdrop-blur-md border border-white/20 max-w-md text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C6D3F] dark:text-[#D8B572] block">
                Featured Installation
              </span>
              <p className="font-serif text-lg text-[#141414] dark:text-white">
                The Savannah Solid Hardwood Suite
              </p>
              <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed font-light">
                Handcrafted from select North American timber with hidden Superview tilt gear linkages and spectrophotometer custom paint matching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL STORY: THE ANATOMY OF LIGHT */}
      <section className="py-24 sm:py-32 bg-white dark:bg-[#0E1219] border-b border-[#E5DFD5] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#8C6D3F] dark:text-[#D8B572] block">
                The Crafting Anthology
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#141414] dark:text-white leading-tight">
                Two formulations. Form and function in perfect equilibrium.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                Whether selecting the organic resonance of 100% solid American basswood or the moisture-impervious fortification of our composite-wood hybrid, every shutter panel is crafted to millimeter tolerances in our Buford, Georgia mill.
              </p>

              <div className="pt-4 space-y-4 text-xs font-serif divide-y divide-neutral-200 dark:divide-white/10">
                <div className="pt-3 flex justify-between">
                  <span className="text-neutral-500">American Timber Species:</span>
                  <span className="font-bold text-[#141414] dark:text-white">Select Furniture-Grade Hardwood</span>
                </div>
                <div className="pt-3 flex justify-between">
                  <span className="text-neutral-500">Finishing Regimen:</span>
                  <span className="font-bold text-[#141414] dark:text-white">14 Hand-Rubbed Furniture Coats</span>
                </div>
                <div className="pt-3 flex justify-between">
                  <span className="text-neutral-500">Wholesale Channel:</span>
                  <span className="font-bold text-[#8C6D3F] dark:text-[#D8B572]">100% Direct-to-the-Trade Only</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Product 1 */}
              <div className="p-8 rounded-2xl bg-[#FDFBF7] dark:bg-[#141922] border border-[#E5DFD5] dark:border-white/10 space-y-4">
                <div className="relative h-56 w-full rounded-xl bg-white dark:bg-[#0A0D12] overflow-hidden p-3 border border-neutral-200 dark:border-white/5">
                  <Image
                    src="/assets/products/savanah-collection-1.png"
                    alt="The Savannah Collection"
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C6D3F] dark:text-[#D8B572] block">
                  Collection 01
                </span>
                <h3 className="text-xl font-serif font-normal text-[#141414] dark:text-white">
                  The Savannah Collection
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                  Solid hardwood with infinite custom paint & stain matching. Deep mortise and tenon joinery for heirloom architectural stability.
                </p>
                <Link
                  href="/the-savannah"
                  className="text-xs uppercase tracking-widest font-semibold text-[#141414] dark:text-white hover:underline flex items-center gap-1.5 pt-2"
                >
                  <span>Explore Savannah</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Product 2 */}
              <div className="p-8 rounded-2xl bg-[#FDFBF7] dark:bg-[#141922] border border-[#E5DFD5] dark:border-white/10 space-y-4">
                <div className="relative h-56 w-full rounded-xl bg-white dark:bg-[#0A0D12] overflow-hidden p-3 border border-neutral-200 dark:border-white/5">
                  <Image
                    src="/assets/products/charelston-collection.png"
                    alt="The Charleston Collection"
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 dark:text-emerald-400 block">
                  Collection 02
                </span>
                <h3 className="text-xl font-serif font-normal text-[#141414] dark:text-white">
                  The Charleston Collection
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                  Engineered solid wood core fortified with moisture-impervious polymer armor. Built for coastal humidity, bathrooms, and kitchens.
                </p>
                <Link
                  href="/the-charleston"
                  className="text-xs uppercase tracking-widest font-semibold text-[#141414] dark:text-white hover:underline flex items-center gap-1.5 pt-2"
                >
                  <span>Explore Charleston</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CURATED FINISH SWATCHES */}
      <section className="py-20 bg-[#FDFBF7] dark:bg-[#0A0D12] border-b border-[#E5DFD5] dark:border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#8C6D3F] dark:text-[#D8B572] block">
            Custom Finishes & Lacquers
          </span>
          <h2 className="text-3xl font-serif text-[#141414] dark:text-white">
            Fine Paint & Furniture Stain Palette
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {swatches.map((s) => (
              <button
                key={s.name}
                onClick={() => setActiveSwatch(s)}
                className={`flex items-center gap-3 px-5 py-2.5 rounded-full border text-xs transition-all ${
                  activeSwatch.name === s.name
                    ? "border-neutral-900 dark:border-white bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-sm"
                    : "border-neutral-300 dark:border-white/10 bg-white dark:bg-[#141922] text-neutral-700 dark:text-neutral-300"
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                  style={{ backgroundColor: s.color }}
                />
                <span className="font-serif">{s.name}</span>
                <span className="text-[10px] opacity-70">({s.label})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL GALLERY */}
      <section className="py-24 bg-white dark:bg-[#0E1219]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#8C6D3F] dark:text-[#D8B572] block mb-1">
                Completed Works
              </span>
              <h2 className="text-3xl font-serif text-[#141414] dark:text-white">
                Architectural Portfolio
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs uppercase tracking-widest font-semibold text-[#141414] dark:text-white hover:underline flex items-center gap-1.5"
            >
              <span>View Full Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <GalleryModal items={editorialGallery} />
        </div>
      </section>
    </div>
  );
}
