import { Lightbulb, Terminal } from "lucide-react";
import { analogiesData } from "@/lib/content";
import { NLPPlaygroundClient } from "@/components/playground/NLPPlaygroundClient";
import { FunWithNLP } from "@/components/playground/FunWithNLP";

export default function PlaygroundPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <header className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900 text-white p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-200">
          <Terminal className="w-4 h-4" />
          Client-Side Experiential Sandbox • Zero Backend
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Interactive NLP Playground & Games
        </h1>
        <p className="text-sm sm:text-base text-sky-100/90 max-w-3xl">
          Inspect how raw text transforms step by step across 12 interactive operations, test intuition in Fun with NLP mini-games, and anchor theory through everyday analogies.
        </p>
      </header>

      <NLPPlaygroundClient />

      <FunWithNLP />

      <section id="analogies" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-teal-600" />
          <h2 className="text-xl font-bold text-navy-950">
            Analogy-Based Learning Reference Cards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analogiesData.map((a) => (
            <div key={a.id} className="subtle-card p-4 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="font-bold text-teal-700">{a.concept}</span>
                <span className="text-slate-400">{a.unit}</span>
              </div>
              <div className="text-sm font-bold text-navy-950">
                Analogy: {a.metaphor}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{a.everyday}</p>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Mapping:</strong> {a.nlpMapping}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
