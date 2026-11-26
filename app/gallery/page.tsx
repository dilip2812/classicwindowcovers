"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Filter } from "lucide-react";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

const allGalleryItems: GalleryItem[] = [
  {
    id: "g-1",
    title: "The Savannah in Custom Alabaster",
    category: "The Savannah",
    image: "/assets/products/savanah-collection-1.png",
    description: "Full height 3.5” louver hardwood shutters with hidden Superview tilt.",
  },
  {
    id: "g-2",
    title: "The Charleston Moisture Resistance",
    category: "The Charleston",
    image: "/assets/products/charelston-collection.png",
    description: "Bathroom installation with durable moisture and humidity resistance.",
  },
  {
    id: "g-3",
    title: "Historic Living Room Bay Window",
    category: "Living Spaces",
    image: "/assets/gallery/livingroom.jpg",
    description: "Custom decorative Z-frame installation matched to trim molding.",
  },
  {
    id: "g-4",
    title: "Master Suite French Door Shutters",
    category: "French Doors",
    image: "/assets/gallery/bedroom.jpg",
    description: "Custom French door handle cutout with divider rail for split privacy.",
  },
  {
    id: "g-5",
    title: "Specialty Architectural Sunburst Arch",
    category: "Specialty Shapes",
    image: "/assets/gallery/specialty-shapes-1.png",
    description: "Handcrafted true-radius arch plantation shutter with sunburst louvers.",
  },
  {
    id: "g-6",
    title: "Dining Room Bi-Fold Shutter Wall",
    category: "Bi-Fold & Sliding",
    image: "/assets/gallery/bifold.jpg",
    description: "Heavy-duty overhead track system for expansive sliding patio doors.",
  },
  {
    id: "g-7",
    title: "Kitchen Sink Casement Shutters",
    category: "Kitchens",
    image: "/assets/gallery/kitchen.jpg",
    description: "The Charleston hybrid panels with wipe-clean water-repellent finish.",
  },
  {
    id: "g-8",
    title: "Coastal Porch Sunroom Enclosure",
    category: "Living Spaces",
    image: "/assets/gallery/sunroom.jpg",
    description: "Floor-to-ceiling plantation shutters offering total glare control.",
  },
  {
    id: "g-9",
    title: "Formal Dining Double-Hung Paneling",
    category: "Living Spaces",
    image: "/assets/gallery/dining-room.jpg",
    description: "Savannah hardwood shutters framed with classic L-casing reveals.",
  },
  {
    id: "g-10",
    title: "Bi-Pass Sliding Glass Door Track",
    category: "Bi-Fold & Sliding",
    image: "/assets/gallery/bipass.jpg",
    description: "Panels slide smoothly past each other on an overhead aluminum valance track.",
  },
  {
    id: "g-11",
    title: "Split Tilt Divider Rail Architecture",
    category: "The Savannah",
    image: "/assets/gallery/Classic-Tilt-Rod.png",
    description: "Classic center tilt rod with split louver control for street-level privacy.",
  },
  {
    id: "g-12",
    title: "Overhead Door Track Detail",
    category: "French Doors",
    image: "/assets/products/charleston_door_track-2-1.jpg",
    description: "Heavy-duty commercial rollers and floor guides for quiet, effortless transit.",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "The Savannah",
    "The Charleston",
    "Living Spaces",
    "Kitchens",
    "French Doors",
    "Specialty Shapes",
    "Bi-Fold & Sliding",
  ];

  const filteredItems =
    activeCategory === "All"
      ? allGalleryItems
      : allGalleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO */}
      <section className="relative bg-white text-[#0B1D33] py-16 lg:py-24 text-center border-b border-slate-200">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1B365D] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
            Completed Project Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Shutters Project Gallery
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Explore authentic installations of The Savannah and The Charleston across residential and commercial developments.
          </p>
        </div>
      </section>

      {/* FILTER & GRID */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Segmented Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 ${
                  activeCategory === cat
                    ? "bg-[#1B365D] text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <GalleryModal items={filteredItems} />

          {/* Contact Bar */}
          <div className="mt-16 p-8 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Need CAD Support or Custom Specifications?
              </h3>
              <p className="text-xs text-slate-500">
                Our Buford manufacturing team assists dealers with specialty templates, sunburst radiuses, and multi-panel track layouts.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1B365D] text-white hover:bg-[#0B1D33] font-bold text-xs uppercase tracking-wider transition-colors shrink-0 shadow-sm"
            >
              <span>Consult Engineering Desk</span>
              <ArrowRight className="w-4 h-4 text-[#D8B572]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
