import { Trophy } from "lucide-react";
import { allExperiments, allTopics } from "@/lib/content";
import {
  ChallengesClient,
  type ChallengeEntry,
} from "@/components/challenges/ChallengesClient";

export default function ChallengesPage() {
  const unitLabels: Record<string, string> = {
    "unit-1": "Unit 1",
    "unit-2": "Unit 2",
    "unit-3": "Unit 3",
    "unit-4": "Unit 4",
  };

  const entries: ChallengeEntry[] = [
    ...allTopics.map((t) => ({
      sourceLabel: `${unitLabels[t.unitId]} • ${t.title}`,
      sourceHref: `/course/${t.unitId}/${t.slug}/#sec-8`,
      unitOrLab: unitLabels[t.unitId] ?? "Unit",
      challenge: t.challenge,
    })),
    ...allExperiments.map((e) => ({
      sourceLabel: `Lab Exp ${e.number} • ${e.shortTitle}`,
      sourceHref: `/laboratory/${e.slug}/`,
      unitOrLab: "Virtual Lab",
      challenge: e.challenge,
    })),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-200">
          <Trophy className="w-4 h-4" />
          Open-Ended Problem Solving • {entries.length} Programming Challenges
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Open-Ended Programming Challenges
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          Go beyond textbook recipes. Solve realistic Python and Java NLP engineering tasks with explicit constraints, inputs, hints, evaluation criteria, and sample solutions.
        </p>
      </header>

      <ChallengesClient entries={entries} />
    </div>
  );
}
