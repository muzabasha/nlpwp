import { notFound } from "next/navigation";
import { allExperiments, getExperimentBySlug } from "@/lib/content";
import { ExperimentView } from "@/components/laboratory/ExperimentView";

export function generateStaticParams() {
  return allExperiments.map((e) => ({ slug: e.slug }));
}

export default async function ExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) notFound();

  const idx = allExperiments.findIndex((e) => e.slug === slug);
  const prevExperiment = idx > 0 ? allExperiments[idx - 1] : null;
  const nextExperiment =
    idx < allExperiments.length - 1 ? allExperiments[idx + 1] : null;

  return (
    <ExperimentView
      experiment={experiment}
      prevExperiment={prevExperiment}
      nextExperiment={nextExperiment}
    />
  );
}
