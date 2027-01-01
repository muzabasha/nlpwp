import Link from "next/link";
import { ArrowRight, Compass, Lightbulb } from "lucide-react";
import { allExperiments, allTopics, analogiesData, courseInfo, unitsMeta } from "@/lib/content";
import { RoadmapMindMap, type MindMapNode } from "@/components/learning/RoadmapMindMap";

const UNIT_ACCENTS: Record<string, MindMapNode["accent"]> = {
  "unit-1": "navy",
  "unit-2": "teal",
  "unit-3": "indigo",
  "unit-4": "emerald",
};

function buildMindMapNodes(): MindMapNode[] {
  const theoryUnitNodes: MindMapNode[] = unitsMeta.map((unit) => {
    const unitTopics = allTopics.filter((t) => t.unitId === unit.id);
    const accent = UNIT_ACCENTS[unit.id] ?? "teal";

    return {
      id: `mm-${unit.id}`,
      label: `Unit ${unit.number}: ${unit.title}`,
      meta: `${unitTopics.length} Topics • ${unit.hours} Hours • ${unit.subtitle}`,
      href: `/course/${unit.id}/`,
      track: "theory",
      level: "unit",
      accent,
      children: unitTopics.map((topic, idx) => {
        const topicHref = `/course/${unit.id}/${topic.slug}/`;

        const keyTermChildren: MindMapNode[] = (topic.background?.terminology || [])
          .slice(0, 6)
          .map((kt, ki) => ({
            id: `mm-${topic.id}-kt-${ki}`,
            label: kt.term,
            meta: kt.definition,
            href: `${topicHref}#background`,
            track: "theory",
            level: "subsubtopic",
            accent,
          }));

        const algoChildren: MindMapNode[] = (topic.methodology?.algorithmSteps || [])
          .slice(0, 6)
          .map((step, si) => ({
            id: `mm-${topic.id}-algo-${si}`,
            label: `Step ${si + 1}: ${step}`,
            href: `${topicHref}#methodology`,
            track: "theory",
            level: "subsubtopic",
            accent,
          }));

        const mathChildren: MindMapNode[] = topic.methodology?.mathRepresentation
          ? [
              ...(topic.methodology.mathRepresentation.variables || []).map((v, vi) => ({
                id: `mm-${topic.id}-var-${vi}`,
                label: `${v.symbol.replace(/\\/g, "")} = ${v.meaning}`,
                href: `${topicHref}#methodology`,
                track: "theory" as const,
                level: "subsubtopic" as const,
                accent,
              })),
              ...(topic.methodology.mathRepresentation.example
                ? [
                    {
                      id: `mm-${topic.id}-ex`,
                      label: `Worked Example`,
                      meta: topic.methodology.mathRepresentation.example,
                      href: `${topicHref}#methodology`,
                      track: "theory" as const,
                      level: "subsubtopic" as const,
                      accent,
                    },
                  ]
                : []),
            ]
          : [];

        const colabChildren: MindMapNode[] = (topic.colabImplementation?.cells || [])
          .slice(0, 8)
          .map((cell) => ({
            id: `mm-${topic.id}-cell-${cell.cellNumber}`,
            label: `Cell ${cell.cellNumber}: ${cell.title}`,
            meta: cell.explanation,
            href: `${topicHref}#colab`,
            track: "theory",
            level: "subsubtopic",
            accent,
          }));

        const subtopics: MindMapNode[] = [
          ...(keyTermChildren.length > 0
            ? [
                {
                  id: `mm-${topic.id}-sub-concepts`,
                  label: "Core Concepts & Key Terms",
                  meta: `${keyTermChildren.length} foundational terms`,
                  href: `${topicHref}#background`,
                  track: "theory" as const,
                  level: "subtopic" as const,
                  accent,
                  children: keyTermChildren,
                },
              ]
            : []),
          ...(algoChildren.length > 0
            ? [
                {
                  id: `mm-${topic.id}-sub-algo`,
                  label: "Algorithmic Pipeline & Steps",
                  meta: `${algoChildren.length} sequential steps`,
                  href: `${topicHref}#methodology`,
                  track: "theory" as const,
                  level: "subtopic" as const,
                  accent,
                  children: algoChildren,
                },
              ]
            : []),
          ...(mathChildren.length > 0
            ? [
                {
                  id: `mm-${topic.id}-sub-math`,
                  label: "Mathematical Equation, Terms & Worked Example",
                  meta: topic.methodology?.mathRepresentation?.explanation,
                  href: `${topicHref}#methodology`,
                  track: "theory" as const,
                  level: "subtopic" as const,
                  accent,
                  children: mathChildren,
                },
              ]
            : []),
          ...(colabChildren.length > 0
            ? [
                {
                  id: `mm-${topic.id}-sub-colab`,
                  label: "Colab Notebook & Dual Approach (With API / Pure Python)",
                  meta: topic.colabImplementation?.notebookFilename,
                  href: `${topicHref}#colab`,
                  track: "theory" as const,
                  level: "subtopic" as const,
                  accent,
                  children: colabChildren,
                },
              ]
            : []),
        ];

        return {
          id: `mm-${topic.id}`,
          label: `${unit.number}.${idx + 1} ${topic.title}`,
          meta: `${topic.coMapping.join(", ")} • ${topic.bloomLevel} • ${topic.subtitle}`,
          href: topicHref,
          track: "theory",
          level: "topic",
          accent,
          children: subtopics,
        };
      }),
    };
  });

  const labUnitNode: MindMapNode = {
    id: "mm-laboratory",
    label: "Practical Laboratory (B24EA0604)",
    meta: `${allExperiments.length} Prescribed Experiments • 2 Credits • 28 Contact Hours`,
    href: "/laboratory/",
    track: "lab",
    level: "unit",
    accent: "violet",
    children: allExperiments.map((exp) => {
      const expHref = `/laboratory/${exp.slug}/`;
      const algoChildren: MindMapNode[] = (exp.algorithm || []).map((step, si) => ({
        id: `mm-${exp.id}-algo-${si}`,
        label: `Step ${si + 1}: ${step}`,
        href: expHref,
        track: "lab",
        level: "subsubtopic",
        accent: "violet",
      }));

      const cellChildren: MindMapNode[] = (exp.cells || []).map((cell) => ({
        id: `mm-${exp.id}-cell-${cell.cellNumber}`,
        label: `Cell ${cell.cellNumber}: ${cell.title}`,
        meta: cell.explanation,
        href: expHref,
        track: "lab",
        level: "subsubtopic",
        accent: "violet",
      }));

      const rubricChildren: MindMapNode[] = (exp.rubric || []).map((r, ri) => ({
        id: `mm-${exp.id}-rubric-${ri}`,
        label: `${r.criterion} (${r.marks} marks)`,
        meta: r.excellent,
        href: expHref,
        track: "lab",
        level: "subsubtopic",
        accent: "violet",
      }));

      const subtopics: MindMapNode[] = [
        {
          id: `mm-${exp.id}-sub-aim`,
          label: "Aim & Algorithm Steps",
          meta: exp.aim,
          href: expHref,
          track: "lab",
          level: "subtopic",
          accent: "violet",
          children: algoChildren,
        },
        {
          id: `mm-${exp.id}-sub-colab`,
          label: "Colab 8-Cell Lab & Dual Approach (With API / Pure Python)",
          meta: exp.notebookFilename,
          href: expHref,
          track: "lab",
          level: "subtopic",
          accent: "violet",
          children: cellChildren,
        },
        ...(rubricChildren.length > 0
          ? [
              {
                id: `mm-${exp.id}-sub-rubric`,
                label: "Assessment Rubric & Viva Preparation",
                meta: `${exp.vivaQuestions?.length || 0} viva questions`,
                href: expHref,
                track: "lab" as const,
                level: "subtopic" as const,
                accent: "violet" as const,
                children: rubricChildren,
              },
            ]
          : []),
      ];

      return {
        id: `mm-${exp.id}`,
        label: `Exp ${String(exp.number).padStart(2, "0")}: ${exp.title}`,
        meta: `${exp.coMapping.join(", ")} • ${exp.bloomLevel} • ${exp.notebookFilename}`,
        href: expHref,
        track: "lab",
        level: "topic",
        accent: "violet",
        children: subtopics,
      };
    }),
  };

  return [...theoryUnitNodes, labUnitNode];
}

export default function RoadmapPage() {
  const mindMapNodes = buildMindMapNodes();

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

      {/* Interactive Curriculum Mind Map */}
      <RoadmapMindMap
        nodes={mindMapNodes}
        totalTheoryTopics={allTopics.length}
        totalLabExperiments={allExperiments.length}
      />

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
