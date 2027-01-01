"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Code2,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";

export type MindMapTrack = "theory" | "lab";

export interface MindMapNode {
  id: string;
  label: string;
  meta?: string;
  href?: string;
  track: MindMapTrack;
  level: "unit" | "topic" | "subtopic" | "subsubtopic";
  accent?: "navy" | "teal" | "indigo" | "amber" | "emerald" | "violet";
  children?: MindMapNode[];
}

type TrackFilter = "all" | "theory" | "lab";

const ACCENT_STYLES: Record<
  NonNullable<MindMapNode["accent"]>,
  {
    border: string;
    bg: string;
    badge: string;
    connector: string;
    dot: string;
  }
> = {
  navy: {
    border: "border-navy-300",
    bg: "bg-navy-50/70",
    badge: "bg-navy-900 text-white",
    connector: "border-navy-300",
    dot: "bg-navy-700",
  },
  teal: {
    border: "border-teal-300",
    bg: "bg-teal-50/70",
    badge: "bg-teal-700 text-white",
    connector: "border-teal-300",
    dot: "bg-teal-600",
  },
  indigo: {
    border: "border-indigo-300",
    bg: "bg-indigo-50/70",
    badge: "bg-indigo-700 text-white",
    connector: "border-indigo-300",
    dot: "bg-indigo-600",
  },
  amber: {
    border: "border-amber-300",
    bg: "bg-amber-50/70",
    badge: "bg-amber-700 text-white",
    connector: "border-amber-300",
    dot: "bg-amber-600",
  },
  emerald: {
    border: "border-emerald-300",
    bg: "bg-emerald-50/70",
    badge: "bg-emerald-700 text-white",
    connector: "border-emerald-300",
    dot: "bg-emerald-600",
  },
  violet: {
    border: "border-violet-300",
    bg: "bg-violet-50/70",
    badge: "bg-violet-700 text-white",
    connector: "border-violet-300",
    dot: "bg-violet-600",
  },
};

function filterTree(node: MindMapNode, query: string): MindMapNode | null {
  const q = query.trim().toLowerCase();
  if (!q) return node;
  const selfMatch =
    node.label.toLowerCase().includes(q) ||
    (node.meta && node.meta.toLowerCase().includes(q));

  if (selfMatch) {
    return node;
  }

  if (!node.children || node.children.length === 0) {
    return null;
  }

  const matchedChildren = node.children
    .map((c) => filterTree(c, q))
    .filter((c): c is MindMapNode => c !== null);

  if (matchedChildren.length === 0) return null;
  return { ...node, children: matchedChildren };
}

function collectIdsUpToDepth(
  nodes: MindMapNode[],
  maxDepth: number,
  currentDepth = 0,
  out = new Set<string>()
): Set<string> {
  if (currentDepth >= maxDepth) return out;
  for (const n of nodes) {
    if (n.children && n.children.length > 0) {
      out.add(n.id);
      collectIdsUpToDepth(n.children, maxDepth, currentDepth + 1, out);
    }
  }
  return out;
}

