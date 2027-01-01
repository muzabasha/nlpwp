import Link from "next/link";
import { ArrowRight, Download, ExternalLink, FlaskConical, ShieldCheck } from "lucide-react";
import { allExperiments } from "@/lib/content";
import { getColabUrl, getNotebookDownloadPath } from "@/lib/constants";
import { BloomBadge, COBadge } from "@/components/learning/Badges";

export default function LaboratoryIndexPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <FlaskConical className="w-4 h-4" />
          B24EA0604 Practical Laboratory • All 10 Prescribed Experiments
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Natural Language Processing Lab (B24EA0604)
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          2 Credits • LTP 0-0-1 • 28 Contact Hours. Every experiment features an aim, algorithm, 8-cell Google Colab Python implementation, sample I/O, viva questions, an open-ended challenge, assessment rubric, downloadable <code className="font-mono">.ipynb</code> notebook, and direct theory links.
        </p>
      </header>

      <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950">
        <strong>Academic Verification Note:</strong> The official laboratory syllabus header lists Course Type as &ldquo;Theory&rdquo; despite the 0-0-1 practical structure (10 hands-on experiments). Source wording is preserved pending Board of Studies confirmation.
      </div>

      <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 flex items-start gap-3 text-xs sm:text-sm text-teal-950">
        <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
        <div>
          <strong>Colab-Ready & Offline-Safe Guarantee: </strong>
          All ten prescribed experiments run in a fresh Google Colab environment with automatic NLTK resource downloads and reproducible sample datasets — no API keys, no paid cloud services, and no scraping of restricted platforms. For enrichment beyond the 10 labs, visit{" "}
          <Link href="/self-learning/" className="underline font-semibold text-teal-900">
            Self-Learning Exercises
          </Link>.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {allExperiments.map((exp) => (
          <div
            key={exp.id}
            className="subtle-card subtle-card-hover p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-navy-900 text-white">
                  Experiment {String(exp.number).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {exp.difficulty} • ~{exp.estimatedMinutes}m
                </span>
              </div>

              <Link href={`/laboratory/${exp.slug}/`}>
                <h2 className="text-base sm:text-lg font-bold text-navy-950 hover:text-teal-700 transition-colors leading-snug">
                  {exp.title}
                </h2>
              </Link>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {exp.aim}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.coMapping.map((co) => (
                  <COBadge key={co} co={co} />
                ))}
                <BloomBadge level={exp.bloomLevel} />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <a
                  href={getNotebookDownloadPath(exp.notebookFilename)}
                  download={exp.notebookFilename}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-navy-900"
                >
                  <Download className="w-3 h-3" /> .ipynb
                </a>
                <a
                  href={getColabUrl(exp.notebookFilename)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-teal-200 bg-teal-50 hover:bg-teal-100 text-[11px] font-semibold text-teal-800"
                >
                  <ExternalLink className="w-3 h-3" /> Colab
                </a>
              </div>
              <Link
                href={`/laboratory/${exp.slug}/`}
                className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-teal-700"
              >
                Open Lab <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
