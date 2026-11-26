import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingThemeBar from "@/components/FloatingThemeBar";
import { ThemeVariantProvider } from "@/context/ThemeVariantContext";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Classic Window Coverings",
    default: "Classic Window Coverings | Architectural Plantation Shutter Manufacturer",
  },
  description:
    "Direct-to-the-trade custom plantation shutter manufacturer headquartered in Buford, Georgia. Premium hardwood and composite shutters crafted with automated CNC precision and dedicated wholesale support.",
  keywords: [
    "custom plantation shutters",
    "wholesale shutter manufacturer",
    "architectural window coverings",
    "hardwood shutters to the trade",
    "The Savannah Collection",
    "The Charleston Collection",
    "Hunter Douglas alternative shutters",
    "Buford Georgia shutter manufacturing",
  ],
  icons: {
    icon: "/assets/branding/cropped-classic-window-favicon-32x32.png",
    apple: "/assets/branding/cropped-classic-window-favicon-180x180.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white dark:bg-[#070F1A] text-[#0B1D33] dark:text-[#F1F5F9] selection:bg-[#1B365D] selection:text-white transition-colors duration-200">
        <ThemeVariantProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingThemeBar />
        </ThemeVariantProvider>
      </body>
    </html>
  );
}
