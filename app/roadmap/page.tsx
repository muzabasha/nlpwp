import Link from "next/link";
import { ArrowRight, Compass, Lightbulb } from "lucide-react";
import { analogiesData, courseInfo, unitsMeta } from "@/lib/content";

export default function RoadmapPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <Compass className="w-4 h-4" />
          Experiential Learning Journey • B24EA0602 &amp; B24EA0604
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Course Learning Roadmap & Mental Models
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          Follow the 5-stage progression from raw words to statistical classifiers, guided by analogy-based intuition and hands-on Colab labs.
        </p>
      </header>

      {/* 5 Stages */}
      <section className="space-y-4">
        {courseInfo.roadmap.map((stage, idx) => {
          const unit = stage.unitId
            ? unitsMeta.find((u) => u.id === stage.unitId)
            : undefined;
          return (
            <div
              key={stage.phase}
              className="subtle-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-navy-900 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0">
                  0{idx + 1}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-teal-700">{stage.weeks}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500 font-medium">{stage.focus}</span>
                  </div>
                  <h2 className="text-lg font-bold text-navy-950">{stage.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                {unit ? (
                  <Link
                    href={`/course/${unit.id}/`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold"
                  >
                    Open Unit {unit.number} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    href="/laboratory/"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold"
                  >
                    Lab & Quizzes <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Analogy Gallery */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-teal-600" />
          <h2 className="text-xl font-bold text-navy-950">
            Core Analogy-Based Learning Library
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analogiesData.map((a) => (
            <div key={a.id} className="subtle-card p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-teal-700">{a.concept}</span>
                <span className="text-slate-400">{a.unit}</span>
              </div>
              <h3 className="text-base font-bold text-navy-950">
                Analogy: {a.metaphor}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Everyday:</strong> {a.everyday}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>NLP Mapping:</strong> {a.nlpMapping}
              </p>
              <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-navy-900">
                {a.takeaway}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