function MindMapBranch({
  node,
  expandedIds,
  onToggle,
  forceExpand,
}: {
  node: MindMapNode;
  expandedIds: Set<string>;
  onToggle: (id: string) => void;
  forceExpand: boolean;
}) {
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isExpanded = forceExpand || expandedIds.has(node.id);
  const accent = ACCENT_STYLES[node.accent || "teal"];

  const levelBadgeText =
    node.level === "unit"
      ? node.track === "lab"
        ? "LAB"
        : "UNIT"
      : node.level === "topic"
      ? node.track === "lab"
        ? "EXP"
        : "TOPIC"
      : node.level === "subtopic"
      ? "SUB-TOPIC"
      : "DETAIL";

  return (
    <div className="relative">
      <div
        className={`group flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors ${
          node.level === "unit"
            ? `${accent.border} ${accent.bg} shadow-sm`
            : node.level === "topic"
            ? "border-slate-200 bg-white hover:border-teal-300 shadow-xs"
            : node.level === "subtopic"
            ? "border-slate-200/80 bg-slate-50/80 hover:bg-slate-100/80"
            : "border-slate-100 bg-white/90 hover:bg-soft-blue-50/50"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {hasChildren ? (
            <button
              type="button"
              onClick={() => onToggle(node.id)}
              aria-label={isExpanded ? `Collapse ${node.label}` : `Expand ${node.label}`}
              className="w-6 h-6 rounded-md border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-navy-900 shrink-0 transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
            </button>
          ) : (
            <span className={`w-2 h-2 rounded-full ${accent.dot} ml-2 mr-1 shrink-0`} />
          )}

          <span
            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
              node.level === "unit"
                ? accent.badge
                : node.level === "topic"
                ? "bg-navy-100 text-navy-900"
                : node.level === "subtopic"
                ? "bg-teal-100 text-teal-900"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {levelBadgeText}
          </span>

          <div className="min-w-0 flex-1">
            {node.href ? (
              <Link
                href={node.href}
                className={`block truncate hover:text-teal-700 hover:underline ${
                  node.level === "unit"
                    ? "text-sm font-extrabold text-navy-950"
                    : node.level === "topic"
                    ? "text-xs sm:text-sm font-bold text-navy-900"
                    : node.level === "subtopic"
                    ? "text-xs font-semibold text-slate-800"
                    : "text-xs text-slate-700"
                }`}
                title={node.label}
              >
                {node.label}
              </Link>
            ) : (
              <span
                onClick={() => hasChildren && onToggle(node.id)}
                className={`block truncate ${hasChildren ? "cursor-pointer" : ""} ${
                  node.level === "unit"
                    ? "text-sm font-extrabold text-navy-950"
                    : node.level === "topic"
                    ? "text-xs sm:text-sm font-bold text-navy-900"
                    : node.level === "subtopic"
                    ? "text-xs font-semibold text-slate-800"
                    : "text-xs text-slate-700"
                }`}
                title={node.label}
              >
                {node.label}
              </span>
            )}
            {node.meta && (
              <div className="text-[11px] text-slate-500 truncate">{node.meta}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {hasChildren && (
            <button
              type="button"
              onClick={() => onToggle(node.id)}
              className="text-[10px] font-mono text-slate-500 hover:text-navy-900 px-1.5 py-0.5 rounded bg-white/80 border border-slate-200"
            >
              {node.children!.length} {isExpanded ? "hide" : "items"}
            </button>
          )}
          {node.href && (
            <Link
              href={node.href}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-navy-900 hover:bg-teal-700 text-white text-[10px] font-semibold transition-colors"
            >
              Open <ExternalLink className="w-2.5 h-2.5" />
            </Link>
          )}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div
          className={`mt-2 ml-3 sm:ml-6 pl-3 sm:pl-4 border-l-2 ${accent.connector} space-y-2`}
        >
          {node.children!.map((child) => (
            <MindMapBranch
              key={child.id}
              node={child}
              expandedIds={expandedIds}
              onToggle={onToggle}
              forceExpand={forceExpand}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function RoadmapMindMap({
  nodes,
  totalTheoryTopics,
  totalLabExperiments,
}: {
  nodes: MindMapNode[];
  totalTheoryTopics: number;
  totalLabExperiments: number;
}) {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [query, setQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() =>
    collectIdsUpToDepth(nodes, 1)
  );

  const visibleNodes = useMemo(() => {
    const byTrack = nodes.filter((n) =>
      trackFilter === "all" ? true : n.track === trackFilter
    );
    if (!query.trim()) return byTrack;
    return byTrack
      .map((n) => filterTree(n, query))
      .filter((n): n is MindMapNode => n !== null);
  }, [nodes, trackFilter, query]);

  const toggleNode = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const setDepth = (depth: number) => {
    setExpandedIds(collectIdsUpToDepth(nodes, depth));
  };

  const forceExpand = query.trim().length > 0;

  return (
    <section className="subtle-card p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-teal-700">
            <GitBranch className="w-4 h-4" />
            Interactive Curriculum Mind Map • Theory &amp; Laboratory
          </div>
          <h2 className="text-xl font-extrabold text-navy-950 tracking-tight">
            Unit → Topic → Sub-Topic → Sub-Sub-Topic Explorer
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Expand any branch to inspect concepts, algorithms, mathematical equations, and Colab cells across{" "}
            <strong>{totalTheoryTopics} Theory Topics</strong> and{" "}
            <strong>{totalLabExperiments} Practical Experiments</strong>. Click any node to navigate directly.
          </p>
        </div>

        {/* Track Switcher */}
        <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setTrackFilter("all")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              trackFilter === "all"
                ? "bg-navy-900 text-white shadow-xs"
                : "text-slate-700 hover:bg-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            All ({totalTheoryTopics + totalLabExperiments})
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter("theory")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              trackFilter === "theory"
                ? "bg-teal-700 text-white shadow-xs"
                : "text-slate-700 hover:bg-white"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Theory ({totalTheoryTopics})
          </button>
          <button
            type="button"
            onClick={() => setTrackFilter("lab")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              trackFilter === "lab"
                ? "bg-violet-700 text-white shadow-xs"
                : "text-slate-700 hover:bg-white"
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Laboratory ({totalLabExperiments})
          </button>
        </div>
      </div>

      {/* Search & Depth Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search units, topics, sub-topics, equations, or lab experiments..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] font-mono text-slate-500 mr-1">Depth:</span>
          <button
            type="button"
            onClick={() => setDepth(0)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            Units Only
          </button>
          <button
            type="button"
            onClick={() => setDepth(1)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700"
          >
            + Topics
          </button>
          <button
            type="button"
            onClick={() => setDepth(2)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700"
          >
            + Sub-Topics
          </button>
          <button
            type="button"
            onClick={() => setDepth(4)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 font-semibold text-teal-800"
          >
            <ChevronsUpDown className="w-3.5 h-3.5" />
            Expand All
          </button>
        </div>
      </div>

      {/* Mind Map Root Node & Branches */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 space-y-4">
        <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-navy-950 text-white shadow-sm">
          <Sparkles className="w-4 h-4 text-teal-300 shrink-0" />
          <div>
            <div className="text-xs sm:text-sm font-extrabold">
              NLP Experiential Learning Curriculum (B24EA0602 &amp; B24EA0604)
            </div>
            <div className="text-[11px] text-sky-200 font-mono">
              4 Theory Units ({totalTheoryTopics} Topics) • 1 Practical Lab ({totalLabExperiments} Experiments)
            </div>
          </div>
          <Code2 className="w-4 h-4 text-sky-300 ml-1 hidden sm:block" />
        </div>

        <div className="ml-2 sm:ml-4 pl-3 sm:pl-5 border-l-2 border-navy-200 space-y-3">
          {visibleNodes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-xs sm:text-sm text-slate-500">
              No mind map nodes matched &ldquo;{query}&rdquo;. Try clearing the search filter.
            </div>
          ) : (
            visibleNodes.map((node) => (
              <MindMapBranch
                key={node.id}
                node={node}
                expandedIds={expandedIds}
                onToggle={toggleNode}
                forceExpand={forceExpand}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
