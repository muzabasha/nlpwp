"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FlaskConical,
  Layers,
  Lightbulb,
  Maximize2,
  Minimize2,
  MonitorPlay,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Sparkles,
  Target,
} from "lucide-react";
import type { PracticalExperiment, TopicContent, UnitMeta } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { BloomBadge, COBadge, SectionHeading, TrackBadge } from "./Badges";
import { DiagramRenderer } from "./DiagramRenderer";
import { MathFormula } from "./MathFormula";
import { ProjectorModal, type ProjectorSlide } from "./ProjectorModal";
import { ReflexiveZone } from "./ReflexiveZone";
import { CodeCellViewer } from "./CodeCellViewer";
import { ChallengeCard } from "./ChallengeCard";
import { ThinkPairShare } from "./ThinkPairShare";
import { ActivityTabView } from "./ActivityTabView";

const SECTION_LINKS = [
  { id: "sec-1", label: "1. Background" },
  { id: "sec-2", label: "2. Motivation" },
  { id: "sec-3", label: "3. Problem Statement" },
  { id: "sec-4", label: "4. Reflexive Questions" },
  { id: "sec-5", label: "5. Methodology" },
  { id: "sec-6", label: "6. Real-World Apps" },
  { id: "sec-7", label: "7. Python/Colab Lab" },
  { id: "sec-8", label: "8. Open Challenge" },
  { id: "sec-9", label: "9. Reflection" },
];

