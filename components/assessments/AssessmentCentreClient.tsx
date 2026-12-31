"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type {
  HotsScenarioQuestion,
  QuizQuestion,
  QuizQuestionType,
  UnitId,
} from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { BloomBadge, COBadge } from "@/components/learning/Badges";
import { HotsQuestionsView } from "./HotsQuestionsView";

type UnitFilter = "all" | UnitId;
type TypeFilter = "all" | QuizQuestionType;

const TYPE_LABELS: Record<QuizQuestionType, string> = {
  mcq: "MCQ",
  "true-false": "True / False",
  "fill-blank": "Fill in the Blank",
  match: "Match the Following",
  "predict-output": "Predict the Output",
  "short-answer": "Short Answer",
  conceptual: "Conceptual",
};

export function AssessmentCentreClient({
  questions,
  hotsQuestions = [],
}: {
  questions: QuizQuestion[];
  hotsQuestions?: HotsScenarioQuestion[];
}) {
  const { progress, hydrated, recordQuizAttempt } = useLearningProgress();
  const [mode, setMode] = useState<"quizzes" | "hots">("quizzes");
  const [unitFilter, setUnitFilter] = useState<UnitFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  // User answers keyed by question ID
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [boolPicks, setBoolPicks] = useState<Record<string, boolean>>({});
  const [textInputs, setTextInputs] = useState<Record<string, string>>({});
  const [matchPicks, setMatchPicks] = useState<Record<string, Record<number, string>>>({});
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (unitFilter !== "all" && q.unitId !== unitFilter) return false;
      if (typeFilter !== "all" && q.type !== typeFilter) return false;
      return true;
    });
  }, [questions, unitFilter, typeFilter]);

  const checkAutoQuestion = (q: QuizQuestion): boolean | null => {
    if (q.type === "mcq" || q.type === "predict-output") {
      if (mcqPicks[q.id] === undefined) return null;
      return mcqPicks[q.id] === q.correctOptionIndex;
    }
    if (q.type === "true-false") {
      if (boolPicks[q.id] === undefined) return null;
      return boolPicks[q.id] === q.correctBoolean;
    }
    if (q.type === "fill-blank") {
      const val = (textInputs[q.id] ?? "").trim().toLowerCase();
      if (!val) return null;
      return (q.acceptableAnswers ?? []).some((a) => a.toLowerCase() === val);
    }
    if (q.type === "match") {
      const pairs = q.matchPairs ?? [];
      const picks = matchPicks[q.id] ?? {};
      if (Object.keys(picks).length < pairs.length) return null;
      return pairs.every((p, idx) => picks[idx] === p.right);
    }
    return null; // short-answer / conceptual are self-evaluated against sample + keywords
  };

  const evaluateAll = () => {
    setSubmitted(true);
    const autoQuestions = filtered.filter(
      (q) => q.type !== "short-answer" && q.type !== "conceptual"
    );
    const total = autoQuestions.length || 1;
    const score = autoQuestions.filter((q) => checkAutoQuestion(q) === true).length;
    const percentage = Math.round((score / total) * 100);
    const label =
      unitFilter === "all"
        ? typeFilter === "all"
          ? "Full Course Self-Check"
          : `Course (${TYPE_LABELS[typeFilter]})`
        : `${unitFilter.toUpperCase()} Quiz`;
    recordQuizAttempt({
      quizId: `${unitFilter}-${typeFilter}`,
      label,
      unitId: unitFilter === "all" ? undefined : unitFilter,
      score,
      total,
      percentage,
      attemptedAt: new Date().toISOString(),
    });
  };

  const handleRetry = () => {
    setMcqPicks({});
    setBoolPicks({});
    setTextInputs({});
    setMatchPicks({});
    setSubmitted(false);
  };

  const autoQuestions = filtered.filter(
    (q) => q.type !== "short-answer" && q.type !== "conceptual"
  );
  const autoCorrect = autoQuestions.filter((q) => checkAutoQuestion(q) === true).length;

  return (
    <div className="space-y-6">
      {/* CIE / SEE Disclaimer */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold">
            Local Self-Assessment Practice (Official Course Weightage: CIE 50% + SEE 50%)
          </div>
          <p className="leading-relaxed">
            Every question is mapped to Course Outcomes (CO1–CO6) and Bloom&apos;s Taxonomy levels. Your scores are calculated in JavaScript and optionally saved only in your current browser&apos;s <code className="font-mono bg-white px-1 rounded">localStorage</code> — they are <strong>not</strong> official university CIE or SEE marks and are never transmitted or monitored.
          </p>
        </div>
      </div>

      {/* Mode Switcher: Interactive Quizzes vs Unit-Wise HOTS Scenarios */}
      <div
        role="tablist"
        aria-label="Assessment Modes"
        className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "quizzes"}
          onClick={() => setMode("quizzes")}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
            mode === "quizzes"
              ? "bg-navy-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          Interactive Quizzes ({questions.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "hots"}
          onClick={() => setMode("hots")}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
            mode === "hots"
              ? "bg-teal-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-teal-50 hover:text-teal-900"
          }`}
        >
          <Award className="w-4 h-4" />
          HOTS Scenarios &amp; Evaluation Scheme
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
              mode === "hots"
                ? "bg-white/20 text-white"
                : "bg-teal-100 text-teal-800"
            }`}
          >
            {hotsQuestions.length} • Unit-Wise
          </span>
        </button>
      </div>

      {mode === "hots" ? (
        <HotsQuestionsView questions={hotsQuestions} />
      ) : (
        <>
      {/* Filters & Score Summary */}
      <div className="subtle-card p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Filter by Unit
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: "All Units (48)" },
                  { id: "unit-1", label: "Unit 1" },
                  { id: "unit-2", label: "Unit 2" },
                  { id: "unit-3", label: "Unit 3" },
                  { id: "unit-4", label: "Unit 4" },
                ] as { id: UnitFilter; label: string }[]
              ).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setUnitFilter(u.id);
                    setSubmitted(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    unitFilter === u.id
                      ? "bg-navy-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-soft-blue-100"
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Filter by Activity Type
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTypeFilter("all");
                  setSubmitted(false);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                  typeFilter === "all"
                    ? "bg-teal-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-soft-blue-100"
                }`}
              >
                All Types
              </button>
              {(Object.keys(TYPE_LABELS) as QuizQuestionType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTypeFilter(t);
                    setSubmitted(false);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    typeFilter === t
                      ? "bg-teal-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-soft-blue-100"
                  }`}
                >
                  {TYPE_LABELS[t]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            Showing <strong className="text-navy-950">{filtered.length}</strong> questions (
            {autoQuestions.length} auto-graded + {filtered.length - autoQuestions.length} reflective self-check)
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset / Retry
            </button>
            <button
              type="button"
              onClick={evaluateAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold"
            >
              <ClipboardCheck className="w-4 h-4 text-teal-300" />
              Check Answers & Save Local Attempt
            </button>
          </div>
        </div>

        {submitted && (
          <div className="rounded-xl bg-gradient-to-r from-navy-900 to-teal-800 text-white p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-wider text-teal-200 font-semibold">
                Local Self-Assessment Result
              </div>
              <div className="text-xl font-extrabold mt-0.5">
                {autoCorrect} / {autoQuestions.length} Auto-Graded Correct (
                {autoQuestions.length
                  ? Math.round((autoCorrect / autoQuestions.length) * 100)
                  : 100}
                %)
              </div>
            </div>
            <p className="text-xs text-sky-100 max-w-md">
              Review explanations below for every item. Short-answer and conceptual responses can be checked directly against sample answers and keyword checklists.
            </p>
          </div>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filtered.map((q, idx) => {
          const autoStatus = submitted ? checkAutoQuestion(q) : null;
          const rightPool = (q.matchPairs ?? []).map((p) => p.right).slice().sort();

          return (
            <div
              key={q.id}
              className={`subtle-card p-5 space-y-3.5 ${
                submitted && autoStatus === true
                  ? "border-emerald-300"
                  : submitted && autoStatus === false
                  ? "border-rose-300"
                  : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-navy-900 text-white">
                    Q{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-soft-blue-100 text-navy-900">
                    {TYPE_LABELS[q.type]}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 uppercase">
                    {q.unitId}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <COBadge co={q.co} />
                  <BloomBadge level={q.bloomLevel} />
                </div>
              </div>

              <p className="text-sm font-semibold text-navy-950 leading-relaxed">
                {q.prompt}
              </p>

              {q.codeSnippet && (
                <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto clean-scroll">
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              {/* MCQ & Predict Output */}
              {(q.type === "mcq" || q.type === "predict-output") && q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const chosen = mcqPicks[q.id] === oIdx;
                    const isAnswer = q.correctOptionIndex === oIdx;
                    let cls =
                      "border-slate-200 bg-white text-slate-700 hover:border-navy-300";
                    if (submitted) {
                      if (isAnswer) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                      else if (chosen) cls = "border-rose-400 bg-rose-50 text-rose-950";
                    } else if (chosen) {
                      cls = "border-navy-900 bg-soft-blue-100 text-navy-950 font-semibold";
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setMcqPicks((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2 ${cls}`}
                      >
                        <span className="font-mono font-bold shrink-0">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* True/False */}
              {q.type === "true-false" && (
                <div className="flex gap-2.5">
                  {[true, false].map((val) => {
                    const chosen = boolPicks[q.id] === val;
                    const isAnswer = q.correctBoolean === val;
                    let cls = "border-slate-200 bg-white text-slate-700";
                    if (submitted) {
                      if (isAnswer) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                      else if (chosen) cls = "border-rose-400 bg-rose-50 text-rose-950";
                    } else if (chosen) {
                      cls = "border-navy-900 bg-soft-blue-100 text-navy-950 font-semibold";
                    }
                    return (
                      <button
                        key={String(val)}
                        type="button"
                        onClick={() => setBoolPicks((p) => ({ ...p, [q.id]: val }))}
                        className={`px-5 py-2 rounded-lg border text-xs sm:text-sm transition-colors ${cls}`}
                      >
                        {val ? "True" : "False"}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Fill in the blank */}
              {q.type === "fill-blank" && (
                <div className="space-y-1.5">
                  <input
                    type="text"
                    value={textInputs[q.id] ?? ""}
                    onChange={(e) =>
                      setTextInputs((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    placeholder="Type the missing word or Python/Java identifier..."
                    className="w-full sm:w-96 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-sm font-mono focus:border-teal-600 focus:outline-none"
                  />
                  {submitted && (
                    <div className="text-xs text-emerald-800 font-medium">
                      Accepted answer(s): {(q.acceptableAnswers ?? []).join(" / ")}
                    </div>
                  )}
                </div>
              )}

              {/* Match the following */}
              {q.type === "match" && q.matchPairs && (
                <div className="space-y-2">
                  {q.matchPairs.map((pair, pIdx) => {
                    const selected = matchPicks[q.id]?.[pIdx] ?? "";
                    const rightOk = submitted && selected === pair.right;
                    return (
                      <div
                        key={pIdx}
                        className="grid grid-cols-1 md:grid-cols-2 gap-2 items-center rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs"
                      >
                        <div className="font-semibold text-navy-900">{pair.left}</div>
                        <select
                          value={selected}
                          onChange={(e) =>
                            setMatchPicks((prev) => ({
                              ...prev,
                              [q.id]: {
                                ...(prev[q.id] ?? {}),
                                [pIdx]: e.target.value,
                              },
                            }))
                          }
                          className={`rounded-md border px-2.5 py-1.5 text-xs bg-white ${
                            submitted
                              ? rightOk
                                ? "border-emerald-500 text-emerald-900"
                                : "border-rose-400 text-rose-900"
                              : "border-slate-300"
                          }`}
                        >
                          <option value="">-- Select match --</option>
                          {rightPool.map((opt, rIdx) => (
                            <option key={rIdx} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Short Answer / Conceptual */}
              {(q.type === "short-answer" || q.type === "conceptual") && (
                <div className="space-y-2">
                  <textarea
                    value={textInputs[q.id] ?? ""}
                    onChange={(e) =>
                      setTextInputs((p) => ({ ...p, [q.id]: e.target.value }))
                    }
                    rows={3}
                    placeholder="Draft your explanation, then click Check Answers to compare against the model answer..."
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white p-3 text-xs sm:text-sm focus:border-teal-600 focus:outline-none"
                  />
                  {q.keywords && q.keywords.length > 0 && submitted && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="text-slate-500 font-semibold">Key concepts to include:</span>
                      {q.keywords.map((kw) => {
                        const hit = (textInputs[q.id] ?? "")
                          .toLowerCase()
                          .includes(kw.toLowerCase());
                        return (
                          <span
                            key={kw}
                            className={`px-2 py-0.5 rounded border ${
                              hit
                                ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                                : "bg-slate-100 border-slate-200 text-slate-600"
                            }`}
                          >
                            {kw}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Hint toggle */}
              {q.hint && (
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setHintsOpen((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:underline"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    {hintsOpen[q.id] ? "Hide Hint" : "Show Hint"}
                  </button>
                  {hintsOpen[q.id] && (
                    <p className="mt-1.5 text-xs text-amber-950 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      {q.hint}
                    </p>
                  )}
                </div>
              )}

              {/* Explanation / Sample Answer after submission */}
              {submitted && (
                <div
                  className={`rounded-lg p-3.5 text-xs leading-relaxed border ${
                    autoStatus === true
                      ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                      : autoStatus === false
                      ? "bg-rose-50/70 border-rose-200 text-rose-950"
                      : "bg-soft-blue-50 border-soft-blue-200 text-navy-950"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    {autoStatus === true ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correct!
                      </>
                    ) : autoStatus === false ? (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600" /> Review Explanation
                      </>
                    ) : (
                      "Self-Check Model Explanation"
                    )}
                  </div>
                  <p>{q.explanation}</p>
                  {q.sampleAnswer && (
                    <p className="mt-2 pt-2 border-t border-slate-200/70">
                      <strong>Sample Answer: </strong>
                      {q.sampleAnswer}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent Local Quiz Attempts */}
      {hydrated && progress.quizAttempts.length > 0 && (
        <div className="subtle-card p-5 space-y-3">
          <h3 className="text-sm font-bold text-navy-950">
            Recent Local Quiz Attempts (This Browser Only)
          </h3>
          <div className="overflow-x-auto clean-scroll rounded-lg border border-slate-200">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 text-navy-950">
                <tr>
                  <th className="px-3 py-2 font-semibold">Assessment Scope</th>
                  <th className="px-3 py-2 font-semibold">Score</th>
                  <th className="px-3 py-2 font-semibold">Percentage</th>
                  <th className="px-3 py-2 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {progress.quizAttempts.slice(0, 8).map((att, i) => (
                  <tr key={i}>
                    <td className="px-3 py-2 font-medium text-navy-900">{att.label}</td>
                    <td className="px-3 py-2 font-mono">
                      {att.score}/{att.total}
                    </td>
                    <td className="px-3 py-2 font-mono font-bold text-teal-700">
                      {att.percentage}%
                    </td>
                    <td className="px-3 py-2 text-slate-500">
                      {new Date(att.attemptedAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
