"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  Check,
  FileDown,
  Sparkles,
  Phone,
  Building2,
  TreePine,
  Wrench,
  Hammer,
} from "lucide-react";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

const heritageGallery: GalleryItem[] = [
  {
    id: "h1",
    title: "Antebellum Estate French Doors",
    category: "French Doors",
    image: "/assets/gallery/bedroom.jpg",
    description: "Custom French door handle cutout with decorative Z-frame.",
  },
  {
    id: "h2",
    title: "Historic Savannah Living Room",
    category: "Living Spaces",
    image: "/assets/gallery/livingroom.jpg",
    description: "Multi-tier bifold plantation shutters in custom furniture-grade alabaster.",
  },
  {
    id: "h3",
    title: "The Savannah Solid Hardwood",
    category: "The Savannah",
    image: "/assets/products/savanah-collection-1.png",
    description: "100% solid American basswood with hand-rubbed furniture lacquer finish.",
  },
  {
    id: "h4",
    title: "Sunburst True-Radius Arch",
    category: "Specialty Shapes",
    image: "/assets/gallery/specialty-shapes-1.png",
    description: "Hand-bent radius frame with individually operated sunburst louvers.",
  },
];

export default function Theme4Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDF8EE] dark:bg-[#07130E] text-[#2C241D] dark:text-[#E2EBE5] transition-colors duration-200">
      {/* SOUTHERN HERITAGE HERO */}
      <section className="relative pt-12 pb-20 md:py-24 overflow-hidden border-b border-[#E3D6C1] dark:border-[#1E3A2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1B4332]/10 dark:bg-[#1B4332]/30 border border-[#1B4332]/20 dark:border-[#D4AF37]/30 text-[#1B4332] dark:text-[#D4AF37] text-xs font-bold tracking-wide">
                <Hammer className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>HANDCRAFTED IN BUFORD, GEORGIA SINCE 2001</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#1B4332] dark:text-white leading-[1.14]">
                Authentic Southern Woodcraft.{" "}
                <span className="italic block text-[#583115] dark:text-[#D4AF37]">
                  Hand-Built for the Trade.
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-[#554332] dark:text-[#C5D3CA] font-normal leading-relaxed max-w-2xl">
                Founded over two decades ago as Classic Custom Shutters in Gwinnett County, Georgia, we carry forward the grand tradition of American plantation woodwork. Built from select solid hardwoods with furniture-grade mortise joinery and 14-coat hand-finishing.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/become-a-dealer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-md"
                >
                  <span>Join Our Wholesale Family</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </Link>
                <Link
                  href="/about-us"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#11241B] hover:bg-[#F2ECE1] text-[#1B4332] dark:text-white border border-[#D5C7B0] dark:border-[#2D6A4F] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Our 20-Year Heritage Story</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-[#E3D6C1] dark:border-[#1E3A2B] grid grid-cols-3 gap-6 text-xs">
                <div>
                  <p className="text-3xl font-serif font-bold text-[#1B4332] dark:text-[#D4AF37]">2001</p>
                  <p className="text-[#6D5A47] dark:text-[#9FB3A6] mt-0.5">Georgia Millwork</p>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-[#583115] dark:text-[#D4AF37]">14-Coat</p>
                  <p className="text-[#6D5A47] dark:text-[#9FB3A6] mt-0.5">Furniture Finish</p>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-[#1B4332] dark:text-[#D4AF37]">100%</p>
                  <p className="text-[#6D5A47] dark:text-[#9FB3A6] mt-0.5">Trade Protected</p>
                </div>
              </div>
            </div>

            {/* Heritage Photo Right */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[440px] sm:h-[500px] w-full rounded-2xl overflow-hidden border border-[#D5C7B0] dark:border-[#2D6A4F] shadow-xl bg-[#EFE8DC] dark:bg-[#11241B]">
                <Image
                  src="/assets/gallery/about-us-img.png"
                  alt="Classic Window Coverings Georgia Woodshop"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 dark:bg-[#07130E]/95 backdrop-blur-md border border-[#D5C7B0] dark:border-[#2D6A4F] text-xs">
                  <p className="font-bold text-[#1B4332] dark:text-[#D4AF37] flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" />
                    Buford, Georgia Millwork Plant
                  </p>
                  <p className="text-[#6D5A47] dark:text-[#9FB3A6] mt-1">
                    4837 Newton Terrace • Direct-to-the-trade shutter craftsmanship since 2001.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 20-YEAR TIMELINE & EVOLUTION */}
      <section className="py-24 bg-white dark:bg-[#0B1D15] border-b border-[#E3D6C1] dark:border-[#1E3A2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#583115] dark:text-[#D4AF37] block mb-1">
              Historical Milestones
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B4332] dark:text-white tracking-tight">
              Two Decades of American Woodworking Heritage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#FDF8EE] dark:bg-[#11241B] border border-[#E3D6C1] dark:border-[#2D6A4F] space-y-4">
              <span className="text-sm font-serif font-bold text-[#583115] dark:text-[#D4AF37]">2001 — Inception</span>
              <h3 className="text-lg font-bold text-[#1B4332] dark:text-white">
                Classic Custom Shutters
              </h3>
              <p className="text-xs text-[#554332] dark:text-[#C5D3CA] leading-relaxed">
                Founded with a small group of passionate Georgia woodworkers, hand-building solid basswood plantation shutters for local Atlanta design firms.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#FDF8EE] dark:bg-[#11241B] border border-[#E3D6C1] dark:border-[#2D6A4F] space-y-4">
              <span className="text-sm font-serif font-bold text-[#583115] dark:text-[#D4AF37]">2012 — Automation & Growth</span>
              <h3 className="text-lg font-bold text-[#1B4332] dark:text-white">
                Classic Window Coverings
              </h3>
              <p className="text-xs text-[#554332] dark:text-[#C5D3CA] leading-relaxed">
                Expanded facility to Buford, GA, introducing computerized robotic louver mortising while preserving hand-sanding and furniture joinery checks.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#FDF8EE] dark:bg-[#11241B] border border-[#E3D6C1] dark:border-[#2D6A4F] space-y-4">
              <span className="text-sm font-serif font-bold text-[#583115] dark:text-[#D4AF37]">Today — Regional Leader</span>
              <h3 className="text-lg font-bold text-[#1B4332] dark:text-white">
                Southeast Trade Authority
              </h3>
              <p className="text-xs text-[#554332] dark:text-[#C5D3CA] leading-relaxed">
                Serving authorized dealers across Georgia, Florida, the Carolinas, Alabama, and Tennessee with 24/7 WindowWare Plus portal quoting and protected margins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WOODWORK GALLERY */}
      <section className="py-24 bg-[#FDF8EE] dark:bg-[#07130E] border-b border-[#E3D6C1] dark:border-[#1E3A2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#583115] dark:text-[#D4AF37] block mb-1">
                Completed Estates
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B4332] dark:text-white tracking-tight">
                Authentic Southern Installations
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#D4AF37] hover:underline flex items-center gap-1.5"
            >
              <span>Explore All Spaces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GalleryModal items={heritageGallery} />
        </div>
      </section>

      {/* SOUTHERN HOSPITALITY CTA */}
      <section className="py-20 bg-[#1B4332] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-block text-xs font-serif font-bold uppercase tracking-wider text-[#D4AF37] bg-white/10 border border-white/20 px-3.5 py-1 rounded-full">
            Southern Hospitality & Trade Protection
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white">
            We Invite You to Visit Our Buford Mill.
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
            Tour our factory floor, inspect our solid timber billets, meet our master joiners, and discover how our direct wholesale partnership elevates your business.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/become-a-dealer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#c29e2e] text-[#1B4332] font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
            >
              <span>Apply for Wholesale Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:18008081294"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Call Toll-Free: 1-800-808-1294</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
