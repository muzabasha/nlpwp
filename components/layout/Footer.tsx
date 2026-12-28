import Link from "next/link";
import { COURSE_CODE, COURSE_TITLE, GITHUB_REPO_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-12 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-semibold text-navy-900">
              {COURSE_TITLE} ({COURSE_CODE})
            </div>
            <p className="mt-1.5 text-slate-600 text-xs leading-relaxed">
              Static experiential learning platform for B.Tech V Semester students.
              100% frontend-only with local browser storage — no backend, accounts,
              or external databases required.
            </p>
          </div>
          <div>
            <div className="font-semibold text-navy-900 text-xs uppercase tracking-wider mb-2">
              Quick Navigation
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-600">
              <Link href="/course/overview/" className="hover:text-teal-700">Course Overview</Link>
              <Link href="/roadmap/" className="hover:text-teal-700">Learning Roadmap</Link>
              <Link href="/playground/" className="hover:text-teal-700">NLP Playground</Link>
              <Link href="/laboratory/" className="hover:text-teal-700">Virtual Laboratory</Link>
              <Link href="/assessments/" className="hover:text-teal-700">Assessments</Link>
              <Link href="/resources/" className="hover:text-teal-700">Resources</Link>
            </div>
          </div>
          <div>
            <div className="font-semibold text-navy-900 text-xs uppercase tracking-wider mb-2">
              Repository & Privacy Notice
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Progress and quiz attempts live only in your current browser&apos;s{" "}
              <code className="font-mono bg-slate-100 px-1 rounded">localStorage</code>{" "}
              and are not official university CIE/SEE marks.
            </p>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-medium text-teal-700 hover:text-teal-800 underline underline-offset-2"
            >
              github.com/muzabasha/nlpwp
            </a>
          </div>
        </div>
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>
            LEARN → THINK → EXPLORE → EXPERIMENT → IMPLEMENT → INTERPRET → DISCUSS → INNOVATE
          </span>
          <span>Static Export • Next.js + React + TypeScript + Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
