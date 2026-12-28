import { BLOOM_BADGE_STYLES, CO_BADGE_STYLES } from "@/lib/constants";
import type { BloomLevel, CourseOutcomeId } from "@/types/nlp";

export function COBadge({ co }: { co: CourseOutcomeId }) {
  const cls = CO_BADGE_STYLES[co] ?? "bg-slate-100 text-slate-800 border-slate-200";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-semibold font-mono ${cls}`}>
      {co}
    </span>
  );
}

export function BloomBadge({ level }: { level: BloomLevel }) {
  const cls = BLOOM_BADGE_STYLES[level] ?? "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-medium ${cls}`}>
      Bloom: {level}
    </span>
  );
}

export function TrackBadge({ track }: { track?: "python" | "java-oop" }) {
  if (!track) return null;
  if (track === "java-oop") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-amber-200 bg-amber-50 text-amber-900 text-[11px] font-semibold">
        Java OOP Track
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-sky-200 bg-sky-50 text-sky-900 text-[11px] font-semibold">
      Python / NLTK
    </span>
  );
}

export function SectionHeading({
  number,
  title,
  subtitle,
  icon,
}: {
  number?: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 mb-4">
      {number ? (
        <span className="w-7 h-7 rounded-lg bg-navy-900 text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
          {number}
        </span>
      ) : icon ? (
        <span className="w-8 h-8 rounded-lg bg-soft-blue-100 text-navy-900 flex items-center justify-center shrink-0 mt-0.5">
          {icon}
        </span>
      ) : null}
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-navy-950 tracking-tight leading-snug">
          {title}
        </h2>
        {subtitle && <p className="text-sm text-slate-600 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
