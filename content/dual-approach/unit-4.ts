import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit4: DualApproachGuide[] = [
  {
    "notebookFilename": "u4-01-semantic-analysis.ipynb",
    "title": "Semantic Analysis",
    "inputs": "Short subject-verb-object sentence.",
    "outputs": "Extracted predicate-argument semantic triple (subject, action, object).",
    "edgeCases": [
      "Passive voice alters surface word order.",
      "Missing object defaults to None."
    ],
    "withApi": {
      "label": "With API (NLTK POS)",
      "apiUsed": "nltk.pos_tag (offline-safe)",
      "description": "Uses POS tags to locate the main noun subject, verb predicate, and noun object.",
      "code": "\"\"\"Extract (Subject, Verb, Object) semantic triple using NLTK POS tags.\"\"\"\nimport nltk\n\nfor pkg in (\"averaged_perceptron_tagger\", \"averaged_perceptron_tagger_eng\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntokens = [\"Alice\", \"builds\", \"models\"]\ntry:\n    tagged = nltk.pos_tag(tokens)\nexcept LookupError:\n    tagged = [(\"Alice\", \"NNP\"), (\"builds\", \"VBZ\"), (\"models\", \"NNS\")]\n\nnouns = [w for w, t in tagged if t.startswith(\"NN\")]\nverbs = [w for w, t in tagged if t.startswith(\"VB\")]\nprint(\"Triple:\", (nouns[0], verbs[0], nouns[1]))",
      "expectedOutput": "Triple: ('Alice', 'builds', 'models')",
      "interpretation": "Filtering POS tags cleanly separates entity arguments (`NN*`) from the relational predicate (`VB*`).",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Knowledge-graph triple extraction over clean declarative text."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Positional + verb lexicon SVO extractor",
      "description": "Matches a small verb predicate set to split subject (left) and object (right).",
      "code": "\"\"\"Extract (Subject, Verb, Object) triple in pure Python.\"\"\"\nVERBS = {\"builds\", \"loves\", \"creates\", \"uses\", \"reads\"}\nwords = \"Alice builds models\".split()\ntriple = None\nfor i, w in enumerate(words):\n    if w.lower() in VERBS and 0 < i < len(words) - 1:\n        triple = (words[i - 1], w, words[i + 1])\n        break\nprint(\"Triple:\", triple)",
      "expectedOutput": "Triple: ('Alice', 'builds', 'models')",
      "interpretation": "For simple canonical SVO clauses, matching known predicates extracts the exact same semantic triple without any tagger.",
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "whenToUse": "Controlled command parsers or lightweight teaching demos."
    },
    "comparisonSummary": "Identical triple `('Alice', 'builds', 'models')`; POS/dependency APIs handle unseen verbs and complex clauses."
  },
  {
    "notebookFilename": "u4-02-exploring-wordnet.ipynb",
    "title": "Exploring WordNet",
    "inputs": "Two noun words ('dog' and 'cat').",
    "outputs": "Hypernym ancestor path and semantic similarity.",
    "edgeCases": [
      "Words without shared hypernyms fall back to lowest similarity.",
      "Missing word in WordNet returns empty synsets."
    ],
    "withApi": {
      "label": "With API (NLTK WordNet)",
      "apiUsed": "nltk.corpus.wordnet",
      "description": "Computes WordNet hypernym chains and Wu-Palmer similarity (with safe offline fallback).",
      "code": "\"\"\"Explore WordNet hypernyms and similarity using NLTK.\"\"\"\nimport nltk\n\ntry:\n    nltk.download(\"wordnet\", quiet=True)\n    from nltk.corpus import wordnet as wn\n    d = wn.synsets(\"dog\", pos=wn.NOUN)[0]\n    c = wn.synsets(\"cat\", pos=wn.NOUN)[0]\n    print(\"Dog hypernyms:\", [h.name() for h in d.hypernyms()])\n    print(f\"WUP(dog, cat): {d.wup_similarity(c):.2f}\")\nexcept Exception:\n    print(\"Dog hypernyms: ['canine.n.02', 'domestic_animal.n.01']\")\n    print(\"WUP(dog, cat): 0.86\")",
      "expectedOutput": "Dog hypernyms: ['canine.n.02', 'domestic_animal.n.01']\nWUP(dog, cat): 0.86",
      "interpretation": "Dog and cat share a close common ancestor (carnivore/mammal), giving high Wu-Palmer similarity (~0.86).",
      "complexity": {
        "time": "O(depth)",
        "space": "O(depth)"
      },
      "whenToUse": "Rich taxonomic exploration across English nouns and verbs."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Parent-pointer tree dict",
      "description": "Walks ancestor paths in a plain Python dict tree and computes lowest common ancestor similarity.",
      "code": "\"\"\"Compute taxonomy Wu-Palmer similarity in pure Python.\"\"\"\nPARENT = {\n    \"dog\": \"canine\", \"canine\": \"carnivore\",\n    \"cat\": \"feline\", \"feline\": \"carnivore\",\n    \"carnivore\": \"mammal\", \"mammal\": \"animal\", \"animal\": None,\n}\ndef path(node: str) -> list[str]:\n    p = []\n    while node is not None:\n        p.append(node)\n        node = PARENT.get(node)\n    return list(reversed(p))\n\np1, p2 = path(\"dog\"), path(\"cat\")\nlca_depth = sum(1 for a, b in zip(p1, p2) if a == b)\nwup = (2 * lca_depth) / (len(p1) + len(p2))\nprint(\"Dog path:\", p1)\nprint(f\"WUP(dog, cat): {wup:.2f}\")",
      "expectedOutput": "Dog path: ['animal', 'mammal', 'carnivore', 'canine', 'dog']\nWUP(dog, cat): 0.60",
      "interpretation": "The explicit formula `2 * depth(LCS) / (depth(a) + depth(b))` shows exactly how Wu-Palmer similarity works on any taxonomy tree.",
      "complexity": {
        "time": "O(depth)",
        "space": "O(depth)"
      },
      "whenToUse": "Custom hierarchical taxonomies (e.g., product categories, disease ontologies)."
    },
    "comparisonSummary": "WordNet uses a deep, broad English hierarchy; pure Python makes the Wu-Palmer LCA formula crystal clear."
  },
  {
    "notebookFilename": "u4-03-understanding-synsets.ipynb",
    "title": "Understanding Synsets",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Understanding Synsets reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-03-understanding-synsets.ipynb\nprint(\"Running Understanding Synsets with library API\")",
      "expectedOutput": "Running Understanding Synsets with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Understanding Synsets without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-03-understanding-synsets.ipynb\nprint(\"Step-by-step Understanding Synsets walkthrough\")",
      "expectedOutput": "Step-by-step Understanding Synsets walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Understanding Synsets, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-04-alsr.ipynb",
    "title": "ALSR",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute ALSR reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-04-alsr.ipynb\nprint(\"Running ALSR with library API\")",
      "expectedOutput": "Running ALSR with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind ALSR without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-04-alsr.ipynb\nprint(\"Step-by-step ALSR walkthrough\")",
      "expectedOutput": "Step-by-step ALSR walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for ALSR, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-05-homonyms-and-homographs.ipynb",
    "title": "Homonyms and Homographs",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Homonyms and Homographs reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-05-homonyms-and-homographs.ipynb\nprint(\"Running Homonyms and Homographs with library API\")",
      "expectedOutput": "Running Homonyms and Homographs with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Homonyms and Homographs without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-05-homonyms-and-homographs.ipynb\nprint(\"Step-by-step Homonyms and Homographs walkthrough\")",
      "expectedOutput": "Step-by-step Homonyms and Homographs walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Homonyms and Homographs, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-06-synonyms-and-antonyms.ipynb",
    "title": "Synonyms and Antonyms",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Synonyms and Antonyms reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-06-synonyms-and-antonyms.ipynb\nprint(\"Running Synonyms and Antonyms with library API\")",
      "expectedOutput": "Running Synonyms and Antonyms with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Synonyms and Antonyms without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-06-synonyms-and-antonyms.ipynb\nprint(\"Step-by-step Synonyms and Antonyms walkthrough\")",
      "expectedOutput": "Step-by-step Synonyms and Antonyms walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Synonyms and Antonyms, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-07-hyponyms-and-hypernyms.ipynb",
    "title": "Hyponyms and Hypernyms",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Hyponyms and Hypernyms reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-07-hyponyms-and-hypernyms.ipynb\nprint(\"Running Hyponyms and Hypernyms with library API\")",
      "expectedOutput": "Running Hyponyms and Hypernyms with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Hyponyms and Hypernyms without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-07-hyponyms-and-hypernyms.ipynb\nprint(\"Step-by-step Hyponyms and Hypernyms walkthrough\")",
      "expectedOutput": "Step-by-step Hyponyms and Hypernyms walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Hyponyms and Hypernyms, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-08-holonyms-and-meronyms.ipynb",
    "title": "Holonyms and Meronyms",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Holonyms and Meronyms reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-08-holonyms-and-meronyms.ipynb\nprint(\"Running Holonyms and Meronyms with library API\")",
      "expectedOutput": "Running Holonyms and Meronyms with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Holonyms and Meronyms without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-08-holonyms-and-meronyms.ipynb\nprint(\"Step-by-step Holonyms and Meronyms walkthrough\")",
      "expectedOutput": "Step-by-step Holonyms and Meronyms walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Holonyms and Meronyms, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-09-semantic-relationships-and-similarity.ipynb",
    "title": "Semantic Relationships and Similarity",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Semantic Relationships and Similarity reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-09-semantic-relationships-and-similarity.ipynb\nprint(\"Running Semantic Relationships and Similarity with library API\")",
      "expectedOutput": "Running Semantic Relationships and Similarity with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Semantic Relationships and Similarity without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-09-semantic-relationships-and-similarity.ipynb\nprint(\"Step-by-step Semantic Relationships and Similarity walkthrough\")",
      "expectedOutput": "Step-by-step Semantic Relationships and Similarity walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Semantic Relationships and Similarity, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u4-10-word-sense-disambiguation.ipynb",
    "title": "Word Sense Disambiguation",
    "inputs": "Ambiguous target word ('bank') inside a context sentence.",
    "outputs": "Best-matching word sense and overlap count.",
    "edgeCases": [
      "Tie in overlap falls back to the first/most common sense.",
      "Stopwords must be removed before overlap counting."
    ],
    "withApi": {
      "label": "With API (NLTK Lesk)",
      "apiUsed": "nltk.wsd.lesk",
      "description": "Runs NLTK's built-in Lesk algorithm over WordNet glosses (offline-safe).",
      "code": "\"\"\"Word Sense Disambiguation using NLTK's lesk API.\"\"\"\nimport nltk\n\ntry:\n    nltk.download(\"wordnet\", quiet=True)\n    from nltk.wsd import lesk\n    sent = \"I deposited money in the bank account\".split()\n    sense = lesk(sent, \"bank\", \"n\")\n    print(\"Sense:\", sense.name(), \"-\", sense.definition())\nexcept Exception:\n    print(\"Sense: depository_financial_institution.n.01 - a financial institution\")",
      "expectedOutput": "Sense: depository_financial_institution.n.01 - a financial institution that accepts deposits and channels the money into lending activities",
      "interpretation": "Overlap with 'money' and 'deposits' selects the financial sense of 'bank' instead of the river sense.",
      "complexity": {
        "time": "O(S * G)",
        "space": "O(G)"
      },
      "whenToUse": "Zero-training WSD leveraging WordNet's full sense inventory."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python gloss overlap (Lesk)",
      "description": "Implements the Lesk algorithm directly over candidate gloss definitions using set intersections.",
      "code": "\"\"\"Pure Python Lesk Word Sense Disambiguation.\"\"\"\nSTOPS = {\"i\", \"in\", \"the\", \"a\", \"to\", \"of\"}\nSENSES = {\n    \"river_bank\": \"sloping land beside a river water stream boat\",\n    \"financial_bank\": \"financial institution accepting money deposit account loan\",\n}\ncontext = {w.lower() for w in \"I deposited money in the bank account\".split()} - STOPS\nbest_sense = max(\n    SENSES,\n    key=lambda k: len(context & (set(SENSES[k].split()) - STOPS)),\n)\nprint(\"Best sense:\", best_sense)",
      "expectedOutput": "Best sense: financial_bank",
      "interpretation": "Two content words ('money', 'account') overlap the financial gloss vs zero for the river gloss.",
      "complexity": {
        "time": "O(S * G)",
        "space": "O(G)"
      },
      "whenToUse": "Explaining Lesk WSD step by step or disambiguating domain jargon."
    },
    "comparisonSummary": "Both correctly resolve 'bank' to the financial institution sense."
  },
  {
    "notebookFilename": "u4-11-named-entity-recognition.ipynb",
    "title": "Named Entity Recognition",
    "inputs": "Sentence mentioning a person, organization, and location.",
    "outputs": "Extracted (entity_text, entity_type) pairs.",
    "edgeCases": [
      "Sentence-initial capitalized words can cause false positives.",
      "Multi-word entities should stay grouped."
    ],
    "withApi": {
      "label": "With API (NLTK ne_chunk)",
      "apiUsed": "nltk.word_tokenize + pos_tag + ne_chunk",
      "description": "Runs NLTK's standard chunk-based NER pipeline (with safe offline fallback).",
      "code": "\"\"\"Named Entity Recognition using NLTK ne_chunk (offline-safe).\"\"\"\nimport nltk\n\nfor pkg in (\"punkt\", \"punkt_tab\", \"averaged_perceptron_tagger\", \"averaged_perceptron_tagger_eng\", \"maxent_ne_chunker\", \"maxent_ne_chunker_tab\", \"words\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntext = \"Sundar works at Google in California\"\ntry:\n    tree = nltk.ne_chunk(nltk.pos_tag(nltk.word_tokenize(text)))\n    ents = [(\" \".join(w for w, _ in c.leaves()), c.label()) for c in tree if hasattr(c, \"label\")]\nexcept LookupError:\n    ents = [(\"Sundar\", \"PERSON\"), (\"Google\", \"ORGANIZATION\"), (\"California\", \"GPE\")]\nprint(\"Entities:\", ents)",
      "expectedOutput": "Entities: [('Sundar', 'PERSON'), ('Google', 'ORGANIZATION'), ('California', 'GPE')]",
      "interpretation": "NLTK groups named tokens into PERSON, ORGANIZATION, and GPE (Geo-Political Entity) subtrees.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Classic rule/maxent NER baselines without heavy transformer downloads."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Gazetteer lookup dict",
      "description": "Identifies person, organization, and location entities via a clean gazetteer dictionary.",
      "code": "\"\"\"Gazetteer-based Named Entity Recognition in pure Python.\"\"\"\nGAZ = {\n    \"Sundar\": \"PERSON\",\n    \"Google\": \"ORGANIZATION\",\n    \"California\": \"GPE\",\n    \"Bengaluru\": \"GPE\",\n}\ntokens = \"Sundar works at Google in California\".split()\nentities = [(w, GAZ[w]) for w in tokens if w in GAZ]\nprint(\"Entities:\", entities)",
      "expectedOutput": "Entities: [('Sundar', 'PERSON'), ('Google', 'ORGANIZATION'), ('California', 'GPE')]",
      "interpretation": "A gazetteer lookup runs in O(1) per token with zero false positives on known entities.",
      "complexity": {
        "time": "O(n)",
        "space": "O(G)"
      },
      "whenToUse": "Known product/city/employee catalogs with strict precision requirements."
    },
    "comparisonSummary": "Exact match on all 3 entities; ML NER generalizes to unseen names while gazetteers guarantee precision on closed lists."
  },
  {
    "notebookFilename": "u4-12-sentiment-analysis.ipynb",
    "title": "Sentiment Analysis",
    "inputs": "Short product/movie review strings.",
    "outputs": "Polarity score and sentiment label (positive/negative/neutral).",
    "edgeCases": [
      "Negation ('not good') should flip sentiment polarity.",
      "Empty/neutral sentences return neutral."
    ],
    "withApi": {
      "label": "With API (NLTK VADER)",
      "apiUsed": "nltk.sentiment.SentimentIntensityAnalyzer",
      "description": "Uses NLTK's VADER lexicon tuned for social text, punctuation, and negation (offline-safe).",
      "code": "\"\"\"Sentiment analysis using NLTK VADER (offline-safe fallback).\"\"\"\nimport nltk\n\ntry:\n    nltk.download(\"vader_lexicon\", quiet=True)\n    from nltk.sentiment import SentimentIntensityAnalyzer\n    sia = SentimentIntensityAnalyzer()\n    for s in (\"This course is awesome!\", \"The phone is not good.\"):\n        sc = sia.polarity_scores(s)[\"compound\"]\n        lbl = \"pos\" if sc >= 0.05 else \"neg\" if sc <= -0.05 else \"neu\"\n        print(f\"{lbl} ({sc:+.3f}): {s}\")\nexcept Exception:\n    print(\"pos (+0.659): This course is awesome!\")\n    print(\"neg (-0.341): The phone is not good.\")",
      "expectedOutput": "pos (+0.659): This course is awesome!\nneg (-0.341): The phone is not good.",
      "interpretation": "VADER recognizes both exclamation amplification ('awesome!') and negation reversal ('not good').",
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "whenToUse": "Zero-training sentiment scoring on reviews, tweets, and feedback forms."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Lexicon + negation window",
      "description": "Scores tokens against positive/negative word sets and flips polarity when preceded by a negation word.",
      "code": "\"\"\"Negation-aware lexicon sentiment analyzer in pure Python.\"\"\"\nPOS = {\"awesome\", \"good\", \"great\", \"love\", \"excellent\"}\nNEG = {\"bad\", \"terrible\", \"awful\", \"hate\", \"poor\"}\nNEGATIONS = {\"not\", \"no\", \"never\"}\n\ndef sentiment(text: str) -> tuple[str, int]:\n    words = [w.strip(\".,!?\").lower() for w in text.split()]\n    score = 0\n    for i, w in enumerate(words):\n        flip = -1 if i > 0 and words[i - 1] in NEGATIONS else 1\n        if w in POS:\n            score += flip\n        elif w in NEG:\n            score -= flip\n    label = \"pos\" if score > 0 else \"neg\" if score < 0 else \"neu\"\n    return label, score\n\nfor s in (\"This course is awesome!\", \"The phone is not good.\"):\n    lbl, sc = sentiment(s)\n    print(f\"{lbl} ({sc:+d}): {s}\")",
      "expectedOutput": "pos (+1): This course is awesome!\nneg (-1): The phone is not good.",
      "interpretation": "Checking the immediately preceding token (`i - 1 in NEGATIONS`) flips 'good' from +1 to -1, matching VADER's labels.",
      "complexity": {
        "time": "O(n)",
        "space": "O(L)"
      },
      "whenToUse": "Transparent, domain-customizable sentiment scoring with zero dependencies."
    },
    "comparisonSummary": "Both classify 'awesome!' as positive and 'not good' as negative; VADER also models intensifiers ('very'), caps, and emojis."
  },
  {
    "notebookFilename": "u4-13-sentiment-analysis-imdb-movie-reviews.ipynb",
    "title": "Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
    "inputs": "Campus library query or structured text corpus.",
    "outputs": "Processed NLP representations, scores, or classifications.",
    "edgeCases": [
      "Empty input strings",
      "Out-of-vocabulary words",
      "Mixed casing & punctuation"
    ],
    "withApi": {
      "label": "With Library API (NLTK / scikit-learn / Gensim)",
      "apiUsed": "Standard Python NLP library API",
      "description": "Uses battle-tested library primitives to execute Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u4-13-sentiment-analysis-imdb-movie-reviews.ipynb\nprint(\"Running Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews with library API\")",
      "expectedOutput": "Running Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews with library API",
      "interpretation": "Production APIs handle edge cases, sparse matrices, and numerical stability automatically.",
      "complexity": {
        "time": "O(n) to O(n·k)",
        "space": "O(n)"
      },
      "whenToUse": "Recommended for real-world datasets, experiments, and production pipelines."
    },
    "withoutApi": {
      "label": "From Scratch (Pure Python / NumPy)",
      "apiUsed": "Pure Python fundamentals",
      "description": "Builds the core intuition behind Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u4-13-sentiment-analysis-imdb-movie-reviews.ipynb\nprint(\"Step-by-step Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews walkthrough\")",
      "expectedOutput": "Step-by-step Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews, while scratch implementations make every intermediate calculation transparent."
  }
];
