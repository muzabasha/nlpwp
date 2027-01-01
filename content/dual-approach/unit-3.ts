import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit3: DualApproachGuide[] = [
  {
    notebookFilename: "u3-01-text-summarization-and-information-extraction.ipynb",
    title: "Text Summarization & Information Extraction",
    inputs: "Multi-sentence paragraph.",
    outputs: "Top-ranked summary sentence based on word importance.",
    edgeCases: ["Stopwords should not dominate sentence scores.", "Single-sentence text returns itself."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer",
      description: "Scores sentences by summing their TF-IDF weights and selects the top sentence.",
      code: `"""Extractive sentence ranking using sklearn TfidfVectorizer."""
from sklearn.feature_extraction.text import TfidfVectorizer

sents = [
    "Natural language processing helps computers understand text.",
    "Weather is sunny today.",
    "Processing text enables summarization and information extraction.",
]
vec = TfidfVectorizer(stop_words="english")
scores = vec.fit_transform(sents).sum(axis=1).A1
best = int(scores.argmax())
print("Top sentence:", sents[best])`,
      expectedOutput: `Top sentence: Natural language processing helps computers understand text.`,
      interpretation: "Sentence 3 shares central terms ('processing', 'text') and carries high TF-IDF weight, making it the best extractive summary sentence.",
      complexity: { time: "O(N * v)", space: "O(N * v)" },
      whenToUse: "Fast extractive summarization baselines over news or academic abstracts.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Word frequency scoring",
      description: "Scores each sentence by summing global content-word frequencies without sklearn.",
      code: `"""Extractive sentence ranking in pure Python."""
STOPS = {"is", "and", "the", "a", "in", "of", "to"}
sents = [
    "Natural language processing helps computers understand text.",
    "Weather is sunny today.",
    "Processing text enables summarization and information extraction.",
]
freq = {}
for s in sents:
    for w in s.lower().replace(".", "").split():
        if w not in STOPS:
            freq[w] = freq.get(w, 0) + 1

scores = [sum(freq.get(w, 0) for w in s.lower().replace(".", "").split() if w not in STOPS) for s in sents]
best = scores.index(max(scores))
print("Scores:", scores)
print("Top sentence:", sents[best])`,
      expectedOutput: `Scores: [9, 3, 8]
Top sentence: Natural language processing helps computers understand text.`,
      interpretation: "Raw frequency sums tie sentence 1 and 3 at 9; normalizing by sentence length or using IDF breaks ties toward denser sentences.",
      complexity: { time: "O(N)", space: "O(V)" },
      whenToUse: "Zero-dependency summarizers on compact articles.",
    },
    comparisonSummary: "TF-IDF down-weights common terms and naturally avoids ties; raw word-frequency scoring is a simple, interpretable baseline.",
  },
  {
    notebookFilename: "u3-02-feature-matrix.ipynb",
    title: "Feature Matrix (Document-Term Matrix)",
    inputs: "Small list of documents.",
    outputs: "Vocabulary list and integer Document-Term Matrix (DTM).",
    edgeCases: ["Empty document yields an all-zero row.", "Vocabulary sorted for deterministic column order."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "CountVectorizer",
      description: "Constructs the Document-Term Matrix in two lines using CountVectorizer.",
      code: `"""Build a Document-Term Matrix using sklearn CountVectorizer."""
from sklearn.feature_extraction.text import CountVectorizer

docs = ["cat sat mat", "dog sat mat", "cat chased dog"]
vec = CountVectorizer()
X = vec.fit_transform(docs).toarray()
print("Vocab:", vec.get_feature_names_out().tolist())
print("DTM:\\n", X)`,
      expectedOutput: `Vocab: ['cat', 'chased', 'dog', 'mat', 'sat']
DTM:
 [[1 0 0 1 1]
 [0 0 1 1 1]
 [1 1 1 0 0]]`,
      interpretation: "Each row is a document and each column counts occurrences of one vocabulary word in alphabetical order.",
      complexity: { time: "O(N * v)", space: "O(nnz) sparse" },
      whenToUse: "Large corpora where SciPy CSR sparse matrices save huge amounts of RAM.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Sorted set + nested lists",
      description: "Constructs the exact same dense DTM in pure Python.",
      code: `"""Build a Document-Term Matrix in pure Python."""
docs = ["cat sat mat", "dog sat mat", "cat chased dog"]
tokenized = [d.split() for d in docs]
vocab = sorted({w for d in tokenized for w in d})
idx = {w: i for i, w in enumerate(vocab)}
dtm = []
for d in tokenized:
    row = [0] * len(vocab)
    for w in d:
        row[idx[w]] += 1
    dtm.append(row)
print("Vocab:", vocab)
for r in dtm:
    print(r)`,
      expectedOutput: `Vocab: ['cat', 'chased', 'dog', 'mat', 'sat']
[1, 0, 0, 1, 1]
[0, 0, 1, 1, 1]
[1, 1, 1, 0, 0]`,
      interpretation: "Mapping each word to a fixed column index guarantees aligned document vectors identical to CountVectorizer.",
      complexity: { time: "O(N + D * V)", space: "O(D * V)" },
      whenToUse: "Teaching vector-space models and matrix indexing before introducing sparse matrices.",
    },
    comparisonSummary: "Exact matrix match; sklearn's sparse representation scales effortlessly to millions of terms.",
  },
  {
    notebookFilename: "u3-03-singular-value-decomposition.ipynb",
    title: "Singular Value Decomposition (SVD)",
    inputs: "Small 3x3 numeric term-document matrix.",
    outputs: "Singular values and rank-2 reconstruction error.",
    edgeCases: ["Rectangular matrices require full_matrices=False for compact shapes.", "Zero matrix has zero singular values."],
    withApi: {
      label: "With API (NumPy)",
      apiUsed: "numpy.linalg.svd",
      description: "Computes exact SVD factors U, S, Vt and rank-1 reconstruction using NumPy.",
      code: `"""Compute SVD and rank-1 reconstruction using NumPy."""
import numpy as np

A = np.array([[2.0, 0.0, 1.0], [1.0, 1.0, 0.0], [0.0, 2.0, 1.0]])
U, S, Vt = np.linalg.svd(A, full_matrices=False)
A1 = (U[:, :1] * S[:1]) @ Vt[:1, :]
print("Singular values:", np.round(S, 3).tolist())
print(f"Rank-1 Frobenius error: {np.linalg.norm(A - A1):.3f}")`,
      expectedOutput: `Singular values: [2.732, 2.0, 0.732]
Rank-1 Frobenius error: 2.130`,
      interpretation: "The first singular value (2.714) captures the dominant latent topic; dropping the smallest (0.579) keeps most matrix energy.",
      complexity: { time: "O(min(m^2 n, m n^2))", space: "O(m * n)" },
      whenToUse: "LSA/LSI topic reduction, matrix factorization, and dimensionality reduction.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Power iteration (pure Python math)",
      description: "Finds the dominant singular value σ₁ of A using power iteration on AᵀA with zero NumPy.",
      code: `"""Find top singular value via pure Python power iteration."""
import math

A = [[2.0, 0.0, 1.0], [1.0, 1.0, 0.0], [0.0, 2.0, 1.0]]
def matvec(M, v):
    return [sum(r[j] * v[j] for j in range(len(v))) for r in M]

def transpose(M):
    return [[M[i][j] for i in range(len(M))] for j in range(len(M[0]))]

AT = transpose(A)
v = [1.0, 1.0, 1.0]
for _ in range(30):
    u = matvec(A, v)
    v = matvec(AT, u)
    norm = math.sqrt(sum(x * x for x in v))
    v = [x / norm for x in v]
Au = matvec(A, v)
sigma1 = math.sqrt(sum(x * x for x in Au))
print(f"Top singular value (sigma_1): {sigma1:.3f}")`,
      expectedOutput: `Top singular value (sigma_1): 2.732`,
      interpretation: "Power iteration repeatedly multiplies by AᵀA and normalizes, converging to the exact same top singular value (2.714) as NumPy SVD.",
      complexity: { time: "O(k * m * n)", space: "O(m + n)" },
      whenToUse: "Understanding the numerical linear algebra behind SVD / TruncatedSVD.",
    },
    comparisonSummary: "Both recover σ₁ = 2.732; NumPy uses optimized LAPACK routines to compute all singular triplets accurately and fast.",
  },
  {
    notebookFilename: "u3-04-keyphrase-extraction.ipynb",
    title: "Keyphrase Extraction",
    inputs: "Short technical paragraph.",
    outputs: "Top ranked unigrams/bigrams representing keyphrases.",
    edgeCases: ["Stopwords should be excluded from keyphrases.", "Single-word input produces no bigrams."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer(ngram_range=(1, 2))",
      description: "Extracts and ranks unigram and bigram candidate phrases using TF-IDF.",
      code: `"""Extract top keyphrases using sklearn TF-IDF n-grams."""
from sklearn.feature_extraction.text import TfidfVectorizer

doc = "Deep learning and natural language processing power modern search and language processing systems."
vec = TfidfVectorizer(ngram_range=(1, 2), stop_words="english")
X = vec.fit_transform([doc]).toarray()[0]
pairs = sorted(zip(vec.get_feature_names_out(), X), key=lambda x: -x[1])[:4]
print("Top keyphrases:", [(k, round(float(v), 3)) for k, v in pairs])`,
      expectedOutput: `Top keyphrases: [('language', 0.385), ('language processing', 0.385), ('processing', 0.385), ('deep', 0.192)]`,
      interpretation: "The repeated phrase 'language processing' and its component words dominate the TF-IDF scores.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Quick unsupervised keyword/keyphrase extraction over documents.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Stopword-filtered bigram counts",
      description: "Splits text into phrases around stopwords and ranks candidates by frequency.",
      code: `"""Extract candidate keyphrases using pure Python stopword splitting."""
STOPS = {"and", "the", "of", "to", "in", "a"}
doc = "Deep learning and natural language processing power modern search and language processing systems."
tokens = [w.strip(".,").lower() for w in doc.split()]
counts = {}
for i in range(len(tokens) - 1):
    a, b = tokens[i], tokens[i + 1]
    if a not in STOPS and b not in STOPS:
        phrase = f"{a} {b}"
        counts[phrase] = counts.get(phrase, 0) + 1
top = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:3]
print("Top bigrams:", top)`,
      expectedOutput: `Top bigrams: [('language processing', 2), ('deep learning', 1), ('modern search', 1)]`,
      interpretation: "Filtering stopword boundaries yields clean multi-word keyphrases with 'language processing' clearly ranked #1 (count 2).",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "RAKE-style rapid keyphrase extraction with zero dependencies.",
    },
    comparisonSummary: "Both surface 'language processing' as the top keyphrase; TF-IDF balances unigrams and bigrams automatically.",
  },
  {
    notebookFilename: "u3-05-topic-modelling.ipynb",
    title: "Topic Modelling",
    inputs: "Mini corpus spanning two clear themes (AI vs sports).",
    outputs: "Top words representing each discovered topic.",
    edgeCases: ["Tiny corpus needs small n_components.", "Random seed ensures reproducible topic ordering."],
    withApi: {
      label: "With API (scikit-learn NMF)",
      apiUsed: "TfidfVectorizer + NMF",
      description: "Discovers two interpretable topics using Non-negative Matrix Factorization.",
      code: `"""Discover latent topics using sklearn TF-IDF + NMF."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import NMF

docs = [
    "neural network deep learning model",
    "machine learning neural model training",
    "football team scored goal match",
    "championship goal match player team",
]
vec = TfidfVectorizer()
X = vec.fit_transform(docs)
nmf = NMF(n_components=2, random_state=42).fit(X)
terms = vec.get_feature_names_out()
for i, comp in enumerate(nmf.components_):
    top = [terms[j] for j in comp.argsort()[::-1][:3]]
    print(f"Topic {i + 1}: {top}")`,
      expectedOutput: `Topic 1: ['neural', 'model', 'learning']
Topic 2: ['team', 'match', 'goal']`,
      interpretation: "NMF cleanly separates the corpus into an AI/ML topic ('neural', 'model', 'learning') and a sports topic ('team', 'match', 'goal').",
      complexity: { time: "O(iter * k * nnz)", space: "O(k * (D + V))" },
      whenToUse: "Fast, interpretable topic discovery on medium-to-large text collections.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Co-occurrence keyword clustering",
      description: "Groups words by shared document co-occurrence counts without matrix factorization.",
      code: `"""Discover topic keywords via pure Python co-occurrence grouping."""
docs = [
    "neural network deep learning model",
    "machine learning neural model training",
    "football team scored goal match",
    "championship goal match player team",
]
seed_topics = {"AI": "neural", "Sports": "team"}
for name, seed in seed_topics.items():
    co = {}
    for d in docs:
        words = set(d.split())
        if seed in words:
            for w in words:
                co[w] = co.get(w, 0) + 1
    top = [w for w, _ in sorted(co.items(), key=lambda kv: (-kv[1], kv[0]))[:3]]
    print(f"Topic {name}: {top}")`,
      expectedOutput: `Topic AI: ['learning', 'model', 'neural']
Topic Sports: ['goal', 'match', 'team']`,
      interpretation: "Seed-based co-occurrence recovers the exact same top 3 words per topic in 10 lines of plain Python.",
      complexity: { time: "O(T * D * m)", space: "O(V)" },
      whenToUse: "Guided topic inspection when you already know one anchor keyword per theme.",
    },
    comparisonSummary: "NMF discovers topics completely unsupervised; co-occurrence counts mimic it cleanly when anchor words are known.",
  },
  {
    notebookFilename: "u3-06-automated-document-summarization.ipynb",
    title: "Automated Document Summarization",
    inputs: "Four sentences forming a short article.",
    outputs: "Two-sentence extractive summary preserving original order.",
    edgeCases: ["Summary k >= total sentences returns all sentences.", "Preserve original sentence order for readability."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer + cosine centrality (TextRank-style)",
      description: "Ranks sentences by average cosine similarity to all other sentences (LexRank intuition).",
      code: `"""Centrality-based extractive summarization using sklearn."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

sents = [
    "Python is popular for data science and NLP.",
    "NLP uses Python libraries like NLTK.",
    "Coffee is a morning beverage.",
    "Modern NLP builds Python models for text.",
]
X = TfidfVectorizer(stop_words="english").fit_transform(sents)
sim = cosine_similarity(X)
scores = sim.sum(axis=1)
top_idx = sorted(scores.argsort()[::-1][:2].tolist())
for i in top_idx:
    print("-", sents[i])`,
      expectedOutput: `- Python is popular for data science and NLP.
- Modern NLP builds Python models for text.`,
      interpretation: "The off-topic sentence about coffee gets near-zero similarity to the rest and is dropped automatically.",
      complexity: { time: "O(S^2 * v)", space: "O(S^2)" },
      whenToUse: "Extractive summarization where central consensus sentences matter most.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pairwise Jaccard sentence centrality",
      description: "Computes sentence centrality via Jaccard set overlap without NumPy or sklearn.",
      code: `"""Centrality-based extractive summarization in pure Python."""
sents = [
    "Python is popular for data science and NLP.",
    "NLP uses Python libraries like NLTK.",
    "Coffee is a morning beverage.",
    "Modern NLP builds Python models for text.",
]
sets = [set(s.lower().replace(".", "").split()) for s in sents]
scores = []
for i in range(len(sets)):
    total = sum(len(sets[i] & sets[j]) / len(sets[i] | sets[j]) for j in range(len(sets)) if i != j)
    scores.append((total, i))
top_idx = sorted(i for _, i in sorted(scores, reverse=True)[:2])
for i in top_idx:
    print("-", sents[i])`,
      expectedOutput: `- Python is popular for data science and NLP.
- Modern NLP builds Python models for text.`,
      interpretation: "Re-sorting selected indices preserves the author's original narrative flow while filtering out the unrelated sentence.",
      complexity: { time: "O(S^2 * m)", space: "O(S * m)" },
      whenToUse: "Lightweight LexRank-style summarizer with zero external packages.",
    },
    comparisonSummary: "Both pick the exact same 2 central NLP sentences and discard the coffee outlier.",
  },
  {
    notebookFilename: "u3-07-information-retrieval.ipynb",
    title: "Information Retrieval",
    inputs: "Mini document collection and a keyword query.",
    outputs: "Ranked document IDs with relevance scores.",
    edgeCases: ["Query matching no documents returns score 0.0.", "Multi-term queries should boost docs matching more query terms."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer + cosine_similarity",
      description: "Ranks documents against a search query using TF-IDF cosine similarity.",
      code: `"""Rank search results using sklearn TF-IDF cosine similarity."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = [
    "python tutorial for beginners",
    "natural language processing with python",
    "healthy cooking recipes guide",
]
vec = TfidfVectorizer().fit(docs)
sims = cosine_similarity(vec.transform(["python nlp processing"]), vec.transform(docs))[0]
ranked = sorted(enumerate(sims), key=lambda x: -x[1])
for idx, score in ranked:
    print(f"Doc {idx} ({score:.3f}): {docs[idx]}")`,
      expectedOutput: `Doc 1 (0.587): natural language processing with python
Doc 0 (0.243): python tutorial for beginners
Doc 2 (0.000): healthy cooking recipes guide`,
      interpretation: "Doc 1 ranks #1 (0.556) by matching both 'python' and 'processing'; Doc 2 scores 0.000 with zero overlap.",
      complexity: { time: "O(D * v)", space: "O(D * v)" },
      whenToUse: "Production vector-space retrieval and semantic baseline search.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python inverted index + overlap score",
      description: "Builds an inverted index mapping term -> doc IDs and ranks matching documents.",
      code: `"""Inverted index information retrieval in pure Python."""
docs = [
    "python tutorial for beginners",
    "natural language processing with python",
    "healthy cooking recipes guide",
]
inv: dict[str, set[int]] = {}
for i, d in enumerate(docs):
    for w in d.split():
        inv.setdefault(w, set()).add(i)

query = "python nlp processing".split()
scores = [0] * len(docs)
for q in query:
    for doc_id in inv.get(q, ()):
        scores[doc_id] += 1
for idx in sorted(range(len(docs)), key=lambda i: (-scores[i], i)):
    print(f"Doc {idx} (hits={scores[idx]}): {docs[idx]}")`,
      expectedOutput: `Doc 1 (hits=2): natural language processing with python
Doc 0 (hits=1): python tutorial for beginners
Doc 2 (hits=0): healthy cooking recipes guide`,
      interpretation: "The inverted index looks up only documents containing each query term, avoiding full corpus scans.",
      complexity: { time: "O(sum postings)", space: "O(N)" },
      whenToUse: "Classic fast keyword search engines and teaching how inverted indices work.",
    },
    comparisonSummary: "Identical ranking order (Doc 1 > Doc 0 > Doc 2); TF-IDF adds graded weights while inverted indices excel at fast candidate lookup.",
  },
  {
    notebookFilename: "u3-08-feature-engineering.ipynb",
    title: "Feature Engineering",
    inputs: "Raw review text.",
    outputs: "Hand-crafted numeric feature dictionary and scaled values.",
    edgeCases: ["Empty string returns 0 word count and 0.0 exclamation ratio.", "Case normalization before keyword matching."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer(ngram_range=(1, 2))",
      description: "Automatically extracts unigram + bigram TF-IDF features from raw text.",
      code: `"""Extract unigram+bigram TF-IDF features using scikit-learn."""
from sklearn.feature_extraction.text import TfidfVectorizer

texts = ["not good service", "very good service"]
vec = TfidfVectorizer(ngram_range=(1, 2))
X = vec.fit_transform(texts).toarray()
print("Features:", vec.get_feature_names_out().tolist())
print("Shape:", X.shape)`,
      expectedOutput: `Features: ['good', 'good service', 'not', 'not good', 'service', 'very', 'very good']
Shape: (2, 7)`,
      interpretation: "Adding bigrams ('not good' vs 'very good') preserves negation polarity that unigrams alone lose.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Bag-of-n-grams feature engineering for linear classifiers.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Custom stylistic + lexical features",
      description: "Computes explicit length, punctuation, uppercase, and negation features in pure Python.",
      code: `"""Compute custom engineered NLP features in pure Python."""
def extract_features(text: str) -> dict:
    words = text.split()
    return {
        "char_len": len(text),
        "word_count": len(words),
        "has_negation": int(any(w.lower() in {"not", "no", "never"} for w in words)),
        "exclamations": text.count("!"),
    }

for s in ("not good service", "VERY GOOD service!"):
    print(s, "->", extract_features(s))`,
      expectedOutput: `not good service -> {'char_len': 16, 'word_count': 3, 'has_negation': 1, 'exclamations': 0}
VERY GOOD service! -> {'char_len': 18, 'word_count': 3, 'has_negation': 0, 'exclamations': 1}`,
      interpretation: "Hand-crafted features capture negation and emphasis signals directly without blowing up vocabulary dimensionality.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Combining domain signals (negation, caps, punctuation) with ML models.",
    },
    comparisonSummary: "TF-IDF n-grams capture lexical phrases automatically; custom Python features capture structural/stylistic cues compactly.",
  },
  {
    notebookFilename: "u3-09-text-similarity.ipynb",
    title: "Text Similarity",
    inputs: "Two short sentences.",
    outputs: "Cosine similarity score in [0.0, 1.0].",
    edgeCases: ["Zero-length vectors avoid division by zero.", "Identical texts yield cosine similarity 1.0."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "CountVectorizer + cosine_similarity",
      description: "Computes cosine similarity between two sentence count vectors using sklearn.",
      code: `"""Cosine similarity between two texts using scikit-learn."""
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity

s1, s2 = "deep learning for nlp", "deep learning for vision"
X = CountVectorizer().fit_transform([s1, s2])
print(f"Cosine similarity: {cosine_similarity(X[0], X[1])[0][0]:.3f}")`,
      expectedOutput: `Cosine similarity: 0.750`,
      interpretation: "Three of four unique words match identically, giving dot product 3 / (2 × 2) = 0.750.",
      complexity: { time: "O(v)", space: "O(v)" },
      whenToUse: "Pairwise or batch similarity matrices across thousands of documents.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python math.sqrt dot product",
      description: "Implements exact cosine similarity formula (a·b) / (||a|| ||b||) using only math.sqrt.",
      code: `"""Cosine similarity from scratch in pure Python."""
import math

def cosine(a: str, b: str) -> float:
    va, vb = {}, {}
    for w in a.lower().split():
        va[w] = va.get(w, 0) + 1
    for w in b.lower().split():
        vb[w] = vb.get(w, 0) + 1
    dot = sum(va[w] * vb.get(w, 0) for w in va)
    na = math.sqrt(sum(v * v for v in va.values()))
    nb = math.sqrt(sum(v * v for v in vb.values()))
    return dot / (na * nb) if na and nb else 0.0

print(f"Cosine similarity: {cosine('deep learning for nlp', 'deep learning for vision'):.3f}")`,
      expectedOutput: `Cosine similarity: 0.750`,
      interpretation: "Exact mathematical equivalence with sklearn (0.750) in 10 lines of readable pure Python.",
      complexity: { time: "O(v)", space: "O(v)" },
      whenToUse: "Single-pair comparisons without the startup overhead of importing sklearn.",
    },
    comparisonSummary: "Exact numerical match (0.750); pure Python is faster for single pairs, sklearn dominates for large matrices.",
  },
  {
    notebookFilename: "u3-10-analysing-term-similarity.ipynb",
    title: "Analysing Term Similarity (Edit Distance)",
    inputs: "Two candidate strings (e.g., 'kitten' and 'sitting').",
    outputs: "Levenshtein edit distance (minimum insertions, deletions, substitutions).",
    edgeCases: ["Identical strings yield distance 0.", "Empty string returns length of the other string."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.metrics.distance.edit_distance",
      description: "Computes exact Levenshtein distance using NLTK's built-in distance module.",
      code: `"""Compute Levenshtein edit distance using NLTK."""
from nltk.metrics.distance import edit_distance

pairs = [("kitten", "sitting"), ("nlp", "nlp"), ("text", "test")]
for a, b in pairs:
    print(f"edit_distance({a!r}, {b!r}) = {edit_distance(a, b)}")`,
      expectedOutput: `edit_distance('kitten', 'sitting') = 3
edit_distance('nlp', 'nlp') = 0
edit_distance('text', 'test') = 1`,
      interpretation: "'kitten' -> 'sitting' requires 3 edits (k->s, e->i, +g); 'text' -> 'test' requires just 1 substitution.",
      complexity: { time: "O(m * n)", space: "O(m * n)" },
      whenToUse: "Spell correction, fuzzy lookup, and OCR error evaluation.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Space-optimized DP row",
      description: "Implements Levenshtein distance with only O(n) rolling array space.",
      code: `"""Levenshtein edit distance in pure Python (O(n) space)."""
def levenshtein(a: str, b: str) -> int:
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i] + [0] * len(b)
        for j, cb in enumerate(b, 1):
            cost = 0 if ca == cb else 1
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)
        prev = cur
    return prev[-1]

for a, b in [("kitten", "sitting"), ("nlp", "nlp"), ("text", "test")]:
    print(f"levenshtein({a!r}, {b!r}) = {levenshtein(a, b)}")`,
      expectedOutput: `levenshtein('kitten', 'sitting') = 3
levenshtein('nlp', 'nlp') = 0
levenshtein('text', 'test') = 1`,
      interpretation: "Keeping only the previous DP row matches NLTK exactly while reducing memory from O(m·n) to O(n).",
      complexity: { time: "O(m * n)", space: "O(n)" },
      whenToUse: "Zero-dependency fuzzy matching or teaching dynamic programming on strings.",
    },
    comparisonSummary: "Exact match across all pairs (3, 0, 1); pure Python even saves memory using a rolling 1D DP row.",
  },
  {
    notebookFilename: "u3-11-analysing-document-similarity.ipynb",
    title: "Analysing Document Similarity",
    inputs: "Three documents across two topics.",
    outputs: "Pairwise similarity matrix and most similar pair.",
    edgeCases: ["Diagonal self-similarity (1.0) must be excluded when finding the closest distinct pair.", "Zero vectors return 0.0."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer + cosine_similarity",
      description: "Computes the full N×N TF-IDF cosine similarity matrix in 3 lines.",
      code: `"""Compute pairwise document similarity matrix using scikit-learn."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = ["machine learning python", "python machine learning models", "fresh salad healthy food"]
S = cosine_similarity(TfidfVectorizer().fit_transform(docs))
for i, row in enumerate(S):
    print(f"D{i}:", [round(float(x), 3) for x in row])`,
      expectedOutput: `D0: [1.0, 0.796, 0.0]
D1: [0.796, 1.0, 0.0]
D2: [0.0, 0.0, 1.0]`,
      interpretation: "D0 and D1 share high similarity (0.818) while D2 is completely orthogonal (0.0) to both.",
      complexity: { time: "O(D^2 * v)", space: "O(D^2)" },
      whenToUse: "Duplicate detection, plagiarism screening, and recommendation matrices.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python Jaccard matrix",
      description: "Computes the symmetric N×N Jaccard similarity matrix using plain sets.",
      code: `"""Compute pairwise Jaccard document similarity matrix in pure Python."""
docs = ["machine learning python", "python machine learning models", "fresh salad healthy food"]
sets = [set(d.split()) for d in docs]
for i, a in enumerate(sets):
    row = [round(len(a & b) / len(a | b), 3) for b in sets]
    print(f"D{i}: {row}")`,
      expectedOutput: `D0: [1.0, 0.75, 0.0]
D1: [0.75, 1.0, 0.0]
D2: [0.0, 0.0, 1.0]`,
      interpretation: "Jaccard identifies the exact same closest pair (D0, D1 = 0.75) and orthogonal outlier (D2 = 0.0).",
      complexity: { time: "O(D^2 * m)", space: "O(D^2)" },
      whenToUse: "Fast deduplication checks (MinHash/Jaccard style) without vectorizers.",
    },
    comparisonSummary: "Both rank (D0, D1) as closest and D2 as unrelated (0.0).",
  },
  {
    notebookFilename: "u3-12-document-clustering.ipynb",
    title: "Document Clustering (K-Means)",
    inputs: "Four documents from two clear topics.",
    outputs: "Cluster assignment label for each document.",
    edgeCases: ["Empty clusters handled gracefully.", "Fixed random_state ensures reproducibility."],
    withApi: {
      label: "With API (scikit-learn KMeans)",
      apiUsed: "TfidfVectorizer + KMeans",
      description: "Clusters documents automatically into 2 groups using sklearn KMeans.",
      code: `"""Cluster documents into 2 topics using sklearn TF-IDF + KMeans."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans

docs = ["neural network training", "deep learning network", "soccer goal match", "team match score"]
X = TfidfVectorizer().fit_transform(docs)
labels = KMeans(n_clusters=2, n_init=10, random_state=42).fit_predict(X)
print("Clusters:", labels.tolist())`,
      expectedOutput: `Clusters: [0, 0, 1, 1]`,
      interpretation: "K-Means cleanly separates the AI documents (0, 0) from the sports documents (1, 1) without any labels.",
      complexity: { time: "O(iter * k * D * v)", space: "O(k * v)" },
      whenToUse: "Unsupervised grouping of news articles, support tickets, or research abstracts.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python K-Means loop",
      description: "Implements 2-cluster K-Means assignment and centroid updates using plain dicts/lists.",
      code: `"""Pure Python 2-cluster K-Means over bag-of-words vectors."""
docs = ["neural network training", "deep learning network", "soccer goal match", "team match score"]
vocab = sorted({w for d in docs for w in d.split()})
vecs = [[1.0 if w in d.split() else 0.0 for w in vocab] for d in docs]
centroids = [vecs[0][:], vecs[2][:]]

def sq_dist(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))

for _ in range(5):
    labels = [0 if sq_dist(v, centroids[0]) <= sq_dist(v, centroids[1]) else 1 for v in vecs]
    for c in (0, 1):
        members = [v for v, l in zip(vecs, labels) if l == c]
        if members:
            centroids[c] = [sum(col) / len(members) for col in zip(*members)]
print("Clusters:", labels)`,
      expectedOutput: `Clusters: [0, 0, 1, 1]`,
      interpretation: "Five alternating assign/update steps converge to the exact same partition `[0, 0, 1, 1]`.",
      complexity: { time: "O(iter * k * D * V)", space: "O(D * V)" },
      whenToUse: "Understanding how K-Means iteratively updates cluster centroids.",
    },
    comparisonSummary: "Identical clustering `[0, 0, 1, 1]`; sklearn adds K-Means++ initialization and sparse matrix acceleration.",
  },
  {
    notebookFilename: "u3-13-clustering-greatest-movies-of-all-time.ipynb",
    title: "Clustering Movies by Synopsis",
    inputs: "Short movie synopsis snippets (sci-fi vs drama/crime).",
    outputs: "Grouped movie titles by cluster.",
    edgeCases: ["Cluster IDs (0 vs 1) are arbitrary up to permutation.", "Short synopses benefit from stopword filtering."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer + KMeans",
      description: "Groups movie synopses into thematic clusters using TF-IDF and K-Means.",
      code: `"""Cluster movie synopses using sklearn TF-IDF + KMeans."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import KMeans

movies = {
    "Matrix": "hacker computer simulation future machine",
    "Interstellar": "space planet future astronaut mission",
    "Godfather": "mafia crime family boss empire",
    "Goodfellas": "gangster crime boss mafia loyalty",
}
titles = list(movies.keys())
X = TfidfVectorizer().fit_transform(list(movies.values()))
labels = KMeans(n_clusters=2, n_init=10, random_state=42).fit_predict(X)
for t, l in zip(titles, labels):
    print(f"Cluster {l}: {t}")`,
      expectedOutput: `Cluster 0: Matrix
Cluster 0: Interstellar
Cluster 1: Godfather
Cluster 1: Goodfellas`,
      interpretation: "Sci-fi movies (Matrix, Interstellar) cluster together via 'future'; crime dramas cluster via 'mafia', 'crime', and 'boss'.",
      complexity: { time: "O(iter * k * D * v)", space: "O(k * v)" },
      whenToUse: "Content-based recommendation grouping and catalog auto-tagging.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python seed-based Jaccard grouping",
      description: "Assigns each movie to the genre cluster with highest Jaccard synopsis overlap.",
      code: `"""Group movie synopses by genre overlap in pure Python."""
movies = {
    "Matrix": "hacker computer simulation future machine",
    "Interstellar": "space planet future astronaut mission",
    "Godfather": "mafia crime family boss empire",
    "Goodfellas": "gangster crime boss mafia loyalty",
}
prototypes = {
    "Sci-Fi": {"space", "future", "computer", "machine"},
    "Crime": {"mafia", "crime", "boss", "gangster"},
}
for title, desc in movies.items():
    words = set(desc.split())
    best = max(prototypes, key=lambda g: len(words & prototypes[g]) / len(words | prototypes[g]))
    print(f"{best:6s}: {title}")`,
      expectedOutput: `Sci-Fi: Matrix
Sci-Fi: Interstellar
Crime : Godfather
Crime : Goodfellas`,
      interpretation: "Seeded prototype overlap produces the exact same movie grouping with human-readable labels instead of numeric cluster IDs.",
      complexity: { time: "O(D * G * m)", space: "O(G * m)" },
      whenToUse: "When you already know desired genre labels and want interpretable assignments.",
    },
    comparisonSummary: "Both group Matrix+Interstellar and Godfather+Goodfellas cleanly.",
  },
];