export function TopicView({
  topic,
  unit,
  unitTopics,
  prevTopic,
  nextTopic,
  relatedPracticals,
}: {
  topic: TopicContent;
  unit: UnitMeta;
  unitTopics: TopicContent[];
  prevTopic: TopicContent | null;
  nextTopic: TopicContent | null;
  relatedPracticals: PracticalExperiment[];
}) {
  const { progress, hydrated, markTopicViewed, toggleTopicCompleted } =
    useLearningProgress();
  const [projectorOpen, setProjectorOpen] = useState(false);
  const [showLeftRail, setShowLeftRail] = useState(true);
  const [showRightRail, setShowRightRail] = useState(true);
  const [activeTab, setActiveTab] = useState<"lesson" | "activity">("lesson");
  const hasActivities = Boolean(topic.activities && topic.activities.length > 0);

  const gridColsClass =
    showLeftRail && showRightRail
      ? "xl:grid-cols-[240px_minmax(0,1fr)_240px]"
      : showLeftRail
        ? "xl:grid-cols-[240px_minmax(0,1fr)]"
        : showRightRail
          ? "xl:grid-cols-[minmax(0,1fr)_240px]"
          : "xl:grid-cols-1";

  const focusMode = !showLeftRail && !showRightRail;
  const toggleFocusMode = () => {
    if (focusMode) {
      setShowLeftRail(true);
      setShowRightRail(true);
    } else {
      setShowLeftRail(false);
      setShowRightRail(false);
    }
  };

  const projectorSlides: ProjectorSlide[] = [
    {
      id: "overview",
      sectionLabel: `Unit ${unit.number} • Topic ${topic.order}`,
      title: topic.title,
      content: (
        <div className="space-y-6">
          <p className="text-slate-700">{topic.subtitle}</p>
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Intuitive Analogy • {topic.analogy.title}
            </div>
            <p className="text-slate-900">
              <strong>Everyday view:</strong> {topic.analogy.everydayExample}
            </p>
            <p className="text-slate-800">
              <strong>NLP mapping:</strong> {topic.analogy.nlpMapping}
            </p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
              Learning Objectives
            </div>
            <ul className="space-y-2 list-disc pl-6 text-slate-800">
              {topic.learningObjectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "background",
      sectionLabel: "Section 1 • Background",
      title: "Background & Key Terminology",
      content: (
        <div className="space-y-6">
          <p className="text-slate-800">{topic.background.summary}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topic.background.terminology.map((term, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-bold text-navy-950">{term.term}</div>
                <div className="text-slate-700 mt-1 text-[0.9em]">{term.definition}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "motivation-problem",
      sectionLabel: "Sections 2 & 3 • Motivation & Problem",
      title: "Why It Matters & Problem Statement",
      content: (
        <div className="space-y-6">
          <div className="rounded-xl bg-soft-blue-50 border border-soft-blue-200 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Motivation
            </div>
            <p className="text-slate-800">{topic.motivation.whyItMatters}</p>
            <p className="text-slate-700 text-[0.9em]">
              <strong>Real-World Hook:</strong> {topic.motivation.realWorldHook}
            </p>
          </div>
          <div className="rounded-xl border-l-4 border-navy-900 bg-slate-50 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900">
              Problem Statement
            </div>
            <p className="font-medium text-navy-950">{topic.problemStatement.statement}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[0.85em]">
              <div>
                <strong>Inputs:</strong> {topic.problemStatement.inputs}
              </div>
              <div>
                <strong>Expected Output:</strong> {topic.problemStatement.expectedOutput}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "reflexive",
      sectionLabel: "Section 4 • Class Discussion",
      title: "Think Before Coding: Reflexive Questions",
      content: (
        <div className="space-y-4">
          {topic.reflexiveQuestions.map((rq, idx) => (
            <div key={rq.id} className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
              <div className="font-bold text-navy-950">
                Q{idx + 1}. {rq.question}
              </div>
              <div className="text-teal-800 text-[0.88em]">
                <strong>Hint:</strong> {rq.hint}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "methodology",
      sectionLabel: "Section 5 • Methodology & Math",
      title: "Algorithm & Mathematical Representation",
      content: (
        <div className="space-y-6">
          <ol className="space-y-2.5">
            {topic.methodology.algorithmSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-navy-900 text-white text-sm font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          {topic.methodology.mathRepresentation && (
            <div className="rounded-xl bg-navy-950 text-white p-6 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-teal-300">
                Mathematical Representation
              </div>
              <div className="text-sky-100 py-1">
                <MathFormula tex={topic.methodology.mathRepresentation.formula} displayMode />
              </div>
              <p className="text-slate-200 text-[0.85em]">
                {topic.methodology.mathRepresentation.explanation}
              </p>
              <div className="flex flex-wrap gap-2">
                {topic.methodology.mathRepresentation.variables.map((v, i) => (
                  <span
                    key={i}
                    className="inline-flex items-baseline gap-1.5 text-[0.8em] bg-white/10 border border-white/15 rounded-md px-2.5 py-1 text-slate-100"
                  >
                    <span className="text-teal-300 font-semibold">
                      <MathFormula tex={v.symbol} />
                    </span>
                    <span>= {v.meaning}</span>
                  </span>
                ))}
              </div>
              {topic.methodology.mathRepresentation.illustration && (
                <div className="rounded-lg bg-white/5 border border-white/10 p-3 text-[0.82em] text-slate-200">
                  <span className="font-bold text-teal-300">Illustration: </span>
                  {topic.methodology.mathRepresentation.illustration}
                </div>
              )}
              {topic.methodology.mathRepresentation.example && (
                <div className="rounded-lg bg-teal-950/60 border border-teal-500/30 p-3 text-[0.82em] text-sky-100">
                  <span className="font-bold text-amber-300">Worked Example: </span>
                  {topic.methodology.mathRepresentation.example}
                </div>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      id: "diagram-ipo",
      sectionLabel: "Section 5 • Architecture & IPO",
      title: topic.methodology.diagram.title,
      content: (
        <div className="space-y-6">
          <DiagramRenderer diagram={topic.methodology.diagram} />
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-[0.82em]">
              <thead className="bg-slate-100 text-navy-950">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Stage</th>
                  <th className="px-4 py-2.5 font-semibold">Input</th>
                  <th className="px-4 py-2.5 font-semibold">Operation</th>
                  <th className="px-4 py-2.5 font-semibold">Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {topic.methodology.ipoDemo.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2.5 font-semibold text-navy-900">{row.stage}</td>
                    <td className="px-4 py-2.5 font-mono text-slate-700">{row.input}</td>
                    <td className="px-4 py-2.5 text-slate-800">{row.operation}</td>
                    <td className="px-4 py-2.5 font-mono text-teal-800">{row.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      id: "applications",
      sectionLabel: "Section 6 • Real-World Applications",
      title: "Industry & Research Applications",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topic.realWorldApplications.map((app, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {app.domain}
              </div>
              <div className="font-bold text-navy-950">{app.application}</div>
              <div className="text-slate-700 text-[0.88em]">{app.impact}</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "code",
      sectionLabel: "Section 7 • Live Code Walkthrough",
      title: `${topic.colabImplementation.primaryLanguage === "java" ? "Java" : "Python / Colab"} Implementation`,
      content: (
        <CodeCellViewer
          cells={topic.colabImplementation.cells}
          notebookFilename={topic.colabImplementation.notebookFilename}
          primaryLanguage={topic.colabImplementation.primaryLanguage}
        />
      ),
    },
    {
      id: "challenge-discussion",
      sectionLabel: "Sections 8 & 9 • Challenge & Discussion",
      title: "In-Class Challenge & Think–Pair–Share",
      content: (
        <div className="space-y-6">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-800">
              Challenge • {topic.challenge.title} ({topic.challenge.difficulty})
            </div>
            <p className="text-slate-900">{topic.challenge.problem}</p>
            <div className="text-[0.85em] text-slate-700">
              <strong>Expected Output:</strong> {topic.challenge.expectedOutput}
            </div>
          </div>
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Think – Pair – Share
            </div>
            <p className="font-semibold text-navy-950">{topic.reflectionAndDiscussion.prompt}</p>
            <p className="text-[0.85em] text-slate-700">
              <strong>Pair Guidance:</strong> {topic.reflectionAndDiscussion.pairGuidance}
            </p>
          </div>
        </div>
      ),
    },
  ];

  useEffect(() => {
    markTopicViewed(topic.id);
  }, [topic.id, markTopicViewed]);

  const isCompleted = hydrated && progress.completedTopics.includes(topic.id);
  const completedInUnit = hydrated
    ? unitTopics.filter((t) => progress.completedTopics.includes(t.id)).length
    : 0;
  const unitPct = Math.round((completedInUnit / (unitTopics.length || 1)) * 100);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
      {/* Breadcrumb & Sidebar Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500 min-w-0">
          <Link href="/course/overview/" className="hover:text-teal-700">
            Course
          </Link>
          <span>/</span>
          <Link href={`/course/${unit.id}/`} className="hover:text-teal-700">
            Unit {unit.number}
          </Link>
          <span>/</span>
          <span className="text-navy-900 font-medium truncate">{topic.title}</span>
        </nav>

        <div className="hidden xl:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowLeftRail((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-navy-900 transition-colors"
            title={showLeftRail ? "Hide unit topics sidebar" : "Show unit topics sidebar"}
          >
            {showLeftRail ? (
              <PanelLeftClose className="w-3.5 h-3.5 text-teal-700" />
            ) : (
              <PanelLeftOpen className="w-3.5 h-3.5 text-teal-700" />
            )}
            {showLeftRail ? "Hide Topics" : "Show Topics"}
          </button>
          <button
            type="button"
            onClick={() => setShowRightRail((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-navy-900 transition-colors"
            title={showRightRail ? "Hide topic outline sidebar" : "Show topic outline sidebar"}
          >
            {showRightRail ? (
              <PanelRightClose className="w-3.5 h-3.5 text-teal-700" />
            ) : (
              <PanelRightOpen className="w-3.5 h-3.5 text-teal-700" />
            )}
            {showRightRail ? "Hide Outline" : "Show Outline"}
          </button>
          <button
            type="button"
            onClick={toggleFocusMode}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors ${
              focusMode
                ? "bg-navy-900 text-white border-navy-900"
                : "bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100"
            }`}
            title={focusMode ? "Restore sidebars" : "Hide both sidebars for full-width reading"}
          >
            {focusMode ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            {focusMode ? "Exit Focus" : "Reader Focus"}
          </button>
        </div>
      </div>

      {/* 3-Column Layout: Left unit topics | Main 9-section content | Right metadata */}
      <div className={`grid grid-cols-1 ${gridColsClass} gap-6 items-start`}>
        {/* Left Sidebar: Unit topic list */}
        {showLeftRail && (
        <aside className="hidden xl:block sticky top-20 subtle-card p-3 max-h-[calc(100vh-6rem)] overflow-y-auto clean-scroll">
          <div className="px-2 pb-2 mb-2 border-b border-slate-100">
            <Link
              href={`/course/${unit.id}/`}
              className="text-xs font-bold text-navy-950 hover:text-teal-700"
            >
              {unit.shortTitle}
            </Link>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {completedInUnit}/{unitTopics.length} completed ({unitPct}%)
            </div>
          </div>
          <ul className="space-y-0.5">
            {unitTopics.map((ut) => {
              const active = ut.slug === topic.slug;
              const done = hydrated && progress.completedTopics.includes(ut.id);
              return (
                <li key={ut.id}>
                  <Link
                    href={`/course/${unit.id}/${ut.slug}/`}
                    className={`flex items-start gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                      active
                        ? "bg-soft-blue-100 text-navy-950 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                    ) : (
                      <span className="font-mono text-[10px] text-slate-400 w-4 shrink-0 mt-0.5">
                        {String(ut.order).padStart(2, "0")}
                      </span>
                    )}
                    <span className="leading-snug">{ut.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
        )}

        {/* Main Content */}
        <article className="min-w-0 space-y-8">
          {/* Topic Hero Card */}
          <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-mono">
                  Unit {unit.number} • Topic {topic.order} of {unitTopics.length}
                </span>
                {topic.track === "java-oop" ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-semibold">
                    Java OOP Track
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-400/20 border border-teal-300/40 text-teal-200 text-[11px] font-semibold">
                    Python / NLTK
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[11px] text-sky-200">
                  <Clock className="w-3.5 h-3.5" />~{topic.estimatedMinutes} min
                </span>
              </div>
              <button
                type="button"
                onClick={() => setProjectorOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs shadow-sm transition-colors"
                title="Present this topic in full-screen projector mode for classroom teaching"
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                Present on Projector
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {topic.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-3xl">
              {topic.subtitle}
            </p>

            {/* Learning Objectives */}
            <div className="mt-5 pt-5 border-t border-white/15">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-300 mb-2">
                <Target className="w-3.5 h-3.5" />
                Learning Objectives
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-[13px] text-slate-100">
                {topic.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 mt-1.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {hasActivities && (
            <div
              role="tablist"
              aria-label="Topic View Tabs"
              className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "lesson"}
                onClick={() => setActiveTab("lesson")}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                  activeTab === "lesson"
                    ? "bg-navy-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Lesson &amp; Lab (9 Sections)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "activity"}
                onClick={() => setActiveTab("activity")}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                  activeTab === "activity"
                    ? "bg-teal-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-900"
                }`}
              >
                <Layers className="w-4 h-4" />
                Activity Tab
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                    activeTab === "activity"
                      ? "bg-white/20 text-white"
                      : "bg-teal-100 text-teal-800"
                  }`}
                >
                  4 Levels
                </span>
              </button>
            </div>
          )}

          {hasActivities && activeTab === "activity" ? (
            <ActivityTabView
              topicTitle={topic.title}
              activities={topic.activities!}
            />
          ) : (
            <>
          {/* Analogy Spotlight */}
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 sm:p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-sm min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-800">
                Intuitive Analogy • {topic.analogy.title}
              </div>
              <p className="text-slate-800 leading-relaxed">
                <strong>Everyday view:</strong> {topic.analogy.everydayExample}
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong>NLP mapping:</strong> {topic.analogy.nlpMapping}
              </p>
              <p className="text-xs font-medium text-teal-900 pt-0.5">
                Key takeaway: {topic.analogy.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Section 1: Background */}
          <section id="sec-1" className="subtle-card p-5 sm:p-6 scroll-mt-24 space-y-4">
            <SectionHeading
              number="1"
              title="Background"
              subtitle="Core theory, intuition, and essential terminology"
            />
            <p className="text-sm text-slate-700 leading-relaxed">
              {topic.background.summary}
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {topic.background.keyPoints.map((kp, i) => (
                <li key={i}>{kp}</li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {topic.background.terminology.map((t, i) => (
                <div
                  key={i}
                  className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs"
                >
                  <div className="font-bold text-navy-900">{t.term}</div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{t.definition}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Motivation */}
          <section id="sec-2" className="subtle-card p-5 sm:p-6 scroll-mt-24 space-y-3">
            <SectionHeading
              number="2"
              title="Motivation"
              subtitle="Why this concept matters in engineering and society"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="rounded-lg bg-soft-blue-50 border border-soft-blue-200 p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-navy-800 mb-1">
                  Why It Matters
                </div>
                <p className="text-slate-700 leading-relaxed">{topic.motivation.whyItMatters}</p>
              </div>
              <div className="rounded-lg bg-teal-50/70 border border-teal-200 p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 mb-1">
                  Real-World Hook
                </div>
                <p className="text-slate-700 leading-relaxed">{topic.motivation.realWorldHook}</p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Career Relevance
                </div>
                <p className="text-slate-700 leading-relaxed">{topic.motivation.careerRelevance}</p>
              </div>
            </div>
          </section>

          {/* Section 3: Problem Statement */}
          <section id="sec-3" className="subtle-card p-5 sm:p-6 scroll-mt-24 space-y-4">
            <SectionHeading
              number="3"
              title="Problem Statement"
              subtitle="Framing the concrete computational task"
            />
            <p className="text-sm font-medium text-navy-950 leading-relaxed bg-soft-blue-50 border-l-4 border-navy-900 rounded-r-lg p-4">
              {topic.problemStatement.statement}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-slate-200 p-3.5 bg-white">
                <div className="font-semibold text-navy-900 uppercase tracking-wider text-[11px] mb-1">
                  Inputs
                </div>
                <p className="text-slate-700 leading-relaxed">{topic.problemStatement.inputs}</p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3.5 bg-white">
                <div className="font-semibold text-teal-800 uppercase tracking-wider text-[11px] mb-1">
                  Expected Output
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {topic.problemStatement.expectedOutput}
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Key Challenges
              </h4>
              <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
                {topic.problemStatement.keyChallenges.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 4: Reflexive Questions */}
          <section id="sec-4" className="subtle-card p-5 sm:p-6 scroll-mt-24">
            <SectionHeading
              number="4"
              title="Reflexive Questions"
              subtitle="Think actively before jumping to the algorithm"
            />
            <ReflexiveZone questions={topic.reflexiveQuestions} />
          </section>

          {/* Section 5: Methodology */}
          <section id="sec-5" className="subtle-card p-5 sm:p-6 scroll-mt-24 space-y-5">
            <SectionHeading
              number="5"
              title="Methodology"
              subtitle="Algorithm, conceptual flow, math representation, and input–output trace"
            />
            <p className="text-sm text-slate-700 leading-relaxed">
              {topic.methodology.overview}
            </p>

            {topic.methodology.javaVsPythonNote && (
              <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
                <div className="font-bold uppercase tracking-wider text-[11px] text-amber-800 mb-1">
                  Java vs Python — Accurate Language Distinction
                </div>
                {topic.methodology.javaVsPythonNote}
              </div>
            )}

            <DiagramRenderer diagram={topic.methodology.diagram} />

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                Step-by-Step Algorithm
              </h4>
              <ol className="space-y-2">
                {topic.methodology.algorithmSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-slate-700 bg-slate-50 rounded-lg px-3.5 py-2.5 border border-slate-100"
                  >
                    <span className="font-mono text-xs font-bold text-teal-700 shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {topic.methodology.mathRepresentation && (
              <div className="rounded-xl border border-navy-200 bg-navy-950 text-white p-4 sm:p-5 space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-teal-300">
                  Mathematical Representation
                </div>
                <div className="text-base sm:text-lg text-sky-100 py-1">
                  <MathFormula
                    tex={topic.methodology.mathRepresentation.formula}
                    displayMode
                  />
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {topic.methodology.mathRepresentation.explanation}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {topic.methodology.mathRepresentation.variables.map((v, i) => (
                    <span
                      key={i}
                      className="inline-flex items-baseline gap-1.5 text-xs bg-white/10 border border-white/15 rounded-md px-2.5 py-1 text-slate-100"
                    >
                      <span className="text-teal-300 font-semibold">
                        <MathFormula tex={v.symbol} />
                      </span>
                      <span className="text-slate-400">=</span>
                      <span>{v.meaning}</span>
                    </span>
                  ))}
                </div>
                {topic.methodology.mathRepresentation.illustration && (
                  <div className="rounded-lg bg-white/5 border border-white/10 p-3 text-xs text-slate-200 leading-relaxed">
                    <span className="font-bold text-teal-300">Illustration: </span>
                    {topic.methodology.mathRepresentation.illustration}
                  </div>
                )}
                {topic.methodology.mathRepresentation.example && (
                  <div className="rounded-lg bg-teal-950/60 border border-teal-500/30 p-3 text-xs text-sky-100 leading-relaxed">
                    <span className="font-bold text-amber-300">Worked Example: </span>
                    {topic.methodology.mathRepresentation.example}
                  </div>
                )}
              </div>
            )}

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                Input → Processing → Output Walkthrough
              </h4>
              <div className="overflow-x-auto clean-scroll rounded-lg border border-slate-200">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-navy-950">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Stage</th>
                      <th className="px-3 py-2 font-semibold">Input</th>
                      <th className="px-3 py-2 font-semibold">Operation</th>
                      <th className="px-3 py-2 font-semibold">Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {topic.methodology.ipoDemo.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-2 font-semibold text-navy-900 whitespace-nowrap">
                          {row.stage}
                        </td>
                        <td className="px-3 py-2 font-mono text-slate-700">{row.input}</td>
                        <td className="px-3 py-2 text-slate-600">{row.operation}</td>
                        <td className="px-3 py-2 font-mono text-teal-800">{row.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 6: Real-World Applications */}
          <section id="sec-6" className="subtle-card p-5 sm:p-6 scroll-mt-24 space-y-4">
            <SectionHeading
              number="6"
              title="Real-World Applications"
              subtitle="Where this technique runs in production systems"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {topic.realWorldApplications.map((app, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                >
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-teal-800">
                    <Sparkles className="w-3.5 h-3.5" />
                    {app.domain}
                  </div>
                  <h4 className="text-sm font-bold text-navy-950">{app.application}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{app.impact}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7: Google Colab Implementation */}
          <section id="sec-7" className="subtle-card p-5 sm:p-6 scroll-mt-24 overflow-hidden">
            <SectionHeading
              number="7"
              title={
                topic.colabImplementation.primaryLanguage === "java"
                  ? "Google Colab-Compatible Java & Python Lab (8 Cells)"
                  : "Google Colab-Compatible Python Implementation (8 Cells)"
              }
              subtitle="Setup → Input → Preprocessing → Algorithm → Execution → Visualization → Interpretation → Experimentation"
            />
            <CodeCellViewer
              cells={topic.colabImplementation.cells}
              notebookFilename={topic.colabImplementation.notebookFilename}
              overview={topic.colabImplementation.overview}
              primaryLanguage={topic.colabImplementation.primaryLanguage}
            />
          </section>

          {/* Section 8: Open-Ended Programming Challenge */}
          <section id="sec-8" className="subtle-card p-5 sm:p-6 scroll-mt-24">
            <SectionHeading
              number="8"
              title="Open-Ended Programming Challenge"
              subtitle="Apply, extend, and experiment independently"
            />
            <ChallengeCard challenge={topic.challenge} />
          </section>

          {/* Section 9: Reflection and Discussion */}
          <section id="sec-9" className="subtle-card p-5 sm:p-6 scroll-mt-24">
            <SectionHeading
              number="9"
              title="Reflection and Discussion"
              subtitle="Think–Pair–Share synthesis activity"
            />
            <ThinkPairShare topicId={topic.id} discussion={topic.reflectionAndDiscussion} />
          </section>
            </>
          )}

          {/* Bottom Complete & Next/Prev Navigation */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {prevTopic ? (
              <Link
                href={`/course/${unit.id}/${prevTopic.slug}/`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-navy-300 text-xs font-medium text-slate-700 hover:text-navy-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[180px]">{prevTopic.title}</span>
              </Link>
            ) : (
              <Link
                href={`/course/${unit.id}/`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700"
              >
                <ArrowLeft className="w-4 h-4" />
                Unit {unit.number} Overview
              </Link>
            )}

            <button
              type="button"
              onClick={() => toggleTopicCompleted(topic.id)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                isCompleted
                  ? "bg-teal-600 hover:bg-teal-700 text-white"
                  : "bg-navy-900 hover:bg-navy-800 text-white"
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Topic Completed
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" />
                  Mark Topic Complete
                </>
              )}
            </button>

            {nextTopic ? (
              <Link
                href={`/course/${unit.id}/${nextTopic.slug}/`}
                className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-teal-400 text-xs font-medium text-navy-900 transition-colors"
              >
                <span className="truncate max-w-[180px]">{nextTopic.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-teal-600" />
              </Link>
            ) : (
              <Link
                href="/assessments/"
                className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-800"
              >
                Take Unit Quiz
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </article>

        {/* Right Sidebar: Progress, CO mapping, Bloom's, Section TOC, Related Practicals */}
        {showRightRail && (
        <aside className="hidden xl:flex flex-col gap-4 sticky top-20">
          <div className="subtle-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy-950">Topic Progress</span>
              <span className="text-xs font-mono text-teal-700 font-semibold">
                {isCompleted ? "Done" : "In Progress"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => toggleTopicCompleted(topic.id)}
              className={`w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isCompleted
                  ? "bg-teal-50 text-teal-800 border border-teal-300"
                  : "bg-navy-900 text-white hover:bg-navy-800"
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                </>
              ) : (
                "Mark as Complete"
              )}
            </button>
            <button
              type="button"
              onClick={() => setProjectorOpen(true)}
              className="w-full py-2 px-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
            >
              <MonitorPlay className="w-3.5 h-3.5 text-teal-300" />
              Present on Projector
            </button>
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                CO & Bloom&apos;s Mapping
              </div>
              <div className="flex flex-wrap gap-1.5">
                {topic.coMapping.map((co) => (
                  <COBadge key={co} co={co} />
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <BloomBadge level={topic.bloomLevel} />
                <TrackBadge track={topic.track} />
              </div>
            </div>
          </div>

          <div className="subtle-card p-4 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              9-Section Outline
            </div>
            <ul className="space-y-1">
              {SECTION_LINKS.map((sl) => (
                <li key={sl.id}>
                  <a
                    href={`#${sl.id}`}
                    className="block text-xs text-slate-600 hover:text-teal-700 py-0.5 transition-colors"
                  >
                    {sl.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {relatedPracticals.length > 0 && (
            <div className="subtle-card p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <FlaskConical className="w-3.5 h-3.5 text-teal-600" />
                Related Practicals
              </div>
              <div className="space-y-1.5">
                {relatedPracticals.map((exp) => (
                  <Link
                    key={exp.id}
                    href={`/laboratory/${exp.slug}/`}
                    className="block rounded-lg border border-slate-200 bg-slate-50 hover:border-teal-400 p-2.5 text-xs transition-colors"
                  >
                    <div className="font-mono text-[10px] text-teal-700 font-semibold">
                      Experiment {exp.number}
                    </div>
                    <div className="font-medium text-navy-900 leading-snug mt-0.5">
                      {exp.shortTitle}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
        )}
      </div>

      <ProjectorModal
        open={projectorOpen}
        onClose={() => setProjectorOpen(false)}
        deckTitle={topic.title}
        deckSubtitle={`Unit ${unit.number} • Topic ${topic.order} • ${topic.coMapping.join(", ")} • ${topic.bloomLevel}`}
        slides={projectorSlides}
      />
    </div>
  );
}
