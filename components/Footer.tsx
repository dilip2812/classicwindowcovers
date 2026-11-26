"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Printer,
  ShieldCheck,
  Award,
  ArrowUpRight,
  LogIn,
  FileDown,
  Cpu,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { useThemeAndVariant, HomeVariant } from "@/context/ThemeVariantContext";

interface FooterAccentConfig {
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  iconBg: string;
  iconColor: string;
  ribbonBorder: string;
  linkHover: string;
}

const themeAccents: Record<HomeVariant, FooterAccentConfig> = {
  theme1: {
    accentColor: "text-[#7367F0]",
    badgeBg: "bg-[#7367F0]/15",
    badgeText: "text-[#A39CF4]",
    badgeBorder: "border-[#7367F0]/30",
    iconBg: "bg-[#7367F0]/15",
    iconColor: "text-[#A39CF4]",
    ribbonBorder: "border-[#7367F0]/25",
    linkHover: "hover:text-[#A39CF4]",
  },
  theme2: {
    accentColor: "text-[#38BDF8]",
    badgeBg: "bg-sky-500/15",
    badgeText: "text-sky-300",
    badgeBorder: "border-sky-500/30",
    iconBg: "bg-sky-500/15",
    iconColor: "text-sky-300",
    ribbonBorder: "border-sky-500/25",
    linkHover: "hover:text-sky-300",
  },
  theme3: {
    accentColor: "text-[#D8B572]",
    badgeBg: "bg-[#D8B572]/15",
    badgeText: "text-[#E5C07B]",
    badgeBorder: "border-[#D8B572]/30",
    iconBg: "bg-[#D8B572]/15",
    iconColor: "text-[#E5C07B]",
    ribbonBorder: "border-[#D8B572]/25",
    linkHover: "hover:text-[#E5C07B]",
  },
  theme4: {
    accentColor: "text-emerald-400",
    badgeBg: "bg-emerald-500/15",
    badgeText: "text-emerald-300",
    badgeBorder: "border-emerald-500/30",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-300",
    ribbonBorder: "border-emerald-500/25",
    linkHover: "hover:text-emerald-300",
  },
};

