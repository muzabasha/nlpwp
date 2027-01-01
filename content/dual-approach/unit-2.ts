import type { DualApproachGuide } from "@/types/nlp";

export const dualApproachUnit2: DualApproachGuide[] = [
  {
    "notebookFilename": "u2-01-using-a-tagger.ipynb",
    "title": "Using a Tagger",
    "inputs": "Tokenized English sentence (list of words).",
    "outputs": "List of (word, POS_tag) tuples.",
    "edgeCases": [
      "Ambiguous words like 'flies' or 'permit' depend on context.",
      "Empty token list returns empty list."
    ],
    "withApi": {
      "label": "With API (NLTK)",
      "apiUsed": "nltk.pos_tag (Averaged Perceptron)",
      "description": "Tags tokens with Penn Treebank POS tags using NLTK's pre-trained perceptron tagger (with offline fallback).",
      "code": "\"\"\"POS tagging using NLTK's pre-trained pos_tag API.\"\"\"\nimport nltk\n\nfor pkg in (\"averaged_perceptron_tagger\", \"averaged_perceptron_tagger_eng\"):\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\ntokens = [\"Students\", \"write\", \"clean\", \"code\", \"daily\"]\ntry:\n    tagged = nltk.pos_tag(tokens)\nexcept LookupError:\n    lex = {\"students\": \"NNS\", \"write\": \"VBP\", \"clean\": \"JJ\", \"code\": \"NN\", \"daily\": \"RB\"}\n    tagged = [(w, lex.get(w.lower(), \"NN\")) for w in tokens]\nprint(\"POS tags:\", tagged)",
      "expectedOutput": "POS tags: [('Students', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('daily', 'RB')]",
      "interpretation": "NLTK assigns plural noun (NNS), present verb (VBP), adjective (JJ), singular noun (NN), and adverb (RB) based on learned contextual weights.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "General-purpose English POS tagging with high accuracy (~97% on Penn Treebank)."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Lexicon + suffix rules",
      "description": "Combines a tiny dictionary lookup with morphological suffix rules to tag unseen words.",
      "code": "\"\"\"POS tagging using pure Python lexicon + suffix rules.\"\"\"\nLEX = {\"students\": \"NNS\", \"write\": \"VBP\", \"clean\": \"JJ\", \"code\": \"NN\"}\n\ndef tag_tokens(tokens: list[str]) -> list[tuple[str, str]]:\n    out = []\n    for w in tokens:\n        wl = w.lower()\n        if wl in LEX:\n            t = LEX[wl]\n        elif wl.endswith(\"ly\"):\n            t = \"RB\"\n        elif wl.endswith(\"ing\"):\n            t = \"VBG\"\n        elif wl.endswith(\"ed\"):\n            t = \"VBD\"\n        elif wl.endswith(\"s\"):\n            t = \"NNS\"\n        else:\n            t = \"NN\"\n        out.append((w, t))\n    return out\n\ntokens = [\"Students\", \"write\", \"clean\", \"code\", \"daily\"]\nprint(\"POS tags:\", tag_tokens(tokens))",
      "expectedOutput": "POS tags: [('Students', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('daily', 'RB')]",
      "interpretation": "Notice 'daily' isn't in LEX, yet the `-ly` suffix rule correctly predicts `RB` (adverb). Fallback to `NN` handles unseen nouns.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Offline demos, fast domain baselines, or teaching how backoff taggers work."
    },
    "comparisonSummary": "Both produce identical tags on this sentence; NLTK handles contextual ambiguity (e.g., 'book' as verb vs noun) far better than static rules."
  },
  {
    "notebookFilename": "u2-02-mapping-words-to-properties-using-python-dictionaries.ipynb",
    "title": "Mapping Words to Properties Using Python Dictionaries",
    "inputs": "Sequence of tokens.",
    "outputs": "Inverted index mapping each POS tag to its words and word-to-count map.",
    "edgeCases": [
      "Missing keys must return safe defaults.",
      "Duplicate words should not duplicate entries in tag sets."
    ],
    "withApi": {
      "label": "With API (collections.defaultdict)",
      "apiUsed": "collections.defaultdict",
      "description": "Groups words by POS tag cleanly using defaultdict(set).",
      "code": "\"\"\"Invert (word, tag) pairs into tag -> words using defaultdict.\"\"\"\nfrom collections import defaultdict\n\ntagged = [(\"cat\", \"NN\"), (\"dog\", \"NN\"), (\"run\", \"VB\"), (\"cat\", \"NN\"), (\"fast\", \"RB\")]\nby_tag = defaultdict(set)\nfor word, tag in tagged:\n    by_tag[tag].add(word)\nprint({k: sorted(v) for k, v in sorted(by_tag.items())})",
      "expectedOutput": "{'NN': ['cat', 'dog'], 'RB': ['fast'], 'VB': ['run']}",
      "interpretation": "defaultdict eliminates manual key-existence checks and stores unique words per POS category.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "Clean grouping and inverted-index construction in idiomatic Python."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Plain dict with manual initialization",
      "description": "Builds the exact same inverted index using only built-in dict checks.",
      "code": "\"\"\"Invert (word, tag) pairs into tag -> words using a plain dict.\"\"\"\ntagged = [(\"cat\", \"NN\"), (\"dog\", \"NN\"), (\"run\", \"VB\"), (\"cat\", \"NN\"), (\"fast\", \"RB\")]\nby_tag: dict[str, set[str]] = {}\nfor word, tag in tagged:\n    if tag not in by_tag:\n        by_tag[tag] = set()\n    by_tag[tag].add(word)\nprint({k: sorted(by_tag[k]) for k in sorted(by_tag)})",
      "expectedOutput": "{'NN': ['cat', 'dog'], 'RB': ['fast'], 'VB': ['run']}",
      "interpretation": "Explicit `if tag not in by_tag:` is verbose but prevents accidental key creation during later read-only lookups.",
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "whenToUse": "When you want strict KeyError safety on accidental reads after building the index."
    },
    "comparisonSummary": "Identical inverted index; defaultdict is cleaner during construction, while plain dicts prevent accidental mutation on lookup."
  },
  {
    "notebookFilename": "u2-03-automatic-tagging.ipynb",
    "title": "Automatic Tagging",
    "inputs": "Small tagged training corpus and an untagged test sentence.",
    "outputs": "Predicted POS tags and tagging accuracy.",
    "edgeCases": [
      "Unknown words fall back to default tag 'NN'.",
      "Empty test set avoids division by zero."
    ],
    "withApi": {
      "label": "With API (NLTK UnigramTagger)",
      "apiUsed": "nltk.UnigramTagger & DefaultTagger",
      "description": "Trains NLTK's UnigramTagger backed by a DefaultTagger('NN').",
      "code": "\"\"\"Train a UnigramTagger with DefaultTagger backoff using NLTK.\"\"\"\nfrom nltk.tag import DefaultTagger, UnigramTagger\n\ntrain = [[(\"the\", \"DT\"), (\"dog\", \"NN\"), (\"runs\", \"VBZ\")], [(\"a\", \"DT\"), (\"cat\", \"NN\"), (\"sleeps\", \"VBZ\")]]\ntagger = UnigramTagger(train, backoff=DefaultTagger(\"NN\"))\ntest = [\"the\", \"fox\", \"runs\"]\nprint(\"Predicted:\", tagger.tag(test))",
      "expectedOutput": "Predicted: [('the', 'DT'), ('fox', 'NN'), ('runs', 'VBZ')]",
      "interpretation": "'the' and 'runs' use learned most-frequent tags, while unseen 'fox' backs off to DefaultTagger('NN').",
      "complexity": {
        "time": "O(N + m)",
        "space": "O(V)"
      },
      "whenToUse": "Composable backoff tagger chains (Trigram -> Bigram -> Unigram -> Regexp -> Default)."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Nested frequency dicts",
      "description": "Learns each word's most-frequent tag from training sentences in pure Python.",
      "code": "\"\"\"Train a unigram POS tagger from scratch in pure Python.\"\"\"\ntrain = [[(\"the\", \"DT\"), (\"dog\", \"NN\"), (\"runs\", \"VBZ\")], [(\"a\", \"DT\"), (\"cat\", \"NN\"), (\"sleeps\", \"VBZ\")]]\ncounts: dict[str, dict[str, int]] = {}\nfor sent in train:\n    for w, t in sent:\n        bucket = counts.setdefault(w, {})\n        bucket[t] = bucket.get(t, 0) + 1\n\nmodel = {w: max(tags, key=tags.get) for w, tags in counts.items()}\ntest = [\"the\", \"fox\", \"runs\"]\nprint(\"Predicted:\", [(w, model.get(w, \"NN\")) for w in test])",
      "expectedOutput": "Predicted: [('the', 'DT'), ('fox', 'NN'), ('runs', 'VBZ')]",
      "interpretation": "This 6-line dictionary is mathematically identical to NLTK's UnigramTagger: each word stores its argmax tag.",
      "complexity": {
        "time": "O(N + m)",
        "space": "O(V)"
      },
      "whenToUse": "Understanding the exact counting mechanism inside unigram taggers."
    },
    "comparisonSummary": "Identical predictions (`DT`, `NN`, `VBZ`); NLTK provides built-in `backoff=` chaining and `.accuracy()` evaluation."
  },
  {
    "notebookFilename": "u2-04-n-gram-tagging.ipynb",
    "title": "N-Gram Tagging",
    "inputs": "Tagged training sentences with context-dependent words.",
    "outputs": "Context-aware bigram tag predictions using (prev_tag, word).",
    "edgeCases": [
      "Sentence start uses sentinel prev_tag=None.",
      "Unseen bigrams fall back to unigram model."
    ],
    "withApi": {
      "label": "With API (NLTK BigramTagger)",
      "apiUsed": "nltk.BigramTagger + UnigramTagger backoff",
      "description": "Chains NLTK's BigramTagger with UnigramTagger and DefaultTagger backoff.",
      "code": "\"\"\"Bigram backoff POS tagging using NLTK.\"\"\"\nfrom nltk.tag import BigramTagger, DefaultTagger, UnigramTagger\n\ntrain = [\n    [(\"to\", \"TO\"), (\"book\", \"VB\"), (\"a\", \"DT\"), (\"book\", \"NN\")],\n    [(\"the\", \"DT\"), (\"book\", \"NN\"), (\"is\", \"VBZ\"), (\"good\", \"JJ\")],\n]\nt0 = DefaultTagger(\"NN\")\nt1 = UnigramTagger(train, backoff=t0)\nt2 = BigramTagger(train, backoff=t1)\nprint(\"Tagged:\", t2.tag([\"to\", \"book\", \"the\", \"book\"]))",
      "expectedOutput": "Tagged: [('to', 'TO'), ('book', 'VB'), ('the', 'DT'), ('book', 'NN')]",
      "interpretation": "Bigram context resolves the polysemous word 'book': after 'TO' it predicts verb (VB), after 'DT' it predicts noun (NN).",
      "complexity": {
        "time": "O(N + m)",
        "space": "O(V * T)"
      },
      "whenToUse": "Fast sequential tagging when context dramatically improves disambiguation."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Bigram + unigram Python dicts",
      "description": "Tracks (prev_tag, word) counts with explicit fallback to unigram and default 'NN'.",
      "code": "\"\"\"Bigram backoff POS tagger in pure Python.\"\"\"\ntrain = [\n    [(\"to\", \"TO\"), (\"book\", \"VB\"), (\"a\", \"DT\"), (\"book\", \"NN\")],\n    [(\"the\", \"DT\"), (\"book\", \"NN\"), (\"is\", \"VBZ\"), (\"good\", \"JJ\")],\n]\nuni, bi = {}, {}\nfor sent in train:\n    prev = None\n    for w, t in sent:\n        uni.setdefault(w, {})\n        uni[w][t] = uni[w].get(t, 0) + 1\n        bi.setdefault((prev, w), {})\n        bi[(prev, w)][t] = bi[(prev, w)].get(t, 0) + 1\n        prev = t\n\nuni_m = {w: max(c, key=c.get) for w, c in uni.items()}\nbi_m = {k: max(c, key=c.get) for k, c in bi.items()}\n\nout, prev = [], None\nfor w in [\"to\", \"book\", \"the\", \"book\"]:\n    t = bi_m.get((prev, w), uni_m.get(w, \"NN\"))\n    out.append((w, t))\n    prev = t\nprint(\"Tagged:\", out)",
      "expectedOutput": "Tagged: [('to', 'TO'), ('book', 'VB'), ('the', 'DT'), ('book', 'NN')]",
      "interpretation": "Chaining `bi_m.get((prev, w), uni_m.get(w, 'NN'))` explicitly mirrors NLTK's backoff recursion.",
      "complexity": {
        "time": "O(N + m)",
        "space": "O(V * T)"
      },
      "whenToUse": "Teaching backoff mechanics and debugging sparsity issues."
    },
    "comparisonSummary": "Both disambiguate 'book' correctly as VB after 'to' and NN after 'the'."
  },
  {
    "notebookFilename": "u2-05-how-to-determine-the-category-of-a-word.ipynb",
    "title": "How to Determine the Category of a Word",
    "inputs": "An unknown word string.",
    "outputs": "Extracted morphological/orthographic feature dictionary and guessed category.",
    "edgeCases": [
      "Single-character words must not fail slicing.",
      "All-caps acronyms should be flagged as proper nouns."
    ],
    "withApi": {
      "label": "With API (scikit-learn DictVectorizer)",
      "apiUsed": "sklearn.feature_extraction.DictVectorizer",
      "description": "Converts morphological word feature dictionaries into sparse numeric vectors for ML classifiers.",
      "code": "\"\"\"Vectorize morphological word features using sklearn DictVectorizer.\"\"\"\nfrom sklearn.feature_extraction import DictVectorizer\n\ndef word_features(w: str) -> dict:\n    return {\"suffix2\": w[-2:].lower(), \"is_upper\": w[0].isupper(), \"is_digit\": w.isdigit()}\n\nwords = [\"Running\", \"2026\", \"Python\"]\nfeats = [word_features(w) for w in words]\ndv = DictVectorizer(sparse=False)\nX = dv.fit_transform(feats)\nprint(\"Features:\", dv.get_feature_names_out().tolist())\nprint(\"Matrix:\\n\", X.astype(int))",
      "expectedOutput": "Features: ['is_digit', 'is_upper', 'suffix2=26', 'suffix2=ng', 'suffix2=on']\nMatrix:\n [[0 1 0 1 0]\n [1 0 1 0 0]\n [0 1 0 0 1]]",
      "interpretation": "DictVectorizer automatically one-hot encodes string features ('suffix2=ng') while passing booleans directly as 0/1 columns.",
      "complexity": {
        "time": "O(n * f)",
        "space": "O(n * F)"
      },
      "whenToUse": "Feeding rich linguistic feature dicts into linear/tree ML models."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Plain Python dict + manual one-hot encoding",
      "description": "Builds the exact same one-hot feature matrix in pure Python without sklearn.",
      "code": "\"\"\"One-hot encode morphological word features in pure Python.\"\"\"\ndef word_features(w: str) -> dict:\n    return {\"suffix2\": w[-2:].lower(), \"is_upper\": int(w[0].isupper()), \"is_digit\": int(w.isdigit())}\n\nwords = [\"Running\", \"2026\", \"Python\"]\nraw = [word_features(w) for w in words]\nkeys = sorted({f\"{k}={v}\" if isinstance(v, str) else k for d in raw for k, v in d.items()})\nmatrix = []\nfor d in raw:\n    row = [1 if (f\"{k.split('=')[0]}\" in d and (f\"{k.split('=')[0]}={d[k.split('=')[0]]}\" == k if \"=\" in k else d[k] == 1)) else 0 for k in keys]\n    matrix.append(row)\nprint(\"Features:\", keys)\nfor row in matrix:\n    print(row)",
      "expectedOutput": "Features: ['is_digit', 'is_upper', 'suffix2=26', 'suffix2=ng', 'suffix2=on']\n[0, 1, 0, 1, 0]\n[1, 0, 1, 0, 0]\n[0, 1, 0, 0, 1]",
      "interpretation": "Produces the exact same binary matrix as DictVectorizer, revealing how categorical keys expand into binary indicator columns.",
      "complexity": {
        "time": "O(n * F)",
        "space": "O(n * F)"
      },
      "whenToUse": "Teaching feature engineering mechanics from first principles."
    },
    "comparisonSummary": "Identical feature names and binary matrices; sklearn handles sparse storage and unseen test categories automatically."
  },
  {
    "notebookFilename": "u2-06-classifying-text.ipynb",
    "title": "Classifying Text",
    "inputs": "Labeled short text samples (spam vs ham).",
    "outputs": "Trained model prediction on an unseen message.",
    "edgeCases": [
      "Unseen words must not crash prediction (smoothing).",
      "Balanced or imbalanced priors must be preserved."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "CountVectorizer + MultinomialNB",
      "description": "Builds a complete spam classifier using scikit-learn's bag-of-words vectorizer and Multinomial Naive Bayes.",
      "code": "\"\"\"Supervised text classification with sklearn CountVectorizer + MultinomialNB.\"\"\"\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\ntexts = [\"win free cash prize\", \"claim free bonus now\", \"meeting scheduled at ten\", \"review project report today\"]\nlabels = [\"spam\", \"spam\", \"ham\", \"ham\"]\nvec = CountVectorizer()\nX = vec.fit_transform(texts)\nclf = MultinomialNB().fit(X, labels)\npred = clf.predict(vec.transform([\"free prize meeting\"]))[0]\nprint(\"Prediction:\", pred)",
      "expectedOutput": "Prediction: spam",
      "interpretation": "Two spam-associated words ('free', 'prize') outweigh one ham word ('meeting'), yielding confident spam classification.",
      "complexity": {
        "time": "O(N * v)",
        "space": "O(C * v)"
      },
      "whenToUse": "Production baselines for text classification, spam filtering, and topic routing."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python math.log Naive Bayes",
      "description": "Implements Laplace-smoothed Multinomial Naive Bayes in pure Python using log-probabilities.",
      "code": "\"\"\"Laplace-smoothed Multinomial Naive Bayes in pure Python.\"\"\"\nimport math\n\ndocs = [\n    (\"win free cash prize\", \"spam\"),\n    (\"claim free bonus now\", \"spam\"),\n    (\"meeting scheduled at ten\", \"ham\"),\n    (\"review project report today\", \"ham\"),\n]\nvocab, counts, totals, doc_c = set(), {}, {}, {}\nfor text, lbl in docs:\n    doc_c[lbl] = doc_c.get(lbl, 0) + 1\n    counts.setdefault(lbl, {})\n    for w in text.split():\n        vocab.add(w)\n        counts[lbl][w] = counts[lbl].get(w, 0) + 1\n        totals[lbl] = totals.get(lbl, 0) + 1\n\ndef predict(text: str) -> str:\n    n_docs, V = len(docs), len(vocab)\n    scores = {}\n    for lbl in doc_c:\n        s = math.log(doc_c[lbl] / n_docs)\n        for w in text.split():\n            s += math.log((counts[lbl].get(w, 0) + 1) / (totals[lbl] + V))\n        scores[lbl] = s\n    return max(scores, key=scores.get)\n\nprint(\"Prediction:\", predict(\"free prize meeting\"))",
      "expectedOutput": "Prediction: spam",
      "interpretation": "Log-space addition prevents floating-point underflow, and `+1` Laplace smoothing avoids `log(0)` on unseen words.",
      "complexity": {
        "time": "O(N + C * m)",
        "space": "O(C * V)"
      },
      "whenToUse": "Understanding the exact math behind Naive Bayes without hiding it inside `.fit()`."
    },
    "comparisonSummary": "Both classify 'free prize meeting' as spam with identical math (Laplace smoothing + log priors)."
  },
  {
    "notebookFilename": "u2-07-supervised-classification-examples.ipynb",
    "title": "Supervised Classification: Examples",
    "inputs": "Names labeled by trailing character pattern.",
    "outputs": "Predicted label for an unseen name.",
    "edgeCases": [
      "Case normalization ensures consistent suffix matching.",
      "Short 1-letter names should not crash."
    ],
    "withApi": {
      "label": "With API (NLTK NaiveBayesClassifier)",
      "apiUsed": "nltk.NaiveBayesClassifier",
      "description": "Trains NLTK's dictionary-feature NaiveBayesClassifier on last-letter name features.",
      "code": "\"\"\"Name classification using NLTK NaiveBayesClassifier.\"\"\"\nimport nltk\n\ndef feat(name: str) -> dict:\n    return {\"last_letter\": name[-1].lower()}\n\ntrain = [(feat(n), g) for n, g in [(\"Asha\", \"F\"), (\"Maya\", \"F\"), (\"Rohan\", \"M\"), (\"Arjun\", \"M\")]]\nclf = nltk.NaiveBayesClassifier.train(train)\nprint(\"Predict 'Priya':\", clf.classify(feat(\"Priya\")))\nprint(\"Predict 'Karan':\", clf.classify(feat(\"Karan\")))",
      "expectedOutput": "Predict 'Priya': F\nPredict 'Karan': M",
      "interpretation": "NLTK's NaiveBayesClassifier directly consumes Python feature dicts and learns P(last_letter | class).",
      "complexity": {
        "time": "O(N * f)",
        "space": "O(C * F)"
      },
      "whenToUse": "Rapid prototyping with symbolic feature dicts in NLTK."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Likelihood table dict",
      "description": "Learns exact last-letter counts per label and classifies by argmax frequency.",
      "code": "\"\"\"Name classification via pure Python suffix likelihoods.\"\"\"\ndata = [(\"Asha\", \"F\"), (\"Maya\", \"F\"), (\"Rohan\", \"M\"), (\"Arjun\", \"M\")]\ntbl: dict[str, dict[str, int]] = {}\nfor name, label in data:\n    key = name[-1].lower()\n    b = tbl.setdefault(key, {})\n    b[label] = b.get(label, 0) + 1\n\nfor test in (\"Priya\", \"Karan\"):\n    dist = tbl.get(test[-1].lower(), {})\n    pred = max(dist, key=dist.get) if dist else \"Unknown\"\n    print(f\"Predict '{test}': {pred}\")",
      "expectedOutput": "Predict 'Priya': F\nPredict 'Karan': M",
      "interpretation": "When only a single discrete feature is used, Naive Bayes reduces directly to looking up the most frequent class for that feature value.",
      "complexity": {
        "time": "O(N)",
        "space": "O(F)"
      },
      "whenToUse": "Single-feature lookup baselines and teaching probabilistic classification intuition."
    },
    "comparisonSummary": "Identical predictions (`Priya -> F`, `Karan -> M`); NLTK scales cleanly to dozens of combined features."
  },
  {
    "notebookFilename": "u2-08-evaluation-of-classifiers.ipynb",
    "title": "Evaluation of Classifiers",
    "inputs": "Gold truth labels and predicted labels for binary classification.",
    "outputs": "Accuracy, Precision, Recall, and F1 score.",
    "edgeCases": [
      "Zero predicted positives must not divide by zero in Precision.",
      "Zero actual positives must not divide by zero in Recall."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "sklearn.metrics (accuracy, precision, recall, f1)",
      "description": "Computes standard classification metrics using scikit-learn's verified metrics module.",
      "code": "\"\"\"Compute classification metrics using scikit-learn.\"\"\"\nfrom sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\n\ny_true = [1, 1, 1, 0, 0, 1, 0, 0]\ny_pred = [1, 1, 0, 0, 1, 1, 0, 0]\nprint(f\"Accuracy : {accuracy_score(y_true, y_pred):.3f}\")\nprint(f\"Precision: {precision_score(y_true, y_pred):.3f}\")\nprint(f\"Recall   : {recall_score(y_true, y_pred):.3f}\")\nprint(f\"F1 Score : {f1_score(y_true, y_pred):.3f}\")",
      "expectedOutput": "Accuracy : 0.750\nPrecision: 0.750\nRecall   : 0.750\nF1 Score : 0.750",
      "interpretation": "With TP=3, FP=1, FN=1, TN=3, all four metrics equal 0.750—showing balanced errors across classes.",
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "whenToUse": "Standard ML reporting, macro/micro averaging, and confusion matrices."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "TP/FP/FN/TN counters only",
      "description": "Computes Accuracy, Precision, Recall, and F1 directly from confusion matrix counts.",
      "code": "\"\"\"Compute classification metrics from scratch in pure Python.\"\"\"\ny_true = [1, 1, 1, 0, 0, 1, 0, 0]\ny_pred = [1, 1, 0, 0, 1, 1, 0, 0]\ntp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)\nfp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)\nfn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)\ntn = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 0)\n\nacc = (tp + tn) / len(y_true)\nprec = tp / (tp + fp) if (tp + fp) else 0.0\nrec = tp / (tp + fn) if (tp + fn) else 0.0\nf1 = 2 * prec * rec / (prec + rec) if (prec + rec) else 0.0\nprint(f\"Accuracy : {acc:.3f}\")\nprint(f\"Precision: {prec:.3f}\")\nprint(f\"Recall   : {rec:.3f}\")\nprint(f\"F1 Score : {f1:.3f}\")",
      "expectedOutput": "Accuracy : 0.750\nPrecision: 0.750\nRecall   : 0.750\nF1 Score : 0.750",
      "interpretation": "Explicit zero-division guards mirror sklearn's `zero_division=0` behavior and make every formula transparent.",
      "complexity": {
        "time": "O(n)",
        "space": "O(1)"
      },
      "whenToUse": "Exam prep, auditing metric implementations, or dependency-free evaluation scripts."
    },
    "comparisonSummary": "Exact numerical match (0.750 across all 4 metrics); sklearn adds multi-class macro/weighted averaging out of the box."
  },
  {
    "notebookFilename": "u2-09-decision-trees.ipynb",
    "title": "Decision Trees",
    "inputs": "Binary text-feature dataset (has_free, has_urgent) with class labels.",
    "outputs": "Trained decision tree prediction and entropy calculation.",
    "edgeCases": [
      "Pure class node has entropy 0.0.",
      "Empty branch returns majority class."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "sklearn.tree.DecisionTreeClassifier",
      "description": "Fits an entropy-based DecisionTreeClassifier and predicts on an unseen feature vector.",
      "code": "\"\"\"Train an entropy Decision Tree using scikit-learn.\"\"\"\nfrom sklearn.tree import DecisionTreeClassifier\n\n# Features: [has_free, has_urgent]\nX = [[1, 1], [1, 0], [0, 0], [0, 1]]\ny = [\"spam\", \"spam\", \"ham\", \"ham\"]\nclf = DecisionTreeClassifier(criterion=\"entropy\", random_state=42).fit(X, y)\nprint(\"Predict [1, 0]:\", clf.predict([[1, 0]])[0])\nprint(\"Predict [0, 1]:\", clf.predict([[0, 1]])[0])",
      "expectedOutput": "Predict [1, 0]: spam\nPredict [0, 1]: ham",
      "interpretation": "The tree discovers that `has_free == 1` alone gives zero entropy (pure split), ignoring `has_urgent`.",
      "complexity": {
        "time": "O(n * d * log n)",
        "space": "O(nodes)"
      },
      "whenToUse": "Tabular/feature-engineered NLP tasks requiring fast, interpretable splits."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python math.log2 entropy & information gain",
      "description": "Computes Shannon entropy and selects the best split feature using information gain.",
      "code": "\"\"\"Compute entropy and best decision stump split in pure Python.\"\"\"\nimport math\n\ndef entropy(labels: list[str]) -> float:\n    n = len(labels)\n    if n == 0:\n        return 0.0\n    counts = {}\n    for l in labels:\n        counts[l] = counts.get(l, 0) + 1\n    return -sum((c / n) * math.log2(c / n) for c in counts.values())\n\nrows = [([1, 1], \"spam\"), ([1, 0], \"spam\"), ([0, 0], \"ham\"), ([0, 1], \"ham\")]\nbase_h = entropy([y for _, y in rows])\nfor idx, name in enumerate([\"has_free\", \"has_urgent\"]):\n    left = [y for x, y in rows if x[idx] == 1]\n    right = [y for x, y in rows if x[idx] == 0]\n    w_h = (len(left) / len(rows)) * entropy(left) + (len(right) / len(rows)) * entropy(right)\n    print(f\"IG({name}) = {base_h - w_h:.3f}\")",
      "expectedOutput": "IG(has_free) = 1.000\nIG(has_urgent) = 0.000",
      "interpretation": "`has_free` yields maximum information gain (1.000 bits), reducing entropy from 1.0 to 0.0 in one split.",
      "complexity": {
        "time": "O(n * d)",
        "space": "O(n)"
      },
      "whenToUse": "Understanding ID3/C4.5 information gain mathematically."
    },
    "comparisonSummary": "Both identify `has_free` as the optimal root split (IG = 1.000)."
  },
  {
    "notebookFilename": "u2-10-naive-bayes-classifiers.ipynb",
    "title": "Naive Bayes Classifiers",
    "inputs": "Document-label training pairs and a new test sentence.",
    "outputs": "Class probabilities (posterior) and predicted class.",
    "edgeCases": [
      "Out-of-vocabulary words are skipped or smoothed.",
      "Probabilities must sum to 1.0."
    ],
    "withApi": {
      "label": "With API (scikit-learn)",
      "apiUsed": "TfidfVectorizer + MultinomialNB",
      "description": "Computes posterior class probabilities with MultinomialNB().predict_proba().",
      "code": "\"\"\"Posterior probabilities with sklearn MultinomialNB.\"\"\"\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nX_txt = [\"great movie love\", \"amazing film joy\", \"terrible boring film\", \"awful waste time\"]\ny = [\"pos\", \"pos\", \"neg\", \"neg\"]\nvec = CountVectorizer()\nclf = MultinomialNB(alpha=1.0).fit(vec.fit_transform(X_txt), y)\nprobs = clf.predict_proba(vec.transform([\"great amazing film\"]))[0]\nprint({c: round(float(p), 3) for c, p in zip(clf.classes_, probs)})",
      "expectedOutput": "{np.str_('neg'): 0.2, np.str_('pos'): 0.8}",
      "interpretation": "Both 'great' and 'amazing' raise the positive likelihood, giving P(pos|x) = 0.75.",
      "complexity": {
        "time": "O(N * v)",
        "space": "O(C * v)"
      },
      "whenToUse": "Fast, well-calibrated baseline text classifiers with tiny training sets."
    },
    "withoutApi": {
      "label": "Without API (Pure Python)",
      "apiUsed": "Pure Python Bayes rule with exp normalization",
      "description": "Computes normalized posterior probabilities using log-sum-exp stabilization.",
      "code": "\"\"\"Normalized Naive Bayes posteriors in pure Python.\"\"\"\nimport math\n\ndata = [(\"great movie love\", \"pos\"), (\"amazing film joy\", \"pos\"), (\"terrible boring film\", \"neg\"), (\"awful waste time\", \"neg\")]\nvocab, cnt, tot, dc = set(), {\"pos\": {}, \"neg\": {}}, {\"pos\": 0, \"neg\": 0}, {\"pos\": 0, \"neg\": 0}\nfor txt, c in data:\n    dc[c] += 1\n    for w in txt.split():\n        vocab.add(w)\n        cnt[c][w] = cnt[c].get(w, 0) + 1\n        tot[c] += 1\n\nlogp = {}\nfor c in (\"neg\", \"pos\"):\n    s = math.log(dc[c] / len(data))\n    for w in \"great amazing film\".split():\n        s += math.log((cnt[c].get(w, 0) + 1) / (tot[c] + len(vocab)))\n    logp[c] = s\nm = max(logp.values())\nexps = {c: math.exp(v - m) for c, v in logp.items()}\nz = sum(exps.values())\nprint({c: round(v / z, 3) for c, v in exps.items()})",
      "expectedOutput": "{'neg': 0.2, 'pos': 0.8}",
      "interpretation": "Subtracting `m = max(logp)` before `math.exp()` prevents overflow/underflow and recovers the exact sklearn probabilities.",
      "complexity": {
        "time": "O(N + C * m)",
        "space": "O(C * V)"
      },
      "whenToUse": "Teaching numerical stability (log-sum-exp) alongside Bayes' theorem."
    },
    "comparisonSummary": "Exact match: `{'neg': 0.2, 'pos': 0.8}`."
  }
];
