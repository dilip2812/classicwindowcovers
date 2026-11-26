import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  resolve: {
    alias: {
      "next/link": path.resolve(import.meta.dirname, "./src/shims/next-link.tsx"),
      "next/image": path.resolve(import.meta.dirname, "./src/shims/next-image.tsx"),
      "next/navigation": path.resolve(import.meta.dirname, "./src/shims/next-navigation.tsx"),
      "next": path.resolve(import.meta.dirname, "./src/shims/next.ts"),
      "@": path.resolve(import.meta.dirname, "./"),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
