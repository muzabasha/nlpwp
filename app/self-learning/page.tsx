import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Sparkles,
  Terminal,
} from "lucide-react";
import { selfLearningData } from "@/lib/content";
import { TOTAL_EXPERIMENTS } from "@/lib/constants";

export default function SelfLearningPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-indigo-950 text-white p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <Sparkles className="w-4 h-4" />
          B24EA0602 Enrichment Module • Independent Exploration
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {selfLearningData.title}
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          {selfLearningData.subtitle}
        </p>
      </header>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
        <BookOpen className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>Curriculum Note: </strong>
          {selfLearningData.note}{" "}
          <Link href="/laboratory/" className="underline font-semibold text-navy-900">
            View the {TOTAL_EXPERIMENTS} Prescribed Lab Experiments →
          </Link>
        </div>
      </div>

      {/* 3 Self-Learning Exercises */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-950">
          Syllabus Self-Learning Exercises (3 Guided Projects)
        </h2>
        <div className="grid grid-cols-1 gap-5">
          {selfLearningData.exercises.map((ex) => (
            <div key={ex.id} className="subtle-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-indigo-900 text-white">
                  Enrichment Exercise {ex.number}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  Dataset: {ex.dataset}
                </span>
              </div>

              <h3 className="text-lg font-bold text-navy-950">{ex.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{ex.summary}</p>

              <div className="flex flex-wrap gap-1.5">
                {ex.keyAlgorithms.map((alg) => (
                  <span
                    key={alg}
                    className="px-2.5 py-0.5 rounded-full bg-soft-blue-50 border border-soft-blue-200 text-navy-900 text-xs font-medium"
                  >
                    {alg}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-navy-900">
                    Learning Goals
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {ex.learningGoals.map((g, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-navy-950 text-slate-100 p-4 space-y-2 overflow-x-auto">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-teal-300">
                    <Terminal className="w-3.5 h-3.5" />
                    Python Starter Template
                  </div>
                  <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap">
                    {ex.colabSnippet}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Best Practices */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-950">
          Recommended ML & NLP Best Practices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {selfLearningData.bestPractices.map((bp) => (
            <div key={bp.stage} className="subtle-card p-5 space-y-3">
              <span className="inline-block font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-teal-600 text-white">
                {bp.stage}
              </span>
              <h3 className="text-base font-bold text-navy-950">{bp.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{bp.description}</p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-1 border-t border-slate-100">
                {bp.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap justify-between gap-3 pt-2">
        <Link
          href="/laboratory/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-navy-900"
        >
          <FlaskConical className="w-4 h-4 text-teal-700" />
          Back to {TOTAL_EXPERIMENTS} Prescribed Lab Experiments
        </Link>
        <Link
          href="/assessments/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold"
        >
          Test Knowledge in Assessments <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
