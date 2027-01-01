"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  GitBranch,
  Layers,
  MonitorPlay,
  Presentation,
  Search,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { TopicContent, UnitId } from "@/types/nlp";
import { ProjectorModal, type ProjectorSlide } from "@/components/learning/ProjectorModal";
import { MathFormula } from "@/components/learning/MathFormula";
import { DiagramRenderer } from "@/components/learning/DiagramRenderer";
import { BloomBadge, COBadge } from "@/components/learning/Badges";

interface TopicPresentationsSectionProps {
  topics: TopicContent[];
}

const UNIT_TABS: { id: "all" | UnitId; label: string }[] = [
  { id: "all", label: "All Units" },
  { id: "unit-1", label: "Unit 1" },
  { id: "unit-2", label: "Unit 2" },
  { id: "unit-3", label: "Unit 3" },
  { id: "unit-4", label: "Unit 4" },
];

const UNIT_LABELS: Record<UnitId, string> = {
  "unit-1": "Unit 1",
  "unit-2": "Unit 2",
  "unit-3": "Unit 3",
  "unit-4": "Unit 4",
};

function buildTopicSlides(topic: TopicContent): ProjectorSlide[] {
  const unitLabel = UNIT_LABELS[topic.unitId];
  const math = topic.methodology.mathRepresentation;
  const primaryCell = topic.colabImplementation.cells[0];

  return [
    {
      id: `${topic.id}-slide-1`,
      sectionLabel: `${unitLabel} • Topic ${String(topic.order).padStart(2, "0")} • Overview`,
      title: topic.title,
      content: (
        <div className="space-y-5">
          <p className="text-slate-700 leading-relaxed">{topic.subtitle}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-navy-200 bg-soft-blue-50/60 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-navy-800">
                Problem Statement
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {topic.problemStatement.statement}
              </p>
              <div className="pt-2 border-t border-slate-200 text-xs space-y-1">
                <div>
                  <span className="font-bold text-navy-900">Input: </span>
                  <span className="text-slate-700">{topic.problemStatement.inputs}</span>
                </div>
                <div>
                  <span className="font-bold text-teal-800">Output: </span>
                  <span className="text-slate-700">{topic.problemStatement.expectedOutput}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-800 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Intuitive Analogy — {topic.analogy.title}
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {topic.analogy.everydayExample}
              </p>
              <p className="text-xs text-teal-900 font-medium pt-2 border-t border-teal-200">
                <strong>NLP Mapping:</strong> {topic.analogy.nlpMapping}
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: `${topic.id}-slide-2`,
      sectionLabel: "Stage-by-Stage Data Flow (IPO Pipeline)",
      title: "How Data Transforms Stage by Stage",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            {topic.methodology.overview}
          </p>

          <div className="space-y-3">
            {topic.methodology.ipoDemo.map((step, idx) => (
              <div
                key={`${step.stage}-${idx}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <div className="md:col-span-3 flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-navy-900 text-teal-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="font-bold text-sm text-navy-950">{step.stage}</div>
                </div>

                <div className="md:col-span-3 rounded-lg bg-white border border-slate-200 p-2.5 text-xs">
                  <div className="font-mono text-[10px] uppercase font-bold text-sky-700">
                    Input Data
                  </div>
                  <div className="text-slate-800 mt-0.5 break-words">{step.input}</div>
                </div>

                <div className="md:col-span-3 rounded-lg bg-teal-50 border border-teal-200 p-2.5 text-xs">
                  <div className="font-mono text-[10px] uppercase font-bold text-teal-800">
                    Operation
                  </div>
                  <div className="text-slate-800 mt-0.5 break-words">{step.operation}</div>
                </div>

                <div className="md:col-span-3 rounded-lg bg-navy-900 text-white p-2.5 text-xs">
                  <div className="font-mono text-[10px] uppercase font-bold text-teal-300">
                    Stage Output
                  </div>
                  <div className="mt-0.5 break-words">{step.output}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: `${topic.id}-slide-3`,
      sectionLabel: "Mathematical Equations & Interpretations",
      title: "Mathematical Model & Symbol Interpretation",
      content: math ? (
        <div className="space-y-5">
          <div className="rounded-xl border-2 border-navy-900/15 bg-soft-blue-50/50 p-5 text-center">
            <div className="text-xs font-mono uppercase tracking-wider text-teal-700 font-bold mb-2">
              Formal Equation
            </div>
            <MathFormula tex={math.formula} displayMode />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-1">
              Data Interpretation
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">{math.explanation}</p>
          </div>

          {math.variables.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-navy-900 text-white">
                  <tr>
                    <th className="px-4 py-2.5 w-40">Symbol / Term</th>
                    <th className="px-4 py-2.5">Meaning &amp; Interpretation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {math.variables.map((v, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5 font-mono font-bold text-navy-950">
                        <MathFormula tex={v.symbol} />
                      </td>
                      <td className="px-4 py-2.5 text-slate-700">{v.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <div className="text-sm font-bold text-navy-950">
            Computational Representation
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {topic.methodology.overview}
          </p>
        </div>
      ),
    },
    {
      id: `${topic.id}-slide-4`,
      sectionLabel: "Visual Illustration & Algorithm",
      title: topic.methodology.diagram.title || "Visual Architecture & Steps",
      content: (
        <div className="space-y-5">
          <DiagramRenderer diagram={topic.methodology.diagram} />

          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-800">
              Step-by-Step Algorithm
            </div>
            <ol className="space-y-1.5 text-sm text-slate-800 list-decimal pl-5">
              {topic.methodology.algorithmSteps.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      ),
    },
    {
      id: `${topic.id}-slide-5`,
      sectionLabel: "Data Interpretation & Execution Trace",
      title: primaryCell ? primaryCell.title : "Python Execution & Output Trace",
      content: primaryCell ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            {primaryCell.explanation}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-100 p-4 overflow-x-auto">
              <div className="text-[11px] font-mono uppercase tracking-wider text-teal-300 mb-2">
                {primaryCell.language.toUpperCase()} Code (Cell {primaryCell.cellNumber})
              </div>
              <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap">
                {primaryCell.code}
              </pre>
            </div>

            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 overflow-x-auto flex flex-col justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-teal-800 font-bold mb-2">
                  Observed Output &amp; Data Interpretation
                </div>
                <pre className="text-xs font-mono text-navy-950 bg-white border border-teal-200 rounded-lg p-3 whitespace-pre-wrap">
                  {primaryCell.expectedOutput || topic.problemStatement.expectedOutput}
                </pre>
              </div>
              <div className="text-xs text-teal-950 bg-white/80 border border-teal-200 rounded-lg p-3">
                <strong>Key Takeaway:</strong> {topic.analogy.keyTakeaway}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-slate-700">{topic.problemStatement.expectedOutput}</p>
      ),
    },
    {
      id: `${topic.id}-slide-6`,
      sectionLabel: "Applications & Learning Outcomes",
      title: "Real-World Impact & Summary",
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topic.realWorldApplications.map((app, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  {app.domain}
                </div>
                <div className="text-sm font-bold text-navy-950">{app.application}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{app.impact}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-navy-200 bg-soft-blue-50/50 p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Learning Objectives Achieved
            </div>
            <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-5">
              {topic.learningObjectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
  ];
}

export function TopicPresentationsSection({ topics }: TopicPresentationsSectionProps) {
  const [selectedUnit, setSelectedUnit] = useState<"all" | UnitId>("unit-1");
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState<TopicContent | null>(null);

  const unitCounts = useMemo(() => {
    const counts: Record<"all" | UnitId, number> = {
      all: topics.length,
      "unit-1": 0,
      "unit-2": 0,
      "unit-3": 0,
      "unit-4": 0,
    };
    for (const t of topics) {
      counts[t.unitId] += 1;
    }
    return counts;
  }, [topics]);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((t) => {
      if (selectedUnit !== "all" && t.unitId !== selectedUnit) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        String(t.order).includes(q)
      );
    });
  }, [topics, selectedUnit, query]);

  const activeSlides = useMemo(
    () => (activeTopic ? buildTopicSlides(activeTopic) : []),
    [activeTopic]
  );

  return (
    <section className="subtle-card p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700 flex items-center gap-1.5">
            <Presentation className="w-4 h-4" />
            Topic-Wise Interactive Presentations (Units 1–4 • {topics.length} Decks)
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-navy-950">
            Stage-by-Stage Data Flow, Math Equations &amp; Illustrations
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
            Every topic across Units 1–4 includes a 6-slide classroom presentation focused on{" "}
            <strong>stage-by-stage data flow</strong>,{" "}
            <strong>mathematical equations with symbol interpretations</strong>,{" "}
            <strong>visual diagrams</strong>, and{" "}
            <strong>execution data interpretation</strong> (with projector zoom &amp; fullscreen).
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics..."
            aria-label="Filter topic presentations"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-navy-950 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Unit Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {UNIT_TABS.map((tab) => {
          const active = selectedUnit === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedUnit(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                active
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-navy-900"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-mono text-[11px] px-1.5 py-0.2 rounded ${
                  active ? "bg-teal-500/25 text-teal-200" : "bg-white text-slate-600"
                }`}
              >
                {unitCounts[tab.id]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTopics.map((topic) => (
          <div
            key={topic.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3 hover:border-teal-300 transition-colors"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-navy-900 text-teal-300">
                  {UNIT_LABELS[topic.unitId]} • Topic {String(topic.order).padStart(2, "0")} • 6 Slides
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {topic.coMapping.map((co) => (
                    <COBadge key={co} co={co} />
                  ))}
                  <BloomBadge level={topic.bloomLevel} />
                </div>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-navy-950">
                {topic.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200">
                  <GitBranch className="w-3 h-3 text-teal-700" />
                  {topic.methodology.ipoDemo.length} IPO Stages
                </span>
                {topic.methodology.mathRepresentation && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200">
                    <Calculator className="w-3 h-3 text-navy-800" />
                    Math + {topic.methodology.mathRepresentation.variables.length} Terms
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200">
                  <Layers className="w-3 h-3 text-sky-700" />
                  {topic.methodology.diagram.type} diagram
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200">
                  <Terminal className="w-3 h-3 text-emerald-700" />
                  Data Trace
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTopic(topic)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
              >
                <MonitorPlay className="w-3.5 h-3.5 text-teal-300" />
                Present Slides
              </button>

              <Link
                href={`/course/${topic.unitId}/${topic.slug}/`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Full Lesson
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredTopics.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
          No topics matched &ldquo;{query}&rdquo;.
        </div>
      )}

      <ProjectorModal
        open={Boolean(activeTopic)}
        onClose={() => setActiveTopic(null)}
        deckTitle={
          activeTopic
            ? `${UNIT_LABELS[activeTopic.unitId]} • Topic ${String(activeTopic.order).padStart(2, "0")}: ${activeTopic.title}`
            : ""
        }
        deckSubtitle="Data Interpretation • Stage-by-Stage Flow • Math Equations & Illustrations"
        slides={activeSlides}
      />
    </section>
  );
}
