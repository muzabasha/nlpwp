"use client";

import React, { useState } from "react";
import { Info, MessageSquare, Users } from "lucide-react";
import type { DiscussionPrompt } from "@/types/nlp";
import { useLearningProgress } from "@/hooks/useLearningProgress";

export function ThinkPairShare({
  topicId,
  discussion,
}: {
  topicId: string;
  discussion: DiscussionPrompt;
}) {
  const { progress, saveDiscussionNote, hydrated } = useLearningProgress();
  const [showSamples, setShowSamples] = useState(true);
  const note = hydrated ? progress.discussionNotes[topicId] ?? "" : "";

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 sm:px-5 py-3.5 bg-soft-blue-50 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 text-sm font-bold text-navy-950">
          <Users className="w-4 h-4 text-teal-700" />
          Think–Pair–Share Reflection (Local Activity)
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
          <Info className="w-3 h-3 text-sky-700" />
          Browser-only • Not a live forum
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            1. Think (Individual Prompt)
          </div>
          <p className="text-sm font-medium text-navy-950 leading-relaxed">
            {discussion.prompt}
          </p>
        </div>

        <div>
          <label
            htmlFor={`tps-${topicId}`}
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Your Reflection Notes (saved in this browser only)
          </label>
          <textarea
            id={`tps-${topicId}`}
            value={note}
            onChange={(e) => saveDiscussionNote(topicId, e.target.value)}
            rows={3}
            placeholder="Draft your viewpoint before comparing with sample peer perspectives..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
          />
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700 leading-relaxed">
          <strong className="font-semibold text-navy-900">2. Pair Discussion Guide: </strong>
          {discussion.pairGuidance}
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              3. Share — Preloaded Sample Student Perspectives
            </span>
            <button
              type="button"
              onClick={() => setShowSamples((s) => !s)}
              className="text-xs font-medium text-teal-700 hover:underline"
            >
              {showSamples ? "Hide Samples" : "Show Samples"}
            </button>
          </div>

          {showSamples && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {discussion.sampleResponses.map((sr, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed"
                >
                  <div className="flex items-center gap-1.5 font-semibold text-navy-900 mb-1">
                    <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
                    {sr.persona}
                  </div>
                  <p className="text-slate-600">{sr.response}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
