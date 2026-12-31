"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Target,
  Timer,
} from "lucide-react";
import type { HotsScenarioQuestion, UnitId } from "@/types/nlp";
import { BloomBadge, COBadge } from "@/components/learning/Badges";

type UnitFilter = "all" | UnitId;
type BloomHotsFilter = "all" | "Analyze" | "Evaluate" | "Create";

export function HotsQuestionsView({
  questions,
}: {
  questions: HotsScenarioQuestion[];
}) {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>("unit-1");
  const [bloomFilter, setBloomFilter] = useState<BloomHotsFilter>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (unitFilter !== "all" && q.unitId !== unitFilter) return false;
      if (bloomFilter !== "all" && q.bloomLevel !== bloomFilter) return false;
      return true;
    });
  }, [questions, unitFilter, bloomFilter]);

  const allOpen =
    filtered.length > 0 && filtered.every((q) => Boolean(openIds[q.id]));

  const toggleOne = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const next = !allOpen;
    const updated = { ...openIds };
    for (const q of filtered) {
      updated[q.id] = next;
    }
    setOpenIds(updated);
  };

  const unitCounts = useMemo(() => {
    const counts: Record<string, number> = { all: questions.length };
    for (const q of questions) {
      counts[q.unitId] = (counts[q.unitId] ?? 0) + 1;
    }
    return counts;
  }, [questions]);

  return (
    <div className="space-y-6">
      {/* Examiner Time Management & High-Score Strategy Banner */}
      <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-soft-blue-50 p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              <Award className="w-3.5 h-3.5" />
              Examiner&apos;s Evaluation Scheme &amp; Time Management Guide
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-navy-950 mt-0.5">
              Conceptual Higher-Order Thinking (HOTS) Scenarios
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-navy-200 bg-white hover:bg-slate-50 text-xs font-semibold text-navy-900 transition-colors"
          >
            {allOpen ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-slate-600" />
                Hide All Schemes
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-teal-700" />
                Reveal All Schemes
              </>
            )}
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Each <strong>10-mark</strong> scenario tests{" "}
          <strong>Analyze / Evaluate / Create</strong> skills. Follow the{" "}
          <strong>1.2–1.5 min per mark rule</strong>: spend the most time on the
          highest-weightage technical component (highlighted in teal inside each
          scheme) rather than writing long introductory definitions.
        </p>

        {/* Unit & Bloom Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Select Unit (10 Scenarios Each)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "unit-1", label: `Unit 1 (${unitCounts["unit-1"] ?? 0})` },
                  { id: "unit-2", label: `Unit 2 (${unitCounts["unit-2"] ?? 0})` },
                  { id: "unit-3", label: `Unit 3 (${unitCounts["unit-3"] ?? 0})` },
                  { id: "unit-4", label: `Unit 4 (${unitCounts["unit-4"] ?? 0})` },
                  { id: "all", label: `All Units (${unitCounts.all})` },
                ] as { id: UnitFilter; label: string }[]
              ).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUnitFilter(u.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    unitFilter === u.id
                      ? "bg-navy-900 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-navy-300"
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Filter by Bloom&apos;s HOTS Level
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["all", "Analyze", "Evaluate", "Create"] as BloomHotsFilter[]).map(
                (lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setBloomFilter(lvl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      bloomFilter === lvl
                        ? "bg-teal-600 text-white"
                        : "bg-white border border-slate-200 text-slate-700 hover:border-teal-400"
                    }`}
                  >
                    {lvl === "all" ? "All HOTS Levels" : lvl}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* HOTS Question Cards */}
      <div className="space-y-5">
        {filtered.map((q, idx) => {
          const isOpen = Boolean(openIds[q.id]);
          const topComponent = [...q.evaluationScheme].sort(
            (a, b) => b.marks - a.marks
          )[0];

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
            >
              {/* Header */}
              <div className="bg-slate-50/80 px-5 py-4 border-b border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-navy-900 bg-soft-blue-100 px-2.5 py-0.5 rounded-md">
                      HOTS {idx + 1} • {q.unitId.toUpperCase()}
                    </span>
                    <COBadge co={q.co} />
                    <BloomBadge level={q.bloomLevel} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy-900 text-white font-bold">
                      <Target className="w-3 h-3 text-teal-300" />
                      {q.totalMarks} Marks
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">
                      <Clock className="w-3 h-3" />
                      {q.recommendedMinutes} min
                    </span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-navy-950">
                  {q.title}
                </h3>
              </div>

              {/* Scenario + Question */}
              <div className="p-5 space-y-4">
                <div className="rounded-xl border border-soft-blue-200 bg-soft-blue-50/60 p-4 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-navy-900">
                    Scenario
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {q.scenario}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                    Question
                  </div>
                  <p className="text-sm font-semibold text-navy-950 leading-relaxed">
                    {q.question}
                  </p>
                </div>

                {topComponent && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="text-xs text-slate-600">
                      <strong className="text-teal-800">Top ROI Focus:</strong>{" "}
                      {topComponent.component} ({topComponent.marks}/
                      {q.totalMarks} marks • {topComponent.recommendedMinutes} min)
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleOne(q.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                        isOpen
                          ? "bg-navy-900 text-white hover:bg-navy-800"
                          : "bg-teal-50 text-teal-900 border border-teal-300 hover:bg-teal-100"
                      }`}
                    >
                      {isOpen ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          Hide Examiner Scheme &amp; Time Plan
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          Show Examiner Scheme, Time Plan &amp; Answer
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Revealed Examiner Scheme + Time Management + Model Answer */}
                {isOpen && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-5">
                    {/* Time Management Plan */}
                    <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 flex items-start gap-2.5">
                      <Timer className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
                          Recommended Time Management ({q.recommendedMinutes} Minutes Total)
                        </div>
                        <p className="text-xs text-amber-950 leading-relaxed font-medium">
                          {q.timeManagementPlan}
                        </p>
                      </div>
                    </div>

                    {/* Scheme of Evaluation Table */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-teal-700" />
                        Examiner&apos;s Scheme of Evaluation (Where Marks Are Awarded)
                      </div>
                      <div className="overflow-x-auto clean-scroll rounded-lg border border-slate-200 bg-white">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-navy-950 text-white">
                            <tr>
                              <th className="px-3 py-2.5 font-semibold">Component</th>
                              <th className="px-3 py-2.5 font-semibold whitespace-nowrap">
                                Marks
                              </th>
                              <th className="px-3 py-2.5 font-semibold whitespace-nowrap">
                                Time
                              </th>
                              <th className="px-3 py-2.5 font-semibold">
                                Examiner Expectation
                              </th>
                              <th className="px-3 py-2.5 font-semibold">
                                How to Score Full Marks
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {q.evaluationScheme.map((item, i) => {
                              const isTop = item.component === topComponent?.component;
                              return (
                                <tr
                                  key={i}
                                  className={isTop ? "bg-teal-50/50" : "bg-white"}
                                >
                                  <td className="px-3 py-2.5 font-semibold text-navy-950">
                                    {item.component}
                                    {isTop && (
                                      <span className="ml-1.5 inline-block px-1.5 py-0.5 rounded bg-teal-600 text-white text-[10px] font-mono">
                                        FOCUS
                                      </span>
                                    )}
                                  </td>
                                  <td className="px-3 py-2.5 font-mono font-bold text-navy-900 whitespace-nowrap">
                                    {item.marks}/{q.totalMarks}
                                  </td>
                                  <td className="px-3 py-2.5 font-mono text-slate-700 whitespace-nowrap">
                                    {item.recommendedMinutes}m
                                  </td>
                                  <td className="px-3 py-2.5 text-slate-700 leading-relaxed">
                                    {item.examinerExpectation}
                                  </td>
                                  <td className="px-3 py-2.5 text-teal-900 font-medium leading-relaxed">
                                    {item.highScoreTip}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Pitfalls + Model Answer */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3.5 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-900">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Common Examiner Pitfalls (Avoid Losing Marks)
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-rose-950">
                          {q.examinerPitfalls.map((p, i) => (
                            <li key={i} className="leading-relaxed">
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-teal-200 bg-white p-3.5 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-900">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
                          High-Scoring Answer Outline
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-800">
                          {q.modelAnswerOutline.map((pt, i) => (
                            <li key={i} className="leading-relaxed">
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
