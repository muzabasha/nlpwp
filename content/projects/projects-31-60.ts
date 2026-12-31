import type { OpenEndedProject } from '@/types/nlp';

export const projectsPart2: OpenEndedProject[] = [
  // ===================== UNIT 3 PROJECTS (P31 - P45) =====================
  {
    id: 'proj-31',
    number: 31,
    title: 'TF-IDF + MMR Multi-Document News Summarizer',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    domain: 'Media & Journalism',
    objective: 'Build an extractive multi-document summarizer that uses Maximal Marginal Relevance (MMR) to eliminate near-duplicate sentences across news reports.',
    outcomes: [
      'Compare pure TF-IDF centroid ranking vs MMR (`lambda=0.6, 0.7, 0.8`).',
      'Quantify redundancy reduction and coverage.'
    ],
    guidelines: [
      'Collect 3 news articles covering the same event.',
      'Implement MMR with cosine similarity in Python.',
      'Show side-by-side summaries for `lambda=1.0` vs `lambda=0.7`.'
    ],
    deliverables: ['GitHub Repo', 'MMR Summarizer Notebook', 'Lambda Comparison']
  },
  {
    id: 'proj-32',
    number: 32,
    title: 'SVD / Latent Semantic Analysis Search Engine for Research Abstracts',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    domain: 'EdTech',
    objective: 'Implement an LSA search engine using TF-IDF + TruncatedSVD to retrieve conceptually matching abstracts even when exact keywords differ.',
    outcomes: [
      'Demonstrate synonym retrieval (`"car"` matching `"automobile"`).',
      'Plot explained variance ratio vs rank `k` (`10..100`).'
    ],
    guidelines: [
      'Curate 30+ paper abstracts across 3–4 CS subfields.',
      'Compare raw TF-IDF Cosine vs LSA Cosine on 5 synonym queries.',
      'Report Precision@5 for both.'
    ],
    deliverables: ['GitHub Repo', 'LSA Search Notebook', 'Variance & P@5 Report']
  },
  {
    id: 'proj-33',
    number: 33,
    title: 'TextRank Graph-Based Keyphrase Extractor for Syllabus Modules',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    domain: 'EdTech',
    objective: 'Extract multi-word keyphrases from lecture notes using POS-filtered co-occurrence graphs and PageRank/TextRank scoring.',
    outcomes: [
      'Assemble adjacent top-scored nouns/adjectives into clean keyphrases.',
      'Compare TextRank keyphrases against TF-IDF unigrams.'
    ],
    guidelines: [
      'Filter candidate nodes to `NN*` and `JJ*` tokens.',
      'Experiment with co-occurrence window `W = 2, 3, 4`.',
      'Evaluate top-10 extracted keyphrases against human-picked tags.'
    ],
    deliverables: ['GitHub Repo', 'TextRank Extractor', 'Window Ablation Table']
  },
  {
    id: 'proj-34',
    number: 34,
    title: 'LDA vs. NMF Topic Modeling on Short Support Tickets',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    domain: 'Developer Tools',
    objective: 'Compare LDA and NMF on short 1–2 sentence customer support tickets and select optimal topic count `K` using Topic Coherence.',
    outcomes: [
      'Demonstrate why NMF on TF-IDF yields sharper topics on short sparse texts.',
      'Evaluate `K = 4, 6, 8, 10` with top-10 words per topic.'
    ],
    guidelines: [
      'Remove domain-specific boilerplate stopwords (`"please"`, `"help"`, `"ticket"`).',
      'Print top-10 words per topic for both LDA and NMF.',
      'Label each discovered topic with a human-readable theme.'
    ],
    deliverables: ['GitHub Repo', 'Topic Modeling Notebook', 'LDA vs NMF Report']
  },
  {
    id: 'proj-35',
    number: 35,
    title: 'Information Retrieval Evaluator: Precision@K, MAP & nDCG@10',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    domain: 'Web & Data Engineering',
    objective: 'Build an IR evaluation toolkit computing Precision@K, Mean Average Precision (MAP), and graded nDCG@K across multiple retrieval models.',
    outcomes: [
      'Show why graded nDCG catches rank-order improvements missed by binary P@K.',
      'Benchmark BM25/TF-IDF vs Boolean search.'
    ],
    guidelines: [
      'Create a 25-doc corpus with 5 queries and graded relevance labels (`0..3`).',
      'Implement `precision_at_k`, `average_precision`, and `ndcg_at_k` from scratch.',
      'Verify your formulas with unit tests.'
    ],
    deliverables: ['GitHub Repo', 'IR Metrics Library + Tests', 'Benchmark Table']
  },
  {
    id: 'proj-36',
    number: 36,
    title: 'Sublinear TF-IDF & Chi-Square Feature Selection Pipeline',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    domain: 'Developer Tools',
    objective: 'Reduce a high-dimensional 1–3 gram TF-IDF matrix by 80%+ using `min_df`, `sublinear_tf`, and $\\chi^2$ `SelectKBest` without losing F1.',
    outcomes: [
      'Measure vocabulary size, RAM footprint, training time, and Macro-F1 across pruning levels.',
      'Prevent leakage by fitting $\\chi^2$ strictly on the training fold.'
    ],
    guidelines: [
      'Start with unpruned 1–3 grams as your heavy baseline.',
      'Test `K = 500, 1000, 2500, 5000` features.',
      'Plot/tabulate Feature Count vs Macro-F1.'
    ],
    deliverables: ['GitHub Repo', 'Feature Reduction Notebook', 'Memory vs F1 Table']
  },
  {
    id: 'proj-37',
    number: 37,
    title: 'Plagiarism & Near-Duplicate Document Detector (Cosine vs. Jaccard)',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    domain: 'EdTech',
    objective: 'Compare Cosine Similarity (TF-IDF), Jaccard (shingles), and Euclidean distance on length-scaled and paraphrased student submissions.',
    outcomes: [
      'Prove why Euclidean distance fails on duplicated-length documents while Cosine stays invariant.',
      'Tune similarity threshold to flag near-duplicates cleanly.'
    ],
    guidelines: [
      'Include exact copies, 2x concatenated copies, light paraphrases, and unrelated docs.',
      'Compute all 3 similarity/distance matrices.',
      'Explain 2 edge cases in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Similarity Matrix Notebook', 'Threshold Analysis']
  },
  {
    id: 'proj-38',
    number: 38,
    title: 'Spherical K-Means & Silhouette Validator for Movie Synopses',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    domain: 'Social & Media',
    objective: 'Cluster movie synopses using TF-IDF + TruncatedSVD + L2 normalization + K-Means, validating `K` via Silhouette Score and auto-labeling clusters.',
    outcomes: [
      'Select optimal `K` using Silhouette Score alongside Elbow Inertia.',
      'Extract top-5 centroid TF-IDF terms to name each cluster automatically.'
    ],
    guidelines: [
      'Curate 40+ movie synopses across 4–5 genres.',
      'Apply L2 `Normalizer` after SVD before `KMeans`.',
      'Compare discovered clusters against true genres.'
    ],
    deliverables: ['GitHub Repo', 'Movie Clustering Notebook', 'Silhouette & Cluster Tags']
  },
  {
    id: 'proj-39',
    number: 39,
    title: 'Hierarchical Agglomerative Dendrogram Explorer for Tech Docs',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    domain: 'Developer Tools',
    objective: 'Use Ward/Average-linkage Agglomerative Clustering on TF-IDF vectors to build a topic->subtopic hierarchy for software documentation.',
    outcomes: [
      'Visualize or print the merge dendrogram across distance thresholds.',
      'Compare flat K-Means vs hierarchical sub-clusters.'
    ],
    guidelines: [
      'Collect 25+ README or API doc descriptions (e.g., Web, ML, DB, Security).',
      'Compute cosine distance matrix and run Agglomerative Clustering.',
      'Inspect 2 interesting sub-clusters.'
    ],
    deliverables: ['GitHub Repo', 'Hierarchical Clustering Notebook', 'Hierarchy Summary']
  },
  {
    id: 'proj-40',
    number: 40,
    title: 'Sentence-Position & Cue-Phrase Extractive Policy Summarizer',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    domain: 'Legal & Compliance',
    objective: 'Design a weighted extractive summarizer combining TF-IDF centroid score, lead/conclusion position bonus, and cue-phrase weights (`"in conclusion"`, `"must"`).',
    outcomes: [
      'Outperform pure TF-IDF summarization on structured policy/terms documents.',
      'Allow configurable compression ratio (`20%` vs `30%`).'
    ],
    guidelines: [
      'Test on 5 multi-paragraph privacy policies or university regulations.',
      'Tune feature weights `(w_tfidf, w_pos, w_cue)`.',
      'Compare readability and coverage against a baseline.'
    ],
    deliverables: ['GitHub Repo', 'Policy Summarizer', 'Sample Summaries']
  },
  {
    id: 'proj-41',
    number: 41,
    title: 'HashingVectorizer Memory-Bounded Stream Classifier',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    domain: 'Web & Data Engineering',
    objective: 'Benchmark `TfidfVectorizer` vs `HashingVectorizer` (`n_features=2^12, 2^14, 2^16`) on memory usage, speed, and classification F1.',
    outcomes: [
      'Quantify hash-collision impact at small `n_features`.',
      'Document when stateless hashing beats vocabulary-based vectorization.'
    ],
    guidelines: [
      'Use `tracemalloc` and `time.perf_counter()` in Python.',
      'Compare `2^10`, `2^12`, `2^14`, `2^16` bucket sizes.',
      'Summarize trade-offs in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Memory & Speed Benchmark', 'Comparison Chart/Table']
  },
  {
    id: 'proj-42',
    number: 42,
    title: 'Resume-to-Job-Description TF-IDF & Skill-Gap Matcher',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    domain: 'EdTech',
    objective: 'Build an interpretable matcher that scores resume-JD similarity with Cosine TF-IDF and lists the top missing high-IDF keywords.',
    outcomes: [
      'Rank candidate resumes against a target JD transparently.',
      'Surface actionable missing skills rather than an opaque score.'
    ],
    guidelines: [
      'Create 5 synthetic resumes and 3 job descriptions.',
      'Extract top-10 JD keywords by TF-IDF and compute overlap + gap list.',
      'Verify fair handling of synonyms (`"ML"` vs `"Machine Learning"`).'
    ],
    deliverables: ['GitHub Repo', 'Resume Matcher Tool', 'Skill-Gap Output Samples']
  },
  {
    id: 'proj-43',
    number: 43,
    title: 'Term-Similarity Explorer via Second-Order SVD Co-Occurrence',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    domain: 'Developer Tools',
    objective: 'Extract term vectors $U_k \\Sigma_k$ from a Term-Document matrix via TruncatedSVD and query nearest semantic neighbors for 10 target terms.',
    outcomes: [
      'Compare 1st-order exact co-occurrence vs 2nd-order SVD term similarity.',
      'Show how `k` controls topical breadth vs specificity.'
    ],
    guidelines: [
      'Build a Term-Document matrix over 30+ short articles.',
      'Compute cosine similarity between rows of $U_k \\Sigma_k$.',
      'Present top-5 neighbors for 10 words.'
    ],
    deliverables: ['GitHub Repo', 'Term Similarity Notebook', 'Neighbor Tables']
  },
  {
    id: 'proj-44',
    number: 44,
    title: 'Citation & Literature Cluster Explorer for NLP Papers',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    domain: 'EdTech',
    objective: 'Cluster NLP paper titles/abstracts into research sub-areas and extract representative keyphrases per cluster.',
    outcomes: [
      'Combine clustering (K-Means) with keyphrase extraction (TextRank/TF-IDF).',
      'Generate a structured reading-list summary.'
    ],
    guidelines: [
      'Collect 30+ NLP paper abstracts across Parsing, Summarization, NER, Sentiment.',
      'Cluster into `K=4` groups and compute Silhouette score.',
      'Auto-generate a 3-keyphrase label per cluster.'
    ],
    deliverables: ['GitHub Repo', 'Literature Explorer', 'Clustered Reading List']
  },
  {
    id: 'proj-45',
    number: 45,
    title: 'BM25 vs. TF-IDF Length-Saturation Retrieval Benchmark',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    domain: 'Web & Data Engineering',
    objective: 'Implement Okapi BM25 (`k1=1.5, b=0.75`) from scratch and compare its ranking against standard TF-IDF Cosine on queries with repeated keywords.',
    outcomes: [
      'Demonstrate BM25 term-frequency saturation preventing keyword stuffing.',
      'Compare nDCG@5 between TF-IDF and BM25.'
    ],
    guidelines: [
      'Include 2 "keyword-stuffed" adversarial documents in your test corpus.',
      'Implement BM25 scoring in pure Python.',
      'Show how `k1` and `b` dampen repetition.'
    ],
    deliverables: ['GitHub Repo', 'BM25 vs TF-IDF Notebook', 'nDCG Comparison']
  },

  // ===================== UNIT 4 PROJECTS (P46 - P60) =====================
  {
    id: 'proj-46',
    number: 46,
    title: 'Extended Lesk Word Sense Disambiguator with MFS Fallback',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Create',
    domain: 'EdTech',
    objective: 'Build an Extended Lesk WSD engine that expands target synset glosses with hypernym/hyponym glosses and example sentences, backed by Most-Frequent-Sense fallback.',
    outcomes: [
      'Measure accuracy gain of Extended Lesk over Simplified Lesk on 25 polysemous sentences.',
      'Eliminate zero-overlap failures via MFS fallback.'
    ],
    guidelines: [
      'Test on 5 polysemous words (`bank`, `plant`, `interest`, `bat`, `match`), 5 sentences each.',
      'Compare Simplified Lesk vs Extended Lesk vs MFS baseline.',
      'Log 3 interesting error cases.'
    ],
    deliverables: ['GitHub Repo', 'Extended Lesk Notebook', '25-Sentence Gold Set']
  },
  {
    id: 'proj-47',
    number: 47,
    title: 'WordNet Path vs. Wu-Palmer vs. Leacock-Chodorow Similarity Comparator',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    domain: 'Developer Tools',
    objective: 'Evaluate how 3 WordNet taxonomic similarity metrics correlate with human similarity judgments on word pairs across depths.',
    outcomes: [
      'Compute Spearman/Pearson correlation against a 20-pair human-rated benchmark.',
      'Explain depth-normalization differences between Path and Wu-Palmer.'
    ],
    guidelines: [
      'Select 20 noun pairs (synonyms, siblings, distant concepts).',
      'Compute Path, Wu-Palmer, and LCH scores.',
      'Analyze the 3 largest rank disagreements.'
    ],
    deliverables: ['GitHub Repo', 'Semantic Similarity Notebook', 'Correlation Report']
  },
  {
    id: 'proj-48',
    number: 48,
    title: 'BIO-Tagged Named Entity Recognition & Strict Span-F1 Evaluator',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Create',
    domain: 'FinTech',
    objective: 'Implement a rule/CRF-style BIO NER tagger with illegal-transition guards (`O -> I-X`) and a strict CoNLL entity-span Precision/Recall/F1 evaluator.',
    outcomes: [
      'Contrast misleading token-level accuracy against strict span-level F1.',
      'Enforce valid BIO sequence constraints.'
    ],
    guidelines: [
      'Annotate 20 business/tech sentences with `PER`, `ORG`, `LOC` BIO tags.',
      'Write a strict `(start, end, type)` span extractor and F1 scorer.',
      'Verify illegal transition repair.'
    ],
    deliverables: ['GitHub Repo', 'NER & Span-F1 Tool', '20-Sentence BIO Dataset']
  },
  {
    id: 'proj-49',
    number: 49,
    title: 'Clause- & Negation-Scope-Aware Sentiment Analyzer',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    domain: 'E-Commerce',
    objective: 'Build a lexicon + syntactic-scope sentiment engine handling negation (`"not bad"`), intensifiers (`"extremely"`), and `"but"`-clause weighting.',
    outcomes: [
      'Outperform naive additive word-polarity summing on contrast & negation reviews.',
      'Provide word-level attribution explaining every prediction.'
    ],
    guidelines: [
      'Create a 30-review stress-test set (10 negation, 10 `but`-contrast, 10 standard).',
      'Implement clause splitting on `but/however/though` with `0.5 / 1.5` weighting.',
      'Report accuracy per slice.'
    ],
    deliverables: ['GitHub Repo', 'Scope-Aware Sentiment Engine', 'Slice Accuracy Report']
  },
  {
    id: 'proj-50',
    number: 50,
    title: 'Aspect-Based Sentiment Analysis (ABSA) Dashboard for Gadgets',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    domain: 'E-Commerce',
    objective: 'Extract `(Product, Aspect, Polarity)` triples from tech reviews (Battery, Screen, Camera, Price) and aggregate an aspect-level scorecard.',
    outcomes: [
      'Separate mixed reviews (`"great camera, poor battery"`) into per-aspect scores.',
      'Prevent opinion leakage across `"but"` clauses.'
    ],
    guidelines: [
      'Collect 30+ multi-aspect gadget reviews.',
      'Define aspect keyword/NP groups and clause-bounded opinion linking.',
      'Output a clean CLI/Markdown product scorecard.'
    ],
    deliverables: ['GitHub Repo', 'ABSA Pipeline', 'Product Scorecard Output']
  },
  {
    id: 'proj-51',
    number: 51,
    title: 'Sarcasm & Sentiment-Incongruity Detector for Social Posts',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Analyze',
    domain: 'Social & Media',
    objective: 'Detect sarcastic posts by identifying sentiment incongruity (positive praise words co-occurring with negative situation keywords or hyperbole/punctuation cues).',
    outcomes: [
      'Flag sarcastic false-positives in a standard sentiment analyzer.',
      'Evaluate Precision and Recall on 40 balanced posts.'
    ],
    guidelines: [
      'Assemble 20 sarcastic + 20 genuine positive posts.',
      'Engineer incongruity, punctuation (`!!!`, quotes), and interjection (`"oh great"`) features.',
      'Present 4 challenging examples in class.'
    ],
    deliverables: ['GitHub Repo', 'Sarcasm Detector Notebook', '40-Post Test Set']
  },
  {
    id: 'proj-52',
    number: 52,
    title: 'Semantic Role (Agent-Action-Theme) Frame Extractor',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    domain: 'Legal & Compliance',
    objective: 'Extract shallow `Predicate(Agent, Theme, Recipient)` semantic frames from active and passive sentences so `"John paid Mary"` and `"Mary was paid by John"` normalize identically.',
    outcomes: [
      'Normalize active vs passive voice into unified semantic triples.',
      'Demonstrate why bag-of-words fails role-swap queries.'
    ],
    guidelines: [
      'Use POS/chunking or dependency patterns on 15 active/passive sentence pairs.',
      'Verify identical canonical frame output for each pair.',
      'Document 2 complex-sentence limitations.'
    ],
    deliverables: ['GitHub Repo', 'Semantic Frame Extractor', 'Active/Passive Test Pairs']
  },
  {
    id: 'proj-53',
    number: 53,
    title: 'Idiom & Multi-Word Expression (MWE) Detector Before Semantic Parsing',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Create',
    domain: 'Multilingual / Indic',
    objective: 'Build an MWE/idiom normalizer that detects non-compositional phrases (`"kick the bucket"`, `"break a leg"`, `"piece of cake"`) and maps them to canonical literal senses before sentiment/WSD.',
    outcomes: [
      'Prevent literal-translation and wrong-polarity errors on idioms.',
      'Measure sentiment accuracy before and after MWE substitution.'
    ],
    guidelines: [
      'Curate 20 common idioms with literal-vs-idiomatic polarity.',
      'Handle inflected verb forms (`"kicked the bucket"`).',
      'Test on 20 sentences (10 idiomatic, 10 literal).'
    ],
    deliverables: ['GitHub Repo', 'MWE Normalizer', 'Idiom Lexicon & Tests']
  },
  {
    id: 'proj-54',
    number: 54,
    title: 'Hinglish / Code-Mixed Food-Review Sentiment Analyzer',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    domain: 'Multilingual / Indic',
    objective: 'Build a sentiment analyzer for Romanized code-mixed reviews (`"Delivery late tha par food mast hai"`) using spelling normalization and a bilingual negation/contrast lexicon.',
    outcomes: [
      'Map Romanized contrast (`par`, `lekin`) and negation (`nahi`, `mat`) to scope rules.',
      'Compare English-only baseline vs code-mixed pipeline.'
    ],
    guidelines: [
      'Collect 30 realistic code-mixed reviews.',
      'Normalize repeated characters (`"bahutttt" -> "bahut"`) and spelling variants.',
      'Report Macro-F1 across English and Code-Mixed slices.'
    ],
    deliverables: ['GitHub Repo', 'Code-Mixed Sentiment Engine', 'Bilingual Lexicon']
  },
  {
    id: 'proj-55',
    number: 55,
    title: 'Counterfactual Fairness & Regional-Entity Auditor for NER/Sentiment',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    domain: 'Civic & Smart City',
    objective: 'Audit a sentiment/NER pipeline for demographic and geographic bias by running counterfactual name-swapping (`"John"` <-> `"Ananya"`, `"London"` <-> `"Bengaluru"`).',
    outcomes: [
      'Quantify prediction-flip rate and score delta under entity swaps.',
      'Demonstrate mitigation via name masking or context-weighted rules.'
    ],
    guidelines: [
      'Create 20 template sentences with paired Western/Indian names and cities.',
      'Measure flip rate before and after mitigation.',
      'Discuss ethical implications in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Fairness Audit Suite', 'Flip-Rate Report']
  },
  {
    id: 'proj-56',
    number: 56,
    title: 'Smart-City Grievance Triage: Unified NER + WSD + Urgency Engine',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    domain: 'Civic & Smart City',
    objective: 'Integrate BIO NER (Location/Department), Lesk WSD, and urgency-aware sentiment to route citizen complaints into structured JSON triage tickets.',
    outcomes: [
      'Extract `LOC`, `ORG`, disambiguated issue type, and `Urgency` (`High/Med/Low`).',
      'Catch sarcastic complaints as `High` urgency.'
    ],
    guidelines: [
      'Test on 20 realistic civic complaints (water, power, roads, sanitation).',
      'Evaluate NER Span-F1 and Urgency Macro-F1.',
      'Include sample JSON outputs in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Grievance Triage Pipeline', 'JSON Output Samples']
  },
  {
    id: 'proj-57',
    number: 57,
    title: 'Sparse TF-IDF vs. Dense Word-Embedding Semantic FAQ Matcher',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    domain: 'EdTech',
    objective: 'Compare sparse TF-IDF Cosine against averaged dense word embeddings on paraphrased student FAQ queries with zero exact keyword overlap.',
    outcomes: [
      'Quantify Recall@1 and MRR improvements on synonym-heavy queries.',
      'Analyze cases where averaging static embeddings washes out negation.'
    ],
    guidelines: [
      'Build 15 FAQs and 15 paraphrased user queries.',
      'Use pre-trained embeddings or a small custom co-occurrence SVD embedding.',
      'Document 3 successes and 2 failures.'
    ],
    deliverables: ['GitHub Repo', 'FAQ Matcher Benchmark', 'MRR & Recall@1 Table']
  },
  {
    id: 'proj-58',
    number: 58,
    title: 'Pronominal Coreference Resolver for Clinical / News Summaries',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    domain: 'Healthcare',
    objective: 'Build a rule-based pronoun resolver (`he`, `she`, `it`, `they`) using number/gender/animacy agreement and recency to eliminate dangling pronouns in summaries.',
    outcomes: [
      'Resolve third-person pronouns in 2-sentence windows with Hobbs/salience heuristics.',
      'Improve readability of extractive summaries.'
    ],
    guidelines: [
      'Test on 20 multi-sentence excerpts containing pronouns.',
      'Handle semantic type constraints (`it` -> non-human, `he/she` -> `PER`).',
      'Report resolution accuracy and Winograd-style failure cases.'
    ],
    deliverables: ['GitHub Repo', 'Pronoun Resolver Notebook', '20-Excerpt Test Set']
  },
  {
    id: 'proj-59',
    number: 59,
    title: 'Financial News Entity-Sentiment Tracker (Stock/Company Polarity)',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    domain: 'FinTech',
    objective: 'Combine `ORG` NER with entity-scoped sentiment so a headline praising Company A while criticizing Company B assigns opposite polarities to each.',
    outcomes: [
      'Assign per-entity sentiment rather than one noisy headline-level score.',
      'Handle comparative constructions (`"outperformed"`, `"lagged behind"`).'
    ],
    guidelines: [
      'Collect 20 multi-company financial headlines.',
      'Split clauses around `"while"`, `"whereas"`, `"but"` and link sentiment to nearest `ORG`.',
      'Report per-entity accuracy.'
    ],
    deliverables: ['GitHub Repo', 'Entity-Sentiment Tracker', 'Headline Evaluation']
  },
  {
    id: 'proj-60',
    number: 60,
    title: 'Explainable Mental-Health / Wellness Check-In Text Classifier',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Evaluate',
    domain: 'Healthcare',
    objective: 'Design an ethically framed, explainable sentiment/stress-signal classifier on synthetic wellness journal entries that highlights exact trigger phrases and includes safety disclaimers.',
    outcomes: [
      'Provide phrase-level attribution (negation + emotion cues) for every prediction.',
      'Enforce privacy-first local processing and clear non-diagnostic disclaimers.'
    ],
    guidelines: [
      'Use purely synthetic/anonymized journal entries (no real private data).',
      'Verify negation handling (`"not feeling overwhelmed"` != `"overwhelmed"`).',
      'Include an Ethics & Limitations section in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Explainable Classifier', 'Ethics & Attribution Report']
  }
];
