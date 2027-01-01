"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  Printer,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const DEFAULT_PDF_SRC = "/docs/How_Computers_Read_Movie_Reviews.pdf";
const DEFAULT_PDF_FILENAME = "How_Computers_Read_Movie_Reviews.pdf";
const DEFAULT_TOTAL_PAGES = 12;
const DEFAULT_SLIDE_IMAGES = Array.from(
  { length: DEFAULT_TOTAL_PAGES },
  (_, idx) => `/docs/slides/how-computers-read-movie-reviews/page-${String(idx + 1).padStart(2, "0")}.webp`
);

const NUMERIC_ZOOM_LEVELS = [50, 75, 90, 100, 125, 150, 175, 200] as const;

const VIEW_MODES = [
  { label: "Fit Width", value: "page-width" },
  { label: "Fit Page", value: "page-fit" },
  ...NUMERIC_ZOOM_LEVELS.map((lvl) => ({ label: `${lvl}%`, value: String(lvl) })),
] as const;

export interface PdfQuickJump {
  label: string;
  page: number;
}

export interface PdfOverviewViewerProps {
  src?: string;
  filename?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  totalPages?: number;
  initialPage?: number;
  quickJumps?: PdfQuickJump[];
  slideImages?: string[];
}

export function PdfOverviewViewer({
  src = DEFAULT_PDF_SRC,
  filename = DEFAULT_PDF_FILENAME,
  eyebrow = "Visual Study Guide (12-Page PDF • 9.1 MB)",
  title = "How Computers Read Movie Reviews",
  description,
  totalPages = DEFAULT_TOTAL_PAGES,
  initialPage = 1,
  quickJumps,
  slideImages,
}: PdfOverviewViewerProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [page, setPage] = useState(() => Math.max(1, Math.min(totalPages, initialPage)));
  const [zoomMode, setZoomMode] = useState<string>("page-width");
  const [fullscreen, setFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeSlides =
    slideImages ?? (src === DEFAULT_PDF_SRC ? DEFAULT_SLIDE_IMAGES : undefined);
  const isSlideMode = Boolean(activeSlides && activeSlides.length > 0);
  const currentSlideSrc = isSlideMode
    ? activeSlides![Math.min(page - 1, activeSlides!.length - 1)]
    : undefined;

  useEffect(() => {
    if (!isSlideMode || !activeSlides) return;
    [page - 1, page + 1].forEach((p) => {
      if (p >= 1 && p <= activeSlides.length) {
        const img = new window.Image();
        img.src = activeSlides[p - 1];
      }
    });
  }, [isSlideMode, activeSlides, page]);

  const viewerUrl = `${src}#page=${page}&zoom=${zoomMode}`;

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
  };

  const numericZoom = Number(zoomMode);
  const isNumericZoom = Number.isFinite(numericZoom);
  const canZoomOut = !isNumericZoom || numericZoom > NUMERIC_ZOOM_LEVELS[0];
  const canZoomIn = !isNumericZoom || numericZoom < NUMERIC_ZOOM_LEVELS[NUMERIC_ZOOM_LEVELS.length - 1];

  const handleZoomOut = () => {
    if (!isNumericZoom) {
      setZoomMode("90");
      return;
    }
    const prev = [...NUMERIC_ZOOM_LEVELS].reverse().find((lvl) => lvl < numericZoom);
    if (prev !== undefined) setZoomMode(String(prev));
  };

  const handleZoomIn = () => {
    if (!isNumericZoom) {
      setZoomMode("125");
      return;
    }
    const next = NUMERIC_ZOOM_LEVELS.find((lvl) => lvl > numericZoom);
    if (next !== undefined) setZoomMode(String(next));
  };

  const handlePrint = () => {
    const frameWindow = iframeRef.current?.contentWindow;
    if (frameWindow) {
      try {
        frameWindow.focus();
        frameWindow.print();
        return;
      } catch {
        // Fallback to opening in a new tab if cross-context print is blocked
      }
    }
    window.open(src, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    try {
      const fullUrl = new URL(src, window.location.origin).toString();
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted environments
    }
  };

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
      <div className="flex items-start gap-2.5">
        <div className="w-9 h-9 rounded-lg bg-navy-900 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
            {eyebrow}
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-navy-950">
            {title}
          </h2>
          {description && (
            <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {/* Page Navigation */}
        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="p-1.5 hover:bg-slate-100 disabled:opacity-40 text-navy-900 transition-colors"
            aria-label="Previous page"
            title="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 font-mono text-xs font-bold text-navy-950 border-x border-slate-200">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
            className="p-1.5 hover:bg-slate-100 disabled:opacity-40 text-navy-900 transition-colors"
            aria-label="Next page"
            title="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Zoom Out / Select / Zoom In */}
        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={!canZoomOut}
            className="p-1.5 hover:bg-slate-100 disabled:opacity-40 text-navy-900 transition-colors border-r border-slate-200"
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <select
            value={zoomMode}
            onChange={(e) => setZoomMode(e.target.value)}
            aria-label="PDF zoom mode"
            className="px-2 py-1.5 bg-white text-xs font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {VIEW_MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={!canZoomIn}
            className="p-1.5 hover:bg-slate-100 disabled:opacity-40 text-navy-900 transition-colors border-l border-slate-200"
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Copy Direct Link */}
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-navy-900 transition-colors"
          title="Copy direct PDF link"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline text-emerald-700">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Copy Link</span>
            </>
          )}
        </button>

        {/* Print */}
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-navy-900 transition-colors"
          aria-label="Print PDF"
          title="Print PDF"
        >
          <Printer className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Print</span>
        </button>

        {/* Download */}
        <a
          href={src}
          download={filename}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
          title="Download PDF"
        >
          <Download className="w-3.5 h-3.5 text-teal-300" />
          <span className="hidden sm:inline">Download</span>
        </a>

        {/* Open in New Tab */}
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-navy-900 transition-colors"
          title="Open PDF in new browser tab"
        >
          <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
          <span className="hidden sm:inline">Open Tab</span>
        </a>

        {/* Fullscreen Expand */}
        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-xs font-semibold text-teal-800 transition-colors"
          aria-label={fullscreen ? "Exit fullscreen" : "Expand PDF"}
          title={fullscreen ? "Exit fullscreen" : "Expand PDF"}
        >
          {fullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Close</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Expand</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  const jumpButtons =
    quickJumps && quickJumps.length > 0
      ? quickJumps
      : totalPages <= 12
        ? Array.from({ length: totalPages }, (_, idx) => ({
            label: String(idx + 1),
            page: idx + 1,
          }))
        : [];

  const slideZoomStyle: React.CSSProperties =
    zoomMode === "page-width"
      ? { width: "100%", height: "auto" }
      : zoomMode === "page-fit"
        ? { maxHeight: "100%", maxWidth: "100%", width: "auto", height: "auto" }
        : { width: `${zoomMode}%`, height: "auto", maxWidth: "none" };

  const pdfFrame = (isModal: boolean) => (
    <div className={`bg-slate-100 ${isModal ? "flex-1 flex flex-col min-h-0" : ""}`}>
      {isSlideMode && currentSlideSrc ? (
        <div
          className={`w-full bg-slate-900/95 overflow-auto clean-scroll flex items-center justify-center p-2 sm:p-4 ${
            isModal ? "flex-1 min-h-0" : "h-[540px] sm:h-[640px]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentSlideSrc}
            alt={`${title} — Page ${page} of ${totalPages}`}
            style={slideZoomStyle}
            className="rounded-lg shadow-lg bg-white select-none"
          />
        </div>
      ) : (
        <iframe
          ref={iframeRef}
          key={viewerUrl}
          src={viewerUrl}
          title={`${title} PDF`}
          className={`w-full border-0 block bg-white ${
            isModal ? "flex-1 min-h-[75vh]" : "h-[680px]"
          }`}
        />
      )}
      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {jumpButtons.length > 0 && (
            <>
              <span className="font-semibold text-slate-600 mr-1">Jump to:</span>
              {jumpButtons.map((item) => (
                <button
                  key={`${item.label}-${item.page}`}
                  type="button"
                  onClick={() => goToPage(item.page)}
                  className={`px-2.5 py-1 rounded-md font-mono font-bold transition-colors ${
                    page === item.page
                      ? "bg-navy-900 text-white"
                      : "bg-white border border-slate-200 text-navy-900 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </>
          )}
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          <span>Having trouble viewing inline?</span>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            Open in Tab <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={src}
            download={filename}
            className="font-semibold text-navy-900 hover:underline inline-flex items-center gap-1"
          >
            Download <Download className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section className="subtle-card overflow-hidden">
        {toolbar}
        {pdfFrame(false)}
      </section>

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs p-3 sm:p-6 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} PDF Fullscreen`}
        >
          <div className="subtle-card overflow-hidden flex-1 flex flex-col bg-white">
            {toolbar}
            {pdfFrame(true)}
          </div>
        </div>
      )}
    </>
  );
}
