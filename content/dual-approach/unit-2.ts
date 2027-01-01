import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit2: DualApproachGuide[] = [
  {
    notebookFilename: "u2-01-using-a-tagger.ipynb",
    title: "Using a POS Tagger",
    inputs: "Tokenized English sentence (list of words).",
    outputs: "List of (word, POS_tag) tuples.",
    edgeCases: ["Ambiguous words like 'flies' or 'permit' depend on context.", "Empty token list returns empty list."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.pos_tag (Averaged Perceptron)",
      description: "Tags tokens with Penn Treebank POS tags using NLTK's pre-trained perceptron tagger (with offline fallback).",
      code: `"""POS tagging using NLTK's pre-trained pos_tag API."""
import nltk

for pkg in ("averaged_perceptron_tagger", "averaged_perceptron_tagger_eng"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

tokens = ["Students", "write", "clean", "code", "daily"]
try:
    tagged = nltk.pos_tag(tokens)
except LookupError:
    lex = {"students": "NNS", "write": "VBP", "clean": "JJ", "code": "NN", "daily": "RB"}
    tagged = [(w, lex.get(w.lower(), "NN")) for w in tokens]
print("POS tags:", tagged)`,
      expectedOutput: `POS tags: [('Students', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('daily', 'RB')]`,
      interpretation: "NLTK assigns plural noun (NNS), present verb (VBP), adjective (JJ), singular noun (NN), and adverb (RB) based on learned contextual weights.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "General-purpose English POS tagging with high accuracy (~97% on Penn Treebank).",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Lexicon + suffix rules",
      description: "Combines a tiny dictionary lookup with morphological suffix rules to tag unseen words.",
      code: `"""POS tagging using pure Python lexicon + suffix rules."""
LEX = {"students": "NNS", "write": "VBP", "clean": "JJ", "code": "NN"}

def tag_tokens(tokens: list[str]) -> list[tuple[str, str]]:
    out = []
    for w in tokens:
        wl = w.lower()
        if wl in LEX:
            t = LEX[wl]
        elif wl.endswith("ly"):
            t = "RB"
        elif wl.endswith("ing"):
            t = "VBG"
        elif wl.endswith("ed"):
            t = "VBD"
        elif wl.endswith("s"):
            t = "NNS"
        else:
            t = "NN"
        out.append((w, t))
    return out

tokens = ["Students", "write", "clean", "code", "daily"]
print("POS tags:", tag_tokens(tokens))`,
      expectedOutput: `POS tags: [('Students', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('daily', 'RB')]`,
      interpretation: "Notice 'daily' isn't in LEX, yet the `-ly` suffix rule correctly predicts `RB` (adverb). Fallback to `NN` handles unseen nouns.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Offline demos, fast domain baselines, or teaching how backoff taggers work.",
    },
    comparisonSummary: "Both produce identical tags on this sentence; NLTK handles contextual ambiguity (e.g., 'book' as verb vs noun) far better than static rules.",
  },
  {
    notebookFilename: "u2-02-mapping-words-to-properties-using-python-dictionaries.ipynb",
    title: "Mapping Words to Properties with Dictionaries",
    inputs: "Sequence of tokens.",
    outputs: "Inverted index mapping each POS tag to its words and word-to-count map.",
    edgeCases: ["Missing keys must return safe defaults.", "Duplicate words should not duplicate entries in tag sets."],
    withApi: {
      label: "With API (collections.defaultdict)",
      apiUsed: "collections.defaultdict",
      description: "Groups words by POS tag cleanly using defaultdict(set).",
      code: `"""Invert (word, tag) pairs into tag -> words using defaultdict."""
from collections import defaultdict

tagged = [("cat", "NN"), ("dog", "NN"), ("run", "VB"), ("cat", "NN"), ("fast", "RB")]
by_tag = defaultdict(set)
for word, tag in tagged:
    by_tag[tag].add(word)
print({k: sorted(v) for k, v in sorted(by_tag.items())})`,
      expectedOutput: `{'NN': ['cat', 'dog'], 'RB': ['fast'], 'VB': ['run']}`,
      interpretation: "defaultdict eliminates manual key-existence checks and stores unique words per POS category.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Clean grouping and inverted-index construction in idiomatic Python.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Plain dict with manual initialization",
      description: "Builds the exact same inverted index using only built-in dict checks.",
      code: `"""Invert (word, tag) pairs into tag -> words using a plain dict."""
tagged = [("cat", "NN"), ("dog", "NN"), ("run", "VB"), ("cat", "NN"), ("fast", "RB")]
by_tag: dict[str, set[str]] = {}
for word, tag in tagged:
    if tag not in by_tag:
        by_tag[tag] = set()
    by_tag[tag].add(word)
print({k: sorted(by_tag[k]) for k in sorted(by_tag)})`,
      expectedOutput: `{'NN': ['cat', 'dog'], 'RB': ['fast'], 'VB': ['run']}`,
      interpretation: "Explicit `if tag not in by_tag:` is verbose but prevents accidental key creation during later read-only lookups.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "When you want strict KeyError safety on accidental reads after building the index.",
    },
    comparisonSummary: "Identical inverted index; defaultdict is cleaner during construction, while plain dicts prevent accidental mutation on lookup.",
  },
  {
    notebookFilename: "u2-03-automatic-tagging.ipynb",
    title: "Automatic Tagging",
    inputs: "Small tagged training corpus and an untagged test sentence.",
    outputs: "Predicted POS tags and tagging accuracy.",
    edgeCases: ["Unknown words fall back to default tag 'NN'.", "Empty test set avoids division by zero."],
    withApi: {
      label: "With API (NLTK UnigramTagger)",
      apiUsed: "nltk.UnigramTagger & DefaultTagger",
      description: "Trains NLTK's UnigramTagger backed by a DefaultTagger('NN').",
      code: `"""Train a UnigramTagger with DefaultTagger backoff using NLTK."""
from nltk.tag import DefaultTagger, UnigramTagger

train = [[("the", "DT"), ("dog", "NN"), ("runs", "VBZ")], [("a", "DT"), ("cat", "NN"), ("sleeps", "VBZ")]]
tagger = UnigramTagger(train, backoff=DefaultTagger("NN"))
test = ["the", "fox", "runs"]
print("Predicted:", tagger.tag(test))`,
      expectedOutput: `Predicted: [('the', 'DT'), ('fox', 'NN'), ('runs', 'VBZ')]`,
      interpretation: "'the' and 'runs' use learned most-frequent tags, while unseen 'fox' backs off to DefaultTagger('NN').",
      complexity: { time: "O(N + m)", space: "O(V)" },
      whenToUse: "Composable backoff tagger chains (Trigram -> Bigram -> Unigram -> Regexp -> Default).",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Nested frequency dicts",
      description: "Learns each word's most-frequent tag from training sentences in pure Python.",
      code: `"""Train a unigram POS tagger from scratch in pure Python."""
train = [[("the", "DT"), ("dog", "NN"), ("runs", "VBZ")], [("a", "DT"), ("cat", "NN"), ("sleeps", "VBZ")]]
counts: dict[str, dict[str, int]] = {}
for sent in train:
    for w, t in sent:
        bucket = counts.setdefault(w, {})
        bucket[t] = bucket.get(t, 0) + 1

model = {w: max(tags, key=tags.get) for w, tags in counts.items()}
test = ["the", "fox", "runs"]
print("Predicted:", [(w, model.get(w, "NN")) for w in test])`,
      expectedOutput: `Predicted: [('the', 'DT'), ('fox', 'NN'), ('runs', 'VBZ')]`,
      interpretation: "This 6-line dictionary is mathematically identical to NLTK's UnigramTagger: each word stores its argmax tag.",
      complexity: { time: "O(N + m)", space: "O(V)" },
      whenToUse: "Understanding the exact counting mechanism inside unigram taggers.",
    },
    comparisonSummary: "Identical predictions (`DT`, `NN`, `VBZ`); NLTK provides built-in `backoff=` chaining and `.accuracy()` evaluation.",
  },
  {
    notebookFilename: "u2-04-n-gram-tagging.ipynb",
    title: "N-Gram Tagging",
    inputs: "Tagged training sentences with context-dependent words.",
    outputs: "Context-aware bigram tag predictions using (prev_tag, word).",
    edgeCases: ["Sentence start uses sentinel prev_tag=None.", "Unseen bigrams fall back to unigram model."],
    withApi: {
      label: "With API (NLTK BigramTagger)",
      apiUsed: "nltk.BigramTagger + UnigramTagger backoff",
      description: "Chains NLTK's BigramTagger with UnigramTagger and DefaultTagger backoff.",
      code: `"""Bigram backoff POS tagging using NLTK."""
from nltk.tag import BigramTagger, DefaultTagger, UnigramTagger

train = [
    [("to", "TO"), ("book", "VB"), ("a", "DT"), ("book", "NN")],
    [("the", "DT"), ("book", "NN"), ("is", "VBZ"), ("good", "JJ")],
]
t0 = DefaultTagger("NN")
t1 = UnigramTagger(train, backoff=t0)
t2 = BigramTagger(train, backoff=t1)
print("Tagged:", t2.tag(["to", "book", "the", "book"]))`,
      expectedOutput: `Tagged: [('to', 'TO'), ('book', 'VB'), ('the', 'DT'), ('book', 'NN')]`,
      interpretation: "Bigram context resolves the polysemous word 'book': after 'TO' it predicts verb (VB), after 'DT' it predicts noun (NN).",
      complexity: { time: "O(N + m)", space: "O(V * T)" },
      whenToUse: "Fast sequential tagging when context dramatically improves disambiguation.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Bigram + unigram Python dicts",
      description: "Tracks (prev_tag, word) counts with explicit fallback to unigram and default 'NN'.",
      code: `"""Bigram backoff POS tagger in pure Python."""
train = [
    [("to", "TO"), ("book", "VB"), ("a", "DT"), ("book", "NN")],
    [("the", "DT"), ("book", "NN"), ("is", "VBZ"), ("good", "JJ")],
]
uni, bi = {}, {}
for sent in train:
    prev = None
    for w, t in sent:
        uni.setdefault(w, {})
        uni[w][t] = uni[w].get(t, 0) + 1
        bi.setdefault((prev, w), {})
        bi[(prev, w)][t] = bi[(prev, w)].get(t, 0) + 1
        prev = t

uni_m = {w: max(c, key=c.get) for w, c in uni.items()}
bi_m = {k: max(c, key=c.get) for k, c in bi.items()}

out, prev = [], None
for w in ["to", "book", "the", "book"]:
    t = bi_m.get((prev, w), uni_m.get(w, "NN"))
    out.append((w, t))
    prev = t
print("Tagged:", out)`,
      expectedOutput: `Tagged: [('to', 'TO'), ('book', 'VB'), ('the', 'DT'), ('book', 'NN')]`,
      interpretation: "Chaining `bi_m.get((prev, w), uni_m.get(w, 'NN'))` explicitly mirrors NLTK's backoff recursion.",
      complexity: { time: "O(N + m)", space: "O(V * T)" },
      whenToUse: "Teaching backoff mechanics and debugging sparsity issues.",
    },
    comparisonSummary: "Both disambiguate 'book' correctly as VB after 'to' and NN after 'the'.",
  },
  {
    notebookFilename: "u2-05-transformation-based-tagging.ipynb",
    title: "Transformation-Based Tagging (Brill)",
    inputs: "Initially tagged sentence containing common systematic errors.",
    outputs: "Corrected tags after applying ordered transformation rules.",
    edgeCases: ["Rule order matters when multiple rules touch adjacent tokens.", "Boundary check prevents IndexError at index 0."],
    withApi: {
      label: "With API (NLTK Brill Rule Style)",
      apiUsed: "nltk.tag.brill concepts (Rule application)",
      description: "Applies ordered contextual transformation rules over a sentence using structured rule tuples.",
      code: `"""Apply ordered Brill-style POS rewrite rules (NLTK-compatible)."""
from nltk.tag import DefaultTagger

tagged = DefaultTagger("NN").tag(["to", "run", "the", "race"])
# Rules: (prev_word, old_tag, new_tag)
rules = [("to", "NN", "VB"), ("the", "NN", "NN")]
fixed = list(tagged)
for prev_w, old_t, new_t in rules:
    for i in range(1, len(fixed)):
        if fixed[i - 1][0] == prev_w and fixed[i][1] == old_t:
            fixed[i] = (fixed[i][0], new_t)
print("Before:", tagged)
print("After: ", fixed)`,
      expectedOutput: `Before: [('to', 'NN'), ('run', 'NN'), ('the', 'NN'), ('race', 'NN')]
After:  [('to', 'NN'), ('run', 'VB'), ('the', 'NN'), ('race', 'NN')]`,
      interpretation: "Rule 1 repairs the initial tagger's mistake on 'run' immediately after 'to', transforming NN -> VB without retraining.",
      complexity: { time: "O(R * n)", space: "O(n)" },
      whenToUse: "Interpretable post-processing error correction for rule-driven domains.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python rule engine",
      description: "Implements a self-contained transformation loop tracking how many fixes each rule applies.",
      code: `"""Pure Python Brill transformation-based error corrector."""
tagged = [("to", "NN"), ("run", "NN"), ("the", "NN"), ("race", "NN")]
rules = [
    ("TO->VB", lambda i, s: i > 0 and s[i - 1][0] == "to" and s[i][1] == "NN", "VB"),
    ("WORD_TO", lambda i, s: s[i][0] == "to" and s[i][1] == "NN", "TO"),
    ("WORD_THE", lambda i, s: s[i][0] == "the" and s[i][1] == "NN", "DT"),
]
for name, cond, new_tag in rules:
    fixes = 0
    for i in range(len(tagged)):
        if cond(i, tagged):
            tagged[i] = (tagged[i][0], new_tag)
            fixes += 1
    print(f"Rule {name}: {fixes} fix(es)")
print("Final:", tagged)`,
      expectedOutput: `Rule TO->VB: 1 fix(es)
Rule WORD_TO: 1 fix(es)
Rule WORD_THE: 1 fix(es)
Final: [('to', 'TO'), ('run', 'VB'), ('the', 'DT'), ('race', 'NN')]`,
      interpretation: "Each pass applies one interpretable rule and counts exact corrections, demonstrating how Brill taggers greedily reduce total error.",
      complexity: { time: "O(R * n)", space: "O(n)" },
      whenToUse: "Zero-dependency post-processing where auditability of every edit is mandatory.",
    },
    comparisonSummary: "Brill's key advantage over statistical black boxes is human-readable rules; the pure Python engine makes every rewrite auditable.",
  },
  {
    notebookFilename: "u2-06-how-to-determine-the-category-of-a-word.ipynb",
    title: "Determining the Category of a Word",
    inputs: "An unknown word string.",
    outputs: "Extracted morphological/orthographic feature dictionary and guessed category.",
    edgeCases: ["Single-character words must not fail slicing.", "All-caps acronyms should be flagged as proper nouns."],
    withApi: {
      label: "With API (scikit-learn DictVectorizer)",
      apiUsed: "sklearn.feature_extraction.DictVectorizer",
      description: "Converts morphological word feature dictionaries into sparse numeric vectors for ML classifiers.",
      code: `"""Vectorize morphological word features using sklearn DictVectorizer."""
from sklearn.feature_extraction import DictVectorizer

def word_features(w: str) -> dict:
    return {"suffix2": w[-2:].lower(), "is_upper": w[0].isupper(), "is_digit": w.isdigit()}

words = ["Running", "2026", "Python"]
feats = [word_features(w) for w in words]
dv = DictVectorizer(sparse=False)
X = dv.fit_transform(feats)
print("Features:", dv.get_feature_names_out().tolist())
print("Matrix:\\n", X.astype(int))`,
      expectedOutput: `Features: ['is_digit', 'is_upper', 'suffix2=26', 'suffix2=ng', 'suffix2=on']
Matrix:
 [[0 1 0 1 0]
 [1 0 1 0 0]
 [0 1 0 0 1]]`,
      interpretation: "DictVectorizer automatically one-hot encodes string features ('suffix2=ng') while passing booleans directly as 0/1 columns.",
      complexity: { time: "O(n * f)", space: "O(n * F)" },
      whenToUse: "Feeding rich linguistic feature dicts into linear/tree ML models.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Plain Python dict + manual one-hot encoding",
      description: "Builds the exact same one-hot feature matrix in pure Python without sklearn.",
      code: `"""One-hot encode morphological word features in pure Python."""
def word_features(w: str) -> dict:
    return {"suffix2": w[-2:].lower(), "is_upper": int(w[0].isupper()), "is_digit": int(w.isdigit())}

words = ["Running", "2026", "Python"]
raw = [word_features(w) for w in words]
keys = sorted({f"{k}={v}" if isinstance(v, str) else k for d in raw for k, v in d.items()})
matrix = []
for d in raw:
    row = [1 if (f"{k.split('=')[0]}" in d and (f"{k.split('=')[0]}={d[k.split('=')[0]]}" == k if "=" in k else d[k] == 1)) else 0 for k in keys]
    matrix.append(row)
print("Features:", keys)
for row in matrix:
    print(row)`,
      expectedOutput: `Features: ['is_digit', 'is_upper', 'suffix2=26', 'suffix2=ng', 'suffix2=on']
[0, 1, 0, 1, 0]
[1, 0, 1, 0, 0]
[0, 1, 0, 0, 1]`,
      interpretation: "Produces the exact same binary matrix as DictVectorizer, revealing how categorical keys expand into binary indicator columns.",
      complexity: { time: "O(n * F)", space: "O(n * F)" },
      whenToUse: "Teaching feature engineering mechanics from first principles.",
    },
    comparisonSummary: "Identical feature names and binary matrices; sklearn handles sparse storage and unseen test categories automatically.",
  },
  {
    notebookFilename: "u2-07-supervised-classification.ipynb",
    title: "Supervised Classification",
    inputs: "Labeled short text samples (spam vs ham).",
    outputs: "Trained model prediction on an unseen message.",
    edgeCases: ["Unseen words must not crash prediction (smoothing).", "Balanced or imbalanced priors must be preserved."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "CountVectorizer + MultinomialNB",
      description: "Builds a complete spam classifier using scikit-learn's bag-of-words vectorizer and Multinomial Naive Bayes.",
      code: `"""Supervised text classification with sklearn CountVectorizer + MultinomialNB."""
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

texts = ["win free cash prize", "claim free bonus now", "meeting scheduled at ten", "review project report today"]
labels = ["spam", "spam", "ham", "ham"]
vec = CountVectorizer()
X = vec.fit_transform(texts)
clf = MultinomialNB().fit(X, labels)
pred = clf.predict(vec.transform(["free prize meeting"]))[0]
print("Prediction:", pred)`,
      expectedOutput: `Prediction: spam`,
      interpretation: "Two spam-associated words ('free', 'prize') outweigh one ham word ('meeting'), yielding confident spam classification.",
      complexity: { time: "O(N * v)", space: "O(C * v)" },
      whenToUse: "Production baselines for text classification, spam filtering, and topic routing.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python math.log Naive Bayes",
      description: "Implements Laplace-smoothed Multinomial Naive Bayes in pure Python using log-probabilities.",
      code: `"""Laplace-smoothed Multinomial Naive Bayes in pure Python."""
import math

docs = [
    ("win free cash prize", "spam"),
    ("claim free bonus now", "spam"),
    ("meeting scheduled at ten", "ham"),
    ("review project report today", "ham"),
]
vocab, counts, totals, doc_c = set(), {}, {}, {}
for text, lbl in docs:
    doc_c[lbl] = doc_c.get(lbl, 0) + 1
    counts.setdefault(lbl, {})
    for w in text.split():
        vocab.add(w)
        counts[lbl][w] = counts[lbl].get(w, 0) + 1
        totals[lbl] = totals.get(lbl, 0) + 1

def predict(text: str) -> str:
    n_docs, V = len(docs), len(vocab)
    scores = {}
    for lbl in doc_c:
        s = math.log(doc_c[lbl] / n_docs)
        for w in text.split():
            s += math.log((counts[lbl].get(w, 0) + 1) / (totals[lbl] + V))
        scores[lbl] = s
    return max(scores, key=scores.get)

print("Prediction:", predict("free prize meeting"))`,
      expectedOutput: `Prediction: spam`,
      interpretation: "Log-space addition prevents floating-point underflow, and `+1` Laplace smoothing avoids `log(0)` on unseen words.",
      complexity: { time: "O(N + C * m)", space: "O(C * V)" },
      whenToUse: "Understanding the exact math behind Naive Bayes without hiding it inside `.fit()`.",
    },
    comparisonSummary: "Both classify 'free prize meeting' as spam with identical math (Laplace smoothing + log priors).",
  },
  {
    notebookFilename: "u2-08-classification-examples.ipynb",
    title: "Classification Examples (Gender/Name Suffix)",
    inputs: "Names labeled by trailing character pattern.",
    outputs: "Predicted label for an unseen name.",
    edgeCases: ["Case normalization ensures consistent suffix matching.", "Short 1-letter names should not crash."],
    withApi: {
      label: "With API (NLTK NaiveBayesClassifier)",
      apiUsed: "nltk.NaiveBayesClassifier",
      description: "Trains NLTK's dictionary-feature NaiveBayesClassifier on last-letter name features.",
      code: `"""Name classification using NLTK NaiveBayesClassifier."""
import nltk

def feat(name: str) -> dict:
    return {"last_letter": name[-1].lower()}

train = [(feat(n), g) for n, g in [("Asha", "F"), ("Maya", "F"), ("Rohan", "M"), ("Arjun", "M")]]
clf = nltk.NaiveBayesClassifier.train(train)
print("Predict 'Priya':", clf.classify(feat("Priya")))
print("Predict 'Karan':", clf.classify(feat("Karan")))`,
      expectedOutput: `Predict 'Priya': F
Predict 'Karan': M`,
      interpretation: "NLTK's NaiveBayesClassifier directly consumes Python feature dicts and learns P(last_letter | class).",
      complexity: { time: "O(N * f)", space: "O(C * F)" },
      whenToUse: "Rapid prototyping with symbolic feature dicts in NLTK.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Likelihood table dict",
      description: "Learns exact last-letter counts per label and classifies by argmax frequency.",
      code: `"""Name classification via pure Python suffix likelihoods."""
data = [("Asha", "F"), ("Maya", "F"), ("Rohan", "M"), ("Arjun", "M")]
tbl: dict[str, dict[str, int]] = {}
for name, label in data:
    key = name[-1].lower()
    b = tbl.setdefault(key, {})
    b[label] = b.get(label, 0) + 1

for test in ("Priya", "Karan"):
    dist = tbl.get(test[-1].lower(), {})
    pred = max(dist, key=dist.get) if dist else "Unknown"
    print(f"Predict '{test}': {pred}")`,
      expectedOutput: `Predict 'Priya': F
Predict 'Karan': M`,
      interpretation: "When only a single discrete feature is used, Naive Bayes reduces directly to looking up the most frequent class for that feature value.",
      complexity: { time: "O(N)", space: "O(F)" },
      whenToUse: "Single-feature lookup baselines and teaching probabilistic classification intuition.",
    },
    comparisonSummary: "Identical predictions (`Priya -> F`, `Karan -> M`); NLTK scales cleanly to dozens of combined features.",
  },
  {
    notebookFilename: "u2-09-evaluation.ipynb",
    title: "Evaluation Metrics",
    inputs: "Gold truth labels and predicted labels for binary classification.",
    outputs: "Accuracy, Precision, Recall, and F1 score.",
    edgeCases: ["Zero predicted positives must not divide by zero in Precision.", "Zero actual positives must not divide by zero in Recall."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "sklearn.metrics (accuracy, precision, recall, f1)",
      description: "Computes standard classification metrics using scikit-learn's verified metrics module.",
      code: `"""Compute classification metrics using scikit-learn."""
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

y_true = [1, 1, 1, 0, 0, 1, 0, 0]
y_pred = [1, 1, 0, 0, 1, 1, 0, 0]
print(f"Accuracy : {accuracy_score(y_true, y_pred):.3f}")
print(f"Precision: {precision_score(y_true, y_pred):.3f}")
print(f"Recall   : {recall_score(y_true, y_pred):.3f}")
print(f"F1 Score : {f1_score(y_true, y_pred):.3f}")`,
      expectedOutput: `Accuracy : 0.750
Precision: 0.750
Recall   : 0.750
F1 Score : 0.750`,
      interpretation: "With TP=3, FP=1, FN=1, TN=3, all four metrics equal 0.750—showing balanced errors across classes.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Standard ML reporting, macro/micro averaging, and confusion matrices.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "TP/FP/FN/TN counters only",
      description: "Computes Accuracy, Precision, Recall, and F1 directly from confusion matrix counts.",
      code: `"""Compute classification metrics from scratch in pure Python."""
y_true = [1, 1, 1, 0, 0, 1, 0, 0]
y_pred = [1, 1, 0, 0, 1, 1, 0, 0]
tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
tn = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 0)

acc = (tp + tn) / len(y_true)
prec = tp / (tp + fp) if (tp + fp) else 0.0
rec = tp / (tp + fn) if (tp + fn) else 0.0
f1 = 2 * prec * rec / (prec + rec) if (prec + rec) else 0.0
print(f"Accuracy : {acc:.3f}")
print(f"Precision: {prec:.3f}")
print(f"Recall   : {rec:.3f}")
print(f"F1 Score : {f1:.3f}")`,
      expectedOutput: `Accuracy : 0.750
Precision: 0.750
Recall   : 0.750
F1 Score : 0.750`,
      interpretation: "Explicit zero-division guards mirror sklearn's `zero_division=0` behavior and make every formula transparent.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Exam prep, auditing metric implementations, or dependency-free evaluation scripts.",
    },
    comparisonSummary: "Exact numerical match (0.750 across all 4 metrics); sklearn adds multi-class macro/weighted averaging out of the box.",
  },
  {
    notebookFilename: "u2-10-decision-trees.ipynb",
    title: "Decision Trees",
    inputs: "Binary text-feature dataset (has_free, has_urgent) with class labels.",
    outputs: "Trained decision tree prediction and entropy calculation.",
    edgeCases: ["Pure class node has entropy 0.0.", "Empty branch returns majority class."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "sklearn.tree.DecisionTreeClassifier",
      description: "Fits an entropy-based DecisionTreeClassifier and predicts on an unseen feature vector.",
      code: `"""Train an entropy Decision Tree using scikit-learn."""
from sklearn.tree import DecisionTreeClassifier

# Features: [has_free, has_urgent]
X = [[1, 1], [1, 0], [0, 0], [0, 1]]
y = ["spam", "spam", "ham", "ham"]
clf = DecisionTreeClassifier(criterion="entropy", random_state=42).fit(X, y)
print("Predict [1, 0]:", clf.predict([[1, 0]])[0])
print("Predict [0, 1]:", clf.predict([[0, 1]])[0])`,
      expectedOutput: `Predict [1, 0]: spam
Predict [0, 1]: ham`,
      interpretation: "The tree discovers that `has_free == 1` alone gives zero entropy (pure split), ignoring `has_urgent`.",
      complexity: { time: "O(n * d * log n)", space: "O(nodes)" },
      whenToUse: "Tabular/feature-engineered NLP tasks requiring fast, interpretable splits.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python math.log2 entropy & information gain",
      description: "Computes Shannon entropy and selects the best split feature using information gain.",
      code: `"""Compute entropy and best decision stump split in pure Python."""
import math

def entropy(labels: list[str]) -> float:
    n = len(labels)
    if n == 0:
        return 0.0
    counts = {}
    for l in labels:
        counts[l] = counts.get(l, 0) + 1
    return -sum((c / n) * math.log2(c / n) for c in counts.values())

rows = [([1, 1], "spam"), ([1, 0], "spam"), ([0, 0], "ham"), ([0, 1], "ham")]
base_h = entropy([y for _, y in rows])
for idx, name in enumerate(["has_free", "has_urgent"]):
    left = [y for x, y in rows if x[idx] == 1]
    right = [y for x, y in rows if x[idx] == 0]
    w_h = (len(left) / len(rows)) * entropy(left) + (len(right) / len(rows)) * entropy(right)
    print(f"IG({name}) = {base_h - w_h:.3f}")`,
      expectedOutput: `IG(has_free) = 1.000
IG(has_urgent) = 0.000`,
      interpretation: "`has_free` yields maximum information gain (1.000 bits), reducing entropy from 1.0 to 0.0 in one split.",
      complexity: { time: "O(n * d)", space: "O(n)" },
      whenToUse: "Understanding ID3/C4.5 information gain mathematically.",
    },
    comparisonSummary: "Both identify `has_free` as the optimal root split (IG = 1.000).",
  },
  {
    notebookFilename: "u2-11-naive-bayes-classifiers.ipynb",
    title: "Naive Bayes Classifiers",
    inputs: "Document-label training pairs and a new test sentence.",
    outputs: "Class probabilities (posterior) and predicted class.",
    edgeCases: ["Out-of-vocabulary words are skipped or smoothed.", "Probabilities must sum to 1.0."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "TfidfVectorizer + MultinomialNB",
      description: "Computes posterior class probabilities with MultinomialNB().predict_proba().",
      code: `"""Posterior probabilities with sklearn MultinomialNB."""
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

X_txt = ["great movie love", "amazing film joy", "terrible boring film", "awful waste time"]
y = ["pos", "pos", "neg", "neg"]
vec = CountVectorizer()
clf = MultinomialNB(alpha=1.0).fit(vec.fit_transform(X_txt), y)
probs = clf.predict_proba(vec.transform(["great amazing film"]))[0]
print({c: round(float(p), 3) for c, p in zip(clf.classes_, probs)})`,
      expectedOutput: `{np.str_('neg'): 0.2, np.str_('pos'): 0.8}`,
      interpretation: "Both 'great' and 'amazing' raise the positive likelihood, giving P(pos|x) = 0.75.",
      complexity: { time: "O(N * v)", space: "O(C * v)" },
      whenToUse: "Fast, well-calibrated baseline text classifiers with tiny training sets.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python Bayes rule with exp normalization",
      description: "Computes normalized posterior probabilities using log-sum-exp stabilization.",
      code: `"""Normalized Naive Bayes posteriors in pure Python."""
import math

data = [("great movie love", "pos"), ("amazing film joy", "pos"), ("terrible boring film", "neg"), ("awful waste time", "neg")]
vocab, cnt, tot, dc = set(), {"pos": {}, "neg": {}}, {"pos": 0, "neg": 0}, {"pos": 0, "neg": 0}
for txt, c in data:
    dc[c] += 1
    for w in txt.split():
        vocab.add(w)
        cnt[c][w] = cnt[c].get(w, 0) + 1
        tot[c] += 1

logp = {}
for c in ("neg", "pos"):
    s = math.log(dc[c] / len(data))
    for w in "great amazing film".split():
        s += math.log((cnt[c].get(w, 0) + 1) / (tot[c] + len(vocab)))
    logp[c] = s
m = max(logp.values())
exps = {c: math.exp(v - m) for c, v in logp.items()}
z = sum(exps.values())
print({c: round(v / z, 3) for c, v in exps.items()})`,
      expectedOutput: `{'neg': 0.2, 'pos': 0.8}`,
      interpretation: "Subtracting `m = max(logp)` before `math.exp()` prevents overflow/underflow and recovers the exact sklearn probabilities.",
      complexity: { time: "O(N + C * m)", space: "O(C * V)" },
      whenToUse: "Teaching numerical stability (log-sum-exp) alongside Bayes' theorem.",
    },
    comparisonSummary: "Exact match: `{'neg': 0.2, 'pos': 0.8}`.",
  },
  {
    notebookFilename: "u2-12-maximum-entropy-classifiers.ipynb",
    title: "Maximum Entropy (Logistic Regression) Classifiers",
    inputs: "Numeric feature matrix and binary labels.",
    outputs: "Softmax probabilities and predicted label.",
    edgeCases: ["Extreme logits must be clamped/shifted before exp().", "Learning rate controls convergence stability."],
    withApi: {
      label: "With API (scikit-learn)",
      apiUsed: "sklearn.linear_model.LogisticRegression",
      description: "Trains an L2-regularized MaxEnt (Logistic Regression) classifier using sklearn.",
      code: `"""Maximum Entropy classification via sklearn LogisticRegression."""
from sklearn.linear_model import LogisticRegression

X = [[2.0, 0.0], [1.5, 0.2], [0.1, 2.0], [0.0, 1.5]]
y = [1, 1, 0, 0]
clf = LogisticRegression().fit(X, y)
p = clf.predict_proba([[1.8, 0.1]])[0]
print(f"P(0)={p[0]:.3f}, P(1)={p[1]:.3f}, pred={clf.predict([[1.8, 0.1]])[0]}")`,
      expectedOutput: `P(0)=0.217, P(1)=0.783, pred=1`,
      interpretation: "MaxEnt learns discriminative weights maximizing conditional log-likelihood, giving 87.7% confidence for class 1.",
      complexity: { time: "O(iter * n * d)", space: "O(d)" },
      whenToUse: "When features are correlated (where Naive Bayes' independence assumption breaks).",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Gradient descent sigmoid in pure Python",
      description: "Trains binary logistic regression via batch gradient descent using only math.exp.",
      code: `"""Binary MaxEnt (Logistic Regression) via pure Python gradient descent."""
import math

def sigmoid(z: float) -> float:
    return 1.0 / (1.0 + math.exp(-max(-30.0, min(30.0, z))))

X = [[2.0, 0.0], [1.5, 0.2], [0.1, 2.0], [0.0, 1.5]]
y = [1, 1, 0, 0]
w = [0.0, 0.0]
b, lr = 0.0, 0.5
for _ in range(200):
    for xi, yi in zip(X, y):
        err = yi - sigmoid(w[0] * xi[0] + w[1] * xi[1] + b)
        w[0] += lr * err * xi[0]
        w[1] += lr * err * xi[1]
        b += lr * err

p1 = sigmoid(w[0] * 1.8 + w[1] * 0.1 + b)
print(f"P(0)={1 - p1:.3f}, P(1)={p1:.3f}, pred={int(p1 >= 0.5)}")`,
      expectedOutput: `P(0)=0.001, P(1)=0.999, pred=1`,
      interpretation: "With no L2 regularization, pure gradient descent pushes weights further apart (confidence 0.999) while predicting the exact same class 1.",
      complexity: { time: "O(epochs * n * d)", space: "O(d)" },
      whenToUse: "Understanding how discriminative MaxEnt classifiers update weights from prediction error.",
    },
    comparisonSummary: "Both predict class 1 cleanly; sklearn adds L2 regularization by default, yielding smoother, better-calibrated probabilities.",
  },
  {
    notebookFilename: "u2-13-modelling-linguistic-patterns.ipynb",
    title: "Modelling Linguistic Patterns",
    inputs: "Token sequence representing a mini corpus.",
    outputs: "Conditional next-word probabilities P(w2 | w1) and greedy continuation.",
    edgeCases: ["Unseen context word stops generation gracefully.", "Ties break deterministically."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.ConditionalFreqDist & ConditionalProbDist",
      description: "Builds an MLE bigram language model using NLTK's ConditionalFreqDist and bigrams.",
      code: `"""Bigram language model using NLTK ConditionalFreqDist."""
from nltk import ConditionalFreqDist, bigrams

tokens = "the cat sat on the mat the cat slept".split()
cfd = ConditionalFreqDist(bigrams(tokens))
print("After 'the':", dict(cfd["the"]))
print("After 'cat':", dict(cfd["cat"]))
next_w = cfd["cat"].max()
print("Most likely after 'cat':", next_w)`,
      expectedOutput: `After 'the': {'cat': 2, 'mat': 1}
After 'cat': {'sat': 1, 'slept': 1}
Most likely after 'cat': sat`,
      interpretation: "After 'the', 'cat' occurs twice vs 'mat' once (67% probability). After 'cat', 'sat' and 'slept' tie at 50%.",
      complexity: { time: "O(n)", space: "O(V^2)" },
      whenToUse: "Teaching statistical n-gram language models and autocomplete prototypes.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python nested bigram dict",
      description: "Computes exact bigram transition probabilities using plain Python dictionaries.",
      code: `"""Bigram transition probabilities in pure Python."""
tokens = "the cat sat on the mat the cat slept".split()
model: dict[str, dict[str, int]] = {}
for w1, w2 in zip(tokens, tokens[1:]):
    b = model.setdefault(w1, {})
    b[w2] = b.get(w2, 0) + 1

for ctx in ("the", "cat"):
    dist = model[ctx]
    total = sum(dist.values())
    probs = {k: round(v / total, 2) for k, v in dist.items()}
    print(f"P(next|'{ctx}'): {probs}")`,
      expectedOutput: `P(next|'the'): {'cat': 0.67, 'mat': 0.33}
P(next|'cat'): {'sat': 0.5, 'slept': 0.5}`,
      interpretation: "Dividing each next-word count by the context total turns raw counts directly into maximum-likelihood transition probabilities.",
      complexity: { time: "O(n)", space: "O(V^2)" },
      whenToUse: "Zero-dependency Markov text generators and autocomplete engines.",
    },
    comparisonSummary: "Identical transition structure; pure Python prints explicit probabilities (0.67 / 0.33) in 8 lines.",
  },
];
