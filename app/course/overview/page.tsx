import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { courseInfo, unitsMeta } from "@/lib/content";
import { BloomBadge, COBadge } from "@/components/learning/Badges";

export default function CourseOverviewPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200">
            {courseInfo.courseCode}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10">
            {courseInfo.courseType}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10">
            {courseInfo.credits} Credits
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10">
            {courseInfo.semester}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Course Overview — {courseInfo.title}
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl leading-relaxed">
          {courseInfo.overview}
        </p>
      </header>

      {/* Course Details & Assessment Weightage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="subtle-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-teal-700" />
            Course Objectives
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {courseInfo.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                <span className="leading-relaxed">{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="subtle-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-950">
            Official Assessment Structure (50% CIE + 50% SEE)
          </h2>
          <div className="space-y-3">
            {courseInfo.assessmentStructure.map((comp) => (
              <div
                key={comp.component}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-navy-950">
                    {comp.component}
                  </span>
                  <span className="font-mono text-sm font-extrabold text-teal-700">
                    {comp.weightage}%
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {comp.description}
                </p>
                <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2.5 py-1">
                  {comp.disclaimer}
                </p>
              </div>
            ))}
          </div>
          <div className="rounded-lg bg-soft-blue-50 border border-soft-blue-200 p-3 flex items-start gap-2 text-xs text-navy-900">
            <AlertCircle className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
            <span>
              Local quizzes inside this static web app are self-practice tools only and do not count as official university marks.
            </span>
          </div>
        </section>
      </div>

      {/* Course Outcomes Table */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950">
          Course Outcomes (CO1–CO6) & Bloom&apos;s Taxonomy Mapping
        </h2>
        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-navy-900 text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Outcome</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Bloom&apos;s Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {courseInfo.outcomes.map((co) => (
                <tr key={co.id}>
                  <td className="px-4 py-3">
                    <COBadge co={co.id} />
                  </td>
                  <td className="px-4 py-3 text-slate-700 leading-relaxed">
                    {co.description}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <BloomBadge level={co.bloomLevel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Unit-wise Official Syllabus */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-950">
          Unit-Wise Official Syllabus
        </h2>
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
              <ol className="list-decimal pl-5 text-xs text-slate-700 space-y-1">
                {unit.syllabusItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <Link
                  href={`/course/${unit.id}/`}
                  className="text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-1"
                >
                  Open Unit {unit.number} Modules <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Textbooks & References */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="subtle-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-navy-800" />
            Recommended Textbooks
          </h2>
          <div className="space-y-3">
            {courseInfo.textbooks.map((b, i) => (
              <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                <div className="text-sm font-bold text-navy-950">{b.title}</div>
                <div className="text-xs font-medium text-teal-800">
                  {b.authors} — {b.publisher}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{b.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="subtle-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-950">Reference Books</h2>
          <div className="space-y-3">
            {courseInfo.references.map((b, i) => (
              <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                <div className="text-sm font-bold text-navy-950">{b.title}</div>
                <div className="text-xs font-medium text-navy-800">
                  {b.authors} — {b.publisher}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
