import { notFound } from "next/navigation";
import {
  allTopics,
  getAdjacentTopics,
  getExperimentsBySlugs,
  getTopic,
  getTopicsByUnit,
  getUnitMeta,
} from "@/lib/content";
import { TopicView } from "@/components/learning/TopicView";
import type { UnitId } from "@/types/nlp";

export function generateStaticParams() {
  return allTopics.map((t) => ({
    unitId: t.unitId,
    slug: t.slug,
  }));
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ unitId: string; slug: string }>;
}) {
  const { unitId, slug } = await params;
  const unit = getUnitMeta(unitId as UnitId);
  const topic = getTopic(unitId as UnitId, slug);
  if (!unit || !topic) notFound();

  const unitTopics = getTopicsByUnit(unit.id);
  const { prev, next } = getAdjacentTopics(unit.id, slug);
  const relatedPracticals = getExperimentsBySlugs(topic.relatedPracticals);

  return (
    <TopicView
      topic={topic}
      unit={unit}
      unitTopics={unitTopics}
      prevTopic={prev}
      nextTopic={next}
      relatedPracticals={relatedPracticals}
    />
  );
}
