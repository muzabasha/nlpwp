"use client";

import React, { useState } from "react";
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.5;
const STEP = 0.25;

export function SyllabusOverviewZoom() {
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + STEP).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - STEP).toFixed(2))));
  const resetZoom = () => setZoom(1);

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
          Visual Curriculum Infographic
        </div>
        <h2 className="text-base sm:text-lg font-extrabold text-navy-950">
          NLP Syllabus Overview (B24EA0602 &amp; B24EA0604)
        </h2>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={zoomOut}
          disabled={zoom <= MIN_ZOOM}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 text-xs font-semibold text-navy-900 transition-colors"
          aria-label="Zoom out"
          title="Zoom out"
        >
          <ZoomOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Zoom Out</span>
        </button>
        <span className="px-2.5 py-1 rounded-md bg-navy-900 text-white font-mono text-xs font-bold min-w-[54px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={zoomIn}
          disabled={zoom >= MAX_ZOOM}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 text-xs font-semibold text-navy-900 transition-colors"
          aria-label="Zoom in"
          title="Zoom in"
        >
          <ZoomIn className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Zoom In</span>
        </button>
        <button
          type="button"
          onClick={resetZoom}
          disabled={zoom === 1}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 text-xs font-semibold text-slate-700 transition-colors"
          aria-label="Reset zoom"
          title="Reset zoom to 100%"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Reset</span>
        </button>
        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-xs font-semibold text-teal-800 transition-colors"
          aria-label={fullscreen ? "Exit fullscreen" : "Open fullscreen"}
          title={fullscreen ? "Exit fullscreen" : "Open fullscreen"}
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

  const imageViewport = (isModal: boolean) => (
    <div
      className={`overflow-auto clean-scroll bg-slate-100/80 p-3 sm:p-5 ${
        isModal ? "flex-1" : "max-h-[75vh]"
      }`}
    >
      <div
        className="mx-auto transition-all duration-200 origin-top-left"
        style={{ width: `${zoom * 100}%`, minWidth: zoom < 1 ? `${zoom * 100}%` : undefined }}
      >
        <img
          src="/images/nlp-syllabus-overview.png"
          alt="Natural Language Processing Syllabus Overview — B24EA0602 Theory and B24EA0604 Practical Lab"
          className="w-full h-auto rounded-lg shadow-sm border border-slate-200 select-none"
          draggable={false}
        />
      </div>
    </div>
  );

  return (
    <>
      <section className="subtle-card overflow-hidden">
        {toolbar}
        {imageViewport(false)}
      </section>

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs p-3 sm:p-6 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="NLP Syllabus Overview Fullscreen"
        >
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col flex-1 min-h-0">
            {toolbar}
            {imageViewport(true)}
          </div>
        </div>
      )}
    </>
  );
}
