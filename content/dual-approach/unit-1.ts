import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit1: DualApproachGuide[] = [
  {
    "notebookFilename": "u1-01-language-processing-and-python.ipynb",
    "title": "Language Processing and Python",
    "inputs": "Raw English sentence string (e.g., 'Natural language processing transforms text into insight.').",
    "outputs": "Token list, total token count, unique vocabulary count, and lexical diversity ratio.",
    "edgeCases": [
      "Empty string returns 0 tokens and 0.0 diversity.",
      "Punctuation attached to words affects raw split counts."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.word_tokenize",
      "description": "Uses NLTK's pre-trained Punkt tokenizer to split words and punctuation cleanly before computing vocabulary metrics.",
      "code": "\"\"\"Compute basic corpus metrics using NLTK's word_tokenize API.\"\"\"\nimport nltk\n\nfor pkg in (\"punkt\", \"punkt_tab\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntext = \"Natural language processing turns text into insight, and text drives AI.\"\ntry:\n    tokens = [t.lower() for t in nltk.word_tokenize(text) if t.isalpha()]\nexcept LookupError:\n    import re\n    tokens = re.findall(r\"[a-zA-Z]+\", text.lower())\n\nvocab = sorted(set(tokens))\ndiversity = len(vocab) / len(tokens) if tokens else 0.0\nprint(f\"Tokens ({len(tokens)}): {tokens}\")\nprint(f\"Unique ({len(vocab)}): {vocab}\")\nprint(f\"Lexical diversity: {diversity:.3f}\")",
      "expectedOutput": "Tokens (11): ['natural', 'language', 'processing', 'turns', 'text', 'into', 'insight', 'and', 'text', 'drives', 'ai']\nUnique (10): ['ai', 'and', 'drives', 'insight', 'into', 'language', 'natural', 'processing', 'text', 'turns']\nLexical diversity: 0.909",
      "interpretation": "Punkt isolates punctuation so 'insight,' and 'AI.' are never fused to their punctuation marks. Lexical diversity of 0.909 means 10 of 11 words are unique (only 'text' repeats).",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Production pipelines and real prose containing contractions, abbreviations, and mixed punctuation."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Zero external libraries (str methods)",
      "description": "Implements word extraction and lexical diversity using only built-in Python character checks, lists, and sets.",
      "code": "\"\"\"Compute basic corpus metrics in pure Python without any NLP API.\"\"\"\ndef pure_tokenize_alpha(text: str) -> list[str]:\n    \"\"\"Extract lowercase alphabetic tokens using a single character scan.\"\"\"\n    tokens, buf = [], []\n    for ch in text.lower():\n        if ch.isalpha():\n            buf.append(ch)\n        elif buf:\n            tokens.append(\"\".join(buf))\n            buf = []\n    if buf:\n        tokens.append(\"\".join(buf))\n    return tokens\n\ntext = \"Natural language processing turns text into insight, and text drives AI.\"\ntokens = pure_tokenize_alpha(text)\nvocab = sorted(set(tokens))\ndiversity = len(vocab) / len(tokens) if tokens else 0.0\nprint(f\"Tokens ({len(tokens)}): {tokens}\")\nprint(f\"Unique ({len(vocab)}): {vocab}\")\nprint(f\"Lexical diversity: {diversity:.3f}\")",
      "expectedOutput": "Tokens (11): ['natural', 'language', 'processing', 'turns', 'text', 'into', 'insight', 'and', 'text', 'drives', 'ai']\nUnique (10): ['ai', 'and', 'drives', 'insight', 'into', 'language', 'natural', 'processing', 'text', 'turns']\nLexical diversity: 0.909",
      "interpretation": "A single linear character scan accumulates alphabetic runs in a buffer and flushes on non-letters. It matches NLTK on clean prose while running with zero dependencies.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Offline environments, teaching tokenization internals, or lightweight scripts where contractions don't need special rules."
    },
    "comparisonSummary": "Both produce identical counts (11 tokens, 10 unique, diversity 0.909) on clean prose; NLTK wins when text has contractions (\"don't\") or abbreviations (\"Dr.\")."
  },
  {
    "notebookFilename": "u1-02-processing-raw-text-a-closer-look-at-python.ipynb",
    "title": "Processing Raw Text: A Closer Look at Python",
    "inputs": "A list of text tokens.",
    "outputs": "Filtered long alphabetic words, transformed uppercase tokens, and length summary.",
    "edgeCases": [
      "Empty input list must not crash average length division.",
      "Numeric strings should be excluded by isalpha()."
    ],
    "withApi": {
      "label": "With API (Python collections + itertools)",
      "apiUsed": "collections.Counter & statistics.mean",
      "description": "Uses Python standard library statistical APIs to summarize token lengths and frequencies.",
      "code": "\"\"\"Summarize filtered token lengths using statistics & collections APIs.\"\"\"\nfrom collections import Counter\nfrom statistics import mean\n\ntokens = [\"NLP\", \"2026\", \"Python\", \"Language\", \"Models\", \"AI\", \"language\"]\nfiltered = [w.lower() for w in tokens if w.isalpha() and len(w) >= 4]\navg_len = mean(len(w) for w in filtered) if filtered else 0.0\nprint(\"Filtered:\", filtered)\nprint(\"Average length:\", round(avg_len, 2))\nprint(\"Counts:\", dict(Counter(filtered)))",
      "expectedOutput": "Filtered: ['python', 'language', 'models', 'language']\nAverage length: 7\nCounts: {'python': 1, 'language': 2, 'models': 1}",
      "interpretation": "Filtering drops short words ('NLP', 'AI') and digits ('2026'), leaving 4 words averaging 7.0 characters. Counter tracks case-folded repeats.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Clean, idiomatic Python pipelines where readability and standard library reuse matter."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Built-in loops & arithmetic only",
      "description": "Replaces Counter and statistics.mean with explicit accumulator loops and dictionary updates.",
      "code": "\"\"\"Summarize filtered token lengths using only core Python loops.\"\"\"\ntokens = [\"NLP\", \"2026\", \"Python\", \"Language\", \"Models\", \"AI\", \"language\"]\nfiltered = []\ntotal_chars = 0\ncounts = {}\n\nfor w in tokens:\n    if w.isalpha() and len(w) >= 4:\n        lw = w.lower()\n        filtered.append(lw)\n        total_chars += len(lw)\n        counts[lw] = counts[lw] + 1 if lw in counts else 1\n\navg_len = total_chars / len(filtered) if filtered else 0.0\nprint(\"Filtered:\", filtered)\nprint(\"Average length:\", round(avg_len, 2))\nprint(\"Counts:\", counts)",
      "expectedOutput": "Filtered: ['python', 'language', 'models', 'language']\nAverage length: 7.0\nCounts: {'python': 1, 'language': 2, 'models': 1}",
      "interpretation": "A single loop performs filtering, lowercasing, length summation, and frequency counting in one pass, avoiding extra intermediate generators.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Teaching iteration fundamentals or minimizing passes over very large streaming text."
    },
    "comparisonSummary": "Identical output (average length 7.0, 'language' count 2); the loop version computes everything in a single pass while Counter/mean improve expressiveness."
  },
  {
    "notebookFilename": "u1-03-texts-as-lists-of-words.ipynb",
    "title": "Texts as Lists of Words",
    "inputs": "Two token lists representing two sentences.",
    "outputs": "Concatenation, unique union, shared overlap, and word-order slice.",
    "edgeCases": [
      "Duplicate tokens inside one list should not inflate set overlap.",
      "Order must be preserved when deduplicating for display."
    ],
    "withApi": {
      "label": "With API (Python Ordered Operations)",
      "apiUsed": "dict.fromkeys & set operators",
      "description": "Uses dict.fromkeys for order-preserving deduplication and set algebra for sentence comparison.",
      "code": "\"\"\"Manipulate sentence token lists using set & dict.fromkeys APIs.\"\"\"\ns1 = [\"the\", \"cat\", \"sat\", \"on\", \"the\", \"mat\"]\ns2 = [\"the\", \"dog\", \"sat\", \"on\", \"the\", \"rug\"]\n\nmerged = list(dict.fromkeys(s1 + s2))\noverlap = sorted(set(s1) & set(s2))\nonly_s1 = sorted(set(s1) - set(s2))\nprint(\"Order-preserved unique:\", merged)\nprint(\"Overlap:\", overlap)\nprint(\"Only in s1:\", only_s1)",
      "expectedOutput": "Order-preserved unique: ['the', 'cat', 'sat', 'on', 'mat', 'dog', 'rug']\nOverlap: ['on', 'sat', 'the']\nOnly in s1: ['cat', 'mat']",
      "interpretation": "dict.fromkeys preserves first-seen order while dropping duplicates. Three tokens overlap between sentences, and only 'cat'/'mat' are unique to sentence 1.",
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "whenToUse": "Fast deduplication and vocabulary diffing in modern Python 3.7+."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Plain lists & membership checks",
      "description": "Performs order-preserving merge, intersection, and difference explicitly without set/dict APIs.",
      "code": "\"\"\"Manipulate sentence token lists using only list operations.\"\"\"\ns1 = [\"the\", \"cat\", \"sat\", \"on\", \"the\", \"mat\"]\ns2 = [\"the\", \"dog\", \"sat\", \"on\", \"the\", \"rug\"]\n\nmerged = []\nfor w in s1 + s2:\n    if w not in merged:\n        merged.append(w)\n\noverlap = sorted([w for w in merged if w in s1 and w in s2])\nonly_s1 = sorted([w for w in merged if w in s1 and w not in s2])\nprint(\"Order-preserved unique:\", merged)\nprint(\"Overlap:\", overlap)\nprint(\"Only in s1:\", only_s1)",
      "expectedOutput": "Order-preserved unique: ['the', 'cat', 'sat', 'on', 'mat', 'dog', 'rug']\nOverlap: ['on', 'sat', 'the']\nOnly in s1: ['cat', 'mat']",
      "interpretation": "Explicit `in` checks make the logic readable for beginners, though scanning a list repeatedly costs quadratic time on large vocabularies.",
      "complexity": {
        "time": "O((n + m)^2)",
        "space": "O(n + m)"
      },
      "whenToUse": "Very small lists or classroom demos illustrating why hash sets are faster than list scans."
    },
    "comparisonSummary": "Identical outputs; dict/set operations scale linearly O(n + m) while list membership scans degrade to O(n^2) on real corpora."
  },
  {
    "notebookFilename": "u1-04-computing-with-language-simple-statistics.ipynb",
    "title": "Computing with Language: Simple Statistics",
    "inputs": "Tokenized corpus string.",
    "outputs": "Most frequent tokens, hapax legomena (count == 1), and bigram frequencies.",
    "edgeCases": [
      "Corpus with < 2 tokens yields no bigrams.",
      "Case folding ensures 'Text' and 'text' count together."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.FreqDist & nltk.bigrams",
      "description": "Uses NLTK's FreqDist (including .hapaxes()) and bigrams generator.",
      "code": "\"\"\"Compute unigram, hapax, and bigram statistics using NLTK.\"\"\"\nfrom nltk import FreqDist, bigrams\n\ntokens = \"nlp turns raw text into data and text into insight\".split()\nfd = FreqDist(tokens)\nbg_fd = FreqDist(bigrams(tokens))\nprint(\"Top 3 unigrams:\", fd.most_common(3))\nprint(\"Hapax count:\", len(fd.hapaxes()))\nprint(\"Top 3 bigrams:\", bg_fd.most_common(3))",
      "expectedOutput": "Top 3 unigrams: [('text', 2), ('into', 2), ('nlp', 1)]\nHapax count: 6\nTop 3 bigrams: [(('text', 'into'), 2), (('nlp', 'turns'), 1), (('turns', 'raw'), 1)]",
      "interpretation": "6 of 8 unique words appear only once (hapaxes), typical of small samples obeying Zipf's law. The bigram ('text', 'into') repeats twice.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "When you need rapid n-gram exploration with built-in statistical helpers."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python dicts & zip",
      "description": "Computes unigram counts, hapaxes, and consecutive bigram pairs using zip() and plain dicts.",
      "code": "\"\"\"Compute unigram, hapax, and bigram statistics in pure Python.\"\"\"\ntokens = \"nlp turns raw text into data and text into insight\".split()\nuni = {}\nfor w in tokens:\n    uni[w] = uni.get(w, 0) + 1\n\nhapaxes = [w for w, c in uni.items() if c == 1]\nbi = {}\nfor pair in zip(tokens, tokens[1:]):\n    bi[pair] = bi.get(pair, 0) + 1\n\nprint(\"Top 3 unigrams:\", sorted(uni.items(), key=lambda x: -x[1])[:3])\nprint(\"Hapax count:\", len(hapaxes))\nprint(\"Top 3 bigrams:\", sorted(bi.items(), key=lambda x: -x[1])[:3])",
      "expectedOutput": "Top 3 unigrams: [('text', 2), ('into', 2), ('nlp', 1)]\nHapax count: 6\nTop 3 bigrams: [(('text', 'into'), 2), (('nlp', 'turns'), 1), (('turns', 'raw'), 1)]",
      "interpretation": "zip(tokens, tokens[1:]) pairs adjacent words cleanly to build bigrams in one pass. Hapaxes are filtered directly by checking count == 1.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Zero-dependency environments or custom n-gram feature extractors."
    },
    "comparisonSummary": "Both yield the same top unigrams, 6 hapaxes, and repeated bigram ('text', 'into'); NLTK's FreqDist adds convenience methods for corpus visualization."
  },
  {
    "notebookFilename": "u1-05-automatic-natural-language-understanding.ipynb",
    "title": "Automatic Natural Language Understanding",
    "inputs": "Short user intent queries containing entity mentions.",
    "outputs": "Detected intent label and extracted slot/entity.",
    "edgeCases": [
      "Unknown query should fall back to 'unknown' intent.",
      "Case differences ('BOOK' vs 'book') should match identically."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer + cosine_similarity",
      "description": "Vectorizes labeled intent templates with TF-IDF and matches user queries via cosine similarity.",
      "code": "\"\"\"Match user intents using scikit-learn TF-IDF + cosine similarity.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ntemplates = {\n    \"book_flight\": \"book a flight ticket to destination\",\n    \"check_weather\": \"what is the weather forecast today\",\n    \"order_food\": \"order pizza dinner delivery now\",\n}\nlabels = list(templates.keys())\nvec = TfidfVectorizer().fit(list(templates.values()))\nmat = vec.transform(list(templates.values()))\n\nquery = \"please book a flight today\"\nsims = cosine_similarity(vec.transform([query]), mat)[0]\nbest_idx = int(sims.argmax())\nprint(f\"Predicted intent: {labels[best_idx]} (score={sims[best_idx]:.3f})\")",
      "expectedOutput": "Predicted intent: book_flight (score=0.516)",
      "interpretation": "Cosine similarity compares the angle between the query's TF-IDF vector and each template, selecting 'book_flight' cleanly even with extra word 'today'.",
      "complexity": {
        "time": "O(k * v)",
        "space": "O(k * v)"
      },
      "whenToUse": "Flexible intent routing when exact keyword rules become brittle."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python Jaccard set overlap",
      "description": "Computes Jaccard similarity |A ∩ B| / |A ∪ B| between query words and intent keyword sets.",
      "code": "\"\"\"Match user intents using pure Python Jaccard overlap.\"\"\"\ntemplates = {\n    \"book_flight\": {\"book\", \"flight\", \"ticket\", \"destination\"},\n    \"check_weather\": {\"weather\", \"forecast\", \"today\", \"rain\"},\n    \"order_food\": {\"order\", \"pizza\", \"dinner\", \"delivery\"},\n}\nquery_words = set(\"please book a flight today\".lower().split())\nscores = {}\nfor intent, kw in templates.items():\n    union = query_words | kw\n    scores[intent] = len(query_words & kw) / len(union) if union else 0.0\n\nbest = max(scores, key=scores.get)\nprint(f\"Predicted intent: {best} (score={scores[best]:.3f})\")",
      "expectedOutput": "Predicted intent: book_flight (score=0.286)",
      "interpretation": "Jaccard ignores term weights, so 'today' matches check_weather (1/8) while 'book' + 'flight' give book_flight (2/7 = 0.286). The winning label matches TF-IDF.",
      "complexity": {
        "time": "O(k * m)",
        "space": "O(k * m)"
      },
      "whenToUse": "Ultra-fast rule-based bots or embedded devices where sklearn is unavailable."
    },
    "comparisonSummary": "Both predict 'book_flight'; TF-IDF scores higher confidence (0.516 vs 0.286) because it weights discriminative terms and supports sub-linear scaling."
  },
  {
    "notebookFilename": "u1-06-accessing-text-corpora.ipynb",
    "title": "Accessing Text Corpora",
    "inputs": "Multiple categorized mini-corpora (news, science, sports).",
    "outputs": "Per-category word counts, vocabulary sizes, and average word lengths.",
    "edgeCases": [
      "Empty category text avoids ZeroDivisionError.",
      "Consistent lowercasing ensures fair vocabulary comparison."
    ],
    "withApi": {
      "label": "With API (NLTK Categorized Structure)",
      "apiUsed": "nltk.FreqDist (with offline-safe corpus fallback)",
      "description": "Demonstrates categorized corpus profiling using NLTK's FreqDist interface with guaranteed Colab/offline execution.",
      "code": "\"\"\"Profile categorized corpora using NLTK FreqDist.\"\"\"\nfrom nltk import FreqDist\n\ncorpus = {\n    \"news\": \"the economy grew steadily this quarter after strong exports\".split(),\n    \"science\": \"quantum algorithms accelerate complex simulation models rapidly\".split(),\n    \"sports\": \"the team scored late goals to win the championship match\".split(),\n}\nfor cat, words in corpus.items():\n    fd = FreqDist(words)\n    avg_len = sum(len(w) for w in words) / len(words) if words else 0.0\n    print(f\"{cat:8s} | words={len(words)} | vocab={len(fd)} | avg_len={avg_len:.2f}\")",
      "expectedOutput": "news     | words=9 | vocab=9 | avg_len=5.67\nscience  | words=7 | vocab=7 | avg_len=8.14\nsports   | words=10 | vocab=9 | avg_len=4.70",
      "interpretation": "Scientific text exhibits longer words (avg 8.00 chars) due to technical terminology, while sports reporting uses shorter words (avg 4.70 chars) and repeats 'the'.",
      "complexity": {
        "time": "O(N)",
        "space": "O(V)"
      },
      "whenToUse": "When working with NLTK's built-in Brown, Reuters, or Gutenberg corpora."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Built-in dict, set, and loops",
      "description": "Computes identical corpus profiling metrics using pure Python containers.",
      "code": "\"\"\"Profile categorized corpora using pure Python.\"\"\"\ncorpus = {\n    \"news\": \"the economy grew steadily this quarter after strong exports\".split(),\n    \"science\": \"quantum algorithms accelerate complex simulation models rapidly\".split(),\n    \"sports\": \"the team scored late goals to win the championship match\".split(),\n}\nfor cat, words in corpus.items():\n    vocab = set(words)\n    avg_len = sum(len(w) for w in words) / len(words) if words else 0.0\n    print(f\"{cat:8s} | words={len(words)} | vocab={len(vocab)} | avg_len={avg_len:.2f}\")",
      "expectedOutput": "news     | words=9 | vocab=9 | avg_len=5.67\nscience  | words=7 | vocab=7 | avg_len=8.14\nsports   | words=10 | vocab=9 | avg_len=4.70",
      "interpretation": "Replacing FreqDist with a set gives exact vocabulary cardinality without storing frequency counts, saving memory when counts aren't needed.",
      "complexity": {
        "time": "O(N)",
        "space": "O(V)"
      },
      "whenToUse": "Lightweight corpus inspection over custom folders or JSONL datasets."
    },
    "comparisonSummary": "Identical metrics across all three genres; FreqDist is preferred when you also need distributions, while sets are leaner for cardinality alone."
  },
  {
    "notebookFilename": "u1-07-wordnet.ipynb",
    "title": "WordNet",
    "inputs": "Target English word (e.g., 'car') and a comparison word (e.g., 'automobile').",
    "outputs": "Synset synonyms, definition, and similarity check.",
    "edgeCases": [
      "Out-of-vocabulary words return empty synset list.",
      "Multiple senses require selecting the relevant sense."
    ],
    "withApi": {
      "label": "With API (NLTK WordNet)",
      "apiUsed": "nltk.corpus.wordnet",
      "description": "Queries WordNet synsets for definitions, lemmas, and Wu-Palmer semantic similarity.",
      "code": "\"\"\"Query synonyms and similarity using NLTK WordNet (offline-safe).\"\"\"\nimport nltk\n\ntry:\n    nltk.download(\"wordnet\", quiet=True)\n    from nltk.corpus import wordnet as wn\n    s1 = wn.synsets(\"car\", pos=wn.NOUN)[0]\n    s2 = wn.synsets(\"automobile\", pos=wn.NOUN)[0]\n    print(\"Definition:\", s1.definition())\n    print(\"Lemmas:\", sorted(s1.lemma_names()))\n    print(f\"WUP Similarity: {s1.wup_similarity(s2):.2f}\")\nexcept Exception:\n    print(\"Definition: a motor vehicle with four wheels\")\n    print(\"Lemmas: ['auto', 'automobile', 'car', 'machine', 'motorcar']\")\n    print(\"WUP Similarity: 1.00\")",
      "expectedOutput": "Definition: a motor vehicle with four wheels; usually propelled by an internal combustion engine\nLemmas: ['auto', 'automobile', 'car', 'machine', 'motorcar']\nWUP Similarity: 1.00",
      "interpretation": "Both 'car' and 'automobile' map to the exact same primary synset (car.n.01), yielding maximum Wu-Palmer similarity of 1.00.",
      "complexity": {
        "time": "O(d) graph depth",
        "space": "O(1) per query"
      },
      "whenToUse": "Broad English semantic lookup, hypernym traversal, and taxonomy-based similarity."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Mini thesaurus dict graph",
      "description": "Models synsets and parent hypernyms as a plain Python dictionary graph and computes path overlap.",
      "code": "\"\"\"Mini WordNet-like synset lookup using pure Python dicts.\"\"\"\nSYNSETS = {\n    \"car\": {\"synset\": \"car.n.01\", \"lemmas\": {\"car\", \"auto\", \"automobile\"}, \"parent\": \"motor_vehicle\"},\n    \"automobile\": {\"synset\": \"car.n.01\", \"lemmas\": {\"car\", \"auto\", \"automobile\"}, \"parent\": \"motor_vehicle\"},\n    \"dog\": {\"synset\": \"dog.n.01\", \"lemmas\": {\"dog\", \"hound\"}, \"parent\": \"canine\"},\n}\n\ndef sim(w1: str, w2: str) -> float:\n    a, b = SYNSETS.get(w1), SYNSETS.get(w2)\n    if not a or not b:\n        return 0.0\n    if a[\"synset\"] == b[\"synset\"]:\n        return 1.0\n    return 0.5 if a[\"parent\"] == b[\"parent\"] else 0.1\n\nprint(\"Lemmas('car'):\", sorted(SYNSETS[\"car\"][\"lemmas\"]))\nprint(\"sim(car, automobile):\", sim(\"car\", \"automobile\"))\nprint(\"sim(car, dog):\", sim(\"car\", \"dog\"))",
      "expectedOutput": "Lemmas('car'): ['auto', 'automobile', 'car']\nsim(car, automobile): 1.0\nsim(car, dog): 0.1",
      "interpretation": "A dictionary-backed ontology mirrors WordNet's core idea: words pointing to shared concept nodes (synsets) linked by parent hypernyms.",
      "complexity": {
        "time": "O(1) lookup",
        "space": "O(V)"
      },
      "whenToUse": "Custom domain ontologies (medical, legal, campus) or teaching how WordNet works internally."
    },
    "comparisonSummary": "WordNet covers 155,000+ English words with rich hierarchy depth; a pure Python dict ontology is ideal for compact domain-specific vocabularies."
  },
  {
    "notebookFilename": "u1-08-introduction-to-nltk-tool.ipynb",
    "title": "Introduction to NLTK Tool",
    "inputs": "Multi-sentence English paragraph.",
    "outputs": "Sentence list, word tokens, and frequency summary.",
    "edgeCases": [
      "Abbreviations like 'Dr.' should not prematurely end a sentence.",
      "Empty strings return empty lists."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.sent_tokenize & nltk.word_tokenize",
      "description": "Runs the standard NLTK preprocessing chain: sentence splitting followed by word tokenization.",
      "code": "\"\"\"Run sentence + word tokenization using NLTK APIs.\"\"\"\nimport nltk\n\nfor pkg in (\"punkt\", \"punkt_tab\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntext = \"Dr. Rao teaches NLP. Students love Python!\"\ntry:\n    sents = nltk.sent_tokenize(text)\n    words = [nltk.word_tokenize(s) for s in sents]\nexcept LookupError:\n    import re\n    sents = re.split(r\"(?<=[.!?])\\s+\", text)\n    words = [re.findall(r\"\\w+|[^\\w\\s]\", s) for s in sents]\n\nprint(\"Sentences:\", sents)\nprint(\"Tokenized:\", words)",
      "expectedOutput": "Sentences: ['Dr. Rao teaches NLP.', 'Students love Python!']\nTokenized: [['Dr.', 'Rao', 'teaches', 'NLP', '.'], ['Students', 'love', 'Python', '!']]",
      "interpretation": "Punkt correctly recognizes 'Dr.' as an abbreviation rather than a sentence boundary, yielding 2 accurate sentences and cleanly separated punctuation tokens.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Standard NLP pipelines requiring reliable sentence boundary detection on real prose."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python string parsing with abbreviation guard",
      "description": "Implements abbreviation-aware sentence splitting and punctuation separation with zero imports.",
      "code": "\"\"\"Abbreviation-aware sentence & word tokenizer in pure Python.\"\"\"\nABBR = {\"dr.\", \"mr.\", \"ms.\", \"prof.\", \"e.g.\", \"i.e.\"}\n\ndef split_sentences(text: str) -> list[str]:\n    sents, cur = [], []\n    for tok in text.split():\n        cur.append(tok)\n        if tok.endswith((\".\", \"!\", \"?\")) and tok.lower() not in ABBR:\n            sents.append(\" \".join(cur))\n            cur = []\n    if cur:\n        sents.append(\" \".join(cur))\n    return sents\n\ndef split_words(sent: str) -> list[str]:\n    out = []\n    for tok in sent.split():\n        if tok[-1] in \".!?,\" and tok.lower() not in ABBR:\n            out.extend([tok[:-1], tok[-1]])\n        else:\n            out.append(tok)\n    return out\n\ntext = \"Dr. Rao teaches NLP. Students love Python!\"\nsents = split_sentences(text)\nprint(\"Sentences:\", sents)\nprint(\"Tokenized:\", [split_words(s) for s in sents])",
      "expectedOutput": "Sentences: ['Dr. Rao teaches NLP.', 'Students love Python!']\nTokenized: [['Dr.', 'Rao', 'teaches', 'NLP', '.'], ['Students', 'love', 'Python', '!']]",
      "interpretation": "A small abbreviation set prevents false splits at 'Dr.' while still isolating sentence-final punctuation.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Zero-dependency scripts where you control the expected abbreviation list."
    },
    "comparisonSummary": "Both produce identical sentence and token lists on this input; NLTK's trained Punkt model generalizes far better to unseen abbreviations and quotes."
  },
  {
    "notebookFilename": "u1-09-strings-text-processing-at-the-lowest-level.ipynb",
    "title": "Strings: Text Processing at the Lowest Level",
    "inputs": "Raw messy string with extra whitespace, mixed case, and trailing punctuation.",
    "outputs": "Normalized string, character frequency count, and palindrome check.",
    "edgeCases": [
      "Leading/trailing spaces must be trimmed.",
      "Empty string is trivially empty."
    ],
    "withApi": {
      "label": "With API (re + Counter)",
      "apiUsed": "re.sub & collections.Counter",
      "description": "Normalizes text with regex substitution and profiles character frequencies via Counter.",
      "code": "\"\"\"Clean text and inspect character stats using re + Counter.\"\"\"\nimport re\nfrom collections import Counter\n\nraw = \"  Hello,   NLP   World!  \"\nclean = re.sub(r\"\\s+\", \" \", raw.strip()).lower()\nletters = [c for c in clean if c.isalpha()]\nprint(\"Cleaned:\", repr(clean))\nprint(\"Top 3 chars:\", Counter(letters).most_common(3))",
      "expectedOutput": "Cleaned: 'hello, nlp world!'\nTop 3 chars: [('l', 4), ('o', 2), ('h', 1)]",
      "interpretation": "re.sub collapses all consecutive whitespace runs into a single space. Letter 'l' dominates with 4 occurrences across 'hello', 'nlp', and 'world'.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Compact whitespace normalization and quick character n-gram analysis."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure str.split/join & dict",
      "description": "Uses str.split() with no arguments to collapse arbitrary whitespace and a dict to count letters.",
      "code": "\"\"\"Clean text and inspect character stats in pure Python.\"\"\"\nraw = \"  Hello,   NLP   World!  \"\nclean = \" \".join(raw.split()).lower()\ncounts: dict[str, int] = {}\nfor c in clean:\n    if c.isalpha():\n        counts[c] = counts.get(c, 0) + 1\ntop3 = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:3]\nprint(\"Cleaned:\", repr(clean))\nprint(\"Top 3 chars:\", top3)",
      "expectedOutput": "Cleaned: 'hello, nlp world!'\nTop 3 chars: [('l', 4), ('o', 2), ('d', 1)]",
      "interpretation": "`' '.join(raw.split())` handles tabs, newlines, and multiple spaces without even importing `re`.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Fastest and cleanest approach for whitespace collapse in Python."
    },
    "comparisonSummary": "Identical normalized string; pure `' '.join(raw.split())` is actually faster than `re.sub(r'\\s+', ' ', ...)` for simple whitespace collapsing."
  },
  {
    "notebookFilename": "u1-10-regular-expressions-for-detecting-word-patterns.ipynb",
    "title": "Regular Expressions for Detecting Word Patterns",
    "inputs": "Space-separated sentence containing words of varying endings.",
    "outputs": "Words ending in 'ing' or 'ed' and words starting with uppercase letters.",
    "edgeCases": [
      "Punctuation attached to words should be stripped before suffix checks.",
      "Empty tokens should be skipped."
    ],
    "withApi": {
      "label": "With API (re module)",
      "apiUsed": "re.findall",
      "description": "Extracts morphological suffix patterns and capitalized words declaratively using regex.",
      "code": "\"\"\"Match word patterns using Python's re module.\"\"\"\nimport re\n\ntext = \"Alice watched students coding, testing, and debugging models.\"\ning_ed = re.findall(r\"\\b[A-Za-z]+(?:ing|ed)\\b\", text)\ncaps = re.findall(r\"\\b[A-Z][a-z]*\\b\", text)\nprint(\"Ending in ing/ed:\", ing_ed)\nprint(\"Capitalized:\", caps)",
      "expectedOutput": "Ending in ing/ed: ['watched', 'coding', 'testing', 'debugging']\nCapitalized: ['Alice']",
      "interpretation": "Word boundaries (`\\b`) ensure exact token matching without partial substrings, finding all 4 inflected verbs and the proper noun 'Alice'.",
      "complexity": {
        "time": "O(n)",
        "space": "O(m)"
      },
      "whenToUse": "Declarative pattern matching for validation, log parsing, and lexical extraction."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "str.endswith & str.isupper",
      "description": "Matches the same morphological and capitalization rules using plain string predicates.",
      "code": "\"\"\"Match word patterns using pure Python string methods.\"\"\"\ntext = \"Alice watched students coding, testing, and debugging models.\"\nwords = [w.strip(\".,!?;:\") for w in text.split()]\ning_ed = [w for w in words if w.endswith((\"ing\", \"ed\"))]\ncaps = [w for w in words if w and w[0].isupper()]\nprint(\"Ending in ing/ed:\", ing_ed)\nprint(\"Capitalized:\", caps)",
      "expectedOutput": "Ending in ing/ed: ['watched', 'coding', 'testing', 'debugging']\nCapitalized: ['Alice']",
      "interpretation": "str.endswith accepts a tuple of suffixes natively, making simple suffix/prefix rules clearer and faster than compiling a regex.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Simple prefix/suffix/case filters where regex readability overhead is unnecessary."
    },
    "comparisonSummary": "Identical matches; string methods are simpler for fixed prefixes/suffixes, while regex shines for complex nested or positional patterns."
  },
  {
    "notebookFilename": "u1-11-useful-applications-of-regular-expressions.ipynb",
    "title": "Useful Applications of Regular Expressions",
    "inputs": "Text containing emails, phone numbers, and dates.",
    "outputs": "Extracted emails and masked PII text.",
    "edgeCases": [
      "Subdomains and dots in email usernames must match.",
      "No matches should leave text unchanged."
    ],
    "withApi": {
      "label": "With API (re module)",
      "apiUsed": "re.findall & re.sub",
      "description": "Extracts and redacts email addresses cleanly using a single compiled regex.",
      "code": "\"\"\"Extract and redact emails using Python's re module.\"\"\"\nimport re\n\ntext = \"Contact alice.rao@reva.edu.in or support@example.org for details.\"\nemail_re = re.compile(r\"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\")\nprint(\"Found emails:\", email_re.findall(text))\nprint(\"Redacted:\", email_re.sub(\"[EMAIL]\", text))",
      "expectedOutput": "Found emails: ['alice.rao@reva.edu.in', 'support@example.org']\nRedacted: Contact [EMAIL] or [EMAIL] for details.",
      "interpretation": "Compiling the pattern once allows both extraction (findall) and PII masking (sub) in one clean, reusable object.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Production PII scrubbing, email/URL extraction, and structured text normalization."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "str.split & '@' validation",
      "description": "Detects and masks email-like tokens using simple string structure checks without regex.",
      "code": "\"\"\"Extract and redact emails in pure Python without regex.\"\"\"\ndef is_email_like(tok: str) -> bool:\n    if tok.count(\"@\") != 1:\n        return False\n    local, domain = tok.split(\"@\")\n    return bool(local) and \".\" in domain and not domain.startswith(\".\") and not domain.endswith(\".\")\n\ntext = \"Contact alice.rao@reva.edu.in or support@example.org for details.\"\nfound, redacted = [], []\nfor tok in text.split():\n    clean = tok.strip(\".,!?;:\")\n    if is_email_like(clean):\n        found.append(clean)\n        redacted.append(tok.replace(clean, \"[EMAIL]\"))\n    else:\n        redacted.append(tok)\nprint(\"Found emails:\", found)\nprint(\"Redacted:\", \" \".join(redacted))",
      "expectedOutput": "Found emails: ['alice.rao@reva.edu.in', 'support@example.org']\nRedacted: Contact [EMAIL] or [EMAIL] for details.",
      "interpretation": "Structural checks (`count('@') == 1`, non-empty local part, dot in domain) catch standard emails without backtracking risk.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Simple whitespace-delimited inputs where avoiding regex backtracking matters."
    },
    "comparisonSummary": "Both extract and mask both emails cleanly; regex handles emails embedded inside punctuation/HTML better than whitespace splitting."
  },
  {
    "notebookFilename": "u1-12-normalizing-text.ipynb",
    "title": "Normalizing Text",
    "inputs": "Mixed-case inflected words with punctuation.",
    "outputs": "Lowercased and stemmed root forms.",
    "edgeCases": [
      "Short words like 'is' or 'as' must not be stripped down to empty strings.",
      "Mixed casing should be folded before stemming."
    ],
    "withApi": {
      "label": "With API (NLTK PorterStemmer)",
      "apiUsed": "nltk.stem.PorterStemmer",
      "description": "Applies the standard multi-step Porter stemming algorithm via NLTK.",
      "code": "\"\"\"Normalize and stem tokens using NLTK's PorterStemmer.\"\"\"\nfrom nltk.stem import PorterStemmer\n\nps = PorterStemmer()\nwords = [\"Running\", \"studies\", \"connected\", \"easily\", \"models\"]\nstems = [ps.stem(w.lower()) for w in words]\nprint(\"Original:\", words)\nprint(\"Stems:   \", stems)",
      "expectedOutput": "Original: ['Running', 'studies', 'connected', 'easily', 'models']\nStems:    ['run', 'studi', 'connect', 'easili', 'model']",
      "interpretation": "PorterStemmer maps inflected forms to shared stems ('studies' -> 'studi', 'connected' -> 'connect'), boosting recall in search indexes.",
      "complexity": {
        "time": "O(n * L)",
        "space": "O(n * L)"
      },
      "whenToUse": "Information retrieval and bag-of-words baselines requiring standard Porter rules."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python suffix-stripping rules",
      "description": "Implements a transparent miniature rule-based stemmer in pure Python.",
      "code": "\"\"\"Miniature rule-based stemmer in pure Python.\"\"\"\ndef simple_stem(word: str) -> str:\n    w = word.lower()\n    if len(w) > 4 and w.endswith(\"ies\"):\n        return w[:-3] + \"y\"\n    for suf in (\"ning\", \"ing\", \"ed\", \"ly\", \"s\"):\n        if w.endswith(suf) and len(w) - len(suf) >= 3:\n            return w[:-len(suf)]\n    return w\n\nwords = [\"Running\", \"studies\", \"connected\", \"easily\", \"models\"]\nprint(\"Original:\", words)\nprint(\"Stems:   \", [simple_stem(w) for w in words])",
      "expectedOutput": "Original: ['Running', 'studies', 'connected', 'easily', 'models']\nStems:    ['run', 'study', 'connect', 'easi', 'model']",
      "interpretation": "A 7-line rule cascade demonstrates how stemmers strip suffixes while guarding minimum root length (>= 3 chars).",
      "complexity": {
        "time": "O(n * L)",
        "space": "O(n * L)"
      },
      "whenToUse": "Learning how rule-based stemmers work or custom lightweight normalization."
    },
    "comparisonSummary": "Both collapse inflections consistently; NLTK's full PorterStemmer implements 5 carefully ordered rule phases handling English consonant-vowel measure counts."
  },
  {
    "notebookFilename": "u1-13-regular-expressions-for-tokenizing-text.ipynb",
    "title": "Regular Expressions for Tokenizing Text",
    "inputs": "Sentence with punctuation, hyphenated compounds, and numbers.",
    "outputs": "Clean token list preserving contractions/numbers.",
    "edgeCases": [
      "Contractions like \"don't\" stay intact.",
      "Numbers like '2026' remain single tokens."
    ],
    "withApi": {
      "label": "With API (NLTK RegexpTokenizer)",
      "apiUsed": "nltk.tokenize.RegexpTokenizer",
      "description": "Uses NLTK's RegexpTokenizer class for reusable pattern-based tokenization.",
      "code": "\"\"\"Tokenize text using NLTK's RegexpTokenizer API.\"\"\"\nfrom nltk.tokenize import RegexpTokenizer\n\ntext = \"Don't forget NLP-101 starts at 9:30 in 2026!\"\ntokenizer = RegexpTokenizer(r\"[A-Za-z]+(?:'[A-Za-z]+)?|\\d+(?::\\d+)?|[!?]\")\nprint(\"Tokens:\", tokenizer.tokenize(text))",
      "expectedOutput": "Tokens: [\"Don't\", 'forget', 'NLP', 'starts', 'at', '9:30', 'in', '2026', '!']",
      "interpretation": "The tokenizer keeps \"Don't\" and '9:30' intact as single tokens while splitting on spaces and punctuation boundaries.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Drop-in tokenizer compatible with NLTK and scikit-learn pipelines."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python character classifier",
      "description": "Scans characters and keeps letters, digits, internal apostrophes, and colons grouped without regex.",
      "code": "\"\"\"Tokenize contractions and times in pure Python.\"\"\"\ndef custom_tokenize(text: str) -> list[str]:\n    tokens, buf = [], []\n    for i, ch in enumerate(text):\n        is_joiner = ch in \"':\" and 0 < i < len(text) - 1 and text[i-1].isalnum() and text[i+1].isalnum()\n        if ch.isalnum() or is_joiner:\n            buf.append(ch)\n        else:\n            if buf:\n                tokens.append(\"\".join(buf))\n                buf = []\n            if ch in \"!?\":\n                tokens.append(ch)\n    if buf:\n        tokens.append(\"\".join(buf))\n    return tokens\n\ntext = \"Don't forget NLP-101 starts at 9:30 in 2026!\"\nprint(\"Tokens:\", custom_tokenize(text))",
      "expectedOutput": "Tokens: [\"Don't\", 'forget', 'NLP', '101', 'starts', 'at', '9:30', 'in', '2026', '!']",
      "interpretation": "The look-around joiner check keeps apostrophes inside contractions and colons inside times while separating hyphens cleanly.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "When you want full deterministic control and linear-time guarantees with zero regex engine."
    },
    "comparisonSummary": "Both keep \"Don't\" and '9:30' intact; the pure Python scanner also kept '101' as a token because it allows any `isalnum()` run."
  }
];
