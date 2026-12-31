import { Rocket } from "lucide-react";
import { allProjects } from "@/lib/content";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <Rocket className="w-4 h-4" />
          Individual Assignment Projects • 60 Open-Ended Topics • GitHub + Flipped Classroom
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Individual Open-Ended NLP Projects
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          60 unique real-world NLP projects across Units 1–4 with clear objectives, measurable outcomes, student guidelines, GitHub push workflow, and a 10-minute flipped-classroom discussion format.
        </p>
      </header>

      <ProjectsClient projects={allProjects} />
    </div>
  );
}
