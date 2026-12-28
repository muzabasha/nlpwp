"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FlaskConical,
  Layers,
  Play,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  analyzeSentiment,
  classifyText,
  extractNgrams,
  getWordFrequencies,
  lemmatizeWord,
  normalizeText,
  removeStopwords,
  stemWord,
  tagPOS,
  toLowercase,
  tokenizeAlphaWords,
  tokenizeSentences,
  tokenizeWords,
} from "@/lib/nlp-engine";

const PRESETS: { label: string; text: string }[] = [
  {
    label: "NLP Course Intro",
    text: "Natural Language Processing teaches Python programs to tokenize messy texts, remove stopwords, and classify real-world reviews accurately. Students at REVA University love building smart language pipelines!",
  },
  {
    label: "Movie Review",
    text: "The cinematography was brilliant and the acting felt very natural, although the ending was not good and a bit slow. Overall I really enjoyed watching this amazing film!",
  },
  {
    label: "Suspicious Email",
    text: "URGENT CONGRATULATIONS! You are a lucky winner of a FREE cash bonus prize. Click now to verify your bank password and claim your limited reward offer today!",
  },
  {
    label: "Ambiguous Sentence",
    text: "The quick brown fox jumps over the lazy dog while students book flights and read a book about modern Python algorithms in Bengaluru.",
  },
];

const OPERATIONS = [
  { id: "word-tok", label: "1. Word Tokenization" },
  { id: "sent-tok", label: "2. Sentence Tokenization" },
  { id: "normalize", label: "3. Text Normalization" },
  { id: "lowercase", label: "4. Lowercase Conversion" },
  { id: "stopwords", label: "5. Stopword Removal" },
  { id: "stemming", label: "6. Stemming" },
  { id: "lemmatize", label: "7. Lemmatization" },
  { id: "frequency", label: "8. Word Frequency" },
  { id: "ngrams", label: "9. N-gram Extraction" },
  { id: "pos", label: "10. POS Tagging" },
  { id: "sentiment", label: "11. Sentiment Classification" },
  { id: "classify", label: "12. Text Classification" },
] as const;

type OperationId = (typeof OPERATIONS)[number]["id"];

const POS_COLOR: Record<string, string> = {
  DT: "bg-slate-100 text-slate-700 border-slate-300",
  NN: "bg-sky-50 text-sky-900 border-sky-200",
  NNS: "bg-sky-100 text-sky-900 border-sky-300",
  NNP: "bg-indigo-50 text-indigo-900 border-indigo-200",
  VB: "bg-teal-50 text-teal-900 border-teal-200",
  VBP: "bg-teal-50 text-teal-900 border-teal-200",
  VBZ: "bg-teal-50 text-teal-900 border-teal-200",
  VBD: "bg-teal-100 text-teal-900 border-teal-300",
  VBG: "bg-teal-100 text-teal-900 border-teal-300",
  JJ: "bg-amber-50 text-amber-900 border-amber-200",
  RB: "bg-purple-50 text-purple-900 border-purple-200",
  IN: "bg-cyan-50 text-cyan-900 border-cyan-200",
  PRP: "bg-pink-50 text-pink-900 border-pink-200",
  CC: "bg-orange-50 text-orange-900 border-orange-200",
};

