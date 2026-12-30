"use client";

import React, { useState } from "react";
import { Bot, CheckCircle2, HelpCircle, MessageCircle, Send, Sparkles, XCircle } from "lucide-react";

type GameTab =
  | "sentiment"
  | "ambiguity"
  | "nextword"
  | "spam"
  | "hiddenword"
  | "chatbot"
  | "sarcasm";

const SENTIMENT_ITEMS = [
  {
    text: "The NLP lab notebook was super clear, although debugging regex at 2 AM was exhausting.",
    options: ["Positive", "Negative", "Mixed / Neutral"],
    answer: 2,
    why: "'super clear' is positive while 'exhausting' is negative, making the overall tone mixed.",
  },
  {
    text: "I couldn't believe how smoothly our Naive Bayes classifier separated spam from urgent campus notices!",
    options: ["Positive", "Negative", "Mixed / Neutral"],
    answer: 0,
    why: "'couldn't believe' acts as positive surprise here, reinforced by 'smoothly'!",
  },
  {
    text: "Not a single test case passed after deploying the broken tokenizer.",
    options: ["Positive", "Negative", "Mixed / Neutral"],
    answer: 1,
    why: "Negation ('Not a single') plus 'broken' conveys clear negative frustration.",
  },
];

const AMBIGUITY_ITEMS = [
  {
    sentence: "I saw the student with the telescope.",
    options: [
      "Lexical ambiguity (two meanings of 'saw')",
      "Syntactic / PP-attachment ambiguity (who has the telescope?)",
      "Morphological ambiguity",
    ],
    answer: 1,
    why: "'with the telescope' can attach to the verb 'saw' (instrument you used) or the noun 'student' (the student was holding it).",
  },
  {
    sentence: "They can fish in the river.",
    options: [
      "Lexical + POS ambiguity ('can' = modal/noun, 'fish' = verb/noun)",
      "Only capitalization ambiguity",
      "No ambiguity at all",
    ],
    answer: 0,
    why: "Either 'can' is a modal verb + 'fish' is a verb (able to catch fish), OR 'can' is a verb (put into cans) + 'fish' is a noun!",
  },
];

const NEXT_WORD_ITEMS = [
  {
    prefix: "Before running Naive Bayes, we must split raw text into discrete ____",
    candidates: ["tokens", "polygons", "voltages"],
    answer: 0,
    why: "Trigram/context clues ('raw text', 'split', 'discrete') give highest P(w | context) to 'tokens'.",
  },
  {
    prefix: "In WordNet, 'dog' is a hyponym of the broader category ____",
    candidates: ["canine", "keyboard", "semester"],
    answer: 0,
    why: "Semantic relatedness places 'canine' / 'animal' as the hypernym above 'dog'.",
  },
];

const SPAM_ITEMS = [
  {
    email: "CONGRATS! Claim your FREE Rs. 50,000 campus voucher NOW — click bit.ly/verify-bank-pin!",
    isSpam: true,
    why: "All-caps urgency ('CONGRATS', 'FREE', 'NOW') and credential phishing ('verify-bank-pin') are strong spam indicators.",
  },
  {
    email: "Reminder: B24EA0602 NLP Unit 3 quiz practice link is available for B.Tech VI Semester students.",
    isSpam: false,
    why: "Specific course code (B24EA0602), neutral academic tone, and no suspicious financial urgency.",
  },
];

const HIDDEN_WORD_ITEMS = [
  {
    clue: "The process of reducing 'running', 'runs', and 'ran' to their dictionary base form 'run' using vocabulary knowledge.",
    answer: "lemmatization",
    hint: "Starts with L, ends with -ization (compare with stemming).",
  },
  {
    clue: "A metric computed as len(set(text)) / len(text) measuring vocabulary richness.",
    answer: "lexical diversity",
    hint: "Two words: Lexical D________.",
  },
];

const SARCASM_ITEMS = [
  {
    text: "Oh wonderful, my Colab runtime disconnected right before saving 100 epochs. Best afternoon ever!",
    sarcastic: true,
    why: "Extreme positive words ('wonderful', 'Best afternoon ever') paired with a frustrating failure event signal verbal irony / sarcasm.",
  },
  {
    text: "Our team finished Experiment 8 early and compared TF-IDF summaries side by side.",
    sarcastic: false,
    why: "Straightforward factual accomplishment with consistent positive/neutral framing.",
  },
];

