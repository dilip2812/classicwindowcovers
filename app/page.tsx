"use client";

import React from "react";
import { useThemeAndVariant } from "@/context/ThemeVariantContext";
import Theme1Home from "@/components/home-variants/Theme1Home";
import Theme2Home from "@/components/home-variants/Theme2Home";
import Theme3Home from "@/components/home-variants/Theme3Home";
import Theme4Home from "@/components/home-variants/Theme4Home";

export default function HomePage() {
  const { homeVariant } = useThemeAndVariant();

  switch (homeVariant) {
    case "theme2":
      return <Theme2Home />;
    case "theme3":
      return <Theme3Home />;
    case "theme4":
      return <Theme4Home />;
    case "theme1":
    default:
      return <Theme1Home />;
  }
}
