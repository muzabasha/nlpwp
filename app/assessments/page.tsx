import { ClipboardCheck } from "lucide-react";
import { allHotsQuestions, allQuizQuestions } from "@/lib/content";
import { AssessmentCentreClient } from "@/components/assessments/AssessmentCentreClient";

export default function AssessmentsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <ClipboardCheck className="w-4 h-4" />
          Self-Assessment Centre • {allQuizQuestions.length} Quiz Questions • {allHotsQuestions.length} HOTS Scenarios
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          NLP Assessments & Interactive Quizzes
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          Test conceptual clarity, Python/Java code prediction, terminology, and evaluation reasoning across all four units — mapped to CO1–CO6 and Bloom&apos;s taxonomy.
        </p>
      </header>

      <AssessmentCentreClient
        questions={allQuizQuestions}
        hotsQuestions={allHotsQuestions}
      />
    </div>
  );
}
