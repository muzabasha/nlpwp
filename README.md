# NLP Experiential Learning Platform (`B24EA0602` & `B24EA0604`)

An interactive, static frontend-only educational web application built for **B.Tech VI Semester Natural Language Processing Theory (`B24EA0602`, 3 Credits, LTP 1-1-0) and Natural Language Processing Lab (`B24EA0604`, 2 Credits, LTP 0-0-1)**.

**Design Philosophy:**  
`LEARN → THINK → EXPLORE → EXPERIMENT → IMPLEMENT → INTERPRET → DISCUSS → INNOVATE`

## Key Architectural Guarantees

- **100% Static Frontend-Only:** Built with Next.js (`output: 'export'`), React, TypeScript, Tailwind CSS, and Lucide React. No backend servers, databases, API routes, login systems, or server-side Python execution.
- **Immediate Open Access:** Every unit, topic, experiment, self-learning exercise, quiz, and playground tool is immediately accessible without authentication.
- **Browser-Local Progress Only:** Optional learning progress, reflexive notes, and local quiz practice history are persisted only in the user's current browser via `localStorage` and are never synchronized across devices or treated as official university CIE/SEE marks.
- **Official Revised Syllabus Coverage (52 Theory Topics + 12 Lab Experiments + 3 Self-Learning Exercises):**
  - **Unit 1 (20 Topics):** Language Processing & Python, Accessing Text Corpora & Lexical Resources (WordNet, NLTK), and Processing Raw Text (Web/Disk, Strings, Unicode, Regex, Normalization, Tokenization, Segmentation, Formatting).
  - **Unit 2 (13 Topics):** Categorizing & Tagging Words (Taggers, Python Dictionaries, Automatic, N-gram, Transformation-Based Tagging) and Classifying Text (Supervised Classification, Evaluation, Decision Trees, Naive Bayes, Maximum Entropy, Modelling Linguistic Patterns).
  - **Unit 3 (13 Topics):** Text Summarization & Information Extraction (Feature Matrix, SVD/LSA, Keyphrase Extraction, LDA Topic Modelling, Automated Document Summarization) and Text Similarity & Clustering (Information Retrieval, Feature Engineering, Cosine/Jaccard/Euclidean Similarity, Term & Document Similarity, K-Means & Clustering Greatest Movies of All Time).
  - **Unit 4 (6 Topics):** Semantic Analysis (WordNet, Lesk Word Sense Disambiguation, Named Entity Recognition, Semantic Representation) and Sentiment Analysis (VADER & Supervised ML).

## Interactive Features

1. **9-Section Experiential Learning Template** on every topic (Background, Motivation, Problem Statement, Reflexive Questions, Methodology with Diagrams & Math, Real-World Applications, 8-Cell Colab Lab, Open-Ended Challenge, Think–Pair–Share Reflection).
2. **Client-Side NLP Playground:** Live JavaScript demonstrations of 12 operations + **7 Fun with NLP** mini-games + **9 Analogy Cards**.
3. **Practical Laboratory (`B24EA0604` — 12 Prescribed Experiments):** Offline-safe & Colab-ready Python workflows covering Tokenization/Segmentation, Word Frequency & WordCloud, POS Tagging, Porter Stemmer vs WordNet Lemmatizer, Unigram & Bigram Language Models, Lesk WSD, Hidden Markov Model (Viterbi), Rule-Based NER, SVO Identification, English-Hindi Word Alignment, VADER Sentiment Analysis, and Pattern-Based Question Answering.
4. **Self-Learning & Enrichment Module:** Guided projects for Extracting Information from Text, Exploring 20 Newsgroups, and Stock Price Prediction with Regression, plus 3 ML best-practice stages.
5. **Downloadable `.ipynb` Notebooks & Colab Links:** All 64 notebooks (52 theory + 12 lab) are pre-generated in [`notebooks/`](./notebooks/) and [`public/notebooks/`](./public/notebooks/) and linked to `https://colab.research.google.com/github/muzabasha/nlpwp/blob/main/notebooks/...`.
6. **Assessment Centre:** 66 CO1–CO6 and Bloom's-mapped practice questions across all 7 required formats (MCQ, True/False, Fill-in-the-Blank, Match-the-Following, Predict-the-Output, Short Answer, Conceptual), alongside official 50% CIE / 50% SEE guidance.

## Local Development & Verification

```bash
npm install
npm run typecheck
npm run lint
npm run build        # Generates static export in ./out
npm test             # Runs Node unit & content tests
```

To regenerate all 64 `.ipynb` files after updating content:

```bash
node scripts/generate_notebooks.mjs
```

## Static Deployment (GitHub + Vercel)

- **Repository:** `https://github.com/muzabasha/nlpwp`
- **Next.js Config (`next.config.ts`):** `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`
- **Vercel Build Command:** `npm run build`
- **Vercel Output Directory:** `out`
