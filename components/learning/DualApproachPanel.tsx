"use client";

import React, { useState } from "react";
import {
  Check,
  Code2,
  Columns2,
  Copy,
  Cpu,
  FileText,
  Lightbulb,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import type { DualApproachGuide, DualApproachVariant } from "@/types/nlp";

type ViewMode = "compare" | "with-api" | "without-api";

function VariantCard({
  variant,
  accent,
  copiedId,
  copyKey,
  onCopy,
}: {
  variant: DualApproachVariant;
  accent: "teal" | "navy";
  copiedId: string | null;
  copyKey: string;
  onCopy: (text: string, id: string) => void;
}) {
  const isTeal = accent === "teal";
  return (
    <div
      className={`rounded-xl border overflow-hidden flex flex-col min-w-0 ${
        isTeal ? "border-teal-200 bg-white" : "border-slate-300 bg-white"
      }`}
    >
      {/* Header */}
      <div
        className={`px-4 py-3 border-b flex items-start justify-between gap-2 ${
          isTeal
            ? "bg-teal-50/80 border-teal-200"
            : "bg-slate-100/90 border-slate-200"
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            {isTeal ? (
              <Sparkles className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            ) : (
              <Cpu className="w-3.5 h-3.5 text-navy-900 shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-bold text-navy-950">
              {variant.label}
            </span>
          </div>
          <div
            className={`text-[11px] font-mono mt-0.5 ${
              isTeal ? "text-teal-800" : "text-slate-600"
            }`}
          >
            {variant.apiUsed}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onCopy(variant.code, copyKey)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 shrink-0 transition-colors"
          title="Copy code"
        >
          {copiedId === copyKey ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Description */}
      <div className="px-4 py-2.5 text-xs text-slate-700 leading-relaxed border-b border-slate-100 bg-slate-50/40">
        {variant.description}
      </div>

      {/* Code */}
      <pre className="p-4 bg-slate-950 text-slate-100 text-[11px] sm:text-xs leading-relaxed font-mono overflow-x-auto max-w-full clean-scroll flex-1">
        <code>{variant.code}</code>
      </pre>

      {/* Expected Output */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-200">
        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1">
          Expected Output (Verified)
        </div>
        <pre className="text-[11px] sm:text-xs font-mono text-emerald-900 bg-emerald-50/70 border border-emerald-200/80 rounded-lg p-2.5 overflow-x-auto clean-scroll whitespace-pre-wrap">
          {variant.expectedOutput}
        </pre>
      </div>

      {/* Interpretation & Documentation */}
      <div className="px-4 py-3 space-y-2.5 border-t border-slate-200 bg-white text-xs">
        <div>
          <span className="font-bold text-navy-900 inline-flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
            Interpretation:
          </span>{" "}
          <span className="text-slate-700 leading-relaxed">
            {variant.interpretation}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5">
            <div className="text-[10px] font-mono uppercase text-slate-500">
              Time / Space
            </div>
            <div className="text-[11px] font-semibold text-navy-950 mt-0.5">
              {variant.complexity.time} • {variant.complexity.space}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5">
            <div className="text-[10px] font-mono uppercase text-slate-500">
              When to Use
            </div>
            <div className="text-[11px] text-slate-700 mt-0.5">
              {variant.whenToUse}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DualApproachPanel({ guide }: { guide: DualApproachGuide }) {
  const [mode, setMode] = useState<ViewMode>("compare");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <section className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-soft-blue-50/60 via-white to-teal-50/40 p-4 sm:p-5 space-y-4 min-w-0">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-700">
            <Code2 className="w-4 h-4" />
            Dual-Approach Implementation • Google Colab Compatible
          </div>
          <h3 className="text-sm sm:text-base font-bold text-navy-950">
            {guide.title}: With API vs. Without API (Pure Python)
          </h3>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setMode("compare")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mode === "compare"
                ? "bg-navy-900 text-white"
                : "text-slate-700 hover:bg-white"
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            Compare Both
          </button>
          <button
            type="button"
            onClick={() => setMode("with-api")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mode === "with-api"
                ? "bg-teal-700 text-white"
                : "text-slate-700 hover:bg-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            With API
          </button>
          <button
            type="button"
            onClick={() => setMode("without-api")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mode === "without-api"
                ? "bg-navy-900 text-white"
                : "text-slate-700 hover:bg-white"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            Without API
          </button>
        </div>
      </div>

      {/* Specification & Documentation Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div>
          <div className="font-bold text-navy-900 inline-flex items-center gap-1 mb-0.5">
            <FileText className="w-3.5 h-3.5 text-teal-700" />
            Inputs
          </div>
          <p className="text-slate-600 leading-relaxed">{guide.inputs}</p>
        </div>
        <div>
          <div className="font-bold text-navy-900 inline-flex items-center gap-1 mb-0.5">
            <FileText className="w-3.5 h-3.5 text-sky-700" />
            Outputs
          </div>
          <p className="text-slate-600 leading-relaxed">{guide.outputs}</p>
        </div>
        <div>
          <div className="font-bold text-navy-900 inline-flex items-center gap-1 mb-0.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            Edge Cases
          </div>
          <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
            {guide.edgeCases.map((ec, i) => (
              <li key={i}>{ec}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Approach Cards */}
      <div
        className={`grid gap-4 min-w-0 ${
          mode === "compare" ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {(mode === "compare" || mode === "with-api") && (
          <VariantCard
            variant={guide.withApi}
            accent="teal"
            copiedId={copiedId}
            copyKey="dual-with-api"
            onCopy={handleCopy}
          />
        )}
        {(mode === "compare" || mode === "without-api") && (
          <VariantCard
            variant={guide.withoutApi}
            accent="navy"
            copiedId={copiedId}
            copyKey="dual-without-api"
            onCopy={handleCopy}
          />
        )}
      </div>

      {/* Comparison Takeaway */}
      <div className="rounded-xl border border-navy-200 bg-navy-900 text-white px-4 py-3 text-xs leading-relaxed">
        <span className="font-bold text-teal-300">Key Comparison Takeaway: </span>
        {guide.comparisonSummary}
      </div>
    </section>
  );
}
