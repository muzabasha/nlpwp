# NLP Experiential Learning Platform (`B22EHS522`)

An interactive, static frontend-only educational web application built for **B.Tech V Semester Natural Language Processing (Course Code: B22EHS522, PE-SC, 3 Credits)**.

**Design Philosophy:**  
`LEARN → THINK → EXPLORE → EXPERIMENT → IMPLEMENT → INTERPRET → DISCUSS → INNOVATE`

## Key Architectural Guarantees

- **100% Static Frontend-Only:** Built with Next.js (`output: 'export'`), React, TypeScript, Tailwind CSS, and Lucide React. No backend servers, databases, API routes, login systems, or server-side Python execution.
- **Immediate Open Access:** Every unit, topic, experiment, quiz, and playground tool is immediately accessible without authentication.
- **Browser-Local Progress Only:** Optional learning progress, reflexive notes, and local quiz practice history are persisted only in the user's current browser via `localStorage` and are never synchronized across devices or treated as official university CIE/SEE marks.
- **Official Syllabus Coverage (47 Topics + 10 Practicals):**
  - **Unit 1 (11 Topics):** Language Processing and Python, Accessing Text Corpora, CFDs, Lexical Resources, WordNet, Introduction to NLTK.
  - **Unit 2 (22 Topics):** Processing Raw Text (Web/Disk I/O, Strings, Unicode, Regex, Word Patterns, Normalization, Regex Tokenization, Segmentation, Formatting) **+** Object-Oriented Programming in Java (Objects, Classes, Constructors, Static Members, Packages, Nested Classes, Javadoc, Interfaces, Static/Default/Private Interface Methods, Lambdas, Method & Constructor References, Local & Anonymous Classes — explained cleanly and separately from Python).
  - **Unit 3 (7 Topics):** Categorizing & Tagging Words (Word Categorization, Using a Tagger, Python Dictionaries, Automatic Tagging, N-gram Tagging, Transformation-Based Tagging, Determining Word Categories).
  - **Unit 4 (7 Topics):** Classifying Text (Supervised Classification, Examples, Evaluation, Decision Trees, Naive Bayes, Maximum Entropy, Modelling Linguistic Patterns).

## Interactive Features

1. **9-Section Experiential Learning Template** on every topic (Background, Motivation, Problem Statement, Reflexive Questions, Methodology with Diagrams & Math, Real-World Applications, 8-Cell Colab Lab, Open-Ended Challenge, Think–Pair–Share Reflection).
2. **Client-Side NLP Playground:** Live JavaScript demonstrations of 12 operations (word/sentence tokenization, normalization, lowercase, stopwords, stemming, lemmatization, frequency, N-grams, POS tagging, sentiment, and text classification) + **7 Fun with NLP** mini-games + **9 Analogy Cards**.
3. **Virtual Laboratory (10 Experiments):** Offline-executable Python workflows covering NLTK tokens, synthetic LinkedIn-style social network extraction (no restricted scraping), movie review sentiment, TF-IDF document clustering, machine translation + BLEU concepts, synthetic Twitter/X sentiment (no restricted scraping), speech & speaker concepts (explicitly warning basic acoustic similarity is not secure biometric authentication), extractive summarization, REVA University IVR simulation, and email spam classification.
4. **Downloadable `.ipynb` Notebooks & Colab Links:** All 57 notebooks (47 topics + 10 experiments) are pre-generated in [`notebooks/`](./notebooks/) and [`public/notebooks/`](./public/notebooks/) and linked to `https://colab.research.google.com/github/muzabasha/nlpwp/blob/main/notebooks/...`.
5. **Assessment Centre:** 48 CO1–CO6 and Bloom's-mapped practice questions across all 7 required formats (MCQ, True/False, Fill-in-the-Blank, Match-the-Following, Predict-the-Output, Short Answer, Conceptual), alongside official 50% CIE / 50% SEE guidance.

## Local Development & Verification

```bash
npm install
npm run typecheck
npm run lint
npm run build        # Generates static export in ./out
npm test             # Runs Node unit & content tests
```

To regenerate all 57 `.ipynb` files after updating content:

```bash
node scripts/generate_notebooks.mjs
```

## Static Deployment (GitHub + Vercel)

- **Repository:** `https://github.com/muzabasha/nlpwp`
- **Next.js Config (`next.config.ts`):** `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`
- **Vercel Build Command:** `npm run build`
- **Vercel Output Directory:** `out`
