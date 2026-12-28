"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Trophy } from "lucide-react";
import type { OpenEndedChallenge } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { ChallengeCard } from "@/components/learning/ChallengeCard";

export interface ChallengeEntry {
  sourceLabel: string;
  sourceHref: string;
  unitOrLab: string;
  challenge: OpenEndedChallenge;
}

export function ChallengesClient({ entries }: { entries: ChallengeEntry[] }) {
  const { progress, hydrated } = useLearningProgress();
  const [filterScope, setFilterScope] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.challenge.id ?? "");

  const filtered = useMemo(() => {
    return entries.filter((e) => {
      if (filterScope !== "all" && e.unitOrLab !== filterScope) return false;
      if (difficultyFilter !== "all" && e.challenge.difficulty !== difficultyFilter)
        return false;
      return true;
    });
  }, [entries, filterScope, difficultyFilter]);

  const activeEntry =
    filtered.find((e) => e.challenge.id === selectedId) ?? filtered[0] ?? null;

  const doneCount = hydrated
    ? entries.filter((e) => progress.challengeCompleted.includes(e.challenge.id)).length
    : 0;

  return (
    <div className="space-y-6">
      <div className="subtle-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {["all", "Unit 1", "Unit 2", "Unit 3", "Unit 4", "Virtual Lab"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilterScope(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                filterScope === s
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-soft-blue-100"
              }`}
            >
              {s === "all" ? `All (${entries.length})` : s}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["all", "Beginner", "Intermediate", "Advanced"].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficultyFilter(d)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                difficultyFilter === d
                  ? "bg-teal-700 text-white border-teal-700"
                  : "bg-white text-slate-600 border-slate-200"
              }`}
            >
              {d === "all" ? "Any Difficulty" : d}
            </button>
          ))}
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
            <Trophy className="w-3.5 h-3.5" />
            {doneCount}/{entries.length} done
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
        <div className="subtle-card p-3 max-h-[620px] overflow-y-auto clean-scroll space-y-1">
          {filtered.map((entry) => {
            const active = activeEntry?.challenge.id === entry.challenge.id;
            const done =
              hydrated && progress.challengeCompleted.includes(entry.challenge.id);
            return (
              <button
                key={entry.challenge.id}
                type="button"
                onClick={() => setSelectedId(entry.challenge.id)}
                className={`w-full text-left p-2.5 rounded-lg border transition-colors ${
                  active
                    ? "bg-soft-blue-100 border-soft-blue-300 text-navy-950"
                    : "bg-white border-transparent hover:bg-slate-50 text-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-teal-700 font-semibold">
                  <span>{entry.unitOrLab} • {entry.challenge.difficulty}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />}
                </div>
                <div className="text-xs font-bold text-navy-950 mt-0.5 line-clamp-2">
                  {entry.challenge.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-4 min-w-0">
          {activeEntry ? (
            <>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
                <span>
                  Linked module: <strong className="text-navy-900">{activeEntry.sourceLabel}</strong>
                </span>
                <Link
                  href={activeEntry.sourceHref}
                  className="font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
                >
                  Open Module <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <ChallengeCard challenge={activeEntry.challenge} />
            </>
          ) : (
            <div className="subtle-card p-8 text-center text-sm text-slate-500">
              No challenges match the selected filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
