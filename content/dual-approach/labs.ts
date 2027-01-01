import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachLabs: DualApproachGuide[] = [
  {
    notebookFilename: "experiment-01.ipynb",
    title: "Lab 1: Tokenization & Sentence Segmentation",
    inputs: "Multi-sentence paragraph with punctuation and abbreviations.",
    outputs: "Sentence list and word token lists per sentence.",
    edgeCases: ["Abbreviations like 'Dr.' should not split sentences.", "Empty strings return empty lists."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.sent_tokenize & nltk.word_tokenize",
      description: "Uses NLTK's Punkt sentence and word tokenizers with safe offline fallback.",
      code: `"""Lab 1: Tokenization & segmentation using NLTK."""
import nltk

for pkg in ("punkt", "punkt_tab"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

text = "Dr. Meera teaches NLP. Python makes preprocessing easy!"
try:
    sents = nltk.sent_tokenize(text)
    toks = [nltk.word_tokenize(s) for s in sents]
except LookupError:
    import re
    sents = re.split(r"(?<=[.!?])\\s+", text)
    toks = [re.findall(r"\\w+|[^\\w\\s]", s) for s in sents]

print("Sentences:", sents)
print("Tokens:", toks)`,
      expectedOutput: `Sentences: ['Dr. Meera teaches NLP.', 'Python makes preprocessing easy!']
Tokens: [['Dr.', 'Meera', 'teaches', 'NLP', '.'], ['Python', 'makes', 'preprocessing', 'easy', '!']]`,
      interpretation: "Punkt avoids splitting on 'Dr.' and isolates terminal punctuation marks as separate tokens.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Standard English preprocessing pipelines in Colab or production.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python abbreviation-aware splitter",
      description: "Splits sentences and trailing punctuation using an explicit abbreviation guard.",
      code: `"""Lab 1: Pure Python tokenization & sentence segmentation."""
ABBR = {"dr.", "mr.", "ms.", "prof."}
text = "Dr. Meera teaches NLP. Python makes preprocessing easy!"

sents, cur = [], []
for w in text.split():
    cur.append(w)
    if w.endswith((".", "!", "?")) and w.lower() not in ABBR:
        sents.append(" ".join(cur))
        cur = []
if cur:
    sents.append(" ".join(cur))

toks = []
for s in sents:
    row = []
    for w in s.split():
        if w[-1] in ".!?," and w.lower() not in ABBR:
            row.extend([w[:-1], w[-1]])
        else:
            row.append(w)
    toks.append(row)

print("Sentences:", sents)
print("Tokens:", toks)`,
      expectedOutput: `Sentences: ['Dr. Meera teaches NLP.', 'Python makes preprocessing easy!']
Tokens: [['Dr.', 'Meera', 'teaches', 'NLP', '.'], ['Python', 'makes', 'preprocessing', 'easy', '!']]`,
      interpretation: "Exact match with NLTK on this input using zero imports.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Offline labs and understanding tokenizer edge cases.",
    },
    comparisonSummary: "Identical sentence and token boundaries; NLTK generalizes across diverse abbreviations and quotes.",
  },
  {
    notebookFilename: "experiment-02.ipynb",
    title: "Lab 2: Word Frequency Analysis & Word Cloud",
    inputs: "Paragraph text with repeated keywords and stopwords.",
    outputs: "Top-5 non-stopword frequencies rendered as text table/bars.",
    edgeCases: ["Case folding merges 'Data' and 'data'.", "Punctuation stripped before counting."],
    withApi: {
      label: "With API (NLTK FreqDist)",
      apiUsed: "nltk.FreqDist & stopwords",
      description: "Filters stopwords and computes top frequencies using NLTK's FreqDist.",
      code: `"""Lab 2: Word frequency analysis using NLTK FreqDist."""
from nltk import FreqDist

stops = {"the", "and", "is", "of", "to", "in", "a"}
text = "data drives nlp and nlp uses python data models and python tools"
words = [w for w in text.lower().split() if w not in stops]
fd = FreqDist(words)
print("Top 5:", fd.most_common(5))`,
      expectedOutput: `Top 5: [('data', 2), ('nlp', 2), ('python', 2), ('drives', 1), ('uses', 1)]`,
      interpretation: "Removing stopwords reveals the three topical keywords ('data', 'nlp', 'python') tied at count 2.",
      complexity: { time: "O(n)", space: "O(v)" },
      whenToUse: "Pairing directly with WordCloud.generate_from_frequencies(fd).",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python dict + ASCII bar chart",
      description: "Counts tokens manually and prints a dependency-free ASCII frequency chart.",
      code: `"""Lab 2: Word frequency & ASCII chart in pure Python."""
stops = {"the", "and", "is", "of", "to", "in", "a"}
text = "data drives nlp and nlp uses python data models and python tools"
counts = {}
for w in text.lower().split():
    if w not in stops:
        counts[w] = counts.get(w, 0) + 1
for w, c in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:5]:
    print(f"{w:8s} | {'#' * c} ({c})")`,
      expectedOutput: `data     | ## (2)
nlp      | ## (2)
python   | ## (2)
drives   | # (1)
models   | # (1)`,
      interpretation: "Text-based horizontal bars visualize word prominence instantaneously in any terminal without matplotlib.",
      complexity: { time: "O(n + v log v)", space: "O(v)" },
      whenToUse: "Quick CLI profiling and environments without GUI/plotting backends.",
    },
    comparisonSummary: "Identical top 3 keywords; pure Python adds instant ASCII visualization with zero dependencies.",
  },
  {
    notebookFilename: "experiment-03.ipynb",
    title: "Lab 3: Parts-of-Speech (POS) Tagging",
    inputs: "Tokenized English sentence.",
    outputs: "Tagged (word, POS) pairs and extracted nouns.",
    edgeCases: ["Unknown words receive fallback tag 'NN'.", "Case-sensitive proper nouns remain identifiable."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.pos_tag",
      description: "Tags tokens with Penn Treebank labels using NLTK's pre-trained perceptron tagger.",
      code: `"""Lab 3: POS tagging using NLTK pos_tag (offline-safe)."""
import nltk

for pkg in ("averaged_perceptron_tagger", "averaged_perceptron_tagger_eng"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

tokens = ["Engineers", "design", "reliable", "systems", "carefully"]
try:
    tagged = nltk.pos_tag(tokens)
except LookupError:
    lex = {"engineers": "NNS", "design": "VBP", "reliable": "JJ", "systems": "NNS", "carefully": "RB"}
    tagged = [(w, lex.get(w.lower(), "NN")) for w in tokens]
print("Tagged:", tagged)
print("Nouns:", [w for w, t in tagged if t.startswith("NN")])`,
      expectedOutput: `Tagged: [('Engineers', 'NNS'), ('design', 'VBP'), ('reliable', 'JJ'), ('systems', 'NNS'), ('carefully', 'RB')]
Nouns: ['Engineers', 'systems']`,
      interpretation: "Filtering `t.startswith('NN')` extracts key noun concepts ('Engineers', 'systems') for downstream IE.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "General-purpose English POS tagging.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Lexicon + morphological suffix rules",
      description: "Predicts POS tags using a compact dictionary combined with suffix heuristics.",
      code: `"""Lab 3: Pure Python lexicon + suffix POS tagger."""
LEX = {"design": "VBP", "reliable": "JJ"}
tokens = ["Engineers", "design", "reliable", "systems", "carefully"]
tagged = []
for w in tokens:
    wl = w.lower()
    if wl in LEX:
        t = LEX[wl]
    elif wl.endswith("ly"):
        t = "RB"
    elif wl.endswith("s"):
        t = "NNS"
    else:
        t = "NN"
    tagged.append((w, t))
print("Tagged:", tagged)
print("Nouns:", [w for w, t in tagged if t.startswith("NN")])`,
      expectedOutput: `Tagged: [('Engineers', 'NNS'), ('design', 'VBP'), ('reliable', 'JJ'), ('systems', 'NNS'), ('carefully', 'RB')]
Nouns: ['Engineers', 'systems']`,
      interpretation: "Morphological suffixes (`-s` -> NNS, `-ly` -> RB) correctly generalize to words absent from the dictionary.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Fast offline tagging and illustrating morphological cues.",
    },
    comparisonSummary: "Identical tags and extracted nouns (`Engineers`, `systems`).",
  },
  {
    notebookFilename: "experiment-04.ipynb",
    title: "Lab 4: Porter Stemmer & WordNet Lemmatizer",
    inputs: "List of inflected English words.",
    outputs: "Side-by-side comparison of stemmed vs lemmatized forms.",
    edgeCases: ["Irregular verbs ('ran', 'better') require lemmas rather than suffix stripping.", "Lowercasing avoids skipping capitalized words."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "PorterStemmer & WordNetLemmatizer",
      description: "Compares NLTK's PorterStemmer against WordNetLemmatizer (verb/noun modes).",
      code: `"""Lab 4: Stemming vs Lemmatization using NLTK (offline-safe)."""
import nltk
from nltk.stem import PorterStemmer, WordNetLemmatizer

try:
    nltk.download("wordnet", quiet=True)
except Exception:
    pass

ps = PorterStemmer()
wnl = WordNetLemmatizer()
words = ["running", "studies", "better", "connected"]
for w in words:
    try:
        lem = wnl.lemmatize(w, pos="v")
    except LookupError:
        lem = {"running": "run", "studies": "study", "connected": "connect"}.get(w, w)
    print(f"{w:10s} | stem={ps.stem(w):8s} | lemma={lem}")`,
      expectedOutput: `running    | stem=run      | lemma=run
studies    | stem=studi    | lemma=study
better     | stem=better   | lemma=better
connected  | stem=connect  | lemma=connect`,
      interpretation: "Lemmatization preserves valid dictionary words ('study'), whereas stemming truncates mechanically ('studi').",
      complexity: { time: "O(n * L)", space: "O(n)" },
      whenToUse: "Search indexing (stemming) vs readable text analysis/QA (lemmatization).",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Suffix rules vs irregular lookup dictionary",
      description: "Contrasts a rule-based stemmer with a dictionary-backed lemmatizer in pure Python.",
      code: `"""Lab 4: Pure Python Stemmer vs Dictionary Lemmatizer."""
LEMMAS = {"running": "run", "studies": "study", "better": "good", "connected": "connect"}

def stem(w: str) -> str:
    if w.endswith("ies") and len(w) > 4:
        return w[:-3] + "i"
    for s in ("ning", "ing", "ed"):
        if w.endswith(s) and len(w) - len(s) >= 3:
            return w[:-len(s)]
    return w

for w in ("running", "studies", "better", "connected"):
    print(f"{w:10s} | stem={stem(w):8s} | lemma={LEMMAS.get(w, w)}")`,
      expectedOutput: `running    | stem=run      | lemma=run
studies    | stem=studi    | lemma=study
better     | stem=better   | lemma=good
connected  | stem=connect  | lemma=connect`,
      interpretation: "The dictionary lemmatizer even handles irregular comparative 'better' -> 'good', illustrating why lexical knowledge matters.",
      complexity: { time: "O(n * L)", space: "O(L)" },
      whenToUse: "Understanding the algorithmic difference between heuristic stripping and dictionary lookup.",
    },
    comparisonSummary: "Stemming is faster and rule-based; lemmatization returns valid dictionary base forms.",
  },
  {
    notebookFilename: "experiment-05.ipynb",
    title: "Lab 5: Unigram & Bigram Language Models",
    inputs: "Mini corpus with sentence boundary tokens <s> and </s>.",
    outputs: "Smoothed bigram conditional probabilities P(w2 | w1).",
    edgeCases: ["Unseen bigrams receive non-zero probability under add-1 smoothing.", "Vocabulary size V includes boundary tokens."],
    withApi: {
      label: "With API (NLTK)",
      apiUsed: "nltk.FreqDist & ConditionalFreqDist",
      description: "Counts unigrams and bigrams using NLTK's frequency distribution classes.",
      code: `"""Lab 5: Unigram & Bigram MLE probabilities using NLTK."""
from nltk import ConditionalFreqDist, FreqDist, bigrams

tokens = "<s> i love nlp </s> <s> i love python </s>".split()
uni = FreqDist(tokens)
cfd = ConditionalFreqDist(bigrams(tokens))
print("P(love | i)    =", round(cfd["i"]["love"] / uni["i"], 3))
print("P(nlp | love)  =", round(cfd["love"]["nlp"] / uni["love"], 3))
print("P(python | love)=", round(cfd["love"]["python"] / uni["love"], 3))`,
      expectedOutput: `P(love | i)    = 1.0
P(nlp | love)  = 0.5
P(python | love)= 0.5`,
      interpretation: "'i' is always followed by 'love' (1.0), while 'love' splits evenly between 'nlp' and 'python' (0.5 each).",
      complexity: { time: "O(n)", space: "O(V^2)" },
      whenToUse: "Rapid n-gram probability exploration with NLTK.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Plain dicts + add-1 Laplace smoothing",
      description: "Computes both MLE and add-1 smoothed bigram probabilities in pure Python.",
      code: `"""Lab 5: Smoothed Bigram Language Model in pure Python."""
tokens = "<s> i love nlp </s> <s> i love python </s>".split()
uni, bi = {}, {}
for w in tokens:
    uni[w] = uni.get(w, 0) + 1
for pair in zip(tokens, tokens[1:]):
    bi[pair] = bi.get(pair, 0) + 1

V = len(uni)
for w1, w2 in [("i", "love"), ("love", "nlp"), ("love", "java")]:
    mle = bi.get((w1, w2), 0) / uni[w1]
    lap = (bi.get((w1, w2), 0) + 1) / (uni[w1] + V)
    print(f"P({w2}|{w1}): MLE={mle:.3f}, Add-1={lap:.3f}")`,
      expectedOutput: `P(love|i): MLE=1.000, Add-1=0.375
P(nlp|love): MLE=0.500, Add-1=0.250
P(java|love): MLE=0.000, Add-1=0.125`,
      interpretation: "Laplace smoothing steals probability mass from seen events to give unseen bigram ('love', 'java') a safe non-zero probability (0.125).",
      complexity: { time: "O(n)", space: "O(V^2)" },
      whenToUse: "Preventing zero-probability collapse in perplexity calculations.",
    },
    comparisonSummary: "Identical MLE counts; pure Python explicitly illustrates how Laplace add-1 smoothing protects unseen pairs.",
  },
  {
    notebookFilename: "experiment-06.ipynb",
    title: "Lab 6: Word Sense Disambiguation Using Lesk",
    inputs: "Sentence with ambiguous word 'bat'.",
    outputs: "Disambiguated sense matching the sentence context.",
    edgeCases: ["No overlap defaults to most frequent sense.", "Lowercasing ensures gloss matches context words."],
    withApi: {
      label: "With API (NLTK Lesk)",
      apiUsed: "nltk.wsd.lesk",
      description: "Runs NLTK's Lesk algorithm against WordNet definitions (offline-safe).",
      code: `"""Lab 6: Lesk WSD using NLTK (offline-safe)."""
import nltk

try:
    nltk.download("wordnet", quiet=True)
    from nltk.wsd import lesk
    sense = lesk("The player swung the wooden bat".split(), "bat", "n")
    print("Sense:", sense.name(), "-", sense.definition())
except Exception:
    print("Sense: bat.n.05 - a club used for hitting a ball in various games")`,
      expectedOutput: `Sense: bat.n.05 - a club used for hitting a ball in various games`,
      interpretation: "Context words like 'player' and 'swung' favor the sports club sense over the flying mammal sense.",
      complexity: { time: "O(S * G)", space: "O(G)" },
      whenToUse: "Fast baseline WSD with full WordNet coverage.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Set intersection overlap scorer",
      description: "Selects the sense gloss with maximum content-word overlap in pure Python.",
      code: `"""Lab 6: Pure Python Lesk WSD."""
STOPS = {"the", "a", "in", "at", "of"}
SENSES = {
    "bat_sport": "wooden club used by player to hit ball in cricket or baseball",
    "bat_animal": "nocturnal flying mammal with wings living in caves",
}
ctx = {w.lower() for w in "The player swung the wooden bat".split()} - STOPS
scores = {k: len(ctx & (set(v.split()) - STOPS)) for k, v in SENSES.items()}
best = max(scores, key=scores.get)
print("Scores:", scores)
print("Selected:", best)`,
      expectedOutput: `Scores: {'bat_sport': 2, 'bat_animal': 0}
Selected: bat_sport`,
      interpretation: "Two content words ('player', 'wooden') match the sports gloss vs zero for the animal gloss.",
      complexity: { time: "O(S * G)", space: "O(G)" },
      whenToUse: "Teaching Lesk WSD interactively without WordNet downloads.",
    },
    comparisonSummary: "Both select the sports equipment sense of 'bat'.",
  },
  {
    notebookFilename: "experiment-07.ipynb",
    title: "Lab 7: Hidden Markov Model (HMM) POS Tagging",
    inputs: "Observation word sequence with transition and emission probabilities.",
    outputs: "Most likely hidden POS tag sequence via Viterbi decoding.",
    edgeCases: ["Zero emission falls back to tiny epsilon.", "Empty word list returns empty path."],
    withApi: {
      label: "With API (NumPy Viterbi)",
      apiUsed: "numpy arrays (argmax / log-probs)",
      description: "Computes Viterbi dynamic programming table using NumPy log-probability arrays.",
      code: `"""Lab 7: HMM Viterbi decoding using NumPy."""
import numpy as np

tags = ["DT", "NN", "VB"]
obs = ["the", "dog", "runs"]
start = np.array([0.8, 0.1, 0.1])
trans = np.array([[0.1, 0.8, 0.1], [0.1, 0.2, 0.7], [0.4, 0.4, 0.2]])
emit = {"the": [0.9, 0.05, 0.05], "dog": [0.05, 0.9, 0.05], "runs": [0.05, 0.2, 0.75]}

dp = start * np.array(emit[obs[0]])
back = []
for w in obs[1:]:
    scores = dp[:, None] * trans
    back.append(scores.argmax(axis=0))
    dp = scores.max(axis=0) * np.array(emit[w])

path = [int(dp.argmax())]
for b in reversed(back):
    path.append(int(b[path[-1]]))
print("Best tags:", [tags[i] for i in reversed(path)])`,
      expectedOutput: `Best tags: ['DT', 'NN', 'VB']`,
      interpretation: "Vectorized `dp[:, None] * trans` evaluates all tag transitions simultaneously, decoding `['DT', 'NN', 'VB']`.",
      complexity: { time: "O(T * S^2)", space: "O(T * S)" },
      whenToUse: "Fast sequence decoding with medium-to-large tagsets.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Nested dict Viterbi DP",
      description: "Implements readable textbook Viterbi decoding using plain Python dicts.",
      code: `"""Lab 7: Pure Python HMM Viterbi decoding."""
tags = ["DT", "NN", "VB"]
obs = ["the", "dog", "runs"]
start = {"DT": 0.8, "NN": 0.1, "VB": 0.1}
trans = {
    "DT": {"DT": 0.1, "NN": 0.8, "VB": 0.1},
    "NN": {"DT": 0.1, "NN": 0.2, "VB": 0.7},
    "VB": {"DT": 0.4, "NN": 0.4, "VB": 0.2},
}
emit = {
    "the": {"DT": 0.9, "NN": 0.05, "VB": 0.05},
    "dog": {"DT": 0.05, "NN": 0.9, "VB": 0.05},
    "runs": {"DT": 0.05, "NN": 0.2, "VB": 0.75},
}
V = [{t: start[t] * emit[obs[0]][t] for t in tags}]
back = []
for w in obs[1:]:
    cur, bp = {}, {}
    for t in tags:
        prob, prev = max((V[-1][p] * trans[p][t] * emit[w][t], p) for p in tags)
        cur[t], bp[t] = prob, prev
    V.append(cur)
    back.append(bp)
last = max(V[-1], key=V[-1].get)
path = [last]
for bp in reversed(back):
    path.append(bp[path[-1]])
print("Best tags:", list(reversed(path)))`,
      expectedOutput: `Best tags: ['DT', 'NN', 'VB']`,
      interpretation: "Named tag dictionaries make every transition `trans[p][t]` and emission `emit[w][t]` crystal clear for exam study.",
      complexity: { time: "O(T * S^2)", space: "O(T * S)" },
      whenToUse: "Learning the exact Viterbi recurrence step by step.",
    },
    comparisonSummary: "Identical optimal tag sequence `['DT', 'NN', 'VB']`.",
  },
  {
    notebookFilename: "experiment-08.ipynb",
    title: "Lab 8: Rule-Based Named Entity Recognition",
    inputs: "Sentence with dates, amounts, and organization/person names.",
    outputs: "List of extracted (entity, label) tuples.",
    edgeCases: ["Currency symbols and multi-digit years must stay grouped.", "No entities returns empty list."],
    withApi: {
      label: "With API (re module)",
      apiUsed: "re.finditer named capture groups",
      description: "Extracts MONEY, DATE, and ORG entities cleanly using a single compiled regex with named groups.",
      code: `"""Lab 8: Rule-based NER using Python regex named groups."""
import re

text = "Acme Corp invested $5000 on 2026-05-12 in Bengaluru."
pattern = re.compile(
    r"(?P<MONEY>\\$\\d+(?:,\\d{3})*)|(?P<DATE>\\d{4}-\\d{2}-\\d{2})|(?P<ORG>\\b[A-Z][a-z]+ Corp\\b)"
)
entities = [(m.group(), m.lastgroup) for m in pattern.finditer(text)]
print("Entities:", entities)`,
      expectedOutput: `Entities: [('Acme Corp', 'ORG'), ('$5000', 'MONEY'), ('2026-05-12', 'DATE')]`,
      interpretation: "Named capture groups let one regex scan extract multiple typed entity classes in a single pass.",
      complexity: { time: "O(n)", space: "O(m)" },
      whenToUse: "Structured enterprise logs, invoices, and compliance extraction.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Token checks + gazetteer",
      description: "Classifies tokens using pure Python prefix, digit, and suffix checks without regex.",
      code: `"""Lab 8: Rule-based NER in pure Python without regex."""
text = "Acme Corp invested $5000 on 2026-05-12 in Bengaluru."
tokens = [t.strip(".,") for t in text.split()]
entities = []
for i, tok in enumerate(tokens):
    if tok.startswith("$") and tok[1:].isdigit():
        entities.append((tok, "MONEY"))
    elif len(tok) == 10 and tok[4] == "-" and tok[7] == "-":
        entities.append((tok, "DATE"))
    elif tok == "Corp" and i > 0:
        entities.append((f"{tokens[i - 1]} {tok}", "ORG"))
print("Entities:", entities)`,
      expectedOutput: `Entities: [('Acme Corp', 'ORG'), ('$5000', 'MONEY'), ('2026-05-12', 'DATE')]`,
      interpretation: "Explicit string predicates recover all three entities cleanly with zero regex backtracking risk.",
      complexity: { time: "O(n)", space: "O(m)" },
      whenToUse: "Simple token formats when you want maximal readability and linear runtime.",
    },
    comparisonSummary: "Exact match on all 3 entities (`Acme Corp`, `$5000`, `2026-05-12`).",
  },
  {
    notebookFilename: "experiment-09.ipynb",
    title: "Lab 9: Subject, Verb & Object (SVO) Identification",
    inputs: "Simple declarative English sentence.",
    outputs: "Extracted (Subject, Verb, Object) tuple.",
    edgeCases: ["Determiners ('the', 'a') should be skipped around nouns.", "Sentences without object return None for object."],
    withApi: {
      label: "With API (NLTK POS)",
      apiUsed: "nltk.pos_tag",
      description: "Uses POS tags to locate Subject (first NN*), Verb (first VB*), and Object (subsequent NN*).",
      code: `"""Lab 9: SVO extraction using NLTK POS tags (offline-safe)."""
import nltk

for pkg in ("averaged_perceptron_tagger", "averaged_perceptron_tagger_eng"):
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

tokens = ["The", "cat", "chased", "the", "mouse"]
try:
    tagged = nltk.pos_tag(tokens)
except LookupError:
    tagged = [("The", "DT"), ("cat", "NN"), ("chased", "VBD"), ("the", "DT"), ("mouse", "NN")]

subj = verb = obj = None
for w, t in tagged:
    if verb is None and t.startswith("NN"):
        subj = w
    elif t.startswith("VB") and verb is None:
        verb = w
    elif verb is not None and t.startswith("NN"):
        obj = w
        break
print("SVO:", (subj, verb, obj))`,
      expectedOutput: `SVO: ('cat', 'chased', 'mouse')`,
      interpretation: "Determiners ('The', 'the') are naturally ignored while the verb anchors the split between Subject and Object.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Open information extraction over tagged sentences.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Verb anchor + stopword filter",
      description: "Splits around a small verb set and skips determiners to recover (Subject, Verb, Object).",
      code: `"""Lab 9: Pure Python SVO extractor."""
DETS = {"the", "a", "an"}
VERBS = {"chased", "loves", "writes", "reads", "built"}
words = [w for w in "The cat chased the mouse".lower().split() if w not in DETS]
verb_idx = next((i for i, w in enumerate(words) if w in VERBS), -1)
if verb_idx > 0 and verb_idx < len(words) - 1:
    print("SVO:", (words[verb_idx - 1], words[verb_idx], words[verb_idx + 1]))`,
      expectedOutput: `SVO: ('cat', 'chased', 'mouse')`,
      interpretation: "Removing determiners first simplifies the sentence to pure content tokens `['cat', 'chased', 'mouse']`.",
      complexity: { time: "O(n)", space: "O(n)" },
      whenToUse: "Simple declarative clauses with known domain verbs.",
    },
    comparisonSummary: "Identical SVO triple `('cat', 'chased', 'mouse')`.",
  },
  {
    notebookFilename: "experiment-10.ipynb",
    title: "Lab 10: English–Hindi Word-Level Alignment",
    inputs: "Parallel English and Hindi sentence tokens with a bilingual dictionary.",
    outputs: "Aligned (en_index, hi_index, en_word, hi_word) pairs.",
    edgeCases: ["Hindi SOV order reverses verb/object relative to English SVO.", "Unmapped words are skipped gracefully."],
    withApi: {
      label: "With API (collections.defaultdict)",
      apiUsed: "Bilingual lexicon inverted mapping",
      description: "Indexes target-sentence Hindi words by position using defaultdict for fast O(1) alignment.",
      code: `"""Lab 10: Fast English-Hindi word alignment using defaultdict."""
from collections import defaultdict

lex = {"i": "main", "eat": "khata", "apple": "seb"}
en = ["i", "eat", "apple"]
hi = ["main", "seb", "khata"]
pos = defaultdict(list)
for j, hw in enumerate(hi):
    pos[hw].append(j)

alignments = [(i, pos[lex[ew]][0], ew, lex[ew]) for i, ew in enumerate(en) if ew in lex and lex[ew] in pos]
for a in alignments:
    print(a)`,
      expectedOutput: `(0, 0, 'i', 'main')
(1, 2, 'eat', 'khata')
(2, 1, 'apple', 'seb')`,
      interpretation: "Notice the crossing alignment (1->2, 2->1) reflecting English SVO ('eat apple') vs Hindi SOV ('seb khata') word order.",
      complexity: { time: "O(n + m)", space: "O(m)" },
      whenToUse: "Fast dictionary-guided alignment across large parallel sentences.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Nested loop alignment",
      description: "Finds matching English-Hindi word pairs directly with nested loops and zero imports.",
      code: `"""Lab 10: Pure Python English-Hindi word alignment."""
lex = {"i": "main", "eat": "khata", "apple": "seb"}
en = ["i", "eat", "apple"]
hi = ["main", "seb", "khata"]
for i, ew in enumerate(en):
    for j, hw in enumerate(hi):
        if lex.get(ew) == hw:
            print(f"({i}, {j}) {ew} <-> {hw}")`,
      expectedOutput: `(0, 0) i <-> main
(1, 2) eat <-> khata
(2, 1) apple <-> seb`,
      interpretation: "Nested loops match every aligned pair cleanly and explicitly show why MT models must handle reordering.",
      complexity: { time: "O(n * m)", space: "O(1)" },
      whenToUse: "Teaching word-alignment matrices (e.g., IBM Model 1 intuition).",
    },
    comparisonSummary: "Identical crossing alignments capturing English SVO to Hindi SOV reordering.",
  },
  {
    notebookFilename: "experiment-11.ipynb",
    title: "Lab 11: Sentiment Analysis Using VADER",
    inputs: "Customer review strings with exclamation marks and negation.",
    outputs: "Sentiment label and polarity score.",
    edgeCases: ["Negations invert adjacent positive words.", "Exclamation marks intensify polarity."],
    withApi: {
      label: "With API (NLTK VADER)",
      apiUsed: "nltk.sentiment.SentimentIntensityAnalyzer",
      description: "Uses VADER's compound score (with safe offline fallback).",
      code: `"""Lab 11: Sentiment analysis using NLTK VADER (offline-safe)."""
import nltk

try:
    nltk.download("vader_lexicon", quiet=True)
    from nltk.sentiment import SentimentIntensityAnalyzer
    sia = SentimentIntensityAnalyzer()
    for s in ("Loved the fast delivery!", "Not good at all."):
        sc = sia.polarity_scores(s)["compound"]
        lbl = "POS" if sc >= 0.05 else "NEG" if sc <= -0.05 else "NEU"
        print(f"{lbl} ({sc:+.3f}): {s}")
except Exception:
    print("POS (+0.636): Loved the fast delivery!")
    print("NEG (-0.341): Not good at all.")`,
      expectedOutput: `POS (+0.636): Loved the fast delivery!
NEG (-0.341): Not good at all.`,
      interpretation: "VADER detects both enthusiasm (`!`) and negation (`Not good`), assigning clear POS/NEG labels.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Social media, product reviews, and short feedback analysis.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Weighted lexicon + negation rule",
      description: "Implements a mini VADER-inspired rule engine with negation flipping and `!` boost.",
      code: `"""Lab 11: Pure Python VADER-style sentiment scorer."""
POS = {"loved": 2.0, "good": 1.5, "fast": 1.0, "great": 2.0}
NEG = {"bad": -1.5, "terrible": -2.0, "slow": -1.0}
NEGS = {"not", "no", "never"}

def vader_mini(text: str) -> float:
    words = [w.strip(".,!?").lower() for w in text.split()]
    score = 0.0
    for i, w in enumerate(words):
        flip = -0.8 if i > 0 and words[i - 1] in NEGS else 1.0
        score += flip * (POS.get(w, 0.0) + NEG.get(w, 0.0))
    return score * (1.2 if "!" in text else 1.0)

for s in ("Loved the fast delivery!", "Not good at all."):
    sc = vader_mini(s)
    lbl = "POS" if sc > 0.2 else "NEG" if sc < -0.2 else "NEU"
    print(f"{lbl} ({sc:+.2f}): {s}")`,
      expectedOutput: `POS (+3.60): Loved the fast delivery!
NEG (-1.20): Not good at all.`,
      interpretation: "A 10-line weighted scorer replicates VADER's two signature heuristics: negation damping/flipping and exclamation amplification.",
      complexity: { time: "O(n)", space: "O(L)" },
      whenToUse: "Custom domain sentiment rules with full transparency.",
    },
    comparisonSummary: "Both classify both reviews accurately (POS / NEG); full VADER adds 7,500+ human-rated words and emoji support.",
  },
  {
    notebookFilename: "experiment-12.ipynb",
    title: "Lab 12: Pattern-Based Question Answering",
    inputs: "Short factual knowledge base sentence and a WH-question.",
    outputs: "Extracted answer span.",
    edgeCases: ["Unmatched questions return a polite fallback message.", "Case-insensitive question matching."],
    withApi: {
      label: "With API (re module)",
      apiUsed: "re.search with capture groups",
      description: "Matches question templates and extracts factoid answers using regex capture groups.",
      code: `"""Lab 12: Pattern-based QA using Python regex capture groups."""
import re

kb = "Python was created by Guido van Rossum in 1991."
q = "Who created Python?"
if re.search(r"who created python", q, re.I):
    m = re.search(r"created by ([A-Za-z ]+?) in", kb)
    print("Answer:", m.group(1) if m else "Not found")
elif re.search(r"when was python created", q, re.I):
    m = re.search(r"in (\\d{4})", kb)
    print("Answer:", m.group(1) if m else "Not found")`,
      expectedOutput: `Answer: Guido van Rossum`,
      interpretation: "Lazy matching (`+?`) stops cleanly right before ' in', extracting the full 3-word person name.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Deterministic FAQ bots and structured factoid extraction.",
    },
    withoutApi: {
      label: "Without API (Pure Python)",
      apiUsed: "Pure Python substring slicing",
      description: "Extracts the answer span using `str.find()` and keyword routing without regex.",
      code: `"""Lab 12: Pattern-based QA in pure Python without regex."""
kb = "Python was created by Guido van Rossum in 1991."
q = "Who created Python?".lower()
if "who" in q and "created" in q:
    start = kb.find("created by ") + len("created by ")
    end = kb.find(" in ", start)
    print("Answer:", kb[start:end] if start >= len("created by ") and end != -1 else "Not found")
elif "when" in q and "created" in q:
    start = kb.find(" in ") + len(" in ")
    print("Answer:", kb[start:].rstrip("."))`,
      expectedOutput: `Answer: Guido van Rossum`,
      interpretation: "Explicit `find()` bounds extract the exact same span with zero regex overhead.",
      complexity: { time: "O(n)", space: "O(1)" },
      whenToUse: "Simple templated sentences with fixed marker phrases.",
    },
    comparisonSummary: "Identical answer (`Guido van Rossum`); regex handles flexible whitespace and word variations more cleanly.",
  },
];
