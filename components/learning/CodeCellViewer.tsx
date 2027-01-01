"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Terminal,
} from "lucide-react";
import type { CodeCell } from "@/types/nlp";
import { getColabUrl, getNotebookDownloadPath } from "@/lib/constants";
import { detectApisInCode } from "@/lib/pythonApiIllustrations";
import { getDualApproach } from "@/content/dual-approach";
import { ApiIllustrationPanel } from "./ApiIllustrationPanel";
import { DualApproachPanel } from "./DualApproachPanel";

export function CodeCellViewer({
  cells,
  notebookFilename,
  overview,
  primaryLanguage = "python",
}: {
  cells: CodeCell[];
  notebookFilename: string;
  overview?: string;
  primaryLanguage?: "python" | "java";
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedAll, setExpandedAll] = useState(true);
  const [openCells, setOpenCells] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(cells.map((c) => [c.cellNumber, true]))
  );

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback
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

  const copyAllCode = () => {
    const combined = cells
      .map((c) => `# === ${c.title} (${c.language}) ===\n${c.code}`)
      .join("\n\n");
    handleCopy(combined, "all");
  };

  const toggleAll = () => {
    const next = !expandedAll;
    setExpandedAll(next);
    setOpenCells(Object.fromEntries(cells.map((c) => [c.cellNumber, next])));
  };

  const colabUrl = getColabUrl(notebookFilename);
  const downloadPath = getNotebookDownloadPath(notebookFilename);
  const dualApproach = getDualApproach(notebookFilename);

  return (
    <div className="space-y-4 min-w-0 w-full">
      {/* Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-soft-blue-50/70 p-4 flex flex-col gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900">
              <Terminal className="w-4 h-4 text-teal-700 shrink-0" />
              {primaryLanguage === "java"
                ? "Google Colab (OpenJDK) Java Lab"
                : "Google Colab-Compatible Python Notebook"}
            </span>
            <code className="text-[11px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-600 break-all">
              {notebookFilename}
            </code>
          </div>
          {overview && (
            <p className="text-xs text-slate-600 leading-relaxed">{overview}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80">
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {expandedAll ? "Collapse Cells" : "View All Code"}
          </button>
          <button
            type="button"
            onClick={copyAllCode}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors"
          >
            {copiedId === "all" ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Code
              </>
            )}
          </button>
          <a
            href={downloadPath}
            download={notebookFilename}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download .ipynb
          </a>
          <a
            href={colabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium transition-colors"
            title="Opens the notebook stored in github.com/muzabasha/nlpwp/blob/main/notebooks/"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open in Colab
          </a>
        </div>
      </div>

      {/* Notice for static execution */}
      <p className="text-[11px] text-slate-500">
        Note: Code does not execute inside this static browser site. Download the{" "}
        <code className="font-mono">.ipynb</code> file or open it in Google Colab to execute interactively.
        {primaryLanguage === "java"
          ? " Java cells are packaged with Colab OpenJDK setup and %%writefile commands in the downloadable notebook."
          : ""}
      </p>

      {/* Individual Cells */}
      <div className="space-y-3">
        {cells.map((cell) => {
          const isOpen = openCells[cell.cellNumber] ?? true;
          const cellKey = `cell-${cell.cellNumber}`;
          return (
            <div
              key={cell.cellNumber}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden min-w-0"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                <button
                  type="button"
                  onClick={() =>
                    setOpenCells((prev) => ({
                      ...prev,
                      [cell.cellNumber]: !isOpen,
                    }))
                  }
                  className="flex items-center gap-2.5 text-left min-w-0 flex-1"
                >
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-navy-900 text-white shrink-0">
                    [{cell.cellNumber}]
                  </span>
                  <span className="text-sm font-semibold text-navy-950 truncate">
                    {cell.title}
                  </span>
                  <span
                    className={`hidden sm:inline-flex text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border shrink-0 ${
                      cell.language === "java"
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-sky-50 text-sky-800 border-sky-200"
                    }`}
                  >
                    {cell.language}
                  </span>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(cell.code, cellKey)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-slate-600 hover:bg-slate-200/70 transition-colors"
                    title="Copy this cell"
                  >
                    {copiedId === cellKey ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="hidden sm:inline text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenCells((prev) => ({
                        ...prev,
                        [cell.cellNumber]: !isOpen,
                      }))
                    }
                    className="p-1 rounded text-slate-500 hover:bg-slate-200/70"
                    aria-label={isOpen ? "Collapse cell" : "Expand cell"}
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="min-w-0">
                  <pre className="p-4 bg-slate-950 text-slate-100 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto max-w-full clean-scroll">
                    <code>{cell.code}</code>
                  </pre>

                  <div className="px-4 py-3 bg-white border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
                    <span className="font-semibold text-navy-900">Explanation: </span>
                    {cell.explanation}
                  </div>

                  {cell.language === "python" && (
                    <ApiIllustrationPanel apis={detectApisInCode(cell.code)} />
                  )}

                  {cell.expectedOutput && (
                    <div className="px-4 py-3 bg-slate-50 border-t border-slate-200">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1">
                        Expected Output (Sample)
                      </div>
                      <pre className="text-xs font-mono text-emerald-900 bg-emerald-50/60 border border-emerald-200/70 rounded-lg p-3 overflow-x-auto clean-scroll whitespace-pre-wrap">
                        {cell.expectedOutput}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Dual-Approach Comparison: With API vs. Without API */}
      {dualApproach && <DualApproachPanel guide={dualApproach} />}
    </div>
  );
}
