"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Info,
  RotateCcw,
  Trash2,
  Trophy,
} from "lucide-react";
import type { PracticalExperiment, TopicContent, UnitMeta } from "@/types/nlp";
import { TOTAL_EXPERIMENTS, TOTAL_TOPICS } from "@/lib/constants";
import { useLearningProgress } from "@/hooks/useLearningProgress";

export function DashboardClient({
  units,
  topics,
  experiments,
}: {
  units: UnitMeta[];
  topics: TopicContent[];
  experiments: PracticalExperiment[];
}) {
  const { progress, hydrated, resetAllProgress } = useLearningProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const viewedTopicsCount = hydrated ? progress.viewedTopics.length : 0;
  const completedTopicsCount = hydrated ? progress.completedTopics.length : 0;
  const exploredExpCount = hydrated ? progress.exploredExperiments.length : 0;
  const completedExpCount = hydrated ? progress.completedExperiments.length : 0;
  const completedChallengesCount = hydrated ? progress.challengeCompleted.length : 0;
  const quizCount = hydrated ? progress.quizAttempts.length : 0;

  const overallPct = Math.round((completedTopicsCount / TOTAL_TOPICS) * 100);
  const avgQuizPct =
    hydrated && progress.quizAttempts.length > 0
      ? Math.round(
          progress.quizAttempts.reduce((acc, q) => acc + q.percentage, 0) /
            progress.quizAttempts.length
        )
      : null;

  const unitsCompleted = units.filter((u) => {
    const unitTopics = topics.filter((t) => t.unitId === u.id);
    return (
      hydrated &&
      unitTopics.length > 0 &&
      unitTopics.every((t) => progress.completedTopics.includes(t.id))
    );
  }).length;

  const handleConfirmReset = () => {
    resetAllProgress();
    setConfirmReset(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-medium">
            Local Student Dashboard • Instant Access (No Login)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Your Experiential NLP Progress
          </h1>
          <p className="text-sm text-sky-100/90 max-w-2xl">
            Track completed topics, lab experiments, programming challenges, and practice quiz attempts. Resume right where you left off.
          </p>
        </div>

        <div className="rounded-xl bg-white/10 border border-white/15 p-4 min-w-[200px] text-center">
          <div className="text-xs text-sky-200 uppercase tracking-wider font-semibold">
            Overall Mastery
          </div>
          <div className="text-3xl font-extrabold font-mono text-teal-300 mt-1">
            {overallPct}%
          </div>
          <div className="text-xs text-slate-200 mt-0.5">
            {completedTopicsCount} of {TOTAL_TOPICS} syllabus topics
          </div>
        </div>
      </header>

      {/* Browser-Only Notice */}
      <div className="rounded-xl border border-sky-200 bg-soft-blue-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-navy-950">
        <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
        <div>
          <strong>Browser-Local Storage Notice: </strong>
          All learning progress, notes, and quiz scores are stored locally in <strong>this browser&apos;s</strong>{" "}
          <code className="font-mono bg-white px-1 rounded">localStorage</code> only. This data is device- and browser-specific, does not sync across devices, requires no account, and is not submitted for university grading.
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
        <StatCard
          icon={<BookOpen className="w-4 h-4 text-navy-800" />}
          label="Units Completed"
          value={`${unitsCompleted} / 4`}
        />
        <StatCard
          icon={<CheckCircle2 className="w-4 h-4 text-teal-700" />}
          label="Topics Completed"
          value={`${completedTopicsCount} / ${TOTAL_TOPICS}`}
        />
        <StatCard
          icon={<Compass className="w-4 h-4 text-sky-700" />}
          label="Topics Viewed"
          value={`${viewedTopicsCount} / ${TOTAL_TOPICS}`}
        />
        <StatCard
          icon={<FlaskConical className="w-4 h-4 text-indigo-700" />}
          label="Labs Explored"
          value={`${exploredExpCount} / ${TOTAL_EXPERIMENTS}`}
        />
        <StatCard
          icon={<Trophy className="w-4 h-4 text-amber-600" />}
          label="Challenges Done"
          value={`${completedChallengesCount}`}
        />
        <StatCard
          icon={<ClipboardCheck className="w-4 h-4 text-emerald-700" />}
          label="Quiz Avg (Local)"
          value={avgQuizPct !== null ? `${avgQuizPct}% (${quizCount})` : `${quizCount} runs`}
        />
      </div>

      {/* Unit-wise Roadmap Progress */}
      <section className="subtle-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-navy-950">Course Learning Roadmap Progress</h2>
            <p className="text-xs text-slate-600">
              Monitor your coverage across all four B24EA0602 theory units &amp; B24EA0604 lab experiments
            </p>
          </div>
          <Link
            href="/roadmap/"
            className="text-xs font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
          >
            Full Learning Roadmap <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {units.map((u) => {
            const uTopics = topics.filter((t) => t.unitId === u.id);
            const done = hydrated
              ? uTopics.filter((t) => progress.completedTopics.includes(t.id)).length
              : 0;
            const viewed = hydrated
              ? uTopics.filter((t) => progress.viewedTopics.includes(t.id)).length
              : 0;
            const pct = Math.round((done / (uTopics.length || 1)) * 100);
            const nextPending =
              uTopics.find((t) => !hydrated || !progress.completedTopics.includes(t.id)) ??
              uTopics[0];

            return (
              <div key={u.id} className="rounded-xl border border-slate-200 p-4 space-y-3 bg-slate-50/50">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono font-bold text-teal-700">
                      Unit {u.number} • {u.hours}
                    </div>
                    <h3 className="text-sm font-bold text-navy-950 mt-0.5">
                      {u.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-navy-900 bg-white border border-slate-200 px-2 py-0.5 rounded">
                    {pct}%
                  </span>
                </div>

                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-navy-800 to-teal-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600">
                    {done}/{uTopics.length} completed • {viewed} viewed
                  </span>
                  {nextPending && (
                    <Link
                      href={`/course/${u.id}/${nextPending.slug}/`}
                      className="font-semibold text-navy-900 hover:text-teal-700 inline-flex items-center gap-1"
                    >
                      {done === 0 ? "Start Unit" : "Continue"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lab Experiments + Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="subtle-card p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              Practical Laboratory ({completedExpCount}/10 Completed)
            </h2>
            <Link href="/laboratory/" className="text-xs font-semibold text-teal-700 hover:underline">
              Open Lab
            </Link>
          </div>
          <div className="space-y-1.5 max-h-72 overflow-y-auto clean-scroll pr-1">
            {experiments.map((exp) => {
              const done = hydrated && progress.completedExperiments.includes(exp.id);
              const explored = hydrated && progress.exploredExperiments.includes(exp.id);
              return (
                <Link
                  key={exp.id}
                  href={`/laboratory/${exp.slug}/`}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-slate-200 hover:border-teal-400 bg-white text-xs transition-colors"
                >
                  <span className="font-medium text-navy-950 truncate">
                    Exp {exp.number}: {exp.shortTitle}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-semibold shrink-0 ${
                      done
                        ? "bg-teal-50 text-teal-800 border border-teal-200"
                        : explored
                        ? "bg-sky-50 text-sky-800 border border-sky-200"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {done ? "Completed" : explored ? "Explored" : "Pending"}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="subtle-card p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-950">
              Local Quiz History
            </h2>
            <Link href="/assessments/" className="text-xs font-semibold text-teal-700 hover:underline">
              Take Quiz
            </Link>
          </div>
          {hydrated && progress.quizAttempts.length > 0 ? (
            <div className="space-y-2 max-h-72 overflow-y-auto clean-scroll pr-1">
              {progress.quizAttempts.slice(0, 10).map((att, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs"
                >
                  <div>
                    <div className="font-semibold text-navy-900">{att.label}</div>
                    <div className="text-[11px] text-slate-500">
                      {new Date(att.attemptedAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="font-bold text-teal-700">{att.percentage}%</div>
                    <div className="text-[11px] text-slate-500">
                      {att.score}/{att.total}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 space-y-2">
              <p>No local self-assessment attempts recorded in this browser yet.</p>
              <Link
                href="/assessments/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 text-white font-semibold"
              >
                Start a Practice Quiz <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </section>
      </div>

      {/* Reset & Clear Local Data Controls */}
      <section className="subtle-card p-5 sm:p-6 border-rose-200/80 bg-rose-50/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-navy-950 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              Manage Local Browser Learning Data
            </h2>
            <p className="text-xs text-slate-600 max-w-2xl">
              Reset your topic progress, lab completion markers, saved reflexive notes, and quiz scores stored inside this browser&apos;s localStorage.
            </p>
          </div>
          {!confirmReset ? (
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Progress
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Local Learning Data
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-rose-800">Confirm clear?</span>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Yes, Clear All
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="subtle-card p-4 space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-500">{label}</span>
        {icon}
      </div>
      <div className="text-lg font-extrabold font-mono text-navy-950">{value}</div>
    </div>
  );
}
