/**
 * Client-Side Simplified NLP Engine (JavaScript)
 * Note: This module implements lightweight educational demonstrations running
 * purely in the browser. It is NOT Python/NLTK and does NOT execute server code.
 */

export const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "been", "being", "but", "by",
  "can", "could", "did", "do", "does", "doing", "down", "during", "each",
  "few", "for", "from", "further", "had", "has", "have", "having", "he",
  "her", "here", "hers", "herself", "him", "himself", "his", "how", "i",
  "if", "in", "into", "is", "it", "its", "itself", "just", "me", "more",
  "most", "my", "myself", "no", "nor", "not", "now", "of", "off", "on",
  "once", "only", "or", "other", "our", "ours", "ourselves", "out", "over",
  "own", "same", "she", "should", "so", "some", "such", "than", "that",
  "the", "their", "theirs", "them", "themselves", "then", "there", "these",
  "they", "this", "those", "through", "to", "too", "under", "until", "up",
  "very", "was", "we", "were", "what", "when", "where", "which", "while",
  "who", "whom", "why", "will", "with", "would", "you", "your", "yours",
  "yourself", "yourselves"
]);

export function tokenizeWords(text: string): string[] {
  if (!text.trim()) return [];
  const matches = text.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?|[^\sA-Za-z0-9]/g);
  return matches ?? [];
}

export function tokenizeAlphaWords(text: string): string[] {
  if (!text.trim()) return [];
  const matches = text.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?/g);
  return matches ?? [];
}

export function tokenizeSentences(text: string): string[] {
  if (!text.trim()) return [];
  const protectedText = text
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|e\.g|i\.e|vs|etc|U\.S|B\.Tech)\./gi, "$1<DOT>");
  const parts = protectedText
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])|\n{2,}/)
    .map((s) => s.replace(/<DOT>/g, ".").trim())
    .filter(Boolean);
  return parts.length ? parts : [text.trim()];
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function toLowercase(text: string): string {
  return text.toLowerCase();
}

export function removeStopwords(tokens: string[]): string[] {
  return tokens.filter((t) => {
    const clean = t.toLowerCase().replace(/[^a-z0-9']/g, "");
    return clean.length > 0 && !STOPWORDS.has(clean);
  });
}

/**
 * Lightweight Porter-inspired educational stemmer for browser demonstration.
 */
export function stemWord(word: string): string {
  let w = word.toLowerCase();
  if (w.length <= 3) return w;

  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("sses")) return w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) w = w.slice(0, -1);

  if (w.endsWith("ization") && w.length > 9) return w.slice(0, -7) + "ize";
  if (w.endsWith("ational") && w.length > 9) return w.slice(0, -7) + "ate";
  if (w.endsWith("fulness") && w.length > 9) return w.slice(0, -4);
  if (w.endsWith("iveness") && w.length > 9) return w.slice(0, -4);
  if (w.endsWith("ousness") && w.length > 9) return w.slice(0, -4);
  if (w.endsWith("ication") && w.length > 9) return w.slice(0, -5);
  if (w.endsWith("ation") && w.length > 7) return w.slice(0, -5) + "ate";
  if (w.endsWith("ement") && w.length > 7) return w.slice(0, -5);
  if (w.endsWith("ment") && w.length > 6) return w.slice(0, -4);
  if (w.endsWith("ness") && w.length > 6) return w.slice(0, -4);
  if (w.endsWith("able") && w.length > 6) return w.slice(0, -4);
  if (w.endsWith("ible") && w.length > 6) return w.slice(0, -4);
  if (w.endsWith("ing") && w.length > 5) {
    const base = w.slice(0, -3);
    if (/(.)\1$/.test(base) && !/[lsz]$/.test(base)) return base.slice(0, -1);
    return base;
  }
  if (w.endsWith("ed") && w.length > 4) {
    const base = w.slice(0, -2);
    if (/(.)\1$/.test(base) && !/[lsz]$/.test(base)) return base.slice(0, -1);
    return base;
  }
  if (w.endsWith("ly") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("er") && w.length > 5) return w.slice(0, -2);
  if (w.endsWith("al") && w.length > 5) return w.slice(0, -2);
  return w;
}

