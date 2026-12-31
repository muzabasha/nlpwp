import type { HotsScenarioQuestion } from '@/types/nlp';

export const hotsUnit3And4: HotsScenarioQuestion[] = [
  // ===================== UNIT 3 (10 HOTS QUESTIONS) =====================
  {
    id: 'hots-u3-01',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Extractive vs. Abstractive Summarization in Medical Discharge Notes',
    scenario:
      'A hospital evaluates two summarizers on patient discharge notes: Model E (extractive TextRank/TF-IDF) and Model A (neural abstractive). Model A reads more fluently but twice fabricated a dosage (`"500 mg"` instead of `"50 mg"`). Model E never invents facts, but occasionally produces dangling pronouns (`"He was advised rest."`).',
    question:
      'Evaluate the faithfulness-vs-fluency trade-off between extractive and abstractive summarization in high-stakes healthcare, and propose a hybrid mitigation strategy.',
    evaluationScheme: [
      {
        component: 'Faithfulness vs Fluency Trade-Off Analysis',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Contrasts extractive (copies verbatim sentences -> zero hallucination, lower coherence/dangling anaphora) vs abstractive (fluent paraphrasing -> risk of factual hallucination).',
        highScoreTip: 'Use the exact terms **factual hallucination** (Model A) and **dangling anaphora** (Model E).'
      },
      {
        component: 'Hybrid Mitigation Architecture',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Proposes Extract-then-Compress / Pronominal Resolution before extraction, or post-generation numeric/entity fact-checking against source.',
        highScoreTip: 'Show a 2-step pipeline: Coreference/Entity Verification -> Extractive Selection.'
      },
      {
        component: 'Clinical Evaluation Metric Choice',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes ROUGE alone misses dosage hallucinations; requires entity/numeric precision check + human clinician audit.',
        highScoreTip: 'Mention ROUGE-1/2/L limitation on factual errors.'
      }
    ],
    timeManagementPlan: '0–4 min: Contrast faithfulness vs fluency | 4–9 min: Design hybrid mitigation | 9–12 min: Note ROUGE vs factual verification.',
    examinerPitfalls: [
      'Recommending pure abstractive summarization in healthcare without fact-checking.',
      'Claiming ROUGE-L catches numeric hallucinations like `500 mg` vs `50 mg`.'
    ],
    modelAnswerOutline: [
      'Extractive preserves factual grounding (no invented dosages) but suffers dangling pronouns.',
      'Mitigate via pre-extraction coreference resolution or Extract-then-Verify.',
      'Evaluate with ROUGE + strict numeric/entity consistency checks.'
    ]
  },
  {
    id: 'hots-u3-02',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'TF-IDF vs. Raw Bag-of-Words Feature Matrix & L2 Normalization',
    scenario:
      'A search engine uses raw term-frequency (BoW) vectors on a corpus of 1,000 research papers. Long 30-page survey papers dominate every query even when a 3-page paper is a much tighter match, and ubiquitous words like `"paper"`, `"results"`, and `"method"` overwhelm rare domain terms like `"SVD"`.',
    question:
      'Analyze mathematically how TF-IDF weighting + L2 row normalization solves BOTH problems (common-word dominance and document-length bias), and compute a quick 2-doc example.',
    evaluationScheme: [
      {
        component: 'IDF Down-Weighting of Ubiquitous Terms',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Writes $\\text{idf}(t) = \\log\\frac{N}{\\text{df}(t)}$ (or smoothed $+1$); when $\\text{df}(t) \\approx N$, $\\log(1) = 0$, suppressing `"paper"`/`"method"`.',
        highScoreTip: 'Plug in $N=1000, \\text{df}=1000 \\implies \\text{idf}=0$ vs $\\text{df}=5 \\implies \\text{idf}=\\log(200)\\approx 2.3$.'
      },
      {
        component: 'L2 Length Normalization',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Shows $\\hat{v} = \\frac{v}{\\|v\\|_2}$ projects all document vectors onto the unit hypersphere so dot product equals Cosine Similarity, eliminating 30-page length bias.',
        highScoreTip: 'Write the unit-vector formula and connect it to cosine similarity!'
      },
      {
        component: 'Worked 2-Doc Calculation',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Computes TF-IDF for a rare term vs common term across 2 docs cleanly.',
        highScoreTip: 'Keep numbers simple (e.g., $N=10$, $\\log_{10}$) so arithmetic is error-free.'
      }
    ],
    timeManagementPlan: '0–3 min: Derive IDF suppression | 3–8 min: Explain L2 normalization & cosine link | 8–12 min: Show clean 2-doc numeric check.',
    examinerPitfalls: [
      'Confusing L1 vs L2 normalization or forgetting why raw dot product favors long documents.',
      'Forgetting smoothing (`+1`) when `df(t) == 0`.'
    ],
    modelAnswerOutline: [
      'IDF = $\\log(N/\\text{df})$ suppresses corpus-wide words (`df ≈ N`) and boosts rare discriminative terms.',
      'L2 normalization (`v / ||v||_2`) removes document-length magnitude bias so long and short docs compare fairly.'
    ]
  },
  {
    id: 'hots-u3-03',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'SVD / LSA Dimensionality Reduction for Synonymy & Polysemy',
    scenario:
      'In a legal search engine, users query `"automobile accident"` and miss documents containing `"car crash"` because exact keyword TF-IDF has zero overlap. An engineer applies Truncated SVD ($A \\approx U_k \\Sigma_k V_k^T$) with $k=50$ on the Term-Document matrix $A$.',
    question:
      'Analyze how Truncated SVD ($U_k, \\Sigma_k, V_k^T$) maps `"automobile"` and `"car"` into a shared latent semantic space, explain what the singular values $\\Sigma_k$ represent, and state one risk of choosing $k$ too small vs too large.',
    evaluationScheme: [
      {
        component: 'Role of U_k, Sigma_k, V_k^T in LSA',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Maps $U_k$ (term-to-concept), $\\Sigma_k$ (concept importance/energy), $V_k^T$ (concept-to-document) on matrix $A_{m \\times n}$.',
        highScoreTip: 'Write dimensions explicitly: $U_k (m\\times k)$, $\\Sigma_k (k\\times k)$, $V_k^T (k\\times n)$!'
      },
      {
        component: 'Synonymy Recovery Mechanism',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains that `"car"` and `"automobile"` co-occur with shared context words (`"driver"`, `"road"`, `"insurance"`), so rank-$k$ approximation aligns their $U_k$ vectors.',
        highScoreTip: 'Give the 2nd-order co-occurrence intuition (`car <-> road <-> automobile`).'
      },
      {
        component: 'Choosing k (Underfitting vs Noise)',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Too small $k$ collapses distinct topics (oversmoothing); too large $k$ retains raw lexical noise and loses synonym generalization.',
        highScoreTip: 'Mention **explained variance ratio** (`sum(sigma[:k]^2) / sum(sigma^2)`) to pick $k$.'
      }
    ],
    timeManagementPlan: '0–5 min: Matrix dimensions & roles | 5–10 min: 2nd-order co-occurrence for synonyms | 10–15 min: Choosing $k$ via explained variance.',
    examinerPitfalls: [
      'Swapping $U_k$ and $V_k^T$ roles.',
      'Stating SVD "deletes words"—it projects into $k$ orthogonal latent concepts.'
    ],
    modelAnswerOutline: [
      '$A_{m\\times n} \\approx U_k \\Sigma_k V_k^T$: $U_k$ embeds terms, $\\Sigma_k$ weights latent topics, $V_k^T$ embeds documents.',
      'Second-order co-occurrence brings `"car"` and `"automobile"` close in $k$-space.',
      'Tune $k$ via cumulative explained variance (~80–90%) or downstream retrieval MRR.'
    ]
  },
  {
    id: 'hots-u3-04',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Designing a Graph-Based Keyphrase Extractor (TextRank / RAKE)',
    scenario:
      'An academic portal needs automatic keyphrases (e.g., `"natural language processing"`, `"singular value decomposition"`) from paper abstracts without labeled training data. Unigram TF-IDF outputs fragmented single words (`"singular"`, `"value"`), losing multi-word concepts.',
    question:
      'Design an unsupervised **graph-based keyphrase extraction** pipeline (candidate chunking -> co-occurrence graph -> PageRank scoring -> multi-word merging) and explain how damping factor $d=0.85$ works.',
    evaluationScheme: [
      {
        component: 'Candidate Filtering & Co-Occurrence Graph',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Filters to Noun/Adjective tokens, builds undirected graph with edges for co-occurrence within window $W$ (e.g., $W=2..4$).',
        highScoreTip: 'Specify POS filter (`NN*`, `JJ*`) to keep stopwords/verbs out of the graph!'
      },
      {
        component: 'TextRank / PageRank Scoring & Damping',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Writes $S(V_i) = (1-d) + d \\sum_{V_j \\in \\text{In}(V_i)} \\frac{w_{ji}}{\\sum_{V_k} w_{jk}} S(V_j)$ and explains $d=0.85$ ensures convergence.',
        highScoreTip: 'Write the TextRank equation cleanly—formula + 1-line intuition = full 4/4.'
      },
      {
        component: 'Adjacent Post-Processing (Keyphrase Assembly)',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Merges adjacent top-ranked keywords in the original text (`"singular"` + `"value"` + `"decomposition"`) and sums/averages their scores.',
        highScoreTip: 'Note deduplicating sub-phrases if a longer phrase contains a shorter one.'
      }
    ],
    timeManagementPlan: '0–4 min: POS filter + co-occurrence graph | 4–9 min: TextRank formula + damping | 9–12 min: Adjacent phrase merging.',
    examinerPitfalls: [
      'Stopping at single-word TextRank scores without merging adjacent tokens into keyphrases.',
      'Forgetting POS/stopword filtering before building the graph.'
    ],
    modelAnswerOutline: [
      '1. Keep only `JJ`/`NN` tokens. 2. Build co-occurrence graph (window $W=3$).',
      '3. Run TextRank ($d=0.85$) until convergence.',
      '4. Collapse adjacent top-nodes into multi-word keyphrases.'
    ]
  },
  {
    id: 'hots-u3-05',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Topic Modelling (LDA vs. NMF) on Short Support Tickets',
    scenario:
      'A SaaS team runs Topic Modelling on 50,000 short 1-sentence support tickets (avg 12 words each) using $K=20$ topics. LDA produces blurry, overlapping topics, while NMF on TF-IDF yields sharper themes. Also, the team doesn’t know how to pick $K$.',
    question:
      'Evaluate why NMF often outperforms standard LDA on short, sparse texts, compare their mathematical constraints, and explain how **Topic Coherence ($C_v$ / UMass)** guides selecting $K$.',
    evaluationScheme: [
      {
        component: 'LDA vs NMF on Short Sparse Texts',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains LDA assumes rich per-document word co-occurrence (Dirichlet multinomial) which collapses on 12-word tickets, whereas NMF factorizes TF-IDF $V \\approx WH$ ($W,H \\ge 0$) directly.',
        highScoreTip: 'Highlight **non-negativity ($W,H \\ge 0$)** in NMF -> additive, parts-based topics.'
      },
      {
        component: 'Selecting Optimal K via Topic Coherence',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains plotting Coherence ($C_v$ / PMI of top-10 words per topic) vs $K$ and picking the elbow/peak rather than relying on Perplexity alone.',
        highScoreTip: 'Note that lower Perplexity does NOT always mean human-interpretable topics!'
      },
      {
        component: 'Preprocessing Impact on Topic Quality',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Recommends removing domain stopwords (`"please"`, `"help"`, `"issue"`) and filtering `min_df` / `max_df`.',
        highScoreTip: 'Give 2 concrete custom stopwords for support tickets.'
      }
    ],
    timeManagementPlan: '0–4 min: Contrast LDA vs NMF on short texts | 4–9 min: Explain Coherence vs Perplexity for $K$ | 9–12 min: Add `min_df`/`max_df` tuning.',
    examinerPitfalls: [
      'Saying "use Perplexity to pick $K$ in NMF" (Perplexity is for probabilistic models like LDA, not NMF!).',
      'Ignoring document length (12 words) as the root cause.'
    ],
    modelAnswerOutline: [
      'Short tickets lack within-document co-occurrence for LDA; NMF factorizes global TF-IDF with non-negative additive components.',
      'Evaluate $K \\in \\{5,10,15,20\\}$ using Topic Coherence ($C_v$) + human inspection of top-10 words.'
    ]
  },
  {
    id: 'hots-u3-06',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Automated Document Summarization with MMR Redundancy Control',
    scenario:
      'A news aggregator scores sentences in a 20-sentence article using TF-IDF centroid similarity. The top 3 highest-scoring sentences are near-duplicates from the lead paragraph, repeating the exact same fact 3 times while ignoring the conclusion.',
    question:
      'Design an **Extractive Summarizer with Maximal Marginal Relevance (MMR)** to balance relevance and diversity, write the MMR selection formula, and trace selecting Sentence 1 and Sentence 2.',
    evaluationScheme: [
      {
        component: 'Redundancy Diagnosis in Pure Relevance Ranking',
        marks: 2,
        recommendedMinutes: 2,
        examinerExpectation: 'Explains independent sentence scoring picks clustered near-duplicate sentences that all share the same top keywords.',
        highScoreTip: '1–2 crisp sentences are enough here—save time for the MMR formula!'
      },
      {
        component: 'MMR Formula & Lambda Parameter',
        marks: 5,
        recommendedMinutes: 7,
        examinerExpectation: 'Writes $\\text{MMR} = \\arg\\max_{s_i \\in R \\setminus S} [\\lambda \\cdot \\text{Sim}_1(s_i, D) - (1-\\lambda) \\max_{s_j \\in S} \\text{Sim}_2(s_i, s_j)]$ and explains $\\lambda \\in [0,1]$.',
        highScoreTip: 'State $\\lambda=1$ (pure relevance) vs $\\lambda=0$ (pure diversity) vs $\\lambda \\approx 0.7$ (balanced).'
      },
      {
        component: 'Step-by-Step 2-Sentence Trace',
        marks: 3,
        recommendedMinutes: 6,
        examinerExpectation: 'Shows Step 1 ($S=\\emptyset$ -> picks highest $\\text{Sim}_1$) and Step 2 (penalizes near-duplicate $s_2$ because $\\text{Sim}_2(s_2, s_1)$ is high, selecting diverse $s_3$).',
        highScoreTip: 'Use simple numbers (e.g., $\\text{Sim}_1=0.9$, $\\text{Sim}_2=0.85$, $\\lambda=0.7$) to prove the flip.'
      }
    ],
    timeManagementPlan: '0–2 min: State redundancy flaw | 2–9 min: Write MMR formula & $\\lambda$ (5 marks!) | 9–15 min: Numeric 2-step trace.',
    examinerPitfalls: [
      'Using `+` instead of `-` before `(1 - lambda) * max Sim2` (which would reward duplicates!).',
      'Forgetting `max` over already-selected sentences `S`.'
    ],
    modelAnswerOutline: [
      'Pure relevance selects near-duplicates. MMR penalizes similarity to already-selected sentences $S$.',
      'Formula: $\\lambda \\text{Sim}(s_i, D) - (1-\\lambda) \\max_{s_j \\in S} \\text{Sim}(s_i, s_j)$.',
      'Trace with $\\lambda=0.7$: $s_2$ (rel 0.88, sim to $s_1$ 0.90 -> $0.616 - 0.27 = 0.346$) loses to diverse $s_3$ (rel 0.75, sim to $s_1$ 0.10 -> $0.525 - 0.03 = 0.495$).'
    ]
  },
  {
    id: 'hots-u3-07',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Evaluating Information Retrieval Ranking: Precision@K, MAP & nDCG',
    scenario:
      'An IR system returns 5 documents for Query Q1 with graded relevance `[3, 0, 2, 1, 0]` (where 3 = highly relevant, 0 = irrelevant), and for Query Q2 `[0, 3, 2, 0, 0]`. Binary Precision@3 gives `2/3` for BOTH queries, even though Q1 put the best result at Rank 1.',
    question:
      'Evaluate why Precision@K fails to reward top-rank ordering, and compute **DCG@3 and nDCG@3** for Query Q1 (ideal order `[3, 2, 1]`) to show how graded + position-discounted metrics fix it.',
    evaluationScheme: [
      {
        component: 'Limitation of Binary Precision@K',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains Precision@K treats relevance as binary (0/1) and ignores rank order within the top K (`[3,0,2]` == `[0,3,2]`).',
        highScoreTip: 'Mention both **graded relevance** and **position discounting**.'
      },
      {
        component: 'DCG@3 & IDCG@3 Calculation for Q1',
        marks: 5,
        recommendedMinutes: 6,
        examinerExpectation: 'Using $\\sum_{i=1}^3 \\frac{\\text{rel}_i}{\\log_2(i+1)}$: DCG@3(Q1) $= \\frac{3}{1} + \\frac{0}{1.585} + \\frac{2}{2} = 4.00$. IDCG@3 $= \\frac{3}{1} + \\frac{2}{1.585} + \\frac{1}{2} = 3 + 1.262 + 0.5 = 4.762$.',
        highScoreTip: 'Note $\\log_2(2)=1$ and $\\log_2(4)=2$—easy exact numbers! $\\log_2(3) \\approx 1.585$.'
      },
      {
        component: 'nDCG@3 Interpretation',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Computes $\\text{nDCG@3} = 4.00 / 4.762 \\approx 0.840$, bounded in $[0, 1]$ for cross-query averaging.',
        highScoreTip: 'Explain why dividing by IDCG normalizes across queries with different numbers of relevant docs.'
      }
    ],
    timeManagementPlan: '0–3 min: Critique P@K | 3–9 min: Compute DCG@3 and IDCG@3 (5 marks!) | 9–12 min: Compute & interpret nDCG@3.',
    examinerPitfalls: [
      'Using $\\log_2(i)$ instead of $\\log_2(i+1)$ (dividing by $\\log_2(1)=0$ at rank 1!).',
      'Forgetting to sort relevance descending (`[3,2,1]`) for IDCG.'
    ],
    modelAnswerOutline: [
      'Precision@3 is order-blind and binary.',
      'DCG@3(Q1) = $3/\\log_2(2) + 0/\\log_2(3) + 2/\\log_2(4) = 4.00$.',
      'IDCG@3 = $3 + 2/1.585 + 1/2 = 4.762$ -> nDCG@3 = $0.840$.'
    ]
  },
  {
    id: 'hots-u3-08',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Feature Engineering & Curse of Dimensionality in Text Pipelines',
    scenario:
      'A classification pipeline extracts unigrams, bigrams, and trigrams across 50,000 documents without pruning, creating a 1.8-million-column sparse matrix. Training crashes with Out-Of-Memory, and adding 10-char hashes overfits badly.',
    question:
      'Analyze how unpruned n-grams cause vocabulary explosion and overfitting, and design a 4-technique feature-engineering reduction strategy (frequency bounds, chi-square/MI selection, sublinear TF, feature hashing).',
    evaluationScheme: [
      {
        component: 'Vocabulary Explosion Diagnosis',
        marks: 2,
        recommendedMinutes: 2,
        examinerExpectation: 'Explains bigram/trigram counts grow combinatorially ($O(|V|^2), O(|V|^3)$), mostly singleton noise.',
        highScoreTip: 'Keep diagnosis concise (2 min) to maximize time on the 4 techniques.'
      },
      {
        component: '4 Feature-Reduction & Scaling Techniques',
        marks: 6,
        recommendedMinutes: 7,
        examinerExpectation: 'Covers: (1) `min_df` / `max_df` pruning, (2) Statistical selection (`SelectKBest` with $\\chi^2$ or Mutual Information), (3) `sublinear_tf=True` ($1 + \\log(\\text{tf})$), (4) Hashing Trick (`HashingVectorizer`) for fixed memory.',
        highScoreTip: 'Spend 7 minutes here (6/10 marks!): give 2 lines + exact benefit for each of the 4.'
      },
      {
        component: 'Hashing Trick Trade-Off',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes `HashingVectorizer` is stateless & $O(1)$ vocab memory, at the cost of hash collisions & loss of inverse feature-name interpretability.',
        highScoreTip: 'Mention interpretability loss (cannot inspect top feature words).'
      }
    ],
    timeManagementPlan: '0–2 min: Diagnose n-gram explosion | 2–9 min: Detail 4 reduction techniques (6 marks!) | 9–12 min: Hashing trade-off.',
    examinerPitfalls: [
      'Running PCA/dense SVD instead of TruncatedSVD on a sparse matrix (destroys sparsity -> OOM!).',
      'Applying $\\chi^2$ feature selection before splitting Train/Test (leakage!).'
    ],
    modelAnswerOutline: [
      'Unpruned 1–3 grams create millions of singleton columns.',
      'Fix: `min_df=5, max_df=0.85` + `sublinear_tf=True` + $\\chi^2$ `SelectKBest` (fit on Train only) or `HashingVectorizer`.'
    ]
  },
  {
    id: 'hots-u3-09',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Term & Document Similarity: Cosine vs. Euclidean vs. Jaccard',
    scenario:
      'A plagiarism detector compares Document A (500 words) and Document B (identical text pasted twice, 1,000 words). Euclidean distance reports them as far apart, Jaccard reports `1.0`, and Cosine Similarity reports `1.0`. Meanwhile, for two 1-sentence tweets, Jaccard vs Cosine behave differently.',
    question:
      'Evaluate Euclidean distance, Jaccard similarity, and Cosine similarity on (1) duplicated-length Document B, and (2) weighted term importance, proving mathematically why Cosine = 1.0 here.',
    evaluationScheme: [
      {
        component: 'Mathematical Proof for Duplicated Document B',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Sets $\\vec{B} = 2\\vec{A}$: Euclidean $\\|2\\vec{A}-\\vec{A}\\|_2 = \\|\\vec{A}\\|_2 \\ne 0$ (large!), whereas Cosine $\\frac{\\vec{A}\\cdot(2\\vec{A})}{\\|\\vec{A}\\|\\|2\\vec{A}\\|} = \\frac{2\\|\\vec{A}\\|^2}{2\\|\\vec{A}\\|^2} = 1.0$.',
        highScoreTip: 'Write $\\vec{B} = 2\\vec{A}$ and cancel the `2`—cleanest 4-mark proof in Unit 3!'
      },
      {
        component: 'Jaccard vs Cosine Comparison',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains Jaccard $|A\\cap B|/|A\\cup B|$ ignores term frequency & TF-IDF weights (set-based), whereas Cosine on TF-IDF weights rare terms higher and captures frequency proportions.',
        highScoreTip: 'Give a quick counterexample where rare keyword repetition matters.'
      },
      {
        component: 'When Euclidean Equals Cosine',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Shows for L2-normalized unit vectors, $\\|u - v\\|_2^2 = 2(1 - \\cos(u, v))$, so ranking is identical!',
        highScoreTip: 'Write the identity $\\|u-v\\|_2^2 = 2 - 2u\\cdot v$ for unit vectors.'
      }
    ],
    timeManagementPlan: '0–4 min: Prove $\\vec{B}=2\\vec{A}$ for Euclidean vs Cosine | 4–9 min: Compare Jaccard vs Cosine | 9–12 min: Unit-vector identity.',
    examinerPitfalls: [
      'Forgetting that Jaccard ignores term counts completely.',
      'Missing the $\\|u-v\\|_2^2 = 2(1 - \\cos)$ equivalence after L2 normalization.'
    ],
    modelAnswerOutline: [
      'With $\\vec{B} = 2\\vec{A}$, Euclidean distance equals $\\|\\vec{A}\\|_2$ (penalizes length), while Cosine = 1.0 (angle 0°).',
      'Jaccard is unweighted set overlap; Cosine over TF-IDF weights discriminative terms.'
    ]
  },
  {
    id: 'hots-u3-10',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Document Clustering (K-Means vs. Hierarchical) on Movie Synopses',
    scenario:
      'A streaming platform clusters 5,000 movie synopses into genres using K-Means on TF-IDF vectors. Choosing $K=5$ via Inertia (Elbow) is ambiguous, and some clusters mix Sci-Fi and Action because of shared words (`"mission"`, `"fight"`). They also want a genre-subgenre hierarchy.',
    question:
      'Design a complete clustering & validation pipeline: (1) TF-IDF + SVD preprocessing, (2) Silhouette Score vs Elbow for choosing $K$, (3) Ward Agglomerative Clustering for sub-genres, and (4) cluster labeling via top TF-IDF centroids.',
    evaluationScheme: [
      {
        component: 'Sparse TF-IDF + TruncatedSVD Preprocessing',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Applies TF-IDF (`stop_words="english"`, `ngram_range=(1,2)`) + `TruncatedSVD` + `Normalizer` (spherical K-Means effect).',
        highScoreTip: 'Mention `Normalizer` after SVD so Euclidean K-Means approximates Cosine K-Means!'
      },
      {
        component: 'Choosing K: Silhouette Score vs Elbow',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Defines Silhouette $s(i) = \\frac{b(i)-a(i)}{\\max(a(i),b(i))} \\in [-1,1]$ to measure cohesion vs separation when Inertia elbow is flat.',
        highScoreTip: 'Write the $b(i)-a(i)$ formula—instant full marks.'
      },
      {
        component: 'Hierarchical Clustering & Cluster Labeling',
        marks: 4,
        recommendedMinutes: 7,
        examinerExpectation: 'Uses Agglomerative Clustering (dendrogram) for genre->subgenre tree, and labels each cluster by inverse-transforming / sorting top centroid TF-IDF terms.',
        highScoreTip: 'Show how `centroid.argsort()[::-1][:5]` extracts human-readable cluster tags.'
      }
    ],
    timeManagementPlan: '0–4 min: TF-IDF+SVD+Normalizer | 4–8 min: Silhouette formula | 8–15 min: Hierarchical tree + centroid labeling.',
    examinerPitfalls: [
      'Using standard `KMeans` on raw unnormalized SVD vectors without L2 normalization.',
      'Not explaining how to interpret/name clusters after fitting.'
    ],
    modelAnswerOutline: [
      'Pipeline: TF-IDF -> TruncatedSVD(100) -> L2 Normalizer.',
      'Validate $K$ using Silhouette Score (`(b - a) / max(a, b)`).',
      'Use Agglomerative dendrogram for subgenres and top-5 centroid terms for automatic cluster naming.'
    ]
  },

  // ===================== UNIT 4 (10 HOTS QUESTIONS) =====================
  {
    id: 'hots-u4-01',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Semantic Analysis & Compositional vs. Non-Compositional Meaning',
    scenario:
      'A translation/NLU system parses `"kick the bucket"` literally as `[action: strike, object: pail]`, and confuses `"John gave Mary a book"` vs `"Mary gave John a book"` when using bag-of-words representations.',
    question:
      'Analyze both semantic failures—(1) non-compositional idioms vs compositional semantics, and (2) thematic/semantic roles (`Agent`, `Theme`, `Recipient`)—and explain how Predicate-Argument / Frame representations resolve them.',
    evaluationScheme: [
      {
        component: 'Compositional vs Non-Compositional Analysis',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains Frege’s Principle of Compositionality fails on idioms (`"kick the bucket"` = `"die"`), requiring multi-word expression (MWE) lexicons.',
        highScoreTip: 'Name **Principle of Compositionality** + MWE lookup.'
      },
      {
        component: 'Semantic / Thematic Roles Mapping',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Maps `"John gave Mary a book"` -> `give(Agent=John, Recipient=Mary, Theme=book)` vs swapped roles for `"Mary gave John a book"`.',
        highScoreTip: 'Write the explicit predicate-argument frame `give(Agent=..., Recipient=..., Theme=...)`!'
      },
      {
        component: 'Integration into NLU Pipeline',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Places MWE detector before syntactic/semantic role labeling (SRL) so idioms map to a single predicate.',
        highScoreTip: 'Show MWE merge -> SRL role assignment.'
      }
    ],
    timeManagementPlan: '0–3 min: Idiom vs compositionality | 3–8 min: Predicate-argument & thematic roles (4 marks!) | 8–12 min: Pipeline integration.',
    examinerPitfalls: [
      'Confusing syntactic subject/object with semantic roles (`Agent`/`Patient` flip in passive voice!).',
      'Ignoring MWE detection for idioms.'
    ],
    modelAnswerOutline: [
      'Idioms violate compositionality and must be detected as MWEs.',
      'Semantic Role Labeling distinguishes `Agent` vs `Recipient` in `give(Agent, Recipient, Theme)`, which BoW loses.'
    ]
  },
  {
    id: 'hots-u4-02',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'WordNet Wu-Palmer vs. Path Similarity in Semantic Search',
    scenario:
      'A semantic search engine uses WordNet `path_similarity` to rank candidate answers. Shallow generic concepts like `entity` vs `abstraction` get penalized less than deep specific concepts (`poodle` vs `collie`) that are 12 levels deep if path lengths are equal, or vice versa.',
    question:
      'Compare `path_similarity` ($\\frac{1}{d+1}$) and **Wu-Palmer similarity** ($\\frac{2 \\cdot \\text{depth}(\\text{LCH})}{\\text{depth}(s_1) + \\text{depth}(s_2)}$) mathematically, and compute both on a concrete tree example.',
    evaluationScheme: [
      {
        component: 'Mathematical Comparison (Path vs Wu-Palmer)',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains `path_similarity` uses raw edge distance $d$ ignoring taxonomy depth, whereas Wu-Palmer normalizes LCH depth relative to node depths.',
        highScoreTip: 'Write both exact formulas side by side.'
      },
      {
        component: 'Worked Tree Computation',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Given a tree (e.g., `entity(1) -> animal(2) -> mammal(3) -> canine(4) -> dog(5), wolf(5)`), computes `d=2 -> path=1/3=0.333`, `wup = 2*4 / (5+5) = 0.80`.',
        highScoreTip: 'Pick a symmetric pair at depth 5 with LCH at depth 4—numbers come out super clean!'
      },
      {
        component: 'Search Engine Recommendation',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Recommends Wu-Palmer (or Lin/Resnik IC) for fine-grained domain matching because it rewards deep shared ancestors.',
        highScoreTip: 'Connect deep shared LCH = high semantic specificity.'
      }
    ],
    timeManagementPlan: '0–4 min: Compare formulas | 4–9 min: Compute clean numeric example | 9–12 min: Recommend for search.',
    examinerPitfalls: [
      'Using 0-indexed depth where `depth(root) = 0` without adjusting `wup` (causes `0/0` at root!).',
      'Forgetting `+ 1` in `1 / (d + 1)`.'
    ],
    modelAnswerOutline: [
      '`path_sim = 1/(d+1)` ignores hierarchy depth; `wup = 2*depth(LCH)/(depth(s1)+depth(s2))` rewards deep shared ancestors.',
      'For `dog` and `wolf` at depth 5 with LCH `canine` at depth 4: `path=0.333`, `wup=0.80`.'
    ]
  },
  {
    id: 'hots-u4-03',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Word Sense Disambiguation: Supervised vs. Knowledge-Based (Lesk)',
    scenario:
      'A financial news parser must disambiguate `"interest"` (`financial_rate` vs `curiosity` vs `stake_share`) and `"plant"` (`factory` vs `botanical`). Annotated training data exists for `"interest"` (500 labeled sentences), but ZERO labeled examples exist for `"plant"`.',
    question:
      'Analyze why Supervised WSD works for `"interest"` yet cannot generalize to `"plant"`, and design a hybrid WSD strategy combining Supervised Classification + Extended Lesk + MFS fallback.',
    evaluationScheme: [
      {
        component: 'Knowledge-Acquisition Bottleneck Analysis',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains Supervised WSD trains a dedicated classifier per target word; it has 0% coverage on unseen polysemous words like `"plant"`.',
        highScoreTip: 'Use the exact phrase **word-expert / knowledge-acquisition bottleneck**.'
      },
      {
        component: 'Supervised WSD Features for "interest"',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Specifies collocation features (`prev_word`, `next_word`, `prev_pos`) and bag-of-words context window (`±5` words).',
        highScoreTip: 'Contrast local collocations (`"interest rate"`) vs broad topical words (`"bank"`, `"loan"`).'
      },
      {
        component: 'Hybrid WSD Routing Architecture',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Routes words with labeled data to Supervised classifier, unseen words to Extended Lesk (gloss + hypernym/example overlap), and 0-overlap ties to MFS.',
        highScoreTip: 'Draw a 3-tier fallback decision tree!'
      }
    ],
    timeManagementPlan: '0–3 min: Diagnose per-word bottleneck | 3–7 min: Collocation + BoW features | 7–12 min: 3-tier hybrid WSD router.',
    examinerPitfalls: [
      'Assuming one supervised WSD model trained on `"interest"` can predict senses of `"plant"`.',
      'Omitting MFS fallback when Lesk overlap is 0.'
    ],
    modelAnswerOutline: [
      'Supervised WSD is per-lemma (fails on `"plant"` without labels).',
      'Use Supervised (collocation + context BoW) when labeled data exists; Extended Lesk + MFS fallback for zero-shot words.'
    ]
  },
  {
    id: 'hots-u4-04',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'BIO Tagging & Span-Level Evaluation in Named Entity Recognition (NER)',
    scenario:
      'An NER model tags `"Apple Inc. acquired Beats in Los Angeles"`. Gold BIO tags are `[B-ORG, I-ORG, O, B-ORG, O, B-LOC, I-LOC]`. Model X predicts `[B-ORG, O, O, B-ORG, O, B-LOC, I-LOC]` (splitting `"Apple Inc."` and dropping `"Inc."`). Token-level accuracy is `6/7 = 85.7%`, making Model X look good.',
    question:
      'Explain why token-level accuracy overstates NER performance, compute **strict entity-span Precision, Recall, and F1** for Model X, and design a Viterbi/CRF transition constraint that prevents illegal `O -> I-ORG` transitions.',
    evaluationScheme: [
      {
        component: 'Token Accuracy Flaw vs Span-Level F1',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains `"O"` tags dominate text (~85%+), inflating token accuracy; strict NER requires exact `(start, end, type)` span match.',
        highScoreTip: 'State clearly: partial entity overlap counts as BOTH 1 FP and 1 FN in strict CoNLL F1!'
      },
      {
        component: 'Exact Span Precision, Recall & F1 Calculation',
        marks: 4,
        recommendedMinutes: 6,
        examinerExpectation: 'Gold spans (3): `(Apple Inc., ORG)`, `(Beats, ORG)`, `(Los Angeles, LOC)`. Pred spans (3): `(Apple, ORG)`, `(Beats, ORG)`, `(Los Angeles, LOC)`. TP=2 (`Beats`, `Los Angeles`), FP=1 (`Apple`), FN=1 (`Apple Inc.`). P=2/3=0.667, R=2/3=0.667, F1=0.667.',
        highScoreTip: 'List Gold spans and Predicted spans explicitly before counting TP/FP/FN!'
      },
      {
        component: 'BIO Transition Constraints (CRF / Viterbi)',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Sets transition score `O -> I-X = -inf` and `B-ORG -> I-LOC = -inf` so illegal BIO sequences are impossible.',
        highScoreTip: 'Give both illegal transitions: `O -> I-X` and `B-X -> I-Y` ($X \\ne Y$).'
      }
    ],
    timeManagementPlan: '0–4 min: Critique token accuracy | 4–10 min: Compute exact span P/R/F1 (4 marks!) | 10–15 min: Specify BIO transition constraints.',
    examinerPitfalls: [
      'Giving half-credit for `"Apple"` matching `"Apple Inc."` in strict CoNLL evaluation (it is 0 match: 1 FP + 1 FN).',
      'Forgetting cross-type `B-ORG -> I-LOC` is also illegal.'
    ],
    modelAnswerOutline: [
      'Token accuracy is inflated by majority `O` tags.',
      'Gold=3 spans, Pred=3 spans, TP=2, FP=1, FN=1 -> Span P=R=F1 = 66.7% (vs 85.7% token acc).',
      'CRF/Viterbi forbids `O -> I-X` and `B-X -> I-Y` transitions.'
    ]
  },
  {
    id: 'hots-u4-05',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Analysing Semantic Representation: Sparse TF-IDF vs. Dense Embeddings',
    scenario:
      'A semantic FAQ matcher compares user query `"laptop battery drains fast"` against FAQ `"notebook power depletes quickly"`. Sparse TF-IDF gives `Cosine = 0.0` (zero shared words), whereas a 300-dim dense embedding model gives `Cosine = 0.84`.',
    question:
      'Analyze the structural difference between **localist/sparse (one-hot/TF-IDF)** and **distributed/dense (Word2Vec/GloVe/contextual)** semantic representations, and explain vector-arithmetic analogies (`king - man + woman ≈ queen`).',
    evaluationScheme: [
      {
        component: 'Sparse vs Dense Representation Analysis',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Contrasts orthogonal $|V|$-dim sparse vectors (no notion of synonym similarity -> dot product 0) vs low-dim ($d \\approx 100..768$) dense vectors learned from distributional contexts.',
        highScoreTip: 'Mention **orthogonality of one-hot vectors** explicitly.'
      },
      {
        component: 'Distributional Hypothesis & Vector Arithmetic',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains words in similar contexts map to nearby directions, encoding relational offsets (`v(king) - v(man) + v(woman) ≈ v(queen)`).',
        highScoreTip: 'Note that **cosine similarity** (angle) matters, not raw vector norm.'
      },
      {
        component: 'Static vs Contextual Embedding Caveat',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes static Word2Vec assigns one vector to `"bank"` (conflating senses), whereas contextual models (BERT) condition on sentence context.',
        highScoreTip: '1 crisp sentence on polysemy in static embeddings earns full 2/2.'
      }
    ],
    timeManagementPlan: '0–4 min: Contrast sparse vs dense | 4–9 min: Distributional hypothesis & analogy math | 9–12 min: Static vs contextual caveat.',
    examinerPitfalls: [
      'Saying dense embeddings have "smaller vocabulary"—vocabulary is the same, *vector dimension* $d \\ll |V|$ is smaller!',
      'Missing the polysemy limitation of static embeddings.'
    ],
    modelAnswerOutline: [
      'Sparse vectors are orthogonal (`laptop · notebook = 0`); dense embeddings encode distributional similarity in $d$-dim space.',
      'Linear relational structure supports analogies (`king - man + woman ≈ queen`).',
      'Static embeddings conflate polysemous senses; contextual embeddings resolve them per sentence.'
    ]
  },
  {
    id: 'hots-u4-06',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Sentiment Analysis Under Negation, Contrast ("but") & Sarcasm',
    scenario:
      'A lexicon-based sentiment scorer sums VADER/SentiWordNet word polarities. It misclassifies three reviews: (1) `"The camera is not bad at all"`, (2) `"Great battery life, but the screen is terrible"`, and (3) `"Oh great, another 2-hour crash—just what I needed!"`',
    question:
      'Evaluate why additive lexicon scoring fails on each review, and design an enhanced **clause- & scope-aware sentiment architecture** handling negation, discourse contrast (`"but"`), and sarcasm cues.',
    evaluationScheme: [
      {
        component: 'Diagnosis of 3 Failure Modes',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: '(1) Negation + litotes (`not bad` -> mildly positive, not `-1 * -1`), (2) Discourse contrast (`but` weights post-`but` clause higher), (3) Sarcasm (positive words `"great"` + negative event `"crash"`).',
        highScoreTip: 'Address all 3 reviews in 1 crisp line each.'
      },
      {
        component: 'Scope- & Clause-Aware Scoring Rules',
        marks: 5,
        recommendedMinutes: 6,
        examinerExpectation: 'Implements: (a) negation scope window until punctuation (`not` scales/shifts polarity by `-0.74` rather than naive `-1`), (b) `but`-clause weighting (pre-`but` × 0.5, post-`but` × 1.5), (c) contrast/incongruity flag.',
        highScoreTip: 'Show the exact `0.5 / 1.5` clause weighting around `"but"`—examiners love concrete heuristics!'
      },
      {
        component: 'Aspect-Based Sentiment Extension',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes Review (2) is actually mixed: `battery: +POS`, `screen: -NEG`, motivating Aspect-Based Sentiment Analysis (ABSA).',
        highScoreTip: 'Mention ABSA `(aspect, polarity)` pairs.'
      }
    ],
    timeManagementPlan: '0–3 min: Diagnose 3 reviews | 3–9 min: Design negation + `but` + sarcasm rules (5 marks!) | 9–12 min: Add ABSA insight.',
    examinerPitfalls: [
      'Using naive `-1 * polarity` for `"not great"` (turns `+0.8` into `-0.8` instead of slightly negative/neutral).',
      'Averaging `"Great battery"` and `"terrible screen"` to `0.0` Neutral without weighting `"but"`.'
    ],
    modelAnswerOutline: [
      'Negation shifts polarity within clause scope; `"but"` prioritizes the second clause (`0.5 * pre + 1.5 * post`).',
      'Sarcasm requires detecting sentiment incongruity (`positive_word` + `negative_event`/`!`).',
      'ABSA outputs `{battery: Positive, screen: Negative}` instead of collapsing to Neutral.'
    ]
  },
  {
    id: 'hots-u4-07',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Aspect-Based Sentiment & NER Pipeline for E-Commerce Reviews',
    scenario:
      'An electronics marketplace receives 50,000 reviews daily like: `"Samsung Galaxy S25 has an amazing OLED display, though the Snapdragon chip heats up during gaming."` Management wants structured dashboards per brand, model, and component.',
    question:
      'Design an end-to-end **NER + Aspect-Based Sentiment Analysis (ABSA)** pipeline: (1) Entity/Aspect extraction, (2) Dependency/window linking between aspects and opinion words, and (3) Aggregation into a brand-aspect dashboard.',
    evaluationScheme: [
      {
        component: 'Entity & Aspect Extraction Stage',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Uses NER for `ORG/PRODUCT` (`Samsung`, `Galaxy S25`) and noun-phrase/lexicon chunking for aspects (`OLED display`, `chip`).',
        highScoreTip: 'Distinguish **Named Entities** (Brand/Model) from **Product Aspects** (display, chip).'
      },
      {
        component: 'Aspect-Opinion Linking',
        marks: 4,
        recommendedMinutes: 6,
        examinerExpectation: 'Links `"amazing" -> "OLED display"` (+POS) and `"heats up" -> "chip"` (-NEG) using dependency `amod`/`nsubj` arcs or clause-bounded proximity.',
        highScoreTip: 'Show why clause splitting at `"though"` prevents `"amazing"` from leaking onto `"chip"`!'
      },
      {
        component: 'Dashboard Aggregation & Edge Cases',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Aggregates `(Brand, Aspect) -> mean_sentiment, count` and handles implicit aspects (`"too heavy"` -> `weight`).',
        highScoreTip: 'Give 1 implicit-aspect example (`"pricey"` -> `price`).'
      }
    ],
    timeManagementPlan: '0–4 min: NER + Aspect extraction | 4–10 min: Clause-bounded linking (4 marks!) | 10–15 min: Aggregation & implicit aspects.',
    examinerPitfalls: [
      'Running document-level sentiment instead of aspect-level linking.',
      'Letting opinion words cross `"though"` / `"but"` clause boundaries.'
    ],
    modelAnswerOutline: [
      '1. Extract `ORG/PRODUCT` via NER and `ASPECT` via NP chunking.',
      '2. Split on discourse connectives (`though`, `but`) and link opinion adjectives/verbs to nearest/dependency-linked aspect.',
      '3. Aggregate `(Galaxy S25, display: +1, thermal: -1)`.'
    ]
  },
  {
    id: 'hots-u4-08',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Cross-Lingual & Code-Mixed Sentiment + NER Challenges',
    scenario:
      'An Indian food-delivery app receives Hinglish reviews: `"Delivery bahut late tha, par biryani mast thi! #BestFood"`. Standard English NLTK sentiment + English NER fail completely because `"bahut"`, `"par"`, `"mast"` are OOV and `"biryani"` is unseen.',
    question:
      'Analyze the three linguistic challenges in code-mixed NLP (OOV Romanized tokens, switched negation/contrast markers like `"par"` = `"but"`, spelling variations `"bhut"/"bahut"`), and design a pragmatic preprocessing + lexicon-mapping pipeline.',
    evaluationScheme: [
      {
        component: '3 Code-Mixed Challenges Diagnosed',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Identifies: (1) Romanized OOV words, (2) non-English discourse markers (`"par"` = `"but"`, `"nahi"` = `"not"`), (3) non-standard transliteration spelling (`bahut`/`bhut`).',
        highScoreTip: 'Map the exact scenario tokens: `par -> but`, `mast -> great`, `bahut -> very`.'
      },
      {
        component: 'Code-Mixed Normalization & Lexicon Pipeline',
        marks: 5,
        recommendedMinutes: 6,
        examinerExpectation: 'Designs: (a) spelling/elongation normalization, (b) bilingual slang/negation/contrast map (`nahi->not`, `par->but`, `mast->+2`), (c) character n-gram / subword classifier.',
        highScoreTip: 'Spend 6 minutes here (5/10 marks!): show how mapping `"par"` restores `but`-clause weighting!'
      },
      {
        component: 'Evaluation & Data Collection Strategy',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Proposes stratified test set across English, Romanized Hindi, and Code-Mixed slices.',
        highScoreTip: 'Mention slicing metrics by language mix so English doesn’t hide Hinglish errors.'
      }
    ],
    timeManagementPlan: '0–3 min: Diagnose 3 code-mixed issues | 3–9 min: Design normalization + bilingual map (5 marks!) | 9–12 min: Sliced evaluation.',
    examinerPitfalls: [
      'Suggesting "translate the whole review to English first" without noting translators often fail on Romanized slang (`"mast"`).',
      'Ignoring non-English negation/contrast words (`"nahi"`, `"par"`).'
    ],
    modelAnswerOutline: [
      'Code-mixed text breaks English lexicons via Romanized OOV, transliteration variants, and Hindi discourse markers (`par`, `nahi`).',
      'Pipeline: Elongation/transliteration norm -> Bilingual negation/contrast/polarity lexicon -> Clause-aware scorer + subword features.'
    ]
  },
  {
    id: 'hots-u4-09',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Evaluating Ethical Bias & Spurious Correlations in Sentiment & NER',
    scenario:
      'An automated resume screener + sentiment model gives lower scores to resumes containing certain regional names or clubs, and an NER model trained on US news fails to recognize `"Bengaluru"` (`LOC`) or `"Ananya"` (`PER`), tagging them as `O` or `ORG`.',
    question:
      'Evaluate how **representation bias** in training corpora causes both NER under-recognition and spurious sentiment associations, and propose 3 concrete auditing & mitigation steps.',
    evaluationScheme: [
      {
        component: 'Root-Cause Analysis (Corpus Representation Bias)',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains NER relies on lexical priors & capitalization; unseen regional names lack prior support, while imbalanced sentiment training learns spurious correlations with demographic names.',
        highScoreTip: 'Use the term **spurious correlation** vs true semantic signal.'
      },
      {
        component: '3 Concrete Auditing & Mitigation Steps',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Proposes: (1) Counterfactual name-swapping audit (swap `"John"` <-> `"Ananya"` and check score invariance), (2) PII/name masking before sentiment/scoring, (3) Diverse geographic data augmentation for NER.',
        highScoreTip: 'Counterfactual testing is concrete, testable, and scores top marks.'
      },
      {
        component: 'Context vs Lexical Features in NER',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes weighting contextual cues (`"in <LOC>"`, `"Ms. <PER>"`) over memorized name lists improves generalization.',
        highScoreTip: 'Give 1 context-template example (`"in Bengaluru"`).'
      }
    ],
    timeManagementPlan: '0–4 min: Analyze representation bias | 4–9 min: Detail 3 mitigation steps | 9–12 min: Contextual NER generalization.',
    examinerPitfalls: [
      'Giving vague ethical statements without technical mechanisms (like name-swapping audits or masking).',
      'Confusing NER entity-recognition failure with sentiment bias.'
    ],
    modelAnswerOutline: [
      'Western-centric training corpora under-represent regional entities and encode spurious demographic correlations.',
      'Mitigate via (1) name masking in scoring, (2) counterfactual perturbation audits, (3) diverse NER augmentation + context-heavy features.'
    ]
  },
  {
    id: 'hots-u4-10',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Capstone Unit 4 Design: Unified Semantic Triage & Analytics Engine',
    scenario:
      'A smart-city grievance portal receives citizen complaints: `"Water supply in Indiranagar has been dead since Monday! Great job BBMP, really impressive."` The system must (1) extract Location & Organization (`NER`), (2) disambiguate ambiguous words (`WSD`), and (3) detect urgent negative/sarcastic sentiment (`ABSA`).',
    question:
      'Architect a unified 4-stage semantic pipeline integrating NER, WordNet/Lesk WSD, and sarcasm-aware Sentiment Analysis. Specify inputs, outputs, failure handoffs, and evaluation metrics for each stage.',
    evaluationScheme: [
      {
        component: 'End-to-End 4-Stage Architecture & Data Flow',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Defines clean IPO flow: Preprocess/Tokenize -> NER (`Indiranagar:LOC`, `BBMP:ORG`) -> WSD (`supply`, `dead`) -> Sarcasm/Urgency Sentiment (`URGENT_NEG`).',
        highScoreTip: 'Draw a clean 4-stage pipeline diagram with exact JSON-like output fields!'
      },
      {
        component: 'Cross-Stage Interaction & Sarcasm Handling',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Shows how `"dead"` (WSD: non-functioning) + `"Great job"` (positive idiom) triggers an incongruity sarcasm detector -> `NEGATIVE / HIGH_URGENCY`.',
        highScoreTip: 'Explicitly trace `"water supply ... dead" + "Great job"` incongruity!'
      },
      {
        component: 'Per-Stage Evaluation Metrics',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Specifies: NER -> Strict Span F1; WSD -> Sense Accuracy; Sentiment/Urgency -> Macro-F1 (handles urgent class imbalance).',
        highScoreTip: 'Match the right metric to each stage (Span F1, Sense Acc, Macro-F1) in a 3-line summary.'
      }
    ],
    timeManagementPlan: '0–5 min: Architecture & IPO flow | 5–10 min: Cross-stage sarcasm trace | 10–15 min: Stage-wise evaluation metrics.',
    examinerPitfalls: [
      'Treating NER, WSD, and Sentiment as disconnected boxes without showing how WSD/NER feed Sentiment.',
      'Using Accuracy instead of Macro-F1 for imbalanced urgent complaints.'
    ],
    modelAnswerOutline: [
      'Pipeline: Clean/Tokenize -> BIO NER (`LOC=Indiranagar, ORG=BBMP`) -> WSD (`dead=inoperative`) -> Clause/Incongruity Sentiment (`NEGATIVE, URGENT`).',
      'Metrics: Strict Span F1 (NER), Sense Accuracy (WSD), Macro-F1 (Urgency/Sentiment).'
    ]
  }
];
