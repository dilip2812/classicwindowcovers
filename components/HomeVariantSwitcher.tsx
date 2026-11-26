"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  ChevronDown,
  Check,
  Palette,
} from "lucide-react";
import {
  useThemeAndVariant,
  HOME_VARIANTS,
  HomeVariant,
} from "@/context/ThemeVariantContext";

export default function HomeVariantSwitcher({
  variantOnly = false,
  compact = false,
}: {
  variantOnly?: boolean;
  compact?: boolean;
}) {
  const { theme, toggleTheme, homeVariant, setHomeVariant, mounted } = useThemeAndVariant();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <div className="w-20 h-7 rounded-lg bg-white/10 animate-pulse" />
      </div>
    );
  }

  const currentVariant =
    HOME_VARIANTS.find((v) => v.id === homeVariant) || HOME_VARIANTS[0];

  const handleSelectVariant = (id: HomeVariant) => {
    setHomeVariant(id);
    setDropdownOpen(false);
    if (pathname !== "/") {
      router.push(`/?style=${id}`);
    }
  };

  return (
    <div className="flex items-center gap-2" ref={dropdownRef}>
      {/* Clean Theme Selector Dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/15 transition-all text-xs font-semibold shadow-xs"
          title="Select Theme (Theme 1, Theme 2, Theme 3, Theme 4)"
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: currentVariant.accentColor }}
          />
          <span className="font-bold">{currentVariant.name}</span>
          <span className="text-[10px] text-slate-400 dark:text-slate-300 font-normal hidden sm:inline">
            ({currentVariant.badge})
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 dark:text-slate-300 transition-transform duration-200 ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-64 max-w-[calc(100vw-1.5rem)] rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-white/15 shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
            <div className="px-2.5 py-1.5 border-b border-slate-100 dark:border-white/10 mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 flex items-center justify-between">
              <span>Select Theme</span>
              <span>4 Themes</span>
            </div>

            <div className="space-y-1">
              {HOME_VARIANTS.map((v) => {
                const isSelected = v.id === homeVariant;
                return (
                  <button
                    key={v.id}
                    onClick={() => handleSelectVariant(v.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between text-xs ${
                      isSelected
                        ? "bg-slate-100 dark:bg-white/15 text-slate-900 dark:text-white font-bold"
                        : "hover:bg-slate-50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300 font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: v.accentColor }}
                      />
                      <span>{v.name}</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-400 font-normal">
                        • {v.badge}
                      </span>
                    </div>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Light / Dark Mode Toggle Button */}
      {!variantOnly && (
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-white/10 hover:bg-slate-50 dark:hover:bg-white/15 text-slate-700 dark:text-white transition-all duration-200 shadow-xs"
        >
          {theme === "light" ? (
            <Moon className="w-4 h-4 text-slate-700 hover:rotate-12 transition-transform" />
          ) : (
            <Sun className="w-4 h-4 text-amber-300 hover:rotate-45 transition-transform" />
          )}
        </button>
      )}
    </div>
  );
}