function respondBot(input: string): string {
  const q = input.toLowerCase();
  if (/hello|hi|hey|namaste/.test(q)) {
    return "Hello! I am a rule-based NLP Study Bot. Ask me about tokenization, WordNet, POS tagging, Naive Bayes, or REVA B22EHS522!";
  }
  if (/token/.test(q)) {
    return "Tokenization splits raw text into units (words or sentences). Think of LEGO bricks! Try it in Unit 1 Topic 2 or Lab Experiment 1.";
  }
  if (/wordnet|synset/.test(q)) {
    return "WordNet groups English words into synsets (sets of synonyms) linked by hypernyms (broader) and hyponyms (narrower). Check Unit 1 Topic 10!";
  }
  if (/pos|tag/.test(q)) {
    return "POS tagging assigns grammatical roles (NN, VB, JJ) using context — like conference badges! See Unit 3 for N-gram and Brill taggers.";
  }
  if (/naive bayes|spam|classif/.test(q)) {
    return "Naive Bayes combines P(class) and word likelihoods P(word|class) with Laplace smoothing. Explore Unit 4 and Lab Experiment 10!";
  }
  if (/java|oop|interface|lambda/.test(q)) {
    return "Unit 2 Part B covers Java OOP separately from Python: classes, constructors, static members, packages, interfaces, and lambdas!";
  }
  return "Interesting question! Remember I'm a simple pattern-matching chatbot (no LLM backend). Try asking about 'tokenization', 'WordNet', 'POS tagging', 'Naive Bayes', or 'Java'!";
}

