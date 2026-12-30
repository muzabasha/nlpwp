"use client";

import React, { useState } from "react";
import { ArrowRight, Cpu, Layers, Lightbulb, Sparkles } from "lucide-react";
import type { PythonApiIllustration } from "@/lib/pythonApiIllustrations";

export function ApiIllustrationPanel({
  apis,
}: {
  apis: PythonApiIllustration[];
}) {
  const [selectedId, setSelectedId] = useState<string>(apis[0]?.id ?? "");
  const [showAll, setShowAll] = useState(false);

  if (apis.length === 0) return null;

  const visibleApis = showAll
    ? apis
    : apis.filter((a) => a.id === selectedId).length > 0
      ? apis.filter((a) => a.id === selectedId)
      : [apis[0]];

  return (
    <div className="px-4 py-3 bg-soft-blue-50/50 border-t border-slate-200 space-y-3">
      {/* Header & API Selector Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900">
          <Cpu className="w-3.5 h-3.5 text-teal-700" />
          <span>API Input → Process → Output Illustration ({apis.length})</span>
        </div>
        {apis.length > 1 && (
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="text-[11px] font-semibold text-teal-700 hover:text-teal-800 underline underline-offset-2"
          >
            {showAll ? "Focus Single API" : `Show All ${apis.length} APIs`}
          </button>
        )}
      </div>

      {!showAll && (
        <div className="flex flex-wrap gap-1.5">
          {apis.map((item) => {
            const active = item.id === (visibleApis[0]?.id ?? "");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                  active
                    ? "bg-navy-900 text-white border-navy-900 shadow-xs"
                    : "bg-white text-navy-900 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {item.api}
              </button>
            );
          })}
        </div>
      )}

      {/* Visual Flow Cards */}
      <div className="space-y-3">
        {visibleApis.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10px] font-bold">
                  {item.module}
                </span>
                <span className="font-mono text-xs font-bold text-navy-950">
                  {item.api}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                <Layers className="w-3 h-3 text-teal-700" />
                Point-to-Point Execution Flow
              </span>
            </div>

            {/* 3-Stage Visual Pipeline: Input -> Internal Processing -> Return Output */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_2fr_auto_1fr] items-stretch gap-2">
              {/* Stage 1: Input */}
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-2.5 flex flex-col justify-between">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                  1. Input
                </div>
                <div className="text-xs font-semibold text-navy-950 mt-1">
                  {item.inputLabel}
                </div>
                <code className="mt-2 block text-[11px] font-mono bg-white/90 border border-sky-200/80 rounded px-2 py-1 text-sky-950 break-all">
                  {item.sampleTrace.input}
                </code>
              </div>

              <div className="hidden lg:flex items-center justify-center text-slate-400">
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* Stage 2: Internal Processing */}
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-2.5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800">
                    2. Internal Processing
                  </span>
                  <span className="text-[10px] font-mono text-indigo-700">
                    {item.sampleTrace.process}
                  </span>
                </div>
                <ol className="mt-1.5 space-y-1">
                  {item.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-1.5 text-[11px] text-slate-700 leading-snug"
                    >
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-navy-900 text-white font-mono text-[9px] font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="hidden lg:flex items-center justify-center text-slate-400">
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* Stage 3: Return Output */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 flex flex-col justify-between">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  3. Return Value
                </div>
                <div className="text-xs font-semibold text-emerald-950 mt-1">
                  {item.outputLabel}
                </div>
                <code className="mt-2 block text-[11px] font-mono bg-white/90 border border-emerald-200/80 rounded px-2 py-1 text-emerald-950 break-all">
                  {item.sampleTrace.output}
                </code>
              </div>
            </div>

            {/* STEM Education Note */}
            <div className="flex items-start gap-2 rounded-lg bg-amber-50/70 border border-amber-200/80 px-3 py-2 text-[11px] text-amber-950">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold inline-flex items-center gap-1 mr-1">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  STEM Principle:
                </span>
                {item.stemInsight}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