export function NLPPlaygroundClient() {
  const [text, setText] = useState(PRESETS[0].text);
  const [activeOp, setActiveOp] = useState<OperationId>("word-tok");
  const [ngramN, setNgramN] = useState<1 | 2 | 3>(2);

  const analysis = useMemo(() => {
    const wordTokens = tokenizeWords(text);
    const alphaTokens = tokenizeAlphaWords(text);
    const sentences = tokenizeSentences(text);
    const lowercased = toLowercase(text);
    const normalized = normalizeText(text);
    const normalizedTokens = normalized ? normalized.split(" ") : [];
    const noStopwords = removeStopwords(alphaTokens);
    const stemmed = noStopwords.map((w) => ({ original: w, stem: stemWord(w) }));
    const lemmatized = noStopwords.map((w) => ({ original: w, lemma: lemmatizeWord(w) }));
    const frequencies = getWordFrequencies(noStopwords.length ? noStopwords : alphaTokens);
    const ngrams = extractNgrams(alphaTokens, ngramN);
    const posTags = tagPOS(wordTokens);
    const sentiment = analyzeSentiment(text);
    const classification = classifyText(text);

    return {
      wordTokens,
      alphaTokens,
      sentences,
      lowercased,
      normalized,
      normalizedTokens,
      noStopwords,
      stemmed,
      lemmatized,
      frequencies,
      ngrams,
      posTags,
      sentiment,
      classification,
    };
  }, [text, ngramN]);

  return (
    <div className="space-y-6">
      {/* Honest Browser vs Python Banner */}
      <div className="rounded-xl border border-sky-200 bg-soft-blue-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-navy-950">
        <AlertCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold">
            Client-Side Browser Simulation (JavaScript) vs Production Python / NLTK
          </div>
          <p className="text-slate-700 leading-relaxed">
            Every output below runs instantaneously inside your browser using lightweight JavaScript rules and lexicons — zero backend APIs or Python servers are used. Production Python libraries (<code className="font-mono bg-white px-1 rounded">nltk</code>, <code className="font-mono bg-white px-1 rounded">scikit-learn</code>) provide full WordNet lemmatizers, Penn Treebank taggers, and statistical classifiers, which you can execute in our downloadable Google Colab notebooks.
          </p>
        </div>
      </div>

      {/* Input Editor & Presets */}
      <div className="subtle-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="playground-input" className="text-sm font-bold text-navy-950">
            Enter or Edit Input Text
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setText(p.text)}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-soft-blue-100 hover:border-soft-blue-300 text-xs font-medium text-navy-900 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          id="playground-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          placeholder="Type any paragraph, review, email, or ambiguous sentence..."
          className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white p-3.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
        />

        {/* Quick Live Telemetry */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
          <StatPill label="Characters" value={text.length} />
          <StatPill label="Tokens" value={analysis.wordTokens.length} />
          <StatPill label="Sentences" value={analysis.sentences.length} />
          <StatPill label="After Stopwords" value={analysis.noStopwords.length} />
          <StatPill label="Top Sentiment" value={analysis.sentiment.label} />
        </div>
      </div>

      {/* Visual End-to-End Pipeline Stage Strip */}
      <div className="subtle-card p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-navy-950">
          <Layers className="w-4 h-4 text-teal-700" />
          Live NLP Pipeline Stages
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-2.5 items-stretch">
          <PipelineCard
            step="1. Original"
            detail={`${text.length} chars`}
            preview={text.slice(0, 48) + (text.length > 48 ? "..." : "")}
          />
          <PipelineCard
            step="2. Tokenization"
            detail={`${analysis.wordTokens.length} tokens`}
            preview={analysis.wordTokens.slice(0, 5).join(" | ")}
          />
          <PipelineCard
            step="3. Normalization"
            detail="Lowercase + clean"
            preview={analysis.normalizedTokens.slice(0, 5).join(" ")}
          />
          <PipelineCard
            step="4. Stopword Filter"
            detail={`${analysis.noStopwords.length} kept`}
            preview={analysis.noStopwords.slice(0, 5).join(", ")}
          />
          <PipelineCard
            step="5. Feature Extraction"
            detail={`${analysis.frequencies.length} unique`}
            preview={
              analysis.frequencies
                .slice(0, 3)
                .map((f) => `${f.token}:${f.count}`)
                .join(", ") || "—"
            }
          />
          <PipelineCard
            step="6. Analysis"
            detail={analysis.classification[0]?.category ?? "—"}
            preview={`${analysis.sentiment.label} (${analysis.sentiment.score})`}
            highlight
          />
        </div>
      </div>

      {/* Operation Selector Tabs + Detailed Output View */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-5 items-start">
        <div className="subtle-card p-3 space-y-1">
          <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            12 Interactive Operations
          </div>
          {OPERATIONS.map((op) => {
            const active = activeOp === op.id;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => setActiveOp(op.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                  active
                    ? "bg-navy-900 text-white"
                    : "text-slate-700 hover:bg-soft-blue-50 hover:text-navy-950"
                }`}
              >
                <span>{op.label}</span>
                {active && <Play className="w-3 h-3 text-teal-300" />}
              </button>
            );
          })}
        </div>

        <div className="subtle-card p-5 sm:p-6 min-h-[340px] space-y-4">
          {activeOp === "word-tok" && (
            <div className="space-y-3">
              <OpHeader
                title="1. Word Tokenization"
                pythonEquiv="nltk.word_tokenize(text)"
                desc="Splits continuous characters into discrete word and punctuation units."
              />
              <div className="flex flex-wrap gap-1.5">
                {analysis.wordTokens.map((tok, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-soft-blue-50 border border-soft-blue-200 text-xs font-mono text-navy-950"
                  >
                    <span className="text-[10px] text-slate-400">{i}</span>
                    {tok}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeOp === "sent-tok" && (
            <div className="space-y-3">
              <OpHeader
                title="2. Sentence Tokenization (Segmentation)"
                pythonEquiv="nltk.sent_tokenize(text)"
                desc="Detects sentence boundaries while guarding common abbreviations (e.g., B.Tech, Dr., e.g.)."
              />
              <div className="space-y-2">
                {analysis.sentences.map((s, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm flex gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-teal-700 shrink-0 mt-0.5">
                      S{i + 1}
                    </span>
                    <span className="text-slate-800">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeOp === "normalize" && (
            <div className="space-y-3">
              <OpHeader
                title="3. Text Normalization"
                pythonEquiv="re.sub(r'[^a-z0-9\\s]', ' ', text.lower())"
                desc="Converts case, strips URLs/punctuation noise, and collapses extra whitespace."
              />
              <div className="rounded-xl bg-slate-950 text-teal-300 font-mono text-sm p-4 leading-relaxed">
                {analysis.normalized || "(empty after normalization)"}
              </div>
            </div>
          )}

          {activeOp === "lowercase" && (
            <div className="space-y-3">
              <OpHeader
                title="4. Lowercase Conversion"
                pythonEquiv="text.lower()"
                desc="Collapses capitalization variants ('Python' and 'python') into one canonical form — though caution is needed for proper nouns and acronyms like 'US' vs 'us'."
              />
              <div className="rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm text-navy-950 p-4 leading-relaxed">
                {analysis.lowercased}
              </div>
            </div>
          )}

          {activeOp === "stopwords" && (
            <div className="space-y-3">
              <OpHeader
                title="5. Stopword Removal"
                pythonEquiv="[w for w in tokens if w.lower() not in stopwords.words('english')]"
                desc="Filters ultra-common closed-class words (the, is, at, of) so content-bearing words stand out."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-emerald-50/70 border border-emerald-200">
                  <div className="font-bold text-emerald-900 mb-2">
                    Kept Content Words ({analysis.noStopwords.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.noStopwords.map((w, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-white border border-emerald-200 font-mono text-emerald-950"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-700 mb-2">
                    Removed Stopwords
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.alphaTokens
                      .filter((t) => !analysis.noStopwords.includes(t))
                      .map((w, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-slate-400 line-through"
                        >
                          {w}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeOp === "stemming" && (
            <div className="space-y-3">
              <OpHeader
                title="6. Stemming (Rule-Based Suffix Stripping)"
                pythonEquiv="nltk.PorterStemmer().stem(word)"
                desc="Chops inflectional suffixes heuristically. Fast, though stems are not always valid dictionary words."
              />
              <WordPairTable pairs={analysis.stemmed.map((x) => ({ a: x.original, b: x.stem }))} colB="Stem" />
            </div>
          )}

          {activeOp === "lemmatize" && (
            <div className="space-y-3">
              <OpHeader
                title="7. Lemmatization Demonstration"
                pythonEquiv="nltk.WordNetLemmatizer().lemmatize(word)"
                desc="Maps inflected forms (studies → study, corpora → corpus, ran → run) to valid dictionary base lemmas."
              />
              <WordPairTable pairs={analysis.lemmatized.map((x) => ({ a: x.original, b: x.lemma }))} colB="Lemma" />
            </div>
          )}

          {activeOp === "frequency" && (
            <div className="space-y-3">
              <OpHeader
                title="8. Word Frequency Distribution"
                pythonEquiv="nltk.FreqDist(content_tokens).most_common(12)"
                desc="Counts content words to highlight dominant themes in the text."
              />
              <div className="space-y-2">
                {analysis.frequencies.slice(0, 12).map((f) => (
                  <div key={f.token} className="flex items-center gap-3 text-xs">
                    <span className="w-28 font-mono font-semibold text-navy-900 truncate">
                      {f.token}
                    </span>
                    <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-navy-800 to-teal-500 rounded-full"
                        style={{
                          width: `${Math.max(
                            8,
                            (f.count / (analysis.frequencies[0]?.count || 1)) * 100
                          )}%`,
                        }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono text-slate-600">
                      {f.count} ({f.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeOp === "ngrams" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <OpHeader
                  title="9. N-gram Extraction"
                  pythonEquiv={`list(nltk.ngrams(tokens, ${ngramN}))`}
                  desc="Captures sliding windows of adjacent words to preserve local word order."
                />
                <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                  {([1, 2, 3] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setNgramN(n)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold ${
                        ngramN === n
                          ? "bg-navy-900 text-white"
                          : "text-slate-600 hover:text-navy-900"
                      }`}
                    >
                      {n === 1 ? "Unigrams" : n === 2 ? "Bigrams" : "Trigrams"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.ngrams.slice(0, 24).map((ng, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-soft-blue-50 border border-soft-blue-200 text-xs font-mono text-navy-950"
                  >
                    <span>({ng.ngram})</span>
                    <span className="px-1.5 py-0.2 rounded bg-white text-teal-700 font-bold text-[10px]">
                      ×{ng.count}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeOp === "pos" && (
            <div className="space-y-3">
              <OpHeader
                title="10. Part-of-Speech (POS) Tagging Demo"
                pythonEquiv="nltk.pos_tag(word_tokenize(text))"
                desc="Browser-based rule + lexicon tagger assigning Penn-style tags (NN, VBZ, JJ, DT, RB, IN)."
              />
              <div className="flex flex-wrap gap-2">
                {analysis.posTags.map((pt, i) => (
                  <div
                    key={i}
                    title={`${pt.label} (${pt.rule})`}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs flex flex-col items-center ${
                      POS_COLOR[pt.tag] ?? "bg-white text-slate-800 border-slate-200"
                    }`}
                  >
                    <span className="font-semibold">{pt.token}</span>
                    <span className="font-mono text-[10px] opacity-80">{pt.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeOp === "sentiment" && (
            <div className="space-y-4">
              <OpHeader
                title="11. Sentiment Classification Demo"
                pythonEquiv="NaiveBayesClassifier / VADER SentimentIntensityAnalyzer"
                desc="Evaluates positive/negative polarity cues with basic 2-word negation flipping and intensifier weighting."
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[11px] uppercase font-bold text-slate-500">
                    Predicted Polarity
                  </div>
                  <div
                    className={`text-xl font-extrabold mt-1 ${
                      analysis.sentiment.label === "Positive"
                        ? "text-emerald-700"
                        : analysis.sentiment.label === "Negative"
                        ? "text-rose-700"
                        : "text-slate-700"
                    }`}
                  >
                    {analysis.sentiment.label}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[11px] uppercase font-bold text-slate-500">
                    Raw Lexicon Score
                  </div>
                  <div className="text-xl font-mono font-extrabold text-navy-950 mt-1">
                    {analysis.sentiment.score}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[11px] uppercase font-bold text-slate-500">
                    Normalized [-1, +1]
                  </div>
                  <div className="text-xl font-mono font-extrabold text-teal-700 mt-1">
                    {analysis.sentiment.normalizedScore}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <div className="font-bold text-emerald-900 mb-1">Positive Evidence</div>
                  {analysis.sentiment.positiveHits.length ? (
                    analysis.sentiment.positiveHits.map((h, i) => (
                      <span key={i} className="inline-block mr-2 font-mono">
                        {h.word} (+{h.weight})
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500">None detected</span>
                  )}
                </div>
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200">
                  <div className="font-bold text-rose-900 mb-1">Negative Evidence</div>
                  {analysis.sentiment.negativeHits.length ? (
                    analysis.sentiment.negativeHits.map((h, i) => (
                      <span key={i} className="inline-block mr-2 font-mono">
                        {h.word} ({h.weight})
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500">None detected</span>
                  )}
                </div>
              </div>
              <p className="text-xs text-slate-500">{analysis.sentiment.caveat}</p>
            </div>
          )}

          {activeOp === "classify" && (
            <div className="space-y-4">
              <OpHeader
                title="12. Topic / Spam Text Classification Demo"
                pythonEquiv="nltk.NaiveBayesClassifier.train(featuresets)"
                desc="Scores text across 6 categories (Education, Technology, Spam, Sports, Entertainment, Health) using simplified browser keyword probabilities."
              />
              <div className="space-y-2.5">
                {analysis.classification.map((pred, idx) => (
                  <div
                    key={pred.category}
                    className={`rounded-lg border p-3 ${
                      idx === 0
                        ? "border-teal-300 bg-teal-50/70"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-navy-950 flex items-center gap-1.5">
                        {idx === 0 && <CheckCircle2 className="w-4 h-4 text-teal-700" />}
                        {pred.category}
                      </span>
                      <span className="font-mono font-bold text-navy-900">
                        {pred.probability}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          idx === 0 ? "bg-teal-600" : "bg-navy-700/60"
                        }`}
                        style={{ width: `${Math.max(4, pred.probability)}%` }}
                      />
                    </div>
                    {pred.matchedTerms.length > 0 && (
                      <div className="mt-1.5 text-[11px] text-slate-600">
                        Matched cues:{" "}
                        <span className="font-mono text-navy-800">
                          {pred.matchedTerms.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-slate-500">{label}</div>
      <div className="text-sm font-bold font-mono text-navy-950 mt-0.5">{value}</div>
    </div>
  );
}

function PipelineCard({
  step,
  detail,
  preview,
  highlight,
}: {
  step: string;
  detail: string;
  preview: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border p-3 flex flex-col justify-between ${
        highlight
          ? "bg-navy-900 text-white border-navy-800"
          : "bg-soft-blue-50/60 border-slate-200 text-navy-950"
      }`}
    >
      <div>
        <div className="text-[11px] font-bold flex items-center justify-between gap-1">
          <span>{step}</span>
          <ArrowRight className={`w-3 h-3 ${highlight ? "text-teal-300" : "text-teal-600"}`} />
        </div>
        <div className={`text-[10px] font-mono mt-0.5 ${highlight ? "text-teal-300" : "text-slate-500"}`}>
          {detail}
        </div>
      </div>
      <div className={`mt-2 text-[11px] font-mono truncate ${highlight ? "text-sky-100" : "text-slate-700"}`}>
        {preview || "—"}
      </div>
    </div>
  );
}

function OpHeader({
  title,
  pythonEquiv,
  desc,
}: {
  title: string;
  pythonEquiv: string;
  desc: string;
}) {
  return (
    <div className="pb-3 border-b border-slate-100 space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-navy-950 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-600" />
          {title}
        </h3>
        <code className="text-[11px] font-mono bg-slate-100 text-navy-800 px-2 py-0.5 rounded border border-slate-200">
          Python: {pythonEquiv}
        </code>
      </div>
      <p className="text-xs text-slate-600">{desc}</p>
    </div>
  );
}

function WordPairTable({
  pairs,
  colB,
}: {
  pairs: { a: string; b: string }[];
  colB: string;
}) {
  return (
    <div className="overflow-x-auto clean-scroll rounded-lg border border-slate-200">
      <table className="w-full text-xs text-left">
        <thead className="bg-slate-100 text-navy-950">
          <tr>
            <th className="px-3 py-2 font-semibold">Original Token</th>
            <th className="px-3 py-2 font-semibold">{colB}</th>
            <th className="px-3 py-2 font-semibold">Changed?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {pairs.slice(0, 20).map((p, i) => {
            const changed = p.a.toLowerCase() !== p.b.toLowerCase();
            return (
              <tr key={i}>
                <td className="px-3 py-1.5 font-mono text-slate-700">{p.a}</td>
                <td className="px-3 py-1.5 font-mono font-semibold text-teal-800">{p.b}</td>
                <td className="px-3 py-1.5">
                  {changed ? (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                      Reduced
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400">Same</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
