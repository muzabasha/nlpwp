"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  MonitorPlay,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface ProjectorSlide {
  id: string;
  sectionLabel: string;
  title: string;
  content: React.ReactNode;
}

interface ProjectorModalProps {
  open: boolean;
  onClose: () => void;
  deckTitle: string;
  deckSubtitle?: string;
  slides: ProjectorSlide[];
}

type FontScale = "normal" | "large" | "xlarge";

const SCALE_CLASSES: Record<FontScale, string> = {
  normal: "projector-scale-normal text-base sm:text-lg",
  large: "projector-scale-large text-lg sm:text-xl",
  xlarge: "projector-scale-xlarge text-xl sm:text-2xl",
};

const SCALE_LABELS: Record<FontScale, string> = {
  normal: "100%",
  large: "125% (60-Seat Hall)",
  xlarge: "150% (Large Hall)",
};

export function ProjectorModal({
  open,
  onClose,
  deckTitle,
  deckSubtitle,
  slides,
}: ProjectorModalProps) {
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState<FontScale>("large");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const safeIndex = Math.min(Math.max(index, 0), Math.max(slides.length - 1, 0));
  const current = slides[safeIndex];

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(i + 1, slides.length - 1));
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const handleClose = useCallback(() => {
    if (typeof document !== "undefined" && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  }, [onClose]);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    setIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      }
    };

    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, goNext, goPrev, handleClose]);

  if (!open || !current) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-100 text-slate-900 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Projector presentation: ${deckTitle}`}
    >
      {/* Top Projector Control Bar */}
      <header className="bg-navy-950 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-navy-800 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-500 text-navy-950 text-xs font-bold shrink-0">
            <MonitorPlay className="w-3.5 h-3.5" />
            Projector Mode
          </span>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-bold truncate">{deckTitle}</div>
            {deckSubtitle && (
              <div className="text-[11px] text-sky-200 truncate">{deckSubtitle}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Font Scale Controls for 60-student hall visibility */}
          <div className="hidden sm:flex items-center gap-1 bg-navy-900 border border-navy-700 rounded-lg px-2 py-1">
            <button
              type="button"
              onClick={() =>
                setScale((s) => (s === "xlarge" ? "large" : "normal"))
              }
              disabled={scale === "normal"}
              className="p-1 rounded hover:bg-navy-800 disabled:opacity-40"
              title="Decrease projector text size"
              aria-label="Decrease projector text size"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-teal-200 px-1.5">
              {SCALE_LABELS[scale]}
            </span>
            <button
              type="button"
              onClick={() =>
                setScale((s) => (s === "normal" ? "large" : "xlarge"))
              }
              disabled={scale === "xlarge"}
              className="p-1 rounded hover:bg-navy-800 disabled:opacity-40"
              title="Increase projector text size"
              aria-label="Increase projector text size"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 border border-navy-700 text-xs font-semibold text-sky-100 transition-colors"
            title={isFullscreen ? "Exit browser fullscreen" : "Enter browser fullscreen"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">
              {isFullscreen ? "Windowed" : "Fullscreen"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Exit (Esc)
          </button>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-10 lg:px-16 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 min-h-full flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-200">
            <span className="px-3 py-1 rounded-full bg-navy-950 text-teal-300 font-mono text-xs sm:text-sm font-bold">
              {current.sectionLabel}
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold text-slate-600">
              Slide {safeIndex + 1} of {slides.length}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-950 tracking-tight mb-6">
            {current.title}
          </h2>

          <div className={`flex-1 leading-relaxed text-slate-800 ${SCALE_CLASSES[scale]}`}>
            {current.content}
          </div>
        </div>
      </main>

      {/* Bottom Slide Controls */}
      <footer className="bg-white border-t border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={goPrev}
          disabled={safeIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold text-sm transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              title={`${i + 1}. ${s.title}`}
              className={`px-2.5 py-1 rounded-md font-mono text-xs font-bold transition-colors ${
                i === safeIndex
                  ? "bg-teal-600 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={safeIndex === slides.length - 1}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold text-sm transition-colors"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
}
