import courseJson from "@/content/theory/course-info.json";
import labCourseJson from "@/content/laboratory/course-info.json";
import unitsJson from "@/content/units.json";
import analogiesJson from "@/content/analogies.json";
import selfLearningJson from "@/content/enrichment/self-learning.json";
import { unit1Topics } from "@/content/theory/unit-1";
import { unit2Topics } from "@/content/theory/unit-2";
import { unit3Topics } from "@/content/theory/unit-3";
import { unit4Topics } from "@/content/theory/unit-4";
import { experimentsPart1 } from "@/content/laboratory/experiments-1-6";
import { experimentsPart2 } from "@/content/laboratory/experiments-7-12";
import { quizQuestions } from "@/content/quizzes";
import { hotsScenarioQuestions } from "@/content/assessments/hots-questions";
import { openEndedProjects } from "@/content/projects/all-projects";
import type {
  CourseInfo,
  HotsScenarioQuestion,
  LabCourseInfo,
  OpenEndedProject,
  PracticalExperiment,
  QuizQuestion,
  SelfLearningData,
  TopicContent,
  UnitId,
  UnitMeta,
} from "@/types/nlp";

export interface AnalogyItem {
  id: string;
  concept: string;
  unit: string;
  metaphor: string;
  everyday: string;
  nlpMapping: string;
  takeaway: string;
}

export const courseInfo: CourseInfo = courseJson as CourseInfo;
export const labCourseInfo: LabCourseInfo = labCourseJson as LabCourseInfo;
export const unitsMeta: UnitMeta[] = unitsJson as UnitMeta[];
export const analogiesData: AnalogyItem[] = analogiesJson as AnalogyItem[];
export const selfLearningData: SelfLearningData = selfLearningJson as SelfLearningData;

export const allTopics: TopicContent[] = [
  ...unit1Topics,
  ...unit2Topics,
  ...unit3Topics,
  ...unit4Topics,
].sort((a, b) => {
  if (a.unitId !== b.unitId) return a.unitId.localeCompare(b.unitId);
  return a.order - b.order;
});

export const allExperiments: PracticalExperiment[] = [
  ...experimentsPart1,
  ...experimentsPart2,
].sort((a, b) => a.number - b.number);

export const allQuizQuestions: QuizQuestion[] = quizQuestions;

export const allHotsQuestions: HotsScenarioQuestion[] = hotsScenarioQuestions;

export const allProjects: OpenEndedProject[] = openEndedProjects;

export function getUnitMeta(unitId: UnitId): UnitMeta | undefined {
  return unitsMeta.find((u) => u.id === unitId);
}

export function getTopicsByUnit(unitId: UnitId): TopicContent[] {
  return allTopics
    .filter((t) => t.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

export function getTopic(unitId: UnitId, slug: string): TopicContent | undefined {
  return allTopics.find((t) => t.unitId === unitId && t.slug === slug);
}

export function getAdjacentTopics(unitId: UnitId, slug: string): {
  prev: TopicContent | null;
  next: TopicContent | null;
} {
  const unitTopics = getTopicsByUnit(unitId);
  const idx = unitTopics.findIndex((t) => t.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? unitTopics[idx - 1] : null,
    next: idx < unitTopics.length - 1 ? unitTopics[idx + 1] : null,
  };
}

export function getExperimentBySlug(slug: string): PracticalExperiment | undefined {
  return allExperiments.find((e) => e.slug === slug);
}

export function getExperimentsBySlugs(slugs: string[]): PracticalExperiment[] {
  return slugs
    .map((slug) => getExperimentBySlug(slug))
    .filter((e): e is PracticalExperiment => Boolean(e));
}

export function getQuizzesByUnit(unitId: UnitId): QuizQuestion[] {
  return allQuizQuestions.filter((q) => q.unitId === unitId);
}
