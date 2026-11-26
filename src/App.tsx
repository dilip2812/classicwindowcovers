import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingThemeBar from "@/components/FloatingThemeBar";
import { ThemeVariantProvider } from "@/context/ThemeVariantContext";

import HomePage from "./pages/HomePage";
import AboutUsPage from "./pages/AboutUsPage";
import TheSavannahPage from "./pages/TheSavannahPage";
import TheCharlestonPage from "./pages/TheCharlestonPage";
import ShutterOptionsPage from "./pages/ShutterOptionsPage";
import GalleryPage from "./pages/GalleryPage";
import DealerResourcesPage from "./pages/DealerResourcesPage";
import BecomeADealerPage from "./pages/BecomeADealerPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // If there is no hash, scroll to top on navigation
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <ThemeVariantProvider>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans bg-white dark:bg-[#070F1A] text-[#0B1D33] dark:text-[#F1F5F9] selection:bg-[#1B365D] selection:text-white transition-colors duration-200">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/the-savannah" element={<TheSavannahPage />} />
            <Route path="/the-charleston" element={<TheCharlestonPage />} />
            <Route path="/shutter-options" element={<ShutterOptionsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/dealer-resources" element={<DealerResourcesPage />} />
            <Route path="/become-a-dealer" element={<BecomeADealerPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingThemeBar />
      </div>
    </ThemeVariantProvider>
  );
}