const LEMMA_DICT: Record<string, string> = {
  am: "be", is: "be", are: "be", was: "be", were: "be", been: "be", being: "be",
  better: "good", best: "good", worse: "bad", worst: "bad",
  ran: "run", running: "run", runs: "run",
  went: "go", going: "go", gone: "go", goes: "go",
  bought: "buy", buying: "buy", buys: "buy",
  taught: "teach", teaching: "teach", teaches: "teach",
  studies: "study", studying: "study", studied: "study",
  analyses: "analysis", corpora: "corpus", mice: "mouse", children: "child",
  people: "person", men: "man", women: "woman", feet: "foot", teeth: "tooth",
  written: "write", wrote: "write", writing: "write", writes: "write",
  spoken: "speak", spoke: "speak", speaking: "speak", speaks: "speak",
  models: "model", modeling: "model", modelled: "model",
  tokens: "token", tokenizing: "tokenize", tokenized: "tokenize", tokenization: "tokenize",
  classifications: "classification", classified: "classify", classifying: "classify",
  categorizing: "categorize", categorized: "categorize",
  tagging: "tag", tagged: "tag", taggers: "tagger",
  sentiments: "sentiment", reviews: "review", movies: "movie",
  emails: "email", words: "word", texts: "text", sentences: "sentence",
  languages: "language", computers: "computer", processing: "process",
  processed: "process", processes: "process",
  learns: "learn", learning: "learn", learned: "learn",
  students: "student", universities: "university", algorithms: "algorithm",
  runningly: "run", happier: "happy", happiest: "happy", easily: "easy",
};

export function lemmatizeWord(word: string): string {
  const w = word.toLowerCase();
  if (LEMMA_DICT[w]) return LEMMA_DICT[w];
  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("ves") && w.length > 4) return w.slice(0, -3) + "f";
  if (w.endsWith("ing") && w.length > 6) {
    const base = w.slice(0, -3);
    if (/(.)\1$/.test(base)) return base.slice(0, -1);
    return base + (["mak", "tak", "mov", "sav", "us", "cod", "creat"].includes(base) ? "e" : "");
  }
  if (w.endsWith("ed") && w.length > 5) {
    const base = w.slice(0, -2);
    if (base.endsWith("i")) return base.slice(0, -1) + "y";
    return base;
  }
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3 && !w.endsWith("us") && !w.endsWith("is")) {
    return w.slice(0, -1);
  }
  return w;
}

export interface FrequencyEntry {
  token: string;
  count: number;
  percentage: number;
}

