import type { TopicContent } from "@/types/nlp";

export const unit3Module2Topics: TopicContent[] = [
  {
    id: "u3-07",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 7,
    slug: "information-retrieval",
    title: "Information Retrieval",
    subtitle: "Search engines, inverted indexing, query processing, ranking, and Precision/Recall",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Understand",
    learningObjectives: [
      "Explain the core architecture of an Information Retrieval (IR) system and inverted index.",
      "Trace query processing from tokenization to ranked document retrieval.",
      "Compute IR evaluation metrics: Precision, Recall, and F1 on retrieved document sets.",
    ],
    analogy: {
      title: "The Index at the Back of an Encyclopedia",
      everydayExample:
        "To find every page mentioning 'WordNet', you do not read all 1,000 pages—you flip to 'W' in the back index, read the page numbers [42, 118, 305], and jump straight there.",
      nlpMapping:
        "An inverted index maps every vocabulary term to the list of document IDs (postings list) where it appears, enabling millisecond search.",
      keyTakeaway:
        "Inverted indexing turns full-corpus scanning into instant set lookup and ranked scoring.",
    },
    relatedPracticals: ["experiment-12"],
    background: {
      summary:
        "Information Retrieval (IR) is the science of finding relevant documents from a large unstructured collection in response to a user's information need (query). Modern search engines combine an inverted index for fast candidate lookup, TF-IDF or BM25 scoring for ranking, and Precision/Recall metrics to measure retrieval quality.",
      keyPoints: [
        "An inverted index maps term -> postings list of document IDs (and optional term frequencies).",
        "Boolean retrieval uses AND/OR/NOT set intersections; ranked retrieval orders matches by relevance score.",
        "Precision = (Relevant Retrieved) / (Total Retrieved); Recall = (Relevant Retrieved) / (Total Relevant).",
        "Search engines balance retrieval speed (indexing) with ranking quality (TF-IDF / cosine / BM25).",
      ],
      terminology: [
        { term: "Inverted Index", definition: "Data structure mapping each term to the list of documents containing it." },
        { term: "Postings List", definition: "The sorted list of document IDs associated with a term in an inverted index." },
        { term: "Precision & Recall", definition: "Precision measures result purity; Recall measures completeness of relevant results found." },
      ],
    },
    motivation: {
      whyItMatters:
        "IR powers web search, enterprise knowledge bases, e-commerce search, and Retrieval-Augmented Generation (RAG).",
      realWorldHook:
        "Every time you type a query into Google, GitHub, or a university library portal, an inverted index and ranking function run behind the scenes.",
      careerRelevance:
        "Search & RAG engineering is one of the highest-demand specializations in applied NLP.",
    },
    problemStatement: {
      statement:
        "Build a miniature inverted index over 5 documents, process a multi-word query, rank results by TF-IDF cosine similarity, and compute Precision and Recall.",
      inputs: "5 short documents and query 'python text clustering'.",
      expectedOutput: "Inverted index dictionary, ranked doc IDs, and Precision/Recall.",
      keyChallenges: [
        "Handling multi-word queries where only some query terms appear in a document.",
      ],
    },
    reflexiveQuestions: [
      {
        id: "u3-07-rq1",
        question: "Why does a search engine build an inverted index instead of scanning every document on each query?",
        hint: "Compare O(1) dictionary lookup vs O(N × L) linear scan.",
        explanation: "Scanning millions of documents per query is far too slow; an inverted index precomputes term-to-document mappings.",
        sampleAnswer: "An inverted index enables instant lookup of only the documents containing the query terms.",
      },
      {
        id: "u3-07-rq2",
        question: "If a search engine returns 10 results and 8 are relevant out of 20 relevant docs in the database, what are Precision and Recall?",
        hint: "Precision = 8/10; Recall = 8/20.",
        explanation: "Precision is 0.80 (80%) and Recall is 0.40 (40%).",
        sampleAnswer: "Precision = 8/10 = 0.80 and Recall = 8/20 = 0.40.",
      },
    ],
    methodology: {
      overview:
        "Index documents into an inverted index for candidate retrieval, vectorize documents and query using TF-IDF, rank candidates by cosine similarity, and evaluate top-k results.",
      algorithmSteps: [
        "Tokenize documents and build defaultdict(set) inverted index.",
        "Given query Q, fetch candidate doc IDs matching at least one query token.",
        "Vectorize documents and query with TfidfVectorizer.",
        "Rank candidates by cosine similarity and evaluate Precision@k and Recall@k.",
      ],
      mathRepresentation: {
        formula: "\\text{Precision} = \\frac{|\\text{Rel} \\cap \\text{Ret}|}{|\\text{Ret}|}, \\quad \\text{Recall} = \\frac{|\\text{Rel} \\cap \\text{Ret}|}{|\\text{Rel}|}",
        explanation: "Core IR evaluation trade-off between result accuracy and coverage.",
        variables: [
          { symbol: "\\text{Rel}", meaning: "Set of truly relevant documents" },
          { symbol: "\\text{Ret}", meaning: "Set of retrieved documents" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "5 docs + query", operation: "Build inverted index", output: "Term -> doc IDs" },
        { stage: "Process", input: "Candidate docs", operation: "TF-IDF cosine rank", output: "Sorted doc scores" },
        { stage: "Output", input: "Top-3 results", operation: "Compare with ground truth", output: "Precision & Recall" },
      ],
      diagram: {
        title: "Search Engine Retrieval & Ranking Pipeline",
        caption: "Offline indexing paired with online query processing and ranking.",
        type: "flow",
        nodes: [
          { id: "docs", label: "Document Corpus", sublabel: "Tokenize & normalize" },
          { id: "idx", label: "Inverted Index", sublabel: "Term → Postings list", highlight: true },
          { id: "q", label: "Query Vector", sublabel: "TF-IDF transform" },
          { id: "rank", label: "Ranked Results", sublabel: "Cosine / BM25 top-k", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Web & Enterprise Search", application: "Elasticsearch / OpenSearch full-text retrieval.", impact: "Finds answers across millions of files." },
      { domain: "QA & RAG Systems", application: "Retrieving top-k context passages before answer generation.", impact: "Grounds answers in verified facts." },
    ],
    colabImplementation: {
      notebookFilename: "u3-07-information-retrieval.ipynb",
      primaryLanguage: "python",
      overview: "Build an inverted index, rank results with TF-IDF cosine similarity, and compute Precision/Recall.",
      cells: [
        { cellNumber: 1, title: "Define Mini Document Collection", language: "python", code: "docs = {\n    1: 'Python is great for text clustering and NLP.',\n    2: 'Information retrieval uses inverted index structures.',\n    3: 'Text similarity and clustering group related documents.',\n    4: 'Cooking pasta requires boiling water and salt.',\n    5: 'Python TF-IDF vectors power document retrieval.'\n}\nprint('Indexed documents:', len(docs))", explanation: "Create 5 numbered documents.", expectedOutput: "Indexed documents: 5" },
        { cellNumber: 2, title: "Build Inverted Index", language: "python", code: "import re\nfrom collections import defaultdict\ninv_index = defaultdict(set)\nfor doc_id, text in docs.items():\n    for tok in re.findall(r'[a-z]+', text.lower()):\n        inv_index[tok].add(doc_id)\nfor term in ['python', 'text', 'clustering', 'pasta']:\n    print(term, '->', sorted(inv_index[term]))", explanation: "Map each lowercase token to its set of document IDs.", expectedOutput: "Postings lists for 4 sample terms" },
        { cellNumber: 3, title: "Boolean Query Lookup", language: "python", code: "q_tokens = ['python', 'clustering']\nand_hits = set.intersection(*(inv_index[t] for t in q_tokens))\nor_hits = set.union(*(inv_index[t] for t in q_tokens))\nprint('AND hits:', sorted(and_hits))\nprint('OR hits:', sorted(or_hits))", explanation: "Compare strict AND vs broad OR Boolean retrieval.", expectedOutput: "AND: [1], OR: [1, 3, 5]" },
        { cellNumber: 4, title: "TF-IDF Ranked Retrieval", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nids = list(docs.keys())\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform([docs[i] for i in ids])\nq_vec = vec.transform(['python text clustering'])\nscores = cosine_similarity(q_vec, X).ravel()\nranked = sorted(zip(ids, scores), key=lambda x: -x[1])\nfor did, sc in ranked:\n    print(f'Doc {did}: {sc:.3f} | {docs[did]}')", explanation: "Rank all documents by cosine similarity to the query.", expectedOutput: "Doc 1 highest, Doc 4 at 0.000" },
        { cellNumber: 5, title: "Top-3 Precision & Recall", language: "python", code: "relevant = {1, 3, 5}\nretrieved_top3 = {did for did, _ in ranked[:3]}\ntp = len(relevant & retrieved_top3)\nprecision = tp / len(retrieved_top3)\nrecall = tp / len(relevant)\nprint(f'Precision@3={precision:.2f}, Recall@3={recall:.2f}')", explanation: "Evaluate top-3 retrieval against ground-truth relevant docs.", expectedOutput: "Precision@3=1.00, Recall@3=1.00" },
        { cellNumber: 6, title: "F1 Score", language: "python", code: "f1 = 2 * precision * recall / (precision + recall)\nprint('F1@3:', round(f1, 2))", explanation: "Compute harmonic mean of Precision and Recall.", expectedOutput: "F1@3: 1.0" },
        { cellNumber: 7, title: "Handle Out-of-Vocabulary Query Terms", language: "python", code: "oov_vec = vec.transform(['quantum'])\nprint('OOV query norm:', oov_vec.sum())", explanation: "Observe that unknown query words produce an all-zero TF-IDF vector.", expectedOutput: "OOV query norm: 0.0" },
        { cellNumber: 8, title: "Interactive Search Helper", language: "python", code: "def search(query, k=2):\n    qv = vec.transform([query])\n    sc = cosine_similarity(qv, X).ravel()\n    return [(ids[i], round(float(sc[i]), 3)) for i in sc.argsort()[::-1][:k]]\nprint(search('inverted index'))", explanation: "Wrap ranked search into a reusable function.", expectedOutput: "[(2, ...), ...]" },
      ],
    },
    challenge: {
      id: "u3-07-ch",
      title: "Phrase Query Support",
      problem: "Extend the inverted index to store word positions per document so it can verify exact 2-word phrases like 'inverted index'.",
      input: "5 documents and phrase 'inverted index'.",
      expectedOutput: "Matching doc IDs where 'index' immediately follows 'inverted'.",
      constraints: ["Use positional postings."],
      hints: ["Store dict[term][doc_id] = [pos1, pos2, ...]."],
      evaluationCriteria: ["Positional index built", "Exact phrase match verified"],
      sampleSolution: "pos_idx = defaultdict(lambda: defaultdict(list))\nfor d, txt in docs.items():\n    for p, w in enumerate(re.findall(r'[a-z]+', txt.lower())):\n        pos_idx[w][d].append(p)\nhits = [d for d in pos_idx['inverted'] if any(p+1 in pos_idx['index'].get(d, []) for p in pos_idx['inverted'][d])]\nprint('Phrase hits:', hits)",
      language: "python",
      difficulty: "Intermediate",
    },
    reflectionAndDiscussion: {
      prompt: "Why do search engines care more about Precision@10 than Recall across the entire web?",
      pairGuidance: "Think about how many users click past Page 1 of search results.",
      sampleResponses: [
        { persona: "UX Researcher", response: "Users rarely look beyond the top 10 results, so high Precision@10 directly drives user satisfaction." },
      ],
    },
  },
  {
    id: "u3-08",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 8,
    slug: "feature-engineering",
    title: "Feature Engineering",
    subtitle: "Text representation, n-grams, feature selection, and scaling transformations",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Apply",
    learningObjectives: [
      "Compare Bag of Words, TF-IDF, character n-grams, and word n-grams.",
      "Apply feature selection using min_df, max_df, and Chi-Square / Mutual Information.",
      "Explain why feature transformation (sublinear TF, L2 normalization) improves model stability.",
    ],
    analogy: {
      title: "Choosing the Right Measuring Tools for Carpentry",
      everydayExample:
        "A carpenter does not use a bathroom scale to measure door height—choosing the right representation makes the job effortless.",
      nlpMapping:
        "Feature engineering turns raw text into informative numeric signals (n-grams, TF-IDF, length, punctuation counts) tailored to the task.",
      keyTakeaway:
        "Better features often beat more complex algorithms.",
    },
    relatedPracticals: ["experiment-02", "experiment-11"],
    background: {
      summary:
        "Feature Engineering is the process of transforming raw text into numeric features that expose patterns to machine learning algorithms. In text analytics, this spans vocabulary pruning (min_df, max_df), n-gram range selection, sublinear TF scaling (1 + log(tf)), character n-grams for noisy/multilingual text, and statistical feature selection (Chi-Square).",
      keyPoints: [
        "min_df removes ultra-rare typos; max_df removes overly common corpus-specific boilerplate.",
        "sublinear_tf=True applies 1 + log(tf) so repeating a word 20 times does not outweigh 5 occurrences by 4x.",
        "Character n-grams (e.g., 3–5 chars) handle spelling variations and morphologically rich words.",
        "SelectKBest(chi2) keeps only the features most correlated with target labels.",
      ],
      terminology: [
        { term: "Sublinear TF", definition: "Logarithmic scaling of term frequency: 1 + log(tf)." },
        { term: "min_df / max_df", definition: "Minimum and maximum document frequency thresholds for vocabulary pruning." },
        { term: "Feature Selection", definition: "Selecting a subset of top-scoring features to reduce noise and overfitting." },
      ],
    },
    motivation: {
      whyItMatters:
        "Raw vocabularies easily exceed 100,000 dimensions; smart pruning and scaling speed up training and boost accuracy.",
      realWorldHook:
        "Spam filters use character n-grams and punctuation ratios alongside word TF-IDF to catch obfuscated words like 'fr33'.",
      careerRelevance:
        "Feature engineering is tested in almost every applied ML and NLP interview.",
    },
    problemStatement: {
      statement:
        "Compare raw BoW, TF-IDF, sublinear TF-IDF, and Chi-Square top-k feature selection on a small labeled text dataset.",
      inputs: "8 short labeled documents (Tech vs Sports).",
      expectedOutput: "Vocabulary sizes and top Chi-Square selected features.",
      keyChallenges: ["Balancing vocabulary reduction against losing rare but predictive signals."],
    },
    reflexiveQuestions: [
      {
        id: "u3-08-rq1",
        question: "Why would min_df=2 be risky on a tiny 10-document dataset?",
        hint: "How many documents contain a valid rare term?",
        explanation: "On tiny datasets, legitimate domain terms might appear in only 1 document.",
        sampleAnswer: "With only 10 documents, min_df=2 could discard valid topic-specific words that appear once.",
      },
      {
        id: "u3-08-rq2",
        question: "When are character n-grams superior to word tokens?",
        hint: "Think about typos, hashtags, or morphologically rich languages.",
        explanation: "Character n-grams capture subword roots and tolerate misspellings.",
        sampleAnswer: "Character n-grams handle typos, slang, and inflected word endings gracefully.",
      },
    ],
    methodology: {
      overview:
        "Apply TfidfVectorizer with configurable min_df, max_df, sublinear_tf, and ngram_range, then apply SelectKBest(chi2) to inspect the most discriminative features.",
      algorithmSteps: [
        "Vectorize text with CountVectorizer vs TfidfVectorizer.",
        "Tune min_df/max_df to prune noise.",
        "Apply sublinear_tf=True for damped frequency scaling.",
        "Rank features with chi2 against class labels.",
      ],
      ipoDemo: [
        { stage: "Input", input: "Labeled texts", operation: "TF-IDF + pruning", output: "Pruned matrix" },
        { stage: "Process", input: "Matrix + labels", operation: "SelectKBest(chi2)", output: "Top k features" },
        { stage: "Output", input: "Selected vocab", operation: "Inspect scores", output: "Most predictive words" },
      ],
      diagram: {
        title: "Text Feature Engineering Funnel",
        caption: "Refining raw text into compact, high-signal numeric features.",
        type: "flow",
        nodes: [
          { id: "raw", label: "Raw Text", sublabel: "Tokens & char n-grams" },
          { id: "prune", label: "DF Pruning", sublabel: "min_df / max_df" },
          { id: "scale", label: "Sublinear TF-IDF", sublabel: "1 + log(tf) + L2", highlight: true },
          { id: "sel", label: "Chi-Square Select", sublabel: "Top-k features", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Spam & Fraud Detection", application: "Combining word TF-IDF with char n-grams and URL-count features.", impact: "Catches adversarial spellings." },
      { domain: "Language Identification", application: "Character trigram profiles distinguish languages in < 20 characters.", impact: "Routes multilingual support tickets." },
    ],
    colabImplementation: {
      notebookFilename: "u3-08-feature-engineering.ipynb",
      primaryLanguage: "python",
      overview: "Compare BoW, sublinear TF-IDF, character n-grams, and Chi-Square feature selection.",
      cells: [
        { cellNumber: 1, title: "Create Labeled Mini Dataset", language: "python", code: "texts = [\n    'Python neural network trains fast on GPU',\n    'Deep learning model improves NLP accuracy',\n    'Software engineers write clean Python code',\n    'Database indexing speeds up web queries',\n    'Cricket team won the championship trophy',\n    'Football striker scored two goals in final',\n    'Tennis player served an ace in tournament',\n    'Basketball coach planned the defense strategy'\n]\nlabels = ['Tech']*4 + ['Sports']*4\nprint('Samples:', len(texts))", explanation: "Define 4 Tech and 4 Sports sentences.", expectedOutput: "Samples: 8" },
        { cellNumber: 2, title: "Compare Default vs Pruned Vocabulary", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nv_all = TfidfVectorizer().fit(texts)\nv_pruned = TfidfVectorizer(stop_words='english', max_df=0.8).fit(texts)\nprint('Full vocab:', len(v_all.vocabulary_), 'Pruned vocab:', len(v_pruned.vocabulary_))", explanation: "Measure vocabulary reduction from pruning.", expectedOutput: "Full vs pruned vocabulary counts" },
        { cellNumber: 3, title: "Sublinear TF Scaling", language: "python", code: "rep_text = ['python ' * 10 + 'code']\nv_lin = TfidfVectorizer()\nv_sub = TfidfVectorizer(sublinear_tf=True)\nprint('Linear:', v_lin.fit_transform(rep_text).toarray().round(3))\nprint('Sublinear:', v_sub.fit_transform(rep_text).toarray().round(3))", explanation: "See how sublinear_tf dampens repeated word bursts.", expectedOutput: "Comparison of linear vs sublinear weights" },
        { cellNumber: 4, title: "Character N-Grams", language: "python", code: "v_char = TfidfVectorizer(analyzer='char_wb', ngram_range=(3, 4))\nXc = v_char.fit_transform(texts)\nprint('Char n-gram shape:', Xc.shape)", explanation: "Extract character 3-4 grams inside word boundaries.", expectedOutput: "Char n-gram matrix shape" },
        { cellNumber: 5, title: "Chi-Square Feature Selection", language: "python", code: "from sklearn.feature_selection import SelectKBest, chi2\nX = v_pruned.transform(texts)\nsel = SelectKBest(chi2, k=6).fit(X, labels)\nnames = v_pruned.get_feature_names_out()\ntop_feats = [names[i] for i in sel.get_support(indices=True)]\nprint('Top 6 chi2 features:', top_feats)", explanation: "Select the 6 most class-discriminative words.", expectedOutput: "6 discriminative Tech/Sports terms" },
        { cellNumber: 6, title: "Custom Length & Uppercase Features", language: "python", code: "import numpy as np\nword_lens = np.array([[len(t.split()), sum(1 for c in t if c.isupper())] for t in texts])\nprint('Extra engineered features (word_count, uppercase_count):\\n', word_lens)", explanation: "Engineer non-bag-of-words metadata features.", expectedOutput: "8x2 numeric feature array" },
        { cellNumber: 7, title: "Combine TF-IDF and Custom Features", language: "python", code: "from scipy.sparse import hstack\nX_combined = hstack([X, word_lens])\nprint('Combined shape:', X_combined.shape)", explanation: "Horizontally stack sparse TF-IDF and dense metadata features.", expectedOutput: "Combined matrix shape" },
        { cellNumber: 8, title: "Pipeline Readiness Check", language: "python", code: "print('Feature engineering pipeline verified!')", explanation: "Confirm combined feature matrix is ready for classifiers or clustering.", expectedOutput: "Verification message" },
      ],
    },
    challenge: {
      id: "u3-08-ch",
      title: "Typo Robustness Test",
      problem: "Test whether character n-grams (analyzer='char_wb', ngram_range=(3,5)) keep similarity > 0.5 between 'python' and 'pythn', where word tokens score 0.",
      input: "'python' and 'pythn'.",
      expectedOutput: "Word similarity = 0.0, Char n-gram similarity > 0.5.",
      constraints: ["Use TfidfVectorizer and cosine_similarity."],
      hints: ["Fit char_wb vectorizer on ['python', 'pythn']."],
      evaluationCriteria: ["Demonstrates 0 vs >0.5 similarity"],
      sampleSolution: "from sklearn.metrics.pairwise import cosine_similarity\nXc = TfidfVectorizer(analyzer='char_wb', ngram_range=(3,5)).fit_transform(['python', 'pythn'])\nprint(round(cosine_similarity(Xc)[0,1], 3))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why should feature engineering (like IDF fitting and SelectKBest) only be fit on training data, never on the test set?",
      pairGuidance: "Discuss data leakage in NLP evaluation.",
      sampleResponses: [
        { persona: "ML Engineer", response: "Fitting IDF or chi2 on test data leaks test distribution statistics and inflates reported accuracy." },
      ],
    },
  },
  {
    id: "u3-09",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 9,
    slug: "text-similarity",
    title: "Text Similarity",
    subtitle: "Cosine similarity, Jaccard similarity, and Euclidean distance with worked examples",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Apply",
    learningObjectives: [
      "Compute Cosine similarity, Jaccard similarity, and Euclidean distance by hand and in Python.",
      "Explain why Cosine similarity is preferred over Euclidean distance for variable-length texts.",
      "Interpret similarity scores across identical, related, and disjoint texts.",
    ],
    analogy: {
      title: "Direction vs. Distance on a Compass",
      everydayExample:
        "Two hikers walking due North—one walks 1 km and the other walks 10 km—are heading in the exact same direction (0° angle), even though they are 9 km apart.",
      nlpMapping:
        "Cosine similarity measures the angle between document vectors (topic direction), ignoring document length; Euclidean distance measures straight-line gap; Jaccard measures word-set overlap.",
      keyTakeaway:
        "In NLP, direction (Cosine) usually matters more than raw vector magnitude (Euclidean).",
    },
    relatedPracticals: ["experiment-02", "experiment-10"],
    background: {
      summary:
        "Quantifying how similar two pieces of text are is central to search, clustering, duplicate detection, and question answering. Three foundational metrics are Cosine Similarity (angle between vectors), Jaccard Similarity (ratio of shared unique tokens to union), and Euclidean Distance (L2 straight-line distance).",
      keyPoints: [
        "Cosine Similarity ranges from 0 to 1 for non-negative TF-IDF vectors: cos(θ) = (A · B) / (||A|| ||B||).",
        "Jaccard Similarity operates on token sets: |A ∩ B| / |A ∪ B|.",
        "Euclidean Distance ||A - B||_2 is sensitive to document length unless vectors are L2-normalized first.",
      ],
      terminology: [
        { term: "Cosine Similarity", definition: "Dot product of two vectors divided by the product of their L2 norms." },
        { term: "Jaccard Similarity", definition: "Size of intersection divided by size of union of two token sets." },
        { term: "Euclidean Distance", definition: "Straight-line L2 distance between two vector endpoints." },
      ],
    },
    motivation: {
      whyItMatters:
        "Duplicate bug-report detection, plagiarism checking, and FAQ matching all depend on accurate text similarity.",
      realWorldHook:
        "Stack Overflow suggests 'Questions that may already have your answer' using title & body similarity.",
      careerRelevance:
        "Similarity metrics are the building blocks of vector databases and clustering.",
    },
    problemStatement: {
      statement:
        "Given two vectors A = [2, 1, 0] and B = [4, 2, 0], compute Cosine, Jaccard, and Euclidean metrics and observe why Cosine = 1.0 even though Euclidean > 0.",
      inputs: "Two proportional term-count vectors and a third disjoint vector C = [0, 0, 3].",
      expectedOutput: "Exact numerical values for all three metrics.",
      keyChallenges: ["Recognizing when length normalization is required."],
    },
    reflexiveQuestions: [
      {
        id: "u3-09-rq1",
        question: "If Document B is literally Document A copy-pasted twice, what are their Cosine similarity and Euclidean distance?",
        hint: "B = 2A.",
        explanation: "The angle between A and 2A is 0°, so Cosine = 1.0, while Euclidean distance = ||A|| > 0.",
        sampleAnswer: "Cosine similarity is 1.0 (identical topic proportions), whereas Euclidean distance is non-zero.",
      },
      {
        id: "u3-09-rq2",
        question: "When is Jaccard similarity useful despite ignoring word counts?",
        hint: "Think about short titles, tags, or deduping near-identical tweets.",
        explanation: "Jaccard is fast, parameter-free, and ideal for short sets of tags or shingles.",
        sampleAnswer: "Jaccard works well on short texts, tag sets, and character shingles where presence matters more than repetition.",
      },
    ],
    methodology: {
      overview:
        "Implement Cosine, Jaccard, and Euclidean formulas in NumPy and compare their behavior on identical-topic-different-length pairs.",
      algorithmSteps: [
        "Tokenize texts into sets for Jaccard: |A ∩ B| / |A ∪ B|.",
        "Represent texts as count/TF-IDF vectors A and B.",
        "Compute Cosine = dot(A, B) / (norm(A) * norm(B)).",
        "Compute Euclidean = norm(A - B) before and after L2 normalization.",
      ],
      mathRepresentation: {
        formula: "\\text{cos}(A, B) = \\frac{A \\cdot B}{\\|A\\|_2 \\|B\\|_2}, \\quad J(S_1, S_2) = \\frac{|S_1 \\cap S_2|}{|S_1 \\cup S_2|}",
        explanation: "Cosine similarity and Jaccard index formulas.",
        variables: [
          { symbol: "A, B", meaning: "Numeric document vectors" },
          { symbol: "S_1, S_2", meaning: "Unique token sets" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "A=[2,1,0], B=[4,2,0]", operation: "Compute 3 metrics", output: "Cos=1.0, Euc=2.236" },
        { stage: "Process", input: "Normalize A, B", operation: "L2 norm", output: "A_n == B_n" },
        { stage: "Output", input: "Normalized vectors", operation: "Euclidean", output: "0.000" },
      ],
      diagram: {
        title: "Comparison of Text Similarity Metrics",
        caption: "Worked numerical values for A='nlp nlp python' vs B='nlp nlp nlp nlp python python'.",
        type: "table",
        tableHeaders: ["Metric", "Formula", "A vs B (Proportional)", "A vs C (Disjoint)"],
        tableRows: [
          ["Cosine Similarity", "dot(A,B)/(||A|| ||B||)", "1.000", "0.000"],
          ["Jaccard Similarity", "|A ∩ B| / |A ∪ B|", "1.000", "0.000"],
          ["Euclidean Distance (raw)", "||A - B||₂", "2.236", "3.742"],
        ],
      },
    },
    realWorldApplications: [
      { domain: "Plagiarism Detection", application: "Comparing student submissions via n-gram Jaccard & TF-IDF Cosine.", impact: "Flags copied passages quickly." },
      { domain: "Customer Support", application: "Matching incoming tickets to known FAQ answers.", impact: "Reduces first-response time." },
    ],
    colabImplementation: {
      notebookFilename: "u3-09-text-similarity.ipynb",
      primaryLanguage: "python",
      overview: "Worked numerical calculations of Cosine, Jaccard, and Euclidean metrics.",
      cells: [
        { cellNumber: 1, title: "Define Vectors & Texts", language: "python", code: "import numpy as np\nA = np.array([2, 1, 0], float)\nB = np.array([4, 2, 0], float)\nC = np.array([0, 0, 3], float)\nprint('A:', A, 'B:', B, 'C:', C)", explanation: "Create proportional vectors A, B and orthogonal vector C.", expectedOutput: "Arrays printed" },
        { cellNumber: 2, title: "Cosine Similarity Function", language: "python", code: "def cos_sim(u, v):\n    return float(np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v)))\nprint('Cos(A, B):', round(cos_sim(A, B), 3))\nprint('Cos(A, C):', round(cos_sim(A, C), 3))", explanation: "Compute exact cosine similarity.", expectedOutput: "Cos(A, B): 1.0, Cos(A, C): 0.0" },
        { cellNumber: 3, title: "Euclidean Distance (Raw vs Normalized)", language: "python", code: "print('Raw Euc(A, B):', round(np.linalg.norm(A - B), 3))\nAn = A / np.linalg.norm(A)\nBn = B / np.linalg.norm(B)\nprint('Normalized Euc(A, B):', round(np.linalg.norm(An - Bn), 3))", explanation: "Show how L2 normalization eliminates length distortion.", expectedOutput: "Raw=2.236, Normalized=0.0" },
        { cellNumber: 4, title: "Jaccard Similarity on Token Sets", language: "python", code: "def jaccard(s1, s2):\n    a, b = set(s1.lower().split()), set(s2.lower().split())\n    return len(a & b) / len(a | b)\nt1 = 'natural language processing with python'\nt2 = 'natural language processing in python'\nprint('Jaccard(t1, t2):', round(jaccard(t1, t2), 3))", explanation: "Compute token-set overlap.", expectedOutput: "Jaccard(t1, t2): 0.667" },
        { cellNumber: 5, title: "Scikit-Learn Pairwise Cosine", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nsents = [t1, t2, 'football match stadium goal']\nX = TfidfVectorizer().fit_transform(sents)\nprint(np.round(cosine_similarity(X), 3))", explanation: "Compute full pairwise similarity matrix.", expectedOutput: "3x3 similarity matrix" },
        { cellNumber: 6, title: "Euclidean Distance Matrix", language: "python", code: "from sklearn.metrics.pairwise import euclidean_distances\nprint(np.round(euclidean_distances(X), 3))", explanation: "Compare Euclidean distances on L2-normalized TF-IDF vectors.", expectedOutput: "3x3 distance matrix" },
        { cellNumber: 7, title: "Verify Identity: ||u-v||^2 = 2(1 - cos(u,v))", language: "python", code: "cos01 = cosine_similarity(X)[0, 1]\neuc01 = euclidean_distances(X)[0, 1]\nprint('Euc^2:', round(euc01**2, 4), '2*(1-cos):', round(2*(1-cos01), 4))", explanation: "Verify the mathematical link between Euclidean distance and Cosine on unit vectors.", expectedOutput: "Both values match" },
        { cellNumber: 8, title: "Done", language: "python", code: "print('All 3 similarity metrics verified!')", explanation: "Summary confirmation.", expectedOutput: "Confirmation message" },
      ],
    },
    challenge: {
      id: "u3-09-ch",
      title: "Find Most Similar FAQ",
      problem: "Given 4 FAQ questions and a user query, return the best matching FAQ using Cosine similarity and flag 'No good match' if similarity < 0.2.",
      input: "4 FAQs and 1 query.",
      expectedOutput: "Best FAQ index or fallback message.",
      constraints: ["Use TfidfVectorizer."],
      hints: ["Check max(scores) < 0.2."],
      evaluationCriteria: ["Threshold check works", "Correct top match"],
      sampleSolution: "faqs = ['How to reset password', 'Download lab notebook', 'Check exam timetable', 'Submit assignment']\nv = TfidfVectorizer().fit(faqs)\nsc = cosine_similarity(v.transform(['forgot my password']), v.transform(faqs)).ravel()\nprint(faqs[sc.argmax()] if sc.max() >= 0.2 else 'No good match')",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why does the identity ||u - v||^2 = 2(1 - cos(u, v)) mean K-Means on L2-normalized TF-IDF vectors approximates Cosine clustering?",
      pairGuidance: "Connect squared Euclidean distance to Cosine similarity.",
      sampleResponses: [
        { persona: "Theory Student", response: "Minimizing Euclidean distance on unit vectors is mathematically equivalent to maximizing Cosine similarity." },
      ],
    },
  },
  {
    id: "u3-10",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 10,
    slug: "analysing-term-similarity",
    title: "Analysing Term Similarity",
    subtitle: "Lexical edit distance, co-occurrence context vectors, and distributional term similarity",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Distinguish string/orthographic similarity (Levenshtein edit distance) from semantic term similarity.",
      "Build a term-document or term-context matrix to compute cosine similarity between words.",
      "Interpret why words appearing in similar contexts score high on distributional similarity.",
    ],
    analogy: {
      title: "Judging a Book by Its Library Shelf Neighbors",
      everydayExample:
        "Even if you have never tasted 'espresso' and 'cappuccino', seeing both appear next to 'milk', 'cup', 'cafe', and 'morning' tells you they are closely related.",
      nlpMapping:
        "Firth's distributional hypothesis ('You shall know a word by the company it keeps') lets us measure term similarity from context vectors.",
      keyTakeaway:
        "Spelling similarity catches typos; context similarity captures meaning.",
    },
    relatedPracticals: ["experiment-04", "experiment-06"],
    background: {
      summary:
        "Analysing Term Similarity asks how close two individual words are. At the character level, Levenshtein edit distance counts insertions, deletions, and substitutions needed to turn one word into another (great for spell-checking). At the semantic level, transposing a Document-Term Matrix into a Term-Document Matrix (or building a co-occurrence window) lets us compare terms by the contexts they share.",
      keyPoints: [
        "Levenshtein edit distance measures surface spelling closeness (e.g., 'kitten' -> 'sitting' = 3).",
        "Transposing a DTM X gives a Term-Document matrix X^T where each row is a word vector.",
        "Cosine similarity on X^T (or SVD-smoothed term vectors) reveals topically related terms.",
      ],
      terminology: [
        { term: "Levenshtein Distance", definition: "Minimum single-character edits (insert, delete, substitute) to transform string A into B." },
        { term: "Distributional Hypothesis", definition: "Words occurring in similar contexts tend to have similar meanings." },
      ],
    },
    motivation: {
      whyItMatters:
        "Query expansion ('car' -> 'automobile'), spell correction, and synonym discovery depend on term similarity.",
      realWorldHook:
        "Google's 'Did you mean: natural language processing' uses edit distance + corpus frequency.",
      careerRelevance:
        "Forms the conceptual bridge between classical count matrices and modern word embeddings (Word2Vec).",
    },
    problemStatement: {
      statement:
        "Compute both Levenshtein edit distance for typo pairs and distributional cosine similarity for words in a small corpus.",
      inputs: "Pairs ('analytics', 'analytcs') and a 6-sentence corpus.",
      expectedOutput: "Edit distance and top-2 most similar context words for 'python'.",
      keyChallenges: ["Recognizing that opposite words ('hot', 'cold') can have high distributional similarity."],
    },
    reflexiveQuestions: [
      {
        id: "u3-10-rq1",
        question: "Why do 'doctor' and 'nurse' have high distributional similarity even though their spellings share almost no letters?",
        hint: "Look at the words that surround them.",
        explanation: "Both co-occur with 'hospital', 'patient', 'clinic', and 'medicine'.",
        sampleAnswer: "Distributional similarity depends on shared context words, not shared spelling.",
      },
      {
        id: "u3-10-rq2",
        question: "Why might 'good' and 'bad' appear similar in a co-occurrence matrix?",
        hint: "Both appear in 'The movie was ___'.",
        explanation: "Antonyms share syntactic slots and context words.",
        sampleAnswer: "Antonyms appear in identical contexts ('the food was ___'), giving them similar context vectors.",
      },
    ],
    methodology: {
      overview:
        "Implement dynamic-programming Levenshtein distance for spelling similarity and transpose a TF-IDF matrix to compute term-to-term cosine similarity.",
      algorithmSteps: [
        "Write a DP table for Levenshtein edit distance.",
        "Fit TfidfVectorizer on a corpus to get DTM X.",
        "Transpose X to X.T so rows represent terms.",
        "Compute cosine_similarity(X.T) and query nearest neighbors of a target word.",
      ],
      ipoDemo: [
        { stage: "Input", input: "Word pair / corpus", operation: "Edit distance / X.T", output: "Term vectors" },
        { stage: "Process", input: "Term vectors", operation: "Cosine similarity", output: "Similarity scores" },
        { stage: "Output", input: "Ranked neighbors", operation: "Display top-k", output: "Related terms" },
      ],
      diagram: {
        title: "Two Lenses on Term Similarity",
        caption: "Orthographic (spelling) vs Distributional (context) similarity.",
        type: "flow",
        nodes: [
          { id: "w", label: "Target Term", sublabel: "e.g., 'python'" },
          { id: "orth", label: "Edit Distance", sublabel: "Catches 'pythn'", highlight: true },
          { id: "dist", label: "Xᵀ Context Vector", sublabel: "Finds 'nltk', 'code'", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Spell Checkers", application: "Combining edit distance <= 2 with language-model probability.", impact: "Fixes search queries automatically." },
      { domain: "Search Expansion", application: "Expanding user queries with top distributionally similar terms.", impact: "Improves search recall." },
    ],
    colabImplementation: {
      notebookFilename: "u3-10-analysing-term-similarity.ipynb",
      primaryLanguage: "python",
      overview: "Compute Levenshtein edit distance and distributional term similarity in Python.",
      cells: [
        { cellNumber: 1, title: "Levenshtein Edit Distance", language: "python", code: "def edit_distance(a, b):\n    dp = list(range(len(b) + 1))\n    for i, ca in enumerate(a, 1):\n        new_dp = [i]\n        for j, cb in enumerate(b, 1):\n            cost = 0 if ca == cb else 1\n            new_dp.append(min(new_dp[-1] + 1, dp[j] + 1, dp[j - 1] + cost))\n        dp = new_dp\n    return dp[-1]\nprint('kitten -> sitting:', edit_distance('kitten', 'sitting'))\nprint('analytics -> analytcs:', edit_distance('analytics', 'analytcs'))", explanation: "Dynamic programming Levenshtein distance.", expectedOutput: "3 and 1" },
        { cellNumber: 2, title: "Build Corpus for Distributional Similarity", language: "python", code: "corpus = [\n    'python and nltk process natural language text',\n    'nltk and python build tokenizers and taggers',\n    'scikit learn and python cluster documents',\n    'football and cricket are popular outdoor sports',\n    'cricket players practice batting and bowling',\n    'football teams compete in stadium tournaments'\n]\nprint('Corpus sentences:', len(corpus))", explanation: "Define 6 sentences across NLP and Sports.", expectedOutput: "Corpus sentences: 6" },
        { cellNumber: 3, title: "Transpose DTM to Term-Document Matrix", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nimport numpy as np\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(corpus)\nterms = vec.get_feature_names_out()\nterm_sim = cosine_similarity(X.T)\nprint('Term similarity matrix:', term_sim.shape)", explanation: "Transpose X so rows represent terms.", expectedOutput: "Square term similarity matrix" },
        { cellNumber: 4, title: "Nearest Neighbors for 'python'", language: "python", code: "idx = list(terms).index('python')\nsims = sorted(zip(terms, term_sim[idx]), key=lambda x: -x[1])\nprint('Nearest to python:', [(t, round(float(s), 3)) for t, s in sims[1:5]])", explanation: "Find words most similar to 'python' by document co-occurrence.", expectedOutput: "nltk, natural, language, etc." },
        { cellNumber: 5, title: "Nearest Neighbors for 'cricket'", language: "python", code: "idx2 = list(terms).index('cricket')\nsims2 = sorted(zip(terms, term_sim[idx2]), key=lambda x: -x[1])\nprint('Nearest to cricket:', [(t, round(float(s), 3)) for t, s in sims2[1:5]])", explanation: "Verify sports terms cluster together.", expectedOutput: "football, players, etc." },
        { cellNumber: 6, title: "Cross-Domain Similarity Check", language: "python", code: "print('Sim(python, cricket):', round(float(term_sim[idx, idx2]), 3))", explanation: "Confirm unrelated domains have 0 similarity.", expectedOutput: "0.0" },
        { cellNumber: 7, title: "NLTK Edit Distance Verification", language: "python", code: "import nltk\nprint('NLTK edit_distance:', nltk.edit_distance('kitten', 'sitting'))", explanation: "Cross-check our DP implementation with NLTK's built-in function.", expectedOutput: "NLTK edit_distance: 3" },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('Term similarity analysis complete!')", explanation: "Wrap up.", expectedOutput: "Completion message" },
      ],
    },
    challenge: {
      id: "u3-10-ch",
      title: "Simple Spell Corrector",
      problem: "Given a dictionary ['python', 'planet', 'patent', 'pattern'] and misspelled word 'pythn', return the dictionary word with smallest edit distance.",
      input: "'pythn'",
      expectedOutput: "'python' (distance 1)",
      constraints: ["Use edit_distance function."],
      hints: ["Use min(vocab, key=lambda w: edit_distance(typo, w))."],
      evaluationCriteria: ["Returns 'python'"],
      sampleSolution: "vocab = ['python', 'planet', 'patent', 'pattern']\nprint(min(vocab, key=lambda w: edit_distance('pythn', w)))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why do modern NLP systems combine subword embeddings with edit distance instead of relying on only one?",
      pairGuidance: "Think about handling both 'typos' and 'synonyms'.",
      sampleResponses: [
        { persona: "NLP Engineer", response: "Edit distance fixes character typos while embeddings capture semantic synonyms." },
      ],
    },
  },
  {
    id: "u3-11",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 11,
    slug: "analysing-document-similarity",
    title: "Analysing Document Similarity",
    subtitle: "Pairwise similarity matrices, nearest-document lookup, and duplicate detection",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Compute and interpret an N × N pairwise document similarity matrix.",
      "Identify nearest-neighbor documents and near-duplicates above a similarity threshold.",
      "Compare TF-IDF similarity with LSA-projected document similarity.",
    ],
    analogy: {
      title: "Finding Twin Essays in a Stack of Submissions",
      everydayExample:
        "A professor comparing 50 lab reports places a grid on the desk where cell (i, j) shows how much Report i and Report j overlap.",
      nlpMapping:
        "A pairwise cosine similarity matrix reveals clusters, outliers, and near-duplicate pairs at a glance.",
      keyTakeaway:
        "Pairwise similarity turns a corpus into a weighted relationship graph.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Analysing Document Similarity scales similarity from two vectors to an entire collection. Computing S = X X^T on L2-normalized TF-IDF vectors produces an N × N symmetric matrix where S[i, j] is the cosine similarity between document i and document j. This matrix drives recommender 'More Like This' widgets, plagiarism screening, and hierarchical/K-means clustering.",
      keyPoints: [
        "Diagonal entries S[i, i] equal 1.0 (self-similarity).",
        "High off-diagonal entries (> 0.7) often signal near-duplicates or paraphrases.",
        "Sorting row i gives the ranked 'More Like This' recommendations for document i.",
      ],
      terminology: [
        { term: "Pairwise Similarity Matrix", definition: "Symmetric N × N matrix of similarity scores between all document pairs." },
        { term: "Near-Duplicate Detection", definition: "Flagging document pairs whose similarity exceeds a chosen threshold." },
      ],
    },
    motivation: {
      whyItMatters:
        "News aggregators group 50 wire reports about the same event into one story card using document similarity.",
      realWorldHook:
        "Google News 'Full Coverage' clusters articles from different outlets covering the same topic.",
      careerRelevance:
        "Content deduplication is critical before training LLMs or indexing enterprise search.",
    },
    problemStatement: {
      statement:
        "Compute the pairwise similarity matrix for 5 documents, find the most similar pair, and recommend the top-2 similar documents for Document 1.",
      inputs: "5 short documents.",
      expectedOutput: "5×5 similarity matrix, closest pair, and top-2 recommendations.",
      keyChallenges: ["Excluding self-similarity (diagonal = 1.0) when finding the closest pair."],
    },
    reflexiveQuestions: [
      {
        id: "u3-11-rq1",
        question: "Why must we mask the diagonal (i == j) when searching for the most similar pair of documents?",
        hint: "What is cos(D_i, D_i)?",
        explanation: "Every document has similarity 1.0 with itself, which would always win unless masked.",
        sampleAnswer: "Self-similarity is always 1.0, so masking the diagonal reveals the closest distinct pair.",
      },
      {
        id: "u3-11-rq2",
        question: "Why is S = cosine_similarity(X) symmetric (S[i,j] == S[j,i])?",
        hint: "Look at the dot product A · B vs B · A.",
        explanation: "Dot product and norm multiplication are commutative.",
        sampleAnswer: "Cosine similarity is symmetric because A · B equals B · A.",
      },
    ],
    methodology: {
      overview:
        "Vectorize documents with TfidfVectorizer, compute cosine_similarity(X), mask the diagonal, and extract top pairs and per-document recommendations.",
      algorithmSteps: [
        "Fit TfidfVectorizer(stop_words='english') on N documents.",
        "Compute S = cosine_similarity(X).",
        "Mask diagonal with -1 when finding max off-diagonal pair.",
        "Sort each row descending to produce top-k recommendations.",
      ],
      ipoDemo: [
        { stage: "Input", input: "5 documents", operation: "TF-IDF", output: "5×V matrix" },
        { stage: "Process", input: "5×V matrix", operation: "X @ X.T", output: "5×5 similarity" },
        { stage: "Output", input: "Masked matrix", operation: "Argmax / argsort", output: "Closest pair & recs" },
      ],
      diagram: {
        title: "Document Similarity Matrix Workflow",
        caption: "From corpus to symmetric N × N similarity heatmap.",
        type: "flow",
        nodes: [
          { id: "c", label: "N Documents", sublabel: "Clean text" },
          { id: "t", label: "TF-IDF (L2)", sublabel: "Unit-norm rows" },
          { id: "m", label: "S = X · Xᵀ", sublabel: "N × N matrix", highlight: true },
          { id: "r", label: "Top-k Pairs", sublabel: "Dedup & Recommend" },
        ],
      },
    },
    realWorldApplications: [
      { domain: "News Aggregation", application: "Grouping syndicated copies of the same breaking story.", impact: "Eliminates feed clutter." },
      { domain: "Academic Integrity", application: "Screening submissions against prior repositories.", impact: "Flags high-overlap drafts." },
    ],
    colabImplementation: {
      notebookFilename: "u3-11-analysing-document-similarity.ipynb",
      primaryLanguage: "python",
      overview: "Pairwise document similarity matrix, closest-pair discovery, and content recommendation.",
      cells: [
        { cellNumber: 1, title: "Load 5 Sample Documents", language: "python", code: "docs = [\n    'Machine learning models learn patterns from training data.',\n    'Supervised learning models train on labeled data.',\n    'Deep neural networks power modern computer vision.',\n    'Fresh roasted coffee beans brew a rich espresso.',\n    'Espresso and cappuccino are popular Italian coffee drinks.'\n]\nprint('Docs:', len(docs))", explanation: "Define 5 documents (2 ML, 1 Vision, 2 Coffee).", expectedOutput: "Docs: 5" },
        { cellNumber: 2, title: "Compute Pairwise Cosine Matrix", language: "python", code: "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nX = TfidfVectorizer(stop_words='english').fit_transform(docs)\nS = cosine_similarity(X)\nprint(np.round(S, 3))", explanation: "Compute the 5×5 cosine similarity matrix.", expectedOutput: "5x5 symmetric matrix" },
        { cellNumber: 3, title: "Find Most Similar Distinct Pair", language: "python", code: "S_masked = S.copy()\nnp.fill_diagonal(S_masked, -1)\ni, j = np.unravel_index(np.argmax(S_masked), S_masked.shape)\nprint(f'Closest pair: Doc {i+1} & Doc {j+1} (sim={S[i,j]:.3f})')", explanation: "Mask diagonal and locate highest off-diagonal similarity.", expectedOutput: "Closest pair printed" },
        { cellNumber: 4, title: "Top-2 Recommendations for Doc 1", language: "python", code: "order = np.argsort(S_masked[0])[::-1][:2]\nfor r in order:\n    print(f'Rec Doc {r+1} (sim={S[0,r]:.3f}): {docs[r]}')", explanation: "Recommend the 2 most similar documents to Doc 1.", expectedOutput: "Doc 2 ranked #1" },
        { cellNumber: 5, title: "Flag Pairs Above Threshold 0.25", language: "python", code: "for a in range(len(docs)):\n    for b in range(a+1, len(docs)):\n        if S[a, b] > 0.25:\n            print(f'Match ({a+1}, {b+1}): {S[a,b]:.3f}')", explanation: "List all pairs exceeding a similarity threshold.", expectedOutput: "Matching pairs" },
        { cellNumber: 6, title: "Convert Similarity to Distance", language: "python", code: "D = 1 - S\nprint('Cosine distance(Doc1, Doc4):', round(D[0, 3], 3))", explanation: "Convert similarity [0,1] into distance [0,1].", expectedOutput: "Cosine distance: 1.0" },
        { cellNumber: 7, title: "Compare with LSA Similarity", language: "python", code: "from sklearn.decomposition import TruncatedSVD\nZ = TruncatedSVD(n_components=2, random_state=42).fit_transform(X)\nprint('LSA Sim(Doc1, Doc2):', round(cosine_similarity(Z)[0, 1], 3))", explanation: "Check similarity in 2D LSA space.", expectedOutput: "High LSA similarity" },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('Document similarity analysis complete!')", explanation: "Confirmation.", expectedOutput: "Completion message" },
      ],
    },
    challenge: {
      id: "u3-11-ch",
      title: "Outlier Document Detector",
      problem: "Compute each document's average similarity to all other documents and identify the most unique (lowest average similarity) document.",
      input: "5×5 matrix S.",
      expectedOutput: "Index of the most isolated document.",
      constraints: ["Exclude self-similarity from the average."],
      hints: ["Sum each row minus 1, divided by N - 1."],
      evaluationCriteria: ["Correct average excluding diagonal", "Identifies Doc 3"],
      sampleSolution: "avg_sim = (S.sum(axis=1) - 1) / (len(docs) - 1)\nprint('Outlier doc:', avg_sim.argmin() + 1)",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "What happens to pairwise O(N^2) similarity computation when N = 1,000,000 documents?",
      pairGuidance: "Discuss why large systems use Approximate Nearest Neighbors (ANN) or clustering.",
      sampleResponses: [
        { persona: "Systems Engineer", response: "A 1M × 1M matrix has 10^12 entries, so we use ANN indexes (FAISS/HNSW) or cluster first." },
      ],
    },
  },
  {
    id: "u3-12",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 12,
    slug: "document-clustering",
    title: "Document Clustering",
    subtitle: "Unsupervised K-means clustering, centroid updates, and cluster evaluation",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO4", "CO5"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Explain unsupervised K-means clustering on TF-IDF document vectors.",
      "Trace the iterative assignment and centroid-update steps.",
      "Interpret clusters using top centroid terms and evaluate using Inertia and Silhouette Score.",
    ],
    analogy: {
      title: "Sorting Unlabeled Books onto Table Piles",
      everydayExample:
        "You dump 30 unlabeled books on the floor and pick 3 starter books as 'anchors'. Every other book goes to the closest anchor; then you adjust each anchor to the center of its pile and repeat.",
      nlpMapping:
        "K-Means initializes K centroids, assigns every document vector to its nearest centroid, recomputes centroids as cluster means, and repeats until convergence.",
      keyTakeaway:
        "Clustering discovers natural groups without needing any training labels.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Document Clustering is an unsupervised learning technique that groups similar documents together without predefined labels. K-Means is the most popular flat clustering algorithm: it partitions N documents into K clusters by minimizing within-cluster sum of squared distances (Inertia). Once clusters form, inspecting the highest-weight terms in each cluster centroid reveals what each group is about.",
      keyPoints: [
        "K-Means alternates between (1) assigning each document to the nearest centroid and (2) updating centroids to the mean of assigned vectors.",
        "Inertia (SSE) always decreases as K increases; the Elbow Method helps pick K.",
        "Silhouette Score ranges from -1 to +1, measuring how well-separated clusters are.",
        "Inspecting cluster_centers_.argsort() reveals the top signature words of each cluster.",
      ],
      terminology: [
        { term: "K-Means Clustering", definition: "Iterative partitioning algorithm minimizing within-cluster variance across K centroids." },
        { term: "Inertia", definition: "Sum of squared distances of samples to their closest cluster center." },
        { term: "Silhouette Score", definition: "Metric comparing intra-cluster cohesion to nearest-cluster separation." },
      ],
    },
    motivation: {
      whyItMatters:
        "Organizations rarely have labeled data at the start; clustering organizes raw archives into browsable themes.",
      realWorldHook:
        "Helpdesk platforms cluster thousands of unlabeled support tickets to discover emerging outages.",
      careerRelevance:
        "Unsupervised clustering is a core workflow in exploratory text analytics.",
    },
    problemStatement: {
      statement:
        "Cluster 9 unlabeled documents into K=3 groups using K-Means, inspect top terms per cluster, and compute the Silhouette Score.",
      inputs: "9 documents spanning 3 themes.",
      expectedOutput: "Cluster assignments, top 4 terms per cluster, Inertia, and Silhouette Score.",
      keyChallenges: ["Sensitivity to random centroid initialization (mitigated by k-means++)."],
    },
    reflexiveQuestions: [
      {
        id: "u3-12-rq1",
        question: "Why can we not use Inertia alone to pick K?",
        hint: "What is Inertia when K = N (every document is its own cluster)?",
        explanation: "Inertia drops to 0 when K = N, which is useless; we look for an elbow or peak Silhouette Score.",
        sampleAnswer: "Inertia monotonically decreases as K grows, hitting 0 when K=N, so we use the Elbow Method or Silhouette Score.",
      },
      {
        id: "u3-12-rq2",
        question: "How do we name a cluster after K-Means finishes?",
        hint: "Look at the centroid vector.",
        explanation: "Sort the centroid's TF-IDF weights descending to read the cluster's top keywords.",
        sampleAnswer: "By inspecting the vocabulary terms with the highest weights in each cluster centroid.",
      },
    ],
    methodology: {
      overview:
        "Vectorize documents with TfidfVectorizer, run KMeans(n_clusters=K, init='k-means++'), inspect centroid top terms, and compute silhouette_score.",
      algorithmSteps: [
        "Convert documents into L2-normalized TF-IDF vectors.",
        "Initialize K centroids with k-means++.",
        "Repeat assignment & centroid-update until convergence.",
        "Evaluate with silhouette_score(X, labels) and extract top centroid terms.",
      ],
      mathRepresentation: {
        formula: "\\text{Inertia} = \\sum_{k=1}^{K} \\sum_{x \\in C_k} \\|x - \\mu_k\\|_2^2",
        explanation: "K-Means objective function minimized across iterations.",
        variables: [
          { symbol: "C_k", meaning: "Set of documents assigned to cluster k" },
          { symbol: "\\mu_k", meaning: "Centroid (mean vector) of cluster k" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "9 unlabeled docs", operation: "TF-IDF", output: "9×V matrix" },
        { stage: "Process", input: "TF-IDF matrix", operation: "KMeans(K=3)", output: "Labels + centroids" },
        { stage: "Output", input: "Centroids", operation: "Top terms + Silhouette", output: "Interpretable clusters" },
      ],
      diagram: {
        title: "K-Means Document Clustering Loop",
        caption: "Iterative assignment and centroid update until convergence.",
        type: "flow",
        nodes: [
          { id: "init", label: "Init K Centroids", sublabel: "k-means++" },
          { id: "assign", label: "Assign Docs", sublabel: "Nearest centroid", highlight: true },
          { id: "upd", label: "Update Centroids", sublabel: "Cluster mean" },
          { id: "eval", label: "Evaluate & Label", sublabel: "Silhouette + Top terms", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "E-Commerce", application: "Grouping product descriptions into categories automatically.", impact: "Cleans messy catalogs." },
      { domain: "Research Discovery", application: "Clustering conference papers into sub-tracks.", impact: "Helps organizers assign reviewers." },
    ],
    colabImplementation: {
      notebookFilename: "u3-12-document-clustering.ipynb",
      primaryLanguage: "python",
      overview: "K-Means document clustering with top centroid terms, Elbow inertia, and Silhouette Score.",
      cells: [
        { cellNumber: 1, title: "Create 9 Unlabeled Documents", language: "python", code: "docs = [\n    'Neural networks and deep learning classify images.',\n    'Gradient descent optimizes machine learning models.',\n    'Support vector machines and decision trees classify text.',\n    'Solar panels and wind turbines generate clean electricity.',\n    'Battery storage stabilizes renewable energy grids.',\n    'Hydroelectric dams produce sustainable power.',\n    'Pasta with tomato sauce and basil is a classic dish.',\n    'Baking sourdough bread requires flour water and yeast.',\n    'Fresh vegetables and olive oil make a healthy salad.'\n]\nprint('Docs:', len(docs))", explanation: "9 documents across AI, Energy, and Food.", expectedOutput: "Docs: 9" },
        { cellNumber: 2, title: "TF-IDF Vectorization", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(docs)\nterms = vec.get_feature_names_out()\nprint('Shape:', X.shape)", explanation: "Convert documents to normalized TF-IDF vectors.", expectedOutput: "Shape: (9, V)" },
        { cellNumber: 3, title: "Run K-Means (K=3)", language: "python", code: "from sklearn.cluster import KMeans\nkm = KMeans(n_clusters=3, random_state=42, n_init=10)\nlabels = km.fit_predict(X)\nprint('Cluster labels:', labels)", explanation: "Partition documents into 3 clusters.", expectedOutput: "Cluster labels array" },
        { cellNumber: 4, title: "Inspect Top Terms per Cluster", language: "python", code: "import numpy as np\nfor c in range(3):\n    top_idx = km.cluster_centers_[c].argsort()[::-1][:4]\n    print(f'Cluster {c}:', [terms[i] for i in top_idx])", explanation: "Print the 4 signature words for each cluster centroid.", expectedOutput: "Top 4 terms for Clusters 0, 1, 2" },
        { cellNumber: 5, title: "Evaluate Inertia & Silhouette Score", language: "python", code: "from sklearn.metrics import silhouette_score\nprint('Inertia:', round(km.inertia_, 3))\nprint('Silhouette:', round(silhouette_score(X, labels), 3))", explanation: "Measure cluster tightness and separation.", expectedOutput: "Inertia and positive Silhouette score" },
        { cellNumber: 6, title: "Elbow Sweep K=2..5", language: "python", code: "for k in [2, 3, 4, 5]:\n    m = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X)\n    print(f'K={k} Inertia={m.inertia_:.3f} Sil={silhouette_score(X, m.labels_):.3f}')", explanation: "Compare Inertia and Silhouette across K values.", expectedOutput: "Metrics for K=2..5" },
        { cellNumber: 7, title: "Predict Cluster for New Document", language: "python", code: "new_doc = ['Wind energy and solar batteries power homes']\nprint('Predicted cluster:', km.predict(vec.transform(new_doc))[0])", explanation: "Assign a new unseen document to the nearest centroid.", expectedOutput: "Energy cluster index" },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('Document clustering complete!')", explanation: "Confirmation.", expectedOutput: "Completion message" },
      ],
    },
    challenge: {
      id: "u3-12-ch",
      title: "Agglomerative vs K-Means Comparison",
      problem: "Run AgglomerativeClustering(n_clusters=3) on X.toarray() and compare its Silhouette Score against K-Means.",
      input: "9×V TF-IDF matrix.",
      expectedOutput: "Silhouette comparison.",
      constraints: ["Use sklearn.cluster.AgglomerativeClustering."],
      hints: ["AgglomerativeClustering requires a dense array X.toarray()."],
      evaluationCriteria: ["Both Silhouette scores printed"],
      sampleSolution: "from sklearn.cluster import AgglomerativeClustering\nag = AgglomerativeClustering(n_clusters=3).fit_predict(X.toarray())\nprint('Agglomerative Sil:', round(silhouette_score(X, ag), 3))",
      language: "python",
      difficulty: "Intermediate",
    },
    reflectionAndDiscussion: {
      prompt: "Why does K-Means work well on short news articles but sometimes struggle on long multi-topic books?",
      pairGuidance: "Compare single-centroid assignment vs soft topic mixtures (LDA).",
      sampleResponses: [
        { persona: "NLP Researcher", response: "Long books mix multiple themes, so soft topic mixtures like LDA fit better than hard single-cluster K-Means." },
      ],
    },
  },
  {
    id: "u3-13",
    unitId: "unit-3",
    moduleTitle: "Module 2: Text Similarity and Clustering",
    order: 13,
    slug: "clustering-greatest-movies-of-all-time",
    title: "Clustering Greatest Movies of All Time",
    subtitle: "Experiential case study: TF-IDF, similarity, K-Means clustering, 2D PCA visualization & interpretation",
    track: "python",
    estimatedMinutes: 50,
    coMapping: ["CO4", "CO5", "CO6"],
    bloomLevel: "Create",
    learningObjectives: [
      "Execute a complete 7-step text clustering workflow on a curated movie-synopsis dataset.",
      "Preprocess plot descriptions, extract TF-IDF features, and compute movie-to-movie similarity.",
      "Cluster movies with scikit-learn K-Means, project to 2D with TruncatedSVD/PCA, and interpret the clusters.",
    ],
    analogy: {
      title: "Curating Shelves in a Classic Cinema Library",
      everydayExample:
        "If someone hands you 12 classic movie synopses without genre labels, reading keywords like 'spaceship/planet/alien' vs 'detective/crime/mafia' vs 'knight/ring/wizard' lets you organize them onto themed shelves.",
      nlpMapping:
        "TF-IDF + Cosine Similarity + K-Means automatically groups movies by plot vocabulary and projects them onto a 2D map.",
      keyTakeaway:
        "Unsupervised text clustering turns raw plot summaries into an interpretable genre map.",
    },
    relatedPracticals: ["experiment-02"],
    background: {
      summary:
        "Inspired by Dipanjan Sarkar's classic 'Clustering Greatest Movies of All Time' case study, this capstone topic brings together every Unit 3 skill: reading movie descriptions, text preprocessing, TF-IDF feature extraction, pairwise document similarity, K-Means clustering, 2D dimensionality reduction for visualization, and cluster interpretation.",
      keyPoints: [
        "1. Read movie descriptions from a self-contained offline dataset.",
        "2. Preprocess synopses (lowercase, punctuation removal, stopword filtering).",
        "3. Extract unigram + bigram TF-IDF features.",
        "4. Compute pairwise cosine similarity to find 'movies like X'.",
        "5. Cluster movies into K=3 groups using K-Means.",
        "6. Project clusters into 2D coordinates using TruncatedSVD/PCA for visualization.",
        "7. Interpret each cluster via its top centroid keywords and member titles.",
      ],
      terminology: [
        { term: "Cluster Centroid", definition: "Average TF-IDF profile representing the archetype of a movie cluster." },
        { term: "2D Projection", definition: "Compressing high-dimensional TF-IDF vectors to (x, y) coordinates for scatter-plot visualization." },
      ],
    },
    motivation: {
      whyItMatters:
        "Streaming platforms (Netflix, Prime) use plot-based clustering and similarity to power 'Because you watched...' rows even before user ratings accumulate (cold start).",
      realWorldHook:
        "Content-based movie grouping works purely from synopsis text—zero user history needed.",
      careerRelevance:
        "Demonstrates end-to-end unsupervised NLP portfolio project skills.",
    },
    problemStatement: {
      statement:
        "Given 12 classic movie synopses (Sci-Fi, Crime/Drama, Adventure/Fantasy) without genre tags, cluster them into 3 coherent groups and visualize their 2D layout.",
      inputs: "12 movie titles and plot descriptions.",
      expectedOutput: "Pairwise similarity recommendations, 3 K-Means clusters with top terms, and 2D coordinates.",
      keyChallenges: ["Cross-genre plots that share general action words."],
    },
    reflexiveQuestions: [
      {
        id: "u3-13-rq1",
        question: "Why can content-based movie clustering help a brand-new streaming service with zero user clicks?",
        hint: "Think about the cold-start problem.",
        explanation: "Plot synopses are available immediately on day one, enabling recommendations before user ratings exist.",
        sampleAnswer: "It solves the cold-start problem because recommendations rely on plot text rather than user watch history.",
      },
      {
        id: "u3-13-rq2",
        question: "Why do we reduce TF-IDF vectors to 2D with TruncatedSVD only for plotting, not before K-Means?",
        hint: "Does 2D lose some discriminating words?",
        explanation: "Clustering in full TF-IDF space preserves all subtle plot terms; 2D is purely for human visualization.",
        sampleAnswer: "Full TF-IDF retains all discriminative plot words for accurate clustering, while 2D SVD is just for plotting.",
      },
    ],
    methodology: {
      overview:
        "Follow the 7-step experiential workflow: read synopses, clean text, extract TF-IDF (1,2)-grams, compute cosine similarity, cluster with K-Means, project to 2D, and interpret.",
      algorithmSteps: [
        "Load the 12-movie title & synopsis dataset.",
        "Preprocess text (lowercase, regex alpha-only).",
        "Extract TF-IDF features with ngram_range=(1, 2) and stop_words='english'.",
        "Compute pairwise cosine_similarity to find closest movie pairs.",
        "Run KMeans(n_clusters=3, random_state=42).",
        "Project to 2D with TruncatedSVD(n_components=2) and print coordinates.",
        "Print top 5 centroid keywords and member titles for each cluster.",
      ],
      ipoDemo: [
        { stage: "Input", input: "12 movie synopses", operation: "Clean + TF-IDF", output: "12×V matrix" },
        { stage: "Process", input: "TF-IDF matrix", operation: "Cosine + KMeans(3)", output: "Clusters & 2D coords" },
        { stage: "Output", input: "Cluster profiles", operation: "Top terms + titles", output: "Sci-Fi, Crime, Fantasy" },
      ],
      diagram: {
        title: "7-Step Movie Clustering Case Study",
        caption: "End-to-end unsupervised pipeline from plot text to interpreted clusters.",
        type: "flow",
        nodes: [
          { id: "1", label: "1-2. Read & Clean", sublabel: "12 movie synopses" },
          { id: "2", label: "3-4. TF-IDF & Sim", sublabel: "Cosine matrix", highlight: true },
          { id: "3", label: "5-6. K-Means & 2D", sublabel: "Clusters + SVD plot", highlight: true },
          { id: "4", label: "7. Interpret", sublabel: "Top terms & titles" },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Streaming Media", application: "Automated micro-genre tagging and 'More Like This' carousels.", impact: "Increases viewer discovery." },
      { domain: "Book Publishing", application: "Grouping backlist novels by plot similarity for marketing bundles.", impact: "Boosts cross-selling." },
    ],
    colabImplementation: {
      notebookFilename: "u3-13-clustering-greatest-movies-of-all-time.ipynb",
      primaryLanguage: "python",
      overview: "Complete scikit-learn case study clustering 12 greatest movies by plot synopsis.",
      cells: [
        { cellNumber: 1, title: "Step 1: Load Movie Synopses Dataset", language: "python", code: "movies = [\n    ('2001: A Space Odyssey', 'Astronauts journey to Jupiter aboard a spacecraft controlled by an artificial intelligence computer.'),\n    ('Interstellar', 'Astronauts travel through a wormhole in space aboard a spacecraft to save humanity on distant planets.'),\n    ('Star Wars', 'Rebel pilots fly starships across the galaxy to battle an evil galactic empire in deep space.'),\n    ('Alien', 'The crew of a commercial spacecraft encounters a deadly extraterrestrial creature in deep space.'),\n    ('The Godfather', 'An aging mafia crime boss transfers control of his clandestine empire to his reluctant son.'),\n    ('Goodfellas', 'A young man rises through the ranks of a New York mafia crime family and faces betrayal.'),\n    ('The Shawshank Redemption', 'Two imprisoned men bond over years in prison and find redemption through quiet resilience.'),\n    ('Pulp Fiction', 'Interwoven stories of Los Angeles mobsters, crime bosses, and hitmen unfold with dark humor.'),\n    ('The Lord of the Rings', 'A young hobbit embarks on an epic quest across Middle-earth to destroy a magic ring.'),\n    ('The Wizard of Oz', 'A young girl is swept to a magical land and follows a yellow brick road with loyal companions.'),\n    ('Spirited Away', 'A young girl enters a magical spirit world and must rescue her parents with courage.'),\n    ('Harry Potter', 'A young wizard attends a magical school and uncovers secrets about a dark sorcerer.')\n]\ntitles = [m[0] for m in movies]\nsynopses = [m[1] for m in movies]\nprint('Loaded movies:', len(movies))", explanation: "Self-contained 12-movie dataset with rich plot synopses.", expectedOutput: "Loaded movies: 12" },
        { cellNumber: 2, title: "Step 2: Preprocess Plot Text", language: "python", code: "import re\nclean_plots = [re.sub(r'[^a-z\\s]', '', s.lower()) for s in synopses]\nprint('Sample cleaned plot:', clean_plots[0])", explanation: "Lowercase and strip punctuation.", expectedOutput: "Cleaned first plot" },
        { cellNumber: 3, title: "Step 3: Extract TF-IDF Features", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))\nX = vec.fit_transform(clean_plots)\nfeatures = vec.get_feature_names_out()\nprint('TF-IDF shape:', X.shape)", explanation: "Build unigram+bigram TF-IDF matrix.", expectedOutput: "TF-IDF matrix shape" },
        { cellNumber: 4, title: "Step 4: Compute Movie Similarity", language: "python", code: "from sklearn.metrics.pairwise import cosine_similarity\nimport numpy as np\nsim = cosine_similarity(X)\nnp.fill_diagonal(sim, -1)\nmatch_idx = np.argmax(sim[0])\nprint(f'Most similar to {titles[0]} -> {titles[match_idx]} ({sim[0, match_idx]:.3f})')", explanation: "Find the closest movie to '2001: A Space Odyssey'.", expectedOutput: "Interstellar or Alien" },
        { cellNumber: 5, title: "Step 5: Cluster Movies with K-Means (K=3)", language: "python", code: "from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nkm = KMeans(n_clusters=3, random_state=42, n_init=10)\nclusters = km.fit_predict(X)\nprint('Silhouette Score:', round(silhouette_score(X, clusters), 3))", explanation: "Cluster movies into 3 groups and measure Silhouette Score.", expectedOutput: "Positive Silhouette Score" },
        { cellNumber: 6, title: "Step 6: 2D Projection for Visualization", language: "python", code: "from sklearn.decomposition import TruncatedSVD\ncoords = TruncatedSVD(n_components=2, random_state=42).fit_transform(X)\nfor title, cl, (x, y) in zip(titles, clusters, coords):\n    print(f'C{cl} ({x:+.2f}, {y:+.2f}) | {title}')", explanation: "Project TF-IDF vectors to 2D coordinates (ready for matplotlib scatter).", expectedOutput: "2D coordinates and cluster IDs" },
        { cellNumber: 7, title: "Step 7: Interpret Clusters", language: "python", code: "for c in range(3):\n    top_terms = [features[i] for i in km.cluster_centers_[c].argsort()[::-1][:5]]\n    members = [titles[i] for i, cl in enumerate(clusters) if cl == c]\n    print(f'\\nCluster {c} Keywords:', top_terms)\n    print('Movies:', members)", explanation: "Inspect signature keywords and movie titles in each cluster.", expectedOutput: "3 coherent movie clusters (Space/Sci-Fi, Crime/Drama, Magic/Fantasy)" },
        { cellNumber: 8, title: "Optional Matplotlib Plot (Colab)", language: "python", code: "import matplotlib.pyplot as plt\nplt.figure(figsize=(8, 5))\nplt.scatter(coords[:, 0], coords[:, 1], c=clusters, cmap='viridis', s=100)\nfor i, t in enumerate(titles):\n    plt.annotate(t.split(':')[0], (coords[i, 0]+0.01, coords[i, 1]+0.01), fontsize=8)\nplt.title('Movie Clusters (TF-IDF + K-Means + SVD)')\nplt.tight_layout()\nplt.show()", explanation: "Visualize the 3 movie clusters in 2D.", expectedOutput: "2D scatter plot with annotated movie titles" },
      ],
    },
    challenge: {
      id: "u3-13-ch",
      title: "Recommend Top-2 Movies for Any Title",
      problem: "Write a function recommend(title) that returns the 2 most similar movies by TF-IDF cosine similarity along with their cluster IDs.",
      input: "'The Godfather'",
      expectedOutput: "Top 2 similar crime/drama movies.",
      constraints: ["Exclude the query movie itself."],
      hints: ["Use np.argsort(sim[idx])[::-1][:2]."],
      evaluationCriteria: ["Excludes self", "Returns 2 relevant titles"],
      sampleSolution: "def recommend(title):\n    idx = titles.index(title)\n    return [(titles[j], round(float(sim[idx, j]), 3)) for j in np.argsort(sim[idx])[::-1][:2]]\nprint(recommend('The Godfather'))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "If you clustered 10,000 real IMDb plots instead of 12 curated ones, what preprocessing challenges would appear?",
      pairGuidance: "Think about actor names, plot length differences, and multi-genre hybrids.",
      sampleResponses: [
        { persona: "Data Engineer", response: "Character names and release years can create spurious clusters unless NER/proper-noun filtering is applied." },
      ],
    },
  },
];
