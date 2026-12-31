"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  GitBranch,
  MessageSquare,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import type { OpenEndedProject, UnitId } from "@/types/nlp";
import { BloomBadge, COBadge } from "@/components/learning/Badges";

type UnitFilter = "all" | UnitId;
type BloomFilter = "all" | "Analyze" | "Evaluate" | "Create";

export function ProjectsClient({
  projects,
}: {
  projects: OpenEndedProject[];
}) {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>("all");
  const [bloomFilter, setBloomFilter] = useState<BloomFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (unitFilter !== "all" && p.unitId !== unitFilter) return false;
      if (bloomFilter !== "all" && p.bloomLevel !== bloomFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.objective.toLowerCase().includes(q) ||
        `p${String(p.number).padStart(2, "0")}`.includes(q)
      );
    });
  }, [projects, unitFilter, bloomFilter, query]);

  return (
    <div className="space-y-8">
      {/* Individual Assignment Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
        <Award className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold">
            Individual Open-Ended Project • Counted Toward Assignment Marks (CIE)
          </div>
          <p className="leading-relaxed">
            Each student must select or be assigned{" "}
            <strong>one unique individual project (P01–P60)</strong>. Solutions
            must be pushed to your personal GitHub repository and presented
            during the <strong>last 10 minutes of class</strong> (Flipped
            Classroom peer discussion).
          </p>
        </div>
      </div>

      {/* GitHub Submission & Flipped Classroom Protocol */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* GitHub Push Instructions */}
        <section className="rounded-2xl border border-navy-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-navy-950">
            <GitBranch className="w-5 h-5 text-teal-700" />
            <h2 className="text-base sm:text-lg font-extrabold">
              1. GitHub Submission Instructions
            </h2>
          </div>
          <ol className="space-y-2 text-xs sm:text-sm text-slate-700 list-decimal pl-5">
            <li>
              Create a public repository named{" "}
              <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-navy-900">
                nlp-project-PXX-&lt;USN&gt;
              </code>{" "}
              (e.g., <code className="font-mono">nlp-project-P01-R24CS001</code>).
            </li>
            <li>
              Include <code className="font-mono">notebook.ipynb</code> (or{" "}
              <code className="font-mono">src/</code>),{" "}
              <code className="font-mono">data/sample.txt</code>,{" "}
              <code className="font-mono">requirements.txt</code>, and a clear{" "}
              <code className="font-mono">README.md</code> (Objective, Approach,
              Metrics, Sample Output).
            </li>
            <li>
              Verify your code runs end-to-end without hardcoded local file
              paths before pushing.
            </li>
          </ol>
          <pre className="rounded-xl bg-navy-950 text-teal-200 p-3.5 text-[11px] sm:text-xs font-mono overflow-x-auto clean-scroll leading-relaxed">
            <code>{`git init
git add .
git commit -m "Complete NLP Individual Project PXX"
git branch -M main
git remote add origin https://github.com/<username>/nlp-project-PXX-<USN>.git
git push -u origin main`}</code>
          </pre>
        </section>

        {/* Flipped Classroom Last-10-Min Discussion */}
        <section className="rounded-2xl border border-teal-200 bg-teal-50/50 p-5 sm:p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-navy-950">
            <Users className="w-5 h-5 text-teal-700" />
            <h2 className="text-base sm:text-lg font-extrabold">
              2. Flipped Classroom: Last 10 Minutes Protocol
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            To encourage active peer-to-peer learning and technical
            communication, the <strong>final 10 minutes</strong> of each class
            are dedicated to student project demos &amp; discussions:
          </p>
          <div className="space-y-2.5">
            <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs">
              <div className="font-bold text-teal-800">
                Minutes 0–3 • Problem, Dataset &amp; Demo
              </div>
              <p className="text-slate-700 mt-0.5">
                State your project objective, show your GitHub README/notebook,
                and run one live input-output example.
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs">
              <div className="font-bold text-teal-800">
                Minutes 3–6 • Metrics &amp; Edge-Case Debugging
              </div>
              <p className="text-slate-700 mt-0.5">
                Share one baseline metric, one failure case you discovered, and
                how your improved pipeline resolved it.
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs">
              <div className="font-bold text-teal-800 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Minutes 6–10 • Peer Q&amp;A &amp; Rubric Feedback
              </div>
              <p className="text-slate-700 mt-0.5">
                Classmates ask 2 technical questions; presenter reflects on
                trade-offs for assignment viva readiness.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Filters & Search */}
      <div className="subtle-card p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-end">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Filter by Unit
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: "All (60)" },
                  { id: "unit-1", label: "Unit 1 (15)" },
                  { id: "unit-2", label: "Unit 2 (15)" },
                  { id: "unit-3", label: "Unit 3 (15)" },
                  { id: "unit-4", label: "Unit 4 (15)" },
                ] as { id: UnitFilter; label: string }[]
              ).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUnitFilter(u.id)}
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
              Filter by Bloom&apos;s Level
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["all", "Analyze", "Evaluate", "Create"] as BloomFilter[]).map(
                (b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBloomFilter(b)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      bloomFilter === b
                        ? "bg-teal-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-teal-50"
                    }`}
                  >
                    {b === "all" ? "All Levels" : b}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="project-search"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2"
            >
              Search by ID, Domain, or Keyword
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="project-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. P14, Healthcare, NER, BM25..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-500">
          Showing <strong>{filtered.length}</strong> of{" "}
          <strong>{projects.length}</strong> individual open-ended projects
        </div>
      </div>

      {/* 60 Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 flex flex-col justify-between gap-4 hover:border-teal-300 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-navy-900 text-white">
                    P{String(proj.number).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-soft-blue-100 text-navy-900">
                    {proj.unitId.toUpperCase()}
                  </span>
                  <COBadge co={proj.co} />
                  <BloomBadge level={proj.bloomLevel} />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  {proj.domain}
                </span>
              </div>

              <h3 className="text-base font-bold text-navy-950 leading-snug">
                {proj.title}
              </h3>

              <div className="rounded-lg bg-slate-50 border border-slate-100 p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                  <Target className="w-3.5 h-3.5 text-teal-700" />
                  Objective
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {proj.objective}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 mb-1">
                  Expected Outcomes
                </div>
                <ul className="space-y-1 text-xs text-slate-700">
                  {proj.outcomes.map((o, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                  Student Guidelines
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-700">
                  {proj.guidelines.map((g, i) => (
                    <li key={i} className="leading-relaxed">
                      {g}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                Deliverables:
              </span>
              {proj.deliverables.map((d, i) => (
                <span
                  key={i}
                  className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium"
                >
                  {d}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
