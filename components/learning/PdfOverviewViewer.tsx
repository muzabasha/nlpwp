"use client";

import React, { useRef, useState } from "react";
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
} from "lucide-react";

const PDF_SRC = "/docs/How_Python_Learns_Human_Language.pdf";
const PDF_FILENAME = "How_Python_Learns_Human_Language.pdf";
const TOTAL_PAGES = 5;

const VIEW_MODES = [
  { label: "Fit Width", value: "page-width" },
  { label: "Fit Page", value: "page-fit" },
  { label: "100%", value: "100" },
  { label: "125%", value: "125" },
  { label: "150%", value: "150" },
] as const;

export function PdfOverviewViewer() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [page, setPage] = useState(1);
  const [zoomMode, setZoomMode] = useState<string>("page-width");
  const [fullscreen, setFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  const viewerUrl = `${PDF_SRC}#page=${page}&zoom=${zoomMode}`;

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(TOTAL_PAGES, next));
    setPage(clamped);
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
    window.open(PDF_SRC, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    try {
      const fullUrl = new URL(PDF_SRC, window.location.origin).toString();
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
            Visual Study Guide (5-Page PDF • 24.8 MB)
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-navy-950">
            How Python Learns Human Language
          </h2>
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
            {page} / {TOTAL_PAGES}
          </span>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= TOTAL_PAGES}
            className="p-1.5 hover:bg-slate-100 disabled:opacity-40 text-navy-900 transition-colors"
            aria-label="Next page"
            title="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Zoom / Fit Mode */}
        <select
          value={zoomMode}
          onChange={(e) => setZoomMode(e.target.value)}
          aria-label="PDF zoom mode"
          className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          {VIEW_MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>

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
          href={PDF_SRC}
          download={PDF_FILENAME}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
          title="Download PDF"
        >
          <Download className="w-3.5 h-3.5 text-teal-300" />
          <span className="hidden sm:inline">Download</span>
        </a>

        {/* Open in New Tab */}
        <a
          href={PDF_SRC}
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

  const pdfFrame = (isModal: boolean) => (
    <div className={`bg-slate-100 ${isModal ? "flex-1 flex flex-col" : ""}`}>
      <iframe
        ref={iframeRef}
        key={viewerUrl}
        src={viewerUrl}
        title="How Python Learns Human Language PDF"
        className={`w-full border-0 block bg-white ${
          isModal ? "flex-1 min-h-[75vh]" : "h-[680px]"
        }`}
      />
      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-slate-600 mr-1">Jump to page:</span>
          {Array.from({ length: TOTAL_PAGES }, (_, idx) => idx + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => goToPage(p)}
              className={`px-2.5 py-1 rounded-md font-mono font-bold transition-colors ${
                page === p
                  ? "bg-navy-900 text-white"
                  : "bg-white border border-slate-200 text-navy-900 hover:bg-slate-100"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          <span>Having trouble viewing inline?</span>
          <a
            href={PDF_SRC}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            Open in Tab <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={PDF_SRC}
            download={PDF_FILENAME}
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
          aria-label="How Python Learns Human Language PDF Fullscreen"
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
