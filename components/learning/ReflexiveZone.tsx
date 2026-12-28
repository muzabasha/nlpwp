"use client";

import React, { useState } from "react";
import { Eye, HelpCircle, Lightbulb, MessageSquare } from "lucide-react";
import type { ReflexiveQuestion } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";

export function ReflexiveZone({ questions }: { questions: ReflexiveQuestion[] }) {
  const { progress, saveReflexiveNote, hydrated } = useLearningProgress();
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [answersOpen, setAnswersOpen] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-xs text-slate-600 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
        <HelpCircle className="w-4 h-4 text-teal-700 shrink-0" />
        <span>
          Pause and write your own thoughts before revealing hints or sample answers. Notes save only in this browser.
        </span>
      </div>

      {questions.map((q, idx) => {
        const note = hydrated ? progress.reflexiveNotes[q.id] ?? "" : "";
        const hintVisible = hintsOpen[q.id] ?? false;
        const answerVisible = answersOpen[q.id] ?? false;

        return (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-soft-blue-100 text-navy-900 border border-soft-blue-200 shrink-0 mt-0.5">
                Q{idx + 1}
              </span>
              <p className="text-sm font-semibold text-navy-950 leading-relaxed">
                {q.question}
              </p>
            </div>

            <textarea
              value={note}
              onChange={(e) => saveReflexiveNote(q.id, e.target.value)}
              placeholder="Write your independent reasoning here (saved locally in this browser)..."
              rows={3}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none transition-colors"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setHintsOpen((prev) => ({ ...prev, [q.id]: !hintVisible }))
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-medium transition-colors"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {hintVisible ? "Hide Hint" : "Reveal Hint"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setAnswersOpen((prev) => ({ ...prev, [q.id]: !answerVisible }))
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-navy-200 bg-soft-blue-50 hover:bg-soft-blue-100 text-navy-900 text-xs font-medium transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                {answerVisible ? "Hide Explanation & Sample" : "Reveal Explanation & Sample"}
              </button>
            </div>

            {hintVisible && (
              <div className="rounded-lg bg-amber-50/70 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
                <strong className="font-semibold">Hint: </strong>
                {q.hint}
              </div>
            )}

            {answerVisible && (
              <div className="rounded-lg bg-soft-blue-50 border border-soft-blue-200 p-3.5 space-y-2 text-xs leading-relaxed">
                <div className="text-navy-900">
                  <strong className="font-semibold">Explanation: </strong>
                  {q.explanation}
                </div>
                <div className="pt-2 border-t border-soft-blue-200 flex items-start gap-2 text-slate-800">
                  <MessageSquare className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold text-teal-800">Sample Answer: </strong>
                    {q.sampleAnswer}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