export function getWordFrequencies(tokens: string[]): FrequencyEntry[] {
  const counts = new Map<string, number>();
  for (const raw of tokens) {
    const t = raw.toLowerCase().replace(/[^a-z0-9']/g, "");
    if (!t) continue;
    counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((sum, c) => sum + c, 0) || 1;
  return Array.from(counts.entries())
    .map(([token, count]) => ({
      token,
      count,
      percentage: Number(((count / total) * 100).toFixed(1)),
    }))
    .sort((a, b) => b.count - a.count || a.token.localeCompare(b.token));
}

export function extractNgrams(tokens: string[], n: number): { ngram: string; count: number }[] {
  const clean = tokens
    .map((t) => t.toLowerCase().replace(/[^a-z0-9']/g, ""))
    .filter(Boolean);
  if (n < 1 || clean.length < n) return [];
  const counts = new Map<string, number>();
  for (let i = 0; i <= clean.length - n; i++) {
    const gram = clean.slice(i, i + n).join(" ");
    counts.set(gram, (counts.get(gram) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([ngram, count]) => ({ ngram, count }))
    .sort((a, b) => b.count - a.count || a.ngram.localeCompare(b.ngram));
}

export interface POSTaggedToken {
  token: string;
  tag: string;
  label: string;
  rule: string;
}

const POS_LEXICON: Record<string, [string, string]> = {
  the: ["DT", "Determiner"], a: ["DT", "Determiner"], an: ["DT", "Determiner"],
  this: ["DT", "Determiner"], that: ["DT", "Determiner"], these: ["DT", "Determiner"],
  those: ["DT", "Determiner"], some: ["DT", "Determiner"], every: ["DT", "Determiner"],
  i: ["PRP", "Pronoun"], you: ["PRP", "Pronoun"], he: ["PRP", "Pronoun"],
  she: ["PRP", "Pronoun"], it: ["PRP", "Pronoun"], we: ["PRP", "Pronoun"],
  they: ["PRP", "Pronoun"], me: ["PRP", "Pronoun"], us: ["PRP", "Pronoun"],
  my: ["PRP$", "Possessive"], your: ["PRP$", "Possessive"], our: ["PRP$", "Possessive"],
  their: ["PRP$", "Possessive"], his: ["PRP$", "Possessive"], her: ["PRP$", "Possessive"],
  and: ["CC", "Conjunction"], but: ["CC", "Conjunction"], or: ["CC", "Conjunction"],
  nor: ["CC", "Conjunction"], yet: ["CC", "Conjunction"], so: ["CC", "Conjunction"],
  in: ["IN", "Preposition"], on: ["IN", "Preposition"], at: ["IN", "Preposition"],
  by: ["IN", "Preposition"], for: ["IN", "Preposition"], with: ["IN", "Preposition"],
  from: ["IN", "Preposition"], of: ["IN", "Preposition"], into: ["IN", "Preposition"],
  over: ["IN", "Preposition"], under: ["IN", "Preposition"], about: ["IN", "Preposition"],
  to: ["TO", "Infinitive 'to'"],
  is: ["VBZ", "Verb (3rd sing.)"], are: ["VBP", "Verb (present)"], am: ["VBP", "Verb (present)"],
  was: ["VBD", "Verb (past)"], were: ["VBD", "Verb (past)"], be: ["VB", "Verb (base)"],
  been: ["VBN", "Verb (participle)"], has: ["VBZ", "Verb (3rd sing.)"], have: ["VBP", "Verb (present)"],
  had: ["VBD", "Verb (past)"], do: ["VBP", "Verb (present)"], does: ["VBZ", "Verb (3rd sing.)"],
  did: ["VBD", "Verb (past)"], will: ["MD", "Modal"], would: ["MD", "Modal"],
  can: ["MD", "Modal"], could: ["MD", "Modal"], should: ["MD", "Modal"], must: ["MD", "Modal"],
  not: ["RB", "Adverb"], very: ["RB", "Adverb"], really: ["RB", "Adverb"],
  never: ["RB", "Adverb"], always: ["RB", "Adverb"], quickly: ["RB", "Adverb"],
  good: ["JJ", "Adjective"], great: ["JJ", "Adjective"], amazing: ["JJ", "Adjective"],
  bad: ["JJ", "Adjective"], poor: ["JJ", "Adjective"], natural: ["JJ", "Adjective"],
  smart: ["JJ", "Adjective"], quick: ["JJ", "Adjective"], brown: ["JJ", "Adjective"],
  lazy: ["JJ", "Adjective"], new: ["JJ", "Adjective"], modern: ["JJ", "Adjective"],
  language: ["NN", "Noun"], nlp: ["NNP", "Proper Noun"], python: ["NNP", "Proper Noun"],
  nltk: ["NNP", "Proper Noun"], reva: ["NNP", "Proper Noun"], university: ["NNP", "Proper Noun"],
  java: ["NNP", "Proper Noun"], bengaluru: ["NNP", "Proper Noun"],
  jumps: ["VBZ", "Verb (3rd sing.)"], runs: ["VBZ", "Verb (3rd sing.)"],
  learns: ["VBZ", "Verb (3rd sing.)"], processes: ["VBZ", "Verb (3rd sing.)"],
  love: ["VBP", "Verb (present)"], like: ["VBP", "Verb (present)"], build: ["VB", "Verb (base)"],
  analyze: ["VB", "Verb (base)"], fox: ["NN", "Noun"], dog: ["NN", "Noun"],
  movie: ["NN", "Noun"], student: ["NN", "Noun"], students: ["NNS", "Plural Noun"],
  model: ["NN", "Noun"], models: ["NNS", "Plural Noun"], text: ["NN", "Noun"],
  code: ["NN", "Noun"], data: ["NNS", "Plural Noun"], course: ["NN", "Noun"],
};

export function tagPOS(tokens: string[]): POSTaggedToken[] {
  return tokens.map((token, idx) => {
    const lower = token.toLowerCase();
    if (/^[.,!?;:()"'\-]+$/.test(token)) {
      return { token, tag: ".", label: "Punctuation", rule: "Regex punctuation" };
    }
    if (/^\d+(?:\.\d+)?$/.test(token)) {
      return { token, tag: "CD", label: "Cardinal Number", rule: "Numeric pattern" };
    }
    if (POS_LEXICON[lower]) {
      const [tag, label] = POS_LEXICON[lower];
      return { token, tag, label, rule: "Lexicon lookup" };
    }
    if (idx > 0 && /^[A-Z][a-z]+$/.test(token)) {
      return { token, tag: "NNP", label: "Proper Noun", rule: "Mid-sentence capitalization" };
    }
    if (lower.endsWith("ing") && lower.length > 4) {
      return { token, tag: "VBG", label: "Verb (gerund)", rule: "Suffix -ing" };
    }
    if (lower.endsWith("ed") && lower.length > 4) {
      return { token, tag: "VBD", label: "Verb (past)", rule: "Suffix -ed" };
    }
    if (lower.endsWith("ly") && lower.length > 4) {
      return { token, tag: "RB", label: "Adverb", rule: "Suffix -ly" };
    }
    if (/(ous|ful|able|ible|ive|al|ic)$/.test(lower) && lower.length > 4) {
      return { token, tag: "JJ", label: "Adjective", rule: "Adjective suffix" };
    }
    if (/(tion|ment|ness|ity|ship|ence|ance)$/.test(lower) && lower.length > 5) {
      return { token, tag: "NN", label: "Noun", rule: "Noun suffix" };
    }
    if (lower.endsWith("s") && !lower.endsWith("ss") && lower.length > 3) {
      return { token, tag: "NNS", label: "Plural Noun", rule: "Suffix -s" };
    }
    return { token, tag: "NN", label: "Noun (default)", rule: "Default backoff" };
  });
}

const POSITIVE_WORDS: Record<string, number> = {
  amazing: 2, awesome: 2, brilliant: 2, excellent: 2, fantastic: 2, love: 2,
  loved: 2, outstanding: 2, superb: 2, wonderful: 2, best: 2, delighted: 2,
  great: 1.5, happy: 1.5, helpful: 1.5, impressive: 1.5, enjoyable: 1.5,
  good: 1, nice: 1, clear: 1, useful: 1, effective: 1, fast: 1, clean: 1,
  interesting: 1.2, intuitive: 1.3, fun: 1.2, accurate: 1.3, reliable: 1.2,
  recommend: 1.5, innovative: 1.3, easy: 1, smooth: 1, engaging: 1.3,
};

const NEGATIVE_WORDS: Record<string, number> = {
  awful: -2, terrible: -2, horrible: -2, worst: -2, hate: -2, hated: -2,
  disgusting: -2, pathetic: -2, broken: -1.8, useless: -1.8, fraud: -2, scam: -2,
  bad: -1.2, poor: -1.3, boring: -1.4, confusing: -1.3, slow: -1.1, hard: -0.7,
  disappointing: -1.6, disappointed: -1.6, weak: -1.1, fail: -1.5, failed: -1.5,
  error: -1, difficult: -0.7, frustrating: -1.6, annoying: -1.4, dull: -1.2,
  buggy: -1.4, spam: -1.5, fake: -1.6, misleading: -1.5, outdated: -1.2,
};

const NEGATIONS = new Set(["not", "no", "never", "hardly", "barely", "n't", "dont", "don't", "didn't", "isn't", "wasn't", "won't", "can't"]);
const INTENSIFIERS = new Set(["very", "really", "extremely", "super", "incredibly", "highly", "so", "absolutely"]);

export interface SentimentResult {
  label: "Positive" | "Negative" | "Neutral";
  score: number;
  normalizedScore: number;
  positiveHits: { word: string; weight: number }[];
  negativeHits: { word: string; weight: number }[];
  caveat: string;
}

export function analyzeSentiment(text: string): SentimentResult {
  const tokens = tokenizeAlphaWords(text).map((t) => t.toLowerCase());
  let score = 0;
  const positiveHits: { word: string; weight: number }[] = [];
  const negativeHits: { word: string; weight: number }[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const w = tokens[i];
    const prev = i > 0 ? tokens[i - 1] : "";
    const prev2 = i > 1 ? tokens[i - 2] : "";
    const negated = NEGATIONS.has(prev) || NEGATIONS.has(prev2);
    const boosted = INTENSIFIERS.has(prev) ? 1.4 : 1.0;

    if (POSITIVE_WORDS[w] !== undefined) {
      const val = Number((POSITIVE_WORDS[w] * boosted * (negated ? -0.9 : 1)).toFixed(2));
      score += val;
      if (val >= 0) positiveHits.push({ word: boosted > 1 ? `${prev} ${w}` : w, weight: val });
      else negativeHits.push({ word: `negated ${w}`, weight: val });
    } else if (NEGATIVE_WORDS[w] !== undefined) {
      const val = Number((NEGATIVE_WORDS[w] * boosted * (negated ? -0.8 : 1)).toFixed(2));
      score += val;
      if (val < 0) negativeHits.push({ word: boosted > 1 ? `${prev} ${w}` : w, weight: val });
      else positiveHits.push({ word: `negated ${w}`, weight: val });
    }
  }

  const normalizedScore = Number(Math.tanh(score / 3).toFixed(2));
  const label: "Positive" | "Negative" | "Neutral" =
    score > 0.35 ? "Positive" : score < -0.35 ? "Negative" : "Neutral";

  return {
    label,
    score: Number(score.toFixed(2)),
    normalizedScore,
    positiveHits,
    negativeHits,
    caveat:
      "Simplified browser lexicon model with basic 2-token negation check. Sarcasm, idioms, and domain-specific phrasing require trained ML/transformer models in Python.",
  };
}

const CATEGORY_LEXICON: Record<string, string[]> = {
  Education: [
    "university", "student", "students", "course", "semester", "exam", "lecture",
    "professor", "faculty", "syllabus", "learn", "learning", "campus", "reva",
    "assignment", "grade", "college", "textbook", "research", "lab", "laboratory",
  ],
  Technology: [
    "python", "java", "algorithm", "software", "computer", "code", "programming",
    "data", "model", "ai", "ml", "nlp", "neural", "server", "api", "browser",
    "cloud", "database", "network", "machine", "robot", "hardware", "chip", "app",
  ],
  Spam: [
    "free", "winner", "prize", "urgent", "click", "claim", "lottery", "congratulations",
    "cash", "bonus", "offer", "limited", "guaranteed", "discount", "credit", "bank",
    "verify", "password", "unsubscribe", "now", "deal", "win", "reward",
  ],
  Sports: [
    "match", "cricket", "football", "goal", "team", "player", "tournament", "score",
    "wicket", "stadium", "coach", "champion", "league", "win", "won", "season",
    "medal", "olympic", "run", "batsman", "bowler", "captain",
  ],
  Entertainment: [
    "movie", "film", "actor", "director", "music", "song", "concert", "review",
    "cinema", "series", "show", "drama", "comedy", "soundtrack", "trailer", "plot",
    "theatre", "release", "episode", "album", "character",
  ],
  Health: [
    "doctor", "hospital", "medicine", "patient", "health", "disease", "vaccine",
    "fitness", "exercise", "diet", "symptom", "clinic", "mental", "sleep", "heart",
    "nutrition", "treatment", "therapy", "care",
  ],
};

export interface ClassificationPrediction {
  category: string;
  score: number;
  probability: number;
  matchedTerms: string[];
}

export function classifyText(text: string): ClassificationPrediction[] {
  const tokens = tokenizeAlphaWords(text).map((t) => t.toLowerCase());
  const rawScores: { category: string; score: number; matchedTerms: string[] }[] = [];

  for (const [category, keywords] of Object.entries(CATEGORY_LEXICON)) {
    const keySet = new Set(keywords);
    const matched = tokens.filter((t) => keySet.has(t));
    // Laplace-smoothed log-likelihood-inspired score for demonstration
    const uniqueMatched = Array.from(new Set(matched));
    const score = matched.length + 0.35 * uniqueMatched.length + 0.1;
    rawScores.push({ category, score, matchedTerms: uniqueMatched });
  }

  const total = rawScores.reduce((sum, r) => sum + Math.exp(r.score), 0);
  return rawScores
    .map((r) => ({
      category: r.category,
      score: Number(r.score.toFixed(2)),
      probability: Number(((Math.exp(r.score) / total) * 100).toFixed(1)),
      matchedTerms: r.matchedTerms,
    }))
    .sort((a, b) => b.probability - a.probability);
}
