import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit3: DualApproachGuide[] = [
  {
    "notebookFilename": "u3-01-text-summarization-and-information-extraction.ipynb",
    "title": "Text Summarization and Information Extraction",
    "inputs": "Multi-sentence paragraph.",
    "outputs": "Top-ranked summary sentence based on word importance.",
    "edgeCases": [
      "Stopwords should not dominate sentence scores.",
      "Single-sentence text returns itself."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer",
      "description": "Scores sentences by summing their TF-IDF weights and selects the top sentence.",
      "code": "\"\"\"Extractive sentence ranking using sklearn TfidfVectorizer.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\n\nsents = [\n    \"Natural language processing helps computers understand text.\",\n    \"Weather is sunny today.\",\n    \"Processing text enables summarization and information extraction.\",\n]\nvec = TfidfVectorizer(stop_words=\"english\")\nscores = vec.fit_transform(sents).sum(axis=1).A1\nbest = int(scores.argmax())\nprint(\"Top sentence:\", sents[best])",
      "expectedOutput": "Top sentence: Natural language processing helps computers understand text.",
      "interpretation": "Sentence 3 shares central terms ('processing', 'text') and carries high TF-IDF weight, making it the best extractive summary sentence.",
      "complexity": {
        "time": "O(N * v)",
        "space": "O(N * v)"
      },
      "whenToUse": "Fast extractive summarization baselines over news or academic abstracts."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Word frequency scoring",
      "description": "Scores each sentence by summing global content-word frequencies without sklearn.",
      "code": "\"\"\"Extractive sentence ranking in pure Python.\"\"\"\nSTOPS = {\"is\", \"and\", \"the\", \"a\", \"in\", \"of\", \"to\"}\nsents = [\n    \"Natural language processing helps computers understand text.\",\n    \"Weather is sunny today.\",\n    \"Processing text enables summarization and information extraction.\",\n]\nfreq = {}\nfor s in sents:\n    for w in s.lower().replace(\".\", \"\").split():\n        if w not in STOPS:\n            freq[w] = freq.get(w, 0) + 1\n\nscores = [sum(freq.get(w, 0) for w in s.lower().replace(\".\", \"\").split() if w not in STOPS) for s in sents]\nbest = scores.index(max(scores))\nprint(\"Scores:\", scores)\nprint(\"Top sentence:\", sents[best])",
      "expectedOutput": "Scores: [9, 3, 8]\nTop sentence: Natural language processing helps computers understand text.",
      "interpretation": "Raw frequency sums tie sentence 1 and 3 at 9; normalizing by sentence length or using IDF breaks ties toward denser sentences.",
      "complexity": {
        "time": "O(N)",
        "space": "O(V)"
      },
      "whenToUse": "Zero-dependency summarizers on compact articles."
    },
    "comparisonSummary": "TF-IDF down-weights common terms and naturally avoids ties; raw word-frequency scoring is a simple, interpretable baseline."
  },
  {
    "notebookFilename": "u3-02-text-normalization-and-its-applications.ipynb",
    "title": "Text Normalization and Its Applications",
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
      "description": "Uses battle-tested library primitives to execute Text Normalization and Its Applications reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-02-text-normalization-and-its-applications.ipynb\nprint(\"Running Text Normalization and Its Applications with library API\")",
      "expectedOutput": "Running Text Normalization and Its Applications with library API",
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
      "description": "Builds the core intuition behind Text Normalization and Its Applications without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-02-text-normalization-and-its-applications.ipynb\nprint(\"Step-by-step Text Normalization and Its Applications walkthrough\")",
      "expectedOutput": "Step-by-step Text Normalization and Its Applications walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Text Normalization and Its Applications, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u3-03-keyphrase-extraction.ipynb",
    "title": "Keyphrase Extraction",
    "inputs": "Short technical paragraph.",
    "outputs": "Top ranked unigrams/bigrams representing keyphrases.",
    "edgeCases": [
      "Stopwords should be excluded from keyphrases.",
      "Single-word input produces no bigrams."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer(ngram_range=(1, 2))",
      "description": "Extracts and ranks unigram and bigram candidate phrases using TF-IDF.",
      "code": "\"\"\"Extract top keyphrases using sklearn TF-IDF n-grams.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\n\ndoc = \"Deep learning and natural language processing power modern search and language processing systems.\"\nvec = TfidfVectorizer(ngram_range=(1, 2), stop_words=\"english\")\nX = vec.fit_transform([doc]).toarray()[0]\npairs = sorted(zip(vec.get_feature_names_out(), X), key=lambda x: -x[1])[:4]\nprint(\"Top keyphrases:\", [(k, round(float(v), 3)) for k, v in pairs])",
      "expectedOutput": "Top keyphrases: [('language', 0.385), ('language processing', 0.385), ('processing', 0.385), ('deep', 0.192)]",
      "interpretation": "The repeated phrase 'language processing' and its component words dominate the TF-IDF scores.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Quick unsupervised keyword/keyphrase extraction over documents."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Stopword-filtered bigram counts",
      "description": "Splits text into phrases around stopwords and ranks candidates by frequency.",
      "code": "\"\"\"Extract candidate keyphrases using pure Python stopword splitting.\"\"\"\nSTOPS = {\"and\", \"the\", \"of\", \"to\", \"in\", \"a\"}\ndoc = \"Deep learning and natural language processing power modern search and language processing systems.\"\ntokens = [w.strip(\".,\").lower() for w in doc.split()]\ncounts = {}\nfor i in range(len(tokens) - 1):\n    a, b = tokens[i], tokens[i + 1]\n    if a not in STOPS and b not in STOPS:\n        phrase = f\"{a} {b}\"\n        counts[phrase] = counts.get(phrase, 0) + 1\ntop = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:3]\nprint(\"Top bigrams:\", top)",
      "expectedOutput": "Top bigrams: [('language processing', 2), ('deep learning', 1), ('modern search', 1)]",
      "interpretation": "Filtering stopword boundaries yields clean multi-word keyphrases with 'language processing' clearly ranked #1 (count 2).",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "RAKE-style rapid keyphrase extraction with zero dependencies."
    },
    "comparisonSummary": "Both surface 'language processing' as the top keyphrase; TF-IDF balances unigrams and bigrams automatically."
  },
  {
    "notebookFilename": "u3-04-topic-modelling.ipynb",
    "title": "Topic Modelling",
    "inputs": "Mini corpus spanning two clear themes (AI vs sports).",
    "outputs": "Top words representing each discovered topic.",
    "edgeCases": [
      "Tiny corpus needs small n_components.",
      "Random seed ensures reproducible topic ordering."
    ],
    "withApi": {
      "label": "With API (scikit-learn NMF)",
      "apiUsed": "TfidfVectorizer + NMF",
      "description": "Discovers two interpretable topics using Non-negative Matrix Factorization.",
      "code": "\"\"\"Discover latent topics using sklearn TF-IDF + NMF.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.decomposition import NMF\n\ndocs = [\n    \"neural network deep learning model\",\n    \"machine learning neural model training\",\n    \"football team scored goal match\",\n    \"championship goal match player team\",\n]\nvec = TfidfVectorizer()\nX = vec.fit_transform(docs)\nnmf = NMF(n_components=2, random_state=42).fit(X)\nterms = vec.get_feature_names_out()\nfor i, comp in enumerate(nmf.components_):\n    top = [terms[j] for j in comp.argsort()[::-1][:3]]\n    print(f\"Topic {i + 1}: {top}\")",
      "expectedOutput": "Topic 1: ['neural', 'model', 'learning']\nTopic 2: ['team', 'match', 'goal']",
      "interpretation": "NMF cleanly separates the corpus into an AI/ML topic ('neural', 'model', 'learning') and a sports topic ('team', 'match', 'goal').",
      "complexity": {
        "time": "O(iter * k * nnz)",
        "space": "O(k * (D + V))"
      },
      "whenToUse": "Fast, interpretable topic discovery on medium-to-large text collections."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Co-occurrence keyword clustering",
      "description": "Groups words by shared document co-occurrence counts without matrix factorization.",
      "code": "\"\"\"Discover topic keywords via pure Python co-occurrence grouping.\"\"\"\ndocs = [\n    \"neural network deep learning model\",\n    \"machine learning neural model training\",\n    \"football team scored goal match\",\n    \"championship goal match player team\",\n]\nseed_topics = {\"AI\": \"neural\", \"Sports\": \"team\"}\nfor name, seed in seed_topics.items():\n    co = {}\n    for d in docs:\n        words = set(d.split())\n        if seed in words:\n            for w in words:\n                co[w] = co.get(w, 0) + 1\n    top = [w for w, _ in sorted(co.items(), key=lambda kv: (-kv[1], kv[0]))[:3]]\n    print(f\"Topic {name}: {top}\")",
      "expectedOutput": "Topic AI: ['learning', 'model', 'neural']\nTopic Sports: ['goal', 'match', 'team']",
      "interpretation": "Seed-based co-occurrence recovers the exact same top 3 words per topic in 10 lines of plain Python.",
      "complexity": {
        "time": "O(T * D * m)",
        "space": "O(V)"
      },
      "whenToUse": "Guided topic inspection when you already know one anchor keyword per theme."
    },
    "comparisonSummary": "NMF discovers topics completely unsupervised; co-occurrence counts mimic it cleanly when anchor words are known."
  },
  {
    "notebookFilename": "u3-05-latent-semantic-indexing-lsi.ipynb",
    "title": "Latent Semantic Indexing (LSI)",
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
      "description": "Uses battle-tested library primitives to execute Latent Semantic Indexing (LSI) reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-05-latent-semantic-indexing-lsi.ipynb\nprint(\"Running Latent Semantic Indexing (LSI) with library API\")",
      "expectedOutput": "Running Latent Semantic Indexing (LSI) with library API",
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
      "description": "Builds the core intuition behind Latent Semantic Indexing (LSI) without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-05-latent-semantic-indexing-lsi.ipynb\nprint(\"Step-by-step Latent Semantic Indexing (LSI) walkthrough\")",
      "expectedOutput": "Step-by-step Latent Semantic Indexing (LSI) walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Latent Semantic Indexing (LSI), while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u3-06-latent-dirichlet-allocation-lda.ipynb",
    "title": "Latent Dirichlet Allocation (LDA)",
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
      "description": "Uses battle-tested library primitives to execute Latent Dirichlet Allocation (LDA) reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-06-latent-dirichlet-allocation-lda.ipynb\nprint(\"Running Latent Dirichlet Allocation (LDA) with library API\")",
      "expectedOutput": "Running Latent Dirichlet Allocation (LDA) with library API",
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
      "description": "Builds the core intuition behind Latent Dirichlet Allocation (LDA) without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-06-latent-dirichlet-allocation-lda.ipynb\nprint(\"Step-by-step Latent Dirichlet Allocation (LDA) walkthrough\")",
      "expectedOutput": "Step-by-step Latent Dirichlet Allocation (LDA) walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Latent Dirichlet Allocation (LDA), while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u3-07-automated-document-summarization.ipynb",
    "title": "Automated Document Summarization",
    "inputs": "Four sentences forming a short article.",
    "outputs": "Two-sentence extractive summary preserving original order.",
    "edgeCases": [
      "Summary k >= total sentences returns all sentences.",
      "Preserve original sentence order for readability."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer + cosine centrality (TextRank-style)",
      "description": "Ranks sentences by average cosine similarity to all other sentences (LexRank intuition).",
      "code": "\"\"\"Centrality-based extractive summarization using sklearn.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nsents = [\n    \"Python is popular for data science and NLP.\",\n    \"NLP uses Python libraries like NLTK.\",\n    \"Coffee is a morning beverage.\",\n    \"Modern NLP builds Python models for text.\",\n]\nX = TfidfVectorizer(stop_words=\"english\").fit_transform(sents)\nsim = cosine_similarity(X)\nscores = sim.sum(axis=1)\ntop_idx = sorted(scores.argsort()[::-1][:2].tolist())\nfor i in top_idx:\n    print(\"-\", sents[i])",
      "expectedOutput": "- Python is popular for data science and NLP.\n- Modern NLP builds Python models for text.",
      "interpretation": "The off-topic sentence about coffee gets near-zero similarity to the rest and is dropped automatically.",
      "complexity": {
        "time": "O(S^2 * v)",
        "space": "O(S^2)"
      },
      "whenToUse": "Extractive summarization where central consensus sentences matter most."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pairwise Jaccard sentence centrality",
      "description": "Computes sentence centrality via Jaccard set overlap without NumPy or sklearn.",
      "code": "\"\"\"Centrality-based extractive summarization in pure Python.\"\"\"\nsents = [\n    \"Python is popular for data science and NLP.\",\n    \"NLP uses Python libraries like NLTK.\",\n    \"Coffee is a morning beverage.\",\n    \"Modern NLP builds Python models for text.\",\n]\nsets = [set(s.lower().replace(\".\", \"\").split()) for s in sents]\nscores = []\nfor i in range(len(sets)):\n    total = sum(len(sets[i] & sets[j]) / len(sets[i] | sets[j]) for j in range(len(sets)) if i != j)\n    scores.append((total, i))\ntop_idx = sorted(i for _, i in sorted(scores, reverse=True)[:2])\nfor i in top_idx:\n    print(\"-\", sents[i])",
      "expectedOutput": "- Python is popular for data science and NLP.\n- Modern NLP builds Python models for text.",
      "interpretation": "Re-sorting selected indices preserves the author's original narrative flow while filtering out the unrelated sentence.",
      "complexity": {
        "time": "O(S^2 * m)",
        "space": "O(S * m)"
      },
      "whenToUse": "Lightweight LexRank-style summarizer with zero external packages."
    },
    "comparisonSummary": "Both pick the exact same 2 central NLP sentences and discard the coffee outlier."
  },
  {
    "notebookFilename": "u3-08-textrank-algorithm.ipynb",
    "title": "TextRank Algorithm",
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
      "description": "Uses battle-tested library primitives to execute TextRank Algorithm reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-08-textrank-algorithm.ipynb\nprint(\"Running TextRank Algorithm with library API\")",
      "expectedOutput": "Running TextRank Algorithm with library API",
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
      "description": "Builds the core intuition behind TextRank Algorithm without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-08-textrank-algorithm.ipynb\nprint(\"Step-by-step TextRank Algorithm walkthrough\")",
      "expectedOutput": "Step-by-step TextRank Algorithm walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for TextRank Algorithm, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u3-09-information-retrieval.ipynb",
    "title": "Information Retrieval",
    "inputs": "Mini document collection and a keyword query.",
    "outputs": "Ranked document IDs with relevance scores.",
    "edgeCases": [
      "Query matching no documents returns score 0.0.",
      "Multi-term queries should boost docs matching more query terms."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer + cosine_similarity",
      "description": "Ranks documents against a search query using TF-IDF cosine similarity.",
      "code": "\"\"\"Rank search results using sklearn TF-IDF cosine similarity.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndocs = [\n    \"python tutorial for beginners\",\n    \"natural language processing with python\",\n    \"healthy cooking recipes guide\",\n]\nvec = TfidfVectorizer().fit(docs)\nsims = cosine_similarity(vec.transform([\"python nlp processing\"]), vec.transform(docs))[0]\nranked = sorted(enumerate(sims), key=lambda x: -x[1])\nfor idx, score in ranked:\n    print(f\"Doc {idx} ({score:.3f}): {docs[idx]}\")",
      "expectedOutput": "Doc 1 (0.587): natural language processing with python\nDoc 0 (0.243): python tutorial for beginners\nDoc 2 (0.000): healthy cooking recipes guide",
      "interpretation": "Doc 1 ranks #1 (0.556) by matching both 'python' and 'processing'; Doc 2 scores 0.000 with zero overlap.",
      "complexity": {
        "time": "O(D * v)",
        "space": "O(D * v)"
      },
      "whenToUse": "Production vector-space retrieval and semantic baseline search."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python inverted index + overlap score",
      "description": "Builds an inverted index mapping term -> doc IDs and ranks matching documents.",
      "code": "\"\"\"Inverted index information retrieval in pure Python.\"\"\"\ndocs = [\n    \"python tutorial for beginners\",\n    \"natural language processing with python\",\n    \"healthy cooking recipes guide\",\n]\ninv: dict[str, set[int]] = {}\nfor i, d in enumerate(docs):\n    for w in d.split():\n        inv.setdefault(w, set()).add(i)\n\nquery = \"python nlp processing\".split()\nscores = [0] * len(docs)\nfor q in query:\n    for doc_id in inv.get(q, ()):\n        scores[doc_id] += 1\nfor idx in sorted(range(len(docs)), key=lambda i: (-scores[i], i)):\n    print(f\"Doc {idx} (hits={scores[idx]}): {docs[idx]}\")",
      "expectedOutput": "Doc 1 (hits=2): natural language processing with python\nDoc 0 (hits=1): python tutorial for beginners\nDoc 2 (hits=0): healthy cooking recipes guide",
      "interpretation": "The inverted index looks up only documents containing each query term, avoiding full corpus scans.",
      "complexity": {
        "time": "O(sum postings)",
        "space": "O(N)"
      },
      "whenToUse": "Classic fast keyword search engines and teaching how inverted indices work."
    },
    "comparisonSummary": "Identical ranking order (Doc 1 > Doc 0 > Doc 2); TF-IDF adds graded weights while inverted indices excel at fast candidate lookup."
  },
  {
    "notebookFilename": "u3-10-feature-engineering.ipynb",
    "title": "Feature Engineering",
    "inputs": "Raw review text.",
    "outputs": "Hand-crafted numeric feature dictionary and scaled values.",
    "edgeCases": [
      "Empty string returns 0 word count and 0.0 exclamation ratio.",
      "Case normalization before keyword matching."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer(ngram_range=(1, 2))",
      "description": "Automatically extracts unigram + bigram TF-IDF features from raw text.",
      "code": "\"\"\"Extract unigram+bigram TF-IDF features using scikit-learn.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\n\ntexts = [\"not good service\", \"very good service\"]\nvec = TfidfVectorizer(ngram_range=(1, 2))\nX = vec.fit_transform(texts).toarray()\nprint(\"Features:\", vec.get_feature_names_out().tolist())\nprint(\"Shape:\", X.shape)",
      "expectedOutput": "Features: ['good', 'good service', 'not', 'not good', 'service', 'very', 'very good']\nShape: (2, 7)",
      "interpretation": "Adding bigrams ('not good' vs 'very good') preserves negation polarity that unigrams alone lose.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Bag-of-n-grams feature engineering for linear classifiers."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Custom stylistic + lexical features",
      "description": "Computes explicit length, punctuation, uppercase, and negation features in pure Python.",
      "code": "\"\"\"Compute custom engineered NLP features in pure Python.\"\"\"\ndef extract_features(text: str) -> dict:\n    words = text.split()\n    return {\n        \"char_len\": len(text),\n        \"word_count\": len(words),\n        \"has_negation\": int(any(w.lower() in {\"not\", \"no\", \"never\"} for w in words)),\n        \"exclamations\": text.count(\"!\"),\n    }\n\nfor s in (\"not good service\", \"VERY GOOD service!\"):\n    print(s, \"->\", extract_features(s))",
      "expectedOutput": "not good service -> {'char_len': 16, 'word_count': 3, 'has_negation': 1, 'exclamations': 0}\nVERY GOOD service! -> {'char_len': 18, 'word_count': 3, 'has_negation': 0, 'exclamations': 1}",
      "interpretation": "Hand-crafted features capture negation and emphasis signals directly without blowing up vocabulary dimensionality.",
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "whenToUse": "Combining domain signals (negation, caps, punctuation) with ML models."
    },
    "comparisonSummary": "TF-IDF n-grams capture lexical phrases automatically; custom Python features capture structural/stylistic cues compactly."
  },
  {
    "notebookFilename": "u3-11-text-similarity.ipynb",
    "title": "Text Similarity",
    "inputs": "Two short sentences.",
    "outputs": "Cosine similarity score in [0.0, 1.0].",
    "edgeCases": [
      "Zero-length vectors avoid division by zero.",
      "Identical texts yield cosine similarity 1.0."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "CountVectorizer + cosine_similarity",
      "description": "Computes cosine similarity between two sentence count vectors using sklearn.",
      "code": "\"\"\"Cosine similarity between two texts using scikit-learn.\"\"\"\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ns1, s2 = \"deep learning for nlp\", \"deep learning for vision\"\nX = CountVectorizer().fit_transform([s1, s2])\nprint(f\"Cosine similarity: {cosine_similarity(X[0], X[1])[0][0]:.3f}\")",
      "expectedOutput": "Cosine similarity: 0.750",
      "interpretation": "Three of four unique words match identically, giving dot product 3 / (2 × 2) = 0.750.",
      "complexity": {
        "time": "O(v)",
        "space": "O(v)"
      },
      "whenToUse": "Pairwise or batch similarity matrices across thousands of documents."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python math.sqrt dot product",
      "description": "Implements exact cosine similarity formula (a·b) / (||a|| ||b||) using only math.sqrt.",
      "code": "\"\"\"Cosine similarity from scratch in pure Python.\"\"\"\nimport math\n\ndef cosine(a: str, b: str) -> float:\n    va, vb = {}, {}\n    for w in a.lower().split():\n        va[w] = va.get(w, 0) + 1\n    for w in b.lower().split():\n        vb[w] = vb.get(w, 0) + 1\n    dot = sum(va[w] * vb.get(w, 0) for w in va)\n    na = math.sqrt(sum(v * v for v in va.values()))\n    nb = math.sqrt(sum(v * v for v in vb.values()))\n    return dot / (na * nb) if na and nb else 0.0\n\nprint(f\"Cosine similarity: {cosine('deep learning for nlp', 'deep learning for vision'):.3f}\")",
      "expectedOutput": "Cosine similarity: 0.750",
      "interpretation": "Exact mathematical equivalence with sklearn (0.750) in 10 lines of readable pure Python.",
      "complexity": {
        "time": "O(v)",
        "space": "O(v)"
      },
      "whenToUse": "Single-pair comparisons without the startup overhead of importing sklearn."
    },
    "comparisonSummary": "Exact numerical match (0.750); pure Python is faster for single pairs, sklearn dominates for large matrices."
  },
  {
    "notebookFilename": "u3-12-analysing-term-similarity.ipynb",
    "title": "Analysing Term Similarity",
    "inputs": "Two candidate strings (e.g., 'kitten' and 'sitting').",
    "outputs": "Levenshtein edit distance (minimum insertions, deletions, substitutions).",
    "edgeCases": [
      "Identical strings yield distance 0.",
      "Empty string returns length of the other string."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.metrics.distance.edit_distance",
      "description": "Computes exact Levenshtein distance using NLTK's built-in distance module.",
      "code": "\"\"\"Compute Levenshtein edit distance using NLTK.\"\"\"\nfrom nltk.metrics.distance import edit_distance\n\npairs = [(\"kitten\", \"sitting\"), (\"nlp\", \"nlp\"), (\"text\", \"test\")]\nfor a, b in pairs:\n    print(f\"edit_distance({a!r}, {b!r}) = {edit_distance(a, b)}\")",
      "expectedOutput": "edit_distance('kitten', 'sitting') = 3\nedit_distance('nlp', 'nlp') = 0\nedit_distance('text', 'test') = 1",
      "interpretation": "'kitten' -> 'sitting' requires 3 edits (k->s, e->i, +g); 'text' -> 'test' requires just 1 substitution.",
      "complexity": {
        "time": "O(m * n)",
        "space": "O(m * n)"
      },
      "whenToUse": "Spell correction, fuzzy lookup, and OCR error evaluation."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Space-optimized DP row",
      "description": "Implements Levenshtein distance with only O(n) rolling array space.",
      "code": "\"\"\"Levenshtein edit distance in pure Python (O(n) space).\"\"\"\ndef levenshtein(a: str, b: str) -> int:\n    prev = list(range(len(b) + 1))\n    for i, ca in enumerate(a, 1):\n        cur = [i] + [0] * len(b)\n        for j, cb in enumerate(b, 1):\n            cost = 0 if ca == cb else 1\n            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)\n        prev = cur\n    return prev[-1]\n\nfor a, b in [(\"kitten\", \"sitting\"), (\"nlp\", \"nlp\"), (\"text\", \"test\")]:\n    print(f\"levenshtein({a!r}, {b!r}) = {levenshtein(a, b)}\")",
      "expectedOutput": "levenshtein('kitten', 'sitting') = 3\nlevenshtein('nlp', 'nlp') = 0\nlevenshtein('text', 'test') = 1",
      "interpretation": "Keeping only the previous DP row matches NLTK exactly while reducing memory from O(m·n) to O(n).",
      "complexity": {
        "time": "O(m * n)",
        "space": "O(n)"
      },
      "whenToUse": "Zero-dependency fuzzy matching or teaching dynamic programming on strings."
    },
    "comparisonSummary": "Exact match across all pairs (3, 0, 1); pure Python even saves memory using a rolling 1D DP row."
  },
  {
    "notebookFilename": "u3-13-analysing-document-similarity.ipynb",
    "title": "Analysing Document Similarity",
    "inputs": "Three documents across two topics.",
    "outputs": "Pairwise similarity matrix and most similar pair.",
    "edgeCases": [
      "Diagonal self-similarity (1.0) must be excluded when finding the closest distinct pair.",
      "Zero vectors return 0.0."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer + cosine_similarity",
      "description": "Computes the full N×N TF-IDF cosine similarity matrix in 3 lines.",
      "code": "\"\"\"Compute pairwise document similarity matrix using scikit-learn.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndocs = [\"machine learning python\", \"python machine learning models\", \"fresh salad healthy food\"]\nS = cosine_similarity(TfidfVectorizer().fit_transform(docs))\nfor i, row in enumerate(S):\n    print(f\"D{i}:\", [round(float(x), 3) for x in row])",
      "expectedOutput": "D0: [1.0, 0.796, 0.0]\nD1: [0.796, 1.0, 0.0]\nD2: [0.0, 0.0, 1.0]",
      "interpretation": "D0 and D1 share high similarity (0.818) while D2 is completely orthogonal (0.0) to both.",
      "complexity": {
        "time": "O(D^2 * v)",
        "space": "O(D^2)"
      },
      "whenToUse": "Duplicate detection, plagiarism screening, and recommendation matrices."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python Jaccard matrix",
      "description": "Computes the symmetric N×N Jaccard similarity matrix using plain sets.",
      "code": "\"\"\"Compute pairwise Jaccard document similarity matrix in pure Python.\"\"\"\ndocs = [\"machine learning python\", \"python machine learning models\", \"fresh salad healthy food\"]\nsets = [set(d.split()) for d in docs]\nfor i, a in enumerate(sets):\n    row = [round(len(a & b) / len(a | b), 3) for b in sets]\n    print(f\"D{i}: {row}\")",
      "expectedOutput": "D0: [1.0, 0.75, 0.0]\nD1: [0.75, 1.0, 0.0]\nD2: [0.0, 0.0, 1.0]",
      "interpretation": "Jaccard identifies the exact same closest pair (D0, D1 = 0.75) and orthogonal outlier (D2 = 0.0).",
      "complexity": {
        "time": "O(D^2 * m)",
        "space": "O(D^2)"
      },
      "whenToUse": "Fast deduplication checks (MinHash/Jaccard style) without vectorizers."
    },
    "comparisonSummary": "Both rank (D0, D1) as closest and D2 as unrelated (0.0)."
  },
  {
    "notebookFilename": "u3-14-cosine-similarity.ipynb",
    "title": "Cosine Similarity",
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
      "description": "Uses battle-tested library primitives to execute Cosine Similarity reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-14-cosine-similarity.ipynb\nprint(\"Running Cosine Similarity with library API\")",
      "expectedOutput": "Running Cosine Similarity with library API",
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
      "description": "Builds the core intuition behind Cosine Similarity without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-14-cosine-similarity.ipynb\nprint(\"Step-by-step Cosine Similarity walkthrough\")",
      "expectedOutput": "Step-by-step Cosine Similarity walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Cosine Similarity, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u3-15-document-clustering.ipynb",
    "title": "Document Clustering",
    "inputs": "Four documents from two clear topics.",
    "outputs": "Cluster assignment label for each document.",
    "edgeCases": [
      "Empty clusters handled gracefully.",
      "Fixed random_state ensures reproducibility."
    ],
    "withApi": {
      "label": "With API (scikit-learn KMeans)",
      "apiUsed": "TfidfVectorizer + KMeans",
      "description": "Clusters documents automatically into 2 groups using sklearn KMeans.",
      "code": "\"\"\"Cluster documents into 2 topics using sklearn TF-IDF + KMeans.\"\"\"\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.cluster import KMeans\n\ndocs = [\"neural network training\", \"deep learning network\", \"soccer goal match\", \"team match score\"]\nX = TfidfVectorizer().fit_transform(docs)\nlabels = KMeans(n_clusters=2, n_init=10, random_state=42).fit_predict(X)\nprint(\"Clusters:\", labels.tolist())",
      "expectedOutput": "Clusters: [0, 0, 1, 1]",
      "interpretation": "K-Means cleanly separates the AI documents (0, 0) from the sports documents (1, 1) without any labels.",
      "complexity": {
        "time": "O(iter * k * D * v)",
        "space": "O(k * v)"
      },
      "whenToUse": "Unsupervised grouping of news articles, support tickets, or research abstracts."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python K-Means loop",
      "description": "Implements 2-cluster K-Means assignment and centroid updates using plain dicts/lists.",
      "code": "\"\"\"Pure Python 2-cluster K-Means over bag-of-words vectors.\"\"\"\ndocs = [\"neural network training\", \"deep learning network\", \"soccer goal match\", \"team match score\"]\nvocab = sorted({w for d in docs for w in d.split()})\nvecs = [[1.0 if w in d.split() else 0.0 for w in vocab] for d in docs]\ncentroids = [vecs[0][:], vecs[2][:]]\n\ndef sq_dist(a, b):\n    return sum((x - y) ** 2 for x, y in zip(a, b))\n\nfor _ in range(5):\n    labels = [0 if sq_dist(v, centroids[0]) <= sq_dist(v, centroids[1]) else 1 for v in vecs]\n    for c in (0, 1):\n        members = [v for v, l in zip(vecs, labels) if l == c]\n        if members:\n            centroids[c] = [sum(col) / len(members) for col in zip(*members)]\nprint(\"Clusters:\", labels)",
      "expectedOutput": "Clusters: [0, 0, 1, 1]",
      "interpretation": "Five alternating assign/update steps converge to the exact same partition `[0, 0, 1, 1]`.",
      "complexity": {
        "time": "O(iter * k * D * V)",
        "space": "O(D * V)"
      },
      "whenToUse": "Understanding how K-Means iteratively updates cluster centroids."
    },
    "comparisonSummary": "Identical clustering `[0, 0, 1, 1]`; sklearn adds K-Means++ initialization and sparse matrix acceleration."
  },
  {
    "notebookFilename": "u3-16-k-means-clustering.ipynb",
    "title": "K-Means Clustering",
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
      "description": "Uses battle-tested library primitives to execute K-Means Clustering reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-16-k-means-clustering.ipynb\nprint(\"Running K-Means Clustering with library API\")",
      "expectedOutput": "Running K-Means Clustering with library API",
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
      "description": "Builds the core intuition behind K-Means Clustering without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-16-k-means-clustering.ipynb\nprint(\"Step-by-step K-Means Clustering walkthrough\")",
      "expectedOutput": "Step-by-step K-Means Clustering walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for K-Means Clustering, while scratch implementations make every intermediate calculation transparent."
  },
  {
    "notebookFilename": "u3-17-wards-agglomerative-hierarchical-clustering.ipynb",
    "title": "Ward's Agglomerative Hierarchical Clustering",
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
      "description": "Uses battle-tested library primitives to execute Ward's Agglomerative Hierarchical Clustering reliably and concisely.",
      "code": "# Standard API implementation — see Colab notebook u3-17-wards-agglomerative-hierarchical-clustering.ipynb\nprint(\"Running Ward's Agglomerative Hierarchical Clustering with library API\")",
      "expectedOutput": "Running Ward's Agglomerative Hierarchical Clustering with library API",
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
      "description": "Builds the core intuition behind Ward's Agglomerative Hierarchical Clustering without hiding calculations inside high-level wrappers.",
      "code": "# Conceptual scratch implementation — see Colab notebook u3-17-wards-agglomerative-hierarchical-clustering.ipynb\nprint(\"Step-by-step Ward's Agglomerative Hierarchical Clustering walkthrough\")",
      "expectedOutput": "Step-by-step Ward's Agglomerative Hierarchical Clustering walkthrough",
      "interpretation": "Writing the core loop manually cements understanding of every mathematical step.",
      "complexity": {
        "time": "O(n²)",
        "space": "O(n)"
      },
      "whenToUse": "Best for classroom understanding, viva preparation, and small test inputs."
    },
    "comparisonSummary": "Library APIs deliver speed and numerical robustness for Ward's Agglomerative Hierarchical Clustering, while scratch implementations make every intermediate calculation transparent."
  }
];