export function FunWithNLP() {
  const [tab, setTab] = useState<GameTab>("sentiment");
  const [picks, setPicks] = useState<Record<string, number | boolean>>({});
  const [hiddenGuess, setHiddenGuess] = useState<Record<number, string>>({});
  const [chatInput, setChatInput] = useState("");
  const [chatLog, setChatLog] = useState<{ role: "bot" | "user"; text: string }[]>([
    {
      role: "bot",
      text: "Hi! I'm a lightweight rule-based NLP Mini-Bot running purely in your browser. Ask me about 'tokenization', 'WordNet', 'POS tagging', 'Naive Bayes', or 'Java'!",
    },
  ]);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatLog((prev) => [
      ...prev,
      { role: "user", text: msg },
      { role: "bot", text: respondBot(msg) },
    ]);
    setChatInput("");
  };

  const tabs: { id: GameTab; label: string }[] = [
    { id: "sentiment", label: "Guess the Sentiment" },
    { id: "ambiguity", label: "Find the Ambiguity" },
    { id: "nextword", label: "Predict Next Word" },
    { id: "spam", label: "Detect Spam" },
    { id: "hiddenword", label: "Identify Hidden Term" },
    { id: "chatbot", label: "Mini Rule Chatbot" },
    { id: "sarcasm", label: "Understand Sarcasm" },
  ];

  return (
    <div className="subtle-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-navy-950 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-teal-600" />
            Fun with NLP — 7 Mini Interactive Games
          </h2>
          <p className="text-xs text-slate-600">
            Sharpen intuition on ambiguity, context, sarcasm, spam cues, and conversational rules.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              tab === t.id
                ? "bg-navy-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-soft-blue-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "sentiment" && (
        <div className="space-y-3">
          {SENTIMENT_ITEMS.map((item, idx) => {
            const key = `sent-${idx}`;
            const picked = picks[key] as number | undefined;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                <p className="text-sm font-medium text-navy-950">&ldquo;{item.text}&rdquo;</p>
                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [key]: oIdx }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        picked === oIdx
                          ? oIdx === item.answer
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-rose-600 text-white border-rose-600"
                          : "bg-white text-slate-700 border-slate-300 hover:border-navy-400"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    {picked === item.answer ? "Correct! " : `Answer: ${item.options[item.answer]}. `}
                    {item.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === "ambiguity" && (
        <div className="space-y-3">
          {AMBIGUITY_ITEMS.map((item, idx) => {
            const key = `amb-${idx}`;
            const picked = picks[key] as number | undefined;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                <p className="text-sm font-bold text-navy-950">&ldquo;{item.sentence}&rdquo;</p>
                <div className="flex flex-col gap-1.5">
                  {item.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [key]: oIdx }))}
                      className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                        picked === oIdx
                          ? oIdx === item.answer
                            ? "bg-emerald-50 border-emerald-500 text-emerald-950"
                            : "bg-rose-50 border-rose-400 text-rose-950"
                          : "bg-white border-slate-200 text-slate-700 hover:border-navy-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    {item.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === "nextword" && (
        <div className="space-y-3">
          {NEXT_WORD_ITEMS.map((item, idx) => {
            const key = `nw-${idx}`;
            const picked = picks[key] as number | undefined;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                <p className="text-sm font-medium text-navy-950">{item.prefix}</p>
                <div className="flex flex-wrap gap-2">
                  {item.candidates.map((cand, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [key]: oIdx }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
                        picked === oIdx
                          ? oIdx === item.answer
                            ? "bg-teal-600 text-white border-teal-600"
                            : "bg-rose-600 text-white border-rose-600"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      {cand}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    {item.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === "spam" && (
        <div className="space-y-3">
          {SPAM_ITEMS.map((item, idx) => {
            const key = `sp-${idx}`;
            const picked = picks[key] as boolean | undefined;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                <p className="text-xs sm:text-sm font-mono text-navy-950 bg-white p-3 rounded border border-slate-200">
                  {item.email}
                </p>
                <div className="flex gap-2">
                  {[
                    { label: "Spam", val: true },
                    { label: "Ham (Legitimate)", val: false },
                  ].map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [key]: btn.val }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        picked === btn.val
                          ? btn.val === item.isSpam
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-rose-600 text-white border-rose-600"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    {picked === item.isSpam ? "Accurate! " : "Look closer: "}
                    {item.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === "hiddenword" && (
        <div className="space-y-3">
          {HIDDEN_WORD_ITEMS.map((item, idx) => {
            const val = (hiddenGuess[idx] ?? "").trim().toLowerCase();
            const solved = val === item.answer;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                <p className="text-sm font-medium text-navy-950">{item.clue}</p>
                <p className="text-xs text-amber-800 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Hint: {item.hint}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={hiddenGuess[idx] ?? ""}
                    onChange={(e) =>
                      setHiddenGuess((prev) => ({ ...prev, [idx]: e.target.value }))
                    }
                    placeholder="Type the NLP term..."
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono focus:border-teal-600 focus:outline-none"
                  />
                  {val && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        solved ? "text-emerald-700" : "text-slate-500"
                      }`}
                    >
                      {solved ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Matched!
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-slate-400" /> Keep trying...
                        </>
                      )}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "chatbot" && (
        <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
          <div className="px-4 py-2.5 bg-navy-900 text-white text-xs font-semibold flex items-center gap-2">
            <Bot className="w-4 h-4 text-teal-300" />
            Pattern-Matching NLP Study Bot (Regex Rules in JavaScript)
          </div>
          <div className="p-4 space-y-2.5 max-h-64 overflow-y-auto clean-scroll bg-slate-50">
            {chatLog.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-navy-900 text-white"
                      : "bg-white border border-slate-200 text-slate-800"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={sendChat} className="p-3 border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about tokenization, WordNet, POS tagging, Naive Bayes..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold"
            >
              <Send className="w-3.5 h-3.5" /> Send
            </button>
          </form>
        </div>
      )}

      {tab === "sarcasm" && (
        <div className="space-y-3">
          {SARCASM_ITEMS.map((item, idx) => {
            const key = `sar-${idx}`;
            const picked = picks[key] as boolean | undefined;
            return (
              <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/50">
                <p className="text-sm font-medium text-navy-950 flex items-start gap-2">
                  <MessageCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="flex gap-2">
                  {[
                    { label: "Sarcastic", val: true },
                    { label: "Literal / Genuine", val: false },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [key]: b.val }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        picked === b.val
                          ? b.val === item.sarcastic
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-rose-600 text-white border-rose-600"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    {item.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
