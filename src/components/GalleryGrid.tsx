"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import { CloudinaryImage } from "@/components/CloudinaryImage";
import {
  galleryImages,
  type GalleryCategory,
  type GalleryImageItem,
} from "@/data/images";

type FilterValue = "all" | GalleryCategory;

const filters: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All Photos" },
  { value: "home", label: "Sijo Poor Girls Development Association" },
  { value: "cultural", label: "Cultural Activities" },
];

export function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages: GalleryImageItem[] =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((item) => item.category === activeFilter);

  const activeImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredImages.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredImages.length) % filteredImages.length
        );
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, filteredImages.length]);

  const handleFilterChange = (value: FilterValue) => {
    setActiveFilter(value);
    setLightboxIndex(null);
  };

  return (
    <div>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter gallery images by category"
        className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
      >
        {filters.map((filter) => {
          const isSelected = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleFilterChange(filter.value)}
              className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${isSelected
                  ? "bg-forest text-ivory shadow-sm"
                  : "border border-soft-green-deep bg-white text-forest hover:bg-soft-green"
                }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Image Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredImages.map((item, idx) => (
          <figure
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={(idx % 3) * 80}
            className="group overflow-hidden rounded-2xl border border-soft-green-deep bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View larger image: ${item.title}`}
              className="relative block aspect-[3/2] w-full overflow-hidden bg-soft-green text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-dark"
            >
              <CloudinaryImage
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-forest/90 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-xs">
                {item.categoryLabel}
              </span>
            </button>
            <figcaption className="p-5">
              <h3 className="font-heading text-lg font-semibold text-forest">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ivory shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-soft-green-deep bg-ivory px-5 py-3.5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gold-dark">
                  {activeImage.categoryLabel}
                </p>
                <h3 className="font-heading text-lg font-semibold text-forest sm:text-xl">
                  {activeImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[3/2] w-full bg-charcoal">
              <CloudinaryImage
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                lazy={false}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-soft-green-deep bg-ivory px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-charcoal-muted">
                {activeImage.caption}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredImages.length) %
                      filteredImages.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-green-deep bg-white text-forest transition-colors hover:bg-soft-green"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="min-w-[3.5rem] text-center text-xs font-medium text-charcoal-muted">
                  {lightboxIndex + 1} / {filteredImages.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % filteredImages.length
                    )
                  }
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-green-deep bg-white text-forest transition-colors hover:bg-soft-green"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
