import courseJson from "@/content/course.json";
import unitsJson from "@/content/units.json";
import analogiesJson from "@/content/analogies.json";
import { unit1ATopics } from "@/content/topics/unit1a";
import { unit1BTopics } from "@/content/topics/unit1b";
import { unit2TextATopics } from "@/content/topics/unit2-text-a";
import { unit2TextBTopics } from "@/content/topics/unit2-text-b";
import { unit2OopATopics } from "@/content/topics/unit2-oop-a";
import { unit2OopBTopics } from "@/content/topics/unit2-oop-b";
import { unit3Topics } from "@/content/topics/unit3";
import { unit4Topics } from "@/content/topics/unit4";
import { experimentsPart1 } from "@/content/experiments/part1";
import { experimentsPart2 } from "@/content/experiments/part2";
import { quizQuestions } from "@/content/quizzes";
import type {
  CourseInfo,
  PracticalExperiment,
  QuizQuestion,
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
export const unitsMeta: UnitMeta[] = unitsJson as UnitMeta[];
export const analogiesData: AnalogyItem[] = analogiesJson as AnalogyItem[];

export const allTopics: TopicContent[] = [
  ...unit1ATopics,
  ...unit1BTopics,
  ...unit2TextATopics,
  ...unit2TextBTopics,
  ...unit2OopATopics,
  ...unit2OopBTopics,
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
