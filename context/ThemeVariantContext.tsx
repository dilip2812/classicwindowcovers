"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type HomeVariant = "theme1" | "theme2" | "theme3" | "theme4";

export interface VariantMeta {
  id: HomeVariant;
  name: string;
  badge: string;
  tagline: string;
  accentColor: string;
}

export const HOME_VARIANTS: VariantMeta[] = [
  {
    id: "theme1",
    name: "Theme 1",
    badge: "Modern Tech",
    tagline: "Vibrant indigo, floating modular cards, interactive dealer profit calculator",
    accentColor: "#6366F1",
  },
  {
    id: "theme2",
    name: "Theme 2",
    badge: "Enterprise Blue",
    tagline: "Electric blue, sharp precision borders, structured specification tables",
    accentColor: "#0284C7",
  },
  {
    id: "theme3",
    name: "Theme 3",
    badge: "Editorial Luxury",
    tagline: "High-fashion serif headlines, oversized editorial gallery, curated swatches",
    accentColor: "#B45309",
  },
  {
    id: "theme4",
    name: "Theme 4",
    badge: "Southern Classic",
    tagline: "Deep evergreen & walnut woodcraft, 20-year Georgia millwork archive",
    accentColor: "#15803D",
  },
];

interface ThemeVariantContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  homeVariant: HomeVariant;
  setHomeVariant: (variant: HomeVariant) => void;
  mounted: boolean;
}

const ThemeVariantContext = createContext<ThemeVariantContextType>({
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {},
  homeVariant: "theme1",
  setHomeVariant: () => {},
  mounted: false,
});

export function ThemeVariantProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [homeVariant, setHomeVariantState] = useState<HomeVariant>("theme1");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 1. Initialize Theme from localStorage or system preference
    const savedTheme = localStorage.getItem("cwc_theme") as ThemeMode | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setThemeState(savedTheme);
      applyTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initialTheme = prefersDark ? "dark" : "light";
      setThemeState(initialTheme);
      applyTheme(initialTheme);
    }

    // 2. Initialize Home Variant from URL query param or localStorage
    const params = new URLSearchParams(window.location.search);
    let urlStyle = params.get("style") as string | null;

    // Map shortcut aliases
    if (urlStyle === "1") urlStyle = "theme1";
    if (urlStyle === "2") urlStyle = "theme2";
    if (urlStyle === "3") urlStyle = "theme3";
    if (urlStyle === "4") urlStyle = "theme4";

    const validVariants: HomeVariant[] = ["theme1", "theme2", "theme3", "theme4"];
    
    if (urlStyle && validVariants.includes(urlStyle as HomeVariant)) {
      setHomeVariantState(urlStyle as HomeVariant);
      localStorage.setItem("cwc_home_variant", urlStyle);
    } else {
      let savedVariant = localStorage.getItem("cwc_home_variant");
      if (savedVariant === "1") savedVariant = "theme1";
      if (savedVariant === "2") savedVariant = "theme2";
      if (savedVariant === "3") savedVariant = "theme3";
      if (savedVariant === "4") savedVariant = "theme4";
      
      if (savedVariant && validVariants.includes(savedVariant as HomeVariant)) {
        setHomeVariantState(savedVariant as HomeVariant);
      }
    }

    setMounted(true);
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    localStorage.setItem("cwc_theme", mode);
    applyTheme(mode);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  const setHomeVariant = (variant: HomeVariant) => {
    setHomeVariantState(variant);
    localStorage.setItem("cwc_home_variant", variant);
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const url = new URL(window.location.href);
      url.searchParams.set("style", variant);
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <ThemeVariantContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        homeVariant,
        setHomeVariant,
        mounted,
      }}
    >
      {children}
    </ThemeVariantContext.Provider>
  );
}

export function useThemeAndVariant() {
  return useContext(ThemeVariantContext);
}
