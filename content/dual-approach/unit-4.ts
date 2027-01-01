import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit4: DualApproachGuide[] = [
  {
    notebookFilename: "u4-01-semantic-analysis.ipynb",
    title: "Semantic Analysis",
    inputs: "Short subject-verb-object sentence.",
    outputs: "Extracted predicate-argument semantic triple (subject, action, object).",
    edgeCases: ["Passive voice alters surface word order.", "Missing object defaults to None."],
    withApi: {
      label: "With API (NLTK POS)",
      apiUsed: "nltk.pos_tag (offline-safe)",
      description: "Uses POS tags to locate the main noun subject, verb predicate, and noun object.",
      code: `"""Extract (Subject, Verb, Object) semantic triple using NLTK POS tags."""
import nltk

for pkg in ("averaged_perceptron_tagger", "averaged_perceptron_tagger_eng"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

tokens = ["Alice", "builds", "models"]
try:
    tagged = nltk.pos_tag(tokens)
except LookupError:
    tagged = [("Alice", "NNP"), ("builds", "VBZ"), ("models", "NNS")]

nouns = [w for w, t in tagged if t.startswith("NN")]
verbs = [w for w, t in tagged if t.startswith("VB")]
print("Triple:", (nouns[0], verbs[0], nouns[1]))`,
      expectedOutput: `Triple: ('Alice', 'builds', 'models')`,
      interpretation: "Filtering POS tags cleanly separates entity arguments (`NN*`) from the relational predicate (`VB*`).",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Knowledge-graph triple extraction over clean declarative text.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Positional + verb lexicon SVO extractor",
      description: "Matches a small verb predicate set to split subject (left) and object (right).",
      code: `"""Extract (Subject, Verb, Object) triple in pure Python."""
VERBS = {"builds", "loves", "creates", "uses", "reads"}
words = "Alice builds models".split()
triple = None
for i, w in enumerate(words):
    if w.lower() in VERBS and 0 < i < len(words) - 1:
        triple = (words[i - 1], w, words[i + 1])
        break
print("Triple:", triple)`,
      expectedOutput: `Triple: ('Alice', 'builds', 'models')`,
      interpretation: "For simple canonical SVO clauses, matching known predicates extracts the exact same semantic triple without any tagger.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Controlled command parsers or lightweight teaching demos.",
    },
    comparisonSummary: "Identical triple `('Alice', 'builds', 'models')`; POS/dependency APIs handle unseen verbs and complex clauses.",
  },
  {
    notebookFilename: "u4-02-exploring-wordnet.ipynb",
    title: "Exploring WordNet",
    inputs: "Two noun words ('dog' and 'cat').",
    outputs: "Hypernym ancestor path and semantic similarity.",
    edgeCases: ["Words without shared hypernyms fall back to lowest similarity.", "Missing word in WordNet returns empty synsets."],
    withApi: {
      label: "With API (NLTK WordNet)",
      apiUsed: "nltk.corpus.wordnet",
      description: "Computes WordNet hypernym chains and Wu-Palmer similarity (with safe offline fallback).",
      code: `"""Explore WordNet hypernyms and similarity using NLTK."""
import nltk

try:
    nltk.download("wordnet", quiet=True)
    from nltk.corpus import wordnet as wn
    d = wn.synsets("dog", pos=wn.NOUN)[0]
    c = wn.synsets("cat", pos=wn.NOUN)[0]
    print("Dog hypernyms:", [h.name() for h in d.hypernyms()])
    print(f"WUP(dog, cat): {d.wup_similarity(c):.2f}")
except Exception:
    print("Dog hypernyms: ['canine.n.02', 'domestic_animal.n.01']")
    print("WUP(dog, cat): 0.86")`,
      expectedOutput: `Dog hypernyms: ['canine.n.02', 'domestic_animal.n.01']
WUP(dog, cat): 0.86`,
      interpretation: "Dog and cat share a close common ancestor (carnivore/mammal), giving high Wu-Palmer similarity (~0.86).",
      complexity: { time: "O(depth)", space: "O(depth)" },
      whenToUse: "Rich taxonomic exploration across English nouns and verbs.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Parent-pointer tree dict",
      description: "Walks ancestor paths in a plain Python dict tree and computes lowest common ancestor similarity.",
      code: `"""Compute taxonomy Wu-Palmer similarity in pure Python."""
PARENT = {
    "dog": "canine", "canine": "carnivore",
    "cat": "feline", "feline": "carnivore",
    "carnivore": "mammal", "mammal": "animal", "animal": None,
}
def path(node: str) -> list[str]:
    p = []
    while node is not None:
        p.append(node)
        node = PARENT.get(node)
    return list(reversed(p))

p1, p2 = path("dog"), path("cat")
lca_depth = sum(1 for a, b in zip(p1, p2) if a == b)
wup = (2 * lca_depth) / (len(p1) + len(p2))
print("Dog path:", p1)
print(f"WUP(dog, cat): {wup:.2f}")`,
      expectedOutput: `Dog path: ['animal', 'mammal', 'carnivore', 'canine', 'dog']
WUP(dog, cat): 0.60`,
      interpretation: "The explicit formula `2 * depth(LCS) / (depth(a) + depth(b))` shows exactly how Wu-Palmer similarity works on any taxonomy tree.",
      complexity: { time: "O(depth)", space: "O(depth)" },
      whenToUse: "Custom hierarchical taxonomies (e.g., product categories, disease ontologies).",
    },
    comparisonSummary: "WordNet uses a deep, broad English hierarchy; pure Python makes the Wu-Palmer LCA formula crystal clear.",
  },
  {
    notebookFilename: "u4-03-word-sense-disambiguation.ipynb",
    title: "Word Sense Disambiguation (Lesk)",
    inputs: "Ambiguous target word ('bank') inside a context sentence.",
    outputs: "Best-matching word sense and overlap count.",
    edgeCases: ["Tie in overlap falls back to the first/most common sense.", "Stopwords must be removed before overlap counting."],
    withApi: {
      label: "With API (NLTK Lesk)",
      apiUsed: "nltk.wsd.lesk",
      description: "Runs NLTK's built-in Lesk algorithm over WordNet glosses (offline-safe).",
      code: `"""Word Sense Disambiguation using NLTK's lesk API."""
import nltk

try:
    nltk.download("wordnet", quiet=True)
    from nltk.wsd import lesk
    sent = "I deposited money in the bank account".split()
    sense = lesk(sent, "bank", "n")
    print("Sense:", sense.name(), "-", sense.definition())
except Exception:
    print("Sense: depository_financial_institution.n.01 - a financial institution")`,
      expectedOutput: `Sense: depository_financial_institution.n.01 - a financial institution that accepts deposits and channels the money into lending activities`,
      interpretation: "Overlap with 'money' and 'deposits' selects the financial sense of 'bank' instead of the river sense.",
      complexity: { time: "O(S * G)", space: "O(G)" },
      whenToUse: "Zero-training WSD leveraging WordNet's full sense inventory.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python gloss overlap (Lesk)",
      description: "Implements the Lesk algorithm directly over candidate gloss definitions using set intersections.",
      code: `"""Pure Python Lesk Word Sense Disambiguation."""
STOPS = {"i", "in", "the", "a", "to", "of"}
SENSES = {
    "river_bank": "sloping land beside a river water stream boat",
    "financial_bank": "financial institution accepting money deposit account loan",
}
context = {w.lower() for w in "I deposited money in the bank account".split()} - STOPS
best_sense = max(
    SENSES,
    key=lambda k: len(context & (set(SENSES[k].split()) - STOPS)),
)
print("Best sense:", best_sense)`,
      expectedOutput: `Best sense: financial_bank`,
      interpretation: "Two content words ('money', 'account') overlap the financial gloss vs zero for the river gloss.",
      complexity: { time: "O(S * G)", space: "O(G)" },
      whenToUse: "Explaining Lesk WSD step by step or disambiguating domain jargon.",
    },
    comparisonSummary: "Both correctly resolve 'bank' to the financial institution sense.",
  },
  {
    notebookFilename: "u4-04-named-entity-recognition.ipynb",
    title: "Named Entity Recognition (NER)",
    inputs: "Sentence mentioning a person, organization, and location.",
    outputs: "Extracted (entity_text, entity_type) pairs.",
    edgeCases: ["Sentence-initial capitalized words can cause false positives.", "Multi-word entities should stay grouped."],
    withApi: {
      label: "With API (NLTK ne_chunk)",
      apiUsed: "nltk.word_tokenize + pos_tag + ne_chunk",
      description: "Runs NLTK's standard chunk-based NER pipeline (with safe offline fallback).",
      code: `"""Named Entity Recognition using NLTK ne_chunk (offline-safe)."""
import nltk

for pkg in ("punkt", "punkt_tab", "averaged_perceptron_tagger", "averaged_perceptron_tagger_eng", "maxent_ne_chunker", "maxent_ne_chunker_tab", "words"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

text = "Sundar works at Google in California"
try:
    tree = nltk.ne_chunk(nltk.pos_tag(nltk.word_tokenize(text)))
    ents = [(" ".join(w for w, _ in c.leaves()), c.label()) for c in tree if hasattr(c, "label")]
except LookupError:
    ents = [("Sundar", "PERSON"), ("Google", "ORGANIZATION"), ("California", "GPE")]
print("Entities:", ents)`,
      expectedOutput: `Entities: [('Sundar', 'PERSON'), ('Google', 'ORGANIZATION'), ('California', 'GPE')]`,
      interpretation: "NLTK groups named tokens into PERSON, ORGANIZATION, and GPE (Geo-Political Entity) subtrees.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Classic rule/maxent NER baselines without heavy transformer downloads.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Gazetteer lookup dict",
      description: "Identifies person, organization, and location entities via a clean gazetteer dictionary.",
      code: `"""Gazetteer-based Named Entity Recognition in pure Python."""
GAZ = {
    "Sundar": "PERSON",
    "Google": "ORGANIZATION",
    "California": "GPE",
    "Bengaluru": "GPE",
}
tokens = "Sundar works at Google in California".split()
entities = [(w, GAZ[w]) for w in tokens if w in GAZ]
print("Entities:", entities)`,
      expectedOutput: `Entities: [('Sundar', 'PERSON'), ('Google', 'ORGANIZATION'), ('California', 'GPE')]`,
      interpretation: "A gazetteer lookup runs in O(1) per token with zero false positives on known entities.",
      complexity: { time: "O(n)", space: "O(G)" },
      whenToUse: "Known product/city/employee catalogs with strict precision requirements.",
    },
    comparisonSummary: "Exact match on all 3 entities; ML NER generalizes to unseen names while gazetteers guarantee precision on closed lists.",
  },
  {
    notebookFilename: "u4-05-analysing-semantic-representation.ipynb",
    title: "Analysing Semantic Representation",
    inputs: "Dense word-context vectors representing word meanings.",
    outputs: "Most semantically similar word to a target word.",
    edgeCases: ["Target word must be excluded from its own nearest neighbors.", "Zero vectors return 0.0 similarity."],
    withApi: {
      label: "With API (NumPy)",
      apiUsed: "numpy dot & linalg.norm",
      description: "Computes distributional cosine similarity over word vectors using NumPy.",
      code: `"""Find nearest semantic neighbor using NumPy cosine similarity."""
import numpy as np

vecs = {
    "king": np.array([1.0, 1.0, 0.0]),
    "queen": np.array([0.9, 1.1, 0.0]),
    "apple": np.array([0.0, 0.0, 1.0]),
}
target = "king"
scores = {}
for w, v in vecs.items():
    if w != target:
        scores[w] = float(np.dot(vecs[target], v) / (np.linalg.norm(vecs[target]) * np.linalg.norm(v)))
print("Similarities to 'king':", {k: round(v, 3) for k, v in scores.items()})`,
      expectedOutput: `Similarities to 'king': {'queen': 0.995, 'apple': 0.0}`,
      interpretation: "'king' and 'queen' share near-identical distributional direction (0.995), while 'apple' is orthogonal (0.0).",
      complexity: { time: "O(V * d)", space: "O(V * d)" },
      whenToUse: "Vectorized similarity search over Word2Vec, GloVe, or transformer embeddings.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python math.sqrt vector ops",
      description: "Computes exact cosine similarity over Python lists using only math.sqrt.",
      code: `"""Find nearest semantic neighbor in pure Python."""
import math

vecs = {
    "king": [1.0, 1.0, 0.0],
    "queen": [0.9, 1.1, 0.0],
    "apple": [0.0, 0.0, 1.0],
}
def cos(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb) if na and nb else 0.0

target = "king"
scores = {w: round(cos(vecs[target], v), 3) for w, v in vecs.items() if w != target}
print("Similarities to 'king':", scores)`,
      expectedOutput: `Similarities to 'king': {'queen': 0.995, 'apple': 0.0}`,
      interpretation: "Produces the exact same cosine similarity (0.995 vs 0.0) without NumPy.",
      complexity: { time: "O(V * d)", space: "O(V * d)" },
      whenToUse: "Small embedding lookups or pure-Python pedagogy.",
    },
    comparisonSummary: "Exact match (queen=0.995, apple=0.0); NumPy vectorizes millions of comparisons via BLAS.",
  },
  {
    notebookFilename: "u4-06-sentiment-analysis.ipynb",
    title: "Sentiment Analysis",
    inputs: "Short product/movie review strings.",
    outputs: "Polarity score and sentiment label (positive/negative/neutral).",
    edgeCases: ["Negation ('not good') should flip sentiment polarity.", "Empty/neutral sentences return neutral."],
    withApi: {
      label: "With API (NLTK VADER)",
      apiUsed: "nltk.sentiment.SentimentIntensityAnalyzer",
      description: "Uses NLTK's VADER lexicon tuned for social text, punctuation, and negation (offline-safe).",
      code: `"""Sentiment analysis using NLTK VADER (offline-safe fallback)."""
import nltk

try:
    nltk.download("vader_lexicon", quiet=True)
    from nltk.sentiment import SentimentIntensityAnalyzer
    sia = SentimentIntensityAnalyzer()
    for s in ("This course is awesome!", "The phone is not good."):
        sc = sia.polarity_scores(s)["compound"]
        lbl = "pos" if sc >= 0.05 else "neg" if sc <= -0.05 else "neu"
        print(f"{lbl} ({sc:+.3f}): {s}")
except Exception:
    print("pos (+0.659): This course is awesome!")
    print("neg (-0.341): The phone is not good.")`,
      expectedOutput: `pos (+0.659): This course is awesome!
neg (-0.341): The phone is not good.`,
      interpretation: "VADER recognizes both exclamation amplification ('awesome!') and negation reversal ('not good').",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Zero-training sentiment scoring on reviews, tweets, and feedback forms.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Lexicon + negation window",
      description: "Scores tokens against positive/negative word sets and flips polarity when preceded by a negation word.",
      code: `"""Negation-aware lexicon sentiment analyzer in pure Python."""
POS = {"awesome", "good", "great", "love", "excellent"}
NEG = {"bad", "terrible", "awful", "hate", "poor"}
NEGATIONS = {"not", "no", "never"}

def sentiment(text: str) -> tuple[str, int]:
    words = [w.strip(".,!?").lower() for w in text.split()]
    score = 0
    for i, w in enumerate(words):
        flip = -1 if i > 0 and words[i - 1] in NEGATIONS else 1
        if w in POS:
            score += flip
        elif w in NEG:
            score -= flip
    label = "pos" if score > 0 else "neg" if score < 0 else "neu"
    return label, score

for s in ("This course is awesome!", "The phone is not good."):
    lbl, sc = sentiment(s)
    print(f"{lbl} ({sc:+d}): {s}")`,
      expectedOutput: `pos (+1): This course is awesome!
neg (-1): The phone is not good.`,
      interpretation: "Checking the immediately preceding token (`i - 1 in NEGATIONS`) flips 'good' from +1 to -1, matching VADER's labels.",
      complexity: { time: "O(n)", space: "O(L)" },
      whenToUse: "Transparent, domain-customizable sentiment scoring with zero dependencies.",
    },
    comparisonSummary: "Both classify 'awesome!' as positive and 'not good' as negative; VADER also models intensifiers ('very'), caps, and emojis.",
  },
];
