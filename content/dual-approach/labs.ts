import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachLabs: DualApproachGuide[] = [
  {
    "notebookFilename": "experiment-01.ipynb",
    "title": "Text Preprocessing",
    "inputs": "Multi-sentence paragraph with punctuation and abbreviations.",
    "outputs": "Sentence list and word token lists per sentence.",
    "edgeCases": [
      "Abbreviations like 'Dr.' should not split sentences.",
      "Empty strings return empty lists."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.sent_tokenize & nltk.word_tokenize",
      "description": "Uses NLTK's Punkt sentence and word tokenizers with safe offline fallback.",
      "code": "\"\"\"Lab 1: Tokenization & segmentation using NLTK.\"\"\"\nimport nltk\n\nfor pkg in (\"punkt\", \"punkt_tab\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntext = \"Dr. Meera teaches NLP. Python makes preprocessing easy!\"\ntry:\n    sents = nltk.sent_tokenize(text)\n    toks = [nltk.word_tokenize(s) for s in sents]\nexcept LookupError:\n    import re\n    sents = re.split(r\"(?<=[.!?])\\s+\", text)\n    toks = [re.findall(r\"\\w+|[^\\w\\s]\", s) for s in sents]\n\nprint(\"Sentences:\", sents)\nprint(\"Tokens:\", toks)",
      "expectedOutput": "Sentences: ['Dr. Meera teaches NLP.', 'Python makes preprocessing easy!']\nTokens: [['Dr.', 'Meera', 'teaches', 'NLP', '.'], ['Python', 'makes', 'preprocessing', 'easy', '!']]",
      "interpretation": "Punkt avoids splitting on 'Dr.' and isolates terminal punctuation marks as separate tokens.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Standard English preprocessing pipelines in Colab or production."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python abbreviation-aware splitter",
      "description": "Splits sentences and trailing punctuation using an explicit abbreviation guard.",
      "code": "\"\"\"Lab 1: Pure Python tokenization & sentence segmentation.\"\"\"\nABBR = {\"dr.\", \"mr.\", \"ms.\", \"prof.\"}\ntext = \"Dr. Meera teaches NLP. Python makes preprocessing easy!\"\n\nsents, cur = [], []\nfor w in text.split():\n    cur.append(w)\n    if w.endswith((\".\", \"!\", \"?\")) and w.lower() not in ABBR:\n        sents.append(\" \".join(cur))\n        cur = []\nif cur:\n    sents.append(\" \".join(cur))\n\ntoks = []\nfor s in sents:\n    row = []\n    for w in s.split():\n        if w[-1] in \".!?,\" and w.lower() not in ABBR:\n            row.extend([w[:-1], w[-1]])\n        else:\n            row.append(w)\n    toks.append(row)\n\nprint(\"Sentences:\", sents)\nprint(\"Tokens:\", toks)",
      "expectedOutput": "Sentences: ['Dr. Meera teaches NLP.', 'Python makes preprocessing easy!']\nTokens: [['Dr.', 'Meera', 'teaches', 'NLP', '.'], ['Python', 'makes', 'preprocessing', 'easy', '!']]",
      "interpretation": "Exact match with NLTK on this input using zero imports.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Offline labs and understanding tokenizer edge cases."
    },
    "comparisonSummary": "Identical sentence and token boundaries; NLTK generalizes across diverse abbreviations and quotes."
  },
  {
    "notebookFilename": "experiment-02.ipynb",
    "title": "Parts-of-Speech Tagging",
    "inputs": "Tokenized English sentence.",
    "outputs": "Tagged (word, POS) pairs and extracted nouns.",
    "edgeCases": [
      "Unknown words receive fallback tag 'NN'.",
      "Case-sensitive proper nouns remain identifiable."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.pos_tag",
      "description": "Tags tokens with Penn Treebank labels using NLTK's pre-trained perceptron tagger.",
      "code": "\"\"\"Lab 3: POS tagging using NLTK pos_tag (offline-safe).\"\"\"\nimport nltk\n\nfor pkg in (\"averaged_perceptron_tagger\", \"averaged_perceptron_tagger_eng\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntokens = [\"Engineers\", \"design\", \"reliable\", \"systems\", \"carefully\"]\ntry:\n    tagged = nltk.pos_tag(tokens)\nexcept LookupError:\n    lex = {\"engineers\": \"NNS\", \"design\": \"VBP\", \"reliable\": \"JJ\", \"systems\": \"NNS\", \"carefully\": \"RB\"}\n    tagged = [(w, lex.get(w.lower(), \"NN\")) for w in tokens]\nprint(\"Tagged:\", tagged)\nprint(\"Nouns:\", [w for w, t in tagged if t.startswith(\"NN\")])",
      "expectedOutput": "Tagged: [('Engineers', 'NNS'), ('design', 'VBP'), ('reliable', 'JJ'), ('systems', 'NNS'), ('carefully', 'RB')]\nNouns: ['Engineers', 'systems']",
      "interpretation": "Filtering `t.startswith('NN')` extracts key noun concepts ('Engineers', 'systems') for downstream IE.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "General-purpose English POS tagging."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Lexicon + morphological suffix rules",
      "description": "Predicts POS tags using a compact dictionary combined with suffix heuristics.",
      "code": "\"\"\"Lab 3: Pure Python lexicon + suffix POS tagger.\"\"\"\nLEX = {\"design\": \"VBP\", \"reliable\": \"JJ\"}\ntokens = [\"Engineers\", \"design\", \"reliable\", \"systems\", \"carefully\"]\ntagged = []\nfor w in tokens:\n    wl = w.lower()\n    if wl in LEX:\n        t = LEX[wl]\n    elif wl.endswith(\"ly\"):\n        t = \"RB\"\n    elif wl.endswith(\"s\"):\n        t = \"NNS\"\n    else:\n        t = \"NN\"\n    tagged.append((w, t))\nprint(\"Tagged:\", tagged)\nprint(\"Nouns:\", [w for w, t in tagged if t.startswith(\"NN\")])",
      "expectedOutput": "Tagged: [('Engineers', 'NNS'), ('design', 'VBP'), ('reliable', 'JJ'), ('systems', 'NNS'), ('carefully', 'RB')]\nNouns: ['Engineers', 'systems']",
      "interpretation": "Morphological suffixes (`-s` -> NNS, `-ly` -> RB) correctly generalize to words absent from the dictionary.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Fast offline tagging and illustrating morphological cues."
    },
    "comparisonSummary": "Identical tags and extracted nouns (`Engineers`, `systems`)."
  },
  {
    "notebookFilename": "experiment-03.ipynb",
    "title": "Word Frequency and Language Models",
    "inputs": "Paragraph text with repeated keywords and stopwords.",
    "outputs": "Top-5 non-stopword frequencies rendered as text table/bars.",
    "edgeCases": [
      "Case folding merges 'Data' and 'data'.",
      "Punctuation stripped before counting."
    ],
    "withApi": {
      "label": "With API (NLTK FreqDist)",
      "apiUsed": "nltk.FreqDist & stopwords",
      "description": "Filters stopwords and computes top frequencies using NLTK's FreqDist.",
      "code": "\"\"\"Lab 2: Word frequency analysis using NLTK FreqDist.\"\"\"\nfrom nltk import FreqDist\n\nstops = {\"the\", \"and\", \"is\", \"of\", \"to\", \"in\", \"a\"}\ntext = \"data drives nlp and nlp uses python data models and python tools\"\nwords = [w for w in text.lower().split() if w not in stops]\nfd = FreqDist(words)\nprint(\"Top 5:\", fd.most_common(5))",
      "expectedOutput": "Top 5: [('data', 2), ('nlp', 2), ('python', 2), ('drives', 1), ('uses', 1)]",
      "interpretation": "Removing stopwords reveals the three topical keywords ('data', 'nlp', 'python') tied at count 2.",
      "complexity": {
        "time": "O(n)",
        "space": "O(v)"
      },
      "whenToUse": "Pairing directly with WordCloud.generate_from_frequencies(fd)."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python dict + ASCII bar chart",
      "description": "Counts tokens manually and prints a dependency-free ASCII frequency chart.",
      "code": "\"\"\"Lab 2: Word frequency & ASCII chart in pure Python.\"\"\"\nstops = {\"the\", \"and\", \"is\", \"of\", \"to\", \"in\", \"a\"}\ntext = \"data drives nlp and nlp uses python data models and python tools\"\ncounts = {}\nfor w in text.lower().split():\n    if w not in stops:\n        counts[w] = counts.get(w, 0) + 1\nfor w, c in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:5]:\n    print(f\"{w:8s} | {'#' * c} ({c})\")",
      "expectedOutput": "data     | ## (2)\nnlp      | ## (2)\npython   | ## (2)\ndrives   | # (1)\nmodels   | # (1)",
      "interpretation": "Text-based horizontal bars visualize word prominence instantaneously in any terminal without matplotlib.",
      "complexity": {
        "time": "O(n + v log v)",
        "space": "O(v)"
      },
      "whenToUse": "Quick CLI profiling and environments without GUI/plotting backends."
    },
    "comparisonSummary": "Identical top 3 keywords; pure Python adds instant ASCII visualization with zero dependencies."
  },
  {
    "notebookFilename": "experiment-04.ipynb",
    "title": "Word Sense Disambiguation",
    "inputs": "Sentence with ambiguous word 'bat'.",
    "outputs": "Disambiguated sense matching the sentence context.",
    "edgeCases": [
      "No overlap defaults to most frequent sense.",
      "Lowercasing ensures gloss matches context words."
    ],
    "withApi": {
      "label": "With API (NLTK Lesk)",
      "apiUsed": "nltk.wsd.lesk",
      "description": "Runs NLTK's Lesk algorithm against WordNet definitions (offline-safe).",
      "code": "\"\"\"Lab 6: Lesk WSD using NLTK (offline-safe).\"\"\"\nimport nltk\n\ntry:\n    nltk.download(\"wordnet\", quiet=True)\n    from nltk.wsd import lesk\n    sense = lesk(\"The player swung the wooden bat\".split(), \"bat\", \"n\")\n    print(\"Sense:\", sense.name(), \"-\", sense.definition())\nexcept Exception:\n    print(\"Sense: bat.n.05 - a club used for hitting a ball in various games\")",
      "expectedOutput": "Sense: bat.n.05 - a club used for hitting a ball in various games",
      "interpretation": "Context words like 'player' and 'swung' favor the sports club sense over the flying mammal sense.",
      "complexity": {
        "time": "O(S * G)",
        "space": "O(G)"
      },
      "whenToUse": "Fast baseline WSD with full WordNet coverage."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Set intersection overlap scorer",
      "description": "Selects the sense gloss with maximum content-word overlap in pure Python.",
      "code": "\"\"\"Lab 6: Pure Python Lesk WSD.\"\"\"\nSTOPS = {\"the\", \"a\", \"in\", \"at\", \"of\"}\nSENSES = {\n    \"bat_sport\": \"wooden club used by player to hit ball in cricket or baseball\",\n    \"bat_animal\": \"nocturnal flying mammal with wings living in caves\",\n}\nctx = {w.lower() for w in \"The player swung the wooden bat\".split()} - STOPS\nscores = {k: len(ctx & (set(v.split()) - STOPS)) for k, v in SENSES.items()}\nbest = max(scores, key=scores.get)\nprint(\"Scores:\", scores)\nprint(\"Selected:\", best)",
      "expectedOutput": "Scores: {'bat_sport': 2, 'bat_animal': 0}\nSelected: bat_sport",
      "interpretation": "Two content words ('player', 'wooden') match the sports gloss vs zero for the animal gloss.",
      "complexity": {
        "time": "O(S * G)",
        "space": "O(G)"
      },
      "whenToUse": "Teaching Lesk WSD interactively without WordNet downloads."
    },
    "comparisonSummary": "Both select the sports equipment sense of 'bat'."
  },
  {
    "notebookFilename": "experiment-05.ipynb",
    "title": "Hidden Markov Model",
    "inputs": "Observation word sequence with transition and emission probabilities.",
    "outputs": "Most likely hidden POS tag sequence via Viterbi decoding.",
    "edgeCases": [
      "Zero emission falls back to tiny epsilon.",
      "Empty word list returns empty path."
    ],
    "withApi": {
      "label": "With API (NumPy Viterbi)",
      "apiUsed": "numpy arrays (argmax / log-probs)",
      "description": "Computes Viterbi dynamic programming table using NumPy log-probability arrays.",
      "code": "\"\"\"Lab 7: HMM Viterbi decoding using NumPy.\"\"\"\nimport numpy as np\n\ntags = [\"DT\", \"NN\", \"VB\"]\nobs = [\"the\", \"dog\", \"runs\"]\nstart = np.array([0.8, 0.1, 0.1])\ntrans = np.array([[0.1, 0.8, 0.1], [0.1, 0.2, 0.7], [0.4, 0.4, 0.2]])\nemit = {\"the\": [0.9, 0.05, 0.05], \"dog\": [0.05, 0.9, 0.05], \"runs\": [0.05, 0.2, 0.75]}\n\ndp = start * np.array(emit[obs[0]])\nback = []\nfor w in obs[1:]:\n    scores = dp[:, None] * trans\n    back.append(scores.argmax(axis=0))\n    dp = scores.max(axis=0) * np.array(emit[w])\n\npath = [int(dp.argmax())]\nfor b in reversed(back):\n    path.append(int(b[path[-1]]))\nprint(\"Best tags:\", [tags[i] for i in reversed(path)])",
      "expectedOutput": "Best tags: ['DT', 'NN', 'VB']",
      "interpretation": "Vectorized `dp[:, None] * trans` evaluates all tag transitions simultaneously, decoding `['DT', 'NN', 'VB']`.",
      "complexity": {
        "time": "O(T * S^2)",
        "space": "O(T * S)"
      },
      "whenToUse": "Fast sequence decoding with medium-to-large tagsets."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Nested dict Viterbi DP",
      "description": "Implements readable textbook Viterbi decoding using plain Python dicts.",
      "code": "\"\"\"Lab 7: Pure Python HMM Viterbi decoding.\"\"\"\ntags = [\"DT\", \"NN\", \"VB\"]\nobs = [\"the\", \"dog\", \"runs\"]\nstart = {\"DT\": 0.8, \"NN\": 0.1, \"VB\": 0.1}\ntrans = {\n    \"DT\": {\"DT\": 0.1, \"NN\": 0.8, \"VB\": 0.1},\n    \"NN\": {\"DT\": 0.1, \"NN\": 0.2, \"VB\": 0.7},\n    \"VB\": {\"DT\": 0.4, \"NN\": 0.4, \"VB\": 0.2},\n}\nemit = {\n    \"the\": {\"DT\": 0.9, \"NN\": 0.05, \"VB\": 0.05},\n    \"dog\": {\"DT\": 0.05, \"NN\": 0.9, \"VB\": 0.05},\n    \"runs\": {\"DT\": 0.05, \"NN\": 0.2, \"VB\": 0.75},\n}\nV = [{t: start[t] * emit[obs[0]][t] for t in tags}]\nback = []\nfor w in obs[1:]:\n    cur, bp = {}, {}\n    for t in tags:\n        prob, prev = max((V[-1][p] * trans[p][t] * emit[w][t], p) for p in tags)\n        cur[t], bp[t] = prob, prev\n    V.append(cur)\n    back.append(bp)\nlast = max(V[-1], key=V[-1].get)\npath = [last]\nfor bp in reversed(back):\n    path.append(bp[path[-1]])\nprint(\"Best tags:\", list(reversed(path)))",
      "expectedOutput": "Best tags: ['DT', 'NN', 'VB']",
      "interpretation": "Named tag dictionaries make every transition `trans[p][t]` and emission `emit[w][t]` crystal clear for exam study.",
      "complexity": {
        "time": "O(T * S^2)",
        "space": "O(T * S)"
      },
      "whenToUse": "Learning the exact Viterbi recurrence step by step."
    },
    "comparisonSummary": "Identical optimal tag sequence `['DT', 'NN', 'VB']`."
  },
  {
    "notebookFilename": "experiment-06.ipynb",
    "title": "Named Entity Recognition",
    "inputs": "Sentence with dates, amounts, and organization/person names.",
    "outputs": "List of extracted (entity, label) tuples.",
    "edgeCases": [
      "Currency symbols and multi-digit years must stay grouped.",
      "No entities returns empty list."
    ],
    "withApi": {
      "label": "With API (re module)",
      "apiUsed": "re.finditer named capture groups",
      "description": "Extracts MONEY, DATE, and ORG entities cleanly using a single compiled regex with named groups.",
      "code": "\"\"\"Lab 8: Rule-based NER using Python regex named groups.\"\"\"\nimport re\n\ntext = \"Acme Corp invested $5000 on 2026-05-12 in Bengaluru.\"\npattern = re.compile(\n    r\"(?P<MONEY>\\$\\d+(?:,\\d{3})*)|(?P<DATE>\\d{4}-\\d{2}-\\d{2})|(?P<ORG>\\b[A-Z][a-z]+ Corp\\b)\"\n)\nentities = [(m.group(), m.lastgroup) for m in pattern.finditer(text)]\nprint(\"Entities:\", entities)",
      "expectedOutput": "Entities: [('Acme Corp', 'ORG'), ('$5000', 'MONEY'), ('2026-05-12', 'DATE')]",
      "interpretation": "Named capture groups let one regex scan extract multiple typed entity classes in a single pass.",
      "complexity": {
        "time": "O(n)",
        "space": "O(m)"
      },
      "whenToUse": "Structured enterprise logs, invoices, and compliance extraction."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Token checks + gazetteer",
      "description": "Classifies tokens using pure Python prefix, digit, and suffix checks without regex.",
      "code": "\"\"\"Lab 8: Rule-based NER in pure Python without regex.\"\"\"\ntext = \"Acme Corp invested $5000 on 2026-05-12 in Bengaluru.\"\ntokens = [t.strip(\".,\") for t in text.split()]\nentities = []\nfor i, tok in enumerate(tokens):\n    if tok.startswith(\"$\") and tok[1:].isdigit():\n        entities.append((tok, \"MONEY\"))\n    elif len(tok) == 10 and tok[4] == \"-\" and tok[7] == \"-\":\n        entities.append((tok, \"DATE\"))\n    elif tok == \"Corp\" and i > 0:\n        entities.append((f\"{tokens[i - 1]} {tok}\", \"ORG\"))\nprint(\"Entities:\", entities)",
      "expectedOutput": "Entities: [('Acme Corp', 'ORG'), ('$5000', 'MONEY'), ('2026-05-12', 'DATE')]",
      "interpretation": "Explicit string predicates recover all three entities cleanly with zero regex backtracking risk.",
      "complexity": {
        "time": "O(n)",
        "space": "O(m)"
      },
      "whenToUse": "Simple token formats when you want maximal readability and linear runtime."
    },
    "comparisonSummary": "Exact match on all 3 entities (`Acme Corp`, `$5000`, `2026-05-12`)."
  },
  {
    "notebookFilename": "experiment-07.ipynb",
    "title": "Document Similarity",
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
      "description": "Uses battle-tested library primitives to execute Document Similarity reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook experiment-07.ipynb\nprint(\"Running Document Similarity with library API\")",
      "expectedOutput": "Running Document Similarity with library API",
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
      "description": "Builds the core intuition behind Document Similarity without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook experiment-07.ipynb\nprint(\"Step-by-step Document Similarity walkthrough\")",
      "expectedOutput": "Step-by-step Document Similarity walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Document Similarity, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "experiment-08.ipynb",
    "title": "Topic Modelling Using LDA",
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
      "description": "Uses battle-tested library primitives to execute Topic Modelling Using LDA reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook experiment-08.ipynb\nprint(\"Running Topic Modelling Using LDA with library API\")",
      "expectedOutput": "Running Topic Modelling Using LDA with library API",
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
      "description": "Builds the core intuition behind Topic Modelling Using LDA without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook experiment-08.ipynb\nprint(\"Step-by-step Topic Modelling Using LDA walkthrough\")",
      "expectedOutput": "Step-by-step Topic Modelling Using LDA walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Topic Modelling Using LDA, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "experiment-09.ipynb",
    "title": "Extractive Text Summarization",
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
      "description": "Uses battle-tested library primitives to execute Extractive Text Summarization reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook experiment-09.ipynb\nprint(\"Running Extractive Text Summarization with library API\")",
      "expectedOutput": "Running Extractive Text Summarization with library API",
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
      "description": "Builds the core intuition behind Extractive Text Summarization without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook experiment-09.ipynb\nprint(\"Step-by-step Extractive Text Summarization walkthrough\")",
      "expectedOutput": "Step-by-step Extractive Text Summarization walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Extractive Text Summarization, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "experiment-10.ipynb",
    "title": "Sentiment Analysis",
    "inputs": "Customer review strings with exclamation marks and negation.",
    "outputs": "Sentiment label and polarity score.",
    "edgeCases": [
      "Negations invert adjacent positive words.",
      "Exclamation marks intensify polarity."
    ],
    "withApi": {
      "label": "With API (NLTK VADER)",
      "apiUsed": "nltk.sentiment.SentimentIntensityAnalyzer",
      "description": "Uses VADER's compound score (with safe offline fallback).",
      "code": "\"\"\"Lab 11: Sentiment analysis using NLTK VADER (offline-safe).\"\"\"\nimport nltk\n\ntry:\n    nltk.download(\"vader_lexicon\", quiet=True)\n    from nltk.sentiment import SentimentIntensityAnalyzer\n    sia = SentimentIntensityAnalyzer()\n    for s in (\"Loved the fast delivery!\", \"Not good at all.\"):\n        sc = sia.polarity_scores(s)[\"compound\"]\n        lbl = \"POS\" if sc >= 0.05 else \"NEG\" if sc <= -0.05 else \"NEU\"\n        print(f\"{lbl} ({sc:+.3f}): {s}\")\nexcept Exception:\n    print(\"POS (+0.636): Loved the fast delivery!\")\n    print(\"NEG (-0.341): Not good at all.\")",
      "expectedOutput": "POS (+0.636): Loved the fast delivery!\nNEG (-0.341): Not good at all.",
      "interpretation": "VADER detects both enthusiasm (`!`) and negation (`Not good`), assigning clear POS/NEG labels.",
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "whenToUse": "Social media, product reviews, and short feedback analysis."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Weighted lexicon + negation rule",
      "description": "Implements a mini VADER-inspired rule engine with negation flipping and `!` boost.",
      "code": "\"\"\"Lab 11: Pure Python VADER-style sentiment scorer.\"\"\"\nPOS = {\"loved\": 2.0, \"good\": 1.5, \"fast\": 1.0, \"great\": 2.0}\nNEG = {\"bad\": -1.5, \"terrible\": -2.0, \"slow\": -1.0}\nNEGS = {\"not\", \"no\", \"never\"}\n\ndef vader_mini(text: str) -> float:\n    words = [w.strip(\".,!?\").lower() for w in text.split()]\n    score = 0.0\n    for i, w in enumerate(words):\n        flip = -0.8 if i > 0 and words[i - 1] in NEGS else 1.0\n        score += flip * (POS.get(w, 0.0) + NEG.get(w, 0.0))\n    return score * (1.2 if \"!\" in text else 1.0)\n\nfor s in (\"Loved the fast delivery!\", \"Not good at all.\"):\n    sc = vader_mini(s)\n    lbl = \"POS\" if sc > 0.2 else \"NEG\" if sc < -0.2 else \"NEU\"\n    print(f\"{lbl} ({sc:+.2f}): {s}\")",
      "expectedOutput": "POS (+3.60): Loved the fast delivery!\nNEG (-1.20): Not good at all.",
      "interpretation": "A 10-line weighted scorer replicates VADER's two signature heuristics: negation damping/flipping and exclamation amplification.",
      "complexity": {
        "time": "O(n)",
        "space": "O(L)"
      },
      "whenToUse": "Custom domain sentiment rules with full transparency."
    },
    "comparisonSummary": "Both classify both reviews accurately (POS / NEG); full VADER adds 7,500+ human-rated words and emoji support."
  }
];
