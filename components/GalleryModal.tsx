"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

interface GalleryModalProps {
  items: GalleryItem[];
}

export default function GalleryModal({ items }: GalleryModalProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const activeItem = selectedIdx !== null ? items[selectedIdx] : null;

  const handleNext = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % items.length);
    }
  };

  const handlePrev = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + items.length) % items.length);
    }
  };

  return (
    <>
      {/* Grid of gallery thumbnails */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setSelectedIdx(idx)}
            className="group relative h-72 sm:h-80 rounded-xl overflow-hidden cursor-pointer bg-slate-100 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

            {/* Badge & Zoom Icon */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-950/80 text-white backdrop-blur-sm border border-white/10 font-mono">
                {item.category}
              </span>
              <span className="p-2 rounded-full bg-white/20 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </div>

            {/* Title & Info */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-base font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-300 line-clamp-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 animate-in fade-in duration-200"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedIdx(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Close Preview"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10 hidden sm:block"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10 hidden sm:block"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Card */}
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <div className="relative h-[55vh] sm:h-[65vh] w-full bg-slate-950">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                className="object-contain p-2"
                priority
              />
            </div>
            <div className="p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold block mb-1">
                  {activeItem.category}
                </span>
                <h4 className="text-xl font-bold text-white mb-1">
                  {activeItem.title}
                </h4>
                <p className="text-xs text-slate-400 max-w-xl">{activeItem.description}</p>
              </div>

              <div className="text-xs text-slate-500 font-mono shrink-0">
                Image {selectedIdx! + 1} of {items.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
