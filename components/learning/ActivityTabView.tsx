"use client";

import React, { useState } from "react";
import {
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Eye,
  EyeOff,
  Home,
  MessageSquare,
  Presentation,
  Terminal,
  Users,
  UsersRound,
} from "lucide-react";
import type { ActivityLevel, TopicActivity } from "@/types/nlp";

const LEVEL_META: Record<
  ActivityLevel,
  {
    badge: string;
    shortTitle: string;
    accentBorder: string;
    accentBg: string;
    badgeBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  1: {
    badge: "Level 1 • Teacher Demo & Discussion",
    shortTitle: "Teacher Demo",
    accentBorder: "border-navy-200",
    accentBg: "bg-soft-blue-50/70",
    badgeBg: "bg-navy-900 text-white",
    icon: Presentation,
  },
  2: {
    badge: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
    shortTitle: "Guided Co-Practice",
    accentBorder: "border-teal-200",
    accentBg: "bg-teal-50/60",
    badgeBg: "bg-teal-700 text-white",
    icon: Users,
  },
  3: {
    badge: "Level 3 • Students Only (Classroom Peer Discussion)",
    shortTitle: "Student Peer Lab",
    accentBorder: "border-amber-200",
    accentBg: "bg-amber-50/60",
    badgeBg: "bg-amber-700 text-white",
    icon: UsersRound,
  },
  4: {
    badge: "Level 4 • Homework (Beyond-Classroom Practice)",
    shortTitle: "Homework Practice",
    accentBorder: "border-purple-200",
    accentBg: "bg-purple-50/50",
    badgeBg: "bg-purple-700 text-white",
    icon: Home,
  },
};

export function ActivityTabView({
  topicTitle,
  activities,
}: {
  topicTitle: string;
  activities: TopicActivity[];
}) {
  const [selectedLevel, setSelectedLevel] = useState<ActivityLevel | "all">("all");
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});

  const sorted = [...activities].sort((a, b) => a.level - b.level);
  const visible =
    selectedLevel === "all"
      ? sorted
      : sorted.filter((a) => a.level === selectedLevel);

  const allOpen =
    visible.length > 0 && visible.every((a) => Boolean(openSolutions[a.level]));

  const toggleSolution = (level: ActivityLevel) => {
    setOpenSolutions((prev) => ({ ...prev, [level]: !prev[level] }));
  };

  const toggleAllSolutions = () => {
    const nextState = !allOpen;
    const updated: Record<number, boolean> = { ...openSolutions };
    for (const act of visible) {
      updated[act.level] = nextState;
    }
    setOpenSolutions(updated);
  };

  return (
    <div className="space-y-6">
      {/* ABL + Peer Learning Banner */}
      <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-soft-blue-50 p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              <BookOpenCheck className="w-3.5 h-3.5" />
              4-Level Activity-Based Learning (ABL)
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-navy-950 mt-0.5">
              {topicTitle} — Classroom &amp; Beyond-Classroom Activities
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleAllSolutions}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-navy-200 bg-white hover:bg-slate-50 text-xs font-semibold text-navy-900 transition-colors"
          >
            {allOpen ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-slate-600" />
                Hide All Solutions
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-teal-700" />
                Show All Solutions
              </>
            )}
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Each level progresses from{" "}
          <strong>instructor demonstration</strong> to{" "}
          <strong>supervised class co-practice</strong>,{" "}
          <strong>student-led peer discussion</strong>, and{" "}
          <strong>independent beyond-classroom homework</strong>—designed to
          sharpen technical mastery, peer-to-peer learning, and technical
          communication skills.
        </p>

        {/* Level Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSelectedLevel("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedLevel === "all"
                ? "bg-navy-900 text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:border-navy-300"
            }`}
          >
            All 4 Levels
          </button>
          {([1, 2, 3, 4] as ActivityLevel[]).map((lvl) => {
            const meta = LEVEL_META[lvl];
            const active = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  active
                    ? meta.badgeBg
                    : "bg-white border border-slate-200 text-slate-700 hover:border-teal-400"
                }`}
              >
                L{lvl}: {meta.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Activity Cards */}
      <div className="space-y-6">
        {visible.map((act) => {
          const meta = LEVEL_META[act.level];
          const Icon = meta.icon;
          const isOpen = Boolean(openSolutions[act.level]);

          return (
            <section
              key={act.level}
              className={`rounded-2xl border ${meta.accentBorder} bg-white shadow-sm overflow-hidden`}
            >
              {/* Card Header */}
              <div className={`${meta.accentBg} px-5 py-4 border-b ${meta.accentBorder}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${meta.badgeBg}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {act.modeLabel || meta.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-teal-700" />
                    ~{act.durationMinutes} min
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-navy-950">
                  {act.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Pedagogy &amp; Peer Focus:</strong> {act.pedagogyFocus}
                </p>
              </div>

              {/* Point-to-Point Steps */}
              <div className="p-5 space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2.5">
                    Point-to-Point Activity Steps
                  </h4>
                  <ol className="space-y-2">
                    {act.points.map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800"
                      >
                        <span className="font-mono text-xs font-bold text-teal-700 shrink-0 mt-0.5">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Communication & Peer-to-Peer Prompt */}
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-900">
                      Peer-to-Peer &amp; Communication Skill Prompt
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      {act.communicationPrompt}
                    </p>
                  </div>
                </div>

                {/* Toggle Solution Button */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => toggleSolution(act.level)}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                      isOpen
                        ? "bg-navy-900 text-white hover:bg-navy-800"
                        : "bg-soft-blue-50 text-navy-900 border border-navy-200 hover:bg-soft-blue-100"
                    }`}
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Hide Full Technical Solution
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Show Full Technical Solution
                      </>
                    )}
                  </button>
                </div>

                {/* Full Technical Solution Panel */}
                {isOpen && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 mb-1">
                        Solution Overview
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {act.solution.summary}
                      </p>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-navy-900 mb-2">
                        Technical Walkthrough
                      </div>
                      <ul className="space-y-1.5 list-disc pl-5 text-xs sm:text-sm text-slate-700">
                        {act.solution.technicalSteps.map((step, i) => (
                          <li key={i} className="leading-relaxed">
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {act.solution.codeOrWorkedExample && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                          <Code2 className="w-3.5 h-3.5 text-teal-700" />
                          {act.solution.language
                            ? `Reference Implementation (${act.solution.language.toUpperCase()})`
                            : "Worked Technical Example"}
                        </div>
                        <pre className="rounded-xl bg-navy-950 text-slate-100 p-4 text-xs font-mono overflow-x-auto clean-scroll leading-relaxed">
                          <code>{act.solution.codeOrWorkedExample}</code>
                        </pre>
                      </div>
                    )}

                    {act.solution.expectedOutput && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                          <Terminal className="w-3.5 h-3.5 text-teal-700" />
                          Expected Output / Verification
                        </div>
                        <pre className="rounded-xl bg-slate-900 text-teal-200 p-3.5 text-xs font-mono overflow-x-auto clean-scroll leading-relaxed">
                          <code>{act.solution.expectedOutput}</code>
                        </pre>
                      </div>
                    )}

                    <div className="rounded-lg border border-teal-200 bg-white px-3.5 py-2.5 text-xs text-slate-800">
                      <strong className="text-teal-800">Key Takeaway:</strong>{" "}
                      {act.solution.keyTakeaway}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
