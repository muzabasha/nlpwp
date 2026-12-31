import type { TopicActivity } from '@/types/nlp';

export const unit3ActivitiesByTopicId: Record<string, TopicActivity[]> = {
  "u3-01": [
    {
      level: 1,
      title: "Extractive vs. Abstractive Summarization & OpenIE Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts extractive sentence selection with abstractive generation and demonstrates Open Information Extraction `(Subject, Relation, Object)` triples.",
      points: [
        "Project a 4-sentence news paragraph and compare an extractive 2-sentence summary vs an abstractive 1-sentence paraphrase.",
        "Highlight the trade-off: extractive = 0 factual hallucination but possible dangling pronouns; abstractive = fluent but hallucination risk.",
        "Extract `(Subject, Relation, Object)` triples from `'Google acquired DeepMind in 2014'` -> `('Google', 'acquired', 'DeepMind')`.",
        "Discuss why medical/legal systems prefer extractive or verified hybrid pipelines."
      ],
      communicationPrompt: "Tell your neighbor in 20 seconds why extractive summarization cannot invent a wrong number (`500 mg` vs `50 mg`), whereas abstractive summarization can.",
      solution: {
        summary: "Extractive summarization copies verbatim source spans (high faithfulness); IE turns unstructured prose into structured `(S, R, O)` knowledge triples.",
        technicalSteps: [
          "Score sentences by keyword overlap/TF-IDF and select top-k in original order.",
          "Extract `(NP, VP, NP)` triples via regex/POS patterns."
        ],
        codeOrWorkedExample: `sent = "Google acquired DeepMind in 2014."
# Toy triple extraction
parts = sent.rstrip(".").split()
triple = (parts[0], parts[1], parts[2])
print("Extracted IE Triple:", triple)`,
        language: "python",
        expectedOutput: `Extracted IE Triple: ('Google', 'acquired', 'DeepMind')`,
        keyTakeaway: "Choose extractive summarization when factual grounding is non-negotiable."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Sentence-Score Extractive Summarizer",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a frequency-based extractive summarizer and test preserving original sentence order vs score order.",
      points: [
        "Compute non-stopword word frequencies across a 4-sentence paragraph.",
        "Score each sentence as `sum(freq[w]) / len(words)` (length-normalized).",
        "Pairs verify why sorting top-2 by score first, then re-sorting by original sentence index preserves narrative flow.",
        "Test what happens without length normalization (long sentences always win!)."
      ],
      communicationPrompt: "Explain to your partner why dividing sentence score by `len(words)` prevents long, rambling sentences from dominating.",
      solution: {
        summary: "Length-normalized word-frequency scoring + original-order reconstruction yields clean, coherent extractive summaries.",
        technicalSteps: [
          "Count content words.",
          "Score sentences normalized by token count.",
          "Pick top-k indices and sort indices ascending."
        ],
        codeOrWorkedExample: `from collections import Counter
STOP = {"the", "is", "a", "in", "and", "to"}
sents = [
    "NLP helps computers understand human language.",
    "It powers search engines and chatbots.",
    "Today is a sunny day.",
    "Language models summarize long reports quickly."
]
freq = Counter(w.lower().strip(".") for s in sents for w in s.split() if w.lower() not in STOP)
scored = sorted(((sum(freq[w.lower().strip(".")] for w in s.split()) / len(s.split()), i, s) for i, s in enumerate(sents)), reverse=True)
top2 = sorted(scored[:2], key=lambda x: x[1])
for _, i, s in top2:
    print(f"[{i}] {s}")`,
        language: "python",
        expectedOutput: `[0] NLP helps computers understand human language.
[1] It powers search engines and chatbots.`,
        keyTakeaway: "Always restore original sentence order after selecting top-scoring extractive sentences."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Dangling Anaphora & IE Relation Audit",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs spot dangling pronouns in an extractive summary and propose a pre-extraction resolution rule.",
      points: [
        "Given S0: `'Dr. Rao published a paper.'`, S1: `'She tested it on 5 corpora.'`, S2: `'The weather was warm.'`.",
        "Suppose S1 scores highest and gets extracted alone: `'She tested it on 5 corpora.'`",
        "Identify the two dangling pronouns (`She`, `it`) and trace their antecedents in S0.",
        "Present a 2-step rule to another pair for resolving pronouns before summarization."
      ],
      communicationPrompt: "Explain to peers why dangling anaphora is the #1 coherence failure in extractive summarization.",
      solution: {
        summary: "Extracting a sentence without its antecedent breaks readability; resolving pronouns or including lead context fixes it.",
        technicalSteps: [
          "Replace `She -> Dr. Rao` and `it -> the paper` before or during extraction."
        ],
        codeOrWorkedExample: `s1 = "She tested it on 5 corpora."
resolved = s1.replace("She", "Dr. Rao").replace(" it ", " the paper ")
print("Resolved:", resolved)`,
        language: "python",
        expectedOutput: `Resolved: Dr. Rao tested the paper on 5 corpora.`,
        keyTakeaway: "Coreference resolution before extraction eliminates dangling pronouns."
      }
    },
    {
      level: 4,
      title: "News-Article Triple & Summary Extractor",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students summarize a 5-sentence article and extract 3 `(Entity, Verb, Object)` facts, comparing extractive vs manual summary.",
      points: [
        "Pick a 5-sentence news snippet.",
        "Run your length-normalized extractive scorer to pick 2 sentences.",
        "Manually list 3 `(Subject, Relation, Object)` triples.",
        "Share with a peer whether the 2-sentence summary captured all 3 key facts."
      ],
      communicationPrompt: "Write 2 sentences comparing factual completeness of your extractive summary vs manual triples.",
      solution: {
        summary: "Combining extractive summaries with structured triples provides both readable prose and database-ready facts.",
        technicalSteps: [
          "Score sentences, select top-2, and verify triple coverage."
        ],
        codeOrWorkedExample: `triples = [("ISRO", "launched", "satellite"), ("Team", "verified", "telemetry")]
print("Fact coverage:", len(triples), "triples extracted")`,
        language: "python",
        expectedOutput: `Fact coverage: 2 triples extracted`,
        keyTakeaway: "IE triples complement summaries by indexing structured facts."
      }
    }
  ],
  "u3-02": [
    {
      level: 1,
      title: "Document-Term Feature Matrix: BoW vs. TF-IDF & L2 Norm Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher constructs a Document-Term Matrix by hand, applies IDF to suppress common words, and L2-normalizes rows.",
      points: [
        "Build a 3-doc × 4-term matrix for `['nlp', 'python', 'the', 'svd']`.",
        "Show `'the'` appears in all 3 docs (`df=3 -> idf=log(3/3)=0`), zeroing out uninformative words!",
        "Demonstrate L2 row normalization `v / ||v||_2` so a 10x repeated document has the same unit vector.",
        "Highlight sparsity: real corpora have 99%+ zeros, requiring sparse CSR matrices."
      ],
      communicationPrompt: "Explain to your neighbor why `idf(t) = log(N / df(t))` gives `0` for words appearing in every document.",
      solution: {
        summary: "TF-IDF down-weights ubiquitous terms via IDF, and L2 normalization removes document-length bias.",
        technicalSteps: [
          "Compute `tf(t, d) * log(N / df(t))`.",
          "Divide each document vector by its Euclidean norm `||v||_2`."
        ],
        codeOrWorkedExample: `import math
N = 3
for term, df in [("the", 3), ("svd", 1)]:
    idf = math.log10(N / df)
    print(f"term={term:<4} df={df} -> idf={idf:.3f}")`,
        language: "python",
        expectedOutput: `term=the  df=3 -> idf=0.000
term=svd  df=1 -> idf=0.477`,
        keyTakeaway: "IDF suppresses ubiquitous words while L2 normalization ensures length-fair comparisons."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Building a Pure-Python TF-IDF Matrix",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compute smoothed TF-IDF vectors for 3 mini-documents and verify L2 unit norms (`sum(x^2) == 1.0`).",
      points: [
        "Start with `docs = ['nlp uses python', 'python is fast', 'nlp models text']`.",
        "Compute `df` for each term and smoothed `idf = math.log((N + 1) / (df + 1)) + 1`.",
        "Normalize each document vector `v` by `math.sqrt(sum(x*x for x in v))`.",
        "Pairs check `assert abs(sum(x*x for x in v_norm) - 1.0) < 1e-6`."
      ],
      communicationPrompt: "Tell your partner why smoothed `+1` in IDF prevents division-by-zero on unseen query terms.",
      solution: {
        summary: "Smoothed IDF + L2 normalization produces stable unit vectors ready for cosine similarity via simple dot product.",
        technicalSteps: [
          "Build sorted vocabulary.",
          "Compute `tf * idf` and divide by L2 norm."
        ],
        codeOrWorkedExample: `import math
docs = ["nlp uses python", "python is fast", "nlp models text"]
vocab = sorted({w for d in docs for w in d.split()})
N = len(docs)
df = {t: sum(1 for d in docs if t in d.split()) for t in vocab}
idf = {t: math.log((N + 1) / (df[t] + 1)) + 1 for t in vocab}

for i, d in enumerate(docs):
    toks = d.split()
    vec = [toks.count(t) * idf[t] for t in vocab]
    norm = math.sqrt(sum(x*x for x in vec))
    u = [round(x / norm, 3) for x in vec]
    print(f"Doc {i} L2-norm check:", round(sum(x*x for x in u), 2))`,
        language: "python",
        expectedOutput: `Doc 0 L2-norm check: 1.0
Doc 1 L2-norm check: 1.0
Doc 2 L2-norm check: 1.0`,
        keyTakeaway: "Once rows are L2-normalized, Cosine Similarity is simply the dot product."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Sparse Storage vs. Dense Memory Audit",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs calculate the RAM difference between a dense float64 matrix and a sparse CSR matrix for 10,000 docs × 50,000 terms.",
      points: [
        "Calculate dense size: `10,000 * 50,000 * 8 bytes` = 4 GB!",
        "Suppose each doc has 100 unique words (`10,000 * 100 = 1,000,000` non-zeros).",
        "Calculate sparse CSR size (~12 bytes per non-zero = ~12 MB vs 4,000 MB).",
        "Discuss in pairs why running `.toarray()` on a large TF-IDF matrix crashes Colab RAM."
      ],
      communicationPrompt: "Explain to another pair in 20 seconds why `scipy.sparse` CSR matrices are mandatory for NLP feature matrices.",
      solution: {
        summary: "Text matrices are >99% zeros; sparse CSR representation cuts memory by 300x+.",
        technicalSteps: [
          "Compare `rows * cols * 8` vs `nnz * 12` bytes."
        ],
        codeOrWorkedExample: `dense_mb = (10_000 * 50_000 * 8) / (1024**2)
sparse_mb = (10_000 * 100 * 12) / (1024**2)
print(f"Dense: {dense_mb:.1f} MB vs Sparse CSR: {sparse_mb:.1f} MB")`,
        language: "python",
        expectedOutput: `Dense: 3814.7 MB vs Sparse CSR: 11.4 MB`,
        keyTakeaway: "Never call `.toarray()` on large TF-IDF matrices."
      }
    },
    {
      level: 4,
      title: "N-Gram Feature Matrix Inspector",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students compare unigram vs `(1,2)`-gram feature matrix column counts on a 5-document mini-corpus.",
      points: [
        "Take 5 sentences and build both unigram vocabulary and `(1,2)`-gram vocabulary.",
        "Measure how many columns `(1,2)`-grams add.",
        "Identify 2 meaningful bigrams (`'not good'`, `'machine learning'`) captured only by `(1,2)`-grams.",
        "Share your findings with a classmate."
      ],
      communicationPrompt: "Write 2 sentences explaining the trade-off between adding bigrams (preserves phrases) and vocabulary growth.",
      solution: {
        summary: "Adding bigrams captures negation and collocations at the cost of a much larger, sparser feature matrix.",
        technicalSteps: [
          "Extract unigrams + bigrams and compare `len(vocab)`."
        ],
        codeOrWorkedExample: `docs = ["machine learning is not hard", "deep learning is fun"]
uni = {w for d in docs for w in d.split()}
bi = {(w1, w2) for d in docs for w1, w2 in zip(d.split()[:-1], d.split()[1:])}
print(f"Unigrams={len(uni)}, Bigrams={len(bi)}, Total={len(uni)+len(bi)}")`,
        language: "python",
        expectedOutput: `Unigrams=8, Bigrams=7, Total=15`,
        keyTakeaway: "Bigrams capture local phrases (`not hard`, `machine learning`) that unigrams miss."
      }
    }
  ],
  "u3-03": [
    {
      level: 1,
      title: "Truncated SVD (LSA) & Synonymy Recovery Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher explains $A \\approx U_k \\Sigma_k V_k^T$ on a Term-Document matrix and shows how rank-$k$ projection connects `'car'` and `'automobile'`.",
      points: [
        "Write $A_{m \\times n} \\approx U_k \\Sigma_k V_k^T$ and label: $U_k$ (Term-to-Concept), $\\Sigma_k$ (Concept Weights), $V_k^T$ (Concept-to-Doc).",
        "Show why `'car road driver'` and `'automobile road driver'` have 0 direct car-automobile overlap yet co-occur with `'road'` and `'driver'`.",
        "Explain how keeping top-$k$ singular values filters noise and merges synonymous dimensions.",
        "Discuss choosing $k$ via cumulative explained variance."
      ],
      communicationPrompt: "Tell your neighbor what the rows of $U_k$ and columns of $V_k^T$ represent.",
      solution: {
        summary: "Truncated SVD compresses sparse term-document matrices into $k$ orthogonal latent semantic concepts.",
        technicalSteps: [
          "Factorize $A$ into $U_k \\Sigma_k V_k^T$.",
          "Use $U_k \\Sigma_k$ for term similarity and $\\Sigma_k V_k^T$ for document similarity."
        ],
        codeOrWorkedExample: `# Conceptual dimension check
m_terms, n_docs, k = 5000, 1000, 50
print(f"A: {m_terms}x{n_docs} -> U_k: {m_terms}x{k}, Sigma_k: {k}x{k}, V_k^T: {k}x{n_docs}")`,
        language: "python",
        expectedOutput: `A: 5000x1000 -> U_k: 5000x50, Sigma_k: 50x50, V_k^T: 50x1000`,
        keyTakeaway: "SVD discovers latent topics via second-order word co-occurrence."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Explained Variance & Choosing Rank k",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compute cumulative explained variance $\\frac{\\sum_{i=1}^k \\sigma_i^2}{\\sum \\sigma_i^2}$ from singular values and pick `k`.",
      points: [
        "Given singular values `sigmas = [10.0, 6.0, 3.0, 1.0, 0.5]`.",
        "Compute energy $\\sigma_i^2$ and cumulative variance percentage for `k = 1..5`.",
        "Pairs find the smallest `k` reaching `>= 90%` variance.",
        "Discuss what happens if `k = 1` (underfitting) vs `k = 5` (no compression)."
      ],
      communicationPrompt: "Explain to your partner why singular values are squared (`sigma^2`) when computing explained variance.",
      solution: {
        summary: "Squared singular values equal eigenvalues of $A^T A$ (variance along each principal axis).",
        technicalSteps: [
          "Square each singular value, compute cumulative sum, and divide by total sum."
        ],
        codeOrWorkedExample: `sigmas = [10.0, 6.0, 3.0, 1.0, 0.5]
sq = [s*s for s in sigmas]
tot = sum(sq)
cum = 0.0
for k, val in enumerate(sq, 1):
    cum += val
    print(f"k={k}: explained={100*cum/tot:.1f}%")`,
        language: "python",
        expectedOutput: `k=1: explained=68.4%
k=2: explained=93.0%
k=3: explained=99.1%
k=4: explained=99.8%
k=5: explained=100.0%`,
        keyTakeaway: "Cumulative explained variance provides a principled criterion for selecting `k`."
      }
    },
    {
      level: 3,
      title: "Peer Lab: LSA vs. PCA on Sparse Text Matrices",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs compare `TruncatedSVD` (LSA) vs `PCA` on sparse TF-IDF matrices and explain why `PCA` breaks sparsity.",
      points: [
        "Recall that `PCA` mean-centers every column (`X - mean(X)`).",
        "Trace what happens to a 99%-zero sparse matrix when you subtract a non-zero column mean: every `0` becomes `-mean` (100% dense!).",
        "Note that `TruncatedSVD` operates directly on sparse `X` without centering.",
        "Present this memory insight to another pair."
      ],
      communicationPrompt: "Explain in 20 seconds why `TruncatedSVD` is used instead of `PCA` for sparse TF-IDF matrices.",
      solution: {
        summary: "`PCA` mean-centering destroys sparsity and causes OOM; `TruncatedSVD` preserves sparsity.",
        technicalSteps: [
          "Contrast `X - mu` (dense) vs direct SVD on sparse CSR `X`."
        ],
        codeOrWorkedExample: `print("PCA: centers X -> destroys zeros -> OOM on large vocab.")
print("TruncatedSVD: no centering -> preserves CSR sparsity -> scales to 100k+ terms.")`,
        language: "python",
        expectedOutput: `PCA: centers X -> destroys zeros -> OOM on large vocab.
TruncatedSVD: no centering -> preserves CSR sparsity -> scales to 100k+ terms.`,
        keyTakeaway: "Always use `TruncatedSVD` (not `PCA`) on sparse text matrices."
      }
    },
    {
      level: 4,
      title: "SVD Query Projection Practice",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students trace how a new unseen query vector $q$ is folded into existing LSA space without recomputing SVD.",
      points: [
        "Write the fold-in formula: $q_k = q^T U_k \\Sigma_k^{-1}$.",
        "Verify dimensions: $(1 \\times m)(m \\times k)(k \\times k) = (1 \\times k)$.",
        "Write a 3-line Python/math check explaining why folding-in avoids expensive full-matrix re-factorization.",
        "Share with a peer."
      ],
      communicationPrompt: "Explain in 2 sentences how 'folding-in' lets search engines score new queries in milliseconds.",
      solution: {
        summary: "Multiplying a new query by $U_k \\Sigma_k^{-1}$ projects it into the $k$-dim latent space in $O(k \\cdot \\text{nnz}(q))$ time.",
        technicalSteps: [
          "Project $q_k = q^T U_k \\Sigma_k^{-1}$ and compare via cosine similarity against $V_k$."
        ],
        codeOrWorkedExample: `m, k = 5000, 50
print(f"Fold-in: (1x{m}) @ ({m}x{k}) @ ({k}x{k}) -> (1x{k}) query vector")`,
        language: "python",
        expectedOutput: `Fold-in: (1x5000) @ (5000x50) @ (50x50) -> (1x50) query vector`,
        keyTakeaway: "Fold-in projection makes LSA real-time at query time."
      }
    }
  ],
  "u3-04": [
    {
      level: 1,
      title: "Graph-Based Keyphrase Extraction (TextRank) Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates building a co-occurrence graph from POS-filtered words (`NN`, `JJ`) and running PageRank/TextRank.",
      points: [
        "Explain why unigram TF-IDF breaks multi-word terms like `'singular value decomposition'`.",
        "Filter text to Nouns and Adjectives (`NN*`, `JJ*`), then link words co-occurring within window `W=3`.",
        "Show PageRank update with damping `d=0.85`: central hub words accumulate high score.",
        "Merge adjacent top-ranked words back into multi-word keyphrases."
      ],
      communicationPrompt: "Tell your neighbor why filtering to Nouns and Adjectives BEFORE building the graph improves keyphrase quality.",
      solution: {
        summary: "TextRank ranks candidate content words via graph centrality, then merges adjacent winners into multi-word keyphrases.",
        technicalSteps: [
          "POS-filter to `NN`/`JJ`.",
          "Build co-occurrence edges within window `W`.",
          "Iterate PageRank and merge adjacent top nodes."
        ],
        codeOrWorkedExample: `from collections import defaultdict

tokens = ["natural", "language", "processing", "uses", "language", "models"]
keep = {"natural", "language", "processing", "models"}
edges = defaultdict(set)
for i in range(len(tokens)):
    if tokens[i] in keep:
        for j in range(i+1, min(len(tokens), i+3)):
            if tokens[j] in keep and tokens[i] != tokens[j]:
                edges[tokens[i]].add(tokens[j])
                edges[tokens[j]].add(tokens[i])
print("Graph neighbors:", {k: sorted(v) for k, v in edges.items()})`,
        language: "python",
        expectedOutput: `Graph neighbors: {'natural': ['language', 'processing'], 'language': ['models', 'natural', 'processing'], 'processing': ['language', 'natural'], 'models': ['language']}`,
        keyTakeaway: "Hub words like `'language'` connect multiple phrases, earning top TextRank centrality."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: 3-Iteration Power-Iteration TextRank",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class run 5 iterations of TextRank (`d=0.85`) on the 4-node graph and observe score convergence.",
      points: [
        "Initialize `score[v] = 1.0` for all nodes.",
        "Update `new_score[v] = (1 - 0.85) + 0.85 * sum(score[u] / len(edges[u]) for u in edges[v])`.",
        "Pairs run 5 iterations and print sorted scores.",
        "Verify `'language'` (degree 3) ranks #1."
      ],
      communicationPrompt: "Explain to your partner what `d=0.85` (damping factor) prevents in disconnected or dangling graph nodes.",
      solution: {
        summary: "Damping `(1 - d)` ensures every node retains baseline probability and guarantees PageRank convergence.",
        technicalSteps: [
          "Iterate power updates until `max_diff < 1e-4` or fixed iterations."
        ],
        codeOrWorkedExample: `edges = {"natural": ["language", "processing"], "language": ["natural", "processing", "models"], "processing": ["natural", "language"], "models": ["language"]}
scores = {k: 1.0 for k in edges}
d = 0.85
for _ in range(10):
    scores = {v: (1 - d) + d * sum(scores[u] / len(edges[u]) for u in edges[v]) for v in edges}
for k, v in sorted(scores.items(), key=lambda x: -x[1]):
    print(f"{k:<12} -> {v:.3f}")`,
        language: "python",
        expectedOutput: `language     -> 1.441
natural      -> 0.996
processing   -> 0.996
models       -> 0.567`,
        keyTakeaway: "A few iterations of PageRank converge cleanly on small document graphs."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Multi-Word Keyphrase Merging",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs merge adjacent top-ranked keywords into multi-word phrases and deduplicate overlapping sub-phrases.",
      points: [
        "Given `tokens = ['natural', 'language', 'processing', 'for', 'models']` and `top = {'natural', 'language', 'processing'}`.",
        "Group maximal contiguous runs of `top` words -> `'natural language processing'`.",
        "Score the phrase by summing (or averaging) member node scores.",
        "Discuss in pairs: sum vs average score—which favors longer phrases?"
      ],
      communicationPrompt: "Explain to another pair why summing scores favors long phrases while averaging favors short tight phrases.",
      solution: {
        summary: "Contiguous grouping turns unigram centrality scores into fluent multi-word keyphrases.",
        technicalSteps: [
          "Scan `tokens`, accumulating runs in `top`."
        ],
        codeOrWorkedExample: `tokens = ["natural", "language", "processing", "for", "models"]
top = {"natural", "language", "processing"}
phrases, cur = [], []
for t in tokens:
    if t in top: cur.append(t)
    elif cur: phrases.append(" ".join(cur)); cur = []
if cur: phrases.append(" ".join(cur))
print("Merged keyphrases:", phrases)`,
        language: "python",
        expectedOutput: `Merged keyphrases: ['natural language processing']`,
        keyTakeaway: "Adjacent post-processing bridges single-node graph scores to multi-word keyphrases."
      }
    },
    {
      level: 4,
      title: "Window-Size Sensitivity Check",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students test co-occurrence window `W=2` vs `W=5` on a 40-word abstract and report how graph density changes.",
      points: [
        "Build co-occurrence edges on a 40-word abstract using `W=2` and `W=5`.",
        "Compare total edge count and top-5 keyphrases.",
        "Write 2 sentences explaining why overly large `W` connects unrelated concepts across clauses.",
        "Share with a peer."
      ],
      communicationPrompt: "Summarize the trade-off between `W=2` (tight syntax) and `W=5` (broader topical links).",
      solution: {
        summary: "Small windows (`W=2..3`) capture tight syntactic phrases; larger windows add noisy cross-clause edges.",
        technicalSteps: [
          "Count unique edges for `W=2` vs `W=5`."
        ],
        codeOrWorkedExample: `toks = "natural language processing extracts key phrases from technical documents efficiently".split()
for W in (2, 5):
    edges = {(toks[i], toks[j]) for i in range(len(toks)) for j in range(i+1, min(len(toks), i+W))}
    print(f"W={W} -> unique directed pairs={len(edges)}")`,
        language: "python",
        expectedOutput: `W=2 -> unique directed pairs=9
W=5 -> unique directed pairs=30`,
        keyTakeaway: "`W=2` or `W=3` is usually optimal for keyphrase extraction."
      }
    }
  ],
  "u3-05": [
    {
      level: 1,
      title: "Topic Modelling: LDA vs. NMF Intuition Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts probabilistic LDA (documents as mixtures of topics, topics as mixtures of words) vs algebraic NMF ($V \\approx W H, W,H \\ge 0$).",
      points: [
        "Show the two-level LDA generative story: Doc -> Topic distribution $\\theta_d$ -> Word distribution $\\phi_k$.",
        "Contrast with NMF: factorize TF-IDF matrix $V_{m \\times n} \\approx W_{m \\times K} H_{K \\times n}$ with non-negativity.",
        "Explain why NMF often produces sharper topics on short texts (tweets, support tickets).",
        "Warn that **Perplexity** does NOT always match human interpretability—use **Topic Coherence**!"
      ],
      communicationPrompt: "Tell your neighbor why non-negativity ($W, H \\ge 0$) makes NMF topics easier to interpret than SVD (which has negative weights).",
      solution: {
        summary: "NMF's non-negativity enforces purely additive topic combinations, making top words per topic directly interpretable.",
        technicalSteps: [
          "Inspect top-10 words per topic column/row in $W$ or $\\phi_k$."
        ],
        codeOrWorkedExample: `topics = {
    "Topic 0 (Sports)": ["goal", "match", "team", "league", "win"],
    "Topic 1 (AI/NLP)": ["model", "token", "nlp", "vector", "train"]
}
for name, words in topics.items():
    print(f"{name}: {', '.join(words)}")`,
        language: "python",
        expectedOutput: `Topic 0 (Sports): goal, match, team, league, win
Topic 1 (AI/NLP): model, token, nlp, vector, train`,
        keyTakeaway: "Topic models discover latent themes without any labeled training data."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Dominant-Topic Assignment & Labeling",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class assign dominant topics from a document-topic mixture matrix `theta` and label mixed documents.",
      points: [
        "Given `theta = [[0.82, 0.18], [0.10, 0.90], [0.51, 0.49]]` for 3 documents.",
        "Find `argmax` dominant topic and confidence margin (`max - second_max`).",
        "Pairs flag Doc 2 (`0.51 vs 0.49`) as a genuine multi-topic document.",
        "Discuss how soft topic mixtures beat hard clustering for interdisciplinary articles."
      ],
      communicationPrompt: "Explain to your partner why soft topic proportions (`[0.51, 0.49]`) are more informative than a single hard cluster ID.",
      solution: {
        summary: "Topic modeling assigns a probability/weight vector per document, naturally representing multi-topic documents.",
        technicalSteps: [
          "Compute `argmax` and margin for each row."
        ],
        codeOrWorkedExample: `theta = [[0.82, 0.18], [0.10, 0.90], [0.51, 0.49]]
for i, row in enumerate(theta):
    best = max(range(len(row)), key=lambda j: row[j])
    margin = sorted(row, reverse=True)[0] - sorted(row, reverse=True)[1]
    print(f"Doc {i}: dominant=Topic {best} (weight={row[best]:.2f}, margin={margin:.2f})")`,
        language: "python",
        expectedOutput: `Doc 0: dominant=Topic 0 (weight=0.82, margin=0.64)
Doc 1: dominant=Topic 1 (weight=0.90, margin=0.80)
Doc 2: dominant=Topic 0 (weight=0.51, margin=0.02)`,
        keyTakeaway: "Low topic-weight margin signals a genuinely multi-topic document."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Measuring UMass Topic Coherence",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs compute a simplified co-occurrence coherence score on two candidate topics to decide which topic is cleaner.",
      points: [
        "Topic A: `['model', 'train', 'loss']`; Topic B: `['model', 'banana', 'keyboard']`.",
        "Compute pairwise document co-occurrence `D(w_i, w_j)` across a 5-doc corpus.",
        "Verify Topic A gets high co-occurrence coherence while Topic B gets near-zero.",
        "Explain to another pair how Coherence guides picking `K`."
      ],
      communicationPrompt: "Explain to peers why Topic Coherence correlates with human judgment better than held-out Perplexity.",
      solution: {
        summary: "Topic Coherence measures how often a topic's top words actually co-occur together in real documents.",
        technicalSteps: [
          "Count pairwise co-occurrence among top-N words of a topic."
        ],
        codeOrWorkedExample: `docs = [set("model train loss epoch".split()), set("train loss gradient".split()), set("banana fruit".split())]
def cooc(words):
    pairs = [(words[i], words[j]) for i in range(len(words)) for j in range(i+1, len(words))]
    return sum(1 for a, b in pairs for d in docs if a in d and b in d)

print("Topic A coherence:", cooc(["model", "train", "loss"]))
print("Topic B coherence:", cooc(["model", "banana", "epoch"]))`,
        language: "python",
        expectedOutput: `Topic A coherence: 4
Topic B coherence: 1`,
        keyTakeaway: "Coherent topics group words that genuinely co-occur in the corpus."
      }
    },
    {
      level: 4,
      title: "Custom Stopword & min_df/max_df Topic Cleanup",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students explain how `min_df` and `max_df` prune corpus noise before running LDA/NMF.",
      points: [
        "Given `df` counts across 1,000 support tickets: `'ticket': 980`, `'refund': 120`, `'xyz123': 1`.",
        "Apply `min_df=5` and `max_df=0.80` (`800` docs).",
        "Verify `'ticket'` (too common) and `'xyz123'` (too rare) are both pruned while `'refund'` survives.",
        "Share your pruning thresholds with a peer."
      ],
      communicationPrompt: "Write 2 sentences explaining why `'ticket'` in a support-ticket corpus acts like a domain stopword.",
      solution: {
        summary: "`min_df` removes typos/singletons and `max_df` removes domain-wide boilerplate words that pollute every topic.",
        technicalSteps: [
          "Filter terms to `min_df <= df <= max_df * N`."
        ],
        codeOrWorkedExample: `N = 1000
dfs = {"ticket": 980, "refund": 120, "xyz123": 1}
kept = [w for w, df in dfs.items() if 5 <= df <= 0.80 * N]
print("Kept vocabulary:", kept)`,
        language: "python",
        expectedOutput: `Kept vocabulary: ['refund']`,
        keyTakeaway: "`min_df` and `max_df` are the fastest way to sharpen topic models."
      }
    }
  ],
  "u3-06": [
    {
      level: 1,
      title: "Automated Summarization & MMR Redundancy Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher shows how greedy relevance summarization picks duplicate lead sentences and how Maximal Marginal Relevance (MMR) enforces diversity.",
      points: [
        "Show 3 sentences where S0 and S1 say nearly the same thing (high TF-IDF score) and S2 adds the conclusion.",
        "Demonstrate why top-2 relevance picks `[S0, S1]` (redundant!).",
        "Write MMR: $\\lambda \\text{Sim}(s_i, D) - (1-\\lambda) \\max_{s_j \\in S} \\text{Sim}(s_i, s_j)$.",
        "Trace Step 2 with $\\lambda=0.7$: S1 is penalized for high similarity to S0, so S2 wins!"
      ],
      communicationPrompt: "Tell your neighbor what happens in MMR when $\\lambda = 1.0$ vs $\\lambda = 0.0$.",
      solution: {
        summary: "MMR trades off query/document relevance against redundancy with already-selected sentences.",
        technicalSteps: [
          "Select S0 with highest relevance.",
          "At each next step, score remaining sentences by `lambda*rel - (1-lambda)*max_sim_to_selected`."
        ],
        codeOrWorkedExample: `rel = {"S0": 0.92, "S1": 0.88, "S2": 0.75}
sim_to_S0 = {"S1": 0.90, "S2": 0.10}
lam = 0.7
for s in ["S1", "S2"]:
    mmr = lam * rel[s] - (1 - lam) * sim_to_S0[s]
    print(f"{s}: MMR = {mmr:.3f}")`,
        language: "python",
        expectedOutput: `S1: MMR = 0.346
S2: MMR = 0.495`,
        keyTakeaway: "MMR prevents redundant lead sentences from crowding out diverse key points."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: ROUGE-1 & ROUGE-L Evaluation",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compute ROUGE-1 (unigram overlap Precision/Recall/F1) between a candidate summary and a reference summary.",
      points: [
        "Reference: `'the cat sat on the mat'`; Candidate: `'the cat sat'`. ",
        "Compute `overlap = 3` unigrams (`the`, `cat`, `sat`).",
        "Compute ROUGE-1 Recall = `3/6 = 0.50`, Precision = `3/3 = 1.00`, F1 = `0.67`.",
        "Pairs discuss why ROUGE-1 ignores word order while ROUGE-2 / ROUGE-L (LCS) reward fluency."
      ],
      communicationPrompt: "Explain to your partner why a summary shorter than the reference gets high ROUGE Precision but low ROUGE Recall.",
      solution: {
        summary: "ROUGE-1 measures unigram recall/precision/F1 against human reference summaries; ROUGE-L uses Longest Common Subsequence.",
        technicalSteps: [
          "Count multiset overlap (`Counter(cand) & Counter(ref)`).",
          "Compute Precision, Recall, and F1."
        ],
        codeOrWorkedExample: `from collections import Counter
ref = "the cat sat on the mat".split()
cand = "the cat sat".split()
overlap = sum((Counter(ref) & Counter(cand)).values())
p, r = overlap / len(cand), overlap / len(ref)
f1 = 2 * p * r / (p + r)
print(f"ROUGE-1 P={p:.2f} R={r:.2f} F1={f1:.2f}")`,
        language: "python",
        expectedOutput: `ROUGE-1 P=1.00 R=0.50 F1=0.67`,
        keyTakeaway: "ROUGE-1 F1 balances summary conciseness (Precision) and coverage (Recall)."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Position & Cue-Phrase Summarizer Weights",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs combine TF-IDF score, sentence position (lead/conclusion bonus), and cue phrases (`'in summary'`, `'therefore'`) to rank sentences.",
      points: [
        "Define `score = 0.6 * tfidf + 0.2 * pos_bonus + 0.2 * has_cue`.",
        "Test on a 4-sentence technical abstract.",
        "Compare ranking with vs without `pos_bonus`.",
        "Share your weight rationale with another pair."
      ],
      communicationPrompt: "Justify to peers why first and last sentences in technical abstracts deserve a position bonus.",
      solution: {
        summary: "Combining lexical salience with structural position and discourse cues improves summary quality on structured articles.",
        technicalSteps: [
          "Compute normalized weighted sum per sentence."
        ],
        codeOrWorkedExample: `sents = [("Intro", 0.7, 1.0, 0.0), ("Body1", 0.8, 0.2, 0.0), ("Concl", 0.6, 0.9, 1.0)]
for name, tf, pos, cue in sents:
    s = 0.6*tf + 0.2*pos + 0.2*cue
    print(f"{name:<6} -> total={s:.2f}")`,
        language: "python",
        expectedOutput: `Intro  -> total=0.62
Body1  -> total=0.52
Concl  -> total=0.74`,
        keyTakeaway: "Lead + conclusion position cues complement raw TF-IDF scoring."
      }
    },
    {
      level: 4,
      title: "Compression-Ratio Trade-Off Experiment",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students compare 20% vs 40% compression summaries on an article and reflect on information loss.",
      points: [
        "Take a 10-sentence article and generate a 2-sentence (20%) and 4-sentence (40%) summary.",
        "Check how many key facts survive at 20% vs 40%.",
        "Write 2 sentences on choosing compression ratio for mobile alerts vs executive briefs.",
        "Share with a classmate."
      ],
      communicationPrompt: "Explain in 20 words how compression ratio trades off reading speed against detail retention.",
      solution: {
        summary: "Aggressive compression (15–20%) fits previews/alerts, while 30–40% preserves supporting evidence.",
        technicalSteps: [
          "Slice top `max(1, int(ratio * len(sents)))` sentences."
        ],
        codeOrWorkedExample: `n = 10
for r in [0.2, 0.4]:
    print(f"ratio={r} -> keep {max(1, int(r * n))} sentences")`,
        language: "python",
        expectedOutput: `ratio=0.2 -> keep 2 sentences
ratio=0.4 -> keep 4 sentences`,
        keyTakeaway: "Target compression ratio depends on user reading budget."
      }
    }
  ],
  "u3-07": [
    {
      level: 1,
      title: "Information Retrieval: Inverted Index, BM25 & nDCG Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates inverted-index posting lists, BM25 term-frequency saturation, and why nDCG@K beats Precision@K.",
      points: [
        "Show an inverted index: `'nlp' -> [doc1, doc3]`, `'python' -> [doc1, doc2]`.",
        "Compare TF-IDF (linear TF) vs BM25 (`tf * (k1+1) / (tf + k1*(...))`): keyword stuffing saturates in BM25!",
        "Contrast Precision@3 on `[3, 0, 2]` vs `[0, 3, 2]` (both `2/3`!) and introduce position-discounted DCG/nDCG.",
        "Explain why `log2(i + 1)` discounts lower ranks smoothly."
      ],
      communicationPrompt: "Tell your neighbor why repeating a keyword 50 times shouldn't make a document 50x more relevant.",
      solution: {
        summary: "Inverted indexes enable millisecond retrieval; BM25 prevents keyword stuffing via TF saturation; nDCG evaluates graded rank order.",
        technicalSteps: [
          "Build `term -> set(doc_ids)` inverted index.",
          "Compute `DCG@K = sum(rel_i / log2(i + 1))`."
        ],
        codeOrWorkedExample: `import math
rels = [3, 0, 2]
dcg = sum(r / math.log2(i + 2) for i, r in enumerate(rels))
idcg = sum(r / math.log2(i + 2) for i, r in enumerate(sorted(rels, reverse=True)))
print(f"DCG@3={dcg:.3f}, IDCG@3={idcg:.3f}, nDCG@3={dcg/idcg:.3f}")`,
        language: "python",
        expectedOutput: `DCG@3=4.000, IDCG@3=4.262, nDCG@3=0.939`,
        keyTakeaway: "nDCG rewards placing the most relevant documents at the very top."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Building an Inverted Index with Boolean AND/OR",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a `defaultdict(set)` inverted index and execute Boolean `AND`/`OR` queries; pairs verify posting intersections.",
      points: [
        "Index 4 short documents into `inv = defaultdict(set)`.",
        "Query `'nlp AND python'` using set intersection `inv['nlp'] & inv['python']`.",
        "Query `'nlp OR java'` using set union `inv['nlp'] | inv['java']`.",
        "Pairs test an unseen query word `'rust'` and verify `inv['rust']` returns `set()` without crashing."
      ],
      communicationPrompt: "Explain to your partner why an inverted index avoids scanning all `N` documents on every query.",
      solution: {
        summary: "`defaultdict(set)` maps each term directly to its matching document IDs for instant Boolean retrieval.",
        technicalSteps: [
          "Tokenize each doc and add `doc_id` to `inv[term]`.",
          "Intersect or union posting sets."
        ],
        codeOrWorkedExample: `from collections import defaultdict
docs = {0: "nlp uses python", 1: "python web app", 2: "nlp with java"}
inv = defaultdict(set)
for did, txt in docs.items():
    for w in txt.split():
        inv[w].add(did)

print("nlp AND python:", inv["nlp"] & inv["python"])
print("nlp OR java:", inv["nlp"] | inv["java"])`,
        language: "python",
        expectedOutput: `nlp AND python: {0}
nlp OR java: {0, 2}`,
        keyTakeaway: "Inverted indexes turn $O(N)$ corpus scans into $O(|\\text{postings}|)$ lookups."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Computing MAP & MRR on Ranked Lists",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs compute Mean Reciprocal Rank (MRR) and Average Precision (AP) on two ranked retrieval outputs.",
      points: [
        "Query 1 relevant ranks: `[1, 0, 1, 0]` (first hit at rank 1 -> RR=1.0; AP = `(1/1 + 2/3)/2 = 0.833`).",
        "Query 2 relevant ranks: `[0, 0, 1, 0]` (first hit at rank 3 -> RR=0.333; AP = `1/3 = 0.333`).",
        "Compute MRR and MAP across Q1 and Q2.",
        "Discuss in pairs when MRR is preferred (single-answer QA) vs MAP (multi-doc search)."
      ],
      communicationPrompt: "Explain to another pair the difference between MRR (cares only about the *first* relevant result) and MAP (cares about *all* relevant results).",
      solution: {
        summary: "MRR evaluates first-hit speed (QA/navigation), while MAP averages precision at every relevant recall point.",
        technicalSteps: [
          "Compute RR = `1 / first_relevant_rank`.",
          "Compute AP = average of `Precision@k` at each relevant position."
        ],
        codeOrWorkedExample: `def ap(rel):
    hits, s = 0, 0.0
    for i, r in enumerate(rel, 1):
        if r:
            hits += 1
            s += hits / i
    return s / hits if hits else 0.0

print("AP(Q1):", round(ap([1,0,1,0]), 3), "AP(Q2):", round(ap([0,0,1,0]), 3))`,
        language: "python",
        expectedOutput: `AP(Q1): 0.833 AP(Q2): 0.333`,
        keyTakeaway: "Pick MRR for single-answer tasks and MAP/nDCG for multi-document ranking."
      }
    },
    {
      level: 4,
      title: "BM25 Term-Saturation Check",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students plot/print BM25 TF saturation `tf*(k1+1)/(tf+k1)` for `tf = 1..50` and compare with linear TF.",
      points: [
        "Compute `bm25_tf(tf, k1=1.5) = tf * 2.5 / (tf + 1.5)` for `tf = 1, 2, 5, 10, 50`.",
        "Observe that `tf=50` only scores `2.43` (capped at `k1+1 = 2.5`), vs `50` in raw TF!",
        "Explain how this defeats SEO keyword stuffing.",
        "Share your table with a classmate."
      ],
      communicationPrompt: "Write 2 sentences explaining why BM25's asymptotic cap `k1 + 1` makes search engines robust to spam.",
      solution: {
        summary: "BM25's saturating TF curve ensures repeating a word 50 times yields diminishing returns.",
        technicalSteps: [
          "Evaluate `tf*(k1+1)/(tf+k1)` across increasing `tf`."
        ],
        codeOrWorkedExample: `k1 = 1.5
for tf in [1, 2, 5, 10, 50]:
    sat = (tf * (k1 + 1)) / (tf + k1)
    print(f"tf={tf:<2} -> linear={tf:<2} | BM25_TF={sat:.3f}")`,
        language: "python",
        expectedOutput: `tf=1  -> linear=1  | BM25_TF=1.000
tf=2  -> linear=2  | BM25_TF=1.429
tf=5  -> linear=5  | BM25_TF=1.923
tf=10 -> linear=10 | BM25_TF=2.174
tf=50 -> linear=50 | BM25_TF=2.427`,
        keyTakeaway: "Non-linear TF saturation is why BM25 remains a strong lexical search baseline."
      }
    }
  ],
  "u3-08": [
    {
      level: 1,
      title: "Feature Engineering: Sublinear TF, Chi-Square & Hashing Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates 4 weapons against the curse of dimensionality: `min_df/max_df`, `sublinear_tf`, $\\chi^2$ selection, and `HashingVectorizer`.",
      points: [
        "Show how unpruned 1–3 grams explode to millions of columns.",
        "Show `sublinear_tf`: `1 + log(tf)` dampens word-count spikes.",
        "Explain $\\chi^2$ feature selection (ranks features by label dependence) and warn: fit ONLY on `train`!",
        "Introduce `HashingVectorizer`: $O(1)$ vocabulary memory via `hash(token) % n_features`."
      ],
      communicationPrompt: "Tell your neighbor the one major disadvantage of `HashingVectorizer` compared to `TfidfVectorizer`.",
      solution: {
        summary: "Combining frequency pruning, sublinear TF, $\\chi^2$ selection, and hashing keeps text pipelines fast and memory-safe.",
        technicalSteps: [
          "Apply `1 + math.log(tf)` for `tf > 0`.",
          "Map tokens to fixed buckets via modulo hash."
        ],
        codeOrWorkedExample: `import math, hashlib
for tf in [1, 10, 100]:
    print(f"tf={tf:<3} -> sublinear={1 + math.log(tf):.2f}")

def hash_bucket(tok, n=1024):
    return int(hashlib.md5(tok.encode()).hexdigest(), 16) % n
print("Bucket('nlp'):", hash_bucket("nlp"))`,
        language: "python",
        expectedOutput: `tf=1   -> sublinear=1.00
tf=10  -> sublinear=3.30
tf=100 -> sublinear=5.61
Bucket('nlp'): 228`,
        keyTakeaway: "`HashingVectorizer` trades inverse feature-name interpretability for constant memory."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Chi-Square Feature Ranking Intuition",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compute a 2x2 contingency table for a word (`'refund'` vs class `Billing/Tech`) and check observed vs expected counts.",
      points: [
        "Suppose 100 tickets: 50 Billing, 50 Tech. Word `'refund'` appears in 40 Billing and 2 Tech tickets.",
        "Expected count under independence: `21` Billing, `21` Tech.",
        "Compute $\\chi^2 = \\sum \\frac{(O - E)^2}{E}$ -> huge score!",
        "Pairs check a neutral word `'hello'` (25 Billing, 25 Tech) -> $\\chi^2 = 0$."
      ],
      communicationPrompt: "Explain to your partner why a word appearing equally in all classes gets $\\chi^2 = 0$ and gets dropped.",
      solution: {
        summary: "$\\chi^2$ measures how strongly a term's presence deviates from class independence.",
        technicalSteps: [
          "Compute $(O - E)^2 / E$ over the 2x2 contingency table."
        ],
        codeOrWorkedExample: `obs = [40, 2, 10, 48] # [Bill+w, Tech+w, Bill-w, Tech-w]
exp = [21, 21, 29, 29]
chi2 = sum((o - e)**2 / e for o, e in zip(obs, exp))
print(f"Chi2('refund') = {chi2:.2f}")`,
        language: "python",
        expectedOutput: `Chi2('refund') = 59.28`,
        keyTakeaway: "$\\chi^2$ selects class-discriminative terms while discarding class-neutral noise."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Hash Collision Rate Simulation",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs test `n_features = 64` vs `n_features = 4096` for 500 words and measure hash collision percentages.",
      points: [
        "Hash 500 unique strings `word_0..word_499` into `B = 64` vs `B = 4096` buckets.",
        "Count `500 - len(set(buckets))` collisions.",
        "Observe severe collisions at `B=64` vs minimal collisions at `B=4096`.",
        "Present your recommended `n_features` rule of thumb to another pair."
      ],
      communicationPrompt: "Explain to peers why `n_features` in `HashingVectorizer` should comfortably exceed active vocabulary size.",
      solution: {
        summary: "Larger hash spaces (`2^16` or `2^18`) keep collision rates negligible while bounding RAM.",
        technicalSteps: [
          "Hash `500` tokens modulo `B` and count unique occupied buckets."
        ],
        codeOrWorkedExample: `import hashlib
words = [f"w_{i}" for i in range(500)]
for B in [64, 4096]:
    used = {int(hashlib.md5(w.encode()).hexdigest(), 16) % B for w in words}
    print(f"Buckets={B:<4} -> unique={len(used)}, collisions={500 - len(used)}")`,
        language: "python",
        expectedOutput: `Buckets=64   -> unique=64, collisions=436
Buckets=4096 -> unique=475, collisions=25`,
        keyTakeaway: "Choose `n_features >= 2^16` for production text hashing."
      }
    },
    {
      level: 4,
      title: "Domain Feature Engineering Checklist",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students design 5 non-BoW domain features for an email/ticket classifier and document why each helps.",
      points: [
        "List 5 engineered features beyond word counts (e.g., `exclamation_count`, `uppercase_ratio`, `has_url`, `avg_word_len`, `question_count`).",
        "Write a Python function extracting all 5 from any raw string.",
        "Test on 2 contrasting emails (urgent spam vs polite inquiry).",
        "Share with a classmate."
      ],
      communicationPrompt: "Write 2 sentences explaining why structural/style features complement TF-IDF.",
      solution: {
        summary: "Compact structural features capture tone and urgency orthogonal to vocabulary.",
        technicalSteps: [
          "Compute punctuation, caps ratio, and length features."
        ],
        codeOrWorkedExample: `def style_features(txt):
    return {
        "excl": txt.count("!"),
        "qmark": txt.count("?"),
        "caps_ratio": round(sum(1 for c in txt if c.isupper()) / max(1, len(txt)), 2),
    }
print(style_features("URGENT!! CLAIM NOW!!"))`,
        language: "python",
        expectedOutput: `{'excl': 4, 'qmark': 0, 'caps_ratio': 0.7}`,
        keyTakeaway: "Combining structural features with pruned TF-IDF boosts robustness."
      }
    }
  ],
  "u3-09": [
    {
      level: 1,
      title: "Text Similarity: Cosine vs. Euclidean vs. Jaccard vs. Edit Distance",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher compares lexical edit distance (`Levenshtein`), set overlap (`Jaccard`), geometric angle (`Cosine`), and Euclidean distance.",
      points: [
        "Show Levenshtein edit distance for typos (`'kitten' -> 'sitting'` = 3 edits).",
        "Compare Jaccard (`|A & B| / |A | B|`) vs Cosine (`A·B / (||A|| ||B||)`) on duplicated-length Doc B (`2 * A`).",
        "Prove Cosine = `1.0` for `2 * A` while Euclidean distance = `||A||_2 > 0`!",
        "Explain when to use each metric (typos -> Edit, short tags -> Jaccard, documents -> Cosine)."
      ],
      communicationPrompt: "Tell your neighbor why Euclidean distance penalizes long documents while Cosine Similarity ignores length.",
      solution: {
        summary: "Cosine measures vector angle (length-invariant), Jaccard measures unweighted set overlap, and Levenshtein measures character-level edits.",
        technicalSteps: [
          "Compute Cosine, Jaccard, and Euclidean on paired vectors."
        ],
        codeOrWorkedExample: `import math
a = [1, 2, 0]
b = [2, 4, 0] # 2 * a
dot = sum(x*y for x, y in zip(a, b))
cos = dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(x*x for x in b)))
euc = math.sqrt(sum((x-y)**2 for x, y in zip(a, b)))
print(f"Cosine={cos:.2f}, Euclidean={euc:.2f}")`,
        language: "python",
        expectedOutput: `Cosine=1.00, Euclidean=2.24`,
        keyTakeaway: "Use Cosine Similarity for length-varying documents."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Levenshtein Edit Distance DP Table",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class implement Wagner-Fischer DP for Levenshtein edit distance and trace `'cat'` -> `'cut'`.",
      points: [
        "Initialize `(m+1) x (n+1)` DP table.",
        "Fill recurrence: `dp[i][j] = dp[i-1][j-1]` if match, else `1 + min(ins, del, sub)`.",
        "Pairs trace `'nlp'` -> `'ml'` (`2` edits: sub `n->m`, del `p`).",
        "Verify symmetry `lev(a, b) == lev(b, a)`."
      ],
      communicationPrompt: "Explain to your partner what the three DP neighbors (`dp[i-1][j]`, `dp[i][j-1]`, `dp[i-1][j-1]`) correspond to (delete, insert, substitute).",
      solution: {
        summary: "Dynamic programming computes minimum single-character edits in $O(m \\cdot n)$ time.",
        technicalSteps: [
          "Fill base rows `0..m` and `0..n`, then transition."
        ],
        codeOrWorkedExample: `def lev(a, b):
    m, n = len(a), len(b)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): dp[i][0] = i
    for j in range(n+1): dp[0][j] = j
    for i in range(1, m+1):
        for j in range(1, n+1):
            cost = 0 if a[i-1] == b[j-1] else 1
            dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost)
    return dp[m][n]

print("lev('nlp', 'ml'):", lev("nlp", "ml"))`,
        language: "python",
        expectedOutput: `lev('nlp', 'ml'): 2`,
        keyTakeaway: "Levenshtein distance powers spell-checkers and fuzzy name matching."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Unit-Vector Equivalence Proof",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs verify numerically that for L2-normalized vectors, sorting by smallest Euclidean distance gives the exact same ranking as largest Cosine similarity.",
      points: [
        "Verify identity `||u - v||^2 = 2 * (1 - cos(u, v))` on 3 unit vectors.",
        "Rank 2 candidates against a query using both Cosine (descending) and Euclidean (ascending).",
        "Confirm identical order!",
        "Explain to another pair why this matters for vector databases (FAISS / HNSW)."
      ],
      communicationPrompt: "Explain the identity `||u - v||^2 = 2(1 - u·v)` in 20 seconds.",
      solution: {
        summary: "When vectors have unit L2 norm, Euclidean distance is a monotonic function of Cosine similarity.",
        technicalSteps: [
          "Normalize vectors, compute both metrics, and verify identity."
        ],
        codeOrWorkedExample: `import math
u = [0.6, 0.8]
v = [0.8, 0.6]
cos = sum(x*y for x, y in zip(u, v))
euc_sq = sum((x-y)**2 for x, y in zip(u, v))
print(f"2*(1-cos)={2*(1-cos):.4f} == euc^2={euc_sq:.4f}")`,
        language: "python",
        expectedOutput: `2*(1-cos)=0.0800 == euc^2=0.0800`,
        keyTakeaway: "L2-normalizing vectors unifies Euclidean K-Means and Cosine search."
      }
    },
    {
      level: 4,
      title: "Shingle Jaccard Near-Duplicate Detector",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students build a 3-word shingle Jaccard detector to catch lightly reordered sentences.",
      points: [
        "Extract 3-word shingles (`tuple(words[i:i+3])`) from two sentences.",
        "Compute `len(A & B) / len(A | B)`.",
        "Compare unigram Jaccard vs 3-shingle Jaccard on `'dog bites man'` vs `'man bites dog'`.",
        "Share with a peer."
      ],
      communicationPrompt: "Write 2 sentences explaining why 3-word shingles catch word-order swaps that unigram Jaccard misses.",
      solution: {
        summary: "Word-shingle Jaccard preserves local word order for near-duplicate and plagiarism detection.",
        technicalSteps: [
          "Generate `n`-shingle sets and compute intersection/union ratio."
        ],
        codeOrWorkedExample: `def shingles(s, k=2):
    w = s.split()
    return {tuple(w[i:i+k]) for i in range(len(w)-k+1)}

s1, s2 = shingles("dog bites man"), shingles("man bites dog")
print("2-shingle Jaccard:", len(s1 & s2) / len(s1 | s2))`,
        language: "python",
        expectedOutput: `2-shingle Jaccard: 0.0`,
        keyTakeaway: "Shingles make Jaccard order-sensitive."
      }
    }
  ],
  "u3-10": [
    {
      level: 1,
      title: "Analysing Term Similarity: Distributional vs. Taxonomic Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts co-occurrence/SVD term vectors (distributional similarity) with WordNet (taxonomic similarity) and highlights synonyms vs antonyms.",
      points: [
        "Show how co-occurrence vectors group `'hot'` and `'cold'` together because both appear in `'___ water'` and `'___ weather'`!",
        "Explain the **distributional antonym trap**: co-occurrence measures *relatedness*, not strict synonymy.",
        "Contrast with WordNet `antonyms()` vs `synsets()`.",
        "Show SVD term vectors $U_k \\Sigma_k$ computing cosine nearest neighbors."
      ],
      communicationPrompt: "Tell your neighbor why `'hot'` and `'cold'` have high distributional similarity despite being opposites.",
      solution: {
        summary: "Distributional term vectors capture contextual relatedness (grouping synonyms, antonyms, and co-hyponyms).",
        technicalSteps: [
          "Compute term-term co-occurrence or $U_k \\Sigma_k$ rows.",
          "Rank neighbors by cosine similarity."
        ],
        codeOrWorkedExample: `import math
# Toy context vectors over [water, weather, laptop]
hot = [5, 4, 0]
cold = [5, 4, 0]
code = [0, 0, 5]
def cos(a, b):
    return sum(x*y for x,y in zip(a,b)) / (math.sqrt(sum(x*x for x in a))*math.sqrt(sum(x*x for x in b)))
print("cos(hot, cold):", round(cos(hot, cold), 2), "| cos(hot, code):", round(cos(hot, code), 2))`,
        language: "python",
        expectedOutput: `cos(hot, cold): 1.0 | cos(hot, code): 0.0`,
        keyTakeaway: "Distributional similarity captures broad semantic relatedness, including antonyms."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Building a Co-Occurrence Term Vector Matrix",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class construct a symmetric word-word co-occurrence matrix (`window=2`) and query top neighbors.",
      points: [
        "Tokenize a 3-sentence corpus.",
        "For each target word `w`, increment `cooc[w][ctx] += 1` within `±2` tokens.",
        "Pairs compute Cosine similarity between `'python'` and `'java'` vs `'python'` and `'coffee'`.",
        "Verify `'python'` and `'java'` align via shared neighbors (`'code'`, `'run'`)."
      ],
      communicationPrompt: "Explain to your partner why PPMI (Positive PMI) is often applied to raw co-occurrence matrices before Cosine.",
      solution: {
        summary: "Windowed co-occurrence matrices turn raw text into dense or PPMI-weighted term vectors.",
        technicalSteps: [
          "Slide `±W` window per sentence.",
          "Compute cosine similarity between term rows."
        ],
        codeOrWorkedExample: `from collections import defaultdict, Counter
sents = ["write python code daily", "write java code daily", "drink hot coffee daily"]
cooc = defaultdict(Counter)
for s in sents:
    w = s.split()
    for i, t in enumerate(w):
        for j in range(max(0, i-2), min(len(w), i+3)):
            if i != j: cooc[t][w[j]] += 1
print("python ctx:", dict(cooc["python"]))
print("java ctx  :", dict(cooc["java"]))`,
        language: "python",
        expectedOutput: `python ctx: {'write': 1, 'code': 1, 'daily': 1}
java ctx  : {'write': 1, 'code': 1, 'daily': 1}`,
        keyTakeaway: "Shared local context vectors place functionally similar terms (`python`, `java`) close together."
      }
    },
    {
      level: 3,
      title: "Peer Lab: PPMI Weighting on Co-Occurrence Counts",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs apply Positive PMI (`max(0, PMI)`) to suppress uninformative stopword co-occurrences.",
      points: [
        "Recall `PMI(w, c)` can be negative when two words co-occur less than chance.",
        "Apply `PPMI = max(0, PMI)` so negative values clamp to `0` (preserving sparsity!).",
        "Compare `'daily'` (ubiquitous) vs `'code'` (informative) in `'python'`'s vector.",
        "Explain to another pair why clamping negative PMI to `0` is standard in NLP."
      ],
      communicationPrompt: "Explain to peers why negative PMI estimates from rare co-occurrences are unreliable and best clamped to 0.",
      solution: {
        summary: "PPMI (`max(0, PMI)`) keeps only positively associated context words and preserves sparse zeros.",
        technicalSteps: [
          "Compute PMI, clamp `< 0` to `0.0`."
        ],
        codeOrWorkedExample: `for label, pmi in [("code", 2.1), ("daily", -0.4)]:
    print(f"{label:<6} -> PPMI = {max(0.0, pmi)}")`,
        language: "python",
        expectedOutput: `code   -> PPMI = 2.1
daily  -> PPMI = 0.0`,
        keyTakeaway: "PPMI sharpens term vectors while keeping them sparse."
      }
    },
    {
      level: 4,
      title: "Term-Similarity Synonym vs. Antonym Audit",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students list 3 pairs where distributional similarity is high (e.g., `buy/sell`, `good/bad`, `north/south`) and explain how downstream tasks handle them.",
      points: [
        "List 3 antonym/converse pairs that share identical syntactic contexts.",
        "Explain why this hurts sentiment analysis if unaddressed, yet helps query/topic clustering.",
        "Propose 1 fix (WordNet antonym check or supervised polarity head).",
        "Share with a peer."
      ],
      communicationPrompt: "Summarize in 2 sentences how combining distributional vectors with WordNet antonyms solves the antonym trap.",
      solution: {
        summary: "Distributional vectors need polarity/antonym constraints when strict semantic opposition matters.",
        technicalSteps: [
          "Cross-check top distributional neighbors against WordNet `antonyms()`."
        ],
        codeOrWorkedExample: `pairs = [("good", "bad", "Sentiment risk"), ("buy", "sell", "Topic-related"), ("hot", "cold", "Antonyms")]
for a, b, note in pairs:
    print(f"{a}/{b:<6} -> {note}")`,
        language: "python",
        expectedOutput: `good/bad    -> Sentiment risk
buy/sell   -> Topic-related
hot/cold   -> Antonyms`,
        keyTakeaway: "Always verify whether a task needs *relatedness* (clustering) or *synonymy* (sentiment/entailment)."
      }
    }
  ],
  "u3-11": [
    {
      level: 1,
      title: "Document Similarity Pipeline: Pairwise Cosine Matrix Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher builds an $N \\times N$ pairwise document similarity matrix `X @ X.T` on L2-normalized TF-IDF vectors and finds top-K similar docs.",
      points: [
        "Show that for L2-normalized matrix $X$ ($N \\times V$), $S = X X^T$ gives all $N^2$ cosine similarities in one matrix multiply!",
        "Point out the diagonal `S[i, i] == 1.0` (self-similarity) must be masked when finding nearest *other* documents.",
        "Demonstrate finding the most similar pair `(i, j)` with `i < j`.",
        "Discuss how document similarity powers 'More Like This' recommenders."
      ],
      communicationPrompt: "Tell your neighbor why we mask the diagonal (`i == j`) before calling `argmax` on a pairwise similarity matrix.",
      solution: {
        summary: "`X @ X.T` computes all pairwise cosine similarities cleanly when rows of `X` are L2-normalized.",
        technicalSteps: [
          "Compute `S[i][j] = dot(X[i], X[j])`.",
          "Exclude `i == j` when querying top-K neighbors."
        ],
        codeOrWorkedExample: `X = [[0.8, 0.6, 0.0], [0.6, 0.8, 0.0], [0.0, 0.0, 1.0]]
for i in range(3):
    sims = [round(sum(X[i][k]*X[j][k] for k in range(3)), 2) for j in range(3)]
    print(f"Doc {i} sims:", sims)`,
        language: "python",
        expectedOutput: `Doc 0 sims: [1.0, 0.96, 0.0]
Doc 1 sims: [0.96, 1.0, 0.0]
Doc 2 sims: [0.0, 0.0, 1.0]`,
        keyTakeaway: "Pairwise cosine matrices power recommendation, deduplication, and clustering."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Top-K 'More Like This' Recommender",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a `recommend(doc_id, sim_matrix, k=2)` helper and verify results on 4 mini-articles.",
      points: [
        "Given 4 articles (2 Sports, 2 NLP).",
        "Compute pairwise similarity.",
        "Write `recommend(doc_id, k=2)` skipping `doc_id` itself.",
        "Pairs verify that querying an NLP article returns the other NLP article at Rank 1."
      ],
      communicationPrompt: "Verify with your partner what happens if two documents are near-duplicates (`sim > 0.98`) in a recommender—should you filter them out?",
      solution: {
        summary: "Filtering `i != doc_id` and optional deduplication (`sim < 0.98`) produces useful 'More Like This' recommendations.",
        technicalSteps: [
          "Sort `(sim[doc_id][j], j)` descending for `j != doc_id`."
        ],
        codeOrWorkedExample: `sim = [[1.0, 0.92, 0.05], [0.92, 1.0, 0.08], [0.05, 0.08, 1.0]]
def recommend(doc_id, k=2):
    cands = sorted(((sim[doc_id][j], j) for j in range(len(sim)) if j != doc_id), reverse=True)
    return cands[:k]
print("Recommend for Doc 0:", recommend(0))`,
        language: "python",
        expectedOutput: `Recommend for Doc 0: [(0.92, 1), (0.05, 2)]`,
        keyTakeaway: "Pairwise cosine ranking gives an instant content-based recommender."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Soft Cosine / Synonym Gap Stress Test",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs test a paraphrase pair with zero exact word overlap and explain how LSA/embeddings bridge the gap.",
      points: [
        "Compare `D1 = 'fast laptop battery'` vs `D2 = 'quick notebook power'`.",
        "Compute exact-token TF-IDF Cosine -> `0.0`!",
        "Discuss in pairs two ways to fix this: (1) TruncatedSVD (LSA), (2) WordNet/Embedding Soft Cosine.",
        "Present your comparison to another pair."
      ],
      communicationPrompt: "Explain the 'vocabulary mismatch problem' in 20 seconds using `D1` and `D2`.",
      solution: {
        summary: "Exact-token Cosine returns `0.0` on pure paraphrases, motivating LSA or dense embeddings.",
        technicalSteps: [
          "Demonstrate 0 intersection on `D1` and `D2`."
        ],
        codeOrWorkedExample: `d1, d2 = set("fast laptop battery".split()), set("quick notebook power".split())
print("Exact overlap:", d1 & d2, "-> Cosine = 0.0")`,
        language: "python",
        expectedOutput: `Exact overlap: set() -> Cosine = 0.0`,
        keyTakeaway: "Lexical overlap misses paraphrases; latent or semantic representations bridge them."
      }
    },
    {
      level: 4,
      title: "Near-Duplicate Threshold Calibration",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students test similarity thresholds (`0.70, 0.85, 0.95`) on 4 document pairs and pick a safe deduplication cutoff.",
      points: [
        "Compare: (1) exact copy (`1.0`), (2) 1-sentence edit (`0.91`), (3) same topic different article (`0.52`), (4) unrelated (`0.04`).",
        "Pick a threshold separating near-duplicates from same-topic articles.",
        "Write 2 sentences justifying your threshold.",
        "Share with a peer."
      ],
      communicationPrompt: "Explain why setting deduplication threshold too low (`0.50`) deletes distinct articles on the same topic.",
      solution: {
        summary: "Thresholds around `0.85–0.90` cleanly separate near-duplicates from distinct same-topic documents.",
        technicalSteps: [
          "Evaluate `sim >= threshold` across the 4 benchmark pairs."
        ],
        codeOrWorkedExample: `pairs = [("exact", 1.0), ("1-edit", 0.91), ("same-topic", 0.52), ("unrelated", 0.04)]
th = 0.85
for name, s in pairs:
    print(f"{name:<12} sim={s:.2f} -> duplicate={s >= th}")`,
        language: "python",
        expectedOutput: `exact        sim=1.00 -> duplicate=True
1-edit       sim=0.91 -> duplicate=True
same-topic   sim=0.52 -> duplicate=False
unrelated    sim=0.04 -> duplicate=False`,
        keyTakeaway: "Calibrate similarity thresholds on labeled pairs before automating deduplication."
      }
    }
  ],
  "u3-12": [
    {
      level: 1,
      title: "Document Clustering: K-Means, Hierarchical & Silhouette Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates K-Means vs Agglomerative clustering on text vectors and explains Silhouette Score $s(i) = \\frac{b(i)-a(i)}{\\max(a(i), b(i))}$.",
      points: [
        "Show K-Means iterative loop: Initialize $K$ centroids -> Assign docs to nearest centroid -> Recompute centroids.",
        "Explain why L2-normalizing vectors turns Euclidean K-Means into Spherical (Cosine) K-Means.",
        "Define Silhouette Score: $a(i)$ = intra-cluster distance, $b(i)$ = nearest-other-cluster distance; range `[-1, +1]`.",
        "Contrast flat K-Means (needs $K$ upfront) with Hierarchical Agglomerative (dendrogram tree)."
      ],
      communicationPrompt: "Tell your neighbor what `s(i) < 0` means for a document in Silhouette analysis.",
      solution: {
        summary: "Spherical K-Means partitions documents fast, Hierarchical builds a sub-topic tree, and Silhouette validates cluster separation.",
        technicalSteps: [
          "L2-normalize TF-IDF/SVD vectors.",
          "Compute Silhouette `(b - a) / max(a, b)`."
        ],
        codeOrWorkedExample: `a, b = 0.25, 0.75
sil = (b - a) / max(a, b)
print(f"a={a}, b={b} -> Silhouette = {sil:.3f}")`,
        language: "python",
        expectedOutput: `a=0.25, b=0.75 -> Silhouette = 0.667`,
        keyTakeaway: "Higher Silhouette Score indicates tight intra-cluster cohesion and clear inter-cluster separation."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: 1-Step K-Means Assignment & Centroid Update",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class execute one full K-Means assignment + centroid update step on 4 2D document vectors.",
      points: [
        "Given docs `D0=[1,0]`, `D1=[0.9,0.1]`, `D2=[0,1]`, `D3=[0.1,0.9]` and initial centroids `C0=[1,0]`, `C1=[0,1]`.",
        "Assign each doc to closest centroid.",
        "Recompute `C0 = mean(D0, D1)` and `C1 = mean(D2, D3)`.",
        "Pairs verify convergence in 1 iteration!"
      ],
      communicationPrompt: "Explain to your partner why K-Means is sensitive to random centroid initialization (`k-means++` fixes this).",
      solution: {
        summary: "Alternating assignment and centroid averaging minimizes within-cluster variance.",
        technicalSteps: [
          "Compute squared distances to centroids.",
          "Average assigned vectors per cluster."
        ],
        codeOrWorkedExample: `docs = [[1.0, 0.0], [0.9, 0.1], [0.0, 1.0], [0.1, 0.9]]
c0 = [(docs[0][0]+docs[1][0])/2, (docs[0][1]+docs[1][1])/2]
c1 = [(docs[2][0]+docs[3][0])/2, (docs[2][1]+docs[3][1])/2]
print("Updated C0:", c0, "Updated C1:", c1)`,
        language: "python",
        expectedOutput: `Updated C0: [0.95, 0.05] Updated C1: [0.05, 0.95]`,
        keyTakeaway: "Use `init='k-means++'` and `n_init=10` to avoid poor local minima."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Automatic Cluster Naming via Top Centroid Terms",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs extract the top-3 highest-weight TF-IDF terms from each cluster centroid to label unlabeled clusters.",
      points: [
        "Given `vocab = ['goal', 'match', 'model', 'token', 'gpu']` and `centroid_0 = [0.85, 0.78, 0.02, 0.0, 0.01]`.",
        "Sort indices descending and pick top-3 terms.",
        "Propose a human-readable cluster name (`Sports`).",
        "Compare your labeling method with another pair."
      ],
      communicationPrompt: "Explain to peers why sorting centroid weights reveals what a cluster is about without reading all documents.",
      solution: {
        summary: "Top-weighted centroid dimensions act as an automatic keyword summary for each cluster.",
        technicalSteps: [
          "Zip `centroid` weights with `vocab` and sort descending."
        ],
        codeOrWorkedExample: `vocab = ["goal", "match", "model", "token", "gpu"]
centroid = [0.85, 0.78, 0.02, 0.0, 0.01]
top3 = [w for _, w in sorted(zip(centroid, vocab), reverse=True)[:3]]
print("Cluster 0 top terms:", top3)`,
        language: "python",
        expectedOutput: `Cluster 0 top terms: ['goal', 'match', 'model']`,
        keyTakeaway: "Centroid term inspection makes unsupervised clusters human-interpretable."
      }
    },
    {
      level: 4,
      title: "K-Means vs. Hierarchical Selection Brief",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students compare K-Means vs Agglomerative clustering on scalability ($O(n)$ vs $O(n^2)$) and hierarchy needs.",
      points: [
        "Compare K-Means (`O(n * K * iter)`) vs Agglomerative (`O(n^2 log n)`).",
        "Explain why Agglomerative fails on 500,000 documents while K-Means scales easily.",
        "Explain when Agglomerative wins (small/medium corpora needing a dendrogram).",
        "Share with a classmate."
      ],
      communicationPrompt: "Write 2 sentences justifying K-Means vs Agglomerative for a 100k-article news archive.",
      solution: {
        summary: "K-Means scales linearly with document count; Agglomerative requires an $O(n^2)$ distance matrix.",
        technicalSteps: [
          "Compare time/memory complexity and output structure."
        ],
        codeOrWorkedExample: `n = 100_000
print(f"n={n}: K-Means ~ O(n) | Agglomerative distance matrix = {n*n*8/(1024**3):.1f} GB!")`,
        language: "python",
        expectedOutput: `n=100000: K-Means ~ O(n) | Agglomerative distance matrix = 74.5 GB!`,
        keyTakeaway: "Use K-Means/MiniBatchKMeans at scale; use Hierarchical for exploratory small/medium trees."
      }
    }
  ],
  "u3-13": [
    {
      level: 1,
      title: "Case Study: Clustering Movie Synopses (TF-IDF + SVD + K-Means)",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher walks through the end-to-end movie-synopsis clustering case study: Cleaning -> TF-IDF -> SVD -> L2 Norm -> K-Means -> Cluster Tags.",
      points: [
        "Show raw movie synopses mixing character names (`'John'`, `'Mary'`) with genre cues (`'spaceship'`, `'detective'`).",
        "Demonstrate why stripping/down-weighting proper names or generic film words (`'film'`, `'story'`) sharpens clusters.",
        "Trace TF-IDF -> TruncatedSVD -> L2 Normalizer -> K-Means.",
        "Inspect top-5 terms per cluster to verify coherent movie themes."
      ],
      communicationPrompt: "Tell your neighbor why generic words like `'film'`, `'movie'`, and `'character'` should be added to custom stopwords here.",
      solution: {
        summary: "Domain-specific stopwords + L2-normalized SVD embeddings produce crisp genre clusters on movie synopses.",
        technicalSteps: [
          "Add `'film'`, `'movie'`, `'story'` to stopwords.",
          "Pipeline: TF-IDF -> SVD -> Normalizer -> KMeans."
        ],
        codeOrWorkedExample: `CUSTOM_STOP = {"film", "movie", "story", "character"}
syn = "A detective solves a dark crime story in this movie"
clean = [w for w in syn.lower().split() if w not in CUSTOM_STOP]
print("Cleaned tokens:", clean)`,
        language: "python",
        expectedOutput: `Cleaned tokens: ['a', 'detective', 'solves', 'a', 'dark', 'crime', 'in', 'this']`,
        keyTakeaway: "Domain stopword curation is often the highest-leverage step in text clustering."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Evaluating Clusters with Purity & Silhouette",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compute cluster Purity against known movie genres (`Sci-Fi`, `Crime`, `Romance`) to audit cluster quality.",
      points: [
        "Cluster 0 contains `[Sci-Fi, Sci-Fi, Sci-Fi, Action]`; Cluster 1 contains `[Crime, Crime, Drama]`.",
        "Compute majority class per cluster: Cluster 0 = `3/4`, Cluster 1 = `2/3`.",
        "Compute overall Purity = `(3 + 2) / 7 = 0.714`.",
        "Pairs discuss why Purity is an *external* metric (needs labels) whereas Silhouette is *internal* (no labels)."
      ],
      communicationPrompt: "Explain to your partner the difference between internal (Silhouette) and external (Purity/ARI) cluster evaluation.",
      solution: {
        summary: "Internal metrics (Silhouette) measure geometry without labels; external metrics (Purity, ARI) compare clusters to ground-truth categories.",
        technicalSteps: [
          "Sum majority-class counts across clusters and divide by total N."
        ],
        codeOrWorkedExample: `c0 = ["Sci-Fi", "Sci-Fi", "Sci-Fi", "Action"]
c1 = ["Crime", "Crime", "Drama"]
maj0 = max(c0.count(x) for x in set(c0))
maj1 = max(c1.count(x) for x in set(c1))
print(f"Purity = {(maj0 + maj1) / (len(c0) + len(c1)):.3f}")`,
        language: "python",
        expectedOutput: `Purity = 0.714`,
        keyTakeaway: "Use Silhouette when labels are absent and Purity/ARI when benchmarking against genres."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Handling Hybrid-Genre Movies",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs analyze why `'Sci-Fi Action'` movies sit between clusters and compare hard K-Means vs soft Topic Modeling.",
      points: [
        "Consider a synopsis: `'A space marine fights alien invaders in a high-speed battle.'`",
        "Observe it pulls toward both `Sci-Fi` (`space`, `alien`) and `Action` (`fights`, `battle`).",
        "Debate in pairs: Should K-Means force 1 label, or should NMF/LDA assign `[0.55 Sci-Fi, 0.45 Action]`?",
        "Present your recommendation to another pair."
      ],
      communicationPrompt: "Explain to peers when soft mixture models (LDA/NMF) are better than hard K-Means for movie tagging.",
      solution: {
        summary: "Multi-genre movies are naturally represented as soft topic mixtures rather than mutually exclusive hard clusters.",
        technicalSteps: [
          "Compare hard cluster ID vs top-2 NMF/LDA genres above threshold `0.25`."
        ],
        codeOrWorkedExample: `weights = {"Sci-Fi": 0.55, "Action": 0.40, "Romance": 0.05}
tags = [g for g, w in weights.items() if w >= 0.25]
print("Multi-genre tags:", tags)`,
        language: "python",
        expectedOutput: `Multi-genre tags: ['Sci-Fi', 'Action']`,
        keyTakeaway: "Thresholded topic mixtures handle multi-label genres cleanly."
      }
    },
    {
      level: 4,
      title: "Unit 3 Capstone Pipeline Diagram & Checklist",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students summarize the full Unit 3 unsupervised pipeline (Clean -> TF-IDF -> SVD -> Normalizer -> K-Means -> Label) for a domain of their choice.",
      points: [
        "Pick a domain (Books, Podcasts, Courses, or Patents).",
        "Write out the 6-stage pipeline with exact hyperparameters (`ngram_range`, `min_df`, `n_components`, `n_clusters`).",
        "List 2 domain stopwords you would exclude.",
        "Share your pipeline spec with a study partner."
      ],
      communicationPrompt: "Present your 6-stage pipeline in 30 seconds without looking at notes.",
      solution: {
        summary: "A standardized 6-stage unsupervised pipeline transfers directly from movies to books, news, or patents.",
        technicalSteps: [
          "Clean -> TF-IDF -> SVD -> L2 Norm -> K-Means -> Top-Term Labeling."
        ],
        codeOrWorkedExample: `pipeline = ["1. Clean + Domain Stopwords", "2. TF-IDF (1,2)-grams", "3. TruncatedSVD (k=50)", "4. L2 Normalizer", "5. K-Means (k-means++)", "6. Top-5 Centroid Labels"]
print("\\n".join(pipeline))`,
        language: "python",
        expectedOutput: `1. Clean + Domain Stopwords
2. TF-IDF (1,2)-grams
3. TruncatedSVD (k=50)
4. L2 Normalizer
5. K-Means (k-means++)
6. Top-5 Centroid Labels`,
        keyTakeaway: "This 6-stage architecture is the workhorse of classical unsupervised text analytics."
      }
    }
  ]
};
