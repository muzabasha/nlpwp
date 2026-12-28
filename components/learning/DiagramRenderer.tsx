import { ArrowRight } from "lucide-react";
import type { DiagramSpec } from "@/types/nlp";

export function DiagramRenderer({ diagram }: { diagram: DiagramSpec }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-soft-blue-50/50 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <h4 className="text-sm font-bold text-navy-950">{diagram.title}</h4>
        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
          {diagram.type} illustration
        </span>
      </div>

      {diagram.type === "table" && diagram.tableHeaders && diagram.tableRows ? (
        <div className="overflow-x-auto clean-scroll rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-navy-900 text-white">
              <tr>
                {diagram.tableHeaders.map((h, i) => (
                  <th key={i} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {diagram.tableRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-soft-blue-50/60">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2 text-slate-700 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : diagram.nodes && diagram.nodes.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {diagram.nodes.map((node, idx) => (
            <div key={node.id || idx} className="flex items-center gap-2 sm:gap-3">
              <div
                className={`rounded-lg border px-3.5 py-2.5 min-w-[120px] shadow-xs ${
                  node.highlight
                    ? "bg-navy-900 text-white border-navy-800"
                    : "bg-white text-navy-950 border-slate-200"
                }`}
              >
                <div className="text-xs font-bold leading-snug">{node.label}</div>
                {node.sublabel && (
                  <div
                    className={`text-[11px] mt-0.5 leading-snug ${
                      node.highlight ? "text-teal-200" : "text-slate-500"
                    }`}
                  >
                    {node.sublabel}
                  </div>
                )}
              </div>
              {idx < diagram.nodes!.length - 1 && (
                <ArrowRight className="w-4 h-4 text-teal-600 shrink-0" />
              )}
            </div>
          ))}
        </div>
      ) : null}

      <p className="mt-3 text-xs text-slate-600 italic">{diagram.caption}</p>
    </div>
  );
}
