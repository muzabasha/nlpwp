import type { TopicContent } from "@/types/nlp";

export const unit3Module1Topics: TopicContent[] = [
  {
    id: "u3-01",
    unitId: "unit-3",
    moduleTitle: "Module 1: Text Summarization and Information Extraction",
    order: 1,
    slug: "text-summarization-and-information-extraction",
    title: "Text Summarization and Information Extraction",
    subtitle: "Distilling long documents into concise summaries and structured facts",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Understand",
    learningObjectives: [
      "Distinguish between extractive and abstractive text summarization.",
      "Explain the sentence-ranking workflow and ROUGE-based summary evaluation.",
      "Define Information Extraction (IE) and its role in converting unstructured text into structured entities and relations.",
      "Identify real-world applications of summarization and IE in research papers, healthcare, and education.",
    ],
    analogy: {
      title: "Highlighting a Textbook vs. Writing Revision Notes",
      everydayExample:
        "Before an exam, some students take a yellow highlighter and mark the 5 most important sentences in a 10-page chapter (extractive), while others close the book and write a fresh 4-sentence paragraph in their own words (abstractive).",
      nlpMapping:
        "Extractive summarization scores and selects existing sentences from the source text; abstractive summarization generates new phrasing. Meanwhile, Information Extraction builds the index card of key names, dates, and facts.",
      keyTakeaway:
        "Summarization compresses volume while Information Extraction imposes structure.",
    },
    relatedPracticals: ["experiment-02", "experiment-12"],
    background: {
      summary:
        "Every day, organizations produce millions of clinical notes, academic papers, legal contracts, and news articles. Reading every document in full is impossible. Text Summarization automatically produces a shorter version that preserves the most important information, while Information Extraction (IE) scans unstructured prose to pull out structured records such as entities, events, and relationships.",
      keyPoints: [
        "Extractive summarization selects top-ranked sentences verbatim from the source document.",
        "Abstractive summarization paraphrases and synthesizes new sentences using sequence-to-sequence or transformer models.",
        "Sentence ranking scores sentences using term frequency, TF-IDF weights, sentence position, or graph centrality (TextRank).",
        "Information Extraction transforms unstructured text into structured triples like (Entity1, Relation, Entity2).",
        "Summarization quality is commonly evaluated using ROUGE (Recall-Oriented Understudy for Gisting Evaluation) n-gram overlap.",
      ],
      terminology: [
        { term: "Extractive Summarization", definition: "Selecting and concatenating high-scoring sentences directly from the original text." },
        { term: "Abstractive Summarization", definition: "Generating novel summary sentences that capture the core meaning of the source." },
        { term: "Information Extraction (IE)", definition: "Automatically identifying structured entities, attributes, and relations from raw text." },
        { term: "ROUGE Score", definition: "A family of metrics comparing n-gram or longest-common-subsequence overlap between generated and reference summaries." },
      ],
    },
    motivation: {
      whyItMatters:
        "Information overload slows down doctors reviewing patient histories, researchers scanning arXiv, and students studying long reports.",
      realWorldHook:
        "When Google Scholar shows a 2-line snippet or a hospital EHR highlights key diagnoses from a 12-page discharge note, summarization and IE are at work.",
      careerRelevance:
        "Text analytics engineers, search engineers, and healthcare NLP developers routinely build extraction and summarization pipelines.",
    },
    problemStatement: {
      statement:
        "Given a multi-paragraph article, how can a program both produce a 2-sentence summary and extract structured facts (who, what, where) without human reading?",
      inputs: "A raw multi-sentence document string.",
      expectedOutput: "A ranked 2-sentence summary and a list of extracted (Entity, Role/Value) pairs.",
      keyChallenges: [
        "Determining which words carry topical weight versus filler stopwords.",
        "Avoiding redundant sentences that repeat the same point.",
        "Handling varied phrasing when extracting structured facts.",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-01-rq1",
        question: "Why is extractive summarization usually safer than abstractive summarization in medical or legal domains?",
        hint: "Think about factual hallucination.",
        explanation: "Extractive methods quote existing sentences verbatim, reducing the risk of inventing false facts.",
        sampleAnswer: "Because extractive summaries copy verified source sentences directly, they avoid introducing fabricated numbers or claims.",
      },
      {
        id: "u3-01-rq2",
        question: "If a sentence has 50 words and another has 8 words, why might raw word-score summing unfairly favor the 50-word sentence?",
        hint: "Consider normalization by sentence length.",
        explanation: "Longer sentences naturally accumulate more word scores unless normalized by token count.",
        sampleAnswer: "Summing scores without dividing by sentence length biases selection toward long, rambling sentences.",
      },
      {
        id: "u3-01-rq3",
        question: "How does Information Extraction differ from Text Summarization?",
        hint: "Paragraph output vs. table/record output.",
        explanation: "Summarization outputs readable prose; IE outputs structured fields like Person, Organization, or Date.",
        sampleAnswer: "Summarization produces a shorter prose passage, whereas IE populates structured database fields or entity-relation triples.",
      },
    ],
    methodology: {
      overview:
        "An extractive summarization and IE pipeline cleans the text, splits it into sentences, scores words by frequency or TF-IDF, ranks sentences, and runs pattern/entity rules in parallel to populate structured fields.",
      algorithmSteps: [
        "Segment the input document into sentences and tokenize each sentence.",
        "Remove stopwords and punctuation to compute content-word importance scores.",
        "Score each sentence as the normalized sum of its content-word weights.",
        "Select the top-k sentences and restore their original document order for coherence.",
        "Apply regex or NER patterns to extract structured facts (dates, metrics, organizations).",
      ],
      mathRepresentation: {
        formula: "\\text{Score}(S_i) = \\frac{1}{|S_i|} \\sum_{w \\in S_i} \\text{weight}(w)",
        explanation: "Normalized sentence score prevents long sentences from dominating purely by length.",
        variables: [
          { symbol: "S_i", meaning: "The i-th sentence in the document" },
          { symbol: "|S_i|", meaning: "Number of content tokens in sentence S_i" },
          { symbol: "\\text{weight}(w)", meaning: "Normalized frequency or TF-IDF weight of word w" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "5-sentence news article", operation: "Sentence & word tokenization", output: "List of sentences & tokens" },
        { stage: "Process", input: "Filtered content words", operation: "Compute word weights & sentence scores", output: "Ranked sentence indices" },
        { stage: "Output", input: "Top-2 sentences + Regex IE", operation: "Order & format", output: "2-sentence summary + extracted facts" },
      ],
      diagram: {
        title: "Dual Summarization & Information Extraction Pipeline",
        caption: "Parallel paths from raw document to prose summary and structured records.",
        type: "flow",
        nodes: [
          { id: "raw", label: "Raw Document", sublabel: "Unstructured text" },
          { id: "prep", label: "Sentence & Token Split", sublabel: "Stopword filtering" },
          { id: "sum", label: "Sentence Ranking", sublabel: "Top-k Extractive Summary", highlight: true },
          { id: "ie", label: "Pattern / Entity Rules", sublabel: "Structured Triples", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Research Papers", application: "Automated abstract/TL;DR generation and citation-claim extraction.", impact: "Helps scholars screen dozens of papers in minutes." },
      { domain: "Healthcare", application: "Extracting medication dosages, symptoms, and lab values from clinical notes.", impact: "Reduces manual chart review errors." },
      { domain: "Education", application: "Generating study flashcards and chapter summaries from lecture transcripts.", impact: "Supports faster student revision." },
    ],
    colabImplementation: {
      notebookFilename: "u3-01-text-summarization-and-information-extraction.ipynb",
      primaryLanguage: "python",
      overview: "Offline-safe Python demonstration of frequency-based extractive summarization, ROUGE-1 overlap, and regex-based Information Extraction.",
      cells: [
        { cellNumber: 1, title: "Setup Sample Document", language: "python", code: "import re\nfrom collections import Counter\n\ndoc = (\n    'Natural Language Processing enables computers to understand human language. '\n    'In 2024, hospitals used NLP systems to summarize 15000 patient discharge notes daily. '\n    'Extractive summarization selects the most informative sentences directly from text. '\n    'Information extraction pulls structured facts like dates and counts into databases. '\n    'Students in Bengaluru built an open-source summarizer for research papers.'\n)\nprint('Document length (chars):', len(doc))", explanation: "Define a multi-sentence offline document for both summarization and IE.", expectedOutput: "Document length (chars): 397" },
        { cellNumber: 2, title: "Sentence Segmentation", language: "python", code: "sentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', doc) if s.strip()]\nfor idx, s in enumerate(sentences, 1):\n    print(f'S{idx}: {s}')", explanation: "Split the document into clean sentences using punctuation boundaries.", expectedOutput: "S1..S5 printed sequentially" },
        { cellNumber: 3, title: "Tokenization & Stopword Filtering", language: "python", code: "stopwords = {'to', 'in', 'the', 'and', 'for', 'an', 'of', 'from', 'like', 'into'}\nwords = [w.lower() for w in re.findall(r'[A-Za-z]+', doc) if w.lower() not in stopwords]\nfreq = Counter(words)\nmax_f = max(freq.values())\nweights = {w: c / max_f for w, c in freq.items()}\nprint('Top 6 weighted words:', sorted(weights.items(), key=lambda x: -x[1])[:6])", explanation: "Compute normalized term weights after removing stopwords.", expectedOutput: "Top 6 weighted words with normalized scores" },
        { cellNumber: 4, title: "Normalized Sentence Scoring", language: "python", code: "scores = []\nfor idx, s in enumerate(sentences):\n    toks = [w.lower() for w in re.findall(r'[A-Za-z]+', s) if w.lower() not in stopwords]\n    score = sum(weights.get(t, 0) for t in toks) / max(len(toks), 1)\n    scores.append((idx, round(score, 3), s))\nfor idx, sc, s in sorted(scores, key=lambda x: -x[1]):\n    print(f'S{idx+1} ({sc}): {s}')", explanation: "Rank sentences by average content-word weight.", expectedOutput: "Ranked sentences S1..S5" },
        { cellNumber: 5, title: "Generate Top-2 Extractive Summary", language: "python", code: "top_two = sorted(sorted(scores, key=lambda x: -x[1])[:2], key=lambda x: x[0])\nsummary = ' '.join(s for _, _, s in top_two)\nprint('Summary:', summary)", explanation: "Pick top 2 sentences and restore original narrative order.", expectedOutput: "2-sentence extractive summary" },
        { cellNumber: 6, title: "Rule-Based Information Extraction", language: "python", code: "years = re.findall(r'\\b(19\\d{2}|20\\d{2})\\b', doc)\nquantities = re.findall(r'\\b(\\d+\\s+[a-z]+\\s+[a-z]+)\\b', doc)\nplaces = re.findall(r'\\bin\\s+([A-Z][a-z]+)\\b', doc)\nprint('Years:', years)\nprint('Quantities:', quantities)\nprint('Locations:', places)", explanation: "Extract structured years, quantities, and locations from prose.", expectedOutput: "Years: ['2024'], Quantities: ['15000 patient discharge'], Locations: ['Bengaluru']" },
        { cellNumber: 7, title: "Simple ROUGE-1 Evaluation", language: "python", code: "reference = 'Extractive summarization selects informative sentences while NLP summarizes patient notes.'\nref_set = set(re.findall(r'[a-z]+', reference.lower())) - stopwords\nsum_set = set(re.findall(r'[a-z]+', summary.lower())) - stopwords\nrecall = len(ref_set & sum_set) / len(ref_set)\nprecision = len(ref_set & sum_set) / max(len(sum_set), 1)\nprint(f'ROUGE-1 Precision={precision:.2f}, Recall={recall:.2f}')", explanation: "Compute unigram overlap against a reference summary.", expectedOutput: "ROUGE-1 Precision and Recall values" },
        { cellNumber: 8, title: "Structured Output Dictionary", language: "python", code: "record = {'summary': summary, 'entities': {'years': years, 'locations': places}}\nprint(record)", explanation: "Package both summary and extracted facts into a JSON-ready record.", expectedOutput: "Dictionary with summary and entities" },
      ],
    },
    challenge: {
      id: "u3-01-ch",
      title: "Redundancy-Aware Summarizer",
      problem: "Extend the sentence scorer so that if a candidate sentence shares more than 60% of its words with an already selected sentence, it is skipped in favor of the next distinct sentence.",
      input: "A 6-sentence article with two near-duplicate sentences.",
      expectedOutput: "A 2-sentence summary with low redundancy.",
      constraints: ["Use pure Python.", "Preserve original sentence order in final output."],
      hints: ["Compute Jaccard overlap between candidate tokens and selected tokens."],
      evaluationCriteria: ["Correct Jaccard overlap check", "Non-redundant 2-sentence output"],
      sampleSolution: "selected = []\nfor idx, sc, s in sorted(scores, key=lambda x: -x[1]):\n    cand = set(s.lower().split())\n    if all(len(cand & set(x[2].lower().split())) / len(cand | set(x[2].lower().split())) <= 0.6 for x in selected):\n        selected.append((idx, sc, s))\n    if len(selected) == 2:\n        break",
      language: "python",
      difficulty: "Intermediate",
    },
    reflectionAndDiscussion: {
      prompt: "When should a product team choose extractive summarization over abstractive LLM summarization?",
      pairGuidance: "Compare latency, cost, and hallucination risk in healthcare vs. social media.",
      sampleResponses: [
        { persona: "Healthcare Engineer", response: "Extractive summarization guarantees every word comes from the clinician's note, making auditing easy." },
        { persona: "News Editor", response: "Abstractive summarization produces smoother headlines, provided a human or fact-checker verifies numbers." },
      ],
    },
  },
  {
    id: "u3-02",
    unitId: "unit-3",
    moduleTitle: "Module 1: Text Summarization and Information Extraction",
    order: 2,
    slug: "feature-matrix",
    title: "Feature Matrix",
    subtitle: "Document-Term Matrices, Bag of Words, and TF-IDF numerical representations",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Apply",
    learningObjectives: [
      "Construct a Document-Term Matrix (DTM) using Bag of Words counts by hand and in Python.",
      "Compute Term Frequency (TF), Inverse Document Frequency (IDF), and TF-IDF weights numerically.",
      "Interpret sparsity, row vectors (documents), and column vectors (terms) in a feature matrix.",
    ],
    analogy: {
      title: "A Grocery Receipt Grid Across Customers",
      everydayExample:
        "Imagine 3 shoppers and a list of 5 store items (milk, bread, coffee, tea, apples). A table where rows are shoppers, columns are items, and cells show quantities lets you compare shopping habits mathematically.",
      nlpMapping:
        "A Document-Term Matrix turns documents into rows, vocabulary words into columns, and word counts or TF-IDF weights into numbers.",
      keyTakeaway:
        "Algorithms cannot multiply strings—feature matrices turn text into linear algebra.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Before applying SVD, clustering, or classification, variable-length text documents must be converted into fixed-length numeric vectors. A Feature Matrix (typically a Document-Term Matrix, DTM) stacks these document vectors as rows. The two classic weighting schemes are Bag of Words (raw counts) and TF-IDF (Term Frequency–Inverse Document Frequency), which down-weights ubiquitous words and highlights discriminative terms.",
      keyPoints: [
        "In a Document-Term Matrix X of shape (N documents × V vocabulary), entry X[i, j] measures how strongly term j represents document i.",
        "Bag of Words ignores word order and grammar, recording only term counts.",
        "TF-IDF multiplies local term frequency by global rarity: IDF(t) = log((1 + N) / (1 + df(t))) + 1.",
        "Text feature matrices are typically sparse (mostly zeros) because each document uses only a small fraction of the total vocabulary.",
      ],
      terminology: [
        { term: "Document-Term Matrix (DTM)", definition: "A 2D matrix with documents as rows and vocabulary terms as columns." },
        { term: "Bag of Words (BoW)", definition: "A frequency-based representation that treats a document as an unordered multiset of words." },
        { term: "TF-IDF", definition: "Term Frequency × Inverse Document Frequency; boosts terms frequent in one document but rare across the corpus." },
        { term: "Sparsity", definition: "The proportion of zero entries in a matrix." },
      ],
    },
    motivation: {
      whyItMatters:
        "Every classical search engine, topic model, and document clusterer relies on a well-formed feature matrix.",
      realWorldHook:
        "When you search 'SVD text analysis', TF-IDF ensures 'SVD' carries far more weight than 'text' or 'the'.",
      careerRelevance:
        "Understanding matrix shapes and TF-IDF weighting prevents silent bugs in scikit-learn and vector search pipelines.",
    },
    problemStatement: {
      statement:
        "Given 3 short documents, construct both a Bag-of-Words matrix and a TF-IDF matrix, and verify the numbers step by step.",
      inputs: "D1: 'nlp uses python', D2: 'python processes text', D3: 'nlp and text mining'.",
      expectedOutput: "A 3×6 Document-Term Matrix and normalized TF-IDF weights.",
      keyChallenges: [
        "Managing vocabulary growth as corpus size increases.",
        "Deciding whether to include unigrams, bigrams, or stopword removal.",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-02-rq1",
        question: "If a word appears in every single document in a corpus, what happens to its IDF weight?",
        hint: "Look at log(N / df).",
        explanation: "When df = N, log(N/N) = 0 (or 1 with smoothing), giving the word minimal discriminative power.",
        sampleAnswer: "Its IDF drops toward 0 (or 1 under smooth_idf), signaling that it cannot distinguish between documents.",
      },
      {
        id: "u3-02-rq2",
        question: "Why do we often L2-normalize TF-IDF rows?",
        hint: "Compare a 10-word tweet and a 500-word article on the same topic.",
        explanation: "L2 normalization ensures document length does not distort similarity.",
        sampleAnswer: "Normalization puts short and long documents on the same unit-length scale.",
      },
      {
        id: "u3-02-rq3",
        question: "What information is lost in a unigram Bag-of-Words matrix?",
        hint: "Compare 'dog bites man' and 'man bites dog'.",
        explanation: "Word order and syntactic relationships are discarded.",
        sampleAnswer: "Word order is lost, so 'dog bites man' and 'man bites dog' produce identical vectors.",
      },
    ],
    methodology: {
      overview:
        "Build a sorted vocabulary from the corpus, count term occurrences per document for BoW, compute document frequency df(t), apply IDF weighting, and L2-normalize each row.",
      algorithmSteps: [
        "Tokenize and lowercase all documents in the collection.",
        "Collect unique terms into a sorted vocabulary index of size V.",
        "Fill the N × V BoW matrix with raw term counts.",
        "Compute df(t) = number of documents containing term t, then IDF(t).",
        "Multiply TF × IDF and L2-normalize rows for downstream similarity or clustering.",
      ],
      mathRepresentation: {
        formula: "\\text{tfidf}(t, d) = \\text{tf}(t, d) \\times \\left(\\ln\\frac{1 + N}{1 + \\text{df}(t)} + 1\\right)",
        explanation: "Smoothed scikit-learn TF-IDF formula preventing division by zero.",
        variables: [
          { symbol: "\\text{tf}(t, d)", meaning: "Count of term t in document d" },
          { symbol: "N", meaning: "Total number of documents" },
          { symbol: "\\text{df}(t)", meaning: "Number of documents containing term t" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "3 short documents", operation: "Tokenize & build vocab", output: "Vocab of 6 terms" },
        { stage: "Process", input: "Raw counts", operation: "Apply TF-IDF + L2 norm", output: "3×6 float matrix" },
        { stage: "Output", input: "Feature matrix", operation: "Inspect top weights", output: "Key terms per doc" },
      ],
      diagram: {
        title: "Worked Bag-of-Words Feature Matrix (3 Docs × 6 Terms)",
        caption: "Each row is a document vector; each column is a vocabulary term.",
        type: "table",
        tableHeaders: ["Document", "and", "mining", "nlp", "processes", "python", "text", "uses"],
        tableRows: [
          ["D1: nlp uses python", "0", "0", "1", "0", "1", "0", "1"],
          ["D2: python processes text", "0", "0", "0", "1", "1", "1", "0"],
          ["D3: nlp and text mining", "1", "1", "1", "0", "0", "1", "0"],
        ],
      },
    },
    realWorldApplications: [
      { domain: "Search Engines", application: "Inverted index scoring with TF-IDF / BM25.", impact: "Ranks relevant web pages in milliseconds." },
      { domain: "Spam Filtering", application: "Converting emails into sparse feature matrices for Naive Bayes or SVM.", impact: "Blocks unwanted mail accurately." },
    ],
    colabImplementation: {
      notebookFilename: "u3-02-feature-matrix.ipynb",
      primaryLanguage: "python",
      overview: "Build BoW and TF-IDF feature matrices from scratch and with scikit-learn.",
      cells: [
        { cellNumber: 1, title: "Define Mini Corpus", language: "python", code: "docs = [\n    'nlp uses python',\n    'python processes text',\n    'nlp and text mining'\n]\nprint('Number of documents:', len(docs))", explanation: "Create a 3-document toy corpus for exact numerical inspection.", expectedOutput: "Number of documents: 3" },
        { cellNumber: 2, title: "Build Vocabulary & BoW Matrix", language: "python", code: "import numpy as np\nvocab = sorted({w for d in docs for w in d.split()})\nbow = np.array([[d.split().count(w) for w in vocab] for d in docs])\nprint('Vocab:', vocab)\nprint(bow)", explanation: "Construct the 3×7 Bag-of-Words matrix using NumPy.", expectedOutput: "Vocab list and 3x7 integer matrix" },
        { cellNumber: 3, title: "Compute Matrix Sparsity", language: "python", code: "zeros = np.sum(bow == 0)\nprint(f'Sparsity: {zeros}/{bow.size} = {zeros/bow.size:.1%}')", explanation: "Measure how many cells are zero in the DTM.", expectedOutput: "Sparsity percentage" },
        { cellNumber: 4, title: "Manual IDF Calculation", language: "python", code: "N = len(docs)\ndf = np.sum(bow > 0, axis=0)\nidf = np.log((1 + N) / (1 + df)) + 1\nfor term, d_val, i_val in zip(vocab, df, idf):\n    print(f'{term:10s} df={d_val} idf={i_val:.3f}')", explanation: "Calculate smoothed IDF for each vocabulary term.", expectedOutput: "Term, df, and idf values" },
        { cellNumber: 5, title: "Manual TF-IDF & L2 Normalization", language: "python", code: "tfidf_raw = bow * idf\nnorms = np.linalg.norm(tfidf_raw, axis=1, keepdims=True)\ntfidf_norm = np.round(tfidf_raw / norms, 3)\nprint(tfidf_norm)", explanation: "Multiply TF by IDF and normalize each document row to unit length.", expectedOutput: "3x7 normalized TF-IDF matrix" },
        { cellNumber: 6, title: "Verify with scikit-learn TfidfVectorizer", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(token_pattern=r'(?u)\\b\\w+\\b')\nX = vec.fit_transform(docs)\nprint('Features:', vec.get_feature_names_out())\nprint(np.round(X.toarray(), 3))", explanation: "Confirm our manual calculation matches scikit-learn.", expectedOutput: "Identical 3x7 TF-IDF matrix" },
        { cellNumber: 7, title: "Top Term per Document", language: "python", code: "names = vec.get_feature_names_out()\nfor i, row in enumerate(X.toarray(), 1):\n    top_idx = np.argmax(row)\n    print(f'D{i} top term: {names[top_idx]} ({row[top_idx]:.3f})')", explanation: "Identify the highest-weighted term in each document.", expectedOutput: "Top term for D1, D2, D3" },
        { cellNumber: 8, title: "Bigram Feature Matrix", language: "python", code: "vec_bi = TfidfVectorizer(ngram_range=(1, 2))\nX_bi = vec_bi.fit_transform(docs)\nprint('Unigram+Bigram shape:', X_bi.shape)", explanation: "Include 2-word phrases to capture local word order.", expectedOutput: "Unigram+Bigram shape: (3, 14)" },
      ],
    },
    challenge: {
      id: "u3-02-ch",
      title: "Stopword Impact on Feature Matrix",
      problem: "Add 2 common stopwords ('the', 'is') to each document and compare the matrix shape and sparsity before and after setting stop_words='english' in TfidfVectorizer.",
      input: "3 documents with stopwords.",
      expectedOutput: "Reduced column count and higher semantic focus.",
      constraints: ["Use TfidfVectorizer."],
      hints: ["Compare X.shape[1] with and without stop_words='english'."],
      evaluationCriteria: ["Correct shape comparison", "Clear explanation"],
      sampleSolution: "v1 = TfidfVectorizer().fit_transform(docs)\nv2 = TfidfVectorizer(stop_words='english').fit_transform(docs)\nprint(v1.shape, v2.shape)",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "When might removing all stopwords hurt a feature matrix?",
      pairGuidance: "Think about phrases like 'to be or not to be' or sentiment negation like 'not good'.",
      sampleResponses: [
        { persona: "Sentiment Analyst", response: "Removing 'not' flips 'not happy' into 'happy', destroying sentiment accuracy." },
      ],
    },
  },
  {
    id: "u3-03",
    unitId: "unit-3",
    moduleTitle: "Module 1: Text Summarization and Information Extraction",
    order: 3,
    slug: "singular-value-decomposition",
    title: "Singular Value Decomposition (SVD)",
    subtitle: "Matrix factorization, dimensionality reduction, and Latent Semantic Analysis (LSA)",
    track: "python",
    estimatedMinutes: 45,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Explain the matrix factorization A = U Σ V^T and the role of singular values.",
      "Perform a beginner-friendly numerical SVD on a small term-document matrix.",
      "Connect Truncated SVD to Latent Semantic Analysis (LSA) for synonymy and noise reduction.",
    ],
    analogy: {
      title: "Compressing a Recipe Book into Flavor Profiles",
      everydayExample:
        "Instead of tracking 500 individual spices across 100 recipes, a chef summarizes each recipe using 3 broad flavor axes: Spicy, Sweet, and Savory.",
      nlpMapping:
        "SVD compresses a high-dimensional Document-Term Matrix into a few latent semantic concepts (topics) captured by the largest singular values.",
      keyTakeaway:
        "SVD discovers hidden conceptual axes where related words ('car', 'automobile') move together.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Real Document-Term Matrices can have 50,000+ columns, making them noisy, sparse, and unable to recognize synonyms ('doctor' vs 'physician'). Singular Value Decomposition (SVD) factors any rectangular matrix A into three matrices U, Σ, and V^T. Keeping only the top k singular values (Truncated SVD) yields Latent Semantic Analysis (LSA), projecting both documents and terms into a compact k-dimensional concept space.",
      keyPoints: [
        "Any m × n matrix A decomposes as A = U Σ V^T.",
        "U (m × m) contains left singular vectors (document-to-concept); V^T (n × n) contains right singular vectors (concept-to-term).",
        "Σ is a diagonal matrix of non-negative singular values ordered from largest to smallest.",
        "Truncating to the top k singular values gives the best rank-k approximation of A (Eckart–Young theorem).",
      ],
      terminology: [
        { term: "Singular Value Decomposition (SVD)", definition: "Factorization of matrix A into orthogonal matrices U, V^T and diagonal matrix Σ." },
        { term: "Latent Semantic Analysis (LSA)", definition: "Applying Truncated SVD to a TF-IDF matrix to uncover latent semantic concepts." },
        { term: "Dimensionality Reduction", definition: "Projecting high-dimensional vectors into fewer dimensions while preserving key variance." },
      ],
    },
    motivation: {
      whyItMatters:
        "Keyword search fails when a user searches 'automobile' and a document says 'car'. LSA bridges synonymy mathematically.",
      realWorldHook:
        "Early semantic search and automated essay grading systems (ETS) used LSA/SVD to compare student essays by meaning rather than exact word matches.",
      careerRelevance:
        "SVD underpins PCA, recommender systems, LSA, and low-rank neural weight compression (LoRA).",
    },
    problemStatement: {
      statement:
        "Decompose a 4×5 term-document matrix using SVD, inspect its singular values, and reconstruct a rank-2 approximation.",
      inputs: "A 4×5 matrix with two clear themes (Animals vs. Space).",
      expectedOutput: "U, Σ, V^T shapes, 2D document coordinates, and reconstruction error.",
      keyChallenges: [
        "Choosing the right number of latent components k.",
        "Interpreting negative and positive signs in singular vectors.",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-03-rq1",
        question: "Why are singular values in Σ always sorted in descending order?",
        hint: "Think about energy or variance captured.",
        explanation: "Each singular value measures how much structure its concept axis explains; sorting lets us keep the top k.",
        sampleAnswer: "Sorting puts the strongest patterns first so truncating after k components retains the maximum information.",
      },
      {
        id: "u3-03-rq2",
        question: "What happens if we set k equal to the full rank of A?",
        hint: "Does any compression occur?",
        explanation: "With full rank, U Σ V^T reconstructs A exactly with zero compression.",
        sampleAnswer: "We get an exact reconstruction of A with no dimensionality reduction.",
      },
      {
        id: "u3-03-rq3",
        question: "Why is LSA useful when comparing two documents that use different synonyms?",
        hint: "Look at co-occurring context words.",
        explanation: "Words appearing in similar contexts align along the same latent singular vector.",
        sampleAnswer: "Synonyms co-occur with similar words, so SVD maps them to nearby coordinates in the k-dimensional concept space.",
      },
    ],
    methodology: {
      overview:
        "Compute A = U Σ V^T using NumPy or TruncatedSVD in scikit-learn, retain the top k=2 components, and inspect both document projections and top terms per concept.",
      algorithmSteps: [
        "Build a TF-IDF matrix A of shape (m × n).",
        "Compute U, S, Vt = np.linalg.svd(A, full_matrices=False).",
        "Select top k singular values: U_k, S_k, Vt_k.",
        "Compute rank-k approximation A_k = U_k @ diag(S_k) @ Vt_k.",
        "Inspect Vt_k rows to name each latent semantic concept.",
      ],
      mathRepresentation: {
        formula: "A_{m \\times n} \\approx U_{m \\times k} \\Sigma_{k \\times k} V_{k \\times n}^T",
        explanation: "Truncated SVD keeps only the top k singular values and vectors.",
        variables: [
          { symbol: "U_k", meaning: "Document embeddings in k-dimensional concept space" },
          { symbol: "\\Sigma_k", meaning: "Diagonal matrix of top k singular values" },
          { symbol: "V_k^T", meaning: "Term loadings for each of the k concepts" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "4×5 TF-IDF matrix", operation: "Run np.linalg.svd", output: "U (4×4), S (4,), Vt (4×5)" },
        { stage: "Process", input: "Keep k=2", operation: "Truncate & multiply", output: "4×2 concept coords" },
        { stage: "Output", input: "Rank-2 matrix", operation: "Measure Frobenius error", output: "Compact semantic map" },
      ],
      diagram: {
        title: "SVD Matrix Factorization Anatomy",
        caption: "Factoring a Document-Term matrix into Document-Concept, Importance, and Concept-Term matrices.",
        type: "flow",
        nodes: [
          { id: "a", label: "A (m × n)", sublabel: "Docs × Terms" },
          { id: "u", label: "U (m × k)", sublabel: "Docs × Concepts", highlight: true },
          { id: "s", label: "Σ (k × k)", sublabel: "Singular Values" },
          { id: "vt", label: "Vᵀ (k × n)", sublabel: "Concepts × Terms", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Latent Semantic Indexing", application: "Retrieving documents by concept even without exact query keyword matches.", impact: "Improves recall on technical archives." },
      { domain: "Recommender Systems", application: "Matrix factorization of user-item ratings.", impact: "Powers movie and book recommendations." },
    ],
    colabImplementation: {
      notebookFilename: "u3-03-singular-value-decomposition.ipynb",
      primaryLanguage: "python",
      overview: "Numerical SVD walkthrough and LSA concept discovery using NumPy and scikit-learn.",
      cells: [
        { cellNumber: 1, title: "Create 4×5 Theme Matrix", language: "python", code: "import numpy as np\nterms = ['cat', 'dog', 'pet', 'orbit', 'moon']\nA = np.array([\n    [1, 1, 1, 0, 0],\n    [1, 0, 1, 0, 0],\n    [0, 0, 0, 1, 1],\n    [0, 0, 0, 1, 0]\n], dtype=float)\nprint('Matrix A shape:', A.shape)", explanation: "Define 2 animal docs and 2 space docs over 5 terms.", expectedOutput: "Matrix A shape: (4, 5)" },
        { cellNumber: 2, title: "Compute Full SVD", language: "python", code: "U, S, Vt = np.linalg.svd(A, full_matrices=False)\nprint('Singular values:', np.round(S, 3))", explanation: "Factor A into U, singular values S, and Vt.", expectedOutput: "4 singular values in descending order" },
        { cellNumber: 3, title: "Truncate to k=2 Concepts", language: "python", code: "k = 2\nU_k = U[:, :k]\nS_k = np.diag(S[:k])\nVt_k = Vt[:k, :]\nprint('2D doc coords:\\n', np.round(U_k @ S_k, 3))", explanation: "Project all 4 documents into 2D semantic space.", expectedOutput: "4x2 coordinate matrix" },
        { cellNumber: 4, title: "Reconstruct Rank-2 Approximation", language: "python", code: "A_k = U_k @ S_k @ Vt_k\nerror = np.linalg.norm(A - A_k)\nprint('Reconstructed A_k:\\n', np.round(A_k, 2))\nprint('Frobenius error:', round(error, 3))", explanation: "Check how closely 2 concepts reconstruct the original 5-term matrix.", expectedOutput: "Low reconstruction error" },
        { cellNumber: 5, title: "Inspect Concept Loadings", language: "python", code: "for c in range(k):\n    pairs = sorted(zip(terms, Vt_k[c]), key=lambda x: -abs(x[1]))\n    print(f'Concept {c+1}:', [(t, round(v, 2)) for t, v in pairs[:3]])", explanation: "See which terms define each latent concept.", expectedOutput: "Concept 1 (animals), Concept 2 (space)" },
        { cellNumber: 6, title: "Scikit-Learn TruncatedSVD (LSA)", language: "python", code: "from sklearn.decomposition import TruncatedSVD\nlsa = TruncatedSVD(n_components=2, random_state=42)\nZ = lsa.fit_transform(A)\nprint('Explained variance ratio:', np.round(lsa.explained_variance_ratio_, 3))", explanation: "Use TruncatedSVD directly on sparse or dense matrices.", expectedOutput: "Explained variance ratio" },
        { cellNumber: 7, title: "Cosine Similarity in LSA Space", language: "python", code: "from sklearn.metrics.pairwise import cosine_similarity\nprint('LSA Doc Similarity:\\n', np.round(cosine_similarity(Z), 2))", explanation: "Notice D1 and D2 have high similarity while D1 and D3 are orthogonal.", expectedOutput: "Block-diagonal similarity matrix" },
        { cellNumber: 8, title: "Verify Rank-1 vs Rank-2 Energy", language: "python", code: "energy = (S ** 2) / np.sum(S ** 2)\nprint('Cumulative energy:', np.round(np.cumsum(energy), 3))", explanation: "Measure cumulative variance retained at each rank.", expectedOutput: "Cumulative energy array" },
      ],
    },
    challenge: {
      id: "u3-03-ch",
      title: "Synonym Bridge with LSA",
      problem: "Add a 5th document containing only 'dog' and 'vet' (no 'cat'), and verify whether LSA assigns it a positive similarity with Document 1.",
      input: "5×6 matrix with a bridge word.",
      expectedOutput: "Non-zero LSA similarity between D1 and D5.",
      constraints: ["Use TruncatedSVD(n_components=2)."],
      hints: ["Because 'dog' appears in D1 and D5, both share the animal concept axis."],
      evaluationCriteria: ["Correctly extended matrix", "Positive cosine similarity shown"],
      sampleSolution: "A5 = np.array([[1,1,1,0,0,0],[1,0,1,0,0,0],[0,0,0,1,1,0],[0,0,0,1,0,0],[0,1,0,0,0,1]], float)\nZ5 = TruncatedSVD(2).fit_transform(A5)\nprint(cosine_similarity(Z5)[0, 4])",
      language: "python",
      difficulty: "Intermediate",
    },
    reflectionAndDiscussion: {
      prompt: "What is a disadvantage of LSA concept dimensions compared to raw word features?",
      pairGuidance: "Think about explainability when a stakeholder asks why two documents matched.",
      sampleResponses: [
        { persona: "ML Lead", response: "LSA axes are linear combinations of all words, making them harder to label cleanly than single keywords." },
      ],
    },
  },
  {
    id: "u3-04",
    unitId: "unit-3",
    moduleTitle: "Module 1: Text Summarization and Information Extraction",
    order: 4,
    slug: "keyphrase-extraction",
    title: "Keyphrase Extraction",
    subtitle: "Identifying salient multi-word phrases using TF-IDF, n-grams, and POS patterns",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Apply",
    learningObjectives: [
      "Distinguish single-word keywords from multi-word keyphrases.",
      "Apply n-gram TF-IDF and frequency-relevance scoring to extract keyphrases.",
      "Filter candidate phrases using linguistic patterns (e.g., Adjective + Noun).",
    ],
    analogy: {
      title: "Index Terms at the Back of a Textbook",
      everydayExample:
        "A textbook index does not list 'learning' or 'natural' separately when the real concept is 'natural language processing' or 'singular value decomposition'.",
      nlpMapping:
        "Keyphrase extraction finds multi-word noun phrases that best summarize a document's core topics.",
      keyTakeaway:
        "Multi-word phrases carry far more precision than isolated unigrams.",
    },
    relatedPracticals: ["experiment-02", "experiment-03"],
    background: {
      summary:
        "Keyphrase extraction automatically identifies the handful of words or short phrases that capture the main topics of a document. Unlike simple word clouds that split 'machine' and 'learning', keyphrase extractors generate candidate n-grams (bigrams/trigrams) or POS-filtered noun phrases and rank them by TF-IDF, collocation strength, or graph centrality.",
      keyPoints: [
        "Candidate generation extracts n-grams (typically 1- to 3-grams) or noun-phrase chunks.",
        "Statistical scoring ranks candidates using TF-IDF across a reference corpus.",
        "Phrase length and boundary stopwords (e.g., 'of the') are filtered to keep phrases clean.",
        "Widely used for academic paper tagging, SEO metadata, and literature search.",
      ],
      terminology: [
        { term: "Keyphrase", definition: "A single word or multi-word expression representing a document's main concept." },
        { term: "Collocation", definition: "Words that co-occur together significantly more often than by chance." },
        { term: "Candidate Filtering", definition: "Removing stopword-bounded or non-noun-phrase n-grams before ranking." },
      ],
    },
    motivation: {
      whyItMatters:
        "Digital libraries like IEEE Xplore and PubMed rely on keyphrases to index millions of papers.",
      realWorldHook:
        "When you upload a PDF to a research portal and it auto-suggests tags like 'sentiment analysis' and 'word sense disambiguation', keyphrase extraction is running.",
      careerRelevance:
        "Document tagging and enterprise search teams use keyphrase extraction to build facets and filters.",
    },
    problemStatement: {
      statement:
        "Extract the top 5 multi-word keyphrases from a technical abstract using n-gram TF-IDF and clean filtering.",
      inputs: "A collection of 4 short technical abstracts.",
      expectedOutput: "Top 5 ranked keyphrases per abstract.",
      keyChallenges: [
        "Avoiding sub-phrase redundancy (e.g., returning both 'natural language' and 'natural language processing').",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-04-rq1",
        question: "Why is 'machine learning' a better keyphrase than 'machine' and 'learning' separately?",
        hint: "Think about semantic specificity.",
        explanation: "'Machine' alone could mean a lathe or engine; together they name a specific AI field.",
        sampleAnswer: "Combined bigrams disambiguate meaning and represent the exact technical concept.",
      },
      {
        id: "u3-04-rq2",
        question: "How can we prevent 'the' from appearing at the start or end of a 2-gram keyphrase?",
        hint: "Consider stopword filtering or POS patterns.",
        explanation: "Filtering out n-grams starting or ending with stopwords keeps only contentful phrases.",
        sampleAnswer: "Use stop_words='english' or require that first and last tokens are nouns/adjectives.",
      },
    ],
    methodology: {
      overview:
        "Generate 1- to 3-gram candidates using TfidfVectorizer with stopword removal, score each candidate across the corpus, and rank the top phrases for the target document.",
      algorithmSteps: [
        "Preprocess documents (lowercase, remove punctuation).",
        "Extract n-grams for n in {1, 2, 3} with English stopwords removed.",
        "Fit TfidfVectorizer to weight rare, locally frequent phrases highest.",
        "Sort terms by TF-IDF score for the target document and deduplicate overlapping sub-phrases.",
      ],
      ipoDemo: [
        { stage: "Input", input: "Research abstract", operation: "Extract 1-3 grams", output: "Candidate phrases" },
        { stage: "Process", input: "Corpus TF-IDF", operation: "Score & rank", output: "Weighted phrase list" },
        { stage: "Output", input: "Top 5 phrases", operation: "Display tags", output: "['topic modelling', ...]" },
      ],
      diagram: {
        title: "Keyphrase Extraction Workflow",
        caption: "From raw abstract to ranked multi-word index tags.",
        type: "flow",
        nodes: [
          { id: "doc", label: "Target Abstract", sublabel: "Plus reference corpus" },
          { id: "cand", label: "N-gram Candidates", sublabel: "1–3 word phrases" },
          { id: "score", label: "TF-IDF Ranking", sublabel: "Frequency × Rarity", highlight: true },
          { id: "tags", label: "Top Keyphrases", sublabel: "Clean index tags" },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Academic Publishing", application: "Auto-generating author keywords for conference submissions.", impact: "Improves paper discoverability." },
      { domain: "E-Commerce", application: "Extracting product attributes ('noise cancelling', 'battery life') from reviews.", impact: "Powers review summary chips." },
    ],
    colabImplementation: {
      notebookFilename: "u3-04-keyphrase-extraction.ipynb",
      primaryLanguage: "python",
      overview: "Extract ranked keyphrases from research abstracts using n-gram TF-IDF.",
      cells: [
        { cellNumber: 1, title: "Load Sample Abstracts", language: "python", code: "abstracts = [\n    'Latent Dirichlet Allocation discovers hidden topic modelling patterns in large text corpora.',\n    'Singular value decomposition reduces feature matrix dimensions for latent semantic analysis.',\n    'VADER sentiment analysis classifies movie reviews into positive and negative polarity.',\n    'Word sense disambiguation resolves lexical ambiguity using the Lesk algorithm and WordNet.'\n]\nprint('Abstracts loaded:', len(abstracts))", explanation: "Define 4 mini abstracts covering Units 3 and 4.", expectedOutput: "Abstracts loaded: 4" },
        { cellNumber: 2, title: "Configure N-gram TfidfVectorizer", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(ngram_range=(1, 3), stop_words='english')\nX = vec.fit_transform(abstracts)\nfeatures = vec.get_feature_names_out()\nprint('Total candidate n-grams:', len(features))", explanation: "Generate 1-3 gram candidates without English stopwords.", expectedOutput: "Candidate count printed" },
        { cellNumber: 3, title: "Extract Top Keyphrases for Doc 1", language: "python", code: "import numpy as np\nrow = X[0].toarray().ravel()\ntop_idx = np.argsort(row)[::-1][:5]\nfor i in top_idx:\n    print(f'{features[i]:30s} {row[i]:.3f}')", explanation: "Rank and print the top 5 keyphrases for the first abstract.", expectedOutput: "Top 5 keyphrases with TF-IDF scores" },
        { cellNumber: 4, title: "Extract Keyphrases for All Abstracts", language: "python", code: "for doc_i in range(len(abstracts)):\n    r = X[doc_i].toarray().ravel()\n    top = [features[j] for j in np.argsort(r)[::-1][:3]]\n    print(f'Doc {doc_i+1}:', top)", explanation: "Batch-extract top 3 keyphrases per abstract.", expectedOutput: "Top 3 keyphrases for Docs 1-4" },
        { cellNumber: 5, title: "Prefer Multi-Word Phrases", language: "python", code: "multi = [(features[j], row[j]) for j in np.argsort(row)[::-1] if ' ' in features[j]]\nprint('Multi-word only:', multi[:4])", explanation: "Filter to bigrams/trigrams for richer conceptual tags.", expectedOutput: "Top 4 multi-word phrases" },
        { cellNumber: 6, title: "Deduplicate Sub-Phrases", language: "python", code: "chosen = []\nfor phrase, sc in multi:\n    if not any(phrase in c or c in phrase for c in chosen):\n        chosen.append(phrase)\nprint('Deduplicated keyphrases:', chosen[:3])", explanation: "Prevent overlapping sub-phrases from cluttering the output.", expectedOutput: "3 distinct multi-word keyphrases" },
        { cellNumber: 7, title: "Frequency vs TF-IDF Comparison", language: "python", code: "from collections import Counter\nbigrams = list(zip(abstracts[0].lower().split(), abstracts[0].lower().split()[1:]))\nprint('Raw bigrams:', Counter(bigrams).most_common(3))", explanation: "Contrast raw bigram counts with corpus-weighted TF-IDF.", expectedOutput: "Raw bigram counts" },
        { cellNumber: 8, title: "Export Tags", language: "python", code: "print('Final JSON tags:', {'doc_id': 1, 'keyphrases': chosen[:3]})", explanation: "Format extracted keyphrases for downstream indexing.", expectedOutput: "JSON-ready tag dictionary" },
      ],
    },
    challenge: {
      id: "u3-04-ch",
      title: "POS-Constrained Keyphrases",
      problem: "Use regex or simple suffix rules to retain only bigrams that do not start with common verbs or prepositions.",
      input: "Candidate bigram list.",
      expectedOutput: "Filtered noun-like keyphrases.",
      constraints: ["Implement in Python without external downloads."],
      hints: ["Filter out candidates whose first word ends in 'ing' or 'ed' if not a noun."],
      evaluationCriteria: ["Clean filtering logic", "Readable keyphrase output"],
      sampleSolution: "clean = [p for p, _ in multi if not p.split()[0].endswith(('ed', 'ly'))]\nprint(clean[:4])",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why do keyphrase extractors need a reference corpus rather than analyzing one document in isolation?",
      pairGuidance: "Consider how IDF distinguishes domain-specific phrases from generic words.",
      sampleResponses: [
        { persona: "Search Engineer", response: "Without a corpus, a phrase like 'experimental results' looks just as important as 'Latent Dirichlet Allocation'." },
      ],
    },
  },
  {
    id: "u3-05",
    unitId: "unit-3",
    moduleTitle: "Module 1: Text Summarization and Information Extraction",
    order: 5,
    slug: "topic-modelling",
    title: "Topic Modelling",
    subtitle: "Discovering latent themes via Latent Dirichlet Allocation (LDA) and topic-word distributions",
    track: "python",
    estimatedMinutes: 45,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Explain the generative intuition behind Latent Dirichlet Allocation (LDA).",
      "Interpret document-topic mixtures and topic-word probability distributions.",
      "Train and inspect an LDA topic model on a multi-theme corpus using scikit-learn.",
    ],
    analogy: {
      title: "A Smoothie Made from Three Fruit Recipes",
      everydayExample:
        "A tropical smoothie might be 60% Mango-Mix, 30% Berry-Mix, and 10% Citrus-Mix. Each mix has its own signature ingredients (Mango-Mix = mango, banana, yogurt).",
      nlpMapping:
        "In LDA, every document is a probability mixture of topics (e.g., 70% Sports, 30% Finance), and every topic is a probability distribution over words.",
      keyTakeaway:
        "Unlike hard clustering, LDA allows a single document to belong to multiple topics simultaneously.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Topic Modelling is an unsupervised statistical technique for discovering abstract 'topics' running through a large collection of documents. Latent Dirichlet Allocation (LDA), introduced by Blei, Ng, and Jordan (2003), is the most widely used topic model. LDA assumes each document is generated by first picking a distribution over K topics, and then drawing each word from its chosen topic's word distribution.",
      keyPoints: [
        "LDA operates on a raw Bag-of-Words count matrix (not TF-IDF).",
        "Each document has a topic mixture θ (e.g., [0.80 Tech, 0.20 Education]).",
        "Each topic k has a word distribution φ_k assigning probabilities to every word in the vocabulary.",
        "Hyperparameters α (document-topic sparsity) and β (topic-word sparsity) control how concentrated topics are.",
      ],
      terminology: [
        { term: "Latent Dirichlet Allocation (LDA)", definition: "A probabilistic generative model that represents documents as mixtures of latent topics." },
        { term: "Topic-Word Distribution", definition: "Probability distribution over vocabulary words characterizing a single topic." },
        { term: "Document-Topic Mixture", definition: "Proportion of each topic present in a given document." },
      ],
    },
    motivation: {
      whyItMatters:
        "Manual tagging of 100,000 customer support tickets or news articles is too slow; LDA surfaces hidden themes automatically.",
      realWorldHook:
        "News aggregators and survey analytics tools use LDA to group thousands of open-ended student feedback comments into actionable themes.",
      careerRelevance:
        "Product analysts and data scientists use topic modelling for voice-of-customer and content discovery.",
    },
    problemStatement: {
      statement:
        "Given an unlabeled collection of documents spanning 2–3 themes, train an LDA model and interpret the resulting topic-word and document-topic distributions.",
      inputs: "9 short documents covering Space, Cooking, and Machine Learning.",
      expectedOutput: "Top 4 words per discovered topic and topic probabilities for each document.",
      keyChallenges: [
        "Choosing the right number of topics K.",
        "Human labelling of discovered word clusters.",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-05-rq1",
        question: "How does LDA differ from K-Means clustering?",
        hint: "Can a document belong to two topics in K-Means?",
        explanation: "K-Means assigns each document to one hard cluster; LDA gives soft topic proportions.",
        sampleAnswer: "LDA models each document as a soft mixture of multiple topics, whereas K-Means assigns each document to a single cluster.",
      },
      {
        id: "u3-05-rq2",
        question: "Why does scikit-learn's LatentDirichletAllocation expect CountVectorizer rather than TfidfVectorizer?",
        hint: "LDA is a probabilistic generative model over word counts.",
        explanation: "LDA models multinomial word counts generated from topic distributions.",
        sampleAnswer: "LDA assumes integer word counts drawn from multinomial distributions.",
      },
    ],
    methodology: {
      overview:
        "Vectorize documents with CountVectorizer, fit LatentDirichletAllocation(n_components=K), inspect components_ for top words per topic, and transform documents to view topic mixtures.",
      algorithmSteps: [
        "Tokenize and count words using CountVectorizer(stop_words='english').",
        "Initialize LatentDirichletAllocation with K topics.",
        "Fit the model to estimate document-topic (θ) and topic-word (φ) matrices.",
        "Normalize and print top words for each topic and dominant topic per document.",
      ],
      mathRepresentation: {
        formula: "P(w_i \\mid d) = \\sum_{k=1}^{K} P(w_i \\mid z_i = k) \\, P(z_i = k \\mid d)",
        explanation: "Probability of word w_i in document d summed across all K latent topics.",
        variables: [
          { symbol: "P(w_i \\mid z_i=k)", meaning: "Topic-word probability" },
          { symbol: "P(z_i=k \\mid d)", meaning: "Document-topic mixture weight" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "9 unlabeled docs", operation: "CountVectorizer", output: "9×V count matrix" },
        { stage: "Process", input: "Count matrix", operation: "Fit LDA (K=3)", output: "Topic-word & Doc-topic matrices" },
        { stage: "Output", input: "Top words per topic", operation: "Interpret themes", output: "Space, Cooking, ML" },
      ],
      diagram: {
        title: "Sample LDA Document-Topic & Topic-Word View",
        caption: "Visualizing how documents mix topics and topics weight words.",
        type: "table",
        tableHeaders: ["Topic", "Top Associated Words", "Sample Document Mixture"],
        tableRows: [
          ["Topic 1 (Space)", "orbit, planet, rocket, nasa", "Doc 1: 88% T1, 6% T2, 6% T3"],
          ["Topic 2 (Cooking)", "recipe, bake, oven, flour", "Doc 4: 5% T1, 90% T2, 5% T3"],
          ["Topic 3 (NLP/ML)", "neural, model, text, python", "Doc 7: 7% T1, 5% T2, 88% T3"],
        ],
      },
    },
    realWorldApplications: [
      { domain: "Customer Feedback", application: "Grouping app store reviews into UI, Pricing, and Performance topics.", impact: "Prioritizes engineering roadmaps." },
      { domain: "Digital Archives", application: "Organizing historical newspapers by latent themes.", impact: "Enables thematic browsing." },
    ],
    colabImplementation: {
      notebookFilename: "u3-05-topic-modelling.ipynb",
      primaryLanguage: "python",
      overview: "Train and interpret an LDA topic model on a multi-theme offline corpus.",
      cells: [
        { cellNumber: 1, title: "Create Multi-Theme Corpus", language: "python", code: "docs = [\n    'NASA launched a rocket into orbit around the red planet Mars.',\n    'Astronomers observed a distant galaxy and planet through the space telescope.',\n    'The spacecraft entered lunar orbit after rocket ignition.',\n    'Bake the chocolate cake in a preheated oven with flour and butter.',\n    'A good pasta recipe uses fresh tomatoes garlic and olive oil.',\n    'Whisk the flour and sugar before baking in the hot oven.',\n    'Python and scikit-learn train machine learning text classification models.',\n    'Natural language processing builds neural models for text analysis.',\n    'Train a deep learning model on labeled Python text datasets.'\n]\nprint('Corpus size:', len(docs))", explanation: "Define 9 documents spanning Space, Cooking, and ML/NLP.", expectedOutput: "Corpus size: 9" },
        { cellNumber: 2, title: "Build Count Matrix", language: "python", code: "from sklearn.feature_extraction.text import CountVectorizer\ncv = CountVectorizer(stop_words='english')\nX = cv.fit_transform(docs)\nvocab = cv.get_feature_names_out()\nprint('Count matrix shape:', X.shape)", explanation: "Create integer Bag-of-Words matrix for LDA.", expectedOutput: "Count matrix shape: (9, V)" },
        { cellNumber: 3, title: "Fit LDA Model (K=3)", language: "python", code: "from sklearn.decomposition import LatentDirichletAllocation\nlda = LatentDirichletAllocation(n_components=3, random_state=42, max_iter=30)\ndoc_topics = lda.fit_transform(X)\nprint('Doc-topic shape:', doc_topics.shape)", explanation: "Fit 3-topic LDA and obtain document-topic proportions.", expectedOutput: "Doc-topic shape: (9, 3)" },
        { cellNumber: 4, title: "Inspect Top Words per Topic", language: "python", code: "import numpy as np\nfor idx, topic in enumerate(lda.components_):\n    top_words = [vocab[i] for i in np.argsort(topic)[::-1][:5]]\n    print(f'Topic {idx+1}:', top_words)", explanation: "Print the 5 highest-weight words in each topic.", expectedOutput: "3 clearly separated word groups" },
        { cellNumber: 5, title: "Inspect Document-Topic Mixtures", language: "python", code: "for i, probs in enumerate(doc_topics, 1):\n    print(f'Doc {i}:', np.round(probs, 2), '-> Dominant: Topic', np.argmax(probs) + 1)", explanation: "Verify each document aligns with its theme.", expectedOutput: "Topic mixtures for Docs 1-9" },
        { cellNumber: 6, title: "Infer Topics for a Mixed New Document", language: "python", code: "new_doc = ['Python model predicts rocket orbit']\nnew_mix = lda.transform(cv.transform(new_doc))[0]\nprint('Mixed doc topic weights:', np.round(new_mix, 3))", explanation: "Test how LDA splits a mixed document across Space and ML.", expectedOutput: "Probability split across topics" },
        { cellNumber: 7, title: "Topic Coherence Intuition (Perplexity)", language: "python", code: "print('Training perplexity:', round(lda.perplexity(X), 2))", explanation: "Check held-out/training perplexity as a fit diagnostic.", expectedOutput: "Perplexity value" },
        { cellNumber: 8, title: "Summary Table", language: "python", code: "print('Topics successfully discovered without any labels!')", explanation: "Confirm unsupervised topic discovery.", expectedOutput: "Confirmation message" },
      ],
    },
    challenge: {
      id: "u3-05-ch",
      title: "Compare K=2 vs K=4 Topics",
      problem: "Run LDA with n_components=2 and n_components=4 on the same corpus and observe what happens when K does not match the true number of themes.",
      input: "9-document corpus.",
      expectedOutput: "Merged topics at K=2, split/noisy topics at K=4.",
      constraints: ["Use random_state=42."],
      hints: ["Loop over k in [2, 4] and print top 4 words."],
      evaluationCriteria: ["Clear comparison of K=2 and K=4"],
      sampleSolution: "for k in [2, 4]:\n    m = LatentDirichletAllocation(n_components=k, random_state=42).fit(X)\n    print('K=', k, [[vocab[i] for i in t.argsort()[-4:][::-1]] for t in m.components_])",
      language: "python",
      difficulty: "Intermediate",
    },
    reflectionAndDiscussion: {
      prompt: "How do domain experts decide the optimal number of topics K in practice?",
      pairGuidance: "Discuss combining quantitative coherence/perplexity with human interpretability.",
      sampleResponses: [
        { persona: "Data Scientist", response: "We sweep K from 5 to 30, compute topic coherence, and inspect top words with domain experts." },
      ],
    },
  },
  {
    id: "u3-06",
    unitId: "unit-3",
    moduleTitle: "Module 1: Text Summarization and Information Extraction",
    order: 6,
    slug: "automated-document-summarization",
    title: "Automated Document Summarization",
    subtitle: "End-to-end Python extractive summarization with TF-IDF and TextRank-style scoring",
    track: "python",
    estimatedMinutes: 45,
    coMapping: ["CO4", "CO5", "CO6"],
    bloomLevel: "Create",
    learningObjectives: [
      "Implement a complete TF-IDF + cosine-centrality extractive summarizer in Python.",
      "Compare frequency-based and graph-centrality (TextRank) sentence scoring.",
      "Interpret sentence scores, compression ratio, and generated summaries.",
    ],
    analogy: {
      title: "Peer Voting in a Classroom",
      everydayExample:
        "If 10 students write notes and every note references ideas from Student A's summary, Student A's note is the most central.",
      nlpMapping:
        "Graph-based summarization (TextRank) builds a similarity network of sentences and ranks sentences that are most central to the whole document.",
      keyTakeaway:
        "Central sentences connect the main ideas of a document together.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Automated Document Summarization combines sentence segmentation, TF-IDF vectorization, and ranking algorithms into an end-to-end pipeline. While simple summarizers average word frequencies, graph-based methods like TextRank treat sentences as nodes in a similarity graph and compute PageRank/eigenvector centrality to find sentences that best represent the entire document.",
      keyPoints: [
        "Preprocessing splits the document into sentences while preserving original indices.",
        "Each sentence is represented as a TF-IDF vector.",
        "Pairwise cosine similarity forms an N × N sentence adjacency matrix.",
        "Power iteration (PageRank) or row-sum centrality scores every sentence.",
        "Top-k sentences are re-sorted by original position to maintain reading flow.",
      ],
      terminology: [
        { term: "TextRank", definition: "Graph-based ranking algorithm adapting PageRank to sentence similarity networks." },
        { term: "Compression Ratio", definition: "Ratio of summary length to original document length." },
        { term: "Sentence Centrality", definition: "Measure of how strongly a sentence connects to all other sentences in a document." },
      ],
    },
    motivation: {
      whyItMatters:
        "Executive briefings, news digests, and legal case summaries depend on reliable automated summarization.",
      realWorldHook:
        "Inshorts-style 60-word news apps and meeting-transcript recap tools rely on extractive + abstractive pipelines.",
      careerRelevance:
        "Building an end-to-end summarizer demonstrates full-stack NLP engineering from preprocessing to evaluation.",
    },
    problemStatement: {
      statement:
        "Given an 8-sentence article on Climate & Renewable Energy, build a complete Python summarizer that outputs sentence scores, rankings, and a 3-sentence summary.",
      inputs: "An 8-sentence article.",
      expectedOutput: "Sentence score table, ranked indices, compression ratio, and 3-sentence summary.",
      keyChallenges: [
        "Handling very short or title-like sentences.",
        "Preserving logical flow when sentences are extracted out of sequence.",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-06-rq1",
        question: "Why do we re-sort selected sentences by their original document index before printing?",
        hint: "Think about cause and effect in storytelling.",
        explanation: "Printing in score order scrambles pronouns and chronology; original order preserves coherence.",
        sampleAnswer: "Restoring original order keeps pronoun references and narrative flow natural.",
      },
      {
        id: "u3-06-rq2",
        question: "What happens if we set the diagonal of the sentence similarity matrix to 0 before ranking?",
        hint: "Should a sentence vote for itself?",
        explanation: "Zeroing the diagonal prevents self-similarity (=1.0) from inflating isolated sentences.",
        sampleAnswer: "Removing self-loops ensures a sentence's rank depends on its agreement with other sentences.",
      },
    ],
    methodology: {
      overview:
        "Segment sentences, compute sentence-level TF-IDF vectors, build the cosine similarity matrix, run iterative PageRank scoring, and output the top-k sentences in original order.",
      algorithmSteps: [
        "Split text into N sentences.",
        "Fit TfidfVectorizer(stop_words='english') on the list of sentences.",
        "Compute S = cosine_similarity(X) and zero out the diagonal.",
        "Run PageRank power iteration: r = (1-d)/N + d * (M @ r).",
        "Select top k=3 sentences, sort by original index, and join.",
      ],
      mathRepresentation: {
        formula: "r_i = \\frac{1 - d}{N} + d \\sum_{j \\neq i} \\frac{w_{ji}}{\\sum_k w_{jk}} r_j",
        explanation: "TextRank damped PageRank update for sentence i with damping factor d = 0.85.",
        variables: [
          { symbol: "r_i", meaning: "Importance score of sentence i" },
          { symbol: "d", meaning: "Damping factor (typically 0.85)" },
          { symbol: "w_{ji}", meaning: "Cosine similarity between sentences j and i" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "8-sentence article", operation: "TF-IDF per sentence", output: "8×V matrix" },
        { stage: "Process", input: "8×8 similarity", operation: "TextRank iterations", output: "8 centrality scores" },
        { stage: "Output", input: "Top 3 indices", operation: "Sort by position", output: "Coherent 3-sentence summary" },
      ],
      diagram: {
        title: "TextRank Extractive Summarizer Architecture",
        caption: "Sentences act as graph nodes weighted by cosine similarity.",
        type: "flow",
        nodes: [
          { id: "s", label: "N Sentences", sublabel: "Segmented text" },
          { id: "vec", label: "TF-IDF Vectors", sublabel: "Sentence embeddings" },
          { id: "sim", label: "Cosine Graph", sublabel: "N × N similarity", highlight: true },
          { id: "pr", label: "PageRank + Top-k", sublabel: "Ordered summary", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Legal Tech", application: "Summarizing lengthy court judgments into key holdings.", impact: "Saves paralegal research hours." },
      { domain: "Media", application: "Automated bullet-point highlights at the top of news articles.", impact: "Boosts reader engagement." },
    ],
    colabImplementation: {
      notebookFilename: "u3-06-automated-document-summarization.ipynb",
      primaryLanguage: "python",
      overview: "Complete TextRank-style extractive document summarizer using scikit-learn and NumPy.",
      cells: [
        { cellNumber: 1, title: "Load Article Text", language: "python", code: "import re, numpy as np\narticle = (\n    'Solar and wind power have become the fastest growing electricity sources worldwide. '\n    'Over the last decade, solar panel manufacturing costs dropped by more than eighty percent. '\n    'Grid operators now pair solar farms with large lithium battery storage systems. '\n    'Battery storage smooths out cloudy afternoons and evening peak electricity demand. '\n    'Several universities also research green hydrogen for heavy industrial transport. '\n    'Clean energy transitions reduce carbon emissions and improve urban air quality. '\n    'Policy incentives and falling hardware costs accelerate renewable adoption globally. '\n    'Engineers continue optimizing smart grids to balance renewable power supply.'\n)\nsentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', article) if s.strip()]\nprint('Total sentences:', len(sentences))", explanation: "Prepare an 8-sentence article on renewable energy.", expectedOutput: "Total sentences: 8" },
        { cellNumber: 2, title: "Vectorize Sentences with TF-IDF", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(sentences)\nsim_matrix = cosine_similarity(X)\nnp.fill_diagonal(sim_matrix, 0)\nprint('Similarity matrix shape:', sim_matrix.shape)", explanation: "Build the 8×8 sentence similarity matrix with zero diagonal.", expectedOutput: "Similarity matrix shape: (8, 8)" },
        { cellNumber: 3, title: "Normalize Transition Matrix", language: "python", code: "row_sums = sim_matrix.sum(axis=1, keepdims=True)\nrow_sums[row_sums == 0] = 1\nM = sim_matrix / row_sums\nprint('Row 0 sum:', round(M[0].sum(), 2))", explanation: "Convert similarities into row-stochastic transition probabilities.", expectedOutput: "Row 0 sum: 1.0" },
        { cellNumber: 4, title: "Run TextRank Power Iteration", language: "python", code: "N = len(sentences)\nr = np.ones(N) / N\nd = 0.85\nfor _ in range(30):\n    r = (1 - d) / N + d * (M.T @ r)\nfor i, score in enumerate(r):\n    print(f'S{i+1}: {score:.4f} | {sentences[i][:55]}...')", explanation: "Compute converged TextRank centrality scores.", expectedOutput: "Scores for S1..S8" },
        { cellNumber: 5, title: "Rank & Select Top-3 Sentences", language: "python", code: "k = 3\ntop_idx = sorted(np.argsort(r)[::-1][:k])\nsummary = ' '.join(sentences[i] for i in top_idx)\nprint('Selected indices:', [i+1 for i in top_idx])\nprint('\\nGenerated Summary:\\n', summary)", explanation: "Select top 3 sentences and sort by original order.", expectedOutput: "3-sentence summary" },
        { cellNumber: 6, title: "Compression Ratio", language: "python", code: "ratio = len(summary.split()) / len(article.split())\nprint(f'Original words: {len(article.split())}, Summary words: {len(summary.split())}, Ratio: {ratio:.1%}')", explanation: "Report how compact the summary is.", expectedOutput: "Word counts and compression ratio" },
        { cellNumber: 7, title: "Compare with Simple Word-Frequency Ranker", language: "python", code: "freq_scores = np.asarray(X.sum(axis=1)).ravel()\nfreq_top = sorted(np.argsort(freq_scores)[::-1][:k])\nprint('TF-IDF sum top indices:', [i+1 for i in freq_top])", explanation: "Compare TextRank selection against simple TF-IDF sum.", expectedOutput: "Comparison of selected sentence indices" },
        { cellNumber: 8, title: "Reusable Summarize Function", language: "python", code: "def summarize(text, k=2):\n    sents = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text) if s.strip()]\n    if len(sents) <= k: return text\n    S = cosine_similarity(TfidfVectorizer(stop_words='english').fit_transform(sents))\n    np.fill_diagonal(S, 0)\n    scores = S.sum(axis=1)\n    idx = sorted(np.argsort(scores)[::-1][:k])\n    return ' '.join(sents[i] for i in idx)\nprint('2-sentence quick summary:', summarize(article, 2))", explanation: "Wrap the pipeline into a reusable Python function.", expectedOutput: "2-sentence summary" },
      ],
    },
    challenge: {
      id: "u3-06-ch",
      title: "Lead-Bias Boosted Summarizer",
      problem: "In news articles, the first sentence often states the main event. Add a 20% position bonus to sentence 0 and verify how the ranking changes.",
      input: "8-sentence article.",
      expectedOutput: "Updated sentence scores with position weighting.",
      constraints: ["Keep function deterministic."],
      hints: ["Multiply r[0] by 1.2 after convergence."],
      evaluationCriteria: ["Position bonus applied", "Clear comparison"],
      sampleSolution: "r_boosted = r.copy(); r_boosted[0] *= 1.2; print(sorted(np.argsort(r_boosted)[::-1][:3]))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "When might a lead-bias bonus help, and when might it hurt?",
      pairGuidance: "Compare a breaking news article vs. a mystery novel or research paper.",
      sampleResponses: [
        { persona: "NLP Student", response: "News uses inverted-pyramid structure so the lead helps, whereas research papers put conclusions at the end." },
      ],
    },
  },
];
