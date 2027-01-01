"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FlaskConical } from "lucide-react";
import type { PracticalExperiment, TopicContent, UnitMeta } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { BloomBadge, COBadge, TrackBadge } from "./Badges";
import { PdfOverviewViewer } from "./PdfOverviewViewer";

const CONNECTED_STORY_JUMPS = [
  { label: "Intro (p.1)", page: 1 },
  { label: "Story Map (p.4)", page: 4 },
  { label: "Unit 1 (p.5)", page: 5 },
  { label: "Unit 2 (p.25)", page: 25 },
  { label: "Unit 3 (p.39)", page: 39 },
  { label: "Unit 4 (p.53)", page: 53 },
  { label: "Summary (p.60)", page: 60 },
];

const UNIT_START_PAGE: Record<string, number> = {
  "unit-1": 5,
  "unit-2": 25,
  "unit-3": 39,
  "unit-4": 53,
};

export function UnitOverviewView({
  unit,
  topics,
  relatedExperiments,
}: {
  unit: UnitMeta;
  topics: TopicContent[];
  relatedExperiments: PracticalExperiment[];
}) {
  const { progress, hydrated } = useLearningProgress();
  const completedCount = hydrated
    ? topics.filter((t) => progress.completedTopics.includes(t.id)).length
    : 0;
  const pct = Math.round((completedCount / (topics.length || 1)) * 100);

  const pythonTopics = topics.filter((t) => t.track !== "java-oop");
  const javaTopics = topics.filter((t) => t.track === "java-oop");

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-teal-400/20 border border-teal-300/30 text-teal-200 text-xs font-mono font-semibold">
            Unit {unit.number} of 4
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-sky-100 text-xs">
            {unit.hours}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-sky-100 text-xs">
            {topics.length} dedicated topics
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
          {unit.title}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-sky-100/90 max-w-3xl leading-relaxed">
          {unit.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {unit.coMapping.map((co) => (
            <span
              key={co}
              className="px-2.5 py-0.5 rounded bg-white/15 border border-white/20 text-xs font-mono"
            >
              {co}
            </span>
          ))}
          {unit.bloomLevels.map((b) => (
            <span
              key={b}
              className="px-2.5 py-0.5 rounded bg-teal-500/20 border border-teal-300/30 text-teal-100 text-xs"
            >
              {b}
            </span>
          ))}
        </div>

        {/* Unit Progress Bar */}
        <div className="mt-6 pt-5 border-t border-white/15 max-w-md">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-sky-200">Your Local Unit Progress</span>
            <span className="font-mono text-teal-300 font-semibold">
              {completedCount}/{topics.length} ({pct}%)
            </span>
          </div>
          <div className="h-2 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-400 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Connected Story PDF Deck for this Unit */}
      <PdfOverviewViewer
        src="/docs/NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
        filename="NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
        eyebrow={`Unit ${unit.number} Connected Story Slides (62-Page PDF • 1.0 MB)`}
        title="One Connected Story: The Intelligent Campus Library"
        description={`Follow every Unit ${unit.number} topic through one continuous narrative — from raw student requests to intelligent library understanding — with Input → Illustration → Output traces and mathematical models.`}
        totalPages={62}
        initialPage={UNIT_START_PAGE[unit.id] ?? 1}
        quickJumps={CONNECTED_STORY_JUMPS}
      />

      {/* Topic Grid */}
      {javaTopics.length > 0 ? (
        <div className="space-y-8">
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-navy-950">
                Part A — Raw Text Processing (Python & NLTK)
              </h2>
              <p className="text-sm text-slate-600">
                Topics 1–{pythonTopics.length}: web/disk I/O, strings, Unicode, regular expressions, normalization, regex tokenization, segmentation, and formatting.
              </p>
            </div>
            <TopicGrid unitId={unit.id} topics={pythonTopics} progress={progress} hydrated={hydrated} />
          </section>

          <section className="space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <h2 className="text-lg font-bold text-navy-950">
                Part B — Object-Oriented Programming (Java-Specific Track)
              </h2>
              <p className="text-sm text-slate-700 mt-0.5">
                Topics {pythonTopics.length + 1}–{topics.length}: Java-specific OOP constructs (classes, constructors, static members, packages, nested classes, Javadoc, interfaces, default/static/private methods, lambdas, method references, local & anonymous classes) explained separately from Python.
              </p>
            </div>
            <TopicGrid unitId={unit.id} topics={javaTopics} progress={progress} hydrated={hydrated} />
          </section>
        </div>
      ) : (
        <div className="space-y-8">
          {Array.from(new Set(topics.map((t) => t.moduleTitle || `All ${topics.length} Topic Learning Modules`))).map((modTitle) => {
            const modTopics = topics.filter((t) => (t.moduleTitle || `All ${topics.length} Topic Learning Modules`) === modTitle);
            return (
              <section key={modTitle} className="space-y-4">
                <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
                  <span>{modTitle}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-soft-blue-50 border border-soft-blue-200 text-navy-900">
                    {modTopics.length} topics
                  </span>
                </h2>
                <TopicGrid unitId={unit.id} topics={modTopics} progress={progress} hydrated={hydrated} />
              </section>
            );
          })}
        </div>
      )}

      {/* Related Practicals */}
      {relatedExperiments.length > 0 && (
        <section className="subtle-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-teal-700" />
            <h2 className="text-lg font-bold text-navy-950">
              Linked Virtual Laboratory Experiments
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {relatedExperiments.map((exp) => (
              <Link
                key={exp.id}
                href={`/laboratory/${exp.slug}/`}
                className="subtle-card subtle-card-hover p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-mono font-semibold text-teal-700">
                    Experiment {exp.number} • {exp.difficulty}
                  </div>
                  <div className="text-sm font-bold text-navy-950 mt-0.5">
                    {exp.title}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-teal-600 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function TopicGrid({
  unitId,
  topics,
  progress,
  hydrated,
}: {
  unitId: string;
  topics: TopicContent[];
  progress: { completedTopics: string[]; viewedTopics: string[] };
  hydrated: boolean;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {topics.map((topic) => {
        const done = hydrated && progress.completedTopics.includes(topic.id);
        const viewed = hydrated && progress.viewedTopics.includes(topic.id);
        return (
          <Link
            key={topic.id}
            href={`/course/${unitId}/${topic.slug}/`}
            className="subtle-card subtle-card-hover p-5 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-navy-800 bg-soft-blue-100 px-2 py-0.5 rounded">
                  Topic {String(topic.order).padStart(2, "0")}
                </span>
                {done ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                  </span>
                ) : viewed ? (
                  <span className="text-[11px] font-medium text-sky-700">Viewed</span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="w-3 h-3" /> {topic.estimatedMinutes}m
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-navy-950 leading-snug">
                {topic.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                {topic.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-1.5">
                {topic.coMapping.map((co) => (
                  <COBadge key={co} co={co} />
                ))}
                <BloomBadge level={topic.bloomLevel} />
                {topic.track === "java-oop" && <TrackBadge track="java-oop" />}
              </div>
              <ArrowRight className="w-4 h-4 text-teal-600 shrink-0" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
