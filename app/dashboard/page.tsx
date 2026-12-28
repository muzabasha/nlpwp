import { allExperiments, allTopics, unitsMeta } from "@/lib/content";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export default function DashboardPage() {
  return (
    <DashboardClient
      units={unitsMeta}
      topics={allTopics}
      experiments={allExperiments}
    />
  );
}
