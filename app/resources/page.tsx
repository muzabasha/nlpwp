import Link from "next/link";
import {
  BookOpen,
  Code2,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Terminal,
} from "lucide-react";
import { allExperiments, allTopics, courseInfo, getTopicsByUnit } from "@/lib/content";
import { Unit1PresentationsSection } from "@/components/resources/Unit1PresentationsSection";
import {
  GITHUB_REPO_URL,
  getColabUrl,
  getGithubNotebookUrl,
  getNotebookDownloadPath,
} from "@/lib/constants";

export default function ResourcesPage() {
  const unit1Topics = getTopicsByUnit("unit-1");
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <FolderGit2 className="w-4 h-4" />
          Curated Open References • Downloadable Notebooks • Cheat Sheets
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          NLP Learning Resources & Notebook Vault
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          Access prescribed textbooks, academic journals, NPTEL MOOCs, downloadable <code className="font-mono">.ipynb</code> files for all 12 lab experiments and 52 theory topic modules, plus verified Google Colab launch links.
        </p>
      </header>

      {/* Textbooks & References */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="subtle-card p-6 space-y-3">
          <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-700" />
            Prescribed Textbooks &amp; Official References
          </h2>
          {courseInfo.textbooks.map((b, i) => (
            <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1">
              <div className="font-bold text-navy-950 text-sm">{b.title}</div>
              <div className="text-teal-800 font-medium">
                {b.authors} • {b.publisher}
              </div>
              <p className="text-slate-600 leading-relaxed">{b.note}</p>
            </div>
          ))}
          {courseInfo.journals && (
            <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-3.5 text-xs space-y-1">
              <div className="font-bold text-navy-950">Prescribed Journals / Magazines</div>
              <ul className="list-disc pl-4 text-slate-700">
                {courseInfo.journals.map((j) => (
                  <li key={j}>{j}</li>
                ))}
              </ul>
            </div>
          )}
          {courseInfo.nptelLinks && (
            <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-3.5 text-xs space-y-1.5">
              <div className="font-bold text-navy-950">SWAYAM / NPTEL / MOOCs</div>
              {courseInfo.nptelLinks.map((n) => (
                <a
                  key={n.url}
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-teal-800 font-semibold hover:underline"
                >
                  {n.title} <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="subtle-card p-6 space-y-3">
            <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-navy-800" />
              Python & NLTK Quick Reference
            </h2>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="font-mono text-navy-900">nltk.word_tokenize(s) / sent_tokenize(s)</strong> — Standard token and sentence splitters (download <code className="font-mono">punkt</code> / <code className="font-mono">punkt_tab</code>).
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="font-mono text-navy-900">nltk.FreqDist / ConditionalFreqDist</strong> — Fast frequency and conditional distribution counters for corpus profiling.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="font-mono text-navy-900">nltk.corpus.wordnet.synsets(word)</strong> — Lexical semantic network for synonyms, hypernyms, hyponyms, and path similarity.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="font-mono text-navy-900">UnigramTagger / BigramTagger / RegexpTagger</strong> — Composable backoff sequence taggers (Unit 3).
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="font-mono text-navy-900">NaiveBayesClassifier / MaxentClassifier</strong> — Feature-dictionary supervised classifiers (Unit 4).
              </li>
            </ul>
          </div>

          <div className="subtle-card p-6 space-y-2">
            <h2 className="text-base font-bold text-navy-950 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-amber-600" />
              Source Code & Colab Integration
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every Google Colab button points directly to the corresponding verified notebook inside the GitHub repository:
            </p>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-700 hover:underline"
            >
              {GITHUB_REPO_URL} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Downloadable Course PDFs & Study Guides */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
          <FileText className="w-5 h-5 text-teal-700" />
          Course Slide Decks &amp; Visual Study Guides (PDF)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
                62-Page Slide Deck • 1.0 MB • Units 1–4
              </div>
              <h3 className="text-sm sm:text-base font-bold text-navy-950">
                One Connected Story: The Intelligent Campus Library
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                All Unit 1–4 topics connected into one continuous campus library narrative with Input → Illustration → Output traces, Story Relay hand-offs, and mathematical models.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="/docs/NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
                download="NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-teal-300" />
                Download PDF
              </a>
              <a
                href="/docs/NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-navy-900 text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
                Open in Tab
              </a>
              <Link
                href="/course/unit-1/"
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline ml-auto"
              >
                View in Unit 1 →
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700">
                5-Page Visual Study Guide • 24.8 MB
              </div>
              <h3 className="text-sm sm:text-base font-bold text-navy-950">
                How Python Learns Human Language
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-resolution visual overview of how Python and NLTK transform raw text into structured linguistic features, tags, and predictions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="/docs/How_Python_Learns_Human_Language.pdf"
                download="How_Python_Learns_Human_Language.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-teal-300" />
                Download PDF
              </a>
              <a
                href="/docs/How_Python_Learns_Human_Language.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-navy-900 text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
                Open in Tab
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Unit 1 Topic-Wise Interactive Presentations */}
      <Unit1PresentationsSection topics={unit1Topics} />

      {/* 10 Practical Experiment Notebooks */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950">
          Practical Laboratory Notebooks (12 Prescribed Experiments)
        </h2>
        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200">
          <table className="w-full text-xs text-left">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th className="px-3.5 py-2.5">#</th>
                <th className="px-3.5 py-2.5">Experiment</th>
                <th className="px-3.5 py-2.5">Notebook File</th>
                <th className="px-3.5 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {allExperiments.map((exp) => (
                <tr key={exp.id} className="hover:bg-soft-blue-50/40">
                  <td className="px-3.5 py-2.5 font-mono font-bold text-navy-900">
                    {String(exp.number).padStart(2, "0")}
                  </td>
                  <td className="px-3.5 py-2.5 font-medium text-navy-950">
                    <Link href={`/laboratory/${exp.slug}/`} className="hover:text-teal-700">
                      {exp.title}
                    </Link>
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-500">
                    {exp.notebookFilename}
                  </td>
                  <td className="px-3.5 py-2.5 text-right whitespace-nowrap space-x-2">
                    <a
                      href={getNotebookDownloadPath(exp.notebookFilename)}
                      download={exp.notebookFilename}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-navy-900 text-white font-semibold hover:bg-navy-800"
                    >
                      <Download className="w-3 h-3" /> Download
                    </a>
                    <a
                      href={getColabUrl(exp.notebookFilename)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-teal-700 text-white font-semibold hover:bg-teal-800"
                    >
                      <ExternalLink className="w-3 h-3" /> Colab
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* All 47 Topic Notebooks */}
      <section className="subtle-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-navy-950">
          Topic-Wise Colab Notebooks ({allTopics.length} Topics)
        </h2>
        <div className="overflow-x-auto clean-scroll rounded-xl border border-slate-200 max-h-[520px]">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 text-navy-950 sticky top-0">
              <tr>
                <th className="px-3.5 py-2.5">Unit</th>
                <th className="px-3.5 py-2.5">Topic</th>
                <th className="px-3.5 py-2.5">Language</th>
                <th className="px-3.5 py-2.5 text-right">Notebook Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {allTopics.map((t) => {
                const fn = t.colabImplementation.notebookFilename;
                return (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="px-3.5 py-2 font-mono uppercase text-slate-500">
                      {t.unitId}
                    </td>
                    <td className="px-3.5 py-2 font-medium text-navy-950">
                      <Link
                        href={`/course/${t.unitId}/${t.slug}/`}
                        className="hover:text-teal-700"
                      >
                        {t.order}. {t.title}
                      </Link>
                    </td>
                    <td className="px-3.5 py-2 font-mono uppercase text-teal-800">
                      {t.colabImplementation.primaryLanguage}
                    </td>
                    <td className="px-3.5 py-2 text-right whitespace-nowrap space-x-2">
                      <a
                        href={getNotebookDownloadPath(fn)}
                        download={fn}
                        className="text-navy-900 font-semibold hover:underline"
                      >
                        Download
                      </a>
                      <a
                        href={getGithubNotebookUrl(fn)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:underline"
                      >
                        GitHub
                      </a>
                      <a
                        href={getColabUrl(fn)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 font-semibold hover:underline"
                      >
                        Colab
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