export default function Footer() {
  const { homeVariant } = useThemeAndVariant();
  const currentVariant = homeVariant && themeAccents[homeVariant] ? homeVariant : "theme1";
  const acc = themeAccents[currentVariant];

  return (
    <footer className="w-full bg-[#0B1D33] text-slate-300 border-t border-white/10 pt-12 pb-24 md:pb-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================
            1. STREAMLINED HORIZONTAL TRUST RIBBON
           ======================================================== */}
        <div className={`mb-12 p-5 sm:p-6 rounded-2xl bg-white/[0.04] border ${acc.ribbonBorder} backdrop-blur-sm transition-all duration-200`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            
            {/* Trust Item 1 */}
            <div className="flex items-start gap-3.5 pt-3 md:pt-0">
              <div className={`w-10 h-10 rounded-xl ${acc.iconBg} ${acc.iconColor} flex items-center justify-center shrink-0 mt-0.5`}>
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm text-white font-bold">20+ Years American Millwork</h4>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${acc.badgeBg} ${acc.badgeText} ${acc.badgeBorder}`}>
                    Buford, GA
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Fabricating custom plantation shutters in Georgia since 2001. Furniture-grade hardwood and engineered composite.
                </p>
              </div>
            </div>

            {/* Trust Item 2 */}
            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
              <div className={`w-10 h-10 rounded-xl ${acc.iconBg} ${acc.iconColor} flex items-center justify-center shrink-0 mt-0.5`}>
                <Cpu className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm text-white font-bold">Computerized Automated CNC</h4>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${acc.badgeBg} ${acc.badgeText} ${acc.badgeBorder}`}>
                    ±0.5mm
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Automated mortise-and-tenon stile alignment, precision louver boring, and multi-coat furniture curing.
                </p>
              </div>
            </div>

            {/* Trust Item 3 */}
            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
              <div className={`w-10 h-10 rounded-xl ${acc.iconBg} ${acc.iconColor} flex items-center justify-center shrink-0 mt-0.5`}>
                <Award className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm text-white font-bold">100% Direct-to-the-Trade</h4>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${acc.badgeBg} ${acc.badgeText} ${acc.badgeBorder}`}>
                    Protected
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We protect your trade margins. Sold exclusively to verified dealers, interior designers, and contractors.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================
            2. MAIN 4-COLUMN FOOTER CONTENT
           ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Credentials (Lg: 4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <div className="relative h-11 w-52">
                <Image
                  src="/assets/branding/Classic-window-Logo-with-glow-v4.png"
                  alt="Classic Window Coverings"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Architectural custom plantation shutter manufacturer headquartered in Buford, Georgia. Partnering with independent window treatment specialists, interior designers, and commercial contractors since 2001.
            </p>

            {/* Clean American Made Pill */}
            <div className="flex items-center gap-3 pt-1">
              <div className="relative h-9 w-14 shrink-0 bg-white/10 rounded-lg p-1 border border-white/10">
                <Image
                  src="/assets/branding/made-in-usa.png"
                  alt="Made in USA"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-xs">
                <span className="block font-bold text-white">
                  100% American Built
                </span>
                <span className="text-[11px] text-slate-400">
                  Fabricated & finished in Buford, GA
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Product Lines (Lg: 3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${acc.accentColor}`}>
              Shutter Collections
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <Link
                  href="/the-savannah"
                  className={`flex items-center justify-between group ${acc.linkHover} transition-colors`}
                >
                  <span className="group-hover:translate-x-1 transition-transform">
                    The Savannah (Hardwood)
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/the-charleston"
                  className={`flex items-center justify-between group ${acc.linkHover} transition-colors`}
                >
                  <span className="group-hover:translate-x-1 transition-transform">
                    The Charleston (Hybrid)
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  href="/shutter-options#louvers"
                  className={`flex items-center gap-1.5 ${acc.linkHover} transition-colors group`}
                >
                  <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  <span>Louver Sizes (2.5&quot;, 3.5&quot;, 4.5&quot;)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/shutter-options#frames"
                  className={`flex items-center gap-1.5 ${acc.linkHover} transition-colors group`}
                >
                  <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  <span>Architectural L & Z Frame CAD</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/shutter-options#tilts"
                  className={`flex items-center gap-1.5 ${acc.linkHover} transition-colors group`}
                >
                  <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  <span>Superview Hidden Tilt Control</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className={`flex items-center gap-1.5 ${acc.linkHover} transition-colors group`}
                >
                  <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  <span>Commercial & Estate Gallery</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Dealer & Trade Operations (Lg: 2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${acc.accentColor}`}>
              Dealer Operations
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li>
                <Link
                  href="/become-a-dealer"
                  className={`inline-flex items-center gap-1.5 font-bold text-white ${acc.linkHover} transition-colors`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span>Become a Dealer</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://classicwindowcoverings.windowwareplus.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 font-medium ${acc.linkHover} transition-colors`}
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>WindowWare Plus</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              </li>
              <li>
                <Link href="/dealer-resources" className={`${acc.linkHover} transition-colors block`}>
                  Dealer Resource Hub
                </Link>
              </li>
              <li>
                <a
                  href="/assets/docs/2024_Savannah_Fillable_Order_Form_nm.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  <span>Savannah Order Form</span>
                </a>
              </li>
              <li>
                <a
                  href="/assets/docs/2024_Charleston_Fillable_Order_Form_nm.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  <span>Charleston Order Form</span>
                </a>
              </li>
              <li>
                <a
                  href="/assets/docs/Shutter-Profiles.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5 shrink-0 opacity-60" />
                  <span>Frame Profiles CAD</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Plant Location & Contacts (Lg: 3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${acc.accentColor}`}>
              Manufacturing Plant
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href="https://maps.google.com/?q=4837+Newton+Terrace,+Buford,+GA+30518"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-start gap-2.5 group text-slate-300 ${acc.linkHover} transition-colors`}
              >
                <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${acc.iconColor}`} />
                <span>
                  4837 Newton Terrace<br />
                  Buford, GA 30518
                </span>
              </a>

              <div className="flex items-center gap-2.5">
                <Phone className={`w-4 h-4 shrink-0 ${acc.iconColor}`} />
                <a
                  href="tel:18008081294"
                  className="font-bold text-white hover:underline transition-colors"
                >
                  1-800-808-1294
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-400">
                <Printer className="w-4 h-4 shrink-0 opacity-70" />
                <span>FAX: 770-886-0475</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className={`w-4 h-4 shrink-0 ${acc.iconColor}`} />
                <a
                  href="mailto:info@ClassicWindowCoverings.com"
                  className={`text-slate-300 ${acc.linkHover} transition-colors truncate`}
                >
                  info@ClassicWindowCoverings.com
                </a>
              </div>

              {/* Plant Status / Hours Pill */}
              <div className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] flex items-center gap-2.5 mt-2">
                <Clock className={`w-4 h-4 shrink-0 ${acc.iconColor}`} />
                <div className="text-[11px] leading-tight">
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Mon – Fri: 8:00 AM – 4:30 PM EST</span>
                  </div>
                  <span className="text-slate-400">Live Buford Plant Operations</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. SUB-FOOTER LEGAL & DIRECTORY BAR
           ======================================================== */}
        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center lg:text-left">
          <div>
            <p>© 2026 Classic Window Coverings, LLC. All rights reserved. Handcrafted in Buford, Georgia.</p>
            <p className="text-[11px] opacity-75 mt-0.5">
              100% Direct-to-the-Trade Wholesale • Exclusively for verified dealers, designers & contractors.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs">
            <Link href="/about-us" className="hover:text-white transition-colors">
              About Us
            </Link>
            <span>•</span>
            <Link href="/dealer-resources" className="hover:text-white transition-colors">
              Dealer Resources
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Buford Plant
            </Link>
            <span>•</span>
            <Link href="/become-a-dealer" className={`font-semibold text-white ${acc.linkHover} transition-colors`}>
              Apply for Wholesale
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
