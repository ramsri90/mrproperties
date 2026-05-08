"use client";

import { useState } from "react";
import Image from "next/image";
import { Box, Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("2d");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevImage = () => setLightboxIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () => setLightboxIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden bg-black flex h-[400px] md:h-[500px] group">
        {/* 2D / 3D TOGGLE — small compact buttons */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 bg-white/90 backdrop-blur p-1 rounded-md shadow-md">
          <button
            onClick={() => setViewMode("2d")}
            className={`flex items-center justify-center w-8 h-8 rounded transition-all cursor-pointer ${viewMode === "2d" ? "bg-primary text-white shadow" : "bg-transparent text-gray-600 hover:bg-gray-100"}`}
            title="2D View"
          >
            <ImageIcon size={15} />
          </button>
          <button
            onClick={() => setViewMode("3d")}
            className={`flex items-center justify-center w-8 h-8 rounded transition-all cursor-pointer ${viewMode === "3d" ? "bg-primary text-white shadow" : "bg-transparent text-gray-600 hover:bg-gray-100"}`}
            title="3D View / Tour"
          >
            <Box size={15} />
          </button>
        </div>

        {viewMode === "2d" ? (
          <>
            {/* MAIN IMAGE — clickable */}
            <div className="relative w-full h-full cursor-pointer" onClick={() => openLightbox(activeIndex)}>
              <Image
                src={images[activeIndex]}
                alt={`${title} - Photo ${activeIndex + 1}`}
                fill
                className="object-cover transition-opacity duration-300"
                priority
              />
            </div>

            {/* THUMBNAILS */}
            {images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/50 p-2 rounded-xl backdrop-blur-md">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-14 h-14 relative rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${idx === activeIndex ? "border-primary ring-2 ring-primary/30" : "border-transparent hover:border-white/50"}`}
                  >
                    <Image src={img} alt={`Thumb ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
            <div className="text-center">
              <Box size={64} className="mx-auto mb-4 text-secondary opacity-80" />
              <p className="text-xl font-semibold mb-2">3D Virtual Tour</p>
              <p className="text-gray-400 text-sm">Coming soon — immersive 360° walkthrough</p>
            </div>
          </div>
        )}
      </div>

      {/* ===== FULLSCREEN LIGHTBOX ===== */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center" onClick={closeLightbox}>
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-10 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-5 text-white/70 text-sm font-medium">
            {lightboxIndex + 1} / {images.length}
          </div>

          {/* Prev button */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-11 h-11 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Full image */}
          <div className="relative w-[90vw] h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[lightboxIndex]}
              alt={`${title} - Full view ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Next button */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-11 h-11 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Bottom thumbnails in lightbox */}
          {images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 bg-black/60 p-2 rounded-xl backdrop-blur-md">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                  className={`w-12 h-12 relative rounded-md overflow-hidden border-2 cursor-pointer transition-all ${idx === lightboxIndex ? "border-white ring-1 ring-white/40" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <Image src={img} alt={`Thumb ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
