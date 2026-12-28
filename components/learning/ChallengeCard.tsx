"use client";

import React, { useState } from "react";
import { CheckCircle2, Code2, Eye, Lightbulb, Trophy } from "lucide-react";
import type { OpenEndedChallenge } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";

export function ChallengeCard({ challenge }: { challenge: OpenEndedChallenge }) {
  const { progress, toggleChallengeCompleted, hydrated } = useLearningProgress();
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const done = hydrated && progress.challengeCompleted.includes(challenge.id);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-navy-900 to-navy-800 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Trophy className="w-4 h-4 text-amber-300 shrink-0" />
          <div>
            <div className="text-sm font-bold leading-snug">{challenge.title}</div>
            <div className="text-[11px] text-sky-200 flex items-center gap-2">
              <span>{challenge.difficulty}</span>
              <span>•</span>
              <span className="uppercase font-mono">{challenge.language}</span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleChallengeCompleted(challenge.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            done
              ? "bg-teal-500 text-white"
              : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {done ? "Marked Completed" : "Mark Complete"}
        </button>
      </div>

      <div className="p-4 sm:p-5 space-y-4 text-sm">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Problem Statement
          </h4>
          <p className="text-slate-800 leading-relaxed">{challenge.problem}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Sample Input
            </div>
            <pre className="text-xs font-mono text-slate-800 whitespace-pre-wrap break-words">
              {challenge.input}
            </pre>
          </div>
          <div className="rounded-lg bg-emerald-50/50 border border-emerald-200 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 mb-1">
              Expected Output
            </div>
            <pre className="text-xs font-mono text-emerald-950 whitespace-pre-wrap break-words">
              {challenge.expectedOutput}
            </pre>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <h4 className="font-semibold text-navy-900 mb-1.5">Constraints</h4>
            <ul className="space-y-1 text-slate-700 list-disc pl-4">
              {challenge.constraints.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-navy-900 mb-1.5">Evaluation Criteria</h4>
            <ul className="space-y-1 text-slate-700 list-disc pl-4">
              {challenge.evaluationCriteria.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowHints((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-medium transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {showHints ? "Hide Hints" : `Show Hints (${challenge.hints.length})`}
          </button>
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-navy-200 bg-soft-blue-50 hover:bg-soft-blue-100 text-navy-900 text-xs font-medium transition-colors"
          >
            {showSolution ? <Eye className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
            {showSolution ? "Hide Sample Solution" : "Reveal Sample Solution"}
          </button>
        </div>

        {showHints && (
          <div className="rounded-lg bg-amber-50/70 border border-amber-200 p-3.5 text-xs text-amber-950">
            <ul className="list-disc pl-4 space-y-1">
              {challenge.hints.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}

        {showSolution && (
          <div className="rounded-xl overflow-hidden border border-slate-200">
            <div className="px-3.5 py-2 bg-slate-800 text-slate-200 text-[11px] font-mono uppercase">
              Reference {challenge.language} Solution (One Possible Approach)
            </div>
            <pre className="p-4 bg-slate-950 text-slate-100 text-xs leading-relaxed font-mono overflow-x-auto clean-scroll">
              <code>{challenge.sampleSolution}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
