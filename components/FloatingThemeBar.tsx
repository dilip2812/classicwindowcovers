"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  Sparkles,
  Layers,
  ChevronUp,
  ChevronDown,
  Palette,
  X,
} from "lucide-react";
import {
  useThemeAndVariant,
  HOME_VARIANTS,
  HomeVariant,
} from "@/context/ThemeVariantContext";

export default function FloatingThemeBar() {
  const { theme, toggleTheme, homeVariant, setHomeVariant, mounted } = useThemeAndVariant();
  const [minimized, setMinimized] = useState(false);
  const pathname = usePathname();

  if (!mounted) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden sm:flex flex-col items-end gap-2 print:hidden">
      {minimized ? (
        <button
          onClick={() => setMinimized(false)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0B1D33] text-white shadow-xl border border-white/20 text-xs font-semibold hover:scale-105 transition-all duration-200"
          title="Open Theme Switcher"
        >
          <Palette className="w-3.5 h-3.5 text-[#D8B572]" />
          <span>Themes (4)</span>
          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
        </button>
      ) : (
        <div className="bg-[#0B1D33]/95 text-white backdrop-blur-md p-3 rounded-2xl shadow-2xl border border-white/15 max-w-xs animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center justify-between gap-3 mb-2 pb-2 border-b border-white/10 text-xs">
            <span className="font-semibold text-white/90 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#D8B572]" />
              Switch Theme
            </span>
            <div className="flex items-center gap-1.5">
              {/* Light / Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium transition-colors"
                title="Toggle Light / Dark Mode"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-3 h-3 text-[#D8B572]" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3 h-3 text-amber-300" />
                    <span>Light</span>
                  </>
                )}
              </button>
              {/* Minimize */}
              <button
                onClick={() => setMinimized(true)}
                className="p-1 rounded-full hover:bg-white/10 text-white/60 hover:text-white"
                title="Minimize Switcher"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 4 Theme Pills */}
          <div className="grid grid-cols-2 gap-2">
            {HOME_VARIANTS.map((v) => {
              const isSelected = v.id === homeVariant;
              return (
                <button
                  key={v.id}
                  onClick={() => {
                    setHomeVariant(v.id);
                    if (pathname !== "/") {
                      window.location.href = `/?style=${v.id}`;
                    }
                  }}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs transition-all ${
                    isSelected
                      ? "bg-[#1B365D] text-white ring-1 ring-[#D8B572] font-semibold"
                      : "bg-white/5 hover:bg-white/10 text-slate-300 font-normal"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: v.accentColor }}
                  />
                  <div className="truncate">
                    <p className="font-bold text-[11px] leading-tight truncate">{v.name}</p>
                    <p className="text-[10px] text-[#D8B572] opacity-80 truncate">{v.badge}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
