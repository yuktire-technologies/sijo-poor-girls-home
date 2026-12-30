"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Loader2,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { auditReportImages } from "@/data/images";

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.5;
const SWIPE_THRESHOLD = 45;

interface AuditReportSectionProps {
  showHeading?: boolean;
}

export function AuditReportSection({
  showHeading = true,
}: AuditReportSectionProps) {
  const totalPages = auditReportImages.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [loadedUrls, setLoadedUrls] = useState<Record<string, boolean>>({});
  const [errorUrls, setErrorUrls] = useState<Record<string, boolean>>({});

  // Full-screen viewer zoom & pan state
  const [scale, setScale] = useState(MIN_SCALE);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const preloadedRef = useRef<Set<string>>(new Set());
  const carouselTouchRef = useRef<{ startX: number; startY: number } | null>(
    null
  );
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    posX: number;
    posY: number;
  } | null>(null);
  const viewerTouchRef = useRef<{
    mode: "none" | "pan" | "pinch" | "swipe";
    startX: number;
    startY: number;
    startPosX: number;
    startPosY: number;
    initialDistance: number;
    initialScale: number;
  }>({
    mode: "none",
    startX: 0,
    startY: 0,
    startPosX: 0,
    startPosY: 0,
    initialDistance: 0,
    initialScale: MIN_SCALE,
  });

  const currentPage = auditReportImages[currentIndex];
  const isFirstPage = currentIndex === 0;
  const isLastPage = currentIndex === totalPages - 1;
  const isCurrentLoaded = Boolean(loadedUrls[currentPage.src]);
  const isCurrentError = Boolean(errorUrls[currentPage.src]);

  const clampPosition = useCallback(
    (x: number, y: number, targetScale: number) => {
      if (targetScale <= MIN_SCALE) return { x: 0, y: 0 };
      const rect = viewportRef.current?.getBoundingClientRect();
      const maxX = rect
        ? (rect.width * (targetScale - 1)) / 2
        : 320 * (targetScale - 1);
      const maxY = rect
        ? (rect.height * (targetScale - 1)) / 2
        : 420 * (targetScale - 1);
      return {
        x: Math.max(-maxX, Math.min(maxX, x)),
        y: Math.max(-maxY, Math.min(maxY, y)),
      };
    },
    []
  );

  const resetZoom = useCallback(() => {
    setScale(MIN_SCALE);
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  const applyScale = useCallback(
    (nextScale: number) => {
      const clamped = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, Number(nextScale.toFixed(2)))
      );
      setScale(clamped);
      setPosition((prev) => clampPosition(prev.x, prev.y, clamped));
    },
    [clampPosition]
  );

  const handleZoomIn = useCallback(() => {
    applyScale(scale + ZOOM_STEP);
  }, [applyScale, scale]);

  const handleZoomOut = useCallback(() => {
    applyScale(scale - ZOOM_STEP);
  }, [applyScale, scale]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    resetZoom();
  }, [resetZoom]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < totalPages - 1 ? prev + 1 : prev));
    resetZoom();
  }, [resetZoom, totalPages]);

  const goToPage = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, index));
      setCurrentIndex(clamped);
      resetZoom();
    },
    [resetZoom, totalPages]
  );

  const openViewer = useCallback(() => {
    resetZoom();
    setIsViewerOpen(true);
  }, [resetZoom]);

  const closeViewer = useCallback(() => {
    setIsViewerOpen(false);
    resetZoom();
  }, [resetZoom]);

  const handleImageLoad = useCallback((src: string) => {
    setLoadedUrls((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
    setErrorUrls((prev) => (prev[src] ? { ...prev, [src]: false } : prev));
  }, []);

  const handleImageError = useCallback((src: string) => {
    setErrorUrls((prev) => ({ ...prev, [src]: true }));
  }, []);

  // Preload only the next page after the current page has loaded
  useEffect(() => {
    if (!isCurrentLoaded) return;
    const nextPage = auditReportImages[currentIndex + 1];
    if (!nextPage || preloadedRef.current.has(nextPage.src)) return;

    preloadedRef.current.add(nextPage.src);
    const img = new window.Image();
    img.onload = () => handleImageLoad(nextPage.src);
    img.src = nextPage.src;
  }, [currentIndex, isCurrentLoaded, handleImageLoad]);

  // Lock background scroll & handle keyboard navigation while full-screen viewer is open
  useEffect(() => {
    if (!isViewerOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        handleZoomIn();
      } else if (event.key === "-") {
        event.preventDefault();
        handleZoomOut();
      } else if (event.key === "0") {
        event.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    isViewerOpen,
    closeViewer,
    goPrev,
    goNext,
    handleZoomIn,
    handleZoomOut,
    resetZoom,
  ]);

  // Non-passive wheel listener for smooth zoom without passive-listener warnings
  useEffect(() => {
    if (!isViewerOpen) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY < 0 ? 0.25 : -0.25;
      setScale((prevScale) => {
        const nextScale = Math.max(
          MIN_SCALE,
          Math.min(MAX_SCALE, Number((prevScale + delta).toFixed(2)))
        );
        setPosition((prevPos) => clampPosition(prevPos.x, prevPos.y, nextScale));
        return nextScale;
      });
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      viewport.removeEventListener("wheel", handleWheel);
    };
  }, [isViewerOpen, clampPosition]);

  // Carousel swipe handlers (mobile & tablet)
  const handleCarouselTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (event.touches.length !== 1) return;
    carouselTouchRef.current = {
      startX: event.touches[0].clientX,
      startY: event.touches[0].clientY,
    };
  };

  const handleCarouselTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!carouselTouchRef.current || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - carouselTouchRef.current.startX;
    const dy = event.changedTouches[0].clientY - carouselTouchRef.current.startY;
    carouselTouchRef.current = null;

    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0 && !isLastPage) {
        goNext();
      } else if (dx > 0 && !isFirstPage) {
        goPrev();
      }
    }
  };

  // Full-screen viewer mouse drag handlers
  const handleViewerMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (scale <= MIN_SCALE) return;
    event.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      clientX: event.clientX,
      clientY: event.clientY,
      posX: position.x,
      posY: position.y,
    };
  };

  const handleViewerMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = event.clientX - dragStartRef.current.clientX;
    const dy = event.clientY - dragStartRef.current.clientY;
    setPosition(
      clampPosition(
        dragStartRef.current.posX + dx,
        dragStartRef.current.posY + dy,
        scale
      )
    );
  };

  const handleViewerMouseUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Full-screen viewer touch handlers (pinch-to-zoom, pan when zoomed, swipe when 1x)
  const handleViewerTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 2) {
      const dx = event.touches[0].clientX - event.touches[1].clientX;
      const dy = event.touches[0].clientY - event.touches[1].clientY;
      viewerTouchRef.current = {
        mode: "pinch",
        startX: 0,
        startY: 0,
        startPosX: position.x,
        startPosY: position.y,
        initialDistance: Math.hypot(dx, dy),
        initialScale: scale,
      };
    } else if (event.touches.length === 1) {
      const touch = event.touches[0];
      viewerTouchRef.current = {
        mode: scale > MIN_SCALE ? "pan" : "swipe",
        startX: touch.clientX,
        startY: touch.clientY,
        startPosX: position.x,
        startPosY: position.y,
        initialDistance: 0,
        initialScale: scale,
      };
    }
  };

  const handleViewerTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const state = viewerTouchRef.current;

    if (state.mode === "pinch" && event.touches.length === 2) {
      const dx = event.touches[0].clientX - event.touches[1].clientX;
      const dy = event.touches[0].clientY - event.touches[1].clientY;
      const distance = Math.hypot(dx, dy);
      if (state.initialDistance > 0) {
        const ratio = distance / state.initialDistance;
        applyScale(state.initialScale * ratio);
      }
    } else if (state.mode === "pan" && event.touches.length === 1) {
      const touch = event.touches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      setPosition(
        clampPosition(state.startPosX + dx, state.startPosY + dy, scale)
      );
    }
  };

  const handleViewerTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const state = viewerTouchRef.current;

    if (state.mode === "swipe" && event.changedTouches.length === 1) {
      const touch = event.changedTouches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0 && !isLastPage) {
          goNext();
        } else if (dx > 0 && !isFirstPage) {
          goPrev();
        }
      }
    }

    viewerTouchRef.current.mode = "none";
  };

  return (
    <section
      id="audit-report"
      aria-label="Audit Report for the Year 2025–2026"
      className="bg-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Financial Transparency"
            title="Audit Report for the Year 2025–2026"
            subtitle="Official audited financial statements of Sijo Poor Girls Development Association. Browse each page below or open the full-screen viewer for closer reading."
          />
        )}

        {/* Responsive Carousel Card */}
        <div
          data-aos="fade-up"
          className={`mx-auto ${showHeading ? "mt-12" : ""} max-w-3xl rounded-3xl border border-soft-green-deep bg-white p-4 shadow-sm sm:p-6 lg:p-8`}
        >
          {/* Top Document Meta & Page Counter */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-soft-green-deep/80 pb-3.5">
            <div className="flex items-center gap-2 text-sm font-medium text-forest">
              <FileText
                className="h-4 w-4 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <span>Audited Financial Statements (2025–2026)</span>
            </div>
            <span
              aria-live="polite"
              className="rounded-full border border-soft-green-deep bg-soft-green px-3.5 py-1 text-xs font-semibold text-forest"
            >
              Page {currentPage.page} of {totalPages}
            </span>
          </div>

          {/* Document Viewport (Swipeable, No Overlapping Controls) */}
          <div
            onTouchStart={handleCarouselTouchStart}
            onTouchEnd={handleCarouselTouchEnd}
            className="relative mx-auto w-full max-w-[540px] aspect-[1453/2000] overflow-hidden rounded-2xl border border-soft-green-deep bg-ivory/70 shadow-inner"
          >
            {/* Loading Indicator */}
            {!isCurrentLoaded && !isCurrentError && (
              <div
                role="status"
                aria-label={`Loading audit report page ${currentPage.page}`}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ivory/90 px-4 text-center"
              >
                <Loader2
                  className="h-8 w-8 animate-spin text-forest"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-forest">
                  Loading Page {currentPage.page} of {totalPages}...
                </p>
              </div>
            )}

            {/* Error State */}
            {isCurrentError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-ivory px-6 text-center">
                <p className="text-sm font-medium text-charcoal">
                  Unable to load Page {currentPage.page}. Please check your
                  connection and try again.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setErrorUrls((prev) => ({
                      ...prev,
                      [currentPage.src]: false,
                    }))
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2 text-sm font-medium text-ivory transition-colors hover:bg-forest-light"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Active Audit Report Page */}
            <Image
              key={currentPage.src}
              src={currentPage.src}
              alt={currentPage.alt}
              fill
              unoptimized
              loading="lazy"
              draggable={false}
              onLoad={() => handleImageLoad(currentPage.src)}
              onError={() => handleImageError(currentPage.src)}
              className={`object-contain p-1.5 sm:p-2 select-none transition-opacity duration-300 ${isCurrentLoaded ? "opacity-100" : "opacity-0"
                }`}
            />
          </div>

          {/* View Full Image Button Below Image */}
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={openViewer}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-ivory shadow-xs transition-all duration-200 hover:bg-forest-light hover:shadow-sm active:scale-[0.98]"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>View Full Image</span>
            </button>
          </div>

          {/* Carousel Navigation Bar (Below Document, Never Overlapping) */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-soft-green-deep/80 pt-5">
            <button
              type="button"
              onClick={goPrev}
              disabled={isFirstPage}
              aria-label="Previous audit report page"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-soft-green-deep bg-ivory px-4 py-2 text-sm font-medium text-forest transition-all duration-200 hover:border-forest hover:bg-soft-green active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-soft-green-deep disabled:hover:bg-ivory sm:px-5"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {/* Page Indicator Dots */}
            <div
              role="tablist"
              aria-label="Audit report pages"
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {auditReportImages.map((item, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={item.page}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to page ${item.page}`}
                    onClick={() => goToPage(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 ${isActive
                        ? "w-7 bg-forest"
                        : "w-2.5 bg-soft-green-deep hover:bg-forest/50"
                      }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={isLastPage}
              aria-label="Next audit report page"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-soft-green-deep bg-ivory px-4 py-2 text-sm font-medium text-forest transition-all duration-200 hover:border-forest hover:bg-soft-green active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-soft-green-deep disabled:hover:bg-ivory sm:px-5"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-charcoal-muted sm:hidden">
            Swipe left or right on the document to turn pages
          </p>
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {isViewerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Audit Report 2025–2026, Page ${currentPage.page} of ${totalPages}`}
          className="fixed inset-0 z-50 flex flex-col bg-charcoal/95 text-ivory backdrop-blur-xs"
        >
          {/* Top Toolbar (Outside Document Content) */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-charcoal/90 px-3 py-2.5 sm:px-6 sm:py-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-light sm:text-sm">
                Page {currentPage.page} of {totalPages}
              </span>
              <span className="hidden text-sm font-medium text-ivory/80 md:inline">
                Audit Report for the Year 2025–2026
              </span>
            </div>

            {/* Zoom & Close Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={scale <= MIN_SCALE}
                aria-label="Zoom out"
                title="Zoom out (-)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-ivory transition-colors hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                aria-live="polite"
                className="min-w-[3.25rem] text-center text-xs font-semibold tabular-nums text-ivory/90 sm:text-sm"
              >
                {Math.round(scale * 100)}%
              </span>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={scale >= MAX_SCALE}
                aria-label="Zoom in"
                title="Zoom in (+)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-ivory transition-colors hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={resetZoom}
                disabled={
                  scale === MIN_SCALE && position.x === 0 && position.y === 0
                }
                aria-label="Reset zoom"
                title="Reset zoom (0)"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-medium text-ivory transition-colors hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>

              <button
                type="button"
                onClick={closeViewer}
                aria-label="Close full-screen viewer"
                title="Close (Esc)"
                className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-ivory transition-colors hover:bg-gold hover:text-forest active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Zoom & Pan Image Stage */}
          <div
            ref={viewportRef}
            onMouseDown={handleViewerMouseDown}
            onMouseMove={handleViewerMouseMove}
            onMouseUp={handleViewerMouseUp}
            onMouseLeave={handleViewerMouseUp}
            onTouchStart={handleViewerTouchStart}
            onTouchMove={handleViewerTouchMove}
            onTouchEnd={handleViewerTouchEnd}
            onDoubleClick={() => {
              if (scale > MIN_SCALE) {
                resetZoom();
              } else {
                applyScale(2);
              }
            }}
            className={`relative flex-1 overflow-hidden touch-none select-none ${scale > MIN_SCALE
                ? isDragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-zoom-in"
              }`}
          >
            {/* Loading Indicator Inside Viewer */}
            {!isCurrentLoaded && !isCurrentError && (
              <div
                role="status"
                aria-label={`Loading audit report page ${currentPage.page}`}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-ivory"
              >
                <Loader2
                  className="h-9 w-9 animate-spin text-gold"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-ivory/85">
                  Loading Page {currentPage.page}...
                </p>
              </div>
            )}

            <div
              style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
                transition: isDragging ? "none" : "transform 150ms ease-out",
              }}
              className="relative flex h-full w-full items-center justify-center p-2 sm:p-4"
            >
              <div className="relative h-full w-full">
                <Image
                  key={`viewer-${currentPage.src}`}
                  src={currentPage.src}
                  alt={currentPage.alt}
                  fill
                  unoptimized
                  draggable={false}
                  onLoad={() => handleImageLoad(currentPage.src)}
                  onError={() => handleImageError(currentPage.src)}
                  className={`object-contain select-none transition-opacity duration-300 ${isCurrentLoaded ? "opacity-100" : "opacity-0"
                    }`}
                />
              </div>
            </div>
          </div>

          {/* Bottom Navigation Bar (Outside Document Content) */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-charcoal/90 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={goPrev}
              disabled={isFirstPage}
              aria-label="Previous page"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-white/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 sm:px-5"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <p className="hidden text-xs text-ivory/70 md:block">
              Use arrow keys to navigate &bull; Pinch or zoom to read details
              &bull; Drag to pan when zoomed in &bull; Esc to close
            </p>
            <p className="text-xs text-ivory/70 md:hidden">
              Pinch to zoom &bull; Drag to pan
            </p>

            <button
              type="button"
              onClick={goNext}
              disabled={isLastPage}
              aria-label="Next page"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-white/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 sm:px-5"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
