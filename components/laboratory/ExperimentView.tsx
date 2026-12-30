"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  FlaskConical,
  MonitorPlay,
} from "lucide-react";
import type { PracticalExperiment } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { BloomBadge, COBadge, SectionHeading } from "@/components/learning/Badges";
import { CodeCellViewer } from "@/components/learning/CodeCellViewer";
import { ChallengeCard } from "@/components/learning/ChallengeCard";
import { DiagramRenderer } from "@/components/learning/DiagramRenderer";
import { ProjectorModal, type ProjectorSlide } from "@/components/learning/ProjectorModal";

export function ExperimentView({
  experiment,
  prevExperiment,
  nextExperiment,
}: {
  experiment: PracticalExperiment;
  prevExperiment: PracticalExperiment | null;
  nextExperiment: PracticalExperiment | null;
}) {
  const { progress, hydrated, markExperimentExplored, toggleExperimentCompleted } =
    useLearningProgress();
  const [openViva, setOpenViva] = useState<number | null>(0);
  const [projectorOpen, setProjectorOpen] = useState(false);
  const totalMarks = experiment.rubric.reduce((s, r) => s + r.marks, 0);

  const projectorSlides: ProjectorSlide[] = [
    {
      id: "aim",
      sectionLabel: `Experiment ${String(experiment.number).padStart(2, "0")} / 12`,
      title: experiment.title,
      content: (
        <div className="space-y-6">
          <div className="rounded-xl bg-soft-blue-50 border-l-4 border-navy-900 p-5 text-navy-950 font-medium">
            <strong>Aim: </strong>
            {experiment.aim}
          </div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-[0.88em] text-amber-950">
            <strong>Dataset & Engineering Note: </strong>
            {experiment.offlineNote}
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
              Learning Outcomes
            </div>
            <ul className="list-disc pl-6 space-y-1.5 text-slate-800">
              {experiment.learningOutcomes.map((lo, i) => (
                <li key={i}>{lo}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "problem",
      sectionLabel: "Background & Problem Framing",
      title: "Problem Statement & Context",
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Background
              </div>
              <p className="text-slate-800">{experiment.background}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Motivation
              </div>
              <p className="text-slate-800">{experiment.motivation}</p>
            </div>
          </div>
          <div className="rounded-xl border border-navy-200 bg-soft-blue-50 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-1">
              Problem Statement
            </div>
            <p className="text-navy-950 font-medium">{experiment.problemStatement}</p>
          </div>
        </div>
      ),
    },
    {
      id: "algorithm",
      sectionLabel: "Step-by-Step Procedure",
      title: "Algorithm",
      content: (
        <ol className="space-y-3">
          {experiment.algorithm.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-navy-900 text-white text-sm font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="text-slate-800">{step}</span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: "code",
      sectionLabel: "Google Colab / Python Lab",
      title: "8-Cell Implementation",
      content: (
        <CodeCellViewer
          cells={experiment.cells}
          notebookFilename={experiment.notebookFilename}
          primaryLanguage="python"
        />
      ),
    },
    {
      id: "io",
      sectionLabel: "Execution & Analysis",
      title: "Sample Input, Expected Output & Interpretation",
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Sample Input
              </div>
              <pre className="text-[0.8em] font-mono text-slate-800 whitespace-pre-wrap">
                {experiment.sampleInput}
              </pre>
            </div>
            <div className="rounded-xl border border-navy-800 bg-navy-950 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-2">
                Expected Output
              </div>
              <pre className="text-[0.8em] font-mono text-emerald-200 whitespace-pre-wrap">
                {experiment.expectedOutput}
              </pre>
            </div>
          </div>
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-slate-900">
            <strong>Output Interpretation: </strong>
            {experiment.outputInterpretation}
          </div>
        </div>
      ),
    },
    {
      id: "viva-rubric",
      sectionLabel: "Evaluation & Viva Voce",
      title: `Viva Questions & Lab Rubric (${totalMarks} Marks)`,
      content: (
        <div className="space-y-5">
          <div className="space-y-2.5">
            {experiment.vivaQuestions.slice(0, 4).map((v, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-bold text-navy-950">
                  Q{i + 1}. {v.question}
                </div>
                <div className="text-slate-700 text-[0.85em] mt-1">{v.answer}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  useEffect(() => {
    markExperimentExplored(experiment.id);
  }, [experiment.id, markExperimentExplored]);

  const done = hydrated && progress.completedExperiments.includes(experiment.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/laboratory/" className="hover:text-teal-700">
          Virtual Laboratory
        </Link>
        <span>/</span>
        <span className="font-medium text-navy-900">Experiment {experiment.number}</span>
      </nav>

      {/* Hero */}
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 text-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-400/20 border border-teal-300/30 text-teal-200 text-xs font-mono font-semibold">
              <FlaskConical className="w-3.5 h-3.5" />
              Experiment {String(experiment.number).padStart(2, "0")} / 12
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-xs">
              {experiment.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-sky-200">
              <Clock className="w-3.5 h-3.5" />~{experiment.estimatedMinutes} min
            </span>
          </div>
          <button
            type="button"
            onClick={() => setProjectorOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs shadow-sm transition-colors"
            title="Present this experiment in full-screen projector mode for classroom teaching"
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            Present on Projector
          </button>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
          {experiment.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {experiment.coMapping.map((co) => (
            <COBadge key={co} co={co} />
          ))}
          <BloomBadge level={experiment.bloomLevel} />
          {experiment.tools?.map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-mono text-sky-100"
            >
              {tool}
            </span>
          ))}
        </div>
      </header>

      {experiment.theoryRefs && experiment.theoryRefs.length > 0 && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-navy-950">Related Theory Topics:</span>
          {experiment.theoryRefs.map((tr) => (
            <Link
              key={`${tr.unitId}-${tr.slug}`}
              href={`/course/${tr.unitId}/${tr.slug}/`}
              className="px-2.5 py-1 rounded-md bg-white border border-indigo-200 hover:border-teal-500 text-navy-900 font-medium transition-colors"
            >
              {tr.title} →
            </Link>
          ))}
        </div>
      )}

      {/* Offline / Ethical / Safety Notice */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950 leading-relaxed">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">Dataset & Responsible Engineering Note: </strong>
          {experiment.offlineNote}
        </div>
      </div>

      {/* Aim, Background, Motivation, Problem Statement */}
      <section className="subtle-card p-5 sm:p-6 space-y-5">
        <SectionHeading number="1" title="Aim & Problem Framing" />
        <div className="rounded-lg bg-soft-blue-50 border-l-4 border-navy-900 p-4 text-sm text-navy-950 font-medium">
          <strong>Aim: </strong>
          {experiment.aim}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Background
            </h3>
            <p className="text-slate-700 leading-relaxed">{experiment.background}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Motivation
            </h3>
            <p className="text-slate-700 leading-relaxed">{experiment.motivation}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
            Problem Statement
          </h3>
          <p className="text-sm text-slate-800 leading-relaxed">{experiment.problemStatement}</p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Learning Outcomes
          </h3>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
            {experiment.learningOutcomes.map((lo, i) => (
              <li key={i}>{lo}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Algorithm */}
      <section className="subtle-card p-5 sm:p-6">
        <SectionHeading number="2" title="Algorithm" subtitle="Step-by-step experimental procedure" />
        <ol className="space-y-2">
          {experiment.algorithm.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-slate-700 bg-slate-50 rounded-lg px-3.5 py-2.5 border border-slate-100"
            >
              <span className="font-mono text-xs font-bold text-teal-700 shrink-0 mt-0.5">
                {String(i + 1).padStart(2, "0")}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        {experiment.flowchart && (
          <div className="mt-5">
            <DiagramRenderer diagram={experiment.flowchart} />
          </div>
        )}
      </section>

      {/* Python Implementation */}
      <section className="subtle-card p-5 sm:p-6">
        <SectionHeading
          number="3"
          title="Python Implementation (Google Colab Notebook)"
          subtitle="Offline-executable 8-cell workflow"
        />
        <CodeCellViewer
          cells={experiment.cells}
          notebookFilename={experiment.notebookFilename}
          overview="Download the .ipynb file or open in Google Colab to execute, modify, and visualize outputs."
          primaryLanguage="python"
        />
      </section>

      {/* Code Interpretation + Sample Input/Output */}
      <section className="subtle-card p-5 sm:p-6 space-y-5">
        <SectionHeading number="4" title="Code Interpretation & Sample Execution" />
        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
          {experiment.codeInterpretation.map((ci, i) => (
            <li key={i}>{ci}</li>
          ))}
        </ul>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Sample Input
            </div>
            <pre className="text-xs font-mono text-slate-800 whitespace-pre-wrap break-words clean-scroll overflow-x-auto">
              {experiment.sampleInput}
            </pre>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-2">
              Expected Output
            </div>
            <pre className="text-xs font-mono text-emerald-950 whitespace-pre-wrap break-words clean-scroll overflow-x-auto">
              {experiment.expectedOutput}
            </pre>
          </div>
        </div>
        <div className="rounded-lg bg-soft-blue-50 border border-soft-blue-200 p-4 text-sm text-slate-800 leading-relaxed">
          <strong className="text-navy-900">Output Interpretation: </strong>
          {experiment.outputInterpretation}
        </div>
      </section>

      {/* Viva Questions */}
      <section className="subtle-card p-5 sm:p-6 space-y-3">
        <SectionHeading number="5" title="Viva Voce Questions" subtitle="Practice explaining your implementation" />
        <div className="space-y-2">
          {experiment.vivaQuestions.map((vq, idx) => {
            const isOpen = openViva === idx;
            return (
              <div key={idx} className="rounded-lg border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenViva(isOpen ? null : idx)}
                  className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <span className="text-sm font-semibold text-navy-950">
                    Q{idx + 1}. {vq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 py-3 text-sm text-slate-700 leading-relaxed bg-white border-t border-slate-100">
                    {vq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Open-Ended Challenge */}
      <section className="subtle-card p-5 sm:p-6">
        <SectionHeading number="6" title="Open-Ended Programming Challenge" />
        <ChallengeCard challenge={experiment.challenge} />
      </section>

      {/* Result & Rubric */}
      <section className="subtle-card p-5 sm:p-6 space-y-5">
        <SectionHeading number="7" title="Result & Assessment Rubric" />
        <div className="rounded-lg bg-teal-50 border border-teal-200 p-4 text-sm text-teal-950 leading-relaxed">
          <strong className="font-bold">Result: </strong>
          {experiment.result}
        </div>
        {experiment.realWorldApplication && (
          <div className="rounded-lg bg-soft-blue-50 border border-soft-blue-200 p-4 text-sm text-navy-950 leading-relaxed">
            <strong className="font-bold">Real-World Application: </strong>
            {experiment.realWorldApplication}
          </div>
        )}

        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
          <table className="w-full text-xs text-left">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">Criterion</th>
                <th className="px-3.5 py-2.5 font-semibold">Excellent</th>
                <th className="px-3.5 py-2.5 font-semibold">Good</th>
                <th className="px-3.5 py-2.5 font-semibold">Needs Improvement</th>
                <th className="px-3.5 py-2.5 font-semibold text-right">Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {experiment.rubric.map((r, i) => (
                <tr key={i}>
                  <td className="px-3.5 py-2.5 font-semibold text-navy-900">{r.criterion}</td>
                  <td className="px-3.5 py-2.5 text-slate-700">{r.excellent}</td>
                  <td className="px-3.5 py-2.5 text-slate-700">{r.good}</td>
                  <td className="px-3.5 py-2.5 text-slate-600">{r.needsImprovement}</td>
                  <td className="px-3.5 py-2.5 font-mono font-bold text-right text-navy-900">
                    {r.marks}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold">
                <td colSpan={4} className="px-3.5 py-2.5 text-right text-navy-900">
                  Total Rubric Marks (Illustrative Lab Evaluation)
                </td>
                <td className="px-3.5 py-2.5 font-mono text-right text-teal-700">
                  {totalMarks}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Controls */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {prevExperiment ? (
          <Link
            href={`/laboratory/${prevExperiment.slug}/`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-navy-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Exp {prevExperiment.number}: {prevExperiment.shortTitle}
          </Link>
        ) : (
          <Link
            href="/laboratory/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700"
          >
            <ArrowLeft className="w-4 h-4" /> All Experiments
          </Link>
        )}

        <button
          type="button"
          onClick={() => toggleExperimentCompleted(experiment.id)}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-colors ${
            done
              ? "bg-teal-600 hover:bg-teal-700 text-white"
              : "bg-navy-900 hover:bg-navy-800 text-white"
          }`}
        >
          {done ? (
            <>
              <CheckCircle2 className="w-4 h-4" /> Lab Completed
            </>
          ) : (
            <>
              <Circle className="w-4 h-4" /> Mark Lab Complete
            </>
          )}
        </button>

        {nextExperiment ? (
          <Link
            href={`/laboratory/${nextExperiment.slug}/`}
            className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-navy-900 hover:border-teal-400"
          >
            Exp {nextExperiment.number}: {nextExperiment.shortTitle}
            <ArrowRight className="w-4 h-4 text-teal-600" />
          </Link>
        ) : (
          <Link
            href="/assessments/"
            className="inline-flex items-center justify-end gap-2 px-4 py-2.5 rounded-lg bg-teal-50 border border-teal-200 text-xs font-semibold text-teal-800"
          >
            Assessment Centre
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      <ProjectorModal
        open={projectorOpen}
        onClose={() => setProjectorOpen(false)}
        deckTitle={`Experiment ${experiment.number}: ${experiment.title}`}
        deckSubtitle={`${experiment.coMapping.join(", ")} • ${experiment.bloomLevel} • ${experiment.difficulty}`}
        slides={projectorSlides}
      />
    </div>
  );
}
