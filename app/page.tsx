import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Play,
  Terminal,
  Trophy,
} from "lucide-react";
import { analogiesData, courseInfo, unitsMeta } from "@/lib/content";
import { TOTAL_EXPERIMENTS, TOTAL_TOPICS } from "@/lib/constants";
import { SyllabusOverviewZoom } from "@/components/learning/SyllabusOverviewZoom";
import { VideoOverviewPlayer } from "@/components/learning/VideoOverviewPlayer";
import { PdfOverviewViewer } from "@/components/learning/PdfOverviewViewer";

export default function HomePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white academic-grid-bg">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center rounded-xl bg-white/95 px-4 py-2.5 shadow-md border border-white/30">
              <Image
                src="/images/reva-logo.png"
                alt="REVA University, Bengaluru, India"
                width={260}
                height={64}
                priority
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-teal-500/25 border border-teal-300/50 text-teal-100 text-xs font-mono font-semibold">
                {courseInfo.courseCode} Theory (3 Cr) • {courseInfo.labCourseCode} Lab (2 Cr)
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-medium">
                {courseInfo.semester}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/25 border border-emerald-300/45 text-emerald-100 text-xs font-medium">
                Static Frontend • Open Access (No Login)
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              {courseInfo.title}: Experiential Learning Platform
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-3xl">
              {courseInfo.overview}
            </p>

            {/* Design Philosophy Strip */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {courseInfo.philosophy.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-md bg-white/15 border border-white/25 font-mono text-[11px] font-semibold text-teal-100">
                    {step}
                  </span>
                  {i < courseInfo.philosophy.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-sky-200/80" />
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/course/unit-1/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-sm shadow-lg shadow-teal-950/30 transition-colors"
              >
                <Play className="w-4 h-4" />
                Start Learning (Unit 1)
              </Link>
              <Link
                href="/playground/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-navy-950 hover:bg-soft-blue-100 font-bold text-sm transition-colors"
              >
                <Terminal className="w-4 h-4 text-teal-700" />
                Open NLP Playground
              </Link>
              <Link
                href="/laboratory/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm transition-colors"
              >
                <FlaskConical className="w-4 h-4 text-teal-200" />
                Practical Lab ({TOTAL_EXPERIMENTS} Experiments)
              </Link>
              <a
                href="https://scholar-sparkle-web.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500/25 hover:bg-sky-500/35 border border-sky-300/60 text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-sky-100" />
                Course Lead
                <ExternalLink className="w-3.5 h-3.5 text-sky-100" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* First-Time Student Onboarding Video */}
        <VideoOverviewPlayer
          src="/videos/Student_Onboarding_Plan.mp4"
          filename="Student_Onboarding_Plan.mp4"
          eyebrow="Start Here • First-Time User Guide"
          title="Student Onboarding Plan: How to Use This Platform Effectively"
          subtitle="Watch this walkthrough first to understand the 9-section lessons, 4-level Activity Tabs, Practical Lab, HOTS Assessments, and 60 Individual Projects."
          poster={undefined}
        />

        {/* Interactive Syllabus Overview Infographic */}
        <SyllabusOverviewZoom />

        {/* Course Video Overview Player */}
        <VideoOverviewPlayer />

        {/* Embedded Course PDF Study Guide */}
        <PdfOverviewViewer />

        {/* Embedded One Connected Story PDF Deck */}
        <PdfOverviewViewer
          src="/docs/NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
          filename="NLP_One_Connected_Story_Intelligent_Campus_Library.pdf"
          eyebrow="Connected Story Slide Deck (35-Page PDF • 0.5 MB)"
          title="One Connected Story: The Intelligent Campus Library (Units 1–4)"
          description="All topics across Units 1–4 unified into one continuous story — every topic includes Input → Process → Output traces, Story Relay hand-offs, and the 10 practical lab experiments."
          totalPages={35}
          initialPage={1}
          quickJumps={[
            { label: "Intro (p.1)", page: 1 },
            { label: "Journey (p.4)", page: 4 },
            { label: "Unit 1 (p.5)", page: 5 },
            { label: "Unit 2 (p.11)", page: 11 },
            { label: "Unit 3 (p.16)", page: 16 },
            { label: "Unit 4 (p.24)", page: 24 },
            { label: "Labs (p.30)", page: 30 },
            { label: "Summary (p.35)", page: 35 },
          ]}
        />

        {/* Four-Unit Overview */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Official Syllabus Modules
              </div>
              <h2 className="text-2xl font-extrabold text-navy-950 tracking-tight mt-0.5">
                Four Theory Units • {TOTAL_TOPICS} Nine-Section Topic Modules
              </h2>
            </div>
            <Link
              href="/course/overview/"
              className="text-sm font-semibold text-navy-900 hover:text-teal-700 inline-flex items-center gap-1"
            >
              Full Syllabus & Outcomes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {unitsMeta.map((unit) => (
              <Link
                key={unit.id}
                href={`/course/${unit.id}/`}
                className="subtle-card subtle-card-hover p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-navy-900 text-white font-mono text-xs font-bold">
                      UNIT {unit.number}
                    </span>
                    <span className="text-xs font-mono text-teal-700 font-semibold">
                      {unit.topicCount} Topics • {unit.hours}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy-950 leading-snug">
                    {unit.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {unit.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {unit.keyThemes.map((theme) => (
                      <span
                        key={theme}
                        className="px-2 py-0.5 rounded bg-soft-blue-50 border border-soft-blue-200 text-[11px] font-medium text-navy-900"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                  <span>Mapped to {unit.coMapping.join(", ")}</span>
                  <span className="inline-flex items-center gap-1">
                    Explore Unit {unit.number} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Interactive Platforms: Playground, Virtual Lab, Assessment, Challenges */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <FeatureTile
            href="/playground/"
            icon={<Terminal className="w-5 h-5 text-teal-700" />}
            title="Interactive NLP Playground"
            desc="Run 12 live text-processing stages in your browser — tokenization, lemmatization, N-grams, POS tags, sentiment & classification — plus 7 Fun with NLP games."
            cta="Launch Playground"
          />
          <FeatureTile
            href="/laboratory/"
            icon={<FlaskConical className="w-5 h-5 text-navy-800" />}
            title="Virtual Laboratory (10 Labs)"
            desc="Complete all 10 prescribed experiments from NLTK tokens and REVA IVR to spam classification with offline datasets, rubrics, and Colab .ipynb downloads."
            cta="Enter Virtual Lab"
          />
          <FeatureTile
            href="/assessments/"
            icon={<ClipboardCheck className="w-5 h-5 text-indigo-700" />}
            title="Assessment Centre"
            desc="Practice 48 CO- & Bloom-mapped items across 7 formats (MCQ, True/False, Fill-in-Blank, Match, Predict-Output, Short Answer, Conceptual)."
            cta="Start Practice Quiz"
          />
          <FeatureTile
            href="/challenges/"
            icon={<Trophy className="w-5 h-5 text-amber-600" />}
            title="Open-Ended Challenges"
            desc="Stretch beyond tutorials with 57 Python and Java coding challenges complete with constraints, hints, rubrics, and reference solutions."
            cta="Browse Challenges"
          />
        </section>

        {/* Analogy-Based Learning Preview */}
        <section className="subtle-card p-6 sm:p-8 space-y-5 bg-gradient-to-br from-white to-soft-blue-50/70">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-navy-950">
                  Analogy-Based Conceptual Intuition
                </h2>
                <p className="text-xs text-slate-700">
                  Anchor abstract NLP algorithms in unforgettable everyday mental models
                </p>
              </div>
            </div>
            <Link
              href="/playground/#analogies"
              className="text-xs font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
            >
              View All {analogiesData.length} Analogies <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analogiesData.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="font-bold text-teal-700">{item.concept}</span>
                  <span className="text-slate-600 font-medium">{item.unit}</span>
                </div>
                <div className="text-sm font-bold text-navy-950">
                  Like {item.metaphor}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {item.nlpMapping}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Objectives & Course Outcomes + Roadmap Snapshot */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="subtle-card p-6 space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-950">
                Course Objectives & Outcomes (CO1–CO6)
              </h2>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {courseInfo.outcomes.map((co) => (
                <li
                  key={co.id}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100"
                >
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-navy-900 text-white shrink-0">
                    {co.id}
                  </span>
                  <div className="min-w-0">
                    <p className="leading-snug text-slate-800">{co.description}</p>
                    <span className="text-[11px] font-medium text-teal-700">
                      Bloom&apos;s Level: {co.bloomLevel}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="subtle-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-teal-700" />
                <h2 className="text-lg font-bold text-navy-950">
                  15-Week Learning Roadmap
                </h2>
              </div>
              <Link href="/roadmap/" className="text-xs font-semibold text-teal-700 hover:underline">
                View Full Map
              </Link>
            </div>
            <ol className="space-y-2.5">
              {courseInfo.roadmap.map((stage) => (
                <li
                  key={stage.phase}
                  className="rounded-lg border border-slate-200 bg-white p-3 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-navy-900">
                      {stage.phase}: {stage.title}
                    </span>
                    <span className="font-mono text-[11px] text-teal-700 font-semibold">
                      {stage.weeks}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {stage.description}
                  </p>
                  <div className="text-[11px] font-mono text-slate-600">{stage.focus}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}

function FeatureTile({
  href,
  icon,
  title,
  desc,
  cta,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="subtle-card subtle-card-hover p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-2">
        <div className="w-10 h-10 rounded-xl bg-soft-blue-100 flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-base font-bold text-navy-950">{title}</h3>
        <p className="text-xs text-slate-700 leading-relaxed">{desc}</p>
      </div>
      <span className="text-xs font-bold text-teal-700 inline-flex items-center gap-1">
        {cta} <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </Link>
  );
}
