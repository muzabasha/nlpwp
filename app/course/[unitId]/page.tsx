import { notFound } from "next/navigation";
import {
  getExperimentsBySlugs,
  getTopicsByUnit,
  getUnitMeta,
  unitsMeta,
} from "@/lib/content";
import { UnitOverviewView } from "@/components/learning/UnitOverviewView";
import type { UnitId } from "@/types/nlp";

export function generateStaticParams() {
  return unitsMeta.map((u) => ({ unitId: u.id }));
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;
  const unit = getUnitMeta(unitId as UnitId);
  if (!unit) notFound();

  const topics = getTopicsByUnit(unit.id);
  const relatedExperiments = getExperimentsBySlugs(unit.relatedPracticals);

  return (
    <UnitOverviewView
      unit={unit}
      topics={topics}
      relatedExperiments={relatedExperiments}
    />
  );
}
