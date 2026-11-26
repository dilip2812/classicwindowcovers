"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Clock,
  LogIn,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ExternalLink,
  MapPin,
  Sparkles,
  Sun,
  Moon,
  Palette,
  Check,
} from "lucide-react";
import HomeVariantSwitcher from "@/components/HomeVariantSwitcher";
import { useThemeAndVariant, HOME_VARIANTS } from "@/context/ThemeVariantContext";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shuttersDropdownOpen, setShuttersDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme, homeVariant, setHomeVariant } = useThemeAndVariant();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setShuttersDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Overview", href: "/" },
    {
      name: "Shutters",
      href: "/shutter-options",
      dropdown: [
        {
          name: "The Savannah Collection",
          desc: "100% Solid Select Hardwood with unlimited custom paint & stain matching",
          href: "/the-savannah",
          badge: "Solid Wood",
          image: "/assets/products/savanah-collection-1.png",
        },
        {
          name: "The Charleston Collection",
          desc: "Engineered solid wood core with moisture-proof composite armor",
          href: "/the-charleston",
          badge: "Moisture-Proof",
          image: "/assets/products/charelston-collection.png",
        },
        {
          name: "Shutter Options & Anatomy",
          desc: "Louvers (2.5\"–4.5\"), Superview hidden tilt, L & Z framing profiles",
          href: "/shutter-options",
          badge: "CAD Specs",
          image: "/assets/gallery/Z8-frame.png",
        },
      ],
    },
    { name: "Gallery", href: "/gallery" },
    { name: "About Us", href: "/about-us" },
    { name: "Dealer Resources", href: "/dealer-resources" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-200">
      {/* Top Slimline Announcement Bar (Desktop) */}
      <div className="bg-[#0B1D33] text-slate-300 text-[11px] border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Direct-to-the-Trade Manufacturer
            </span>
            <span className="text-white/20">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#D8B572]" />
              Buford, GA Plant
            </span>
            <span className="text-white/20">•</span>
            <span>Mon–Fri 8:00 AM – 4:30 PM EST</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:18008081294"
              className="flex items-center gap-1 text-white hover:text-[#D8B572] transition-colors font-semibold"
            >
              <Phone className="w-3 h-3 text-[#D8B572]" />
              <span>1-800-808-1294</span>
            </a>
            <span className="text-white/20">|</span>
            <a
              href="https://classicwindowcoverings.windowwareplus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#D8B572] hover:text-white font-bold transition-colors"
            >
              <LogIn className="w-3 h-3" />
              <span>WindowWare Login</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-70" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`w-full transition-all duration-200 border-b ${
          scrolled
            ? "bg-white/95 dark:bg-[#0B1320]/95 backdrop-blur-md shadow-sm border-slate-200 dark:border-white/10 py-2 sm:py-2.5"
            : "bg-white dark:bg-[#0B1320] border-slate-200/80 dark:border-white/10 py-2.5 sm:py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo with responsive sizing to prevent mobile clipping */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="relative h-8 w-36 sm:h-10 sm:w-44 md:h-11 md:w-48">
              <Image
                src="/assets/branding/Classic-window-Logo-with-glow-v4.png"
                alt="Classic Window Coverings"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              if (link.dropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setShuttersDropdownOpen(true)}
                    onMouseLeave={() => setShuttersDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider transition-colors py-2 ${
                        pathname.startsWith("/the-") || pathname === "/shutter-options"
                          ? "text-[#1B365D] dark:text-[#D8B572] font-extrabold"
                          : "text-slate-700 dark:text-slate-200 hover:text-[#1B365D] dark:hover:text-[#D8B572]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                          shuttersDropdownOpen ? "rotate-180 text-[#1B365D] dark:text-[#D8B572]" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    <div
                      className={`absolute left-0 top-full pt-2 w-[420px] transition-all duration-200 ${
                        shuttersDropdownOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="bg-white dark:bg-[#151F30] rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 p-3 space-y-1">
                        <div className="px-3 py-2 border-b border-slate-100 dark:border-white/10 mb-1 flex justify-between items-center">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Custom Shutter Lines
                          </p>
                          <span className="text-[10px] font-bold text-[#1B365D] dark:text-[#D8B572] bg-blue-50 dark:bg-white/10 px-2 py-0.5 rounded">
                            To the Trade
                          </span>
                        </div>
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group/item"
                          >
                            <div className="relative w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 overflow-hidden shrink-0 mt-0.5">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-contain p-1 group-hover/item:scale-105 transition-transform"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-0.5">
                                <span className="text-xs font-bold text-slate-900 dark:text-white group-hover/item:text-[#1B365D] dark:group-hover/item:text-[#D8B572] transition-colors">
                                  {item.name}
                                </span>
                                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                                  {item.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-1">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-wider transition-colors py-2 ${
                    isActive
                      ? "text-[#1B365D] dark:text-[#D8B572] font-extrabold"
                      : "text-slate-700 dark:text-slate-200 hover:text-[#1B365D] dark:hover:text-[#D8B572]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls (Desktop): Theme Switcher + CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <HomeVariantSwitcher />

            <Link
              href="/become-a-dealer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#0B1D33] dark:bg-[#C49E55] dark:text-[#0B1D33] hover:bg-[#1B365D] dark:hover:bg-[#b08b42] transition-all shadow-xs"
            >
              <span>Become a Dealer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Right Bar: Compact Theme Switcher + Hamburger */}
          <div className="lg:hidden flex items-center gap-1.5 shrink-0">
            <HomeVariantSwitcher compact={true} />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Clean Fullscreen Overlay) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[52px] sm:top-[60px] bg-white dark:bg-[#0B1320] text-slate-900 dark:text-white z-50 overflow-y-auto border-t border-slate-200 dark:border-white/10 p-4 sm:p-6 space-y-5 animate-in fade-in duration-150">
          {/* Mobile Quick Theme Switcher Box */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-[10px] flex items-center gap-1">
                <Palette className="w-3 h-3 text-[#1B365D] dark:text-[#D8B572]" />
                Select Theme
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/15 text-[11px] font-semibold text-slate-700 dark:text-white"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-3 h-3" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3 h-3 text-amber-300" />
                    <span>Light</span>
                  </>
                )}
              </button>
            </div>

            {/* 4 Theme Buttons in Mobile Drawer */}
            <div className="grid grid-cols-2 gap-2">
              {HOME_VARIANTS.map((v) => {
                const isSelected = v.id === homeVariant;
                return (
                  <button
                    key={v.id}
                    onClick={() => {
                      setHomeVariant(v.id);
                      setMobileMenuOpen(false);
                      if (pathname !== "/") {
                        window.location.href = `/?style=${v.id}`;
                      }
                    }}
                    className={`flex items-center justify-between p-2 rounded-xl text-left text-xs font-semibold transition-all border ${
                      isSelected
                        ? "bg-white dark:bg-white/15 border-slate-300 dark:border-white/30 text-slate-900 dark:text-white shadow-xs"
                        : "border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-white/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: v.accentColor }}
                      />
                      <span>{v.name}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plant & Contact Info Bar */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-bold">
            <span className="text-slate-600 dark:text-slate-400">Buford, GA Plant</span>
            <a href="tel:18008081294" className="text-[#1B365D] dark:text-[#D8B572] flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>1-800-808-1294</span>
            </a>
          </div>

          {/* Navigation Links */}
          <div className="space-y-1">
            {navLinks.map((link) => {
              if (link.dropdown) {
                return (
                  <div key={link.name} className="py-2 border-b border-slate-100 dark:border-white/10 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {link.name}
                    </p>
                    <div className="pl-2 space-y-2">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-[#1B365D]"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 border-b border-slate-100 dark:border-white/10 text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-[#1B365D]"
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href="/become-a-dealer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-[#0B1D33] text-white font-bold text-xs uppercase tracking-wider"
            >
              Become an Authorized Dealer
            </Link>
            <a
              href="https://classicwindowcoverings.windowwareplus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 rounded-xl border border-slate-300 dark:border-white/20 font-bold text-xs text-slate-700 dark:text-slate-200"
            >
              Launch WindowWare Plus
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
