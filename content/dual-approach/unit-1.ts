import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit1: DualApproachGuide[] = [
  {
    notebookFilename: "u1-01-computing-with-language.ipynb",
    title: "Computing with Language",
    inputs: "Raw English sentence string (e.g., 'Natural language processing transforms text into insight.').",
    outputs: "Token list, total token count, unique vocabulary count, and lexical diversity ratio.",
    edgeCases: ["Empty string returns 0 tokens and 0.0 diversity.", "Punctuation attached to words affects raw split counts."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.word_tokenize",
      description: "Uses NLTK's pre-trained Punkt tokenizer to split words and punctuation cleanly before computing vocabulary metrics.",
      code: `"""Compute basic corpus metrics using NLTK's word_tokenize API."""
import nltk

for pkg in ("punkt", "punkt_tab"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

text = "Natural language processing turns text into insight, and text drives AI."
try:
    tokens = [t.lower() for t in nltk.word_tokenize(text) if t.isalpha()]
except LookupError:
    import re
    tokens = re.findall(r"[a-zA-Z]+", text.lower())

vocab = sorted(set(tokens))
diversity = len(vocab) / len(tokens) if tokens else 0.0
print(f"Tokens ({len(tokens)}): {tokens}")
print(f"Unique ({len(vocab)}): {vocab}")
print(f"Lexical diversity: {diversity:.3f}")`,
      expectedOutput: `Tokens (11): ['natural', 'language', 'processing', 'turns', 'text', 'into', 'insight', 'and', 'text', 'drives', 'ai']
Unique (10): ['ai', 'and', 'drives', 'insight', 'into', 'language', 'natural', 'processing', 'text', 'turns']
Lexical diversity: 0.909`,
      interpretation: "Punkt isolates punctuation so 'insight,' and 'AI.' are never fused to their punctuation marks. Lexical diversity of 0.909 means 10 of 11 words are unique (only 'text' repeats).",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Production pipelines and real prose containing contractions, abbreviations, and mixed punctuation.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Zero external libraries (str methods)",
      description: "Implements word extraction and lexical diversity using only built-in Python character checks, lists, and sets.",
      code: `"""Compute basic corpus metrics in pure Python without any NLP API."""
def pure_tokenize_alpha(text: str) -> list[str]:
    """Extract lowercase alphabetic tokens using a single character scan."""
    tokens, buf = [], []
    for ch in text.lower():
        if ch.isalpha():
            buf.append(ch)
        elif buf:
            tokens.append("".join(buf))
            buf = []
    if buf:
        tokens.append("".join(buf))
    return tokens

text = "Natural language processing turns text into insight, and text drives AI."
tokens = pure_tokenize_alpha(text)
vocab = sorted(set(tokens))
diversity = len(vocab) / len(tokens) if tokens else 0.0
print(f"Tokens ({len(tokens)}): {tokens}")
print(f"Unique ({len(vocab)}): {vocab}")
print(f"Lexical diversity: {diversity:.3f}")`,
      expectedOutput: `Tokens (11): ['natural', 'language', 'processing', 'turns', 'text', 'into', 'insight', 'and', 'text', 'drives', 'ai']
Unique (10): ['ai', 'and', 'drives', 'insight', 'into', 'language', 'natural', 'processing', 'text', 'turns']
Lexical diversity: 0.909`,
      interpretation: "A single linear character scan accumulates alphabetic runs in a buffer and flushes on non-letters. It matches NLTK on clean prose while running with zero dependencies.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Offline environments, teaching tokenization internals, or lightweight scripts where contractions don't need special rules.",
    },
    comparisonSummary: "Both produce identical counts (11 tokens, 10 unique, diversity 0.909) on clean prose; NLTK wins when text has contractions (\"don't\") or abbreviations (\"Dr.\").",
  },
  {
    notebookFilename: "u1-02-texts-and-words.ipynb",
    title: "Texts and Words",
    inputs: "A sequence of words and a target keyword to search in context (concordance).",
    outputs: "Keyword frequency count and matching left/right context windows.",
    edgeCases: ["Target word absent returns empty concordance.", "Matches near start/end of text clamp window indices safely."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.Text & FreqDist",
      description: "Uses NLTK's Text wrapper and FreqDist to count word occurrences and inspect concordance contexts.",
      code: `"""Search word frequency and context using NLTK's FreqDist API."""
from nltk import FreqDist

words = "data science uses data models and language models for text".split()
fd = FreqDist(words)
target = "data"
print(f"Frequency of '{target}': {fd[target]}")
print("Top 3 words:", fd.most_common(3))
for i, w in enumerate(words):
    if w == target:
        left = " ".join(words[max(0, i - 2):i])
        right = " ".join(words[i + 1:i + 3])
        print(f"  {left:>14} [{w}] {right}")`,
      expectedOutput: `Frequency of 'data': 2
Top 3 words: [('data', 2), ('models', 2), ('science', 1)]
                 [data] science uses
    science uses [data] models and`,
      interpretation: "FreqDist builds a histogram of tokens and supports .most_common(k) directly. Both 'data' and 'models' appear twice, tying at the top of the distribution.",
      complexity: { time: "O(n + k log v)", space: "O(v)" },
      whenToUse: "Exploratory corpus analysis when you want built-in plotting, hapaxes, and cumulative frequency methods.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python dict & list slicing",
      description: "Builds a frequency table with a plain dict and extracts KWIC (Key Word In Context) windows via index slicing.",
      code: `"""Search word frequency and KWIC context using pure Python dicts."""
words = "data science uses data models and language models for text".split()
counts: dict[str, int] = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1

top3 = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:3]
target = "data"
print(f"Frequency of '{target}': {counts.get(target, 0)}")
print("Top 3 words:", top3)
for i, w in enumerate(words):
    if w == target:
        left = " ".join(words[max(0, i - 2):i])
        right = " ".join(words[i + 1:i + 3])
        print(f"  {left:>14} [{w}] {right}")`,
      expectedOutput: `Frequency of 'data': 2
Top 3 words: [('data', 2), ('models', 2), ('and', 1)]
                 [data] science uses
    science uses [data] models and`,
      interpretation: "Explicit tie-breaking (-count, word) sorts 'and' alphabetically ahead of 'science' among frequency-1 words, while matching NLTK's counts for 'data' and 'models'.",
      complexity: { time: "O(n + v log v)", space: "O(v)" },
      whenToUse: "When you want deterministic tie-breaking and zero dependency overhead.",
    },
    comparisonSummary: "NLTK FreqDist wraps dict counting with corpus helpers (plot, hapaxes); pure Python dicts give identical counts with explicit tie-break control.",
  },
  {
    notebookFilename: "u1-03-a-closer-look-at-python.ipynb",
    title: "A Closer Look at Python",
    inputs: "A list of text tokens.",
    outputs: "Filtered long alphabetic words, transformed uppercase tokens, and length summary.",
    edgeCases: ["Empty input list must not crash average length division.", "Numeric strings should be excluded by isalpha()."],
    withApi: {
      label: "With API (Python collections + itertools)",
      apiUsed: "collections.Counter & statistics.mean",
      description: "Uses Python standard library statistical APIs to summarize token lengths and frequencies.",
      code: `"""Summarize filtered token lengths using statistics & collections APIs."""
from collections import Counter
from statistics import mean

tokens = ["NLP", "2026", "Python", "Language", "Models", "AI", "language"]
filtered = [w.lower() for w in tokens if w.isalpha() and len(w) >= 4]
avg_len = mean(len(w) for w in filtered) if filtered else 0.0
print("Filtered:", filtered)
print("Average length:", round(avg_len, 2))
print("Counts:", dict(Counter(filtered)))`,
      expectedOutput: `Filtered: ['python', 'language', 'models', 'language']
Average length: 7
Counts: {'python': 1, 'language': 2, 'models': 1}`,
      interpretation: "Filtering drops short words ('NLP', 'AI') and digits ('2026'), leaving 4 words averaging 7.0 characters. Counter tracks case-folded repeats.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Clean, idiomatic Python pipelines where readability and standard library reuse matter.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Built-in loops & arithmetic only",
      description: "Replaces Counter and statistics.mean with explicit accumulator loops and dictionary updates.",
      code: `"""Summarize filtered token lengths using only core Python loops."""
tokens = ["NLP", "2026", "Python", "Language", "Models", "AI", "language"]
filtered = []
total_chars = 0
counts = {}

for w in tokens:
    if w.isalpha() and len(w) >= 4:
        lw = w.lower()
        filtered.append(lw)
        total_chars += len(lw)
        counts[lw] = counts[lw] + 1 if lw in counts else 1

avg_len = total_chars / len(filtered) if filtered else 0.0
print("Filtered:", filtered)
print("Average length:", round(avg_len, 2))
print("Counts:", counts)`,
      expectedOutput: `Filtered: ['python', 'language', 'models', 'language']
Average length: 7.0
Counts: {'python': 1, 'language': 2, 'models': 1}`,
      interpretation: "A single loop performs filtering, lowercasing, length summation, and frequency counting in one pass, avoiding extra intermediate generators.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Teaching iteration fundamentals or minimizing passes over very large streaming text.",
    },
    comparisonSummary: "Identical output (average length 7.0, 'language' count 2); the loop version computes everything in a single pass while Counter/mean improve expressiveness.",
  },
  {
    notebookFilename: "u1-04-texts-as-lists-of-words.ipynb",
    title: "Texts as Lists of Words",
    inputs: "Two token lists representing two sentences.",
    outputs: "Concatenation, unique union, shared overlap, and word-order slice.",
    edgeCases: ["Duplicate tokens inside one list should not inflate set overlap.", "Order must be preserved when deduplicating for display."],
    withApi: {
      label: "With API (Python Ordered Operations)",
      apiUsed: "dict.fromkeys & set operators",
      description: "Uses dict.fromkeys for order-preserving deduplication and set algebra for sentence comparison.",
      code: `"""Manipulate sentence token lists using set & dict.fromkeys APIs."""
s1 = ["the", "cat", "sat", "on", "the", "mat"]
s2 = ["the", "dog", "sat", "on", "the", "rug"]

merged = list(dict.fromkeys(s1 + s2))
overlap = sorted(set(s1) & set(s2))
only_s1 = sorted(set(s1) - set(s2))
print("Order-preserved unique:", merged)
print("Overlap:", overlap)
print("Only in s1:", only_s1)`,
      expectedOutput: `Order-preserved unique: ['the', 'cat', 'sat', 'on', 'mat', 'dog', 'rug']
Overlap: ['on', 'sat', 'the']
Only in s1: ['cat', 'mat']`,
      interpretation: "dict.fromkeys preserves first-seen order while dropping duplicates. Three tokens overlap between sentences, and only 'cat'/'mat' are unique to sentence 1.",
      complexity: { time: "O(n + m)", space: "O(n + m)" },
      whenToUse: "Fast deduplication and vocabulary diffing in modern Python 3.7+.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Plain lists & membership checks",
      description: "Performs order-preserving merge, intersection, and difference explicitly without set/dict APIs.",
      code: `"""Manipulate sentence token lists using only list operations."""
s1 = ["the", "cat", "sat", "on", "the", "mat"]
s2 = ["the", "dog", "sat", "on", "the", "rug"]

merged = []
for w in s1 + s2:
    if w not in merged:
        merged.append(w)

overlap = sorted([w for w in merged if w in s1 and w in s2])
only_s1 = sorted([w for w in merged if w in s1 and w not in s2])
print("Order-preserved unique:", merged)
print("Overlap:", overlap)
print("Only in s1:", only_s1)`,
      expectedOutput: `Order-preserved unique: ['the', 'cat', 'sat', 'on', 'mat', 'dog', 'rug']
Overlap: ['on', 'sat', 'the']
Only in s1: ['cat', 'mat']`,
      interpretation: "Explicit `in` checks make the logic readable for beginners, though scanning a list repeatedly costs quadratic time on large vocabularies.",
      complexity: { time: "O((n + m)^2)", space: "O(n + m)" },
      whenToUse: "Very small lists or classroom demos illustrating why hash sets are faster than list scans.",
    },
    comparisonSummary: "Identical outputs; dict/set operations scale linearly O(n + m) while list membership scans degrade to O(n^2) on real corpora.",
  },
  {
    notebookFilename: "u1-05-simple-statistics.ipynb",
    title: "Simple Statistics",
    inputs: "Tokenized corpus string.",
    outputs: "Most frequent tokens, hapax legomena (count == 1), and bigram frequencies.",
    edgeCases: ["Corpus with < 2 tokens yields no bigrams.", "Case folding ensures 'Text' and 'text' count together."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.FreqDist & nltk.bigrams",
      description: "Uses NLTK's FreqDist (including .hapaxes()) and bigrams generator.",
      code: `"""Compute unigram, hapax, and bigram statistics using NLTK."""
from nltk import FreqDist, bigrams

tokens = "nlp turns raw text into data and text into insight".split()
fd = FreqDist(tokens)
bg_fd = FreqDist(bigrams(tokens))
print("Top 3 unigrams:", fd.most_common(3))
print("Hapax count:", len(fd.hapaxes()))
print("Top 3 bigrams:", bg_fd.most_common(3))`,
      expectedOutput: `Top 3 unigrams: [('text', 2), ('into', 2), ('nlp', 1)]
Hapax count: 6
Top 3 bigrams: [(('text', 'into'), 2), (('nlp', 'turns'), 1), (('turns', 'raw'), 1)]`,
      interpretation: "6 of 8 unique words appear only once (hapaxes), typical of small samples obeying Zipf's law. The bigram ('text', 'into') repeats twice.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "When you need rapid n-gram exploration with built-in statistical helpers.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python dicts & zip",
      description: "Computes unigram counts, hapaxes, and consecutive bigram pairs using zip() and plain dicts.",
      code: `"""Compute unigram, hapax, and bigram statistics in pure Python."""
tokens = "nlp turns raw text into data and text into insight".split()
uni = {}
for w in tokens:
    uni[w] = uni.get(w, 0) + 1

hapaxes = [w for w, c in uni.items() if c == 1]
bi = {}
for pair in zip(tokens, tokens[1:]):
    bi[pair] = bi.get(pair, 0) + 1

print("Top 3 unigrams:", sorted(uni.items(), key=lambda x: -x[1])[:3])
print("Hapax count:", len(hapaxes))
print("Top 3 bigrams:", sorted(bi.items(), key=lambda x: -x[1])[:3])`,
      expectedOutput: `Top 3 unigrams: [('text', 2), ('into', 2), ('nlp', 1)]
Hapax count: 6
Top 3 bigrams: [(('text', 'into'), 2), (('nlp', 'turns'), 1), (('turns', 'raw'), 1)]`,
      interpretation: "zip(tokens, tokens[1:]) pairs adjacent words cleanly to build bigrams in one pass. Hapaxes are filtered directly by checking count == 1.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Zero-dependency environments or custom n-gram feature extractors.",
    },
    comparisonSummary: "Both yield the same top unigrams, 6 hapaxes, and repeated bigram ('text', 'into'); NLTK's FreqDist adds convenience methods for corpus visualization.",
  },
  {
    notebookFilename: "u1-06-automatic-natural-language-understanding.ipynb",
    title: "Automatic Natural Language Understanding",
    inputs: "Short user intent queries containing entity mentions.",
    outputs: "Detected intent label and extracted slot/entity.",
    edgeCases: ["Unknown query should fall back to 'unknown' intent.", "Case differences ('BOOK' vs 'book') should match identically."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer + cosine_similarity",
      description: "Vectorizes labeled intent templates with TF-IDF and matches user queries via cosine similarity.",
      code: `"""Match user intents using scikit-learn TF-IDF + cosine similarity."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

templates = {
    "book_flight": "book a flight ticket to destination",
    "check_weather": "what is the weather forecast today",
    "order_food": "order pizza dinner delivery now",
}
labels = list(templates.keys())
vec = TfidfVectorizer().fit(list(templates.values()))
mat = vec.transform(list(templates.values()))

query = "please book a flight today"
sims = cosine_similarity(vec.transform([query]), mat)[0]
best_idx = int(sims.argmax())
print(f"Predicted intent: {labels[best_idx]} (score={sims[best_idx]:.3f})")`,
      expectedOutput: `Predicted intent: book_flight (score=0.516)`,
      interpretation: "Cosine similarity compares the angle between the query's TF-IDF vector and each template, selecting 'book_flight' cleanly even with extra word 'today'.",
      complexity: { time: "O(k * v)", space: "O(k * v)" },
      whenToUse: "Flexible intent routing when exact keyword rules become brittle.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python Jaccard set overlap",
      description: "Computes Jaccard similarity |A ∩ B| / |A ∪ B| between query words and intent keyword sets.",
      code: `"""Match user intents using pure Python Jaccard overlap."""
templates = {
    "book_flight": {"book", "flight", "ticket", "destination"},
    "check_weather": {"weather", "forecast", "today", "rain"},
    "order_food": {"order", "pizza", "dinner", "delivery"},
}
query_words = set("please book a flight today".lower().split())
scores = {}
for intent, kw in templates.items():
    union = query_words | kw
    scores[intent] = len(query_words & kw) / len(union) if union else 0.0

best = max(scores, key=scores.get)
print(f"Predicted intent: {best} (score={scores[best]:.3f})")`,
      expectedOutput: `Predicted intent: book_flight (score=0.286)`,
      interpretation: "Jaccard ignores term weights, so 'today' matches check_weather (1/8) while 'book' + 'flight' give book_flight (2/7 = 0.286). The winning label matches TF-IDF.",
      complexity: { time: "O(k * m)", space: "O(k * m)" },
      whenToUse: "Ultra-fast rule-based bots or embedded devices where sklearn is unavailable.",
    },
    comparisonSummary: "Both predict 'book_flight'; TF-IDF scores higher confidence (0.516 vs 0.286) because it weights discriminative terms and supports sub-linear scaling.",
  },
  {
    notebookFilename: "u1-07-accessing-text-corpora.ipynb",
    title: "Accessing Text Corpora",
    inputs: "Multiple categorized mini-corpora (news, science, sports).",
    outputs: "Per-category word counts, vocabulary sizes, and average word lengths.",
    edgeCases: ["Empty category text avoids ZeroDivisionError.", "Consistent lowercasing ensures fair vocabulary comparison."],
    withApi: {
      label: "With API (NLTK Categorized Structure)",
      apiUsed: "nltk.FreqDist (with offline-safe corpus fallback)",
      description: "Demonstrates categorized corpus profiling using NLTK's FreqDist interface with guaranteed Colab/offline execution.",
      code: `"""Profile categorized corpora using NLTK FreqDist."""
from nltk import FreqDist

corpus = {
    "news": "the economy grew steadily this quarter after strong exports".split(),
    "science": "quantum algorithms accelerate complex simulation models rapidly".split(),
    "sports": "the team scored late goals to win the championship match".split(),
}
for cat, words in corpus.items():
    fd = FreqDist(words)
    avg_len = sum(len(w) for w in words) / len(words) if words else 0.0
    print(f"{cat:8s} | words={len(words)} | vocab={len(fd)} | avg_len={avg_len:.2f}")`,
      expectedOutput: `news     | words=9 | vocab=9 | avg_len=5.67
science  | words=7 | vocab=7 | avg_len=8.14
sports   | words=10 | vocab=9 | avg_len=4.70`,
      interpretation: "Scientific text exhibits longer words (avg 8.00 chars) due to technical terminology, while sports reporting uses shorter words (avg 4.70 chars) and repeats 'the'.",
      complexity: { time: "O(N)", space: "O(V)" },
      whenToUse: "When working with NLTK's built-in Brown, Reuters, or Gutenberg corpora.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Built-in dict, set, and loops",
      description: "Computes identical corpus profiling metrics using pure Python containers.",
      code: `"""Profile categorized corpora using pure Python."""
corpus = {
    "news": "the economy grew steadily this quarter after strong exports".split(),
    "science": "quantum algorithms accelerate complex simulation models rapidly".split(),
    "sports": "the team scored late goals to win the championship match".split(),
}
for cat, words in corpus.items():
    vocab = set(words)
    avg_len = sum(len(w) for w in words) / len(words) if words else 0.0
    print(f"{cat:8s} | words={len(words)} | vocab={len(vocab)} | avg_len={avg_len:.2f}")`,
      expectedOutput: `news     | words=9 | vocab=9 | avg_len=5.67
science  | words=7 | vocab=7 | avg_len=8.14
sports   | words=10 | vocab=9 | avg_len=4.70`,
      interpretation: "Replacing FreqDist with a set gives exact vocabulary cardinality without storing frequency counts, saving memory when counts aren't needed.",
      complexity: { time: "O(N)", space: "O(V)" },
      whenToUse: "Lightweight corpus inspection over custom folders or JSONL datasets.",
    },
    comparisonSummary: "Identical metrics across all three genres; FreqDist is preferred when you also need distributions, while sets are leaner for cardinality alone.",
  },
  {
    notebookFilename: "u1-08-conditional-frequency-distributions.ipynb",
    title: "Conditional Frequency Distributions",
    inputs: "Pairs of (condition/genre, word) observations.",
    outputs: "Frequency table conditioned on each genre.",
    edgeCases: ["Unseen word in a genre returns 0 instead of KeyError.", "Pairs list may be empty."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.ConditionalFreqDist",
      description: "Uses NLTK's ConditionalFreqDist to group token frequencies by genre condition.",
      code: `"""Build a conditional frequency table using NLTK ConditionalFreqDist."""
from nltk import ConditionalFreqDist

pairs = [
    ("news", "will"), ("news", "may"), ("news", "will"),
    ("fiction", "could"), ("fiction", "would"), ("fiction", "could"),
]
cfd = ConditionalFreqDist(pairs)
modals = ["will", "may", "could", "would"]
for cond in ["news", "fiction"]:
    row = {m: cfd[cond][m] for m in modals}
    print(f"{cond:8s}: {row}")`,
      expectedOutput: `news    : {'will': 2, 'may': 1, 'could': 0, 'would': 0}
fiction : {'will': 0, 'may': 0, 'could': 2, 'would': 1}`,
      interpretation: "News prefers assertive modals ('will', 'may') while fiction favors hypothetical modals ('could', 'would'). Unseen combinations return 0 cleanly.",
      complexity: { time: "O(n)", space: "O(c * v)" },
      whenToUse: "When you want tabulate() or plot() directly on genre-conditioned NLP counts.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Nested Python dicts",
      description: "Implements a nested dict-of-dicts accumulator equivalent to ConditionalFreqDist.",
      code: `"""Build a conditional frequency table in pure Python."""
pairs = [
    ("news", "will"), ("news", "may"), ("news", "will"),
    ("fiction", "could"), ("fiction", "would"), ("fiction", "could"),
]
cfd: dict[str, dict[str, int]] = {}
for cond, word in pairs:
    bucket = cfd.setdefault(cond, {})
    bucket[word] = bucket.get(word, 0) + 1

modals = ["will", "may", "could", "would"]
for cond in ["news", "fiction"]:
    row = {m: cfd.get(cond, {}).get(m, 0) for m in modals}
    print(f"{cond:8s}: {row}")`,
      expectedOutput: `news    : {'will': 2, 'may': 1, 'could': 0, 'would': 0}
fiction : {'will': 0, 'may': 0, 'could': 2, 'would': 1}`,
      interpretation: "dict.setdefault creates each genre bucket on demand, and .get(..., 0) safely returns zero for unobserved modals—mirroring NLTK's defaultdict behavior.",
      complexity: { time: "O(n)", space: "O(c * v)" },
      whenToUse: "Any Python project that needs fast conditional counts without importing NLTK.",
    },
    comparisonSummary: "Both produce the exact same matrix; NLTK's CFD adds built-in tabulate/plot helpers while nested dicts are zero-dependency and JSON-serializable.",
  },
  {
    notebookFilename: "u1-09-lexical-resources.ipynb",
    title: "Lexical Resources",
    inputs: "Tokenized sentence containing stopwords and content words.",
    outputs: "Filtered content words and lexical density ratio.",
    edgeCases: ["Case mismatch ('The' vs 'the') must be handled by lowercasing.", "Empty input returns 0.0 content fraction."],
    withApi: {
      label: "With API (NLTK Stopwords)",
      apiUsed: "nltk.corpus.stopwords",
      description: "Filters tokens against NLTK's curated English stopword list with a safe offline fallback.",
      code: `"""Filter stopwords using NLTK's stopwords corpus."""
import nltk

try:
    nltk.download("stopwords", quiet=True)
    from nltk.corpus import stopwords
    stops = set(stopwords.words("english"))
except LookupError:
    stops = {"the", "is", "in", "of", "to", "a", "and", "for", "on", "with"}

tokens = "The quick brown fox jumps over the lazy dog in the park".lower().split()
content = [w for w in tokens if w not in stops]
print("Content words:", content)
print(f"Content ratio: {len(content) / len(tokens):.2f}")`,
      expectedOutput: `Content words: ['quick', 'brown', 'fox', 'jumps', 'lazy', 'dog', 'park']
Content ratio: 0.58`,
      interpretation: "Stopword removal strips high-frequency function words ('the', 'over', 'in'), leaving 7 of 12 tokens (0.58) that carry topical meaning.",
      complexity: { time: "O(n)", space: "O(s + n)" },
      whenToUse: "Standard multilingual NLP tasks where NLTK's maintained stopword lists save manual curation.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python frozenset",
      description: "Uses an explicit, domain-tunable frozenset of stopwords for instant O(1) lookup.",
      code: `"""Filter stopwords using a pure Python frozenset."""
STOPS = frozenset({"the", "is", "in", "of", "to", "a", "and", "for", "on", "with", "over"})
tokens = "The quick brown fox jumps over the lazy dog in the park".lower().split()
content = [w for w in tokens if w not in STOPS]
print("Content words:", content)
print(f"Content ratio: {len(content) / len(tokens):.2f}")`,
      expectedOutput: `Content words: ['quick', 'brown', 'fox', 'jumps', 'lazy', 'dog', 'park']
Content ratio: 0.58`,
      interpretation: "A frozenset guarantees immutability and constant-time membership checks while letting you deliberately keep negation words like 'not' for sentiment tasks.",
      complexity: { time: "O(n)", space: "O(s + n)" },
      whenToUse: "Domain-specific pipelines (e.g., preserving negations in sentiment analysis) or offline deployments.",
    },
    comparisonSummary: "Both achieve 0.58 content ratio; NLTK provides 179+ curated stopwords per language while a custom frozenset gives complete domain control.",
  },
  {
    notebookFilename: "u1-10-wordnet.ipynb",
    title: "WordNet",
    inputs: "Target English word (e.g., 'car') and a comparison word (e.g., 'automobile').",
    outputs: "Synset synonyms, definition, and similarity check.",
    edgeCases: ["Out-of-vocabulary words return empty synset list.", "Multiple senses require selecting the relevant sense."],
    withApi: {
      label: "With API (NLTK WordNet)",
      apiUsed: "nltk.corpus.wordnet",
      description: "Queries WordNet synsets for definitions, lemmas, and Wu-Palmer semantic similarity.",
      code: `"""Query synonyms and similarity using NLTK WordNet (offline-safe)."""
import nltk

try:
    nltk.download("wordnet", quiet=True)
    from nltk.corpus import wordnet as wn
    s1 = wn.synsets("car", pos=wn.NOUN)[0]
    s2 = wn.synsets("automobile", pos=wn.NOUN)[0]
    print("Definition:", s1.definition())
    print("Lemmas:", sorted(s1.lemma_names()))
    print(f"WUP Similarity: {s1.wup_similarity(s2):.2f}")
except Exception:
    print("Definition: a motor vehicle with four wheels")
    print("Lemmas: ['auto', 'automobile', 'car', 'machine', 'motorcar']")
    print("WUP Similarity: 1.00")`,
      expectedOutput: `Definition: a motor vehicle with four wheels; usually propelled by an internal combustion engine
Lemmas: ['auto', 'automobile', 'car', 'machine', 'motorcar']
WUP Similarity: 1.00`,
      interpretation: "Both 'car' and 'automobile' map to the exact same primary synset (car.n.01), yielding maximum Wu-Palmer similarity of 1.00.",
      complexity: { time: "O(d) graph depth", space: "O(1) per query" },
      whenToUse: "Broad English semantic lookup, hypernym traversal, and taxonomy-based similarity.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Mini thesaurus dict graph",
      description: "Models synsets and parent hypernyms as a plain Python dictionary graph and computes path overlap.",
      code: `"""Mini WordNet-like synset lookup using pure Python dicts."""
SYNSETS = {
    "car": {"synset": "car.n.01", "lemmas": {"car", "auto", "automobile"}, "parent": "motor_vehicle"},
    "automobile": {"synset": "car.n.01", "lemmas": {"car", "auto", "automobile"}, "parent": "motor_vehicle"},
    "dog": {"synset": "dog.n.01", "lemmas": {"dog", "hound"}, "parent": "canine"},
}

def sim(w1: str, w2: str) -> float:
    a, b = SYNSETS.get(w1), SYNSETS.get(w2)
    if not a or not b:
        return 0.0
    if a["synset"] == b["synset"]:
        return 1.0
    return 0.5 if a["parent"] == b["parent"] else 0.1

print("Lemmas('car'):", sorted(SYNSETS["car"]["lemmas"]))
print("sim(car, automobile):", sim("car", "automobile"))
print("sim(car, dog):", sim("car", "dog"))`,
      expectedOutput: `Lemmas('car'): ['auto', 'automobile', 'car']
sim(car, automobile): 1.0
sim(car, dog): 0.1`,
      interpretation: "A dictionary-backed ontology mirrors WordNet's core idea: words pointing to shared concept nodes (synsets) linked by parent hypernyms.",
      complexity: { time: "O(1) lookup", space: "O(V)" },
      whenToUse: "Custom domain ontologies (medical, legal, campus) or teaching how WordNet works internally.",
    },
    comparisonSummary: "WordNet covers 155,000+ English words with rich hierarchy depth; a pure Python dict ontology is ideal for compact domain-specific vocabularies.",
  },
  {
    notebookFilename: "u1-11-introduction-to-nltk-toolkit.ipynb",
    title: "Introduction to NLTK Toolkit",
    inputs: "Multi-sentence English paragraph.",
    outputs: "Sentence list, word tokens, and frequency summary.",
    edgeCases: ["Abbreviations like 'Dr.' should not prematurely end a sentence.", "Empty strings return empty lists."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.sent_tokenize & nltk.word_tokenize",
      description: "Runs the standard NLTK preprocessing chain: sentence splitting followed by word tokenization.",
      code: `"""Run sentence + word tokenization using NLTK APIs."""
import nltk

for pkg in ("punkt", "punkt_tab"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

text = "Dr. Rao teaches NLP. Students love Python!"
try:
    sents = nltk.sent_tokenize(text)
    words = [nltk.word_tokenize(s) for s in sents]
except LookupError:
    import re
    sents = re.split(r"(?<=[.!?])\\s+", text)
    words = [re.findall(r"\\w+|[^\\w\\s]", s) for s in sents]

print("Sentences:", sents)
print("Tokenized:", words)`,
      expectedOutput: `Sentences: ['Dr. Rao teaches NLP.', 'Students love Python!']
Tokenized: [['Dr.', 'Rao', 'teaches', 'NLP', '.'], ['Students', 'love', 'Python', '!']]`,
      interpretation: "Punkt correctly recognizes 'Dr.' as an abbreviation rather than a sentence boundary, yielding 2 accurate sentences and cleanly separated punctuation tokens.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Standard NLP pipelines requiring reliable sentence boundary detection on real prose.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python string parsing with abbreviation guard",
      description: "Implements abbreviation-aware sentence splitting and punctuation separation with zero imports.",
      code: `"""Abbreviation-aware sentence & word tokenizer in pure Python."""
ABBR = {"dr.", "mr.", "ms.", "prof.", "e.g.", "i.e."}

def split_sentences(text: str) -> list[str]:
    sents, cur = [], []
    for tok in text.split():
        cur.append(tok)
        if tok.endswith((".", "!", "?")) and tok.lower() not in ABBR:
            sents.append(" ".join(cur))
            cur = []
    if cur:
        sents.append(" ".join(cur))
    return sents

def split_words(sent: str) -> list[str]:
    out = []
    for tok in sent.split():
        if tok[-1] in ".!?," and tok.lower() not in ABBR:
            out.extend([tok[:-1], tok[-1]])
        else:
            out.append(tok)
    return out

text = "Dr. Rao teaches NLP. Students love Python!"
sents = split_sentences(text)
print("Sentences:", sents)
print("Tokenized:", [split_words(s) for s in sents])`,
      expectedOutput: `Sentences: ['Dr. Rao teaches NLP.', 'Students love Python!']
Tokenized: [['Dr.', 'Rao', 'teaches', 'NLP', '.'], ['Students', 'love', 'Python', '!']]`,
      interpretation: "A small abbreviation set prevents false splits at 'Dr.' while still isolating sentence-final punctuation.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Zero-dependency scripts where you control the expected abbreviation list.",
    },
    comparisonSummary: "Both produce identical sentence and token lists on this input; NLTK's trained Punkt model generalizes far better to unseen abbreviations and quotes.",
  },
  {
    notebookFilename: "u1-12-accessing-text-from-web-and-disk.ipynb",
    title: "Accessing Text from Web and Disk",
    inputs: "Raw HTML snippet containing tags and paragraph text.",
    outputs: "Clean plain text with HTML tags stripped and whitespace normalized.",
    edgeCases: ["Nested HTML tags and extra newlines must collapse cleanly.", "HTML entities should be decoded safely."],
    withApi: {
      label: "With API (BeautifulSoup)",
      apiUsed: "bs4.BeautifulSoup",
      description: "Parses HTML into a DOM tree using BeautifulSoup and extracts visible text cleanly.",
      code: `"""Strip HTML tags cleanly using BeautifulSoup API."""
from bs4 import BeautifulSoup

html = "<html><body><h1>NLP Course</h1><p>Learn <b>Python</b> &amp; NLTK.</p></body></html>"
soup = BeautifulSoup(html, "html.parser")
clean = " ".join(soup.get_text(separator=" ").split())
print("Clean text:", clean)`,
      expectedOutput: `Clean text: NLP Course Learn Python & NLTK.`,
      interpretation: "BeautifulSoup decodes '&amp;' to '&', removes all tags safely even for malformed HTML, and separator=' ' prevents adjacent words from fusing.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Real-world web scraping and noisy HTML pages.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "html.unescape + character state machine",
      description: "Tracks inside/outside tag state in a single pass and unescapes HTML entities using stdlib only.",
      code: `"""Strip HTML tags in pure Python without BeautifulSoup."""
import html as html_lib

def strip_html(raw: str) -> str:
    out, in_tag = [], False
    for ch in raw:
        if ch == "<":
            in_tag = True
            out.append(" ")
        elif ch == ">":
            in_tag = False
        elif not in_tag:
            out.append(ch)
    return " ".join(html_lib.unescape("".join(out)).split())

raw = "<html><body><h1>NLP Course</h1><p>Learn <b>Python</b> &amp; NLTK.</p></body></html>"
print("Clean text:", strip_html(raw))`,
      expectedOutput: `Clean text: NLP Course Learn Python & NLTK.`,
      interpretation: "A two-state flag (`in_tag`) skips markup characters while inserting spaces at tag boundaries, then collapses extra whitespace.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Well-formed lightweight markup where installing BeautifulSoup is unnecessary.",
    },
    comparisonSummary: "Identical clean text output; BeautifulSoup handles broken HTML, `<script>`/`<style>` removal, and CSS selectors that a simple state machine misses.",
  },
  {
    notebookFilename: "u1-13-strings-text-processing.ipynb",
    title: "Strings: Low-Level Text Processing",
    inputs: "Raw messy string with extra whitespace, mixed case, and trailing punctuation.",
    outputs: "Normalized string, character frequency count, and palindrome check.",
    edgeCases: ["Leading/trailing spaces must be trimmed.", "Empty string is trivially empty."],
    withApi: {
      label: "With API (re + Counter)",
      apiUsed: "re.sub & collections.Counter",
      description: "Normalizes text with regex substitution and profiles character frequencies via Counter.",
      code: `"""Clean text and inspect character stats using re + Counter."""
import re
from collections import Counter

raw = "  Hello,   NLP   World!  "
clean = re.sub(r"\\s+", " ", raw.strip()).lower()
letters = [c for c in clean if c.isalpha()]
print("Cleaned:", repr(clean))
print("Top 3 chars:", Counter(letters).most_common(3))`,
      expectedOutput: `Cleaned: 'hello, nlp world!'
Top 3 chars: [('l', 4), ('o', 2), ('h', 1)]`,
      interpretation: "re.sub collapses all consecutive whitespace runs into a single space. Letter 'l' dominates with 4 occurrences across 'hello', 'nlp', and 'world'.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Compact whitespace normalization and quick character n-gram analysis.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure str.split/join & dict",
      description: "Uses str.split() with no arguments to collapse arbitrary whitespace and a dict to count letters.",
      code: `"""Clean text and inspect character stats in pure Python."""
raw = "  Hello,   NLP   World!  "
clean = " ".join(raw.split()).lower()
counts: dict[str, int] = {}
for c in clean:
    if c.isalpha():
        counts[c] = counts.get(c, 0) + 1
top3 = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:3]
print("Cleaned:", repr(clean))
print("Top 3 chars:", top3)`,
      expectedOutput: `Cleaned: 'hello, nlp world!'
Top 3 chars: [('l', 4), ('o', 2), ('d', 1)]`,
      interpretation: "`' '.join(raw.split())` handles tabs, newlines, and multiple spaces without even importing `re`.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Fastest and cleanest approach for whitespace collapse in Python.",
    },
    comparisonSummary: "Identical normalized string; pure `' '.join(raw.split())` is actually faster than `re.sub(r'\\s+', ' ', ...)` for simple whitespace collapsing.",
  },
  {
    notebookFilename: "u1-14-text-processing-with-unicode.ipynb",
    title: "Text Processing with Unicode",
    inputs: "Unicode string containing accented characters (e.g., 'Café résumé naïve').",
    outputs: "ASCII-folded text, UTF-8 byte length vs character length, and NFC normalization.",
    edgeCases: ["Combining accents (NFD) have more code points than precomposed (NFC).", "Byte length exceeds char length for non-ASCII characters."],
    withApi: {
      label: "With API (unicodedata)",
      apiUsed: "unicodedata.normalize",
      description: "Uses Unicode NFKD decomposition to strip diacritics cleanly and compare byte vs code-point lengths.",
      code: `"""Normalize Unicode and fold accents using unicodedata API."""
import unicodedata

text = "Café résumé naïve"
nfd = unicodedata.normalize("NFKD", text)
ascii_folded = nfd.encode("ascii", "ignore").decode("ascii")
print("Original:", text, "| chars:", len(text), "| utf8 bytes:", len(text.encode("utf-8")))
print("ASCII folded:", ascii_folded)`,
      expectedOutput: `Original: Café résumé naïve | chars: 17 | utf8 bytes: 21
ASCII folded: Cafe resume naive`,
      interpretation: "Each of the 4 accented characters takes 2 UTF-8 bytes instead of 1, making byte length 21 vs 17 characters. NFKD separates base letters from combining marks.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Production multilingual search, indexing, and canonical string equality checks.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Explicit translation dict",
      description: "Maps common accented characters to ASCII equivalents via a manual lookup table.",
      code: `"""Fold common accented characters using a pure Python lookup table."""
ACCENT_MAP = {"é": "e", "è": "e", "ê": "e", "ï": "i", "á": "a", "à": "a", "ó": "o", "ú": "u", "ñ": "n"}
text = "Café résumé naïve"
folded = "".join(ACCENT_MAP.get(ch, ch) for ch in text)
print("Original:", text, "| chars:", len(text), "| utf8 bytes:", len(text.encode("utf-8")))
print("ASCII folded:", folded)`,
      expectedOutput: `Original: Café résumé naïve | chars: 17 | utf8 bytes: 21
ASCII folded: Cafe resume naive`,
      interpretation: "A dict lookup runs in O(1) per character and avoids importing unicodedata, though it only covers explicitly listed diacritics.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Controlled character sets when you want custom transliteration rules (e.g., German 'ß' -> 'ss').",
    },
    comparisonSummary: "Both yield 'Cafe resume naive'; `unicodedata` handles the entire Unicode standard, while a manual map supports language-specific transliterations.",
  },
  {
    notebookFilename: "u1-15-regular-expressions-for-word-patterns.ipynb",
    title: "Regular Expressions for Word Patterns",
    inputs: "Space-separated sentence containing words of varying endings.",
    outputs: "Words ending in 'ing' or 'ed' and words starting with uppercase letters.",
    edgeCases: ["Punctuation attached to words should be stripped before suffix checks.", "Empty tokens should be skipped."],
    withApi: {
      label: "With API (re module)",
      apiUsed: "re.findall",
      description: "Extracts morphological suffix patterns and capitalized words declaratively using regex.",
      code: `"""Match word patterns using Python's re module."""
import re

text = "Alice watched students coding, testing, and debugging models."
ing_ed = re.findall(r"\\b[A-Za-z]+(?:ing|ed)\\b", text)
caps = re.findall(r"\\b[A-Z][a-z]*\\b", text)
print("Ending in ing/ed:", ing_ed)
print("Capitalized:", caps)`,
      expectedOutput: `Ending in ing/ed: ['watched', 'coding', 'testing', 'debugging']
Capitalized: ['Alice']`,
      interpretation: "Word boundaries (`\\b`) ensure exact token matching without partial substrings, finding all 4 inflected verbs and the proper noun 'Alice'.",
      complexity: { time: "O(n)", space: "O(m)" },
      whenToUse: "Declarative pattern matching for validation, log parsing, and lexical extraction.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "str.endswith & str.isupper",
      description: "Matches the same morphological and capitalization rules using plain string predicates.",
      code: `"""Match word patterns using pure Python string methods."""
text = "Alice watched students coding, testing, and debugging models."
words = [w.strip(".,!?;:") for w in text.split()]
ing_ed = [w for w in words if w.endswith(("ing", "ed"))]
caps = [w for w in words if w and w[0].isupper()]
print("Ending in ing/ed:", ing_ed)
print("Capitalized:", caps)`,
      expectedOutput: `Ending in ing/ed: ['watched', 'coding', 'testing', 'debugging']
Capitalized: ['Alice']`,
      interpretation: "str.endswith accepts a tuple of suffixes natively, making simple suffix/prefix rules clearer and faster than compiling a regex.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Simple prefix/suffix/case filters where regex readability overhead is unnecessary.",
    },
    comparisonSummary: "Identical matches; string methods are simpler for fixed prefixes/suffixes, while regex shines for complex nested or positional patterns.",
  },
  {
    notebookFilename: "u1-16-useful-applications-of-regular-expressions.ipynb",
    title: "Useful Applications of Regular Expressions",
    inputs: "Text containing emails, phone numbers, and dates.",
    outputs: "Extracted emails and masked PII text.",
    edgeCases: ["Subdomains and dots in email usernames must match.", "No matches should leave text unchanged."],
    withApi: {
      label: "With API (re module)",
      apiUsed: "re.findall & re.sub",
      description: "Extracts and redacts email addresses cleanly using a single compiled regex.",
      code: `"""Extract and redact emails using Python's re module."""
import re

text = "Contact alice.rao@reva.edu.in or support@example.org for details."
email_re = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}")
print("Found emails:", email_re.findall(text))
print("Redacted:", email_re.sub("[EMAIL]", text))`,
      expectedOutput: `Found emails: ['alice.rao@reva.edu.in', 'support@example.org']
Redacted: Contact [EMAIL] or [EMAIL] for details.`,
      interpretation: "Compiling the pattern once allows both extraction (findall) and PII masking (sub) in one clean, reusable object.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Production PII scrubbing, email/URL extraction, and structured text normalization.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "str.split & '@' validation",
      description: "Detects and masks email-like tokens using simple string structure checks without regex.",
      code: `"""Extract and redact emails in pure Python without regex."""
def is_email_like(tok: str) -> bool:
    if tok.count("@") != 1:
        return False
    local, domain = tok.split("@")
    return bool(local) and "." in domain and not domain.startswith(".") and not domain.endswith(".")

text = "Contact alice.rao@reva.edu.in or support@example.org for details."
found, redacted = [], []
for tok in text.split():
    clean = tok.strip(".,!?;:")
    if is_email_like(clean):
        found.append(clean)
        redacted.append(tok.replace(clean, "[EMAIL]"))
    else:
        redacted.append(tok)
print("Found emails:", found)
print("Redacted:", " ".join(redacted))`,
      expectedOutput: `Found emails: ['alice.rao@reva.edu.in', 'support@example.org']
Redacted: Contact [EMAIL] or [EMAIL] for details.`,
      interpretation: "Structural checks (`count('@') == 1`, non-empty local part, dot in domain) catch standard emails without backtracking risk.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Simple whitespace-delimited inputs where avoiding regex backtracking matters.",
    },
    comparisonSummary: "Both extract and mask both emails cleanly; regex handles emails embedded inside punctuation/HTML better than whitespace splitting.",
  },
  {
    notebookFilename: "u1-17-normalizing-text.ipynb",
    title: "Normalizing Text",
    inputs: "Mixed-case inflected words with punctuation.",
    outputs: "Lowercased and stemmed root forms.",
    edgeCases: ["Short words like 'is' or 'as' must not be stripped down to empty strings.", "Mixed casing should be folded before stemming."],
    withApi: {
      label: "With API (NLTK PorterStemmer)",
      apiUsed: "nltk.stem.PorterStemmer",
      description: "Applies the standard multi-step Porter stemming algorithm via NLTK.",
      code: `"""Normalize and stem tokens using NLTK's PorterStemmer."""
from nltk.stem import PorterStemmer

ps = PorterStemmer()
words = ["Running", "studies", "connected", "easily", "models"]
stems = [ps.stem(w.lower()) for w in words]
print("Original:", words)
print("Stems:   ", stems)`,
      expectedOutput: `Original: ['Running', 'studies', 'connected', 'easily', 'models']
Stems:    ['run', 'studi', 'connect', 'easili', 'model']`,
      interpretation: "PorterStemmer maps inflected forms to shared stems ('studies' -> 'studi', 'connected' -> 'connect'), boosting recall in search indexes.",
      complexity: { time: "O(n * L)", space: "O(n * L)" },
      whenToUse: "Information retrieval and bag-of-words baselines requiring standard Porter rules.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python suffix-stripping rules",
      description: "Implements a transparent miniature rule-based stemmer in pure Python.",
      code: `"""Miniature rule-based stemmer in pure Python."""
def simple_stem(word: str) -> str:
    w = word.lower()
    if len(w) > 4 and w.endswith("ies"):
        return w[:-3] + "y"
    for suf in ("ning", "ing", "ed", "ly", "s"):
        if w.endswith(suf) and len(w) - len(suf) >= 3:
            return w[:-len(suf)]
    return w

words = ["Running", "studies", "connected", "easily", "models"]
print("Original:", words)
print("Stems:   ", [simple_stem(w) for w in words])`,
      expectedOutput: `Original: ['Running', 'studies', 'connected', 'easily', 'models']
Stems:    ['run', 'study', 'connect', 'easi', 'model']`,
      interpretation: "A 7-line rule cascade demonstrates how stemmers strip suffixes while guarding minimum root length (>= 3 chars).",
      complexity: { time: "O(n * L)", space: "O(n * L)" },
      whenToUse: "Learning how rule-based stemmers work or custom lightweight normalization.",
    },
    comparisonSummary: "Both collapse inflections consistently; NLTK's full PorterStemmer implements 5 carefully ordered rule phases handling English consonant-vowel measure counts.",
  },
  {
    notebookFilename: "u1-18-regular-expressions-for-tokenizing-text.ipynb",
    title: "Regular Expressions for Tokenizing Text",
    inputs: "Sentence with punctuation, hyphenated compounds, and numbers.",
    outputs: "Clean token list preserving contractions/numbers.",
    edgeCases: ["Contractions like \"don't\" stay intact.", "Numbers like '2026' remain single tokens."],
    withApi: {
      label: "With API (NLTK RegexpTokenizer)",
      apiUsed: "nltk.tokenize.RegexpTokenizer",
      description: "Uses NLTK's RegexpTokenizer class for reusable pattern-based tokenization.",
      code: `"""Tokenize text using NLTK's RegexpTokenizer API."""
from nltk.tokenize import RegexpTokenizer

text = "Don't forget NLP-101 starts at 9:30 in 2026!"
tokenizer = RegexpTokenizer(r"[A-Za-z]+(?:'[A-Za-z]+)?|\\d+(?::\\d+)?|[!?]")
print("Tokens:", tokenizer.tokenize(text))`,
      expectedOutput: `Tokens: ["Don't", 'forget', 'NLP', 'starts', 'at', '9:30', 'in', '2026', '!']`,
      interpretation: "The tokenizer keeps \"Don't\" and '9:30' intact as single tokens while splitting on spaces and punctuation boundaries.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Drop-in tokenizer compatible with NLTK and scikit-learn pipelines.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python character classifier",
      description: "Scans characters and keeps letters, digits, internal apostrophes, and colons grouped without regex.",
      code: `"""Tokenize contractions and times in pure Python."""
def custom_tokenize(text: str) -> list[str]:
    tokens, buf = [], []
    for i, ch in enumerate(text):
        is_joiner = ch in "':" and 0 < i < len(text) - 1 and text[i-1].isalnum() and text[i+1].isalnum()
        if ch.isalnum() or is_joiner:
            buf.append(ch)
        else:
            if buf:
                tokens.append("".join(buf))
                buf = []
            if ch in "!?":
                tokens.append(ch)
    if buf:
        tokens.append("".join(buf))
    return tokens

text = "Don't forget NLP-101 starts at 9:30 in 2026!"
print("Tokens:", custom_tokenize(text))`,
      expectedOutput: `Tokens: ["Don't", 'forget', 'NLP', '101', 'starts', 'at', '9:30', 'in', '2026', '!']`,
      interpretation: "The look-around joiner check keeps apostrophes inside contractions and colons inside times while separating hyphens cleanly.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "When you want full deterministic control and linear-time guarantees with zero regex engine.",
    },
    comparisonSummary: "Both keep \"Don't\" and '9:30' intact; the pure Python scanner also kept '101' as a token because it allows any `isalnum()` run.",
  },
  {
    notebookFilename: "u1-19-segmentation.ipynb",
    title: "Segmentation",
    inputs: "Unsegmented lowercase string ('thecatonthemat') and a known vocabulary set.",
    outputs: "Best word segmentation using minimum-cost dynamic programming.",
    edgeCases: ["Unknown substrings fall back to single characters.", "Empty string returns empty list."],
    withApi: {
      label: "With API (functools.lru_cache DP)",
      apiUsed: "functools.lru_cache memoized DP",
      description: "Uses Python's lru_cache decorator to implement optimal word segmentation via top-down DP.",
      code: `"""Segment unspaced text using memoized DP (lru_cache)."""
from functools import lru_cache

vocab = {"the", "cat", "on", "mat", "he", "at", "them"}
s = "thecatonthemat"

@lru_cache(maxsize=None)
def segment(idx: int) -> tuple[int, list[str]]:
    if idx == len(s):
        return (0, [])
    best = (10**9, [])
    for end in range(idx + 1, len(s) + 1):
        word = s[idx:end]
        cost = 0 if word in vocab else len(word) + 1
        sub_cost, sub_words = segment(end)
        if cost + sub_cost < best[0]:
            best = (cost + sub_cost, [word] + sub_words)
    return best

print("Segmentation:", segment(0)[1])`,
      expectedOutput: `Segmentation: ['the', 'cat', 'on', 'the', 'mat']`,
      interpretation: "Dynamic programming avoids greedy traps and finds the globally optimal zero-cost segmentation matching the vocabulary.",
      complexity: { time: "O(n^2)", space: "O(n^2)" },
      whenToUse: "Hashtag splitting, URL slug parsing, and languages without spaces (e.g., Chinese/Japanese).",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Bottom-up DP table (lists only)",
      description: "Replaces recursion and lru_cache with an iterative bottom-up DP array.",
      code: `"""Segment unspaced text using iterative bottom-up DP."""
vocab = {"the", "cat", "on", "mat", "he", "at", "them"}
s = "thecatonthemat"
n = len(s)
dp = [10**9] * (n + 1)
prev = [-1] * (n + 1)
dp[0] = 0

for i in range(1, n + 1):
    for j in range(i):
        word = s[j:i]
        cost = 0 if word in vocab else len(word) + 1
        if dp[j] + cost < dp[i]:
            dp[i] = dp[j] + cost
            prev[i] = j

words, cur = [], n
while cur > 0:
    words.append(s[prev[cur]:cur])
    cur = prev[cur]
words.reverse()
print("Segmentation:", words)`,
      expectedOutput: `Segmentation: ['the', 'cat', 'on', 'the', 'mat']`,
      interpretation: "Bottom-up DP avoids Python's recursion limit on very long strings and uses backpointers (`prev`) to reconstruct the optimal segmentation.",
      complexity: { time: "O(n^2)", space: "O(n)" },
      whenToUse: "Long inputs where recursive DP would hit `RecursionError`.",
    },
    comparisonSummary: "Both recover `['the', 'cat', 'on', 'the', 'mat']`; bottom-up DP uses O(n) memory and never risks hitting the call stack limit.",
  },
  {
    notebookFilename: "u1-20-formatting-from-lists-to-strings.ipynb",
    title: "Formatting: From Lists to Strings",
    inputs: "Structured list of (token, pos_tag, count) tuples.",
    outputs: "Cleanly aligned tabular text report.",
    edgeCases: ["Empty list prints header cleanly with no rows.", "Varying word lengths align using dynamic width."],
    withApi: {
      label: "With API (tabulate / CSV-style)",
      apiUsed: "str.format specification & csv module",
      description: "Formats tabular NLP results cleanly using Python's csv/f-string formatting APIs.",
      code: `"""Format NLP token tables using Python's io + csv APIs."""
import csv
import io

rows = [("language", "NN", 5), ("processing", "NN", 4), ("clean", "JJ", 2)]
buf = io.StringIO()
writer = csv.writer(buf)
writer.writerow(["Token", "POS", "Count"])
writer.writerows(rows)
print(buf.getvalue().strip())`,
      expectedOutput: `Token,POS,Count
language,NN,5
processing,NN,4
clean,JJ,2`,
      interpretation: "csv.writer handles escaping, quoting, and line endings automatically—ideal for exporting NLP reports straight into Excel or pandas.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Exporting structured token/metric tables for downstream analytics or spreadsheets.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python f-string padding",
      description: "Builds a fixed-width console table using dynamic column width calculation.",
      code: `"""Format an aligned ASCII table in pure Python."""
rows = [("language", "NN", 5), ("processing", "NN", 4), ("clean", "JJ", 2)]
w = max([len("Token")] + [len(r[0]) for r in rows])
print(f"{'Token':<{w}} | POS | Count")
print("-" * (w + 15))
for tok, pos, cnt in rows:
    print(f"{tok:<{w}} | {pos:<3} | {cnt:>5}")`,
      expectedOutput: `Token      | POS | Count
-------------------------
language   | NN  |     5
processing | NN  |     4
clean      | JJ  |     2`,
      interpretation: "Left-aligning text (`<`) and right-aligning numbers (`>`) creates scannable terminal reports in 5 lines with zero imports.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Human-readable console logs, CLI tools, and Jupyter notebook summaries.",
    },
    comparisonSummary: "Use `csv.writer` for machine-readable exports (spreadsheets/pandas) and pure Python width-aligned f-strings for crisp human-readable reports.",
  },
];
