import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
} from "lucide-react";
import { courseInfo, labCourseInfo, unitsMeta } from "@/lib/content";
import { BloomBadge, COBadge } from "@/components/learning/Badges";
import type { ArticulationRow, BloomLevel } from "@/types/nlp";

const ALL_BLOOM_LEVELS: { level: BloomLevel; code: string }[] = [
  { level: "Remember", code: "L1" },
  { level: "Understand", code: "L2" },
  { level: "Apply", code: "L3" },
  { level: "Analyze", code: "L4" },
  { level: "Evaluate", code: "L5" },
  { level: "Create", code: "L6" },
];

const PO_COLUMNS: (keyof ArticulationRow)[] = [
  "PO1", "PO2", "PO3", "PO4", "PO5", "PO6", "PO7", "PO8", "PO9", "PO10", "PO11", "PO12", "PSO1", "PSO2", "PSO3",
];

export default function CourseOverviewPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200">
            Theory: {courseInfo.courseCode} ({courseInfo.credits} Cr • LTP {courseInfo.ltp})
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200">
            Lab: {labCourseInfo.courseCode} ({labCourseInfo.credits} Cr • LTP {labCourseInfo.ltp})
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10">
            {courseInfo.semester}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Course Overview — {courseInfo.title} &amp; Lab
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl leading-relaxed">
          {courseInfo.overview}
        </p>
      </header>

      {/* Dual Course Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="subtle-card p-6 space-y-3 border-l-4 border-navy-900">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-navy-900 text-white">
              {courseInfo.courseCode} • Theory
            </span>
            <span className="text-xs font-mono text-slate-600">
              {courseInfo.credits} Credits • {courseInfo.totalClasses} Classes
            </span>
          </div>
          <h2 className="text-lg font-bold text-navy-950">{courseInfo.title}</h2>
          <p className="text-xs text-slate-600">
            LTP: {courseInfo.ltp} • Contact Hours: {courseInfo.contactHours}/week • CIE 50% + SEE 50%
          </p>
          <ul className="space-y-2 text-xs text-slate-700 pt-1">
            {courseInfo.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="subtle-card p-6 space-y-3 border-l-4 border-teal-600">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-teal-700 text-white">
              {labCourseInfo.courseCode} • Practical
            </span>
            <span className="text-xs font-mono text-slate-600">
              {labCourseInfo.credits} Credits • {labCourseInfo.totalClasses} Classes
            </span>
          </div>
          <h2 className="text-lg font-bold text-navy-950">{labCourseInfo.title}</h2>
          <p className="text-xs text-slate-600">
            LTP: {labCourseInfo.ltp} • Contact Hours: {labCourseInfo.contactHours}/week • CIE 50% + SEE 50%
          </p>
          <ul className="space-y-2 text-xs text-slate-700 pt-1">
            {labCourseInfo.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <FlaskConical className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Official Assessment Weightage */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-teal-700" />
          Official Assessment Structure (50% CIE + 50% SEE)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courseInfo.assessmentStructure.map((comp) => (
            <div key={comp.component} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-navy-950">{comp.component}</span>
                <span className="font-mono text-sm font-extrabold text-teal-700">{comp.weightage}%</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{comp.description}</p>
              <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2.5 py-1">
                {comp.disclaimer}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-soft-blue-50 border border-soft-blue-200 p-3 flex items-start gap-2 text-xs text-navy-900">
          <AlertCircle className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
          <span>Local quizzes inside this static web app are self-practice tools only and do not count as official university marks.</span>
        </div>
      </section>

      {/* Theory COs + Bloom's Level Matrix */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950">
          Theory ({courseInfo.courseCode}) — Course Outcomes &amp; Official Bloom&apos;s Mapping
        </h2>
        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-navy-900 text-white text-xs uppercase">
              <tr>
                <th className="px-3 py-2.5">CO#</th>
                <th className="px-3 py-2.5">Course Outcome</th>
                <th className="px-3 py-2.5">POs / PSOs</th>
                {ALL_BLOOM_LEVELS.map((b) => (
                  <th key={b.code} className="px-2 py-2.5 text-center">{b.code}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {courseInfo.outcomes.map((co) => (
                <tr key={co.id}>
                  <td className="px-3 py-2.5"><COBadge co={co.id} /></td>
                  <td className="px-3 py-2.5 text-slate-700">{co.description}</td>
                  <td className="px-3 py-2.5 font-mono text-xs text-slate-600 whitespace-nowrap">
                    PO: {co.pos} | PSO: {co.psos}
                  </td>
                  {ALL_BLOOM_LEVELS.map((b) => (
                    <td key={b.code} className="px-2 py-2.5 text-center font-bold text-teal-700">
                      {co.bloomLevels?.includes(b.level) ? "✓" : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Theory Articulation Matrix */}
      {courseInfo.articulationMatrix && (
        <section className="subtle-card p-6 space-y-3">
          <h2 className="text-lg font-bold text-navy-950">
            Theory ({courseInfo.courseCode}) — Official Course Articulation Matrix (PO &amp; PSO)
          </h2>
          <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
            <table className="w-full text-xs text-center">
              <thead className="bg-navy-900 text-white">
                <tr>
                  <th className="px-2.5 py-2 text-left">CO#</th>
                  {PO_COLUMNS.map((col) => (
                    <th key={col} className="px-2 py-2">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white font-mono">
                {courseInfo.articulationMatrix.map((row) => (
                  <tr key={row.co}>
                    <td className="px-2.5 py-2 text-left font-bold text-navy-950">{row.co}</td>
                    {PO_COLUMNS.map((col) => (
                      <td key={col} className="px-2 py-2 text-slate-700">
                        {row[col] ?? "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500">Scale: 1 = Low, 2 = Medium, 3 = High.</p>
        </section>
      )}

      {/* Lab COs + Bloom's Level + Articulation */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950">
          Laboratory ({labCourseInfo.courseCode}) — Outcomes, Bloom&apos;s Levels &amp; Articulation Matrix
        </h2>
        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-teal-900 text-white text-xs uppercase">
              <tr>
                <th className="px-3 py-2.5">CO#</th>
                <th className="px-3 py-2.5">Laboratory Outcome</th>
                <th className="px-3 py-2.5">Bloom&apos;s Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {labCourseInfo.outcomes.map((co) => (
                <tr key={co.id}>
                  <td className="px-3 py-2.5"><COBadge co={co.id} /></td>
                  <td className="px-3 py-2.5 text-slate-700">{co.description}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {(co.bloomLevels || [co.bloomLevel]).map((bl) => (
                        <BloomBadge key={bl} level={bl} />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
          <table className="w-full text-xs text-center">
            <thead className="bg-teal-900 text-white">
              <tr>
                <th className="px-2.5 py-2 text-left">Lab CO#</th>
                {PO_COLUMNS.map((col) => (
                  <th key={col} className="px-2 py-2">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white font-mono">
              {labCourseInfo.articulationMatrix.map((row) => (
                <tr key={row.co}>
                  <td className="px-2.5 py-2 text-left font-bold text-navy-950">{row.co}</td>
                  {PO_COLUMNS.map((col) => (
                    <td key={col} className="px-2 py-2 text-slate-700">
                      {row[col] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Unit-wise Official Syllabus */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-950">Unit-Wise Official Theory Syllabus</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {unitsMeta.map((unit) => (
            <div key={unit.id} className="subtle-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-navy-900 text-white">
                  Unit {unit.number}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {unit.hours} • {unit.topicCount} Topics
                </span>
              </div>
              <h3 className="text-base font-bold text-navy-950">{unit.title}</h3>
              <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                {unit.syllabusItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <Link
                href={`/course/${unit.id}/`}
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline pt-1"
              >
                <BookOpen className="w-3.5 h-3.5" /> Open Unit {unit.number} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
