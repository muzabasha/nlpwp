import type { TopicContent } from "@/types/nlp";

export const unit3Topics: TopicContent[] = [
  {
    "id": "u3-01",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 1,
    "slug": "text-summarization-and-information-extraction",
    "title": "Text Summarization and Information Extraction",
    "subtitle": "Distilling long documents into concise summaries and structured facts",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Distinguish between extractive and abstractive text summarization.",
      "Explain the sentence-ranking workflow and ROUGE-based summary evaluation.",
      "Define Information Extraction (IE) and its role in converting unstructured text into structured entities and relations.",
      "Identify real-world applications of summarization and IE in research papers, healthcare, and education."
    ],
    "analogy": {
      "title": "Highlighting a Textbook vs. Writing Revision Notes",
      "everydayExample": "Before an exam, some students take a yellow highlighter and mark the 5 most important sentences in a 10-page chapter (extractive), while others close the book and write a fresh 4-sentence paragraph in their own words (abstractive).",
      "nlpMapping": "Extractive summarization scores and selects existing sentences from the source text; abstractive summarization generates new phrasing. Meanwhile, Information Extraction builds the index card of key names, dates, and facts.",
      "keyTakeaway": "Summarization compresses volume while Information Extraction imposes structure."
    },
    "relatedPracticals": [
      "experiment-09"
    ],
    "background": {
      "summary": "Every day, organizations produce millions of clinical notes, academic papers, legal contracts, and news articles. Reading every document in full is impossible. Text Summarization automatically produces a shorter version that preserves the most important information, while Information Extraction (IE) scans unstructured prose to pull out structured records such as entities, events, and relationships.",
      "keyPoints": [
        "Extractive summarization selects top-ranked sentences verbatim from the source document.",
        "Abstractive summarization paraphrases and synthesizes new sentences using sequence-to-sequence or transformer models.",
        "Sentence ranking scores sentences using term frequency, TF-IDF weights, sentence position, or graph centrality (TextRank).",
        "Information Extraction transforms unstructured text into structured triples like (Entity1, Relation, Entity2).",
        "Summarization quality is commonly evaluated using ROUGE (Recall-Oriented Understudy for Gisting Evaluation) n-gram overlap."
      ],
      "terminology": [
        {
          "term": "Extractive Summarization",
          "definition": "Selecting and concatenating high-scoring sentences directly from the original text."
        },
        {
          "term": "Abstractive Summarization",
          "definition": "Generating novel summary sentences that capture the core meaning of the source."
        },
        {
          "term": "Information Extraction (IE)",
          "definition": "Automatically identifying structured entities, attributes, and relations from raw text."
        },
        {
          "term": "ROUGE Score",
          "definition": "A family of metrics comparing n-gram or longest-common-subsequence overlap between generated and reference summaries."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Information overload slows down doctors reviewing patient histories, researchers scanning arXiv, and students studying long reports.",
      "realWorldHook": "When Google Scholar shows a 2-line snippet or a hospital EHR highlights key diagnoses from a 12-page discharge note, summarization and IE are at work.",
      "careerRelevance": "Text analytics engineers, search engineers, and healthcare NLP developers routinely build extraction and summarization pipelines."
    },
    "problemStatement": {
      "statement": "Given a multi-paragraph article, how can a program both produce a 2-sentence summary and extract structured facts (who, what, where) without human reading?",
      "inputs": "A raw multi-sentence document string.",
      "expectedOutput": "A ranked 2-sentence summary and a list of extracted (Entity, Role/Value) pairs.",
      "keyChallenges": [
        "Determining which words carry topical weight versus filler stopwords.",
        "Avoiding redundant sentences that repeat the same point.",
        "Handling varied phrasing when extracting structured facts."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-01-rq1",
        "question": "Why is extractive summarization usually safer than abstractive summarization in medical or legal domains?",
        "hint": "Think about factual hallucination.",
        "explanation": "Extractive methods quote existing sentences verbatim, reducing the risk of inventing false facts.",
        "sampleAnswer": "Because extractive summaries copy verified source sentences directly, they avoid introducing fabricated numbers or claims."
      },
      {
        "id": "u3-01-rq2",
        "question": "If a sentence has 50 words and another has 8 words, why might raw word-score summing unfairly favor the 50-word sentence?",
        "hint": "Consider normalization by sentence length.",
        "explanation": "Longer sentences naturally accumulate more word scores unless normalized by token count.",
        "sampleAnswer": "Summing scores without dividing by sentence length biases selection toward long, rambling sentences."
      },
      {
        "id": "u3-01-rq3",
        "question": "How does Information Extraction differ from Text Summarization?",
        "hint": "Paragraph output vs. table/record output.",
        "explanation": "Summarization outputs readable prose; IE outputs structured fields like Person, Organization, or Date.",
        "sampleAnswer": "Summarization produces a shorter prose passage, whereas IE populates structured database fields or entity-relation triples."
      }
    ],
    "methodology": {
      "overview": "An extractive summarization and IE pipeline cleans the text, splits it into sentences, scores words by frequency or TF-IDF, ranks sentences, and runs pattern/entity rules in parallel to populate structured fields.",
      "algorithmSteps": [
        "Segment the input document into sentences and tokenize each sentence.",
        "Remove stopwords and punctuation to compute content-word importance scores.",
        "Score each sentence as the normalized sum of its content-word weights.",
        "Select the top-k sentences and restore their original document order for coherence.",
        "Apply regex or NER patterns to extract structured facts (dates, metrics, organizations)."
      ],
      "mathRepresentation": {
        "formula": "\\text{Score}(S_i) = \\frac{1}{|S_i|} \\sum_{w \\in S_i} \\text{weight}(w)",
        "explanation": "Normalized sentence score prevents long sentences from dominating purely by length.",
        "variables": [
          {
            "symbol": "S_i",
            "meaning": "The i-th sentence in the document"
          },
          {
            "symbol": "|S_i|",
            "meaning": "Number of content tokens in sentence S_i"
          },
          {
            "symbol": "\\text{weight}(w)",
            "meaning": "Normalized frequency or TF-IDF weight of word w"
          }
        ],
        "illustration": "Extractive summarization scores each sentence s_i in a document by combining its key-term weights, and selects the top-k sentences that maximize relevance within a length budget.",
        "example": "If a 5-sentence article has sentence scores [0.42, 0.88, 0.31, 0.79, 0.25] and budget k = 2, the summary keeps sentences s_2 (0.88) and s_4 (0.79)."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "5-sentence news article",
          "operation": "Sentence & word tokenization",
          "output": "List of sentences & tokens"
        },
        {
          "stage": "Process",
          "input": "Filtered content words",
          "operation": "Compute word weights & sentence scores",
          "output": "Ranked sentence indices"
        },
        {
          "stage": "Output",
          "input": "Top-2 sentences + Regex IE",
          "operation": "Order & format",
          "output": "2-sentence summary + extracted facts"
        }
      ],
      "diagram": {
        "title": "Dual Summarization & Information Extraction Pipeline",
        "caption": "Parallel paths from raw document to prose summary and structured records.",
        "type": "flow",
        "nodes": [
          {
            "id": "raw",
            "label": "Raw Document",
            "sublabel": "Unstructured text"
          },
          {
            "id": "prep",
            "label": "Sentence & Token Split",
            "sublabel": "Stopword filtering"
          },
          {
            "id": "sum",
            "label": "Sentence Ranking",
            "sublabel": "Top-k Extractive Summary",
            "highlight": true
          },
          {
            "id": "ie",
            "label": "Pattern / Entity Rules",
            "sublabel": "Structured Triples",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Research Papers",
        "application": "Automated abstract/TL;DR generation and citation-claim extraction.",
        "impact": "Helps scholars screen dozens of papers in minutes."
      },
      {
        "domain": "Healthcare",
        "application": "Extracting medication dosages, symptoms, and lab values from clinical notes.",
        "impact": "Reduces manual chart review errors."
      },
      {
        "domain": "Education",
        "application": "Generating study flashcards and chapter summaries from lecture transcripts.",
        "impact": "Supports faster student revision."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-01-text-summarization-and-information-extraction.ipynb",
      "primaryLanguage": "python",
      "overview": "Offline-safe Python demonstration of frequency-based extractive summarization, ROUGE-1 overlap, and regex-based Information Extraction.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup Sample Document",
          "language": "python",
          "code": "import re\nfrom collections import Counter\n\ndoc = (\n    'Natural Language Processing enables computers to understand human language. '\n    'In 2024, hospitals used NLP systems to summarize 15000 patient discharge notes daily. '\n    'Extractive summarization selects the most informative sentences directly from text. '\n    'Information extraction pulls structured facts like dates and counts into databases. '\n    'Students in Bengaluru built an open-source summarizer for research papers.'\n)\nprint('Document length (chars):', len(doc))",
          "explanation": "Define a multi-sentence offline document for both summarization and IE.",
          "expectedOutput": "Document length (chars): 397"
        },
        {
          "cellNumber": 2,
          "title": "Sentence Segmentation",
          "language": "python",
          "code": "sentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', doc) if s.strip()]\nfor idx, s in enumerate(sentences, 1):\n    print(f'S{idx}: {s}')",
          "explanation": "Split the document into clean sentences using punctuation boundaries.",
          "expectedOutput": "S1..S5 printed sequentially"
        },
        {
          "cellNumber": 3,
          "title": "Tokenization & Stopword Filtering",
          "language": "python",
          "code": "stopwords = {'to', 'in', 'the', 'and', 'for', 'an', 'of', 'from', 'like', 'into'}\nwords = [w.lower() for w in re.findall(r'[A-Za-z]+', doc) if w.lower() not in stopwords]\nfreq = Counter(words)\nmax_f = max(freq.values())\nweights = {w: c / max_f for w, c in freq.items()}\nprint('Top 6 weighted words:', sorted(weights.items(), key=lambda x: -x[1])[:6])",
          "explanation": "Compute normalized term weights after removing stopwords.",
          "expectedOutput": "Top 6 weighted words with normalized scores"
        },
        {
          "cellNumber": 4,
          "title": "Normalized Sentence Scoring",
          "language": "python",
          "code": "scores = []\nfor idx, s in enumerate(sentences):\n    toks = [w.lower() for w in re.findall(r'[A-Za-z]+', s) if w.lower() not in stopwords]\n    score = sum(weights.get(t, 0) for t in toks) / max(len(toks), 1)\n    scores.append((idx, round(score, 3), s))\nfor idx, sc, s in sorted(scores, key=lambda x: -x[1]):\n    print(f'S{idx+1} ({sc}): {s}')",
          "explanation": "Rank sentences by average content-word weight.",
          "expectedOutput": "Ranked sentences S1..S5"
        },
        {
          "cellNumber": 5,
          "title": "Generate Top-2 Extractive Summary",
          "language": "python",
          "code": "top_two = sorted(sorted(scores, key=lambda x: -x[1])[:2], key=lambda x: x[0])\nsummary = ' '.join(s for _, _, s in top_two)\nprint('Summary:', summary)",
          "explanation": "Pick top 2 sentences and restore original narrative order.",
          "expectedOutput": "2-sentence extractive summary"
        },
        {
          "cellNumber": 6,
          "title": "Rule-Based Information Extraction",
          "language": "python",
          "code": "years = re.findall(r'\\b(19\\d{2}|20\\d{2})\\b', doc)\nquantities = re.findall(r'\\b(\\d+\\s+[a-z]+\\s+[a-z]+)\\b', doc)\nplaces = re.findall(r'\\bin\\s+([A-Z][a-z]+)\\b', doc)\nprint('Years:', years)\nprint('Quantities:', quantities)\nprint('Locations:', places)",
          "explanation": "Extract structured years, quantities, and locations from prose.",
          "expectedOutput": "Years: ['2024'], Quantities: ['15000 patient discharge'], Locations: ['Bengaluru']"
        },
        {
          "cellNumber": 7,
          "title": "Simple ROUGE-1 Evaluation",
          "language": "python",
          "code": "reference = 'Extractive summarization selects informative sentences while NLP summarizes patient notes.'\nref_set = set(re.findall(r'[a-z]+', reference.lower())) - stopwords\nsum_set = set(re.findall(r'[a-z]+', summary.lower())) - stopwords\nrecall = len(ref_set & sum_set) / len(ref_set)\nprecision = len(ref_set & sum_set) / max(len(sum_set), 1)\nprint(f'ROUGE-1 Precision={precision:.2f}, Recall={recall:.2f}')",
          "explanation": "Compute unigram overlap against a reference summary.",
          "expectedOutput": "ROUGE-1 Precision and Recall values"
        },
        {
          "cellNumber": 8,
          "title": "Structured Output Dictionary",
          "language": "python",
          "code": "record = {'summary': summary, 'entities': {'years': years, 'locations': places}}\nprint(record)",
          "explanation": "Package both summary and extracted facts into a JSON-ready record.",
          "expectedOutput": "Dictionary with summary and entities"
        }
      ]
    },
    "challenge": {
      "id": "u3-01-ch1",
      "title": "Redundancy-Aware Summarizer",
      "problem": "Extend the sentence scorer so that if a candidate sentence shares more than 60% of its words with an already selected sentence, it is skipped in favor of the next distinct sentence.",
      "input": "A 6-sentence article with two near-duplicate sentences.",
      "expectedOutput": "A 2-sentence summary with low redundancy.",
      "constraints": [
        "Use pure Python.",
        "Preserve original sentence order in final output."
      ],
      "hints": [
        "Compute Jaccard overlap between candidate tokens and selected tokens."
      ],
      "evaluationCriteria": [
        "Correct Jaccard overlap check",
        "Non-redundant 2-sentence output"
      ],
      "sampleSolution": "selected = []\nfor idx, sc, s in sorted(scores, key=lambda x: -x[1]):\n    cand = set(s.lower().split())\n    if all(len(cand & set(x[2].lower().split())) / len(cand | set(x[2].lower().split())) <= 0.6 for x in selected):\n        selected.append((idx, sc, s))\n    if len(selected) == 2:\n        break",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "When should a product team choose extractive summarization over abstractive LLM summarization?",
      "pairGuidance": "Compare latency, cost, and hallucination risk in healthcare vs. social media.",
      "sampleResponses": [
        {
          "persona": "Healthcare Engineer",
          "response": "Extractive summarization guarantees every word comes from the clinician's note, making auditing easy."
        },
        {
          "persona": "News Editor",
          "response": "Abstractive summarization produces smoother headlines, provided a human or fact-checker verifies numbers."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Extractive vs. Abstractive Summarization & OpenIE Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts extractive sentence selection with abstractive generation and demonstrates Open Information Extraction `(Subject, Relation, Object)` triples.",
        "points": [
          "Project a 4-sentence news paragraph and compare an extractive 2-sentence summary vs an abstractive 1-sentence paraphrase.",
          "Highlight the trade-off: extractive = 0 factual hallucination but possible dangling pronouns; abstractive = fluent but hallucination risk.",
          "Extract `(Subject, Relation, Object)` triples from `'Google acquired DeepMind in 2014'` -> `('Google', 'acquired', 'DeepMind')`.",
          "Discuss why medical/legal systems prefer extractive or verified hybrid pipelines."
        ],
        "communicationPrompt": "Tell your neighbor in 20 seconds why extractive summarization cannot invent a wrong number (`500 mg` vs `50 mg`), whereas abstractive summarization can.",
        "solution": {
          "summary": "Extractive summarization copies verbatim source spans (high faithfulness); IE turns unstructured prose into structured `(S, R, O)` knowledge triples.",
          "technicalSteps": [
            "Score sentences by keyword overlap/TF-IDF and select top-k in original order.",
            "Extract `(NP, VP, NP)` triples via regex/POS patterns."
          ],
          "codeOrWorkedExample": "sent = \"Google acquired DeepMind in 2014.\"\n# Toy triple extraction\nparts = sent.rstrip(\".\").split()\ntriple = (parts[0], parts[1], parts[2])\nprint(\"Extracted IE Triple:\", triple)",
          "language": "python",
          "expectedOutput": "Extracted IE Triple: ('Google', 'acquired', 'DeepMind')",
          "keyTakeaway": "Choose extractive summarization when factual grounding is non-negotiable."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Sentence-Score Extractive Summarizer",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a frequency-based extractive summarizer and test preserving original sentence order vs score order.",
        "points": [
          "Compute non-stopword word frequencies across a 4-sentence paragraph.",
          "Score each sentence as `sum(freq[w]) / len(words)` (length-normalized).",
          "Pairs verify why sorting top-2 by score first, then re-sorting by original sentence index preserves narrative flow.",
          "Test what happens without length normalization (long sentences always win!)."
        ],
        "communicationPrompt": "Explain to your partner why dividing sentence score by `len(words)` prevents long, rambling sentences from dominating.",
        "solution": {
          "summary": "Length-normalized word-frequency scoring + original-order reconstruction yields clean, coherent extractive summaries.",
          "technicalSteps": [
            "Count content words.",
            "Score sentences normalized by token count.",
            "Pick top-k indices and sort indices ascending."
          ],
          "codeOrWorkedExample": "from collections import Counter\nSTOP = {\"the\", \"is\", \"a\", \"in\", \"and\", \"to\"}\nsents = [\n    \"NLP helps computers understand human language.\",\n    \"It powers search engines and chatbots.\",\n    \"Today is a sunny day.\",\n    \"Language models summarize long reports quickly.\"\n]\nfreq = Counter(w.lower().strip(\".\") for s in sents for w in s.split() if w.lower() not in STOP)\nscored = sorted(((sum(freq[w.lower().strip(\".\")] for w in s.split()) / len(s.split()), i, s) for i, s in enumerate(sents)), reverse=True)\ntop2 = sorted(scored[:2], key=lambda x: x[1])\nfor _, i, s in top2:\n    print(f\"[{i}] {s}\")",
          "language": "python",
          "expectedOutput": "[0] NLP helps computers understand human language.\n[1] It powers search engines and chatbots.",
          "keyTakeaway": "Always restore original sentence order after selecting top-scoring extractive sentences."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Dangling Anaphora & IE Relation Audit",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs spot dangling pronouns in an extractive summary and propose a pre-extraction resolution rule.",
        "points": [
          "Given S0: `'Dr. Rao published a paper.'`, S1: `'She tested it on 5 corpora.'`, S2: `'The weather was warm.'`.",
          "Suppose S1 scores highest and gets extracted alone: `'She tested it on 5 corpora.'`",
          "Identify the two dangling pronouns (`She`, `it`) and trace their antecedents in S0.",
          "Present a 2-step rule to another pair for resolving pronouns before summarization."
        ],
        "communicationPrompt": "Explain to peers why dangling anaphora is the #1 coherence failure in extractive summarization.",
        "solution": {
          "summary": "Extracting a sentence without its antecedent breaks readability; resolving pronouns or including lead context fixes it.",
          "technicalSteps": [
            "Replace `She -> Dr. Rao` and `it -> the paper` before or during extraction."
          ],
          "codeOrWorkedExample": "s1 = \"She tested it on 5 corpora.\"\nresolved = s1.replace(\"She\", \"Dr. Rao\").replace(\" it \", \" the paper \")\nprint(\"Resolved:\", resolved)",
          "language": "python",
          "expectedOutput": "Resolved: Dr. Rao tested the paper on 5 corpora.",
          "keyTakeaway": "Coreference resolution before extraction eliminates dangling pronouns."
        }
      },
      {
        "level": 4,
        "title": "News-Article Triple & Summary Extractor",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students summarize a 5-sentence article and extract 3 `(Entity, Verb, Object)` facts, comparing extractive vs manual summary.",
        "points": [
          "Pick a 5-sentence news snippet.",
          "Run your length-normalized extractive scorer to pick 2 sentences.",
          "Manually list 3 `(Subject, Relation, Object)` triples.",
          "Share with a peer whether the 2-sentence summary captured all 3 key facts."
        ],
        "communicationPrompt": "Write 2 sentences comparing factual completeness of your extractive summary vs manual triples.",
        "solution": {
          "summary": "Combining extractive summaries with structured triples provides both readable prose and database-ready facts.",
          "technicalSteps": [
            "Score sentences, select top-2, and verify triple coverage."
          ],
          "codeOrWorkedExample": "triples = [(\"ISRO\", \"launched\", \"satellite\"), (\"Team\", \"verified\", \"telemetry\")]\nprint(\"Fact coverage:\", len(triples), \"triples extracted\")",
          "language": "python",
          "expectedOutput": "Fact coverage: 2 triples extracted",
          "keyTakeaway": "IE triples complement summaries by indexing structured facts."
        }
      }
    ]
  },
  {
    "id": "u3-02",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 2,
    "slug": "text-normalization-and-its-applications",
    "title": "Text Normalization and Its Applications",
    "subtitle": "Standardizing raw text so summarization, topic models, and search engines compare apples to apples",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain why text normalization precedes keyphrase extraction, topic modelling, and document clustering.",
      "Build a reusable normalization pipeline combining lowercasing, punctuation removal, stopword filtering, and lemmatization.",
      "Evaluate how normalization choices affect vocabulary size and downstream accuracy."
    ],
    "analogy": {
      "title": "The Campus Library Catalog Clerk",
      "everydayExample": "Before shelving returned books, a clerk removes sticky notes, straightens crooked covers, and writes titles in one standard format so 'ai books!', 'AI-Books', and 'AI Book' land on the same shelf.",
      "nlpMapping": "For our Intelligent Campus Library Assistant, raw input 'Find me books about AI and NLP, please!' is normalized into ['find', 'book', 'ai', 'nlp'] so it matches catalog entries reliably.",
      "keyTakeaway": "Normalization collapses noisy spelling variations into clean canonical tokens."
    },
    "relatedPracticals": [
      "experiment-07",
      "experiment-08",
      "experiment-09"
    ],
    "background": {
      "summary": "Text normalization converts messy, inconsistent human text into a canonical form suitable for statistical and graph-based NLP algorithms. In Unit 3 tasks—summarization, LSI, LDA, cosine similarity, and clustering—unnormalized text fragments identical concepts across multiple columns of the document-term matrix.",
      "keyPoints": [
        "Case folding unifies 'NLP', 'Nlp', and 'nlp'.",
        "Punctuation and symbol stripping removes noise like 'please!' or '(2026)'.",
        "Stopword removal drops high-frequency function words ('the', 'about', 'and').",
        "Lemmatization reduces inflected forms ('books' → 'book', 'running' → 'run') while keeping valid dictionary words.",
        "Over-normalization can destroy meaning (e.g., removing 'not' flips sentiment, lowercasing hides proper nouns in NER)."
      ],
      "terminology": [
        {
          "term": "Canonical Form",
          "definition": "A single standard representation mapped from multiple surface variants."
        },
        {
          "term": "Stopwords",
          "definition": "Frequent function words that carry little topical discrimination."
        },
        {
          "term": "Lemmatization",
          "definition": "Morphological reduction of a word to its dictionary base form (lemma)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Without normalization, 'Book', 'books', 'book!' and 'BOOKS' become 4 separate features, inflating memory and hurting similarity scores.",
      "realWorldHook": "Every search engine, spam filter, and legal discovery tool runs a tailored normalization pipeline before indexing.",
      "careerRelevance": "Data preprocessing accounts for the majority of real-world NLP engineering effort and directly governs model quality."
    },
    "problemStatement": {
      "statement": "Transform heterogeneous campus library queries and book blurbs into clean, canonical token lists ready for vectorization and topic modelling.",
      "inputs": "Raw strings containing mixed casing, punctuation, stopwords, and inflections.",
      "expectedOutput": "Normalized token lists and vocabulary-reduction statistics.",
      "keyChallenges": [
        "Preserving domain acronyms like 'AI' and 'NLP' while removing noise.",
        "Avoiding loss of negation cues when sentiment is needed."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-02-rq1",
        "question": "Why might aggressive stopword removal hurt a sentiment analyzer even though it helps an LDA topic model?",
        "hint": "Think about words like 'not', 'no', and 'never'.",
        "explanation": "LDA seeks content-bearing topics, whereas sentiment relies heavily on negation modifiers.",
        "sampleAnswer": "Removing 'not' turns 'not good' into 'good', inverting polarity. Topic models usually ignore negation, so they tolerate stopword stripping better."
      },
      {
        "id": "u3-02-rq2",
        "question": "When should you prefer lemmatization over stemming in summarization?",
        "hint": "Consider whether humans read the extracted keyphrases.",
        "explanation": "Lemmatization produces readable dictionary words; stemming can chop words into stems like 'comput' or 'studi'.",
        "sampleAnswer": "When presenting extracted keyphrases or topic labels to end users, lemmatization keeps words legible and accurate."
      }
    ],
    "methodology": {
      "overview": "Apply a sequential normalization pipeline tailored to downstream Unit 3 analytics.",
      "algorithmSteps": [
        "Case-fold raw text to lowercase.",
        "Strip punctuation, HTML, and extraneous whitespace using regex.",
        "Tokenize text into candidate word tokens.",
        "Remove stopwords and overly short noise tokens.",
        "Lemmatize tokens (or stem when speed outweighs readability).",
        "Join or pass tokens to TF-IDF, LSI, LDA, or TextRank."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "\"Find me books about AI and NLP, please!\"",
          "operation": "Lowercase + strip punctuation",
          "output": "\"find me books about ai and nlp please\""
        },
        {
          "stage": "Filter",
          "input": "['find','me','books','about','ai','and','nlp','please']",
          "operation": "Stopword removal",
          "output": "['find','books','ai','nlp']"
        },
        {
          "stage": "Normalize",
          "input": "['find','books','ai','nlp']",
          "operation": "Lemmatization",
          "output": "['find','book','ai','nlp']"
        }
      ],
      "diagram": {
        "title": "Text Normalization Pipeline",
        "caption": "From raw student request to clean feature tokens.",
        "type": "flow",
        "nodes": [
          {
            "id": "raw",
            "label": "Raw Text",
            "sublabel": "Find me books..."
          },
          {
            "id": "clean",
            "label": "Clean & Lower",
            "sublabel": "Regex strip"
          },
          {
            "id": "stop",
            "label": "Stopwords Out",
            "sublabel": "Drop 'me','and'"
          },
          {
            "id": "lemma",
            "label": "Lemmatize",
            "sublabel": "books → book",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "d_{\\text{norm}} = \\big[\\text{lemmatize}(\\text{lower}(w)) \\;\\big|\\; w \\in f_{\\text{tok}}(d) \\setminus (S_{\\text{stop}} \\cup P_{\\text{punct}})\\big]",
        "explanation": "Text normalization maps a raw document d into a canonical token sequence by lowercasing, removing stopwords and punctuation, and reducing inflected words to their dictionary lemmas.",
        "variables": [
          {
            "symbol": "d",
            "meaning": "Raw input document string."
          },
          {
            "symbol": "f_{\\text{tok}}(d)",
            "meaning": "Tokenized word list extracted from document d."
          },
          {
            "symbol": "S_{\\text{stop}}",
            "meaning": "Stopword set (e.g., 'the', 'is', 'and')."
          },
          {
            "symbol": "P_{\\text{punct}}",
            "meaning": "Punctuation symbol set."
          },
          {
            "symbol": "\\text{lemmatize}(\\cdot)",
            "meaning": "Morphological reduction to canonical base form."
          },
          {
            "symbol": "d_{\\text{norm}}",
            "meaning": "Normalized token sequence ready for indexing or modeling."
          }
        ],
        "illustration": "Normalization acts like a 3-stage laundry filter: strip punctuation and stopwords, fold uppercase to lowercase, and collapse inflections ('studies', 'studying' -> 'study').",
        "example": "For d = 'The students were studying NLP!', removing 'The' and 'were' (stopwords) and '!' (punct), lowercasing, and lemmatizing yields d_norm = ['student', 'study', 'nlp']."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Enterprise Search",
        "application": "Normalizing product titles and customer queries in e-commerce.",
        "impact": "Matches 'running shoes' to 'Run Shoe' reliably."
      },
      {
        "domain": "Academic Indexing",
        "application": "Deduplicating keywords across research paper abstracts.",
        "impact": "Improves citation clustering and topic trends."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-02-text-normalization-and-its-applications.ipynb",
      "primaryLanguage": "python",
      "overview": "Build and evaluate a reusable NLTK normalization pipeline on the campus library query and book blurbs.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & NLTK Downloads",
          "language": "python",
          "code": "import re\nimport nltk\nfor res in ['punkt', 'punkt_tab', 'stopwords', 'wordnet']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import stopwords\nfrom nltk.stem import WordNetLemmatizer, PorterStemmer\nprint('Normalization toolkit ready!')",
          "explanation": "Import regex and NLTK resources safely for Google Colab.",
          "expectedOutput": "Normalization toolkit ready!"
        },
        {
          "cellNumber": 2,
          "title": "Campus Library Query & Corpus",
          "language": "python",
          "code": "query = \"Find me books about AI and NLP, please!\"\ndocs = [\n    \"Artificial Intelligence: Modern approaches to AI systems and reasoning.\",\n    \"Hands-on Natural Language Processing with Python and NLP tools.\",\n    \"Library Guide: Finding the best books about machine learning!\"\n]\nprint('Query:', query)",
          "explanation": "Define our continuous story query and three mini catalog descriptions.",
          "expectedOutput": "Query: Find me books about AI and NLP, please!"
        },
        {
          "cellNumber": 3,
          "title": "Lowercasing & Regex Cleaning",
          "language": "python",
          "code": "def basic_clean(text):\n    text = text.lower()\n    text = re.sub(r'[^a-z\\s]', ' ', text)\n    return re.sub(r'\\s+', ' ', text).strip()\nprint(basic_clean(query))",
          "explanation": "Fold case and remove punctuation while preserving whitespace boundaries.",
          "expectedOutput": "find me books about ai and nlp please"
        },
        {
          "cellNumber": 4,
          "title": "Stopword Filtering",
          "language": "python",
          "code": "stop_words = set(stopwords.words('english')) | {'please'}\ntokens = [t for t in basic_clean(query).split() if t not in stop_words]\nprint('Filtered tokens:', tokens)",
          "explanation": "Drop high-frequency function words and polite filler.",
          "expectedOutput": "Filtered tokens: ['find', 'books', 'ai', 'nlp']"
        },
        {
          "cellNumber": 5,
          "title": "Lemmatization vs Stemming",
          "language": "python",
          "code": "lemmatizer = WordNetLemmatizer()\nstemmer = PorterStemmer()\nprint('Lemmas:', [lemmatizer.lemmatize(t) for t in tokens])\nprint('Stems :', [stemmer.stem(t) for t in tokens])",
          "explanation": "Compare readable WordNet lemmas with aggressive Porter stems.",
          "expectedOutput": "Lemmas: ['find', 'book', 'ai', 'nlp']"
        },
        {
          "cellNumber": 6,
          "title": "Reusable Normalization Function",
          "language": "python",
          "code": "def normalize_text(text):\n    cleaned = basic_clean(text)\n    return [lemmatizer.lemmatize(t) for t in cleaned.split() if t not in stop_words and len(t) > 1]\nfor i, d in enumerate(docs, 1):\n    print(f'Doc {i}:', normalize_text(d))",
          "explanation": "Package the full pipeline into a reusable function for downstream Unit 3 models.",
          "expectedOutput": "Normalized token lists for Doc 1–3"
        },
        {
          "cellNumber": 7,
          "title": "Vocabulary Reduction Check",
          "language": "python",
          "code": "raw_vocab = set(' '.join([query] + docs).split())\nnorm_vocab = set(t for d in [query] + docs for t in normalize_text(d))\nprint('Raw vocab:', len(raw_vocab), '| Normalized vocab:', len(norm_vocab))",
          "explanation": "Measure how normalization shrinks feature dimensionality.",
          "expectedOutput": "Raw vocab > Normalized vocab"
        },
        {
          "cellNumber": 8,
          "title": "Query-Document Overlap After Normalization",
          "language": "python",
          "code": "q_set = set(normalize_text(query))\nfor i, d in enumerate(docs, 1):\n    overlap = q_set & set(normalize_text(d))\n    print(f'Doc {i} matched terms:', sorted(overlap))",
          "explanation": "Verify that normalization aligns query terms with catalog descriptions.",
          "expectedOutput": "Doc 1: ['ai'], Doc 2: ['nlp'], Doc 3: ['book']"
        }
      ]
    },
    "challenge": {
      "id": "u3-02-ch1",
      "title": "Preserve Negation During Normalization",
      "problem": "Modify normalize_text so words like 'not', 'no', and 'never' are kept even though they appear in NLTK's stopword list.",
      "input": "\"This AI book is not boring and never confusing.\"",
      "expectedOutput": "['ai', 'book', 'not', 'boring', 'never', 'confusing']",
      "constraints": [
        "Must retain negation terms.",
        "Must remain lowercase and punctuation-free."
      ],
      "hints": [
        "Subtract {'not', 'no', 'never'} from stop_words."
      ],
      "evaluationCriteria": [
        "Correct negation preservation",
        "Clean output tokens"
      ],
      "sampleSolution": "neg_keep = {'not', 'no', 'never'}\ncustom_stops = set(stopwords.words('english')) - neg_keep\ndef norm_keep_neg(text):\n    cleaned = re.sub(r'[^a-z\\s]', ' ', text.lower()).split()\n    return [lemmatizer.lemmatize(t) for t in cleaned if t not in custom_stops]\nprint(norm_keep_neg('This AI book is not boring and never confusing.'))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "If you lowercase 'US' (United States) and 'us' (pronoun), what error can enter an information extraction pipeline?",
      "pairGuidance": "Think about stopword removal after lowercasing.",
      "sampleResponses": [
        {
          "persona": "Library Systems Engineer",
          "response": "Lowercasing turns the country 'US' into the pronoun 'us', which stopword removal then deletes—losing geographic information."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Text Normalization and Its Applications",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of Text Normalization and Its Applications in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from canonical token normalization.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain Text Normalization and Its Applications to a first-year student without using jargon.",
        "solution": {
          "summary": "Text Normalization and Its Applications transforms raw text signals into structured representations using canonical token normalization.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply canonical token normalization to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "Normalization shrinks noisy vocabulary while preserving semantic signal."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: Text Normalization and Its Applications",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling canonical token normalization.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running canonical token normalization produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "tokens = [lemmatizer.lemmatize(t) for t in 'Find me books about AI and NLP'.lower().split() if t not in {'me','and'}]\nprint(tokens)",
          "language": "python",
          "expectedOutput": "['find', 'book', 'about', 'ai', 'nlp']",
          "keyTakeaway": "Normalization shrinks noisy vocabulary while preserving semantic signal."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: Text Normalization and Its Applications",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of canonical token normalization in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive canonical token normalization is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: Text Normalization and Its Applications",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by Text Normalization and Its Applications.",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs canonical token normalization with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "Normalization shrinks noisy vocabulary while preserving semantic signal."
        }
      }
    ]
  },
  {
    "id": "u3-03",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 3,
    "slug": "keyphrase-extraction",
    "title": "Keyphrase Extraction",
    "subtitle": "Identifying salient multi-word phrases using TF-IDF, n-grams, and POS patterns",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Distinguish single-word keywords from multi-word keyphrases.",
      "Apply n-gram TF-IDF and frequency-relevance scoring to extract keyphrases.",
      "Filter candidate phrases using linguistic patterns (e.g., Adjective + Noun)."
    ],
    "analogy": {
      "title": "Index Terms at the Back of a Textbook",
      "everydayExample": "A textbook index does not list 'learning' or 'natural' separately when the real concept is 'natural language processing' or 'singular value decomposition'.",
      "nlpMapping": "Keyphrase extraction finds multi-word noun phrases that best summarize a document's core topics.",
      "keyTakeaway": "Multi-word phrases carry far more precision than isolated unigrams."
    },
    "relatedPracticals": [
      "experiment-09"
    ],
    "background": {
      "summary": "Keyphrase extraction automatically identifies the handful of words or short phrases that capture the main topics of a document. Unlike simple word clouds that split 'machine' and 'learning', keyphrase extractors generate candidate n-grams (bigrams/trigrams) or POS-filtered noun phrases and rank them by TF-IDF, collocation strength, or graph centrality.",
      "keyPoints": [
        "Candidate generation extracts n-grams (typically 1- to 3-grams) or noun-phrase chunks.",
        "Statistical scoring ranks candidates using TF-IDF across a reference corpus.",
        "Phrase length and boundary stopwords (e.g., 'of the') are filtered to keep phrases clean.",
        "Widely used for academic paper tagging, SEO metadata, and literature search."
      ],
      "terminology": [
        {
          "term": "Keyphrase",
          "definition": "A single word or multi-word expression representing a document's main concept."
        },
        {
          "term": "Collocation",
          "definition": "Words that co-occur together significantly more often than by chance."
        },
        {
          "term": "Candidate Filtering",
          "definition": "Removing stopword-bounded or non-noun-phrase n-grams before ranking."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Digital libraries like IEEE Xplore and PubMed rely on keyphrases to index millions of papers.",
      "realWorldHook": "When you upload a PDF to a research portal and it auto-suggests tags like 'sentiment analysis' and 'word sense disambiguation', keyphrase extraction is running.",
      "careerRelevance": "Document tagging and enterprise search teams use keyphrase extraction to build facets and filters."
    },
    "problemStatement": {
      "statement": "Extract the top 5 multi-word keyphrases from a technical abstract using n-gram TF-IDF and clean filtering.",
      "inputs": "A collection of 4 short technical abstracts.",
      "expectedOutput": "Top 5 ranked keyphrases per abstract.",
      "keyChallenges": [
        "Avoiding sub-phrase redundancy (e.g., returning both 'natural language' and 'natural language processing')."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-03-rq1",
        "question": "Why is 'machine learning' a better keyphrase than 'machine' and 'learning' separately?",
        "hint": "Think about semantic specificity.",
        "explanation": "'Machine' alone could mean a lathe or engine; together they name a specific AI field.",
        "sampleAnswer": "Combined bigrams disambiguate meaning and represent the exact technical concept."
      },
      {
        "id": "u3-03-rq2",
        "question": "How can we prevent 'the' from appearing at the start or end of a 2-gram keyphrase?",
        "hint": "Consider stopword filtering or POS patterns.",
        "explanation": "Filtering out n-grams starting or ending with stopwords keeps only contentful phrases.",
        "sampleAnswer": "Use stop_words='english' or require that first and last tokens are nouns/adjectives."
      }
    ],
    "methodology": {
      "overview": "Generate 1- to 3-gram candidates using TfidfVectorizer with stopword removal, score each candidate across the corpus, and rank the top phrases for the target document.",
      "algorithmSteps": [
        "Preprocess documents (lowercase, remove punctuation).",
        "Extract n-grams for n in {1, 2, 3} with English stopwords removed.",
        "Fit TfidfVectorizer to weight rare, locally frequent phrases highest.",
        "Sort terms by TF-IDF score for the target document and deduplicate overlapping sub-phrases."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Research abstract",
          "operation": "Extract 1-3 grams",
          "output": "Candidate phrases"
        },
        {
          "stage": "Process",
          "input": "Corpus TF-IDF",
          "operation": "Score & rank",
          "output": "Weighted phrase list"
        },
        {
          "stage": "Output",
          "input": "Top 5 phrases",
          "operation": "Display tags",
          "output": "['topic modelling', ...]"
        }
      ],
      "diagram": {
        "title": "Keyphrase Extraction Workflow",
        "caption": "From raw abstract to ranked multi-word index tags.",
        "type": "flow",
        "nodes": [
          {
            "id": "doc",
            "label": "Target Abstract",
            "sublabel": "Plus reference corpus"
          },
          {
            "id": "cand",
            "label": "N-gram Candidates",
            "sublabel": "1–3 word phrases"
          },
          {
            "id": "score",
            "label": "TF-IDF Ranking",
            "sublabel": "Frequency × Rarity",
            "highlight": true
          },
          {
            "id": "tags",
            "label": "Top Keyphrases",
            "sublabel": "Clean index tags"
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\text{Score}(p) = \\text{TF\\text{-}IDF}(p, d) \\times \\big(1 + \\alpha \\cdot \\text{pos}(p, d)\\big), \\quad \\text{TF\\text{-}IDF}(p,d) = \\text{tf}(p,d) \\cdot \\log\\frac{N}{1 + \\text{df}(p)}",
        "explanation": "Keyphrase extraction ranks candidate n-gram phrases p in document d by combining corpus-level specificity (TF-IDF) with a positional boost for early occurrences.",
        "variables": [
          {
            "symbol": "p",
            "meaning": "Candidate n-gram phrase (e.g., noun phrase)."
          },
          {
            "symbol": "\\text{tf}(p,d)",
            "meaning": "Frequency of phrase p in document d."
          },
          {
            "symbol": "N",
            "meaning": "Total number of documents in the corpus."
          },
          {
            "symbol": "\\text{df}(p)",
            "meaning": "Number of documents containing phrase p."
          },
          {
            "symbol": "\\text{pos}(p,d)",
            "meaning": "Positional weight in [0, 1] (higher near title/abstract)."
          },
          {
            "symbol": "\\alpha",
            "meaning": "Hyperparameter controlling positional boost."
          }
        ],
        "illustration": "Phrases that appear repeatedly in one document, rarely across other documents, and near the introduction float to the top of the ranked keyphrase list.",
        "example": "If 'neural network' has tf = 4 in a 100-doc corpus with df = 4, pos = 1.0, alpha = 0.5: TF-IDF = 4 * log(100/5) = 4 * 2.996 = 11.98, and Score = 11.98 * 1.5 = 17.97."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Academic Publishing",
        "application": "Auto-generating author keywords for conference submissions.",
        "impact": "Improves paper discoverability."
      },
      {
        "domain": "E-Commerce",
        "application": "Extracting product attributes ('noise cancelling', 'battery life') from reviews.",
        "impact": "Powers review summary chips."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-03-keyphrase-extraction.ipynb",
      "primaryLanguage": "python",
      "overview": "Extract ranked keyphrases from research abstracts using n-gram TF-IDF.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Load Sample Abstracts",
          "language": "python",
          "code": "abstracts = [\n    'Latent Dirichlet Allocation discovers hidden topic modelling patterns in large text corpora.',\n    'Singular value decomposition reduces feature matrix dimensions for latent semantic analysis.',\n    'VADER sentiment analysis classifies movie reviews into positive and negative polarity.',\n    'Word sense disambiguation resolves lexical ambiguity using the Lesk algorithm and WordNet.'\n]\nprint('Abstracts loaded:', len(abstracts))",
          "explanation": "Define 4 mini abstracts covering Units 3 and 4.",
          "expectedOutput": "Abstracts loaded: 4"
        },
        {
          "cellNumber": 2,
          "title": "Configure N-gram TfidfVectorizer",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(ngram_range=(1, 3), stop_words='english')\nX = vec.fit_transform(abstracts)\nfeatures = vec.get_feature_names_out()\nprint('Total candidate n-grams:', len(features))",
          "explanation": "Generate 1-3 gram candidates without English stopwords.",
          "expectedOutput": "Candidate count printed"
        },
        {
          "cellNumber": 3,
          "title": "Extract Top Keyphrases for Doc 1",
          "language": "python",
          "code": "import numpy as np\nrow = X[0].toarray().ravel()\ntop_idx = np.argsort(row)[::-1][:5]\nfor i in top_idx:\n    print(f'{features[i]:30s} {row[i]:.3f}')",
          "explanation": "Rank and print the top 5 keyphrases for the first abstract.",
          "expectedOutput": "Top 5 keyphrases with TF-IDF scores"
        },
        {
          "cellNumber": 4,
          "title": "Extract Keyphrases for All Abstracts",
          "language": "python",
          "code": "for doc_i in range(len(abstracts)):\n    r = X[doc_i].toarray().ravel()\n    top = [features[j] for j in np.argsort(r)[::-1][:3]]\n    print(f'Doc {doc_i+1}:', top)",
          "explanation": "Batch-extract top 3 keyphrases per abstract.",
          "expectedOutput": "Top 3 keyphrases for Docs 1-4"
        },
        {
          "cellNumber": 5,
          "title": "Prefer Multi-Word Phrases",
          "language": "python",
          "code": "multi = [(features[j], row[j]) for j in np.argsort(row)[::-1] if ' ' in features[j]]\nprint('Multi-word only:', multi[:4])",
          "explanation": "Filter to bigrams/trigrams for richer conceptual tags.",
          "expectedOutput": "Top 4 multi-word phrases"
        },
        {
          "cellNumber": 6,
          "title": "Deduplicate Sub-Phrases",
          "language": "python",
          "code": "chosen = []\nfor phrase, sc in multi:\n    if not any(phrase in c or c in phrase for c in chosen):\n        chosen.append(phrase)\nprint('Deduplicated keyphrases:', chosen[:3])",
          "explanation": "Prevent overlapping sub-phrases from cluttering the output.",
          "expectedOutput": "3 distinct multi-word keyphrases"
        },
        {
          "cellNumber": 7,
          "title": "Frequency vs TF-IDF Comparison",
          "language": "python",
          "code": "from collections import Counter\nbigrams = list(zip(abstracts[0].lower().split(), abstracts[0].lower().split()[1:]))\nprint('Raw bigrams:', Counter(bigrams).most_common(3))",
          "explanation": "Contrast raw bigram counts with corpus-weighted TF-IDF.",
          "expectedOutput": "Raw bigram counts"
        },
        {
          "cellNumber": 8,
          "title": "Export Tags",
          "language": "python",
          "code": "print('Final JSON tags:', {'doc_id': 1, 'keyphrases': chosen[:3]})",
          "explanation": "Format extracted keyphrases for downstream indexing.",
          "expectedOutput": "JSON-ready tag dictionary"
        }
      ]
    },
    "challenge": {
      "id": "u3-03-ch1",
      "title": "POS-Constrained Keyphrases",
      "problem": "Use regex or simple suffix rules to retain only bigrams that do not start with common verbs or prepositions.",
      "input": "Candidate bigram list.",
      "expectedOutput": "Filtered noun-like keyphrases.",
      "constraints": [
        "Implement in Python without external downloads."
      ],
      "hints": [
        "Filter out candidates whose first word ends in 'ing' or 'ed' if not a noun."
      ],
      "evaluationCriteria": [
        "Clean filtering logic",
        "Readable keyphrase output"
      ],
      "sampleSolution": "clean = [p for p, _ in multi if not p.split()[0].endswith(('ed', 'ly'))]\nprint(clean[:4])",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do keyphrase extractors need a reference corpus rather than analyzing one document in isolation?",
      "pairGuidance": "Consider how IDF distinguishes domain-specific phrases from generic words.",
      "sampleResponses": [
        {
          "persona": "Search Engineer",
          "response": "Without a corpus, a phrase like 'experimental results' looks just as important as 'Latent Dirichlet Allocation'."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Graph-Based Keyphrase Extraction (TextRank) Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates building a co-occurrence graph from POS-filtered words (`NN`, `JJ`) and running PageRank/TextRank.",
        "points": [
          "Explain why unigram TF-IDF breaks multi-word terms like `'singular value decomposition'`.",
          "Filter text to Nouns and Adjectives (`NN*`, `JJ*`), then link words co-occurring within window `W=3`.",
          "Show PageRank update with damping `d=0.85`: central hub words accumulate high score.",
          "Merge adjacent top-ranked words back into multi-word keyphrases."
        ],
        "communicationPrompt": "Tell your neighbor why filtering to Nouns and Adjectives BEFORE building the graph improves keyphrase quality.",
        "solution": {
          "summary": "TextRank ranks candidate content words via graph centrality, then merges adjacent winners into multi-word keyphrases.",
          "technicalSteps": [
            "POS-filter to `NN`/`JJ`.",
            "Build co-occurrence edges within window `W`.",
            "Iterate PageRank and merge adjacent top nodes."
          ],
          "codeOrWorkedExample": "from collections import defaultdict\n\ntokens = [\"natural\", \"language\", \"processing\", \"uses\", \"language\", \"models\"]\nkeep = {\"natural\", \"language\", \"processing\", \"models\"}\nedges = defaultdict(set)\nfor i in range(len(tokens)):\n    if tokens[i] in keep:\n        for j in range(i+1, min(len(tokens), i+3)):\n            if tokens[j] in keep and tokens[i] != tokens[j]:\n                edges[tokens[i]].add(tokens[j])\n                edges[tokens[j]].add(tokens[i])\nprint(\"Graph neighbors:\", {k: sorted(v) for k, v in edges.items()})",
          "language": "python",
          "expectedOutput": "Graph neighbors: {'natural': ['language', 'processing'], 'language': ['models', 'natural', 'processing'], 'processing': ['language', 'natural'], 'models': ['language']}",
          "keyTakeaway": "Hub words like `'language'` connect multiple phrases, earning top TextRank centrality."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: 3-Iteration Power-Iteration TextRank",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class run 5 iterations of TextRank (`d=0.85`) on the 4-node graph and observe score convergence.",
        "points": [
          "Initialize `score[v] = 1.0` for all nodes.",
          "Update `new_score[v] = (1 - 0.85) + 0.85 * sum(score[u] / len(edges[u]) for u in edges[v])`.",
          "Pairs run 5 iterations and print sorted scores.",
          "Verify `'language'` (degree 3) ranks #1."
        ],
        "communicationPrompt": "Explain to your partner what `d=0.85` (damping factor) prevents in disconnected or dangling graph nodes.",
        "solution": {
          "summary": "Damping `(1 - d)` ensures every node retains baseline probability and guarantees PageRank convergence.",
          "technicalSteps": [
            "Iterate power updates until `max_diff < 1e-4` or fixed iterations."
          ],
          "codeOrWorkedExample": "edges = {\"natural\": [\"language\", \"processing\"], \"language\": [\"natural\", \"processing\", \"models\"], \"processing\": [\"natural\", \"language\"], \"models\": [\"language\"]}\nscores = {k: 1.0 for k in edges}\nd = 0.85\nfor _ in range(10):\n    scores = {v: (1 - d) + d * sum(scores[u] / len(edges[u]) for u in edges[v]) for v in edges}\nfor k, v in sorted(scores.items(), key=lambda x: -x[1]):\n    print(f\"{k:<12} -> {v:.3f}\")",
          "language": "python",
          "expectedOutput": "language     -> 1.441\nnatural      -> 0.996\nprocessing   -> 0.996\nmodels       -> 0.567",
          "keyTakeaway": "A few iterations of PageRank converge cleanly on small document graphs."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Multi-Word Keyphrase Merging",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs merge adjacent top-ranked keywords into multi-word phrases and deduplicate overlapping sub-phrases.",
        "points": [
          "Given `tokens = ['natural', 'language', 'processing', 'for', 'models']` and `top = {'natural', 'language', 'processing'}`.",
          "Group maximal contiguous runs of `top` words -> `'natural language processing'`.",
          "Score the phrase by summing (or averaging) member node scores.",
          "Discuss in pairs: sum vs average score—which favors longer phrases?"
        ],
        "communicationPrompt": "Explain to another pair why summing scores favors long phrases while averaging favors short tight phrases.",
        "solution": {
          "summary": "Contiguous grouping turns unigram centrality scores into fluent multi-word keyphrases.",
          "technicalSteps": [
            "Scan `tokens`, accumulating runs in `top`."
          ],
          "codeOrWorkedExample": "tokens = [\"natural\", \"language\", \"processing\", \"for\", \"models\"]\ntop = {\"natural\", \"language\", \"processing\"}\nphrases, cur = [], []\nfor t in tokens:\n    if t in top: cur.append(t)\n    elif cur: phrases.append(\" \".join(cur)); cur = []\nif cur: phrases.append(\" \".join(cur))\nprint(\"Merged keyphrases:\", phrases)",
          "language": "python",
          "expectedOutput": "Merged keyphrases: ['natural language processing']",
          "keyTakeaway": "Adjacent post-processing bridges single-node graph scores to multi-word keyphrases."
        }
      },
      {
        "level": 4,
        "title": "Window-Size Sensitivity Check",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students test co-occurrence window `W=2` vs `W=5` on a 40-word abstract and report how graph density changes.",
        "points": [
          "Build co-occurrence edges on a 40-word abstract using `W=2` and `W=5`.",
          "Compare total edge count and top-5 keyphrases.",
          "Write 2 sentences explaining why overly large `W` connects unrelated concepts across clauses.",
          "Share with a peer."
        ],
        "communicationPrompt": "Summarize the trade-off between `W=2` (tight syntax) and `W=5` (broader topical links).",
        "solution": {
          "summary": "Small windows (`W=2..3`) capture tight syntactic phrases; larger windows add noisy cross-clause edges.",
          "technicalSteps": [
            "Count unique edges for `W=2` vs `W=5`."
          ],
          "codeOrWorkedExample": "toks = \"natural language processing extracts key phrases from technical documents efficiently\".split()\nfor W in (2, 5):\n    edges = {(toks[i], toks[j]) for i in range(len(toks)) for j in range(i+1, min(len(toks), i+W))}\n    print(f\"W={W} -> unique directed pairs={len(edges)}\")",
          "language": "python",
          "expectedOutput": "W=2 -> unique directed pairs=9\nW=5 -> unique directed pairs=30",
          "keyTakeaway": "`W=2` or `W=3` is usually optimal for keyphrase extraction."
        }
      }
    ]
  },
  {
    "id": "u3-04",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 4,
    "slug": "topic-modelling",
    "title": "Topic Modelling",
    "subtitle": "Discovering latent themes via Latent Dirichlet Allocation (LDA) and topic-word distributions",
    "track": "python",
    "estimatedMinutes": 45,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain the generative intuition behind Latent Dirichlet Allocation (LDA).",
      "Interpret document-topic mixtures and topic-word probability distributions.",
      "Train and inspect an LDA topic model on a multi-theme corpus using scikit-learn."
    ],
    "analogy": {
      "title": "A Smoothie Made from Three Fruit Recipes",
      "everydayExample": "A tropical smoothie might be 60% Mango-Mix, 30% Berry-Mix, and 10% Citrus-Mix. Each mix has its own signature ingredients (Mango-Mix = mango, banana, yogurt).",
      "nlpMapping": "In LDA, every document is a probability mixture of topics (e.g., 70% Sports, 30% Finance), and every topic is a probability distribution over words.",
      "keyTakeaway": "Unlike hard clustering, LDA allows a single document to belong to multiple topics simultaneously."
    },
    "relatedPracticals": [
      "experiment-08"
    ],
    "background": {
      "summary": "Topic Modelling is an unsupervised statistical technique for discovering abstract 'topics' running through a large collection of documents. Latent Dirichlet Allocation (LDA), introduced by Blei, Ng, and Jordan (2003), is the most widely used topic model. LDA assumes each document is generated by first picking a distribution over K topics, and then drawing each word from its chosen topic's word distribution.",
      "keyPoints": [
        "LDA operates on a raw Bag-of-Words count matrix (not TF-IDF).",
        "Each document has a topic mixture θ (e.g., [0.80 Tech, 0.20 Education]).",
        "Each topic k has a word distribution φ_k assigning probabilities to every word in the vocabulary.",
        "Hyperparameters α (document-topic sparsity) and β (topic-word sparsity) control how concentrated topics are."
      ],
      "terminology": [
        {
          "term": "Latent Dirichlet Allocation (LDA)",
          "definition": "A probabilistic generative model that represents documents as mixtures of latent topics."
        },
        {
          "term": "Topic-Word Distribution",
          "definition": "Probability distribution over vocabulary words characterizing a single topic."
        },
        {
          "term": "Document-Topic Mixture",
          "definition": "Proportion of each topic present in a given document."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Manual tagging of 100,000 customer support tickets or news articles is too slow; LDA surfaces hidden themes automatically.",
      "realWorldHook": "News aggregators and survey analytics tools use LDA to group thousands of open-ended student feedback comments into actionable themes.",
      "careerRelevance": "Product analysts and data scientists use topic modelling for voice-of-customer and content discovery."
    },
    "problemStatement": {
      "statement": "Given an unlabeled collection of documents spanning 2–3 themes, train an LDA model and interpret the resulting topic-word and document-topic distributions.",
      "inputs": "9 short documents covering Space, Cooking, and Machine Learning.",
      "expectedOutput": "Top 4 words per discovered topic and topic probabilities for each document.",
      "keyChallenges": [
        "Choosing the right number of topics K.",
        "Human labelling of discovered word clusters."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-04-rq1",
        "question": "How does LDA differ from K-Means clustering?",
        "hint": "Can a document belong to two topics in K-Means?",
        "explanation": "K-Means assigns each document to one hard cluster; LDA gives soft topic proportions.",
        "sampleAnswer": "LDA models each document as a soft mixture of multiple topics, whereas K-Means assigns each document to a single cluster."
      },
      {
        "id": "u3-04-rq2",
        "question": "Why does scikit-learn's LatentDirichletAllocation expect CountVectorizer rather than TfidfVectorizer?",
        "hint": "LDA is a probabilistic generative model over word counts.",
        "explanation": "LDA models multinomial word counts generated from topic distributions.",
        "sampleAnswer": "LDA assumes integer word counts drawn from multinomial distributions."
      }
    ],
    "methodology": {
      "overview": "Vectorize documents with CountVectorizer, fit LatentDirichletAllocation(n_components=K), inspect components_ for top words per topic, and transform documents to view topic mixtures.",
      "algorithmSteps": [
        "Tokenize and count words using CountVectorizer(stop_words='english').",
        "Initialize LatentDirichletAllocation with K topics.",
        "Fit the model to estimate document-topic (θ) and topic-word (φ) matrices.",
        "Normalize and print top words for each topic and dominant topic per document."
      ],
      "mathRepresentation": {
        "formula": "P(w_i \\mid d) = \\sum_{k=1}^{K} P(w_i \\mid z_i = k) \\, P(z_i = k \\mid d)",
        "explanation": "Probability of word w_i in document d summed across all K latent topics.",
        "variables": [
          {
            "symbol": "P(w_i \\mid z_i=k)",
            "meaning": "Topic-word probability"
          },
          {
            "symbol": "P(z_i=k \\mid d)",
            "meaning": "Document-topic mixture weight"
          }
        ],
        "illustration": "Topic modelling factorizes a document-term matrix into two lower-rank matrices: how much each document belongs to each topic (theta) and how strongly each word belongs to each topic (phi).",
        "example": "With 2 topics (AI, Sports), a document about AI sports analytics might get topic mixture theta = [0.65 AI, 0.35 Sports], while topic AI assigns high probability to 'model' and 'neural'."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "9 unlabeled docs",
          "operation": "CountVectorizer",
          "output": "9×V count matrix"
        },
        {
          "stage": "Process",
          "input": "Count matrix",
          "operation": "Fit LDA (K=3)",
          "output": "Topic-word & Doc-topic matrices"
        },
        {
          "stage": "Output",
          "input": "Top words per topic",
          "operation": "Interpret themes",
          "output": "Space, Cooking, ML"
        }
      ],
      "diagram": {
        "title": "Sample LDA Document-Topic & Topic-Word View",
        "caption": "Visualizing how documents mix topics and topics weight words.",
        "type": "table",
        "tableHeaders": [
          "Topic",
          "Top Associated Words",
          "Sample Document Mixture"
        ],
        "tableRows": [
          [
            "Topic 1 (Space)",
            "orbit, planet, rocket, nasa",
            "Doc 1: 88% T1, 6% T2, 6% T3"
          ],
          [
            "Topic 2 (Cooking)",
            "recipe, bake, oven, flour",
            "Doc 4: 5% T1, 90% T2, 5% T3"
          ],
          [
            "Topic 3 (NLP/ML)",
            "neural, model, text, python",
            "Doc 7: 7% T1, 5% T2, 88% T3"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Customer Feedback",
        "application": "Grouping app store reviews into UI, Pricing, and Performance topics.",
        "impact": "Prioritizes engineering roadmaps."
      },
      {
        "domain": "Digital Archives",
        "application": "Organizing historical newspapers by latent themes.",
        "impact": "Enables thematic browsing."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-04-topic-modelling.ipynb",
      "primaryLanguage": "python",
      "overview": "Train and interpret an LDA topic model on a multi-theme offline corpus.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Create Multi-Theme Corpus",
          "language": "python",
          "code": "docs = [\n    'NASA launched a rocket into orbit around the red planet Mars.',\n    'Astronomers observed a distant galaxy and planet through the space telescope.',\n    'The spacecraft entered lunar orbit after rocket ignition.',\n    'Bake the chocolate cake in a preheated oven with flour and butter.',\n    'A good pasta recipe uses fresh tomatoes garlic and olive oil.',\n    'Whisk the flour and sugar before baking in the hot oven.',\n    'Python and scikit-learn train machine learning text classification models.',\n    'Natural language processing builds neural models for text analysis.',\n    'Train a deep learning model on labeled Python text datasets.'\n]\nprint('Corpus size:', len(docs))",
          "explanation": "Define 9 documents spanning Space, Cooking, and ML/NLP.",
          "expectedOutput": "Corpus size: 9"
        },
        {
          "cellNumber": 2,
          "title": "Build Count Matrix",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import CountVectorizer\ncv = CountVectorizer(stop_words='english')\nX = cv.fit_transform(docs)\nvocab = cv.get_feature_names_out()\nprint('Count matrix shape:', X.shape)",
          "explanation": "Create integer Bag-of-Words matrix for LDA.",
          "expectedOutput": "Count matrix shape: (9, V)"
        },
        {
          "cellNumber": 3,
          "title": "Fit LDA Model (K=3)",
          "language": "python",
          "code": "from sklearn.decomposition import LatentDirichletAllocation\nlda = LatentDirichletAllocation(n_components=3, random_state=42, max_iter=30)\ndoc_topics = lda.fit_transform(X)\nprint('Doc-topic shape:', doc_topics.shape)",
          "explanation": "Fit 3-topic LDA and obtain document-topic proportions.",
          "expectedOutput": "Doc-topic shape: (9, 3)"
        },
        {
          "cellNumber": 4,
          "title": "Inspect Top Words per Topic",
          "language": "python",
          "code": "import numpy as np\nfor idx, topic in enumerate(lda.components_):\n    top_words = [vocab[i] for i in np.argsort(topic)[::-1][:5]]\n    print(f'Topic {idx+1}:', top_words)",
          "explanation": "Print the 5 highest-weight words in each topic.",
          "expectedOutput": "3 clearly separated word groups"
        },
        {
          "cellNumber": 5,
          "title": "Inspect Document-Topic Mixtures",
          "language": "python",
          "code": "for i, probs in enumerate(doc_topics, 1):\n    print(f'Doc {i}:', np.round(probs, 2), '-> Dominant: Topic', np.argmax(probs) + 1)",
          "explanation": "Verify each document aligns with its theme.",
          "expectedOutput": "Topic mixtures for Docs 1-9"
        },
        {
          "cellNumber": 6,
          "title": "Infer Topics for a Mixed New Document",
          "language": "python",
          "code": "new_doc = ['Python model predicts rocket orbit']\nnew_mix = lda.transform(cv.transform(new_doc))[0]\nprint('Mixed doc topic weights:', np.round(new_mix, 3))",
          "explanation": "Test how LDA splits a mixed document across Space and ML.",
          "expectedOutput": "Probability split across topics"
        },
        {
          "cellNumber": 7,
          "title": "Topic Coherence Intuition (Perplexity)",
          "language": "python",
          "code": "print('Training perplexity:', round(lda.perplexity(X), 2))",
          "explanation": "Check held-out/training perplexity as a fit diagnostic.",
          "expectedOutput": "Perplexity value"
        },
        {
          "cellNumber": 8,
          "title": "Summary Table",
          "language": "python",
          "code": "print('Topics successfully discovered without any labels!')",
          "explanation": "Confirm unsupervised topic discovery.",
          "expectedOutput": "Confirmation message"
        }
      ]
    },
    "challenge": {
      "id": "u3-04-ch1",
      "title": "Compare K=2 vs K=4 Topics",
      "problem": "Run LDA with n_components=2 and n_components=4 on the same corpus and observe what happens when K does not match the true number of themes.",
      "input": "9-document corpus.",
      "expectedOutput": "Merged topics at K=2, split/noisy topics at K=4.",
      "constraints": [
        "Use random_state=42."
      ],
      "hints": [
        "Loop over k in [2, 4] and print top 4 words."
      ],
      "evaluationCriteria": [
        "Clear comparison of K=2 and K=4"
      ],
      "sampleSolution": "for k in [2, 4]:\n    m = LatentDirichletAllocation(n_components=k, random_state=42).fit(X)\n    print('K=', k, [[vocab[i] for i in t.argsort()[-4:][::-1]] for t in m.components_])",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "How do domain experts decide the optimal number of topics K in practice?",
      "pairGuidance": "Discuss combining quantitative coherence/perplexity with human interpretability.",
      "sampleResponses": [
        {
          "persona": "Data Scientist",
          "response": "We sweep K from 5 to 30, compute topic coherence, and inspect top words with domain experts."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Topic Modelling: LDA vs. NMF Intuition Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts probabilistic LDA (documents as mixtures of topics, topics as mixtures of words) vs algebraic NMF ($V \\approx W H, W,H \\ge 0$).",
        "points": [
          "Show the two-level LDA generative story: Doc -> Topic distribution $\\theta_d$ -> Word distribution $\\phi_k$.",
          "Contrast with NMF: factorize TF-IDF matrix $V_{m \\times n} \\approx W_{m \\times K} H_{K \\times n}$ with non-negativity.",
          "Explain why NMF often produces sharper topics on short texts (tweets, support tickets).",
          "Warn that **Perplexity** does NOT always match human interpretability—use **Topic Coherence**!"
        ],
        "communicationPrompt": "Tell your neighbor why non-negativity ($W, H \\ge 0$) makes NMF topics easier to interpret than SVD (which has negative weights).",
        "solution": {
          "summary": "NMF's non-negativity enforces purely additive topic combinations, making top words per topic directly interpretable.",
          "technicalSteps": [
            "Inspect top-10 words per topic column/row in $W$ or $\\phi_k$."
          ],
          "codeOrWorkedExample": "topics = {\n    \"Topic 0 (Sports)\": [\"goal\", \"match\", \"team\", \"league\", \"win\"],\n    \"Topic 1 (AI/NLP)\": [\"model\", \"token\", \"nlp\", \"vector\", \"train\"]\n}\nfor name, words in topics.items():\n    print(f\"{name}: {', '.join(words)}\")",
          "language": "python",
          "expectedOutput": "Topic 0 (Sports): goal, match, team, league, win\nTopic 1 (AI/NLP): model, token, nlp, vector, train",
          "keyTakeaway": "Topic models discover latent themes without any labeled training data."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Dominant-Topic Assignment & Labeling",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class assign dominant topics from a document-topic mixture matrix `theta` and label mixed documents.",
        "points": [
          "Given `theta = [[0.82, 0.18], [0.10, 0.90], [0.51, 0.49]]` for 3 documents.",
          "Find `argmax` dominant topic and confidence margin (`max - second_max`).",
          "Pairs flag Doc 2 (`0.51 vs 0.49`) as a genuine multi-topic document.",
          "Discuss how soft topic mixtures beat hard clustering for interdisciplinary articles."
        ],
        "communicationPrompt": "Explain to your partner why soft topic proportions (`[0.51, 0.49]`) are more informative than a single hard cluster ID.",
        "solution": {
          "summary": "Topic modeling assigns a probability/weight vector per document, naturally representing multi-topic documents.",
          "technicalSteps": [
            "Compute `argmax` and margin for each row."
          ],
          "codeOrWorkedExample": "theta = [[0.82, 0.18], [0.10, 0.90], [0.51, 0.49]]\nfor i, row in enumerate(theta):\n    best = max(range(len(row)), key=lambda j: row[j])\n    margin = sorted(row, reverse=True)[0] - sorted(row, reverse=True)[1]\n    print(f\"Doc {i}: dominant=Topic {best} (weight={row[best]:.2f}, margin={margin:.2f})\")",
          "language": "python",
          "expectedOutput": "Doc 0: dominant=Topic 0 (weight=0.82, margin=0.64)\nDoc 1: dominant=Topic 1 (weight=0.90, margin=0.80)\nDoc 2: dominant=Topic 0 (weight=0.51, margin=0.02)",
          "keyTakeaway": "Low topic-weight margin signals a genuinely multi-topic document."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Measuring UMass Topic Coherence",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs compute a simplified co-occurrence coherence score on two candidate topics to decide which topic is cleaner.",
        "points": [
          "Topic A: `['model', 'train', 'loss']`; Topic B: `['model', 'banana', 'keyboard']`.",
          "Compute pairwise document co-occurrence `D(w_i, w_j)` across a 5-doc corpus.",
          "Verify Topic A gets high co-occurrence coherence while Topic B gets near-zero.",
          "Explain to another pair how Coherence guides picking `K`."
        ],
        "communicationPrompt": "Explain to peers why Topic Coherence correlates with human judgment better than held-out Perplexity.",
        "solution": {
          "summary": "Topic Coherence measures how often a topic's top words actually co-occur together in real documents.",
          "technicalSteps": [
            "Count pairwise co-occurrence among top-N words of a topic."
          ],
          "codeOrWorkedExample": "docs = [set(\"model train loss epoch\".split()), set(\"train loss gradient\".split()), set(\"banana fruit\".split())]\ndef cooc(words):\n    pairs = [(words[i], words[j]) for i in range(len(words)) for j in range(i+1, len(words))]\n    return sum(1 for a, b in pairs for d in docs if a in d and b in d)\n\nprint(\"Topic A coherence:\", cooc([\"model\", \"train\", \"loss\"]))\nprint(\"Topic B coherence:\", cooc([\"model\", \"banana\", \"epoch\"]))",
          "language": "python",
          "expectedOutput": "Topic A coherence: 4\nTopic B coherence: 1",
          "keyTakeaway": "Coherent topics group words that genuinely co-occur in the corpus."
        }
      },
      {
        "level": 4,
        "title": "Custom Stopword & min_df/max_df Topic Cleanup",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students explain how `min_df` and `max_df` prune corpus noise before running LDA/NMF.",
        "points": [
          "Given `df` counts across 1,000 support tickets: `'ticket': 980`, `'refund': 120`, `'xyz123': 1`.",
          "Apply `min_df=5` and `max_df=0.80` (`800` docs).",
          "Verify `'ticket'` (too common) and `'xyz123'` (too rare) are both pruned while `'refund'` survives.",
          "Share your pruning thresholds with a peer."
        ],
        "communicationPrompt": "Write 2 sentences explaining why `'ticket'` in a support-ticket corpus acts like a domain stopword.",
        "solution": {
          "summary": "`min_df` removes typos/singletons and `max_df` removes domain-wide boilerplate words that pollute every topic.",
          "technicalSteps": [
            "Filter terms to `min_df <= df <= max_df * N`."
          ],
          "codeOrWorkedExample": "N = 1000\ndfs = {\"ticket\": 980, \"refund\": 120, \"xyz123\": 1}\nkept = [w for w, df in dfs.items() if 5 <= df <= 0.80 * N]\nprint(\"Kept vocabulary:\", kept)",
          "language": "python",
          "expectedOutput": "Kept vocabulary: ['refund']",
          "keyTakeaway": "`min_df` and `max_df` are the fastest way to sharpen topic models."
        }
      }
    ]
  },
  {
    "id": "u3-05",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 5,
    "slug": "latent-semantic-indexing-lsi",
    "title": "Latent Semantic Indexing (LSI)",
    "subtitle": "Discovering hidden concepts across documents using Singular Value Decomposition (SVD)",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain how LSI resolves synonymy and polysemy beyond exact keyword matching.",
      "Apply truncated Singular Value Decomposition (SVD) to a TF-IDF matrix.",
      "Interpret latent topic dimensions and singular values."
    ],
    "analogy": {
      "title": "Grouping Library Shelves by Hidden Themes",
      "everydayExample": "Even if one book says 'automobile' and another says 'car', a clever librarian knows both belong in the 'Transportation' concept aisle.",
      "nlpMapping": "Our library assistant receives 'Find me books about AI and NLP, please!'. Using LSI, it still surfaces books mentioning 'neural networks' or 'computational linguistics' even without exact word overlap.",
      "keyTakeaway": "LSI compresses noisy word-document counts into compact latent concept vectors."
    },
    "relatedPracticals": [
      "experiment-07",
      "experiment-08"
    ],
    "background": {
      "summary": "Latent Semantic Indexing (LSI)—also called Latent Semantic Analysis (LSA)—applies truncated Singular Value Decomposition (SVD) to a term-document or TF-IDF matrix. As a brief mathematical prerequisite, SVD factors a matrix into three structured matrices, keeping only the top-k singular values representing dominant latent concepts.",
      "keyPoints": [
        "Keyword search misses synonyms ('AI' vs 'artificial intelligence').",
        "Truncated SVD reduces a high-dimensional sparse matrix into k dense concept dimensions.",
        "U encodes term-to-concept weights; Σ holds concept strengths; Vᵀ encodes concept-to-document weights.",
        "Choosing k is a trade-off: too small loses detail, too large retains noise."
      ],
      "terminology": [
        {
          "term": "Truncated SVD",
          "definition": "Low-rank matrix factorization retaining only the top-k singular values."
        },
        {
          "term": "Latent Concept",
          "definition": "An inferred semantic axis formed by co-occurring terms across documents."
        },
        {
          "term": "Synonymy",
          "definition": "Different words expressing the same concept (e.g., 'car' and 'automobile')."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Exact lexical matching fails whenever users phrase a query differently from the author.",
      "realWorldHook": "Academic search portals and FAQ matchers use low-rank semantic indexing to bridge vocabulary gaps.",
      "careerRelevance": "Understanding SVD/LSI builds intuition for modern embedding spaces and dimensionality reduction."
    },
    "problemStatement": {
      "statement": "Project a collection of campus library abstracts into a 2-concept latent space using TF-IDF + truncated SVD and retrieve relevant titles for a student query.",
      "inputs": "A corpus of short documents and a target query string.",
      "expectedOutput": "Top latent concept terms and cosine similarity rankings in LSI space.",
      "keyChallenges": [
        "Selecting optimal number of topics k.",
        "Interpreting negative and positive factor loadings."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-05-rq1",
        "question": "Why does LSI use TF-IDF instead of raw word counts as input to SVD?",
        "hint": "What happens if 'the' or 'book' appears in every document?",
        "explanation": "Raw counts let frequent uninformative words dominate singular vectors; TF-IDF downweights common terms.",
        "sampleAnswer": "TF-IDF highlights distinctive terms across documents so the top singular vectors capture meaningful themes instead of filler words."
      },
      {
        "id": "u3-05-rq2",
        "question": "Why can LSI topic weights be negative unlike LDA probabilities?",
        "hint": "Compare algebraic orthogonal factorization with probabilistic distributions.",
        "explanation": "SVD imposes orthogonality rather than non-negativity constraints.",
        "sampleAnswer": "SVD allows positive and negative signs to keep axes mathematically orthogonal; negative values simply point opposite along a latent axis."
      }
    ],
    "methodology": {
      "overview": "Build a TF-IDF matrix, decompose it via truncated SVD into k latent concepts, and measure similarity in the reduced space.",
      "algorithmSteps": [
        "Preprocess and vectorize documents with TfidfVectorizer.",
        "Apply TruncatedSVD(n_components=k) to factor the matrix.",
        "Inspect top weighted terms per latent component.",
        "Transform the student query into the same k-dimensional concept space.",
        "Rank documents by cosine similarity to the query vector."
      ],
      "mathRepresentation": {
        "formula": "A \\approx U_k \\Sigma_k V_k^T",
        "explanation": "Truncated SVD approximates the m×n term-document matrix A using the top-k latent semantic dimensions.",
        "variables": [
          {
            "symbol": "A",
            "meaning": "Original term-document (TF-IDF) matrix of shape m × n"
          },
          {
            "symbol": "U_k",
            "meaning": "Term-to-concept matrix of shape m × k"
          },
          {
            "symbol": "\\Sigma_k",
            "meaning": "Diagonal matrix of the top-k singular values (concept strengths)"
          },
          {
            "symbol": "V_k^T",
            "meaning": "Concept-to-document matrix of shape k × n"
          }
        ],
        "illustration": "LSI applies Truncated SVD to factorize term-document matrix X into U_k Sigma_k V_k^T, projecting words and documents into a compact k-dimensional latent semantic space.",
        "example": "Reducing a 1,000-term x 50-doc matrix to rank k = 2 keeps only the 2 largest singular values (e.g., sigma_1 = 14.2, sigma_2 = 9.8), capturing synonymy between 'car' and 'automobile'."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "TF-IDF matrix (5 docs × 20 terms)",
          "operation": "Truncated SVD (k=2)",
          "output": "2 latent concept axes"
        },
        {
          "stage": "Concept",
          "input": "Component 0",
          "operation": "Top term weights",
          "output": "ai, nlp, neural, language"
        },
        {
          "stage": "Query",
          "input": "\"Find me books about AI and NLP\"",
          "operation": "Project & rank",
          "output": "AI/NLP books ranked #1 & #2"
        }
      ],
      "diagram": {
        "title": "Latent Semantic Indexing (SVD) Pipeline",
        "caption": "Reducing sparse word counts to dense semantic concepts.",
        "type": "flow",
        "nodes": [
          {
            "id": "tfidf",
            "label": "TF-IDF Matrix A",
            "sublabel": "m terms × n docs"
          },
          {
            "id": "svd",
            "label": "Truncated SVD",
            "sublabel": "U_k Σ_k V_k^T",
            "highlight": true
          },
          {
            "id": "concepts",
            "label": "Latent Topics",
            "sublabel": "k dense dimensions"
          },
          {
            "id": "rank",
            "label": "Concept Search",
            "sublabel": "Cosine match",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Digital Libraries",
        "application": "Retrieving thematically similar books when exact keywords differ.",
        "impact": "Higher recall on student searches."
      },
      {
        "domain": "Legal e-Discovery",
        "application": "Grouping thousands of case filings into conceptual clusters.",
        "impact": "Reduces manual attorney review hours."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-05-latent-semantic-indexing-lsi.ipynb",
      "primaryLanguage": "python",
      "overview": "Implement LSI with scikit-learn TfidfVectorizer and TruncatedSVD on a campus library dataset.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Import Libraries",
          "language": "python",
          "code": "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.decomposition import TruncatedSVD\nfrom sklearn.metrics.pairwise import cosine_similarity\nprint('LSI toolkit ready!')",
          "explanation": "Load scikit-learn TF-IDF, TruncatedSVD, and cosine similarity.",
          "expectedOutput": "LSI toolkit ready!"
        },
        {
          "cellNumber": 2,
          "title": "Library Book Abstracts",
          "language": "python",
          "code": "docs = [\n    'Artificial intelligence neural networks deep learning AI models',\n    'Natural language processing NLP tokenization text mining',\n    'Computational linguistics semantics syntax language models',\n    'Organic chemistry molecules chemical bonds lab reactions',\n    'Thermodynamics heat transfer entropy physics engines'\n]\nquery = ['Find me books about AI and NLP please']\nprint('Loaded', len(docs), 'documents')",
          "explanation": "Define 3 AI/NLP/linguistics docs and 2 science docs to make latent axes clear.",
          "expectedOutput": "Loaded 5 documents"
        },
        {
          "cellNumber": 3,
          "title": "Build TF-IDF Matrix",
          "language": "python",
          "code": "vectorizer = TfidfVectorizer(stop_words='english')\nX = vectorizer.fit_transform(docs)\nprint('TF-IDF shape:', X.shape)",
          "explanation": "Convert documents into a weighted sparse matrix.",
          "expectedOutput": "TF-IDF shape: (5, N)"
        },
        {
          "cellNumber": 4,
          "title": "Fit Truncated SVD (LSI)",
          "language": "python",
          "code": "lsi = TruncatedSVD(n_components=2, random_state=42)\nX_lsi = lsi.fit_transform(X)\nprint('Singular values:', np.round(lsi.singular_values_, 3))\nprint('Explained variance ratio:', np.round(lsi.explained_variance_ratio_, 3))",
          "explanation": "Factor the matrix into 2 latent semantic concepts.",
          "expectedOutput": "Singular values and explained variance"
        },
        {
          "cellNumber": 5,
          "title": "Inspect Top Terms per Concept",
          "language": "python",
          "code": "terms = vectorizer.get_feature_names_out()\nfor i, comp in enumerate(lsi.components_):\n    top_idx = np.argsort(np.abs(comp))[::-1][:5]\n    print(f'Concept {i}:', [(terms[j], round(comp[j], 2)) for j in top_idx])",
          "explanation": "Show which terms load most strongly onto each latent concept.",
          "expectedOutput": "Top weighted terms for Concept 0 and Concept 1"
        },
        {
          "cellNumber": 6,
          "title": "Project Student Query",
          "language": "python",
          "code": "q_vec = vectorizer.transform(query)\nq_lsi = lsi.transform(q_vec)\nprint('Query in LSI space:', np.round(q_lsi, 3))",
          "explanation": "Map the campus library query into the 2D concept space.",
          "expectedOutput": "2D query vector"
        },
        {
          "cellNumber": 7,
          "title": "Rank Documents in LSI Space",
          "language": "python",
          "code": "sims = cosine_similarity(q_lsi, X_lsi)[0]\nfor idx in np.argsort(sims)[::-1]:\n    print(f'Score {sims[idx]:.3f} -> Doc {idx+1}: {docs[idx]}')",
          "explanation": "Note how even Doc 3 (computational linguistics) scores high in LSI space!",
          "expectedOutput": "AI/NLP/linguistics docs ranked top 3"
        },
        {
          "cellNumber": 8,
          "title": "Compare Keyword vs LSI Recall",
          "language": "python",
          "code": "kw_match = ['ai' in d.lower() or 'nlp' in d.lower() for d in docs]\nprint('Exact keyword matches:', kw_match)\nprint('LSI top-3 matches include computational linguistics!')",
          "explanation": "Highlight LSI's ability to connect semantically related terms.",
          "expectedOutput": "Comparison of exact vs latent matching"
        }
      ]
    },
    "challenge": {
      "id": "u3-05-ch1",
      "title": "Elbow Analysis for k",
      "problem": "Test n_components = 1, 2, 3, 4 on the library corpus and print cumulative explained variance for each.",
      "input": "The 5-document TF-IDF matrix X.",
      "expectedOutput": "Cumulative explained variance increasing toward 1.0.",
      "constraints": [
        "Use TruncatedSVD.",
        "Print rounded percentages."
      ],
      "hints": [
        "Loop over k in range(1, 5) and sum explained_variance_ratio_."
      ],
      "evaluationCriteria": [
        "Accurate variance computation",
        "Brief interpretation of chosen k"
      ],
      "sampleSolution": "for k in range(1, 5):\n    m = TruncatedSVD(n_components=k, random_state=42).fit(X)\n    print(f'k={k}: {m.explained_variance_ratio_.sum():.2%}')",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "When would you choose LSI over modern dense embeddings (like Sentence-BERT)?",
      "pairGuidance": "Think about compute budget, offline environments, and small domain corpora.",
      "sampleResponses": [
        {
          "persona": "Research Student",
          "response": "LSI needs zero GPU, trains in milliseconds on small domain datasets, and is fully transparent mathematically."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Latent Semantic Indexing (LSI)",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of Latent Semantic Indexing (LSI) in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from truncated SVD factorization.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain Latent Semantic Indexing (LSI) to a first-year student without using jargon.",
        "solution": {
          "summary": "Latent Semantic Indexing (LSI) transforms raw text signals into structured representations using truncated SVD factorization.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply truncated SVD factorization to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "LSI discovers hidden conceptual axes beyond exact keyword overlap."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: Latent Semantic Indexing (LSI)",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling truncated SVD factorization.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running truncated SVD factorization produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "lsi = TruncatedSVD(n_components=2, random_state=42)\nX_lsi = lsi.fit_transform(X)",
          "language": "python",
          "expectedOutput": "Compact 2D semantic vectors for each document",
          "keyTakeaway": "LSI discovers hidden conceptual axes beyond exact keyword overlap."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: Latent Semantic Indexing (LSI)",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of truncated SVD factorization in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive truncated SVD factorization is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: Latent Semantic Indexing (LSI)",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by Latent Semantic Indexing (LSI).",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs truncated SVD factorization with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "LSI discovers hidden conceptual axes beyond exact keyword overlap."
        }
      }
    ]
  },
  {
    "id": "u3-06",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 6,
    "slug": "latent-dirichlet-allocation-lda",
    "title": "Latent Dirichlet Allocation (LDA)",
    "subtitle": "Probabilistic generative topic modelling assigning soft topic mixtures to every document",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain the generative assumptions of LDA (documents as mixtures of topics; topics as distributions over words).",
      "Execute the full Gensim LDA workflow: preprocess, dictionary, BoW corpus, model training, topic inspection.",
      "Contrast LDA with LSI in interpretability and probabilistic meaning."
    ],
    "analogy": {
      "title": "Book Genre Pie Charts",
      "everydayExample": "A book titled 'AI Ethics in Healthcare' is not 100% one shelf—it is 50% AI, 30% Medicine, and 20% Philosophy.",
      "nlpMapping": "LDA reads every book blurb in the campus library and estimates its topic recipe, then places 'Find me books about AI and NLP, please!' into the right topic blend.",
      "keyTakeaway": "LDA represents every document as a probability distribution over interpretable topics."
    },
    "relatedPracticals": [
      "experiment-08"
    ],
    "background": {
      "summary": "Latent Dirichlet Allocation (LDA) is a Bayesian probabilistic topic model introduced by Blei, Ng, and Jordan (2003). Unlike hard clustering (one topic per document), LDA allows each document to express multiple topics simultaneously and defines each topic as a non-negative probability distribution over the vocabulary.",
      "keyPoints": [
        "Every document d has a topic distribution θ_d drawn from Dirichlet(α).",
        "Every topic k has a word distribution φ_k drawn from Dirichlet(β).",
        "All weights are strictly non-negative and sum to 1, making topics easier for humans to interpret than SVD.",
        "Standard Gensim pipeline: tokenized docs → Dictionary → doc2bow corpus → LdaModel."
      ],
      "terminology": [
        {
          "term": "Dirichlet Prior (α, β)",
          "definition": "Controls sparsity: smaller α yields fewer topics per document; smaller β yields sharper topics."
        },
        {
          "term": "Bag-of-Words Corpus",
          "definition": "Sparse list of (word_id, count) tuples used by Gensim LDA."
        },
        {
          "term": "Topic Coherence",
          "definition": "Metric assessing how semantically related the top words of a topic are."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Libraries, newsrooms, and support teams receive thousands of unlabeled documents needing automatic thematic organization.",
      "realWorldHook": "Academic repositories group arXiv papers into blends of ML, Systems, Vision, and NLP using topic models.",
      "careerRelevance": "LDA remains a benchmark unsupervised tool in analytics, consulting, and digital humanities."
    },
    "problemStatement": {
      "statement": "Train an LDA model on a collection of campus library abstracts to discover latent themes and compute the dominant topic for each book and student query.",
      "inputs": "Preprocessed multi-document text collection.",
      "expectedOutput": "Top keywords per topic and topic probability mixtures per document.",
      "keyChallenges": [
        "Choosing the number of topics K.",
        "Filtering stopwords that pollute all topics."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-06-rq1",
        "question": "Why does LDA take raw integer counts (Bag-of-Words) rather than TF-IDF floats?",
        "hint": "Think about LDA's generative story.",
        "explanation": "LDA models discrete word counts drawn from multinomial distributions.",
        "sampleAnswer": "LDA's probabilistic sampling explicitly assumes integer word frequencies, so raw BoW counts match its mathematical foundation."
      },
      {
        "id": "u3-06-rq2",
        "question": "What happens to documents when α is very small (e.g., α = 0.05)?",
        "hint": "Recall how Dirichlet concentration shapes probabilities.",
        "explanation": "Small α pushes probability mass toward a single dominant topic.",
        "sampleAnswer": "Each document becomes focused on only 1 or 2 dominant topics instead of spreading evenly across all K topics."
      }
    ],
    "methodology": {
      "overview": "Follow the mandatory 6-step Gensim LDA workflow.",
      "algorithmSteps": [
        "Preprocess documents (lowercase, remove punctuation and stopwords).",
        "Construct a word-to-ID Dictionary from tokenized documents.",
        "Convert each document to a Bag-of-Words vector via doc2bow.",
        "Train the LDA model with chosen num_topics K.",
        "Display top weighted keywords for each learned topic.",
        "Infer topic distributions for documents and interpret the dominant topic."
      ],
      "mathRepresentation": {
        "formula": "P(w \\mid d) = \\sum_{k=1}^{K} P(w \\mid z=k) \\cdot P(z=k \\mid d)",
        "explanation": "The probability of observing word w in document d equals the sum over all K topics of the word's probability in topic k weighted by topic k's proportion in document d.",
        "variables": [
          {
            "symbol": "P(w \\mid z=k)",
            "meaning": "Probability of word w given topic k (φ_k)"
          },
          {
            "symbol": "P(z=k \\mid d)",
            "meaning": "Proportion of topic k inside document d (θ_d)"
          },
          {
            "symbol": "K",
            "meaning": "Total number of latent topics"
          }
        ],
        "illustration": "LDA models each document as a Dirichlet mixture over K topics, and generates each word by first sampling a topic z_n ~ Multinomial(theta_d) and then sampling a word w_n ~ Multinomial(beta_{z_n}).",
        "example": "With K = 2 topics and alpha = 0.1, if document d has topic mixture theta_d = [0.80, 0.20] and Topic 1 has P('tfidf'|T1) = 0.15, then P(w='tfidf', z=T1 | d) = 0.80 * 0.15 = 0.12."
      },
      "ipoDemo": [
        {
          "stage": "Prepare",
          "input": "Tokenized abstracts",
          "operation": "Dictionary + doc2bow",
          "output": "[(id, count), ...]"
        },
        {
          "stage": "Train",
          "input": "BoW corpus, K=2",
          "operation": "LDA inference",
          "output": "Topic 0 (AI/NLP), Topic 1 (Physics/Chem)"
        },
        {
          "stage": "Infer",
          "input": "\"find book ai nlp\"",
          "operation": "get_document_topics",
          "output": "Topic 0: 0.88, Topic 1: 0.12"
        }
      ],
      "diagram": {
        "title": "LDA Topic Modelling Workflow",
        "caption": "Standard 6-step pipeline implemented in Experiment 8.",
        "type": "flow",
        "nodes": [
          {
            "id": "prep",
            "label": "Preprocess",
            "sublabel": "Clean tokens"
          },
          {
            "id": "dict",
            "label": "Dictionary",
            "sublabel": "Word → ID"
          },
          {
            "id": "bow",
            "label": "BoW Corpus",
            "sublabel": "doc2bow counts"
          },
          {
            "id": "lda",
            "label": "LDA Model",
            "sublabel": "Dominant topics",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Media & News",
        "application": "Automatically tagging breaking articles into multi-topic categories.",
        "impact": "Personalized news feeds without manual tagging."
      },
      {
        "domain": "Customer Feedback",
        "application": "Discovering recurring themes across thousands of app reviews.",
        "impact": "Prioritizes engineering roadmap items."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-06-latent-dirichlet-allocation-lda.ipynb",
      "primaryLanguage": "python",
      "overview": "Train an LDA topic model with scikit-learn (zero extra install) and Gensim-compatible workflow instructions.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup (Gensim Optional + Scikit-Learn Ready)",
          "language": "python",
          "code": "# In Google Colab run: !pip install -q gensim\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.decomposition import LatentDirichletAllocation\nprint('LDA ready!')",
          "explanation": "Import LDA tools; Colab users can uncomment pip install for Gensim (used in Experiment 8).",
          "expectedOutput": "LDA ready!"
        },
        {
          "cellNumber": 2,
          "title": "Library Corpus",
          "language": "python",
          "code": "docs = [\n    'ai artificial intelligence machine learning neural networks deep learning',\n    'nlp natural language processing text tokenization semantics wordnet',\n    'ai nlp chatbots transformers language models books',\n    'chemistry organic molecules reaction acid base lab',\n    'physics thermodynamics energy entropy heat engine'\n]\nprint('Corpus size:', len(docs))",
          "explanation": "Prepare 5 concise campus library documents.",
          "expectedOutput": "Corpus size: 5"
        },
        {
          "cellNumber": 3,
          "title": "Create Bag-of-Words Matrix",
          "language": "python",
          "code": "vec = CountVectorizer(stop_words='english')\nX_bow = vec.fit_transform(docs)\nvocab = vec.get_feature_names_out()\nprint('BoW shape:', X_bow.shape)",
          "explanation": "LDA operates on integer Bag-of-Words counts.",
          "expectedOutput": "BoW shape: (5, N)"
        },
        {
          "cellNumber": 4,
          "title": "Train LDA Model",
          "language": "python",
          "code": "lda = LatentDirichletAllocation(n_components=2, random_state=42, max_iter=20)\nlda.fit(X_bow)\nprint('Perplexity:', round(lda.perplexity(X_bow), 2))",
          "explanation": "Fit a 2-topic LDA model and inspect perplexity.",
          "expectedOutput": "Perplexity value"
        },
        {
          "cellNumber": 5,
          "title": "Display Top Topic Keywords",
          "language": "python",
          "code": "for idx, topic in enumerate(lda.components_):\n    top = topic.argsort()[::-1][:6]\n    print(f'Topic {idx}:', [vocab[i] for i in top])",
          "explanation": "Print the highest-probability words defining each topic.",
          "expectedOutput": "Topic 0 & Topic 1 word lists"
        },
        {
          "cellNumber": 6,
          "title": "Document-Topic Distributions",
          "language": "python",
          "code": "doc_topics = lda.transform(X_bow)\nfor i, dist in enumerate(doc_topics, 1):\n    dom = dist.argmax()\n    print(f'Doc {i}: probs={dist.round(2)} -> Dominant Topic {dom}')",
          "explanation": "Show each document's soft mixture and dominant topic.",
          "expectedOutput": "Topic proportions for Docs 1–5"
        },
        {
          "cellNumber": 7,
          "title": "Classify Student Query",
          "language": "python",
          "code": "q = ['Find me books about AI and NLP, please!']\nq_dist = lda.transform(vec.transform(q))[0]\nprint('Query topic mixture:', q_dist.round(3))\nprint('Dominant topic:', q_dist.argmax())",
          "explanation": "Map the continuous story query onto learned topics.",
          "expectedOutput": "Query assigned heavily to the AI/NLP topic"
        },
        {
          "cellNumber": 8,
          "title": "Summary Note: Gensim Equivalent",
          "language": "python",
          "code": "print('In Lab Exp 8, Gensim uses:')\nprint('1. Dictionary(tokens) -> 2. doc2bow -> 3. LdaModel(corpus, num_topics=K, id2word=dictionary)')",
          "explanation": "Bridge Unit 3 theory directly to Laboratory Experiment 8.",
          "expectedOutput": "Gensim 3-step summary"
        }
      ]
    },
    "challenge": {
      "id": "u3-06-ch1",
      "title": "Vary Topic Count K",
      "problem": "Train LDA with n_components = 2, 3, and 4 on the same corpus and report which K produces the clearest human-readable topics.",
      "input": "The 5-document BoW matrix X_bow.",
      "expectedOutput": "Top 4 words per topic for each K.",
      "constraints": [
        "Keep random_state fixed for reproducibility."
      ],
      "hints": [
        "Loop over [2, 3, 4] and print top keywords."
      ],
      "evaluationCriteria": [
        "Correct loop over K",
        "Thoughtful interpretability commentary"
      ],
      "sampleSolution": "for k in [2, 3, 4]:\n    m = LatentDirichletAllocation(n_components=k, random_state=42).fit(X_bow)\n    print(f'--- K={k} ---')\n    for i, t in enumerate(m.components_):\n        print(f'T{i}:', [vocab[j] for j in t.argsort()[::-1][:4]])",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do two different runs of LDA sometimes swap Topic 0 and Topic 1 labels?",
      "pairGuidance": "Think about random initialization and topic identifiability.",
      "sampleResponses": [
        {
          "persona": "NLP Mentor",
          "response": "Topics are discovered purely from data with arbitrary IDs; only the word distributions matter, not the integer label."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Latent Dirichlet Allocation (LDA)",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of Latent Dirichlet Allocation (LDA) in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from probabilistic topic mixtures.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain Latent Dirichlet Allocation (LDA) to a first-year student without using jargon.",
        "solution": {
          "summary": "Latent Dirichlet Allocation (LDA) transforms raw text signals into structured representations using probabilistic topic mixtures.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply probabilistic topic mixtures to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "LDA models documents as mixtures of interpretable topics over words."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: Latent Dirichlet Allocation (LDA)",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling probabilistic topic mixtures.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running probabilistic topic mixtures produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "lda = LatentDirichletAllocation(n_components=2, random_state=42).fit(X_bow)",
          "language": "python",
          "expectedOutput": "Soft topic distributions summing to 1.0",
          "keyTakeaway": "LDA models documents as mixtures of interpretable topics over words."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: Latent Dirichlet Allocation (LDA)",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of probabilistic topic mixtures in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive probabilistic topic mixtures is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: Latent Dirichlet Allocation (LDA)",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by Latent Dirichlet Allocation (LDA).",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs probabilistic topic mixtures with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "LDA models documents as mixtures of interpretable topics over words."
        }
      }
    ]
  },
  {
    "id": "u3-07",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 7,
    "slug": "automated-document-summarization",
    "title": "Automated Document Summarization",
    "subtitle": "End-to-end Python extractive summarization with TF-IDF and TextRank-style scoring",
    "track": "python",
    "estimatedMinutes": 45,
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Create",
    "learningObjectives": [
      "Implement a complete TF-IDF + cosine-centrality extractive summarizer in Python.",
      "Compare frequency-based and graph-centrality (TextRank) sentence scoring.",
      "Interpret sentence scores, compression ratio, and generated summaries."
    ],
    "analogy": {
      "title": "Peer Voting in a Classroom",
      "everydayExample": "If 10 students write notes and every note references ideas from Student A's summary, Student A's note is the most central.",
      "nlpMapping": "Graph-based summarization (TextRank) builds a similarity network of sentences and ranks sentences that are most central to the whole document.",
      "keyTakeaway": "Central sentences connect the main ideas of a document together."
    },
    "relatedPracticals": [
      "experiment-09"
    ],
    "background": {
      "summary": "Automated Document Summarization combines sentence segmentation, TF-IDF vectorization, and ranking algorithms into an end-to-end pipeline. While simple summarizers average word frequencies, graph-based methods like TextRank treat sentences as nodes in a similarity graph and compute PageRank/eigenvector centrality to find sentences that best represent the entire document.",
      "keyPoints": [
        "Preprocessing splits the document into sentences while preserving original indices.",
        "Each sentence is represented as a TF-IDF vector.",
        "Pairwise cosine similarity forms an N × N sentence adjacency matrix.",
        "Power iteration (PageRank) or row-sum centrality scores every sentence.",
        "Top-k sentences are re-sorted by original position to maintain reading flow."
      ],
      "terminology": [
        {
          "term": "TextRank",
          "definition": "Graph-based ranking algorithm adapting PageRank to sentence similarity networks."
        },
        {
          "term": "Compression Ratio",
          "definition": "Ratio of summary length to original document length."
        },
        {
          "term": "Sentence Centrality",
          "definition": "Measure of how strongly a sentence connects to all other sentences in a document."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Executive briefings, news digests, and legal case summaries depend on reliable automated summarization.",
      "realWorldHook": "Inshorts-style 60-word news apps and meeting-transcript recap tools rely on extractive + abstractive pipelines.",
      "careerRelevance": "Building an end-to-end summarizer demonstrates full-stack NLP engineering from preprocessing to evaluation."
    },
    "problemStatement": {
      "statement": "Given an 8-sentence article on Climate & Renewable Energy, build a complete Python summarizer that outputs sentence scores, rankings, and a 3-sentence summary.",
      "inputs": "An 8-sentence article.",
      "expectedOutput": "Sentence score table, ranked indices, compression ratio, and 3-sentence summary.",
      "keyChallenges": [
        "Handling very short or title-like sentences.",
        "Preserving logical flow when sentences are extracted out of sequence."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-07-rq1",
        "question": "Why do we re-sort selected sentences by their original document index before printing?",
        "hint": "Think about cause and effect in storytelling.",
        "explanation": "Printing in score order scrambles pronouns and chronology; original order preserves coherence.",
        "sampleAnswer": "Restoring original order keeps pronoun references and narrative flow natural."
      },
      {
        "id": "u3-07-rq2",
        "question": "What happens if we set the diagonal of the sentence similarity matrix to 0 before ranking?",
        "hint": "Should a sentence vote for itself?",
        "explanation": "Zeroing the diagonal prevents self-similarity (=1.0) from inflating isolated sentences.",
        "sampleAnswer": "Removing self-loops ensures a sentence's rank depends on its agreement with other sentences."
      }
    ],
    "methodology": {
      "overview": "Segment sentences, compute sentence-level TF-IDF vectors, build the cosine similarity matrix, run iterative PageRank scoring, and output the top-k sentences in original order.",
      "algorithmSteps": [
        "Split text into N sentences.",
        "Fit TfidfVectorizer(stop_words='english') on the list of sentences.",
        "Compute S = cosine_similarity(X) and zero out the diagonal.",
        "Run PageRank power iteration: r = (1-d)/N + d * (M @ r).",
        "Select top k=3 sentences, sort by original index, and join."
      ],
      "mathRepresentation": {
        "formula": "r_i = \\frac{1 - d}{N} + d \\sum_{j \\neq i} \\frac{w_{ji}}{\\sum_k w_{jk}} r_j",
        "explanation": "TextRank damped PageRank update for sentence i with damping factor d = 0.85.",
        "variables": [
          {
            "symbol": "r_i",
            "meaning": "Importance score of sentence i"
          },
          {
            "symbol": "d",
            "meaning": "Damping factor (typically 0.85)"
          },
          {
            "symbol": "w_{ji}",
            "meaning": "Cosine similarity between sentences j and i"
          }
        ],
        "illustration": "Automated summarization assigns each sentence s_i a salience score from its word weights (e.g., normalized TF-IDF sum) and selects the top-scoring sentences in original document order.",
        "example": "If sentence s_1 has 5 content words with TF-IDF sum 2.50 (avg = 0.50) and s_2 has 4 words with sum 3.20 (avg = 0.80), s_2 ranks higher for inclusion in the summary."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "8-sentence article",
          "operation": "TF-IDF per sentence",
          "output": "8×V matrix"
        },
        {
          "stage": "Process",
          "input": "8×8 similarity",
          "operation": "TextRank iterations",
          "output": "8 centrality scores"
        },
        {
          "stage": "Output",
          "input": "Top 3 indices",
          "operation": "Sort by position",
          "output": "Coherent 3-sentence summary"
        }
      ],
      "diagram": {
        "title": "TextRank Extractive Summarizer Architecture",
        "caption": "Sentences act as graph nodes weighted by cosine similarity.",
        "type": "flow",
        "nodes": [
          {
            "id": "s",
            "label": "N Sentences",
            "sublabel": "Segmented text"
          },
          {
            "id": "vec",
            "label": "TF-IDF Vectors",
            "sublabel": "Sentence embeddings"
          },
          {
            "id": "sim",
            "label": "Cosine Graph",
            "sublabel": "N × N similarity",
            "highlight": true
          },
          {
            "id": "pr",
            "label": "PageRank + Top-k",
            "sublabel": "Ordered summary",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Legal Tech",
        "application": "Summarizing lengthy court judgments into key holdings.",
        "impact": "Saves paralegal research hours."
      },
      {
        "domain": "Media",
        "application": "Automated bullet-point highlights at the top of news articles.",
        "impact": "Boosts reader engagement."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-07-automated-document-summarization.ipynb",
      "primaryLanguage": "python",
      "overview": "Complete TextRank-style extractive document summarizer using scikit-learn and NumPy.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Load Article Text",
          "language": "python",
          "code": "import re, numpy as np\narticle = (\n    'Solar and wind power have become the fastest growing electricity sources worldwide. '\n    'Over the last decade, solar panel manufacturing costs dropped by more than eighty percent. '\n    'Grid operators now pair solar farms with large lithium battery storage systems. '\n    'Battery storage smooths out cloudy afternoons and evening peak electricity demand. '\n    'Several universities also research green hydrogen for heavy industrial transport. '\n    'Clean energy transitions reduce carbon emissions and improve urban air quality. '\n    'Policy incentives and falling hardware costs accelerate renewable adoption globally. '\n    'Engineers continue optimizing smart grids to balance renewable power supply.'\n)\nsentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', article) if s.strip()]\nprint('Total sentences:', len(sentences))",
          "explanation": "Prepare an 8-sentence article on renewable energy.",
          "expectedOutput": "Total sentences: 8"
        },
        {
          "cellNumber": 2,
          "title": "Vectorize Sentences with TF-IDF",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(sentences)\nsim_matrix = cosine_similarity(X)\nnp.fill_diagonal(sim_matrix, 0)\nprint('Similarity matrix shape:', sim_matrix.shape)",
          "explanation": "Build the 8×8 sentence similarity matrix with zero diagonal.",
          "expectedOutput": "Similarity matrix shape: (8, 8)"
        },
        {
          "cellNumber": 3,
          "title": "Normalize Transition Matrix",
          "language": "python",
          "code": "row_sums = sim_matrix.sum(axis=1, keepdims=True)\nrow_sums[row_sums == 0] = 1\nM = sim_matrix / row_sums\nprint('Row 0 sum:', round(M[0].sum(), 2))",
          "explanation": "Convert similarities into row-stochastic transition probabilities.",
          "expectedOutput": "Row 0 sum: 1.0"
        },
        {
          "cellNumber": 4,
          "title": "Run TextRank Power Iteration",
          "language": "python",
          "code": "N = len(sentences)\nr = np.ones(N) / N\nd = 0.85\nfor _ in range(30):\n    r = (1 - d) / N + d * (M.T @ r)\nfor i, score in enumerate(r):\n    print(f'S{i+1}: {score:.4f} | {sentences[i][:55]}...')",
          "explanation": "Compute converged TextRank centrality scores.",
          "expectedOutput": "Scores for S1..S8"
        },
        {
          "cellNumber": 5,
          "title": "Rank & Select Top-3 Sentences",
          "language": "python",
          "code": "k = 3\ntop_idx = sorted(np.argsort(r)[::-1][:k])\nsummary = ' '.join(sentences[i] for i in top_idx)\nprint('Selected indices:', [i+1 for i in top_idx])\nprint('\\nGenerated Summary:\\n', summary)",
          "explanation": "Select top 3 sentences and sort by original order.",
          "expectedOutput": "3-sentence summary"
        },
        {
          "cellNumber": 6,
          "title": "Compression Ratio",
          "language": "python",
          "code": "ratio = len(summary.split()) / len(article.split())\nprint(f'Original words: {len(article.split())}, Summary words: {len(summary.split())}, Ratio: {ratio:.1%}')",
          "explanation": "Report how compact the summary is.",
          "expectedOutput": "Word counts and compression ratio"
        },
        {
          "cellNumber": 7,
          "title": "Compare with Simple Word-Frequency Ranker",
          "language": "python",
          "code": "freq_scores = np.asarray(X.sum(axis=1)).ravel()\nfreq_top = sorted(np.argsort(freq_scores)[::-1][:k])\nprint('TF-IDF sum top indices:', [i+1 for i in freq_top])",
          "explanation": "Compare TextRank selection against simple TF-IDF sum.",
          "expectedOutput": "Comparison of selected sentence indices"
        },
        {
          "cellNumber": 8,
          "title": "Reusable Summarize Function",
          "language": "python",
          "code": "def summarize(text, k=2):\n    sents = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text) if s.strip()]\n    if len(sents) <= k: return text\n    S = cosine_similarity(TfidfVectorizer(stop_words='english').fit_transform(sents))\n    np.fill_diagonal(S, 0)\n    scores = S.sum(axis=1)\n    idx = sorted(np.argsort(scores)[::-1][:k])\n    return ' '.join(sents[i] for i in idx)\nprint('2-sentence quick summary:', summarize(article, 2))",
          "explanation": "Wrap the pipeline into a reusable Python function.",
          "expectedOutput": "2-sentence summary"
        }
      ]
    },
    "challenge": {
      "id": "u3-07-ch1",
      "title": "Lead-Bias Boosted Summarizer",
      "problem": "In news articles, the first sentence often states the main event. Add a 20% position bonus to sentence 0 and verify how the ranking changes.",
      "input": "8-sentence article.",
      "expectedOutput": "Updated sentence scores with position weighting.",
      "constraints": [
        "Keep function deterministic."
      ],
      "hints": [
        "Multiply r[0] by 1.2 after convergence."
      ],
      "evaluationCriteria": [
        "Position bonus applied",
        "Clear comparison"
      ],
      "sampleSolution": "r_boosted = r.copy(); r_boosted[0] *= 1.2; print(sorted(np.argsort(r_boosted)[::-1][:3]))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "When might a lead-bias bonus help, and when might it hurt?",
      "pairGuidance": "Compare a breaking news article vs. a mystery novel or research paper.",
      "sampleResponses": [
        {
          "persona": "NLP Student",
          "response": "News uses inverted-pyramid structure so the lead helps, whereas research papers put conclusions at the end."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Automated Summarization & MMR Redundancy Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher shows how greedy relevance summarization picks duplicate lead sentences and how Maximal Marginal Relevance (MMR) enforces diversity.",
        "points": [
          "Show 3 sentences where S0 and S1 say nearly the same thing (high TF-IDF score) and S2 adds the conclusion.",
          "Demonstrate why top-2 relevance picks `[S0, S1]` (redundant!).",
          "Write MMR: $\\lambda \\text{Sim}(s_i, D) - (1-\\lambda) \\max_{s_j \\in S} \\text{Sim}(s_i, s_j)$.",
          "Trace Step 2 with $\\lambda=0.7$: S1 is penalized for high similarity to S0, so S2 wins!"
        ],
        "communicationPrompt": "Tell your neighbor what happens in MMR when $\\lambda = 1.0$ vs $\\lambda = 0.0$.",
        "solution": {
          "summary": "MMR trades off query/document relevance against redundancy with already-selected sentences.",
          "technicalSteps": [
            "Select S0 with highest relevance.",
            "At each next step, score remaining sentences by `lambda*rel - (1-lambda)*max_sim_to_selected`."
          ],
          "codeOrWorkedExample": "rel = {\"S0\": 0.92, \"S1\": 0.88, \"S2\": 0.75}\nsim_to_S0 = {\"S1\": 0.90, \"S2\": 0.10}\nlam = 0.7\nfor s in [\"S1\", \"S2\"]:\n    mmr = lam * rel[s] - (1 - lam) * sim_to_S0[s]\n    print(f\"{s}: MMR = {mmr:.3f}\")",
          "language": "python",
          "expectedOutput": "S1: MMR = 0.346\nS2: MMR = 0.495",
          "keyTakeaway": "MMR prevents redundant lead sentences from crowding out diverse key points."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: ROUGE-1 & ROUGE-L Evaluation",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class compute ROUGE-1 (unigram overlap Precision/Recall/F1) between a candidate summary and a reference summary.",
        "points": [
          "Reference: `'the cat sat on the mat'`; Candidate: `'the cat sat'`. ",
          "Compute `overlap = 3` unigrams (`the`, `cat`, `sat`).",
          "Compute ROUGE-1 Recall = `3/6 = 0.50`, Precision = `3/3 = 1.00`, F1 = `0.67`.",
          "Pairs discuss why ROUGE-1 ignores word order while ROUGE-2 / ROUGE-L (LCS) reward fluency."
        ],
        "communicationPrompt": "Explain to your partner why a summary shorter than the reference gets high ROUGE Precision but low ROUGE Recall.",
        "solution": {
          "summary": "ROUGE-1 measures unigram recall/precision/F1 against human reference summaries; ROUGE-L uses Longest Common Subsequence.",
          "technicalSteps": [
            "Count multiset overlap (`Counter(cand) & Counter(ref)`).",
            "Compute Precision, Recall, and F1."
          ],
          "codeOrWorkedExample": "from collections import Counter\nref = \"the cat sat on the mat\".split()\ncand = \"the cat sat\".split()\noverlap = sum((Counter(ref) & Counter(cand)).values())\np, r = overlap / len(cand), overlap / len(ref)\nf1 = 2 * p * r / (p + r)\nprint(f\"ROUGE-1 P={p:.2f} R={r:.2f} F1={f1:.2f}\")",
          "language": "python",
          "expectedOutput": "ROUGE-1 P=1.00 R=0.50 F1=0.67",
          "keyTakeaway": "ROUGE-1 F1 balances summary conciseness (Precision) and coverage (Recall)."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Position & Cue-Phrase Summarizer Weights",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs combine TF-IDF score, sentence position (lead/conclusion bonus), and cue phrases (`'in summary'`, `'therefore'`) to rank sentences.",
        "points": [
          "Define `score = 0.6 * tfidf + 0.2 * pos_bonus + 0.2 * has_cue`.",
          "Test on a 4-sentence technical abstract.",
          "Compare ranking with vs without `pos_bonus`.",
          "Share your weight rationale with another pair."
        ],
        "communicationPrompt": "Justify to peers why first and last sentences in technical abstracts deserve a position bonus.",
        "solution": {
          "summary": "Combining lexical salience with structural position and discourse cues improves summary quality on structured articles.",
          "technicalSteps": [
            "Compute normalized weighted sum per sentence."
          ],
          "codeOrWorkedExample": "sents = [(\"Intro\", 0.7, 1.0, 0.0), (\"Body1\", 0.8, 0.2, 0.0), (\"Concl\", 0.6, 0.9, 1.0)]\nfor name, tf, pos, cue in sents:\n    s = 0.6*tf + 0.2*pos + 0.2*cue\n    print(f\"{name:<6} -> total={s:.2f}\")",
          "language": "python",
          "expectedOutput": "Intro  -> total=0.62\nBody1  -> total=0.52\nConcl  -> total=0.74",
          "keyTakeaway": "Lead + conclusion position cues complement raw TF-IDF scoring."
        }
      },
      {
        "level": 4,
        "title": "Compression-Ratio Trade-Off Experiment",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students compare 20% vs 40% compression summaries on an article and reflect on information loss.",
        "points": [
          "Take a 10-sentence article and generate a 2-sentence (20%) and 4-sentence (40%) summary.",
          "Check how many key facts survive at 20% vs 40%.",
          "Write 2 sentences on choosing compression ratio for mobile alerts vs executive briefs.",
          "Share with a classmate."
        ],
        "communicationPrompt": "Explain in 20 words how compression ratio trades off reading speed against detail retention.",
        "solution": {
          "summary": "Aggressive compression (15–20%) fits previews/alerts, while 30–40% preserves supporting evidence.",
          "technicalSteps": [
            "Slice top `max(1, int(ratio * len(sents)))` sentences."
          ],
          "codeOrWorkedExample": "n = 10\nfor r in [0.2, 0.4]:\n    print(f\"ratio={r} -> keep {max(1, int(r * n))} sentences\")",
          "language": "python",
          "expectedOutput": "ratio=0.2 -> keep 2 sentences\nratio=0.4 -> keep 4 sentences",
          "keyTakeaway": "Target compression ratio depends on user reading budget."
        }
      }
    ]
  },
  {
    "id": "u3-08",
    "unitId": "unit-3",
    "moduleTitle": "Module 1: Text Summarization",
    "order": 8,
    "slug": "textrank-algorithm",
    "title": "TextRank Algorithm",
    "subtitle": "Graph-based extractive summarization inspired by Google's PageRank",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Represent a document as a weighted similarity graph of sentences.",
      "Apply the iterative TextRank/PageRank equation to score sentence centrality.",
      "Generate coherent extractive summaries while preserving original sentence order."
    ],
    "analogy": {
      "title": "Most-Cited Student Notes in the Library",
      "everydayExample": "If five classmates' study sheets keep repeating ideas from one golden sentence, that sentence is probably the most important takeaway on the page.",
      "nlpMapping": "Every sentence in a book blurb votes for similar sentences. TextRank ranks the sentences receiving the strongest votes to answer our student's request with a crisp summary.",
      "keyTakeaway": "TextRank selects the most central sentences without needing labeled training data."
    },
    "relatedPracticals": [
      "experiment-09"
    ],
    "background": {
      "summary": "TextRank (Mihalcea & Tarau, 2004) adapts Google's PageRank algorithm to natural language. Sentences become graph vertices, and edges connect sentences weighted by lexical or TF-IDF cosine similarity. Running iterative random-walk scoring identifies the sentences most representative of the entire document.",
      "keyPoints": [
        "Unsupervised: requires zero labeled summary datasets.",
        "Extractive: selects verbatim sentences rather than inventing new prose.",
        "Similarity matrix builds a weighted undirected graph among sentences.",
        "Damping factor d (typically 0.85) models occasional random jumps across sentences."
      ],
      "terminology": [
        {
          "term": "Sentence Graph",
          "definition": "Vertices are sentences; edge weights measure pairwise similarity."
        },
        {
          "term": "Damping Factor (d)",
          "definition": "Probability of following a similarity edge vs jumping randomly (commonly 0.85)."
        },
        {
          "term": "Extractive Summary",
          "definition": "A summary formed by concatenating top-ranked original sentences."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Busy students and researchers need fast, factual summaries that never hallucinate facts.",
      "realWorldHook": "News aggregators and PDF previewers use extractive ranking to surface key highlights instantaneously.",
      "careerRelevance": "Graph-based ranking underpins recommendation engines, citation analysis, and extractive QA."
    },
    "problemStatement": {
      "statement": "Build a TextRank extractive summarizer that segments a document, constructs a TF-IDF similarity graph, computes centrality scores, and outputs the top-N sentences in reading order.",
      "inputs": "A multi-sentence passage and target summary length N.",
      "expectedOutput": "Top-N ranked sentences arranged in their original order.",
      "keyChallenges": [
        "Redundant near-duplicate sentences winning multiple slots.",
        "Short pronouns losing context when extracted."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-08-rq1",
        "question": "Why should the final summary restore original document order instead of sorting strictly by TextRank score?",
        "hint": "Think about readability and discourse flow.",
        "explanation": "Sorting by score jumps randomly across the article and breaks narrative continuity.",
        "sampleAnswer": "We rank by TextRank score to select the best N sentences, then sort those N indices chronologically so the summary reads smoothly."
      },
      {
        "id": "u3-08-rq2",
        "question": "What happens if two sentences are identical copies of each other?",
        "hint": "Check their pairwise cosine similarity.",
        "explanation": "Both receive high mutual votes and might crowd out a distinct key point.",
        "sampleAnswer": "Exact duplicates boost each other's scores artificially; deduplication or MMR (Maximal Marginal Relevance) helps maintain diversity."
      }
    ],
    "methodology": {
      "overview": "Segment sentences, vectorize with TF-IDF, build a cosine similarity graph, iterate PageRank, and extract top sentences.",
      "algorithmSteps": [
        "Split the input document into sentences.",
        "Represent each sentence as a TF-IDF vector.",
        "Compute the pairwise cosine similarity matrix (zeroing the diagonal).",
        "Initialize equal scores 1/N and iteratively apply the TextRank formula until convergence.",
        "Select top-K highest-scoring sentence indices.",
        "Output those sentences sorted by their original position."
      ],
      "mathRepresentation": {
        "formula": "S(V_i) = (1 - d) + d \\sum_{V_j \\in \\text{In}(V_i)} \\frac{w_{ji}}{\\sum_{V_k \\in \\text{Out}(V_j)} w_{jk}} S(V_j)",
        "explanation": "Each sentence's importance score combines a baseline jump probability (1−d) with weighted votes transferred from neighboring sentences.",
        "variables": [
          {
            "symbol": "S(V_i)",
            "meaning": "Importance score of sentence V_i"
          },
          {
            "symbol": "d",
            "meaning": "Damping factor (typically 0.85)"
          },
          {
            "symbol": "w_{ji}",
            "meaning": "Similarity weight on edge between sentence j and sentence i"
          }
        ],
        "illustration": "TextRank builds a graph where sentences are nodes and edges carry cosine similarity; PageRank-style iteration transfers importance from well-connected sentences until scores converge.",
        "example": "With damping d = 0.85, if sentence A connects equally to B (score 0.5) and C (score 0.4), A's updated TextRank score receives 0.15 + 0.85 * (0.5/deg(B) + 0.4/deg(C))."
      },
      "ipoDemo": [
        {
          "stage": "Graph",
          "input": "5 sentences",
          "operation": "Pairwise cosine similarity",
          "output": "5×5 symmetric matrix"
        },
        {
          "stage": "Rank",
          "input": "Similarity graph",
          "operation": "Power iteration (d=0.85)",
          "output": "Sentence centrality scores"
        },
        {
          "stage": "Extract",
          "input": "Top-2 indices",
          "operation": "Restore reading order",
          "output": "Concise 2-sentence summary"
        }
      ],
      "diagram": {
        "title": "TextRank Extractive Summarization",
        "caption": "From raw paragraph to graph-ranked summary.",
        "type": "flow",
        "nodes": [
          {
            "id": "seg",
            "label": "Sentences",
            "sublabel": "Segment doc"
          },
          {
            "id": "sim",
            "label": "Similarity Graph",
            "sublabel": "Cosine edges"
          },
          {
            "id": "pr",
            "label": "PageRank Loop",
            "sublabel": "d = 0.85",
            "highlight": true
          },
          {
            "id": "sum",
            "label": "Top-K Summary",
            "sublabel": "Original order",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Academic Research",
        "application": "Highlighting the core thesis and conclusion of long papers.",
        "impact": "Accelerates literature reviews."
      },
      {
        "domain": "News Briefings",
        "application": "Generating 3-bullet daily digests from full-length reports.",
        "impact": "Saves reader time with zero hallucination."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-08-textrank-algorithm.ipynb",
      "primaryLanguage": "python",
      "overview": "Implement TextRank from scratch using NumPy and scikit-learn TF-IDF cosine similarity.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Import Libraries",
          "language": "python",
          "code": "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nprint('TextRank dependencies ready!')",
          "explanation": "Load NumPy and scikit-learn (no heavy graph library required).",
          "expectedOutput": "TextRank dependencies ready!"
        },
        {
          "cellNumber": 2,
          "title": "Input Document",
          "language": "python",
          "code": "sentences = [\n    'Natural Language Processing helps computers read and understand human language.',\n    'Our campus library assistant uses NLP and AI to help students find books quickly.',\n    'Text preprocessing cleans raw queries through tokenization and lemmatization.',\n    'Students often ask the assistant to find books about AI and NLP.',\n    'Cafeteria timings change slightly during final exam week.'\n]\nprint('Sentence count:', len(sentences))",
          "explanation": "Include 4 on-topic sentences and 1 off-topic sentence to watch TextRank reject noise.",
          "expectedOutput": "Sentence count: 5"
        },
        {
          "cellNumber": 3,
          "title": "Build TF-IDF Representation",
          "language": "python",
          "code": "vec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(sentences)\nprint('Matrix shape:', X.shape)",
          "explanation": "Convert each sentence into a normalized TF-IDF vector.",
          "expectedOutput": "Matrix shape: (5, N)"
        },
        {
          "cellNumber": 4,
          "title": "Construct Similarity Graph",
          "language": "python",
          "code": "sim_matrix = cosine_similarity(X)\nnp.fill_diagonal(sim_matrix, 0.0)\nprint(np.round(sim_matrix, 2))",
          "explanation": "Compute pairwise edge weights and remove self-loops.",
          "expectedOutput": "5×5 symmetric matrix with zeros on diagonal"
        },
        {
          "cellNumber": 5,
          "title": "Normalize Transition Matrix",
          "language": "python",
          "code": "row_sums = sim_matrix.sum(axis=1, keepdims=True)\nP = np.divide(sim_matrix, row_sums, out=np.zeros_like(sim_matrix), where=row_sums != 0)\nprint('Row sums:', np.round(P.sum(axis=1), 2))",
          "explanation": "Row-normalize edge weights into transition probabilities.",
          "expectedOutput": "Row sums of 1.0 (or 0 for isolated nodes)"
        },
        {
          "cellNumber": 6,
          "title": "Run Iterative TextRank Scoring",
          "language": "python",
          "code": "n = len(sentences)\nd = 0.85\nscores = np.ones(n) / n\nfor _ in range(30):\n    scores = (1 - d) / n + d * P.T.dot(scores)\nfor i, s in enumerate(scores):\n    print(f'S{i} score={s:.4f} | {sentences[i][:55]}...')",
          "explanation": "Iterate the PageRank formula to converge on sentence centrality.",
          "expectedOutput": "Highest scores on AI/NLP library sentences; lowest on cafeteria"
        },
        {
          "cellNumber": 7,
          "title": "Generate Top-2 Summary",
          "language": "python",
          "code": "top_k = 2\ntop_idx = sorted(np.argsort(scores)[-top_k:])\nsummary = ' '.join(sentences[i] for i in top_idx)\nprint('Summary:\\n', summary)",
          "explanation": "Select the 2 highest-scoring sentences and sort back into reading order.",
          "expectedOutput": "Coherent 2-sentence summary"
        },
        {
          "cellNumber": 8,
          "title": "Inspect Noise Rejection",
          "language": "python",
          "code": "print('Lowest ranked sentence:', sentences[np.argmin(scores)])",
          "explanation": "Verify that the off-topic cafeteria sentence gets the lowest score.",
          "expectedOutput": "Cafeteria timings change slightly during final exam week."
        }
      ]
    },
    "challenge": {
      "id": "u3-08-ch1",
      "title": "Damping Factor Experiment",
      "problem": "Compare TextRank scores for d = 0.50 vs d = 0.85 vs d = 0.95 and explain how damping affects score spread.",
      "input": "The transition matrix P.",
      "expectedOutput": "Score arrays for each damping value.",
      "constraints": [
        "Run 30 iterations per value."
      ],
      "hints": [
        "Wrap the loop in `for d in [0.5, 0.85, 0.95]:`."
      ],
      "evaluationCriteria": [
        "Accurate comparison",
        "Observation that higher d increases contrast"
      ],
      "sampleSolution": "for d in [0.5, 0.85, 0.95]:\n    sc = np.ones(n)/n\n    for _ in range(30):\n        sc = (1-d)/n + d * P.T.dot(sc)\n    print(f'd={d}:', np.round(sc, 3))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "What are the advantages and risks of extractive summarization (TextRank) compared to abstractive LLM summarization?",
      "pairGuidance": "Contrast factual faithfulness vs fluency and brevity.",
      "sampleResponses": [
        {
          "persona": "Fact-Checker",
          "response": "TextRank never hallucinates facts because it copies original sentences; LLMs write smoother prose but require grounding checks."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: TextRank Algorithm",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of TextRank Algorithm in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from graph-based PageRank sentence scoring.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain TextRank Algorithm to a first-year student without using jargon.",
        "solution": {
          "summary": "TextRank Algorithm transforms raw text signals into structured representations using graph-based PageRank sentence scoring.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply graph-based PageRank sentence scoring to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "TextRank surfaces central, non-noisy sentences without labeled training data."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: TextRank Algorithm",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling graph-based PageRank sentence scoring.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running graph-based PageRank sentence scoring produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "scores = (1 - 0.85) / n + 0.85 * P.T.dot(scores)",
          "language": "python",
          "expectedOutput": "Centrality score per sentence",
          "keyTakeaway": "TextRank surfaces central, non-noisy sentences without labeled training data."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: TextRank Algorithm",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of graph-based PageRank sentence scoring in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive graph-based PageRank sentence scoring is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: TextRank Algorithm",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by TextRank Algorithm.",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs graph-based PageRank sentence scoring with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "TextRank surfaces central, non-noisy sentences without labeled training data."
        }
      }
    ]
  },
  {
    "id": "u3-09",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 9,
    "slug": "information-retrieval",
    "title": "Information Retrieval",
    "subtitle": "Search engines, inverted indexing, query processing, ranking, and Precision/Recall",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Explain the core architecture of an Information Retrieval (IR) system and inverted index.",
      "Trace query processing from tokenization to ranked document retrieval.",
      "Compute IR evaluation metrics: Precision, Recall, and F1 on retrieved document sets."
    ],
    "analogy": {
      "title": "The Index at the Back of an Encyclopedia",
      "everydayExample": "To find every page mentioning 'WordNet', you do not read all 1,000 pages—you flip to 'W' in the back index, read the page numbers [42, 118, 305], and jump straight there.",
      "nlpMapping": "An inverted index maps every vocabulary term to the list of document IDs (postings list) where it appears, enabling millisecond search.",
      "keyTakeaway": "Inverted indexing turns full-corpus scanning into instant set lookup and ranked scoring."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Information Retrieval (IR) is the science of finding relevant documents from a large unstructured collection in response to a user's information need (query). Modern search engines combine an inverted index for fast candidate lookup, TF-IDF or BM25 scoring for ranking, and Precision/Recall metrics to measure retrieval quality.",
      "keyPoints": [
        "An inverted index maps term -> postings list of document IDs (and optional term frequencies).",
        "Boolean retrieval uses AND/OR/NOT set intersections; ranked retrieval orders matches by relevance score.",
        "Precision = (Relevant Retrieved) / (Total Retrieved); Recall = (Relevant Retrieved) / (Total Relevant).",
        "Search engines balance retrieval speed (indexing) with ranking quality (TF-IDF / cosine / BM25)."
      ],
      "terminology": [
        {
          "term": "Inverted Index",
          "definition": "Data structure mapping each term to the list of documents containing it."
        },
        {
          "term": "Postings List",
          "definition": "The sorted list of document IDs associated with a term in an inverted index."
        },
        {
          "term": "Precision & Recall",
          "definition": "Precision measures result purity; Recall measures completeness of relevant results found."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "IR powers web search, enterprise knowledge bases, e-commerce search, and Retrieval-Augmented Generation (RAG).",
      "realWorldHook": "Every time you type a query into Google, GitHub, or a university library portal, an inverted index and ranking function run behind the scenes.",
      "careerRelevance": "Search & RAG engineering is one of the highest-demand specializations in applied NLP."
    },
    "problemStatement": {
      "statement": "Build a miniature inverted index over 5 documents, process a multi-word query, rank results by TF-IDF cosine similarity, and compute Precision and Recall.",
      "inputs": "5 short documents and query 'python text clustering'.",
      "expectedOutput": "Inverted index dictionary, ranked doc IDs, and Precision/Recall.",
      "keyChallenges": [
        "Handling multi-word queries where only some query terms appear in a document."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-09-rq1",
        "question": "Why does a search engine build an inverted index instead of scanning every document on each query?",
        "hint": "Compare O(1) dictionary lookup vs O(N × L) linear scan.",
        "explanation": "Scanning millions of documents per query is far too slow; an inverted index precomputes term-to-document mappings.",
        "sampleAnswer": "An inverted index enables instant lookup of only the documents containing the query terms."
      },
      {
        "id": "u3-09-rq2",
        "question": "If a search engine returns 10 results and 8 are relevant out of 20 relevant docs in the database, what are Precision and Recall?",
        "hint": "Precision = 8/10; Recall = 8/20.",
        "explanation": "Precision is 0.80 (80%) and Recall is 0.40 (40%).",
        "sampleAnswer": "Precision = 8/10 = 0.80 and Recall = 8/20 = 0.40."
      }
    ],
    "methodology": {
      "overview": "Index documents into an inverted index for candidate retrieval, vectorize documents and query using TF-IDF, rank candidates by cosine similarity, and evaluate top-k results.",
      "algorithmSteps": [
        "Tokenize documents and build defaultdict(set) inverted index.",
        "Given query Q, fetch candidate doc IDs matching at least one query token.",
        "Vectorize documents and query with TfidfVectorizer.",
        "Rank candidates by cosine similarity and evaluate Precision@k and Recall@k."
      ],
      "mathRepresentation": {
        "formula": "\\text{Precision} = \\frac{|\\text{Rel} \\cap \\text{Ret}|}{|\\text{Ret}|}, \\quad \\text{Recall} = \\frac{|\\text{Rel} \\cap \\text{Ret}|}{|\\text{Rel}|}",
        "explanation": "Core IR evaluation trade-off between result accuracy and coverage.",
        "variables": [
          {
            "symbol": "\\text{Rel}",
            "meaning": "Set of truly relevant documents"
          },
          {
            "symbol": "\\text{Ret}",
            "meaning": "Set of retrieved documents"
          }
        ],
        "illustration": "Information Retrieval ranks every document d in a collection against query q by summing TF-IDF weights of shared terms, rewarding rare query terms that appear frequently in d.",
        "example": "For query q = 'cosine similarity' and doc d with tf('cosine', d)=2, idf('cosine')=2.3, tf('similarity', d)=1, idf('similarity')=1.6: relevance score = 2*2.3 + 1*1.6 = 6.2."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "5 docs + query",
          "operation": "Build inverted index",
          "output": "Term -> doc IDs"
        },
        {
          "stage": "Process",
          "input": "Candidate docs",
          "operation": "TF-IDF cosine rank",
          "output": "Sorted doc scores"
        },
        {
          "stage": "Output",
          "input": "Top-3 results",
          "operation": "Compare with ground truth",
          "output": "Precision & Recall"
        }
      ],
      "diagram": {
        "title": "Search Engine Retrieval & Ranking Pipeline",
        "caption": "Offline indexing paired with online query processing and ranking.",
        "type": "flow",
        "nodes": [
          {
            "id": "docs",
            "label": "Document Corpus",
            "sublabel": "Tokenize & normalize"
          },
          {
            "id": "idx",
            "label": "Inverted Index",
            "sublabel": "Term → Postings list",
            "highlight": true
          },
          {
            "id": "q",
            "label": "Query Vector",
            "sublabel": "TF-IDF transform"
          },
          {
            "id": "rank",
            "label": "Ranked Results",
            "sublabel": "Cosine / BM25 top-k",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Web & Enterprise Search",
        "application": "Elasticsearch / OpenSearch full-text retrieval.",
        "impact": "Finds answers across millions of files."
      },
      {
        "domain": "QA & RAG Systems",
        "application": "Retrieving top-k context passages before answer generation.",
        "impact": "Grounds answers in verified facts."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-09-information-retrieval.ipynb",
      "primaryLanguage": "python",
      "overview": "Build an inverted index, rank results with TF-IDF cosine similarity, and compute Precision/Recall.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Define Mini Document Collection",
          "language": "python",
          "code": "docs = {\n    1: 'Python is great for text clustering and NLP.',\n    2: 'Information retrieval uses inverted index structures.',\n    3: 'Text similarity and clustering group related documents.',\n    4: 'Cooking pasta requires boiling water and salt.',\n    5: 'Python TF-IDF vectors power document retrieval.'\n}\nprint('Indexed documents:', len(docs))",
          "explanation": "Create 5 numbered documents.",
          "expectedOutput": "Indexed documents: 5"
        },
        {
          "cellNumber": 2,
          "title": "Build Inverted Index",
          "language": "python",
          "code": "import re\nfrom collections import defaultdict\ninv_index = defaultdict(set)\nfor doc_id, text in docs.items():\n    for tok in re.findall(r'[a-z]+', text.lower()):\n        inv_index[tok].add(doc_id)\nfor term in ['python', 'text', 'clustering', 'pasta']:\n    print(term, '->', sorted(inv_index[term]))",
          "explanation": "Map each lowercase token to its set of document IDs.",
          "expectedOutput": "Postings lists for 4 sample terms"
        },
        {
          "cellNumber": 3,
          "title": "Boolean Query Lookup",
          "language": "python",
          "code": "q_tokens = ['python', 'clustering']\nand_hits = set.intersection(*(inv_index[t] for t in q_tokens))\nor_hits = set.union(*(inv_index[t] for t in q_tokens))\nprint('AND hits:', sorted(and_hits))\nprint('OR hits:', sorted(or_hits))",
          "explanation": "Compare strict AND vs broad OR Boolean retrieval.",
          "expectedOutput": "AND: [1], OR: [1, 3, 5]"
        },
        {
          "cellNumber": 4,
          "title": "TF-IDF Ranked Retrieval",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nids = list(docs.keys())\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform([docs[i] for i in ids])\nq_vec = vec.transform(['python text clustering'])\nscores = cosine_similarity(q_vec, X).ravel()\nranked = sorted(zip(ids, scores), key=lambda x: -x[1])\nfor did, sc in ranked:\n    print(f'Doc {did}: {sc:.3f} | {docs[did]}')",
          "explanation": "Rank all documents by cosine similarity to the query.",
          "expectedOutput": "Doc 1 highest, Doc 4 at 0.000"
        },
        {
          "cellNumber": 5,
          "title": "Top-3 Precision & Recall",
          "language": "python",
          "code": "relevant = {1, 3, 5}\nretrieved_top3 = {did for did, _ in ranked[:3]}\ntp = len(relevant & retrieved_top3)\nprecision = tp / len(retrieved_top3)\nrecall = tp / len(relevant)\nprint(f'Precision@3={precision:.2f}, Recall@3={recall:.2f}')",
          "explanation": "Evaluate top-3 retrieval against ground-truth relevant docs.",
          "expectedOutput": "Precision@3=1.00, Recall@3=1.00"
        },
        {
          "cellNumber": 6,
          "title": "F1 Score",
          "language": "python",
          "code": "f1 = 2 * precision * recall / (precision + recall)\nprint('F1@3:', round(f1, 2))",
          "explanation": "Compute harmonic mean of Precision and Recall.",
          "expectedOutput": "F1@3: 1.0"
        },
        {
          "cellNumber": 7,
          "title": "Handle Out-of-Vocabulary Query Terms",
          "language": "python",
          "code": "oov_vec = vec.transform(['quantum'])\nprint('OOV query norm:', oov_vec.sum())",
          "explanation": "Observe that unknown query words produce an all-zero TF-IDF vector.",
          "expectedOutput": "OOV query norm: 0.0"
        },
        {
          "cellNumber": 8,
          "title": "Interactive Search Helper",
          "language": "python",
          "code": "def search(query, k=2):\n    qv = vec.transform([query])\n    sc = cosine_similarity(qv, X).ravel()\n    return [(ids[i], round(float(sc[i]), 3)) for i in sc.argsort()[::-1][:k]]\nprint(search('inverted index'))",
          "explanation": "Wrap ranked search into a reusable function.",
          "expectedOutput": "[(2, ...), ...]"
        }
      ]
    },
    "challenge": {
      "id": "u3-09-ch1",
      "title": "Phrase Query Support",
      "problem": "Extend the inverted index to store word positions per document so it can verify exact 2-word phrases like 'inverted index'.",
      "input": "5 documents and phrase 'inverted index'.",
      "expectedOutput": "Matching doc IDs where 'index' immediately follows 'inverted'.",
      "constraints": [
        "Use positional postings."
      ],
      "hints": [
        "Store dict[term][doc_id] = [pos1, pos2, ...]."
      ],
      "evaluationCriteria": [
        "Positional index built",
        "Exact phrase match verified"
      ],
      "sampleSolution": "pos_idx = defaultdict(lambda: defaultdict(list))\nfor d, txt in docs.items():\n    for p, w in enumerate(re.findall(r'[a-z]+', txt.lower())):\n        pos_idx[w][d].append(p)\nhits = [d for d in pos_idx['inverted'] if any(p+1 in pos_idx['index'].get(d, []) for p in pos_idx['inverted'][d])]\nprint('Phrase hits:', hits)",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do search engines care more about Precision@10 than Recall across the entire web?",
      "pairGuidance": "Think about how many users click past Page 1 of search results.",
      "sampleResponses": [
        {
          "persona": "UX Researcher",
          "response": "Users rarely look beyond the top 10 results, so high Precision@10 directly drives user satisfaction."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Information Retrieval: Inverted Index, BM25 & nDCG Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates inverted-index posting lists, BM25 term-frequency saturation, and why nDCG@K beats Precision@K.",
        "points": [
          "Show an inverted index: `'nlp' -> [doc1, doc3]`, `'python' -> [doc1, doc2]`.",
          "Compare TF-IDF (linear TF) vs BM25 (`tf * (k1+1) / (tf + k1*(...))`): keyword stuffing saturates in BM25!",
          "Contrast Precision@3 on `[3, 0, 2]` vs `[0, 3, 2]` (both `2/3`!) and introduce position-discounted DCG/nDCG.",
          "Explain why `log2(i + 1)` discounts lower ranks smoothly."
        ],
        "communicationPrompt": "Tell your neighbor why repeating a keyword 50 times shouldn't make a document 50x more relevant.",
        "solution": {
          "summary": "Inverted indexes enable millisecond retrieval; BM25 prevents keyword stuffing via TF saturation; nDCG evaluates graded rank order.",
          "technicalSteps": [
            "Build `term -> set(doc_ids)` inverted index.",
            "Compute `DCG@K = sum(rel_i / log2(i + 1))`."
          ],
          "codeOrWorkedExample": "import math\nrels = [3, 0, 2]\ndcg = sum(r / math.log2(i + 2) for i, r in enumerate(rels))\nidcg = sum(r / math.log2(i + 2) for i, r in enumerate(sorted(rels, reverse=True)))\nprint(f\"DCG@3={dcg:.3f}, IDCG@3={idcg:.3f}, nDCG@3={dcg/idcg:.3f}\")",
          "language": "python",
          "expectedOutput": "DCG@3=4.000, IDCG@3=4.262, nDCG@3=0.939",
          "keyTakeaway": "nDCG rewards placing the most relevant documents at the very top."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Building an Inverted Index with Boolean AND/OR",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a `defaultdict(set)` inverted index and execute Boolean `AND`/`OR` queries; pairs verify posting intersections.",
        "points": [
          "Index 4 short documents into `inv = defaultdict(set)`.",
          "Query `'nlp AND python'` using set intersection `inv['nlp'] & inv['python']`.",
          "Query `'nlp OR java'` using set union `inv['nlp'] | inv['java']`.",
          "Pairs test an unseen query word `'rust'` and verify `inv['rust']` returns `set()` without crashing."
        ],
        "communicationPrompt": "Explain to your partner why an inverted index avoids scanning all `N` documents on every query.",
        "solution": {
          "summary": "`defaultdict(set)` maps each term directly to its matching document IDs for instant Boolean retrieval.",
          "technicalSteps": [
            "Tokenize each doc and add `doc_id` to `inv[term]`.",
            "Intersect or union posting sets."
          ],
          "codeOrWorkedExample": "from collections import defaultdict\ndocs = {0: \"nlp uses python\", 1: \"python web app\", 2: \"nlp with java\"}\ninv = defaultdict(set)\nfor did, txt in docs.items():\n    for w in txt.split():\n        inv[w].add(did)\n\nprint(\"nlp AND python:\", inv[\"nlp\"] & inv[\"python\"])\nprint(\"nlp OR java:\", inv[\"nlp\"] | inv[\"java\"])",
          "language": "python",
          "expectedOutput": "nlp AND python: {0}\nnlp OR java: {0, 2}",
          "keyTakeaway": "Inverted indexes turn $O(N)$ corpus scans into $O(|\\text{postings}|)$ lookups."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Computing MAP & MRR on Ranked Lists",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs compute Mean Reciprocal Rank (MRR) and Average Precision (AP) on two ranked retrieval outputs.",
        "points": [
          "Query 1 relevant ranks: `[1, 0, 1, 0]` (first hit at rank 1 -> RR=1.0; AP = `(1/1 + 2/3)/2 = 0.833`).",
          "Query 2 relevant ranks: `[0, 0, 1, 0]` (first hit at rank 3 -> RR=0.333; AP = `1/3 = 0.333`).",
          "Compute MRR and MAP across Q1 and Q2.",
          "Discuss in pairs when MRR is preferred (single-answer QA) vs MAP (multi-doc search)."
        ],
        "communicationPrompt": "Explain to another pair the difference between MRR (cares only about the *first* relevant result) and MAP (cares about *all* relevant results).",
        "solution": {
          "summary": "MRR evaluates first-hit speed (QA/navigation), while MAP averages precision at every relevant recall point.",
          "technicalSteps": [
            "Compute RR = `1 / first_relevant_rank`.",
            "Compute AP = average of `Precision@k` at each relevant position."
          ],
          "codeOrWorkedExample": "def ap(rel):\n    hits, s = 0, 0.0\n    for i, r in enumerate(rel, 1):\n        if r:\n            hits += 1\n            s += hits / i\n    return s / hits if hits else 0.0\n\nprint(\"AP(Q1):\", round(ap([1,0,1,0]), 3), \"AP(Q2):\", round(ap([0,0,1,0]), 3))",
          "language": "python",
          "expectedOutput": "AP(Q1): 0.833 AP(Q2): 0.333",
          "keyTakeaway": "Pick MRR for single-answer tasks and MAP/nDCG for multi-document ranking."
        }
      },
      {
        "level": 4,
        "title": "BM25 Term-Saturation Check",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students plot/print BM25 TF saturation `tf*(k1+1)/(tf+k1)` for `tf = 1..50` and compare with linear TF.",
        "points": [
          "Compute `bm25_tf(tf, k1=1.5) = tf * 2.5 / (tf + 1.5)` for `tf = 1, 2, 5, 10, 50`.",
          "Observe that `tf=50` only scores `2.43` (capped at `k1+1 = 2.5`), vs `50` in raw TF!",
          "Explain how this defeats SEO keyword stuffing.",
          "Share your table with a classmate."
        ],
        "communicationPrompt": "Write 2 sentences explaining why BM25's asymptotic cap `k1 + 1` makes search engines robust to spam.",
        "solution": {
          "summary": "BM25's saturating TF curve ensures repeating a word 50 times yields diminishing returns.",
          "technicalSteps": [
            "Evaluate `tf*(k1+1)/(tf+k1)` across increasing `tf`."
          ],
          "codeOrWorkedExample": "k1 = 1.5\nfor tf in [1, 2, 5, 10, 50]:\n    sat = (tf * (k1 + 1)) / (tf + k1)\n    print(f\"tf={tf:<2} -> linear={tf:<2} | BM25_TF={sat:.3f}\")",
          "language": "python",
          "expectedOutput": "tf=1  -> linear=1  | BM25_TF=1.000\ntf=2  -> linear=2  | BM25_TF=1.429\ntf=5  -> linear=5  | BM25_TF=1.923\ntf=10 -> linear=10 | BM25_TF=2.174\ntf=50 -> linear=50 | BM25_TF=2.427",
          "keyTakeaway": "Non-linear TF saturation is why BM25 remains a strong lexical search baseline."
        }
      }
    ]
  },
  {
    "id": "u3-10",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 10,
    "slug": "feature-engineering",
    "title": "Feature Engineering",
    "subtitle": "Text representation, n-grams, feature selection, and scaling transformations",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Compare Bag of Words, TF-IDF, character n-grams, and word n-grams.",
      "Apply feature selection using min_df, max_df, and Chi-Square / Mutual Information.",
      "Explain why feature transformation (sublinear TF, L2 normalization) improves model stability."
    ],
    "analogy": {
      "title": "Choosing the Right Measuring Tools for Carpentry",
      "everydayExample": "A carpenter does not use a bathroom scale to measure door height—choosing the right representation makes the job effortless.",
      "nlpMapping": "Feature engineering turns raw text into informative numeric signals (n-grams, TF-IDF, length, punctuation counts) tailored to the task.",
      "keyTakeaway": "Better features often beat more complex algorithms."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Feature Engineering is the process of transforming raw text into numeric features that expose patterns to machine learning algorithms. In text analytics, this spans vocabulary pruning (min_df, max_df), n-gram range selection, sublinear TF scaling (1 + log(tf)), character n-grams for noisy/multilingual text, and statistical feature selection (Chi-Square).",
      "keyPoints": [
        "min_df removes ultra-rare typos; max_df removes overly common corpus-specific boilerplate.",
        "sublinear_tf=True applies 1 + log(tf) so repeating a word 20 times does not outweigh 5 occurrences by 4x.",
        "Character n-grams (e.g., 3–5 chars) handle spelling variations and morphologically rich words.",
        "SelectKBest(chi2) keeps only the features most correlated with target labels."
      ],
      "terminology": [
        {
          "term": "Sublinear TF",
          "definition": "Logarithmic scaling of term frequency: 1 + log(tf)."
        },
        {
          "term": "min_df / max_df",
          "definition": "Minimum and maximum document frequency thresholds for vocabulary pruning."
        },
        {
          "term": "Feature Selection",
          "definition": "Selecting a subset of top-scoring features to reduce noise and overfitting."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Raw vocabularies easily exceed 100,000 dimensions; smart pruning and scaling speed up training and boost accuracy.",
      "realWorldHook": "Spam filters use character n-grams and punctuation ratios alongside word TF-IDF to catch obfuscated words like 'fr33'.",
      "careerRelevance": "Feature engineering is tested in almost every applied ML and NLP interview."
    },
    "problemStatement": {
      "statement": "Compare raw BoW, TF-IDF, sublinear TF-IDF, and Chi-Square top-k feature selection on a small labeled text dataset.",
      "inputs": "8 short labeled documents (Tech vs Sports).",
      "expectedOutput": "Vocabulary sizes and top Chi-Square selected features.",
      "keyChallenges": [
        "Balancing vocabulary reduction against losing rare but predictive signals."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-10-rq1",
        "question": "Why would min_df=2 be risky on a tiny 10-document dataset?",
        "hint": "How many documents contain a valid rare term?",
        "explanation": "On tiny datasets, legitimate domain terms might appear in only 1 document.",
        "sampleAnswer": "With only 10 documents, min_df=2 could discard valid topic-specific words that appear once."
      },
      {
        "id": "u3-10-rq2",
        "question": "When are character n-grams superior to word tokens?",
        "hint": "Think about typos, hashtags, or morphologically rich languages.",
        "explanation": "Character n-grams capture subword roots and tolerate misspellings.",
        "sampleAnswer": "Character n-grams handle typos, slang, and inflected word endings gracefully."
      }
    ],
    "methodology": {
      "overview": "Apply TfidfVectorizer with configurable min_df, max_df, sublinear_tf, and ngram_range, then apply SelectKBest(chi2) to inspect the most discriminative features.",
      "algorithmSteps": [
        "Vectorize text with CountVectorizer vs TfidfVectorizer.",
        "Tune min_df/max_df to prune noise.",
        "Apply sublinear_tf=True for damped frequency scaling.",
        "Rank features with chi2 against class labels."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Labeled texts",
          "operation": "TF-IDF + pruning",
          "output": "Pruned matrix"
        },
        {
          "stage": "Process",
          "input": "Matrix + labels",
          "operation": "SelectKBest(chi2)",
          "output": "Top k features"
        },
        {
          "stage": "Output",
          "input": "Selected vocab",
          "operation": "Inspect scores",
          "output": "Most predictive words"
        }
      ],
      "diagram": {
        "title": "Text Feature Engineering Funnel",
        "caption": "Refining raw text into compact, high-signal numeric features.",
        "type": "flow",
        "nodes": [
          {
            "id": "raw",
            "label": "Raw Text",
            "sublabel": "Tokens & char n-grams"
          },
          {
            "id": "prune",
            "label": "DF Pruning",
            "sublabel": "min_df / max_df"
          },
          {
            "id": "scale",
            "label": "Sublinear TF-IDF",
            "sublabel": "1 + log(tf) + L2",
            "highlight": true
          },
          {
            "id": "sel",
            "label": "Chi-Square Select",
            "sublabel": "Top-k features",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\mathbf{x}_d = \\big[\\phi_1(d),\\; \\phi_2(d),\\; \\dots,\\; \\phi_m(d)\\big] \\in \\mathbb{R}^m, \\quad \\tilde{\\mathbf{x}}_d = \\frac{\\mathbf{x}_d}{\\|\\mathbf{x}_d\\|_2}",
        "explanation": "Feature engineering maps unstructured text d into a fixed-length m-dimensional numerical vector x_d (e.g., TF-IDF, char n-grams, length, sentiment), often L2-normalized for scale invariance.",
        "variables": [
          {
            "symbol": "d",
            "meaning": "Raw text document."
          },
          {
            "symbol": "\\phi_j(d)",
            "meaning": "j-th engineered feature extractor (e.g., TF-IDF of term j or word count)."
          },
          {
            "symbol": "m",
            "meaning": "Total dimensionality of the feature space."
          },
          {
            "symbol": "\\mathbf{x}_d",
            "meaning": "Raw m-dimensional feature vector for document d."
          },
          {
            "symbol": "\\|\\mathbf{x}_d\\|_2",
            "meaning": "Euclidean (L2) norm sqrt(sum x_j^2)."
          },
          {
            "symbol": "\\tilde{\\mathbf{x}}_d",
            "meaning": "Unit-length L2-normalized feature vector."
          }
        ],
        "illustration": "Feature engineering turns variable-length prose into a uniform spreadsheet row of m numbers, and L2 normalization scales every row onto the unit hypersphere.",
        "example": "If x_d = [3, 4] (e.g., word_count_scaled=3, tfidf_sum=4), then ||x_d||_2 = sqrt(3^2 + 4^2) = 5, so the L2-normalized feature vector is x_tilde = [3/5, 4/5] = [0.60, 0.80]."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Spam & Fraud Detection",
        "application": "Combining word TF-IDF with char n-grams and URL-count features.",
        "impact": "Catches adversarial spellings."
      },
      {
        "domain": "Language Identification",
        "application": "Character trigram profiles distinguish languages in < 20 characters.",
        "impact": "Routes multilingual support tickets."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-10-feature-engineering.ipynb",
      "primaryLanguage": "python",
      "overview": "Compare BoW, sublinear TF-IDF, character n-grams, and Chi-Square feature selection.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Create Labeled Mini Dataset",
          "language": "python",
          "code": "texts = [\n    'Python neural network trains fast on GPU',\n    'Deep learning model improves NLP accuracy',\n    'Software engineers write clean Python code',\n    'Database indexing speeds up web queries',\n    'Cricket team won the championship trophy',\n    'Football striker scored two goals in final',\n    'Tennis player served an ace in tournament',\n    'Basketball coach planned the defense strategy'\n]\nlabels = ['Tech']*4 + ['Sports']*4\nprint('Samples:', len(texts))",
          "explanation": "Define 4 Tech and 4 Sports sentences.",
          "expectedOutput": "Samples: 8"
        },
        {
          "cellNumber": 2,
          "title": "Compare Default vs Pruned Vocabulary",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nv_all = TfidfVectorizer().fit(texts)\nv_pruned = TfidfVectorizer(stop_words='english', max_df=0.8).fit(texts)\nprint('Full vocab:', len(v_all.vocabulary_), 'Pruned vocab:', len(v_pruned.vocabulary_))",
          "explanation": "Measure vocabulary reduction from pruning.",
          "expectedOutput": "Full vs pruned vocabulary counts"
        },
        {
          "cellNumber": 3,
          "title": "Sublinear TF Scaling",
          "language": "python",
          "code": "rep_text = ['python ' * 10 + 'code']\nv_lin = TfidfVectorizer()\nv_sub = TfidfVectorizer(sublinear_tf=True)\nprint('Linear:', v_lin.fit_transform(rep_text).toarray().round(3))\nprint('Sublinear:', v_sub.fit_transform(rep_text).toarray().round(3))",
          "explanation": "See how sublinear_tf dampens repeated word bursts.",
          "expectedOutput": "Comparison of linear vs sublinear weights"
        },
        {
          "cellNumber": 4,
          "title": "Character N-Grams",
          "language": "python",
          "code": "v_char = TfidfVectorizer(analyzer='char_wb', ngram_range=(3, 4))\nXc = v_char.fit_transform(texts)\nprint('Char n-gram shape:', Xc.shape)",
          "explanation": "Extract character 3-4 grams inside word boundaries.",
          "expectedOutput": "Char n-gram matrix shape"
        },
        {
          "cellNumber": 5,
          "title": "Chi-Square Feature Selection",
          "language": "python",
          "code": "from sklearn.feature_selection import SelectKBest, chi2\nX = v_pruned.transform(texts)\nsel = SelectKBest(chi2, k=6).fit(X, labels)\nnames = v_pruned.get_feature_names_out()\ntop_feats = [names[i] for i in sel.get_support(indices=True)]\nprint('Top 6 chi2 features:', top_feats)",
          "explanation": "Select the 6 most class-discriminative words.",
          "expectedOutput": "6 discriminative Tech/Sports terms"
        },
        {
          "cellNumber": 6,
          "title": "Custom Length & Uppercase Features",
          "language": "python",
          "code": "import numpy as np\nword_lens = np.array([[len(t.split()), sum(1 for c in t if c.isupper())] for t in texts])\nprint('Extra engineered features (word_count, uppercase_count):\\n', word_lens)",
          "explanation": "Engineer non-bag-of-words metadata features.",
          "expectedOutput": "8x2 numeric feature array"
        },
        {
          "cellNumber": 7,
          "title": "Combine TF-IDF and Custom Features",
          "language": "python",
          "code": "from scipy.sparse import hstack\nX_combined = hstack([X, word_lens])\nprint('Combined shape:', X_combined.shape)",
          "explanation": "Horizontally stack sparse TF-IDF and dense metadata features.",
          "expectedOutput": "Combined matrix shape"
        },
        {
          "cellNumber": 8,
          "title": "Pipeline Readiness Check",
          "language": "python",
          "code": "print('Feature engineering pipeline verified!')",
          "explanation": "Confirm combined feature matrix is ready for classifiers or clustering.",
          "expectedOutput": "Verification message"
        }
      ]
    },
    "challenge": {
      "id": "u3-10-ch1",
      "title": "Typo Robustness Test",
      "problem": "Test whether character n-grams (analyzer='char_wb', ngram_range=(3,5)) keep similarity > 0.5 between 'python' and 'pythn', where word tokens score 0.",
      "input": "'python' and 'pythn'.",
      "expectedOutput": "Word similarity = 0.0, Char n-gram similarity > 0.5.",
      "constraints": [
        "Use TfidfVectorizer and cosine_similarity."
      ],
      "hints": [
        "Fit char_wb vectorizer on ['python', 'pythn']."
      ],
      "evaluationCriteria": [
        "Demonstrates 0 vs >0.5 similarity"
      ],
      "sampleSolution": "from sklearn.metrics.pairwise import cosine_similarity\nXc = TfidfVectorizer(analyzer='char_wb', ngram_range=(3,5)).fit_transform(['python', 'pythn'])\nprint(round(cosine_similarity(Xc)[0,1], 3))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why should feature engineering (like IDF fitting and SelectKBest) only be fit on training data, never on the test set?",
      "pairGuidance": "Discuss data leakage in NLP evaluation.",
      "sampleResponses": [
        {
          "persona": "ML Engineer",
          "response": "Fitting IDF or chi2 on test data leaks test distribution statistics and inflates reported accuracy."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Feature Engineering: Sublinear TF, Chi-Square & Hashing Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates 4 weapons against the curse of dimensionality: `min_df/max_df`, `sublinear_tf`, $\\chi^2$ selection, and `HashingVectorizer`.",
        "points": [
          "Show how unpruned 1–3 grams explode to millions of columns.",
          "Show `sublinear_tf`: `1 + log(tf)` dampens word-count spikes.",
          "Explain $\\chi^2$ feature selection (ranks features by label dependence) and warn: fit ONLY on `train`!",
          "Introduce `HashingVectorizer`: $O(1)$ vocabulary memory via `hash(token) % n_features`."
        ],
        "communicationPrompt": "Tell your neighbor the one major disadvantage of `HashingVectorizer` compared to `TfidfVectorizer`.",
        "solution": {
          "summary": "Combining frequency pruning, sublinear TF, $\\chi^2$ selection, and hashing keeps text pipelines fast and memory-safe.",
          "technicalSteps": [
            "Apply `1 + math.log(tf)` for `tf > 0`.",
            "Map tokens to fixed buckets via modulo hash."
          ],
          "codeOrWorkedExample": "import math, hashlib\nfor tf in [1, 10, 100]:\n    print(f\"tf={tf:<3} -> sublinear={1 + math.log(tf):.2f}\")\n\ndef hash_bucket(tok, n=1024):\n    return int(hashlib.md5(tok.encode()).hexdigest(), 16) % n\nprint(\"Bucket('nlp'):\", hash_bucket(\"nlp\"))",
          "language": "python",
          "expectedOutput": "tf=1   -> sublinear=1.00\ntf=10  -> sublinear=3.30\ntf=100 -> sublinear=5.61\nBucket('nlp'): 228",
          "keyTakeaway": "`HashingVectorizer` trades inverse feature-name interpretability for constant memory."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Chi-Square Feature Ranking Intuition",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class compute a 2x2 contingency table for a word (`'refund'` vs class `Billing/Tech`) and check observed vs expected counts.",
        "points": [
          "Suppose 100 tickets: 50 Billing, 50 Tech. Word `'refund'` appears in 40 Billing and 2 Tech tickets.",
          "Expected count under independence: `21` Billing, `21` Tech.",
          "Compute $\\chi^2 = \\sum \\frac{(O - E)^2}{E}$ -> huge score!",
          "Pairs check a neutral word `'hello'` (25 Billing, 25 Tech) -> $\\chi^2 = 0$."
        ],
        "communicationPrompt": "Explain to your partner why a word appearing equally in all classes gets $\\chi^2 = 0$ and gets dropped.",
        "solution": {
          "summary": "$\\chi^2$ measures how strongly a term's presence deviates from class independence.",
          "technicalSteps": [
            "Compute $(O - E)^2 / E$ over the 2x2 contingency table."
          ],
          "codeOrWorkedExample": "obs = [40, 2, 10, 48] # [Bill+w, Tech+w, Bill-w, Tech-w]\nexp = [21, 21, 29, 29]\nchi2 = sum((o - e)**2 / e for o, e in zip(obs, exp))\nprint(f\"Chi2('refund') = {chi2:.2f}\")",
          "language": "python",
          "expectedOutput": "Chi2('refund') = 59.28",
          "keyTakeaway": "$\\chi^2$ selects class-discriminative terms while discarding class-neutral noise."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Hash Collision Rate Simulation",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs test `n_features = 64` vs `n_features = 4096` for 500 words and measure hash collision percentages.",
        "points": [
          "Hash 500 unique strings `word_0..word_499` into `B = 64` vs `B = 4096` buckets.",
          "Count `500 - len(set(buckets))` collisions.",
          "Observe severe collisions at `B=64` vs minimal collisions at `B=4096`.",
          "Present your recommended `n_features` rule of thumb to another pair."
        ],
        "communicationPrompt": "Explain to peers why `n_features` in `HashingVectorizer` should comfortably exceed active vocabulary size.",
        "solution": {
          "summary": "Larger hash spaces (`2^16` or `2^18`) keep collision rates negligible while bounding RAM.",
          "technicalSteps": [
            "Hash `500` tokens modulo `B` and count unique occupied buckets."
          ],
          "codeOrWorkedExample": "import hashlib\nwords = [f\"w_{i}\" for i in range(500)]\nfor B in [64, 4096]:\n    used = {int(hashlib.md5(w.encode()).hexdigest(), 16) % B for w in words}\n    print(f\"Buckets={B:<4} -> unique={len(used)}, collisions={500 - len(used)}\")",
          "language": "python",
          "expectedOutput": "Buckets=64   -> unique=64, collisions=436\nBuckets=4096 -> unique=475, collisions=25",
          "keyTakeaway": "Choose `n_features >= 2^16` for production text hashing."
        }
      },
      {
        "level": 4,
        "title": "Domain Feature Engineering Checklist",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students design 5 non-BoW domain features for an email/ticket classifier and document why each helps.",
        "points": [
          "List 5 engineered features beyond word counts (e.g., `exclamation_count`, `uppercase_ratio`, `has_url`, `avg_word_len`, `question_count`).",
          "Write a Python function extracting all 5 from any raw string.",
          "Test on 2 contrasting emails (urgent spam vs polite inquiry).",
          "Share with a classmate."
        ],
        "communicationPrompt": "Write 2 sentences explaining why structural/style features complement TF-IDF.",
        "solution": {
          "summary": "Compact structural features capture tone and urgency orthogonal to vocabulary.",
          "technicalSteps": [
            "Compute punctuation, caps ratio, and length features."
          ],
          "codeOrWorkedExample": "def style_features(txt):\n    return {\n        \"excl\": txt.count(\"!\"),\n        \"qmark\": txt.count(\"?\"),\n        \"caps_ratio\": round(sum(1 for c in txt if c.isupper()) / max(1, len(txt)), 2),\n    }\nprint(style_features(\"URGENT!! CLAIM NOW!!\"))",
          "language": "python",
          "expectedOutput": "{'excl': 4, 'qmark': 0, 'caps_ratio': 0.7}",
          "keyTakeaway": "Combining structural features with pruned TF-IDF boosts robustness."
        }
      }
    ]
  },
  {
    "id": "u3-11",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 11,
    "slug": "text-similarity",
    "title": "Text Similarity",
    "subtitle": "Cosine similarity, Jaccard similarity, and Euclidean distance with worked examples",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Compute Cosine similarity, Jaccard similarity, and Euclidean distance by hand and in Python.",
      "Explain why Cosine similarity is preferred over Euclidean distance for variable-length texts.",
      "Interpret similarity scores across identical, related, and disjoint texts."
    ],
    "analogy": {
      "title": "Direction vs. Distance on a Compass",
      "everydayExample": "Two hikers walking due North—one walks 1 km and the other walks 10 km—are heading in the exact same direction (0° angle), even though they are 9 km apart.",
      "nlpMapping": "Cosine similarity measures the angle between document vectors (topic direction), ignoring document length; Euclidean distance measures straight-line gap; Jaccard measures word-set overlap.",
      "keyTakeaway": "In NLP, direction (Cosine) usually matters more than raw vector magnitude (Euclidean)."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Quantifying how similar two pieces of text are is central to search, clustering, duplicate detection, and question answering. Three foundational metrics are Cosine Similarity (angle between vectors), Jaccard Similarity (ratio of shared unique tokens to union), and Euclidean Distance (L2 straight-line distance).",
      "keyPoints": [
        "Cosine Similarity ranges from 0 to 1 for non-negative TF-IDF vectors: cos(θ) = (A · B) / (||A|| ||B||).",
        "Jaccard Similarity operates on token sets: |A ∩ B| / |A ∪ B|.",
        "Euclidean Distance ||A - B||_2 is sensitive to document length unless vectors are L2-normalized first."
      ],
      "terminology": [
        {
          "term": "Cosine Similarity",
          "definition": "Dot product of two vectors divided by the product of their L2 norms."
        },
        {
          "term": "Jaccard Similarity",
          "definition": "Size of intersection divided by size of union of two token sets."
        },
        {
          "term": "Euclidean Distance",
          "definition": "Straight-line L2 distance between two vector endpoints."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Duplicate bug-report detection, plagiarism checking, and FAQ matching all depend on accurate text similarity.",
      "realWorldHook": "Stack Overflow suggests 'Questions that may already have your answer' using title & body similarity.",
      "careerRelevance": "Similarity metrics are the building blocks of vector databases and clustering."
    },
    "problemStatement": {
      "statement": "Given two vectors A = [2, 1, 0] and B = [4, 2, 0], compute Cosine, Jaccard, and Euclidean metrics and observe why Cosine = 1.0 even though Euclidean > 0.",
      "inputs": "Two proportional term-count vectors and a third disjoint vector C = [0, 0, 3].",
      "expectedOutput": "Exact numerical values for all three metrics.",
      "keyChallenges": [
        "Recognizing when length normalization is required."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-11-rq1",
        "question": "If Document B is literally Document A copy-pasted twice, what are their Cosine similarity and Euclidean distance?",
        "hint": "B = 2A.",
        "explanation": "The angle between A and 2A is 0°, so Cosine = 1.0, while Euclidean distance = ||A|| > 0.",
        "sampleAnswer": "Cosine similarity is 1.0 (identical topic proportions), whereas Euclidean distance is non-zero."
      },
      {
        "id": "u3-11-rq2",
        "question": "When is Jaccard similarity useful despite ignoring word counts?",
        "hint": "Think about short titles, tags, or deduping near-identical tweets.",
        "explanation": "Jaccard is fast, parameter-free, and ideal for short sets of tags or shingles.",
        "sampleAnswer": "Jaccard works well on short texts, tag sets, and character shingles where presence matters more than repetition."
      }
    ],
    "methodology": {
      "overview": "Implement Cosine, Jaccard, and Euclidean formulas in NumPy and compare their behavior on identical-topic-different-length pairs.",
      "algorithmSteps": [
        "Tokenize texts into sets for Jaccard: |A ∩ B| / |A ∪ B|.",
        "Represent texts as count/TF-IDF vectors A and B.",
        "Compute Cosine = dot(A, B) / (norm(A) * norm(B)).",
        "Compute Euclidean = norm(A - B) before and after L2 normalization."
      ],
      "mathRepresentation": {
        "formula": "\\text{cos}(A, B) = \\frac{A \\cdot B}{\\|A\\|_2 \\|B\\|_2}, \\quad J(S_1, S_2) = \\frac{|S_1 \\cap S_2|}{|S_1 \\cup S_2|}",
        "explanation": "Cosine similarity and Jaccard index formulas.",
        "variables": [
          {
            "symbol": "A, B",
            "meaning": "Numeric document vectors"
          },
          {
            "symbol": "S_1, S_2",
            "meaning": "Unique token sets"
          }
        ],
        "illustration": "Jaccard similarity compares two texts as sets by dividing the size of their shared vocabulary (intersection) by their combined vocabulary (union), yielding a score in [0, 1].",
        "example": "For A = {'nlp', 'is', 'fun'} and B = {'nlp', 'is', 'useful'}: |A intersect B| = |{'nlp','is'}| = 2, |A union B| = 4, so Jaccard(A, B) = 2 / 4 = 0.50."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "A=[2,1,0], B=[4,2,0]",
          "operation": "Compute 3 metrics",
          "output": "Cos=1.0, Euc=2.236"
        },
        {
          "stage": "Process",
          "input": "Normalize A, B",
          "operation": "L2 norm",
          "output": "A_n == B_n"
        },
        {
          "stage": "Output",
          "input": "Normalized vectors",
          "operation": "Euclidean",
          "output": "0.000"
        }
      ],
      "diagram": {
        "title": "Comparison of Text Similarity Metrics",
        "caption": "Worked numerical values for A='nlp nlp python' vs B='nlp nlp nlp nlp python python'.",
        "type": "table",
        "tableHeaders": [
          "Metric",
          "Formula",
          "A vs B (Proportional)",
          "A vs C (Disjoint)"
        ],
        "tableRows": [
          [
            "Cosine Similarity",
            "dot(A,B)/(||A|| ||B||)",
            "1.000",
            "0.000"
          ],
          [
            "Jaccard Similarity",
            "|A ∩ B| / |A ∪ B|",
            "1.000",
            "0.000"
          ],
          [
            "Euclidean Distance (raw)",
            "||A - B||₂",
            "2.236",
            "3.742"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Plagiarism Detection",
        "application": "Comparing student submissions via n-gram Jaccard & TF-IDF Cosine.",
        "impact": "Flags copied passages quickly."
      },
      {
        "domain": "Customer Support",
        "application": "Matching incoming tickets to known FAQ answers.",
        "impact": "Reduces first-response time."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-11-text-similarity.ipynb",
      "primaryLanguage": "python",
      "overview": "Worked numerical calculations of Cosine, Jaccard, and Euclidean metrics.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Define Vectors & Texts",
          "language": "python",
          "code": "import numpy as np\nA = np.array([2, 1, 0], float)\nB = np.array([4, 2, 0], float)\nC = np.array([0, 0, 3], float)\nprint('A:', A, 'B:', B, 'C:', C)",
          "explanation": "Create proportional vectors A, B and orthogonal vector C.",
          "expectedOutput": "Arrays printed"
        },
        {
          "cellNumber": 2,
          "title": "Cosine Similarity Function",
          "language": "python",
          "code": "def cos_sim(u, v):\n    return float(np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v)))\nprint('Cos(A, B):', round(cos_sim(A, B), 3))\nprint('Cos(A, C):', round(cos_sim(A, C), 3))",
          "explanation": "Compute exact cosine similarity.",
          "expectedOutput": "Cos(A, B): 1.0, Cos(A, C): 0.0"
        },
        {
          "cellNumber": 3,
          "title": "Euclidean Distance (Raw vs Normalized)",
          "language": "python",
          "code": "print('Raw Euc(A, B):', round(np.linalg.norm(A - B), 3))\nAn = A / np.linalg.norm(A)\nBn = B / np.linalg.norm(B)\nprint('Normalized Euc(A, B):', round(np.linalg.norm(An - Bn), 3))",
          "explanation": "Show how L2 normalization eliminates length distortion.",
          "expectedOutput": "Raw=2.236, Normalized=0.0"
        },
        {
          "cellNumber": 4,
          "title": "Jaccard Similarity on Token Sets",
          "language": "python",
          "code": "def jaccard(s1, s2):\n    a, b = set(s1.lower().split()), set(s2.lower().split())\n    return len(a & b) / len(a | b)\nt1 = 'natural language processing with python'\nt2 = 'natural language processing in python'\nprint('Jaccard(t1, t2):', round(jaccard(t1, t2), 3))",
          "explanation": "Compute token-set overlap.",
          "expectedOutput": "Jaccard(t1, t2): 0.667"
        },
        {
          "cellNumber": 5,
          "title": "Scikit-Learn Pairwise Cosine",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nsents = [t1, t2, 'football match stadium goal']\nX = TfidfVectorizer().fit_transform(sents)\nprint(np.round(cosine_similarity(X), 3))",
          "explanation": "Compute full pairwise similarity matrix.",
          "expectedOutput": "3x3 similarity matrix"
        },
        {
          "cellNumber": 6,
          "title": "Euclidean Distance Matrix",
          "language": "python",
          "code": "from sklearn.metrics.pairwise import euclidean_distances\nprint(np.round(euclidean_distances(X), 3))",
          "explanation": "Compare Euclidean distances on L2-normalized TF-IDF vectors.",
          "expectedOutput": "3x3 distance matrix"
        },
        {
          "cellNumber": 7,
          "title": "Verify Identity: ||u-v||^2 = 2(1 - cos(u,v))",
          "language": "python",
          "code": "cos01 = cosine_similarity(X)[0, 1]\neuc01 = euclidean_distances(X)[0, 1]\nprint('Euc^2:', round(euc01**2, 4), '2*(1-cos):', round(2*(1-cos01), 4))",
          "explanation": "Verify the mathematical link between Euclidean distance and Cosine on unit vectors.",
          "expectedOutput": "Both values match"
        },
        {
          "cellNumber": 8,
          "title": "Done",
          "language": "python",
          "code": "print('All 3 similarity metrics verified!')",
          "explanation": "Summary confirmation.",
          "expectedOutput": "Confirmation message"
        }
      ]
    },
    "challenge": {
      "id": "u3-11-ch1",
      "title": "Find Most Similar FAQ",
      "problem": "Given 4 FAQ questions and a user query, return the best matching FAQ using Cosine similarity and flag 'No good match' if similarity < 0.2.",
      "input": "4 FAQs and 1 query.",
      "expectedOutput": "Best FAQ index or fallback message.",
      "constraints": [
        "Use TfidfVectorizer."
      ],
      "hints": [
        "Check max(scores) < 0.2."
      ],
      "evaluationCriteria": [
        "Threshold check works",
        "Correct top match"
      ],
      "sampleSolution": "faqs = ['How to reset password', 'Download lab notebook', 'Check exam timetable', 'Submit assignment']\nv = TfidfVectorizer().fit(faqs)\nsc = cosine_similarity(v.transform(['forgot my password']), v.transform(faqs)).ravel()\nprint(faqs[sc.argmax()] if sc.max() >= 0.2 else 'No good match')",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why does the identity ||u - v||^2 = 2(1 - cos(u, v)) mean K-Means on L2-normalized TF-IDF vectors approximates Cosine clustering?",
      "pairGuidance": "Connect squared Euclidean distance to Cosine similarity.",
      "sampleResponses": [
        {
          "persona": "Theory Student",
          "response": "Minimizing Euclidean distance on unit vectors is mathematically equivalent to maximizing Cosine similarity."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Text Similarity: Cosine vs. Euclidean vs. Jaccard vs. Edit Distance",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher compares lexical edit distance (`Levenshtein`), set overlap (`Jaccard`), geometric angle (`Cosine`), and Euclidean distance.",
        "points": [
          "Show Levenshtein edit distance for typos (`'kitten' -> 'sitting'` = 3 edits).",
          "Compare Jaccard (`|A & B| / |A | B|`) vs Cosine (`A·B / (||A|| ||B||)`) on duplicated-length Doc B (`2 * A`).",
          "Prove Cosine = `1.0` for `2 * A` while Euclidean distance = `||A||_2 > 0`!",
          "Explain when to use each metric (typos -> Edit, short tags -> Jaccard, documents -> Cosine)."
        ],
        "communicationPrompt": "Tell your neighbor why Euclidean distance penalizes long documents while Cosine Similarity ignores length.",
        "solution": {
          "summary": "Cosine measures vector angle (length-invariant), Jaccard measures unweighted set overlap, and Levenshtein measures character-level edits.",
          "technicalSteps": [
            "Compute Cosine, Jaccard, and Euclidean on paired vectors."
          ],
          "codeOrWorkedExample": "import math\na = [1, 2, 0]\nb = [2, 4, 0] # 2 * a\ndot = sum(x*y for x, y in zip(a, b))\ncos = dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(x*x for x in b)))\neuc = math.sqrt(sum((x-y)**2 for x, y in zip(a, b)))\nprint(f\"Cosine={cos:.2f}, Euclidean={euc:.2f}\")",
          "language": "python",
          "expectedOutput": "Cosine=1.00, Euclidean=2.24",
          "keyTakeaway": "Use Cosine Similarity for length-varying documents."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Levenshtein Edit Distance DP Table",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class implement Wagner-Fischer DP for Levenshtein edit distance and trace `'cat'` -> `'cut'`.",
        "points": [
          "Initialize `(m+1) x (n+1)` DP table.",
          "Fill recurrence: `dp[i][j] = dp[i-1][j-1]` if match, else `1 + min(ins, del, sub)`.",
          "Pairs trace `'nlp'` -> `'ml'` (`2` edits: sub `n->m`, del `p`).",
          "Verify symmetry `lev(a, b) == lev(b, a)`."
        ],
        "communicationPrompt": "Explain to your partner what the three DP neighbors (`dp[i-1][j]`, `dp[i][j-1]`, `dp[i-1][j-1]`) correspond to (delete, insert, substitute).",
        "solution": {
          "summary": "Dynamic programming computes minimum single-character edits in $O(m \\cdot n)$ time.",
          "technicalSteps": [
            "Fill base rows `0..m` and `0..n`, then transition."
          ],
          "codeOrWorkedExample": "def lev(a, b):\n    m, n = len(a), len(b)\n    dp = [[0]*(n+1) for _ in range(m+1)]\n    for i in range(m+1): dp[i][0] = i\n    for j in range(n+1): dp[0][j] = j\n    for i in range(1, m+1):\n        for j in range(1, n+1):\n            cost = 0 if a[i-1] == b[j-1] else 1\n            dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cost)\n    return dp[m][n]\n\nprint(\"lev('nlp', 'ml'):\", lev(\"nlp\", \"ml\"))",
          "language": "python",
          "expectedOutput": "lev('nlp', 'ml'): 2",
          "keyTakeaway": "Levenshtein distance powers spell-checkers and fuzzy name matching."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Unit-Vector Equivalence Proof",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs verify numerically that for L2-normalized vectors, sorting by smallest Euclidean distance gives the exact same ranking as largest Cosine similarity.",
        "points": [
          "Verify identity `||u - v||^2 = 2 * (1 - cos(u, v))` on 3 unit vectors.",
          "Rank 2 candidates against a query using both Cosine (descending) and Euclidean (ascending).",
          "Confirm identical order!",
          "Explain to another pair why this matters for vector databases (FAISS / HNSW)."
        ],
        "communicationPrompt": "Explain the identity `||u - v||^2 = 2(1 - u·v)` in 20 seconds.",
        "solution": {
          "summary": "When vectors have unit L2 norm, Euclidean distance is a monotonic function of Cosine similarity.",
          "technicalSteps": [
            "Normalize vectors, compute both metrics, and verify identity."
          ],
          "codeOrWorkedExample": "import math\nu = [0.6, 0.8]\nv = [0.8, 0.6]\ncos = sum(x*y for x, y in zip(u, v))\neuc_sq = sum((x-y)**2 for x, y in zip(u, v))\nprint(f\"2*(1-cos)={2*(1-cos):.4f} == euc^2={euc_sq:.4f}\")",
          "language": "python",
          "expectedOutput": "2*(1-cos)=0.0800 == euc^2=0.0800",
          "keyTakeaway": "L2-normalizing vectors unifies Euclidean K-Means and Cosine search."
        }
      },
      {
        "level": 4,
        "title": "Shingle Jaccard Near-Duplicate Detector",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students build a 3-word shingle Jaccard detector to catch lightly reordered sentences.",
        "points": [
          "Extract 3-word shingles (`tuple(words[i:i+3])`) from two sentences.",
          "Compute `len(A & B) / len(A | B)`.",
          "Compare unigram Jaccard vs 3-shingle Jaccard on `'dog bites man'` vs `'man bites dog'`.",
          "Share with a peer."
        ],
        "communicationPrompt": "Write 2 sentences explaining why 3-word shingles catch word-order swaps that unigram Jaccard misses.",
        "solution": {
          "summary": "Word-shingle Jaccard preserves local word order for near-duplicate and plagiarism detection.",
          "technicalSteps": [
            "Generate `n`-shingle sets and compute intersection/union ratio."
          ],
          "codeOrWorkedExample": "def shingles(s, k=2):\n    w = s.split()\n    return {tuple(w[i:i+k]) for i in range(len(w)-k+1)}\n\ns1, s2 = shingles(\"dog bites man\"), shingles(\"man bites dog\")\nprint(\"2-shingle Jaccard:\", len(s1 & s2) / len(s1 | s2))",
          "language": "python",
          "expectedOutput": "2-shingle Jaccard: 0.0",
          "keyTakeaway": "Shingles make Jaccard order-sensitive."
        }
      }
    ]
  },
  {
    "id": "u3-12",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 12,
    "slug": "analysing-term-similarity",
    "title": "Analysing Term Similarity",
    "subtitle": "Lexical edit distance, co-occurrence context vectors, and distributional term similarity",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Distinguish string/orthographic similarity (Levenshtein edit distance) from semantic term similarity.",
      "Build a term-document or term-context matrix to compute cosine similarity between words.",
      "Interpret why words appearing in similar contexts score high on distributional similarity."
    ],
    "analogy": {
      "title": "Judging a Book by Its Library Shelf Neighbors",
      "everydayExample": "Even if you have never tasted 'espresso' and 'cappuccino', seeing both appear next to 'milk', 'cup', 'cafe', and 'morning' tells you they are closely related.",
      "nlpMapping": "Firth's distributional hypothesis ('You shall know a word by the company it keeps') lets us measure term similarity from context vectors.",
      "keyTakeaway": "Spelling similarity catches typos; context similarity captures meaning."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Analysing Term Similarity asks how close two individual words are. At the character level, Levenshtein edit distance counts insertions, deletions, and substitutions needed to turn one word into another (great for spell-checking). At the semantic level, transposing a Document-Term Matrix into a Term-Document Matrix (or building a co-occurrence window) lets us compare terms by the contexts they share.",
      "keyPoints": [
        "Levenshtein edit distance measures surface spelling closeness (e.g., 'kitten' -> 'sitting' = 3).",
        "Transposing a DTM X gives a Term-Document matrix X^T where each row is a word vector.",
        "Cosine similarity on X^T (or SVD-smoothed term vectors) reveals topically related terms."
      ],
      "terminology": [
        {
          "term": "Levenshtein Distance",
          "definition": "Minimum single-character edits (insert, delete, substitute) to transform string A into B."
        },
        {
          "term": "Distributional Hypothesis",
          "definition": "Words occurring in similar contexts tend to have similar meanings."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Query expansion ('car' -> 'automobile'), spell correction, and synonym discovery depend on term similarity.",
      "realWorldHook": "Google's 'Did you mean: natural language processing' uses edit distance + corpus frequency.",
      "careerRelevance": "Forms the conceptual bridge between classical count matrices and modern word embeddings (Word2Vec)."
    },
    "problemStatement": {
      "statement": "Compute both Levenshtein edit distance for typo pairs and distributional cosine similarity for words in a small corpus.",
      "inputs": "Pairs ('analytics', 'analytcs') and a 6-sentence corpus.",
      "expectedOutput": "Edit distance and top-2 most similar context words for 'python'.",
      "keyChallenges": [
        "Recognizing that opposite words ('hot', 'cold') can have high distributional similarity."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-12-rq1",
        "question": "Why do 'doctor' and 'nurse' have high distributional similarity even though their spellings share almost no letters?",
        "hint": "Look at the words that surround them.",
        "explanation": "Both co-occur with 'hospital', 'patient', 'clinic', and 'medicine'.",
        "sampleAnswer": "Distributional similarity depends on shared context words, not shared spelling."
      },
      {
        "id": "u3-12-rq2",
        "question": "Why might 'good' and 'bad' appear similar in a co-occurrence matrix?",
        "hint": "Both appear in 'The movie was ___'.",
        "explanation": "Antonyms share syntactic slots and context words.",
        "sampleAnswer": "Antonyms appear in identical contexts ('the food was ___'), giving them similar context vectors."
      }
    ],
    "methodology": {
      "overview": "Implement dynamic-programming Levenshtein distance for spelling similarity and transpose a TF-IDF matrix to compute term-to-term cosine similarity.",
      "algorithmSteps": [
        "Write a DP table for Levenshtein edit distance.",
        "Fit TfidfVectorizer on a corpus to get DTM X.",
        "Transpose X to X.T so rows represent terms.",
        "Compute cosine_similarity(X.T) and query nearest neighbors of a target word."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Word pair / corpus",
          "operation": "Edit distance / X.T",
          "output": "Term vectors"
        },
        {
          "stage": "Process",
          "input": "Term vectors",
          "operation": "Cosine similarity",
          "output": "Similarity scores"
        },
        {
          "stage": "Output",
          "input": "Ranked neighbors",
          "operation": "Display top-k",
          "output": "Related terms"
        }
      ],
      "diagram": {
        "title": "Two Lenses on Term Similarity",
        "caption": "Orthographic (spelling) vs Distributional (context) similarity.",
        "type": "flow",
        "nodes": [
          {
            "id": "w",
            "label": "Target Term",
            "sublabel": "e.g., 'python'"
          },
          {
            "id": "orth",
            "label": "Edit Distance",
            "sublabel": "Catches 'pythn'",
            "highlight": true
          },
          {
            "id": "dist",
            "label": "Xᵀ Context Vector",
            "sublabel": "Finds 'nltk', 'code'",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\text{sim}_{\\text{term}}(u, v) = 1 - \\frac{d_{\\text{Lev}}(u, v)}{\\max(|u|, |v|)}",
        "explanation": "Normalized Levenshtein term similarity converts edit distance (minimum insertions, deletions, and substitutions between strings u and v) into a [0, 1] similarity score.",
        "variables": [
          {
            "symbol": "u, v",
            "meaning": "Two character strings (terms) being compared."
          },
          {
            "symbol": "d_{\\text{Lev}}(u, v)",
            "meaning": "Minimum single-character edit operations to transform u into v."
          },
          {
            "symbol": "|u|, |v|",
            "meaning": "Character lengths of terms u and v."
          },
          {
            "symbol": "\\text{sim}_{\\text{term}}(u, v)",
            "meaning": "Normalized similarity in [0, 1] (1 = exact match)."
          }
        ],
        "illustration": "Imagine aligning two words letter by letter: each mismatch, extra letter, or missing letter costs 1 edit; dividing by the longer word length normalizes the penalty.",
        "example": "For u = 'kitten' (len 6) and v = 'sitting' (len 7), d_Lev = 3 edits (k->s, e->i, +g), so sim_term = 1 - 3/7 = 0.571."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Spell Checkers",
        "application": "Combining edit distance <= 2 with language-model probability.",
        "impact": "Fixes search queries automatically."
      },
      {
        "domain": "Search Expansion",
        "application": "Expanding user queries with top distributionally similar terms.",
        "impact": "Improves search recall."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-12-analysing-term-similarity.ipynb",
      "primaryLanguage": "python",
      "overview": "Compute Levenshtein edit distance and distributional term similarity in Python.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Levenshtein Edit Distance",
          "language": "python",
          "code": "def edit_distance(a, b):\n    dp = list(range(len(b) + 1))\n    for i, ca in enumerate(a, 1):\n        new_dp = [i]\n        for j, cb in enumerate(b, 1):\n            cost = 0 if ca == cb else 1\n            new_dp.append(min(new_dp[-1] + 1, dp[j] + 1, dp[j - 1] + cost))\n        dp = new_dp\n    return dp[-1]\nprint('kitten -> sitting:', edit_distance('kitten', 'sitting'))\nprint('analytics -> analytcs:', edit_distance('analytics', 'analytcs'))",
          "explanation": "Dynamic programming Levenshtein distance.",
          "expectedOutput": "3 and 1"
        },
        {
          "cellNumber": 2,
          "title": "Build Corpus for Distributional Similarity",
          "language": "python",
          "code": "corpus = [\n    'python and nltk process natural language text',\n    'nltk and python build tokenizers and taggers',\n    'scikit learn and python cluster documents',\n    'football and cricket are popular outdoor sports',\n    'cricket players practice batting and bowling',\n    'football teams compete in stadium tournaments'\n]\nprint('Corpus sentences:', len(corpus))",
          "explanation": "Define 6 sentences across NLP and Sports.",
          "expectedOutput": "Corpus sentences: 6"
        },
        {
          "cellNumber": 3,
          "title": "Transpose DTM to Term-Document Matrix",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nimport numpy as np\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(corpus)\nterms = vec.get_feature_names_out()\nterm_sim = cosine_similarity(X.T)\nprint('Term similarity matrix:', term_sim.shape)",
          "explanation": "Transpose X so rows represent terms.",
          "expectedOutput": "Square term similarity matrix"
        },
        {
          "cellNumber": 4,
          "title": "Nearest Neighbors for 'python'",
          "language": "python",
          "code": "idx = list(terms).index('python')\nsims = sorted(zip(terms, term_sim[idx]), key=lambda x: -x[1])\nprint('Nearest to python:', [(t, round(float(s), 3)) for t, s in sims[1:5]])",
          "explanation": "Find words most similar to 'python' by document co-occurrence.",
          "expectedOutput": "nltk, natural, language, etc."
        },
        {
          "cellNumber": 5,
          "title": "Nearest Neighbors for 'cricket'",
          "language": "python",
          "code": "idx2 = list(terms).index('cricket')\nsims2 = sorted(zip(terms, term_sim[idx2]), key=lambda x: -x[1])\nprint('Nearest to cricket:', [(t, round(float(s), 3)) for t, s in sims2[1:5]])",
          "explanation": "Verify sports terms cluster together.",
          "expectedOutput": "football, players, etc."
        },
        {
          "cellNumber": 6,
          "title": "Cross-Domain Similarity Check",
          "language": "python",
          "code": "print('Sim(python, cricket):', round(float(term_sim[idx, idx2]), 3))",
          "explanation": "Confirm unrelated domains have 0 similarity.",
          "expectedOutput": "0.0"
        },
        {
          "cellNumber": 7,
          "title": "NLTK Edit Distance Verification",
          "language": "python",
          "code": "import nltk\nprint('NLTK edit_distance:', nltk.edit_distance('kitten', 'sitting'))",
          "explanation": "Cross-check our DP implementation with NLTK's built-in function.",
          "expectedOutput": "NLTK edit_distance: 3"
        },
        {
          "cellNumber": 8,
          "title": "Summary",
          "language": "python",
          "code": "print('Term similarity analysis complete!')",
          "explanation": "Wrap up.",
          "expectedOutput": "Completion message"
        }
      ]
    },
    "challenge": {
      "id": "u3-12-ch1",
      "title": "Simple Spell Corrector",
      "problem": "Given a dictionary ['python', 'planet', 'patent', 'pattern'] and misspelled word 'pythn', return the dictionary word with smallest edit distance.",
      "input": "'pythn'",
      "expectedOutput": "'python' (distance 1)",
      "constraints": [
        "Use edit_distance function."
      ],
      "hints": [
        "Use min(vocab, key=lambda w: edit_distance(typo, w))."
      ],
      "evaluationCriteria": [
        "Returns 'python'"
      ],
      "sampleSolution": "vocab = ['python', 'planet', 'patent', 'pattern']\nprint(min(vocab, key=lambda w: edit_distance('pythn', w)))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do modern NLP systems combine subword embeddings with edit distance instead of relying on only one?",
      "pairGuidance": "Think about handling both 'typos' and 'synonyms'.",
      "sampleResponses": [
        {
          "persona": "NLP Engineer",
          "response": "Edit distance fixes character typos while embeddings capture semantic synonyms."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Analysing Term Similarity: Distributional vs. Taxonomic Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts co-occurrence/SVD term vectors (distributional similarity) with WordNet (taxonomic similarity) and highlights synonyms vs antonyms.",
        "points": [
          "Show how co-occurrence vectors group `'hot'` and `'cold'` together because both appear in `'___ water'` and `'___ weather'`!",
          "Explain the **distributional antonym trap**: co-occurrence measures *relatedness*, not strict synonymy.",
          "Contrast with WordNet `antonyms()` vs `synsets()`.",
          "Show SVD term vectors $U_k \\Sigma_k$ computing cosine nearest neighbors."
        ],
        "communicationPrompt": "Tell your neighbor why `'hot'` and `'cold'` have high distributional similarity despite being opposites.",
        "solution": {
          "summary": "Distributional term vectors capture contextual relatedness (grouping synonyms, antonyms, and co-hyponyms).",
          "technicalSteps": [
            "Compute term-term co-occurrence or $U_k \\Sigma_k$ rows.",
            "Rank neighbors by cosine similarity."
          ],
          "codeOrWorkedExample": "import math\n# Toy context vectors over [water, weather, laptop]\nhot = [5, 4, 0]\ncold = [5, 4, 0]\ncode = [0, 0, 5]\ndef cos(a, b):\n    return sum(x*y for x,y in zip(a,b)) / (math.sqrt(sum(x*x for x in a))*math.sqrt(sum(x*x for x in b)))\nprint(\"cos(hot, cold):\", round(cos(hot, cold), 2), \"| cos(hot, code):\", round(cos(hot, code), 2))",
          "language": "python",
          "expectedOutput": "cos(hot, cold): 1.0 | cos(hot, code): 0.0",
          "keyTakeaway": "Distributional similarity captures broad semantic relatedness, including antonyms."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Building a Co-Occurrence Term Vector Matrix",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class construct a symmetric word-word co-occurrence matrix (`window=2`) and query top neighbors.",
        "points": [
          "Tokenize a 3-sentence corpus.",
          "For each target word `w`, increment `cooc[w][ctx] += 1` within `±2` tokens.",
          "Pairs compute Cosine similarity between `'python'` and `'java'` vs `'python'` and `'coffee'`.",
          "Verify `'python'` and `'java'` align via shared neighbors (`'code'`, `'run'`)."
        ],
        "communicationPrompt": "Explain to your partner why PPMI (Positive PMI) is often applied to raw co-occurrence matrices before Cosine.",
        "solution": {
          "summary": "Windowed co-occurrence matrices turn raw text into dense or PPMI-weighted term vectors.",
          "technicalSteps": [
            "Slide `±W` window per sentence.",
            "Compute cosine similarity between term rows."
          ],
          "codeOrWorkedExample": "from collections import defaultdict, Counter\nsents = [\"write python code daily\", \"write java code daily\", \"drink hot coffee daily\"]\ncooc = defaultdict(Counter)\nfor s in sents:\n    w = s.split()\n    for i, t in enumerate(w):\n        for j in range(max(0, i-2), min(len(w), i+3)):\n            if i != j: cooc[t][w[j]] += 1\nprint(\"python ctx:\", dict(cooc[\"python\"]))\nprint(\"java ctx  :\", dict(cooc[\"java\"]))",
          "language": "python",
          "expectedOutput": "python ctx: {'write': 1, 'code': 1, 'daily': 1}\njava ctx  : {'write': 1, 'code': 1, 'daily': 1}",
          "keyTakeaway": "Shared local context vectors place functionally similar terms (`python`, `java`) close together."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: PPMI Weighting on Co-Occurrence Counts",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs apply Positive PMI (`max(0, PMI)`) to suppress uninformative stopword co-occurrences.",
        "points": [
          "Recall `PMI(w, c)` can be negative when two words co-occur less than chance.",
          "Apply `PPMI = max(0, PMI)` so negative values clamp to `0` (preserving sparsity!).",
          "Compare `'daily'` (ubiquitous) vs `'code'` (informative) in `'python'`'s vector.",
          "Explain to another pair why clamping negative PMI to `0` is standard in NLP."
        ],
        "communicationPrompt": "Explain to peers why negative PMI estimates from rare co-occurrences are unreliable and best clamped to 0.",
        "solution": {
          "summary": "PPMI (`max(0, PMI)`) keeps only positively associated context words and preserves sparse zeros.",
          "technicalSteps": [
            "Compute PMI, clamp `< 0` to `0.0`."
          ],
          "codeOrWorkedExample": "for label, pmi in [(\"code\", 2.1), (\"daily\", -0.4)]:\n    print(f\"{label:<6} -> PPMI = {max(0.0, pmi)}\")",
          "language": "python",
          "expectedOutput": "code   -> PPMI = 2.1\ndaily  -> PPMI = 0.0",
          "keyTakeaway": "PPMI sharpens term vectors while keeping them sparse."
        }
      },
      {
        "level": 4,
        "title": "Term-Similarity Synonym vs. Antonym Audit",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students list 3 pairs where distributional similarity is high (e.g., `buy/sell`, `good/bad`, `north/south`) and explain how downstream tasks handle them.",
        "points": [
          "List 3 antonym/converse pairs that share identical syntactic contexts.",
          "Explain why this hurts sentiment analysis if unaddressed, yet helps query/topic clustering.",
          "Propose 1 fix (WordNet antonym check or supervised polarity head).",
          "Share with a peer."
        ],
        "communicationPrompt": "Summarize in 2 sentences how combining distributional vectors with WordNet antonyms solves the antonym trap.",
        "solution": {
          "summary": "Distributional vectors need polarity/antonym constraints when strict semantic opposition matters.",
          "technicalSteps": [
            "Cross-check top distributional neighbors against WordNet `antonyms()`."
          ],
          "codeOrWorkedExample": "pairs = [(\"good\", \"bad\", \"Sentiment risk\"), (\"buy\", \"sell\", \"Topic-related\"), (\"hot\", \"cold\", \"Antonyms\")]\nfor a, b, note in pairs:\n    print(f\"{a}/{b:<6} -> {note}\")",
          "language": "python",
          "expectedOutput": "good/bad    -> Sentiment risk\nbuy/sell   -> Topic-related\nhot/cold   -> Antonyms",
          "keyTakeaway": "Always verify whether a task needs *relatedness* (clustering) or *synonymy* (sentiment/entailment)."
        }
      }
    ]
  },
  {
    "id": "u3-13",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 13,
    "slug": "analysing-document-similarity",
    "title": "Analysing Document Similarity",
    "subtitle": "Pairwise similarity matrices, nearest-document lookup, and duplicate detection",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Compute and interpret an N × N pairwise document similarity matrix.",
      "Identify nearest-neighbor documents and near-duplicates above a similarity threshold.",
      "Compare TF-IDF similarity with LSA-projected document similarity."
    ],
    "analogy": {
      "title": "Finding Twin Essays in a Stack of Submissions",
      "everydayExample": "A professor comparing 50 lab reports places a grid on the desk where cell (i, j) shows how much Report i and Report j overlap.",
      "nlpMapping": "A pairwise cosine similarity matrix reveals clusters, outliers, and near-duplicate pairs at a glance.",
      "keyTakeaway": "Pairwise similarity turns a corpus into a weighted relationship graph."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Analysing Document Similarity scales similarity from two vectors to an entire collection. Computing S = X X^T on L2-normalized TF-IDF vectors produces an N × N symmetric matrix where S[i, j] is the cosine similarity between document i and document j. This matrix drives recommender 'More Like This' widgets, plagiarism screening, and hierarchical/K-means clustering.",
      "keyPoints": [
        "Diagonal entries S[i, i] equal 1.0 (self-similarity).",
        "High off-diagonal entries (> 0.7) often signal near-duplicates or paraphrases.",
        "Sorting row i gives the ranked 'More Like This' recommendations for document i."
      ],
      "terminology": [
        {
          "term": "Pairwise Similarity Matrix",
          "definition": "Symmetric N × N matrix of similarity scores between all document pairs."
        },
        {
          "term": "Near-Duplicate Detection",
          "definition": "Flagging document pairs whose similarity exceeds a chosen threshold."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "News aggregators group 50 wire reports about the same event into one story card using document similarity.",
      "realWorldHook": "Google News 'Full Coverage' clusters articles from different outlets covering the same topic.",
      "careerRelevance": "Content deduplication is critical before training LLMs or indexing enterprise search."
    },
    "problemStatement": {
      "statement": "Compute the pairwise similarity matrix for 5 documents, find the most similar pair, and recommend the top-2 similar documents for Document 1.",
      "inputs": "5 short documents.",
      "expectedOutput": "5×5 similarity matrix, closest pair, and top-2 recommendations.",
      "keyChallenges": [
        "Excluding self-similarity (diagonal = 1.0) when finding the closest pair."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-13-rq1",
        "question": "Why must we mask the diagonal (i == j) when searching for the most similar pair of documents?",
        "hint": "What is cos(D_i, D_i)?",
        "explanation": "Every document has similarity 1.0 with itself, which would always win unless masked.",
        "sampleAnswer": "Self-similarity is always 1.0, so masking the diagonal reveals the closest distinct pair."
      },
      {
        "id": "u3-13-rq2",
        "question": "Why is S = cosine_similarity(X) symmetric (S[i,j] == S[j,i])?",
        "hint": "Look at the dot product A · B vs B · A.",
        "explanation": "Dot product and norm multiplication are commutative.",
        "sampleAnswer": "Cosine similarity is symmetric because A · B equals B · A."
      }
    ],
    "methodology": {
      "overview": "Vectorize documents with TfidfVectorizer, compute cosine_similarity(X), mask the diagonal, and extract top pairs and per-document recommendations.",
      "algorithmSteps": [
        "Fit TfidfVectorizer(stop_words='english') on N documents.",
        "Compute S = cosine_similarity(X).",
        "Mask diagonal with -1 when finding max off-diagonal pair.",
        "Sort each row descending to produce top-k recommendations."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "5 documents",
          "operation": "TF-IDF",
          "output": "5×V matrix"
        },
        {
          "stage": "Process",
          "input": "5×V matrix",
          "operation": "X @ X.T",
          "output": "5×5 similarity"
        },
        {
          "stage": "Output",
          "input": "Masked matrix",
          "operation": "Argmax / argsort",
          "output": "Closest pair & recs"
        }
      ],
      "diagram": {
        "title": "Document Similarity Matrix Workflow",
        "caption": "From corpus to symmetric N × N similarity heatmap.",
        "type": "flow",
        "nodes": [
          {
            "id": "c",
            "label": "N Documents",
            "sublabel": "Clean text"
          },
          {
            "id": "t",
            "label": "TF-IDF (L2)",
            "sublabel": "Unit-norm rows"
          },
          {
            "id": "m",
            "label": "S = X · Xᵀ",
            "sublabel": "N × N matrix",
            "highlight": true
          },
          {
            "id": "r",
            "label": "Top-k Pairs",
            "sublabel": "Dedup & Recommend"
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\text{sim}_{\\text{doc}}(D_1, D_2) = \\frac{\\sum_{t \\in V} w_{t, D_1} \\, w_{t, D_2}}{\\sqrt{\\sum_{t \\in V} w_{t, D_1}^2} \\sqrt{\\sum_{t \\in V} w_{t, D_2}^2}}",
        "explanation": "Document similarity computes the normalized inner product over shared vocabulary terms V using TF-IDF weights w_{t,D}, measuring topical overlap regardless of document length.",
        "variables": [
          {
            "symbol": "D_1, D_2",
            "meaning": "Two documents represented in vector space."
          },
          {
            "symbol": "V",
            "meaning": "Shared corpus vocabulary."
          },
          {
            "symbol": "w_{t, D}",
            "meaning": "TF-IDF weight of term t in document D."
          },
          {
            "symbol": "\\text{sim}_{\\text{doc}}(D_1, D_2)",
            "meaning": "Document similarity score in [0, 1] for non-negative weights."
          }
        ],
        "illustration": "Two documents sharing the same high-IDF keywords point in nearly the same direction in V-dimensional space, even if one document is twice as long.",
        "example": "For D_1 = [2, 1, 0] and D_2 = [4, 2, 0] over V = ('nlp', 'ai', 'cook'): dot = 8+2+0 = 10, norms = sqrt(5)*sqrt(20) = 10, so sim_doc = 10 / 10 = 1.00."
      }
    },
    "realWorldApplications": [
      {
        "domain": "News Aggregation",
        "application": "Grouping syndicated copies of the same breaking story.",
        "impact": "Eliminates feed clutter."
      },
      {
        "domain": "Academic Integrity",
        "application": "Screening submissions against prior repositories.",
        "impact": "Flags high-overlap drafts."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-13-analysing-document-similarity.ipynb",
      "primaryLanguage": "python",
      "overview": "Pairwise document similarity matrix, closest-pair discovery, and content recommendation.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Load 5 Sample Documents",
          "language": "python",
          "code": "docs = [\n    'Machine learning models learn patterns from training data.',\n    'Supervised learning models train on labeled data.',\n    'Deep neural networks power modern computer vision.',\n    'Fresh roasted coffee beans brew a rich espresso.',\n    'Espresso and cappuccino are popular Italian coffee drinks.'\n]\nprint('Docs:', len(docs))",
          "explanation": "Define 5 documents (2 ML, 1 Vision, 2 Coffee).",
          "expectedOutput": "Docs: 5"
        },
        {
          "cellNumber": 2,
          "title": "Compute Pairwise Cosine Matrix",
          "language": "python",
          "code": "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nX = TfidfVectorizer(stop_words='english').fit_transform(docs)\nS = cosine_similarity(X)\nprint(np.round(S, 3))",
          "explanation": "Compute the 5×5 cosine similarity matrix.",
          "expectedOutput": "5x5 symmetric matrix"
        },
        {
          "cellNumber": 3,
          "title": "Find Most Similar Distinct Pair",
          "language": "python",
          "code": "S_masked = S.copy()\nnp.fill_diagonal(S_masked, -1)\ni, j = np.unravel_index(np.argmax(S_masked), S_masked.shape)\nprint(f'Closest pair: Doc {i+1} & Doc {j+1} (sim={S[i,j]:.3f})')",
          "explanation": "Mask diagonal and locate highest off-diagonal similarity.",
          "expectedOutput": "Closest pair printed"
        },
        {
          "cellNumber": 4,
          "title": "Top-2 Recommendations for Doc 1",
          "language": "python",
          "code": "order = np.argsort(S_masked[0])[::-1][:2]\nfor r in order:\n    print(f'Rec Doc {r+1} (sim={S[0,r]:.3f}): {docs[r]}')",
          "explanation": "Recommend the 2 most similar documents to Doc 1.",
          "expectedOutput": "Doc 2 ranked #1"
        },
        {
          "cellNumber": 5,
          "title": "Flag Pairs Above Threshold 0.25",
          "language": "python",
          "code": "for a in range(len(docs)):\n    for b in range(a+1, len(docs)):\n        if S[a, b] > 0.25:\n            print(f'Match ({a+1}, {b+1}): {S[a,b]:.3f}')",
          "explanation": "List all pairs exceeding a similarity threshold.",
          "expectedOutput": "Matching pairs"
        },
        {
          "cellNumber": 6,
          "title": "Convert Similarity to Distance",
          "language": "python",
          "code": "D = 1 - S\nprint('Cosine distance(Doc1, Doc4):', round(D[0, 3], 3))",
          "explanation": "Convert similarity [0,1] into distance [0,1].",
          "expectedOutput": "Cosine distance: 1.0"
        },
        {
          "cellNumber": 7,
          "title": "Compare with LSA Similarity",
          "language": "python",
          "code": "from sklearn.decomposition import TruncatedSVD\nZ = TruncatedSVD(n_components=2, random_state=42).fit_transform(X)\nprint('LSA Sim(Doc1, Doc2):', round(cosine_similarity(Z)[0, 1], 3))",
          "explanation": "Check similarity in 2D LSA space.",
          "expectedOutput": "High LSA similarity"
        },
        {
          "cellNumber": 8,
          "title": "Summary",
          "language": "python",
          "code": "print('Document similarity analysis complete!')",
          "explanation": "Confirmation.",
          "expectedOutput": "Completion message"
        }
      ]
    },
    "challenge": {
      "id": "u3-13-ch1",
      "title": "Outlier Document Detector",
      "problem": "Compute each document's average similarity to all other documents and identify the most unique (lowest average similarity) document.",
      "input": "5×5 matrix S.",
      "expectedOutput": "Index of the most isolated document.",
      "constraints": [
        "Exclude self-similarity from the average."
      ],
      "hints": [
        "Sum each row minus 1, divided by N - 1."
      ],
      "evaluationCriteria": [
        "Correct average excluding diagonal",
        "Identifies Doc 3"
      ],
      "sampleSolution": "avg_sim = (S.sum(axis=1) - 1) / (len(docs) - 1)\nprint('Outlier doc:', avg_sim.argmin() + 1)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "What happens to pairwise O(N^2) similarity computation when N = 1,000,000 documents?",
      "pairGuidance": "Discuss why large systems use Approximate Nearest Neighbors (ANN) or clustering.",
      "sampleResponses": [
        {
          "persona": "Systems Engineer",
          "response": "A 1M × 1M matrix has 10^12 entries, so we use ANN indexes (FAISS/HNSW) or cluster first."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Document Similarity Pipeline: Pairwise Cosine Matrix Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher builds an $N \\times N$ pairwise document similarity matrix `X @ X.T` on L2-normalized TF-IDF vectors and finds top-K similar docs.",
        "points": [
          "Show that for L2-normalized matrix $X$ ($N \\times V$), $S = X X^T$ gives all $N^2$ cosine similarities in one matrix multiply!",
          "Point out the diagonal `S[i, i] == 1.0` (self-similarity) must be masked when finding nearest *other* documents.",
          "Demonstrate finding the most similar pair `(i, j)` with `i < j`.",
          "Discuss how document similarity powers 'More Like This' recommenders."
        ],
        "communicationPrompt": "Tell your neighbor why we mask the diagonal (`i == j`) before calling `argmax` on a pairwise similarity matrix.",
        "solution": {
          "summary": "`X @ X.T` computes all pairwise cosine similarities cleanly when rows of `X` are L2-normalized.",
          "technicalSteps": [
            "Compute `S[i][j] = dot(X[i], X[j])`.",
            "Exclude `i == j` when querying top-K neighbors."
          ],
          "codeOrWorkedExample": "X = [[0.8, 0.6, 0.0], [0.6, 0.8, 0.0], [0.0, 0.0, 1.0]]\nfor i in range(3):\n    sims = [round(sum(X[i][k]*X[j][k] for k in range(3)), 2) for j in range(3)]\n    print(f\"Doc {i} sims:\", sims)",
          "language": "python",
          "expectedOutput": "Doc 0 sims: [1.0, 0.96, 0.0]\nDoc 1 sims: [0.96, 1.0, 0.0]\nDoc 2 sims: [0.0, 0.0, 1.0]",
          "keyTakeaway": "Pairwise cosine matrices power recommendation, deduplication, and clustering."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Top-K 'More Like This' Recommender",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write a `recommend(doc_id, sim_matrix, k=2)` helper and verify results on 4 mini-articles.",
        "points": [
          "Given 4 articles (2 Sports, 2 NLP).",
          "Compute pairwise similarity.",
          "Write `recommend(doc_id, k=2)` skipping `doc_id` itself.",
          "Pairs verify that querying an NLP article returns the other NLP article at Rank 1."
        ],
        "communicationPrompt": "Verify with your partner what happens if two documents are near-duplicates (`sim > 0.98`) in a recommender—should you filter them out?",
        "solution": {
          "summary": "Filtering `i != doc_id` and optional deduplication (`sim < 0.98`) produces useful 'More Like This' recommendations.",
          "technicalSteps": [
            "Sort `(sim[doc_id][j], j)` descending for `j != doc_id`."
          ],
          "codeOrWorkedExample": "sim = [[1.0, 0.92, 0.05], [0.92, 1.0, 0.08], [0.05, 0.08, 1.0]]\ndef recommend(doc_id, k=2):\n    cands = sorted(((sim[doc_id][j], j) for j in range(len(sim)) if j != doc_id), reverse=True)\n    return cands[:k]\nprint(\"Recommend for Doc 0:\", recommend(0))",
          "language": "python",
          "expectedOutput": "Recommend for Doc 0: [(0.92, 1), (0.05, 2)]",
          "keyTakeaway": "Pairwise cosine ranking gives an instant content-based recommender."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Soft Cosine / Synonym Gap Stress Test",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs test a paraphrase pair with zero exact word overlap and explain how LSA/embeddings bridge the gap.",
        "points": [
          "Compare `D1 = 'fast laptop battery'` vs `D2 = 'quick notebook power'`.",
          "Compute exact-token TF-IDF Cosine -> `0.0`!",
          "Discuss in pairs two ways to fix this: (1) TruncatedSVD (LSA), (2) WordNet/Embedding Soft Cosine.",
          "Present your comparison to another pair."
        ],
        "communicationPrompt": "Explain the 'vocabulary mismatch problem' in 20 seconds using `D1` and `D2`.",
        "solution": {
          "summary": "Exact-token Cosine returns `0.0` on pure paraphrases, motivating LSA or dense embeddings.",
          "technicalSteps": [
            "Demonstrate 0 intersection on `D1` and `D2`."
          ],
          "codeOrWorkedExample": "d1, d2 = set(\"fast laptop battery\".split()), set(\"quick notebook power\".split())\nprint(\"Exact overlap:\", d1 & d2, \"-> Cosine = 0.0\")",
          "language": "python",
          "expectedOutput": "Exact overlap: set() -> Cosine = 0.0",
          "keyTakeaway": "Lexical overlap misses paraphrases; latent or semantic representations bridge them."
        }
      },
      {
        "level": 4,
        "title": "Near-Duplicate Threshold Calibration",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students test similarity thresholds (`0.70, 0.85, 0.95`) on 4 document pairs and pick a safe deduplication cutoff.",
        "points": [
          "Compare: (1) exact copy (`1.0`), (2) 1-sentence edit (`0.91`), (3) same topic different article (`0.52`), (4) unrelated (`0.04`).",
          "Pick a threshold separating near-duplicates from same-topic articles.",
          "Write 2 sentences justifying your threshold.",
          "Share with a peer."
        ],
        "communicationPrompt": "Explain why setting deduplication threshold too low (`0.50`) deletes distinct articles on the same topic.",
        "solution": {
          "summary": "Thresholds around `0.85–0.90` cleanly separate near-duplicates from distinct same-topic documents.",
          "technicalSteps": [
            "Evaluate `sim >= threshold` across the 4 benchmark pairs."
          ],
          "codeOrWorkedExample": "pairs = [(\"exact\", 1.0), (\"1-edit\", 0.91), (\"same-topic\", 0.52), (\"unrelated\", 0.04)]\nth = 0.85\nfor name, s in pairs:\n    print(f\"{name:<12} sim={s:.2f} -> duplicate={s >= th}\")",
          "language": "python",
          "expectedOutput": "exact        sim=1.00 -> duplicate=True\n1-edit       sim=0.91 -> duplicate=True\nsame-topic   sim=0.52 -> duplicate=False\nunrelated    sim=0.04 -> duplicate=False",
          "keyTakeaway": "Calibrate similarity thresholds on labeled pairs before automating deduplication."
        }
      }
    ]
  },
  {
    "id": "u3-14",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 14,
    "slug": "cosine-similarity",
    "title": "Cosine Similarity",
    "subtitle": "Measuring the angular alignment between text vectors independent of document length",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Compute cosine similarity between two TF-IDF or count vectors manually and with scikit-learn.",
      "Explain why cosine similarity outperforms Euclidean distance for variable-length text.",
      "Interpret scores in [0, 1] for non-negative text vectors."
    ],
    "analogy": {
      "title": "Two Arrows Pointing Toward the Same Book Aisle",
      "everydayExample": "A short sticky note and a 10-page syllabus might both talk about 'AI and NLP'. Even though one arrow is much longer, they point in almost the same direction.",
      "nlpMapping": "Cosine similarity measures the angle between our student query arrow ('Find me books about AI and NLP, please!') and every library book arrow, ignoring length differences.",
      "keyTakeaway": "Cosine similarity compares direction (topic mix), not length (word count)."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Cosine similarity is the standard metric for comparing sparse document vectors in Information Retrieval and NLP. By dividing the dot product of two vectors by the product of their L2 norms, it normalizes out document length and measures strictly the cosine of the angle between them.",
      "keyPoints": [
        "For non-negative BoW/TF-IDF vectors, cosine similarity ranges from 0 (no shared words) to 1 (identical direction).",
        "Euclidean distance penalizes long documents even when their topic proportion is identical.",
        "If vectors are already L2-normalized, cosine similarity equals a fast dot product."
      ],
      "terminology": [
        {
          "term": "Dot Product",
          "definition": "Sum of element-wise products between two vectors."
        },
        {
          "term": "L2 Norm",
          "definition": "Euclidean length of a vector: square root of summed squared entries."
        },
        {
          "term": "Orthogonal Vectors",
          "definition": "Vectors at 90° angle sharing zero terms (cosine = 0)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Comparing a 5-word search query against a 500-word book description fails with raw distance metrics.",
      "realWorldHook": "Plagiarism detectors, duplicate-ticket matchers, and RAG vector stores rely on cosine similarity.",
      "careerRelevance": "It is one of the single most frequently implemented formulas across search and ML systems."
    },
    "problemStatement": {
      "statement": "Rank candidate book abstracts against a student query using TF-IDF vectors and cosine similarity.",
      "inputs": "A query string and a list of document strings.",
      "expectedOutput": "Pairwise similarity scores in [0, 1] with ranked matches.",
      "keyChallenges": [
        "Zero-norm vectors when all query words are out-of-vocabulary."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-14-rq1",
        "question": "What is the cosine similarity between 'AI NLP' and 'AI AI AI NLP NLP NLP'?",
        "hint": "Does scaling a vector change its angle?",
        "explanation": "One vector is simply 3× the other, so the angle is 0°.",
        "sampleAnswer": "1.0! Cosine similarity ignores magnitude and sees identical term proportions."
      },
      {
        "id": "u3-14-rq2",
        "question": "What happens if a query contains only words absent from the corpus vocabulary?",
        "hint": "Check the denominator of the formula.",
        "explanation": "The query vector is all zeros, giving norm 0.",
        "sampleAnswer": "Division by zero is undefined; libraries like scikit-learn safely return 0.0."
      }
    ],
    "methodology": {
      "overview": "Vectorize texts, compute dot products, normalize by L2 norms, and interpret angles.",
      "algorithmSteps": [
        "Preprocess and vectorize query and documents with TfidfVectorizer.",
        "Compute the dot product q · d.",
        "Divide by ||q||₂ · ||d||₂.",
        "Sort scores descending and interpret top matches."
      ],
      "mathRepresentation": {
        "formula": "\\cos(\\theta) = \\frac{\\mathbf{A} \\cdot \\mathbf{B}}{\\|\\mathbf{A}\\|_2 \\, \\|\\mathbf{B}\\|_2} = \\frac{\\sum_{i=1}^{n} A_i B_i}{\\sqrt{\\sum_{i=1}^{n} A_i^2}\\sqrt{\\sum_{i=1}^{n} B_i^2}}",
        "explanation": "Measures the cosine of the angle θ between vectors A and B.",
        "variables": [
          {
            "symbol": "\\mathbf{A} \\cdot \\mathbf{B}",
            "meaning": "Dot product of vectors A and B"
          },
          {
            "symbol": "\\|\\mathbf{A}\\|_2",
            "meaning": "Euclidean (L2) norm of vector A"
          },
          {
            "symbol": "\\theta",
            "meaning": "Angle between the two vectors in feature space"
          }
        ],
        "illustration": "Cosine similarity measures only the angle theta between two vectors A and B, ignoring vector magnitude so a short summary and a long article on the same topic still score near 1.",
        "example": "For A = [1, 2, 0] and B = [2, 1, 0]: A·B = 1*2 + 2*1 + 0 = 4, ||A||_2 = sqrt(5), ||B||_2 = sqrt(5), so cos(theta) = 4 / 5 = 0.80 (theta approx 36.9 deg)."
      },
      "ipoDemo": [
        {
          "stage": "Vectorize",
          "input": "Query & Book Doc",
          "operation": "TF-IDF",
          "output": "Sparse non-negative vectors"
        },
        {
          "stage": "Compute",
          "input": "Vectors A, B",
          "operation": "A·B / (||A|| ||B||)",
          "output": "0.71"
        },
        {
          "stage": "Interpret",
          "input": "0.71",
          "operation": "Threshold check",
          "output": "Strong topical match"
        }
      ],
      "diagram": {
        "title": "Cosine Similarity Calculation",
        "caption": "Comparing direction rather than document length.",
        "type": "flow",
        "nodes": [
          {
            "id": "v",
            "label": "TF-IDF Vectors",
            "sublabel": "Query & Docs"
          },
          {
            "id": "dot",
            "label": "Dot Product",
            "sublabel": "A · B"
          },
          {
            "id": "norm",
            "label": "L2 Normalize",
            "sublabel": "÷ (||A|| ||B||)",
            "highlight": true
          },
          {
            "id": "score",
            "label": "Score [0, 1]",
            "sublabel": "Rank results",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "RAG Search",
        "application": "Retrieving top-k relevant document chunks for LLM answers.",
        "impact": "Grounds responses in verified knowledge."
      },
      {
        "domain": "Plagiarism Detection",
        "application": "Flagging near-identical student essay submissions.",
        "impact": "Protects academic integrity at scale."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-14-cosine-similarity.ipynb",
      "primaryLanguage": "python",
      "overview": "Compute cosine similarity both manually with NumPy and using scikit-learn.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Import Libraries",
          "language": "python",
          "code": "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nprint('Ready!')",
          "explanation": "Import NumPy and scikit-learn similarity utilities.",
          "expectedOutput": "Ready!"
        },
        {
          "cellNumber": 2,
          "title": "Manual Cosine Function",
          "language": "python",
          "code": "def manual_cosine(a, b):\n    denom = np.linalg.norm(a) * np.linalg.norm(b)\n    return float(np.dot(a, b) / denom) if denom else 0.0\nprint('Identical:', manual_cosine([1, 2], [3, 6]))\nprint('Orthogonal:', manual_cosine([1, 0], [0, 1]))",
          "explanation": "Implement cosine similarity directly from its formula.",
          "expectedOutput": "Identical: 1.0, Orthogonal: 0.0"
        },
        {
          "cellNumber": 3,
          "title": "Campus Library Query & Docs",
          "language": "python",
          "code": "query = 'Find me books about AI and NLP, please!'\ndocs = [\n    'Guide to AI and NLP applications with Python books.',\n    'Advanced NLP techniques for text summarization.',\n    'Introduction to Renaissance oil painting and art history.'\n]\nvec = TfidfVectorizer(stop_words='english')\nM = vec.fit_transform([query] + docs)",
          "explanation": "Build a shared TF-IDF space for the query and 3 books.",
          "expectedOutput": "Shared TF-IDF matrix M"
        },
        {
          "cellNumber": 4,
          "title": "Compute Query-Document Scores",
          "language": "python",
          "code": "scores = cosine_similarity(M[0:1], M[1:])[0]\nfor i, s in enumerate(scores, 1):\n    print(f'Doc {i}: {s:.4f} | {docs[i-1]}')",
          "explanation": "Score each candidate book against the student query.",
          "expectedOutput": "Doc 1 highest, Doc 3 = 0.0"
        },
        {
          "cellNumber": 5,
          "title": "Verify Against Manual Formula",
          "language": "python",
          "code": "arr = M.toarray()\nfor i in range(1, 4):\n    m_score = manual_cosine(arr[0], arr[i])\n    print(f'Doc {i} manual={m_score:.4f} | sklearn={scores[i-1]:.4f}')",
          "explanation": "Confirm exact agreement between formula and library.",
          "expectedOutput": "Identical values"
        },
        {
          "cellNumber": 6,
          "title": "Full Pairwise Similarity Matrix",
          "language": "python",
          "code": "print(np.round(cosine_similarity(M), 3))",
          "explanation": "Inspect symmetry and unit diagonal.",
          "expectedOutput": "4×4 symmetric matrix"
        },
        {
          "cellNumber": 7,
          "title": "Length-Invariance Demonstration",
          "language": "python",
          "code": "short_d = 'AI NLP'\nlong_d = ' '.join(['AI NLP'] * 10)\nX_len = TfidfVectorizer().fit_transform([short_d, long_d])\nprint('Short vs 10x repeated doc cosine:', round(cosine_similarity(X_len[0], X_len[1])[0][0], 4))",
          "explanation": "Prove that repeating the same topic preserves cosine similarity = 1.0.",
          "expectedOutput": "1.0"
        },
        {
          "cellNumber": 8,
          "title": "Simple Recommendation Decision",
          "language": "python",
          "code": "best = int(np.argmax(scores))\nprint(f'Recommended Book #{best+1}: {docs[best]} (score={scores[best]:.3f})')",
          "explanation": "Turn the similarity score into an actionable library recommendation.",
          "expectedOutput": "Recommended Book #1"
        }
      ]
    },
    "challenge": {
      "id": "u3-14-ch1",
      "title": "Detect Near-Duplicate Book Descriptions",
      "problem": "Write a loop that prints all pairs (i, j) with i < j whose cosine similarity exceeds 0.40.",
      "input": "The 4×4 similarity matrix cosine_similarity(M).",
      "expectedOutput": "List of matching document index pairs and scores.",
      "constraints": [
        "Avoid printing self-pairs (i == j) or duplicates (j, i)."
      ],
      "hints": [
        "Use nested loops: `for i in range(n): for j in range(i+1, n):`."
      ],
      "evaluationCriteria": [
        "No duplicate or self pairs",
        "Accurate threshold check"
      ],
      "sampleSolution": "S = cosine_similarity(M)\nfor i in range(len(S)):\n    for j in range(i+1, len(S)):\n        if S[i, j] > 0.40:\n            print(f'Pair ({i},{j}): {S[i,j]:.3f}')",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "When can two sentences have cosine similarity = 0.0 yet still mean the exact same thing?",
      "pairGuidance": "Think about synonyms and word-based vectors.",
      "sampleResponses": [
        {
          "persona": "Search Engineer",
          "response": "'Buy a car' and 'Purchase an automobile' share zero words under TF-IDF, so cosine = 0 unless we use LSI or embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Cosine Similarity",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of Cosine Similarity in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from length-normalized angular similarity.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain Cosine Similarity to a first-year student without using jargon.",
        "solution": {
          "summary": "Cosine Similarity transforms raw text signals into structured representations using length-normalized angular similarity.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply length-normalized angular similarity to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "Cosine similarity compares topical direction independent of document length."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: Cosine Similarity",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling length-normalized angular similarity.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running length-normalized angular similarity produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "score = cosine_similarity(M[0:1], M[1:])[0]",
          "language": "python",
          "expectedOutput": "Array of similarity scores in [0, 1]",
          "keyTakeaway": "Cosine similarity compares topical direction independent of document length."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: Cosine Similarity",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of length-normalized angular similarity in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive length-normalized angular similarity is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: Cosine Similarity",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by Cosine Similarity.",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs length-normalized angular similarity with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "Cosine similarity compares topical direction independent of document length."
        }
      }
    ]
  },
  {
    "id": "u3-15",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 15,
    "slug": "document-clustering",
    "title": "Document Clustering",
    "subtitle": "Unsupervised K-means clustering, centroid updates, and cluster evaluation",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain unsupervised K-means clustering on TF-IDF document vectors.",
      "Trace the iterative assignment and centroid-update steps.",
      "Interpret clusters using top centroid terms and evaluate using Inertia and Silhouette Score."
    ],
    "analogy": {
      "title": "Sorting Unlabeled Books onto Table Piles",
      "everydayExample": "You dump 30 unlabeled books on the floor and pick 3 starter books as 'anchors'. Every other book goes to the closest anchor; then you adjust each anchor to the center of its pile and repeat.",
      "nlpMapping": "K-Means initializes K centroids, assigns every document vector to its nearest centroid, recomputes centroids as cluster means, and repeats until convergence.",
      "keyTakeaway": "Clustering discovers natural groups without needing any training labels."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Document Clustering is an unsupervised learning technique that groups similar documents together without predefined labels. K-Means is the most popular flat clustering algorithm: it partitions N documents into K clusters by minimizing within-cluster sum of squared distances (Inertia). Once clusters form, inspecting the highest-weight terms in each cluster centroid reveals what each group is about.",
      "keyPoints": [
        "K-Means alternates between (1) assigning each document to the nearest centroid and (2) updating centroids to the mean of assigned vectors.",
        "Inertia (SSE) always decreases as K increases; the Elbow Method helps pick K.",
        "Silhouette Score ranges from -1 to +1, measuring how well-separated clusters are.",
        "Inspecting cluster_centers_.argsort() reveals the top signature words of each cluster."
      ],
      "terminology": [
        {
          "term": "K-Means Clustering",
          "definition": "Iterative partitioning algorithm minimizing within-cluster variance across K centroids."
        },
        {
          "term": "Inertia",
          "definition": "Sum of squared distances of samples to their closest cluster center."
        },
        {
          "term": "Silhouette Score",
          "definition": "Metric comparing intra-cluster cohesion to nearest-cluster separation."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Organizations rarely have labeled data at the start; clustering organizes raw archives into browsable themes.",
      "realWorldHook": "Helpdesk platforms cluster thousands of unlabeled support tickets to discover emerging outages.",
      "careerRelevance": "Unsupervised clustering is a core workflow in exploratory text analytics."
    },
    "problemStatement": {
      "statement": "Cluster 9 unlabeled documents into K=3 groups using K-Means, inspect top terms per cluster, and compute the Silhouette Score.",
      "inputs": "9 documents spanning 3 themes.",
      "expectedOutput": "Cluster assignments, top 4 terms per cluster, Inertia, and Silhouette Score.",
      "keyChallenges": [
        "Sensitivity to random centroid initialization (mitigated by k-means++)."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-15-rq1",
        "question": "Why can we not use Inertia alone to pick K?",
        "hint": "What is Inertia when K = N (every document is its own cluster)?",
        "explanation": "Inertia drops to 0 when K = N, which is useless; we look for an elbow or peak Silhouette Score.",
        "sampleAnswer": "Inertia monotonically decreases as K grows, hitting 0 when K=N, so we use the Elbow Method or Silhouette Score."
      },
      {
        "id": "u3-15-rq2",
        "question": "How do we name a cluster after K-Means finishes?",
        "hint": "Look at the centroid vector.",
        "explanation": "Sort the centroid's TF-IDF weights descending to read the cluster's top keywords.",
        "sampleAnswer": "By inspecting the vocabulary terms with the highest weights in each cluster centroid."
      }
    ],
    "methodology": {
      "overview": "Vectorize documents with TfidfVectorizer, run KMeans(n_clusters=K, init='k-means++'), inspect centroid top terms, and compute silhouette_score.",
      "algorithmSteps": [
        "Convert documents into L2-normalized TF-IDF vectors.",
        "Initialize K centroids with k-means++.",
        "Repeat assignment & centroid-update until convergence.",
        "Evaluate with silhouette_score(X, labels) and extract top centroid terms."
      ],
      "mathRepresentation": {
        "formula": "\\text{Inertia} = \\sum_{k=1}^{K} \\sum_{x \\in C_k} \\|x - \\mu_k\\|_2^2",
        "explanation": "K-Means objective function minimized across iterations.",
        "variables": [
          {
            "symbol": "C_k",
            "meaning": "Set of documents assigned to cluster k"
          },
          {
            "symbol": "\\mu_k",
            "meaning": "Centroid (mean vector) of cluster k"
          }
        ],
        "illustration": "Document clustering partitions N document vectors into K groups by minimizing within-cluster squared distances (inertia) to each cluster's centroid mu_k.",
        "example": "With 4 1D points {1, 2, 8, 9} and K = 2 clusters C_1={1,2} (mu_1=1.5) and C_2={8,9} (mu_2=8.5): total inertia J = (0.5^2+0.5^2) + (0.5^2+0.5^2) = 1.0."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "9 unlabeled docs",
          "operation": "TF-IDF",
          "output": "9×V matrix"
        },
        {
          "stage": "Process",
          "input": "TF-IDF matrix",
          "operation": "KMeans(K=3)",
          "output": "Labels + centroids"
        },
        {
          "stage": "Output",
          "input": "Centroids",
          "operation": "Top terms + Silhouette",
          "output": "Interpretable clusters"
        }
      ],
      "diagram": {
        "title": "K-Means Document Clustering Loop",
        "caption": "Iterative assignment and centroid update until convergence.",
        "type": "flow",
        "nodes": [
          {
            "id": "init",
            "label": "Init K Centroids",
            "sublabel": "k-means++"
          },
          {
            "id": "assign",
            "label": "Assign Docs",
            "sublabel": "Nearest centroid",
            "highlight": true
          },
          {
            "id": "upd",
            "label": "Update Centroids",
            "sublabel": "Cluster mean"
          },
          {
            "id": "eval",
            "label": "Evaluate & Label",
            "sublabel": "Silhouette + Top terms",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "E-Commerce",
        "application": "Grouping product descriptions into categories automatically.",
        "impact": "Cleans messy catalogs."
      },
      {
        "domain": "Research Discovery",
        "application": "Clustering conference papers into sub-tracks.",
        "impact": "Helps organizers assign reviewers."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-15-document-clustering.ipynb",
      "primaryLanguage": "python",
      "overview": "K-Means document clustering with top centroid terms, Elbow inertia, and Silhouette Score.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Create 9 Unlabeled Documents",
          "language": "python",
          "code": "docs = [\n    'Neural networks and deep learning classify images.',\n    'Gradient descent optimizes machine learning models.',\n    'Support vector machines and decision trees classify text.',\n    'Solar panels and wind turbines generate clean electricity.',\n    'Battery storage stabilizes renewable energy grids.',\n    'Hydroelectric dams produce sustainable power.',\n    'Pasta with tomato sauce and basil is a classic dish.',\n    'Baking sourdough bread requires flour water and yeast.',\n    'Fresh vegetables and olive oil make a healthy salad.'\n]\nprint('Docs:', len(docs))",
          "explanation": "9 documents across AI, Energy, and Food.",
          "expectedOutput": "Docs: 9"
        },
        {
          "cellNumber": 2,
          "title": "TF-IDF Vectorization",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(docs)\nterms = vec.get_feature_names_out()\nprint('Shape:', X.shape)",
          "explanation": "Convert documents to normalized TF-IDF vectors.",
          "expectedOutput": "Shape: (9, V)"
        },
        {
          "cellNumber": 3,
          "title": "Run K-Means (K=3)",
          "language": "python",
          "code": "from sklearn.cluster import KMeans\nkm = KMeans(n_clusters=3, random_state=42, n_init=10)\nlabels = km.fit_predict(X)\nprint('Cluster labels:', labels)",
          "explanation": "Partition documents into 3 clusters.",
          "expectedOutput": "Cluster labels array"
        },
        {
          "cellNumber": 4,
          "title": "Inspect Top Terms per Cluster",
          "language": "python",
          "code": "import numpy as np\nfor c in range(3):\n    top_idx = km.cluster_centers_[c].argsort()[::-1][:4]\n    print(f'Cluster {c}:', [terms[i] for i in top_idx])",
          "explanation": "Print the 4 signature words for each cluster centroid.",
          "expectedOutput": "Top 4 terms for Clusters 0, 1, 2"
        },
        {
          "cellNumber": 5,
          "title": "Evaluate Inertia & Silhouette Score",
          "language": "python",
          "code": "from sklearn.metrics import silhouette_score\nprint('Inertia:', round(km.inertia_, 3))\nprint('Silhouette:', round(silhouette_score(X, labels), 3))",
          "explanation": "Measure cluster tightness and separation.",
          "expectedOutput": "Inertia and positive Silhouette score"
        },
        {
          "cellNumber": 6,
          "title": "Elbow Sweep K=2..5",
          "language": "python",
          "code": "for k in [2, 3, 4, 5]:\n    m = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X)\n    print(f'K={k} Inertia={m.inertia_:.3f} Sil={silhouette_score(X, m.labels_):.3f}')",
          "explanation": "Compare Inertia and Silhouette across K values.",
          "expectedOutput": "Metrics for K=2..5"
        },
        {
          "cellNumber": 7,
          "title": "Predict Cluster for New Document",
          "language": "python",
          "code": "new_doc = ['Wind energy and solar batteries power homes']\nprint('Predicted cluster:', km.predict(vec.transform(new_doc))[0])",
          "explanation": "Assign a new unseen document to the nearest centroid.",
          "expectedOutput": "Energy cluster index"
        },
        {
          "cellNumber": 8,
          "title": "Summary",
          "language": "python",
          "code": "print('Document clustering complete!')",
          "explanation": "Confirmation.",
          "expectedOutput": "Completion message"
        }
      ]
    },
    "challenge": {
      "id": "u3-15-ch1",
      "title": "Agglomerative vs K-Means Comparison",
      "problem": "Run AgglomerativeClustering(n_clusters=3) on X.toarray() and compare its Silhouette Score against K-Means.",
      "input": "9×V TF-IDF matrix.",
      "expectedOutput": "Silhouette comparison.",
      "constraints": [
        "Use sklearn.cluster.AgglomerativeClustering."
      ],
      "hints": [
        "AgglomerativeClustering requires a dense array X.toarray()."
      ],
      "evaluationCriteria": [
        "Both Silhouette scores printed"
      ],
      "sampleSolution": "from sklearn.cluster import AgglomerativeClustering\nag = AgglomerativeClustering(n_clusters=3).fit_predict(X.toarray())\nprint('Agglomerative Sil:', round(silhouette_score(X, ag), 3))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why does K-Means work well on short news articles but sometimes struggle on long multi-topic books?",
      "pairGuidance": "Compare single-centroid assignment vs soft topic mixtures (LDA).",
      "sampleResponses": [
        {
          "persona": "NLP Researcher",
          "response": "Long books mix multiple themes, so soft topic mixtures like LDA fit better than hard single-cluster K-Means."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Document Clustering: K-Means, Hierarchical & Silhouette Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates K-Means vs Agglomerative clustering on text vectors and explains Silhouette Score $s(i) = \\frac{b(i)-a(i)}{\\max(a(i), b(i))}$.",
        "points": [
          "Show K-Means iterative loop: Initialize $K$ centroids -> Assign docs to nearest centroid -> Recompute centroids.",
          "Explain why L2-normalizing vectors turns Euclidean K-Means into Spherical (Cosine) K-Means.",
          "Define Silhouette Score: $a(i)$ = intra-cluster distance, $b(i)$ = nearest-other-cluster distance; range `[-1, +1]`.",
          "Contrast flat K-Means (needs $K$ upfront) with Hierarchical Agglomerative (dendrogram tree)."
        ],
        "communicationPrompt": "Tell your neighbor what `s(i) < 0` means for a document in Silhouette analysis.",
        "solution": {
          "summary": "Spherical K-Means partitions documents fast, Hierarchical builds a sub-topic tree, and Silhouette validates cluster separation.",
          "technicalSteps": [
            "L2-normalize TF-IDF/SVD vectors.",
            "Compute Silhouette `(b - a) / max(a, b)`."
          ],
          "codeOrWorkedExample": "a, b = 0.25, 0.75\nsil = (b - a) / max(a, b)\nprint(f\"a={a}, b={b} -> Silhouette = {sil:.3f}\")",
          "language": "python",
          "expectedOutput": "a=0.25, b=0.75 -> Silhouette = 0.667",
          "keyTakeaway": "Higher Silhouette Score indicates tight intra-cluster cohesion and clear inter-cluster separation."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: 1-Step K-Means Assignment & Centroid Update",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class execute one full K-Means assignment + centroid update step on 4 2D document vectors.",
        "points": [
          "Given docs `D0=[1,0]`, `D1=[0.9,0.1]`, `D2=[0,1]`, `D3=[0.1,0.9]` and initial centroids `C0=[1,0]`, `C1=[0,1]`.",
          "Assign each doc to closest centroid.",
          "Recompute `C0 = mean(D0, D1)` and `C1 = mean(D2, D3)`.",
          "Pairs verify convergence in 1 iteration!"
        ],
        "communicationPrompt": "Explain to your partner why K-Means is sensitive to random centroid initialization (`k-means++` fixes this).",
        "solution": {
          "summary": "Alternating assignment and centroid averaging minimizes within-cluster variance.",
          "technicalSteps": [
            "Compute squared distances to centroids.",
            "Average assigned vectors per cluster."
          ],
          "codeOrWorkedExample": "docs = [[1.0, 0.0], [0.9, 0.1], [0.0, 1.0], [0.1, 0.9]]\nc0 = [(docs[0][0]+docs[1][0])/2, (docs[0][1]+docs[1][1])/2]\nc1 = [(docs[2][0]+docs[3][0])/2, (docs[2][1]+docs[3][1])/2]\nprint(\"Updated C0:\", c0, \"Updated C1:\", c1)",
          "language": "python",
          "expectedOutput": "Updated C0: [0.95, 0.05] Updated C1: [0.05, 0.95]",
          "keyTakeaway": "Use `init='k-means++'` and `n_init=10` to avoid poor local minima."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Automatic Cluster Naming via Top Centroid Terms",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs extract the top-3 highest-weight TF-IDF terms from each cluster centroid to label unlabeled clusters.",
        "points": [
          "Given `vocab = ['goal', 'match', 'model', 'token', 'gpu']` and `centroid_0 = [0.85, 0.78, 0.02, 0.0, 0.01]`.",
          "Sort indices descending and pick top-3 terms.",
          "Propose a human-readable cluster name (`Sports`).",
          "Compare your labeling method with another pair."
        ],
        "communicationPrompt": "Explain to peers why sorting centroid weights reveals what a cluster is about without reading all documents.",
        "solution": {
          "summary": "Top-weighted centroid dimensions act as an automatic keyword summary for each cluster.",
          "technicalSteps": [
            "Zip `centroid` weights with `vocab` and sort descending."
          ],
          "codeOrWorkedExample": "vocab = [\"goal\", \"match\", \"model\", \"token\", \"gpu\"]\ncentroid = [0.85, 0.78, 0.02, 0.0, 0.01]\ntop3 = [w for _, w in sorted(zip(centroid, vocab), reverse=True)[:3]]\nprint(\"Cluster 0 top terms:\", top3)",
          "language": "python",
          "expectedOutput": "Cluster 0 top terms: ['goal', 'match', 'model']",
          "keyTakeaway": "Centroid term inspection makes unsupervised clusters human-interpretable."
        }
      },
      {
        "level": 4,
        "title": "K-Means vs. Hierarchical Selection Brief",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students compare K-Means vs Agglomerative clustering on scalability ($O(n)$ vs $O(n^2)$) and hierarchy needs.",
        "points": [
          "Compare K-Means (`O(n * K * iter)`) vs Agglomerative (`O(n^2 log n)`).",
          "Explain why Agglomerative fails on 500,000 documents while K-Means scales easily.",
          "Explain when Agglomerative wins (small/medium corpora needing a dendrogram).",
          "Share with a classmate."
        ],
        "communicationPrompt": "Write 2 sentences justifying K-Means vs Agglomerative for a 100k-article news archive.",
        "solution": {
          "summary": "K-Means scales linearly with document count; Agglomerative requires an $O(n^2)$ distance matrix.",
          "technicalSteps": [
            "Compare time/memory complexity and output structure."
          ],
          "codeOrWorkedExample": "n = 100_000\nprint(f\"n={n}: K-Means ~ O(n) | Agglomerative distance matrix = {n*n*8/(1024**3):.1f} GB!\")",
          "language": "python",
          "expectedOutput": "n=100000: K-Means ~ O(n) | Agglomerative distance matrix = 74.5 GB!",
          "keyTakeaway": "Use K-Means/MiniBatchKMeans at scale; use Hierarchical for exploratory small/medium trees."
        }
      }
    ]
  },
  {
    "id": "u3-16",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 16,
    "slug": "k-means-clustering",
    "title": "K-Means Clustering",
    "subtitle": "Partitioning unlabeled documents into K coherent clusters by minimizing within-cluster variance",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Trace the K-Means assignment and centroid-update iterations.",
      "Cluster TF-IDF document vectors with scikit-learn KMeans and inspect top terms per cluster.",
      "Evaluate cluster count K using inertia (elbow method) and silhouette score."
    ],
    "analogy": {
      "title": "Sorting Unlabeled Book Crates Into K Tables",
      "everydayExample": "A librarian drops K colored flags on K tables, puts every new book on the table with the closest flag, then moves each flag to the center of the books piled there—repeating until nothing moves.",
      "nlpMapping": "Our campus library assistant automatically groups AI, NLP, Physics, and History books into K themed shelves without manual labels.",
      "keyTakeaway": "K-Means alternates assignment and centroid averaging until cluster inertia stabilizes."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "K-Means is the most widely used partitional clustering algorithm. Given a fixed number of clusters K, it partitions n document vectors into K groups by minimizing the sum of squared distances between each document and its assigned cluster centroid.",
      "keyPoints": [
        "Fast and scalable for large document collections.",
        "Requires choosing K in advance (guided by the elbow method or silhouette score).",
        "Sensitive to initialization—scikit-learn uses `k-means++` by default.",
        "Top centroid weights reveal human-readable cluster labels."
      ],
      "terminology": [
        {
          "term": "Centroid (μ_k)",
          "definition": "Mean vector representing the center of cluster k."
        },
        {
          "term": "Inertia (WCSS)",
          "definition": "Within-cluster sum of squared distances to assigned centroids."
        },
        {
          "term": "Silhouette Score",
          "definition": "Metric in [-1, 1] balancing cohesion inside clusters vs separation between clusters."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "When a collection has no labels yet, K-Means organizes it into browsable topics automatically.",
      "realWorldHook": "Support-ticket triage, customer segmentation, and news grouping use K-Means heavily.",
      "careerRelevance": "Understanding K-Means and its evaluation metrics is core to unsupervised ML interviews and practice."
    },
    "problemStatement": {
      "statement": "Cluster unlabeled campus library book abstracts into K=2 themes using TF-IDF + K-Means and interpret each cluster via its top centroid terms.",
      "inputs": "A list of unlabeled document strings and cluster count K.",
      "expectedOutput": "Cluster assignments, inertia, and top terms per centroid.",
      "keyChallenges": [
        "Choosing K when ground truth labels do not exist.",
        "Handling outliers that skew centroids."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-16-rq1",
        "question": "Why does inertia always decrease as K increases, even up to K = number of documents?",
        "hint": "What is the distance when each document is its own cluster?",
        "explanation": "When K = n, every document sits on its own centroid so inertia hits 0.",
        "sampleAnswer": "Inertia can only go down as you add centroids, so we look for an 'elbow' where extra clusters yield diminishing gains."
      },
      {
        "id": "u3-16-rq2",
        "question": "Why is `k-means++` preferred over purely random centroid initialization?",
        "hint": "Think about starting two centroids right next to each other.",
        "explanation": "k-means++ spreads initial centroids apart probabilistically.",
        "sampleAnswer": "It reduces poor local minima and converges faster to cleaner clusters."
      }
    ],
    "methodology": {
      "overview": "Vectorize documents, initialize K centroids, iterate assign/update steps, and interpret centroids.",
      "algorithmSteps": [
        "Vectorize documents with TfidfVectorizer.",
        "Initialize K centroids using k-means++.",
        "Assign each document to its nearest centroid.",
        "Recompute each centroid as the mean of its assigned documents.",
        "Repeat until assignments stop changing (or max_iter reached).",
        "Inspect top terms per centroid and evaluate with silhouette score."
      ],
      "mathRepresentation": {
        "formula": "J = \\sum_{k=1}^{K} \\sum_{x_i \\in C_k} \\|x_i - \\mu_k\\|_2^2",
        "explanation": "K-Means minimizes total within-cluster sum of squared distances (inertia) J across all K clusters.",
        "variables": [
          {
            "symbol": "K",
            "meaning": "Number of clusters"
          },
          {
            "symbol": "C_k",
            "meaning": "Set of documents assigned to cluster k"
          },
          {
            "symbol": "\\mu_k",
            "meaning": "Centroid (mean vector) of cluster k"
          }
        ],
        "illustration": "K-Means alternates two steps: (1) assign every document x_i to its closest centroid mu_k, and (2) recompute each mu_k as the mean of its assigned documents until centroids stop moving.",
        "example": "If cluster C_1 receives vectors [1, 3] and [3, 5], the updated centroid is mu_1 = [(1+3)/2, (3+5)/2] = [2.0, 4.0]."
      },
      "ipoDemo": [
        {
          "stage": "Vectorize",
          "input": "6 book blurbs",
          "operation": "TF-IDF",
          "output": "6 document vectors"
        },
        {
          "stage": "Cluster",
          "input": "K = 2",
          "operation": "Assign & Update loop",
          "output": "Cluster 0 (AI/NLP), Cluster 1 (Science)"
        },
        {
          "stage": "Label",
          "input": "Centroids μ₀, μ₁",
          "operation": "Argsort weights",
          "output": "Human-readable theme names"
        }
      ],
      "diagram": {
        "title": "K-Means Iterative Loop",
        "caption": "Alternating assignment and centroid update until convergence.",
        "type": "flow",
        "nodes": [
          {
            "id": "init",
            "label": "Init K Centroids",
            "sublabel": "k-means++"
          },
          {
            "id": "assign",
            "label": "Assign Docs",
            "sublabel": "Nearest μ_k",
            "highlight": true
          },
          {
            "id": "update",
            "label": "Update Centroids",
            "sublabel": "Cluster mean",
            "highlight": true
          },
          {
            "id": "done",
            "label": "Converged",
            "sublabel": "Inspect terms"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "E-Commerce",
        "application": "Grouping product catalogs and shopper reviews into themes.",
        "impact": "Cleaner filters and faster discovery."
      },
      {
        "domain": "IT Operations",
        "application": "Clustering thousands of error logs to spot root causes.",
        "impact": "Cuts incident triage time."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-16-k-means-clustering.ipynb",
      "primaryLanguage": "python",
      "overview": "Cluster campus library abstracts with scikit-learn KMeans and interpret top centroid terms.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Import Libraries",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nprint('K-Means toolkit ready!')",
          "explanation": "Load scikit-learn clustering and evaluation utilities.",
          "expectedOutput": "K-Means toolkit ready!"
        },
        {
          "cellNumber": 2,
          "title": "Library Abstracts",
          "language": "python",
          "code": "docs = [\n    'AI neural networks deep learning models',\n    'NLP tokenization text mining language processing',\n    'Transformers chatbots AI language books',\n    'Organic chemistry molecules chemical bonds',\n    'Thermodynamics heat entropy physics laws',\n    'Classical mechanics motion force physics'\n]\nprint('Documents:', len(docs))",
          "explanation": "Create 6 unlabeled documents spanning 2 clear domains.",
          "expectedOutput": "Documents: 6"
        },
        {
          "cellNumber": 3,
          "title": "TF-IDF Vectorization",
          "language": "python",
          "code": "vec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(docs)\nterms = vec.get_feature_names_out()\nprint('Shape:', X.shape)",
          "explanation": "L2-normalized TF-IDF vectors work well with K-Means.",
          "expectedOutput": "Shape: (6, N)"
        },
        {
          "cellNumber": 4,
          "title": "Fit K-Means (K=2)",
          "language": "python",
          "code": "km = KMeans(n_clusters=2, n_init=10, random_state=42)\nlabels = km.fit_predict(X)\nprint('Cluster labels:', labels)\nprint('Inertia:', round(km.inertia_, 3))",
          "explanation": "Run K-Means with 10 initializations for stability.",
          "expectedOutput": "Two clean clusters"
        },
        {
          "cellNumber": 5,
          "title": "Inspect Top Terms per Cluster",
          "language": "python",
          "code": "order = km.cluster_centers_.argsort()[:, ::-1]\nfor c in range(2):\n    print(f'Cluster {c}:', [terms[i] for i in order[c, :5]])",
          "explanation": "Interpret each cluster by its highest-weight centroid terms.",
          "expectedOutput": "AI/NLP terms vs Physics/Chemistry terms"
        },
        {
          "cellNumber": 6,
          "title": "Compute Silhouette Score",
          "language": "python",
          "code": "sil = silhouette_score(X, labels)\nprint('Silhouette score (K=2):', round(sil, 3))",
          "explanation": "Higher silhouette score indicates better cohesion and separation.",
          "expectedOutput": "Positive silhouette score"
        },
        {
          "cellNumber": 7,
          "title": "Predict Cluster for Student Query",
          "language": "python",
          "code": "q = ['Find me books about AI and NLP, please!']\npred = km.predict(vec.transform(q))[0]\nprint('Query assigned to Cluster:', pred)",
          "explanation": "Route the library assistant query directly to its matching shelf.",
          "expectedOutput": "Assigned to AI/NLP cluster"
        },
        {
          "cellNumber": 8,
          "title": "Mini Elbow Check",
          "language": "python",
          "code": "for k in [2, 3, 4]:\n    m = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X)\n    print(f'K={k} -> inertia={m.inertia_:.3f}')",
          "explanation": "Observe how inertia drops as K grows.",
          "expectedOutput": "Monotonically decreasing inertia"
        }
      ]
    },
    "challenge": {
      "id": "u3-16-ch1",
      "title": "Select Best K with Silhouette Score",
      "problem": "Evaluate K=2, 3, and 4 using silhouette_score and print the optimal K.",
      "input": "TF-IDF matrix X.",
      "expectedOutput": "Best K and its silhouette score.",
      "constraints": [
        "Use random_state=42 and n_init=10."
      ],
      "hints": [
        "Store `(score, k)` tuples and call `max()`."
      ],
      "evaluationCriteria": [
        "Accurate silhouette calculation",
        "Correct selection of best K"
      ],
      "sampleSolution": "scores = []\nfor k in [2, 3, 4]:\n    lbl = KMeans(n_clusters=k, n_init=10, random_state=42).fit_predict(X)\n    s = silhouette_score(X, lbl)\n    scores.append((s, k))\n    print(f'K={k}: sil={s:.3f}')\nprint('Best:', max(scores))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do we normalize vectors with TF-IDF before K-Means instead of feeding raw word counts?",
      "pairGuidance": "Think about Euclidean distance on long vs short documents.",
      "sampleResponses": [
        {
          "persona": "ML Engineer",
          "response": "Without L2 normalization, K-Means groups documents by length rather than topic."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: K-Means Clustering",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of K-Means Clustering in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from iterative centroid partitioning.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain K-Means Clustering to a first-year student without using jargon.",
        "solution": {
          "summary": "K-Means Clustering transforms raw text signals into structured representations using iterative centroid partitioning.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply iterative centroid partitioning to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "K-Means minimizes within-cluster variance to discover document themes."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: K-Means Clustering",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling iterative centroid partitioning.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running iterative centroid partitioning produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "km = KMeans(n_clusters=2, n_init=10, random_state=42).fit(X)",
          "language": "python",
          "expectedOutput": "Cluster assignments + centroid terms",
          "keyTakeaway": "K-Means minimizes within-cluster variance to discover document themes."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: K-Means Clustering",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of iterative centroid partitioning in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive iterative centroid partitioning is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: K-Means Clustering",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by K-Means Clustering.",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs iterative centroid partitioning with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "K-Means minimizes within-cluster variance to discover document themes."
        }
      }
    ]
  },
  {
    "id": "u3-17",
    "unitId": "unit-3",
    "moduleTitle": "Module 2: Text Similarity and Clustering",
    "order": 17,
    "slug": "wards-agglomerative-hierarchical-clustering",
    "title": "Ward's Agglomerative Hierarchical Clustering",
    "subtitle": "Bottom-up document hierarchy building balanced clusters and visual dendrograms",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Contrast bottom-up agglomerative clustering with partitional K-Means.",
      "Explain Ward's minimum-variance merge criterion.",
      "Generate and read a dendrogram using SciPy to choose cluster cut height."
    ],
    "analogy": {
      "title": "Building a Library Taxonomy Tree",
      "everydayExample": "First you pair 'NLP Intro' with 'Text Mining', then merge them with 'AI Basics', then later connect 'Science'—building a full branching Dewey-style tree.",
      "nlpMapping": "Our campus library assistant maps every book into a nested hierarchy so librarians can zoom out to 2 broad wings or zoom in to 6 narrow aisles without re-running the algorithm.",
      "keyTakeaway": "Ward's method merges the pair of clusters causing the smallest increase in total within-cluster variance."
    },
    "relatedPracticals": [
      "experiment-07"
    ],
    "background": {
      "summary": "Agglomerative hierarchical clustering starts with each document as its own singleton cluster and repeatedly merges the two closest clusters until one root remains. Ward's linkage criterion specifically selects the pair whose merge causes the minimum increase in total within-cluster variance (ESS), producing compact, balanced dendrograms.",
      "keyPoints": [
        "No need to guess K before running—cut the dendrogram at any height later.",
        "Ward's method minimizes variance increase, similar to K-Means' objective.",
        "Dendrogram vertical height shows how dissimilar two merged clusters were.",
        "Time/memory grows faster than K-Means (O(n²) distances), ideal for small-to-medium corpora."
      ],
      "terminology": [
        {
          "term": "Agglomerative",
          "definition": "Bottom-up clustering starting from individual points and merging upward."
        },
        {
          "term": "Ward's Linkage",
          "definition": "Merge rule minimizing the increase in Error Sum of Squares (variance)."
        },
        {
          "term": "Dendrogram",
          "definition": "Tree diagram displaying the sequence and distance of cluster merges."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Real-world knowledge bases need nested taxonomies (Science → CS → AI → NLP), not just flat buckets.",
      "realWorldHook": "Biomedical literature browsers and library catalog hierarchies visualize document relationships as dendrograms.",
      "careerRelevance": "Understanding hierarchical linkage complements K-Means when exploring unfamiliar datasets."
    },
    "problemStatement": {
      "statement": "Apply Ward's agglomerative clustering to a set of campus library documents, build the linkage matrix, and cut the dendrogram into flat clusters.",
      "inputs": "A TF-IDF document matrix.",
      "expectedOutput": "Linkage matrix, cluster assignments, and visual/text dendrogram interpretation.",
      "keyChallenges": [
        "Computational cost on very large corpora.",
        "Choosing an informative cut threshold."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-17-rq1",
        "question": "Why does Ward's linkage require Euclidean-compatible vectors rather than arbitrary non-metric distances?",
        "hint": "Think about computing a cluster variance/centroid.",
        "explanation": "Variance minimization relies on squared Euclidean geometry.",
        "sampleAnswer": "Ward's formula measures squared deviations from cluster means, which assumes Euclidean space (satisfied by L2-normalized TF-IDF)."
      },
      {
        "id": "u3-17-rq2",
        "question": "How do you visually read the optimal number of clusters on a dendrogram?",
        "hint": "Look for the longest vertical gap.",
        "explanation": "A large vertical jump means two genuinely distinct groups were forced together.",
        "sampleAnswer": "Draw a horizontal cut across the tallest vertical stems without crossing a merge; the number of stems cut equals K."
      }
    ],
    "methodology": {
      "overview": "Compute dense TF-IDF vectors, build Ward's linkage matrix with SciPy, and inspect flat cuts.",
      "algorithmSteps": [
        "Vectorize documents with TfidfVectorizer (L2-normalized).",
        "Initialize each document as its own cluster.",
        "Compute variance increase ΔESS for every candidate cluster pair.",
        "Merge the pair minimizing ΔESS and record merge height.",
        "Repeat until one root cluster holds all documents.",
        "Cut the dendrogram at the desired height or cluster count K."
      ],
      "mathRepresentation": {
        "formula": "\\Delta(A, B) = \\frac{|A| \\cdot |B|}{|A| + |B|} \\|\\mu_A - \\mu_B\\|_2^2",
        "explanation": "Ward's merge cost Δ(A, B) equals the increase in total within-cluster sum of squares when merging clusters A and B.",
        "variables": [
          {
            "symbol": "|A|, |B|",
            "meaning": "Number of documents in clusters A and B"
          },
          {
            "symbol": "\\mu_A, \\mu_B",
            "meaning": "Mean centroid vectors of clusters A and B"
          },
          {
            "symbol": "\\Delta(A, B)",
            "meaning": "Added variance (error sum of squares) after merging"
          }
        ],
        "illustration": "Ward's agglomerative clustering starts with each document in its own singleton cluster and greedily merges the pair (A, B) that produces the smallest increase in total within-cluster variance.",
        "example": "Merging cluster A (|A|=2, mu_A=[1,1]) and cluster B (|B|=2, mu_B=[3,1]) gives merge cost Delta E = (2*2/(2+2)) * ||[1,1]-[3,1]||^2 = 1 * 4 = 4.0."
      },
      "ipoDemo": [
        {
          "stage": "Init",
          "input": "6 documents",
          "operation": "Singleton clusters",
          "output": "{0}, {1}, {2}, {3}, {4}, {5}"
        },
        {
          "stage": "Merge",
          "input": "Closest pair",
          "operation": "Min Δ(A, B)",
          "output": "Linkage matrix Z"
        },
        {
          "stage": "Cut",
          "input": "Dendrogram Z",
          "operation": "fcluster(t=2)",
          "output": "Flat AI/NLP vs Science clusters"
        }
      ],
      "diagram": {
        "title": "Ward's Agglomerative Hierarchy",
        "caption": "Bottom-up merging guided by minimum variance increase.",
        "type": "flow",
        "nodes": [
          {
            "id": "leaf",
            "label": "Single Docs",
            "sublabel": "n clusters"
          },
          {
            "id": "pair",
            "label": "Compute Δ(A,B)",
            "sublabel": "Ward criterion"
          },
          {
            "id": "merge",
            "label": "Merge Closest",
            "sublabel": "Build tree Z",
            "highlight": true
          },
          {
            "id": "cut",
            "label": "Cut Dendrogram",
            "sublabel": "Choose K",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Taxonomy Building",
        "application": "Organizing digital libraries into nested subject trees.",
        "impact": "Supports multi-level browsing."
      },
      {
        "domain": "Bioinformatics",
        "application": "Clustering scientific articles and gene expression profiles.",
        "impact": "Reveals hierarchical families visually."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u3-17-wards-agglomerative-hierarchical-clustering.ipynb",
      "primaryLanguage": "python",
      "overview": "Build a Ward linkage hierarchy with SciPy and render a clean dendrogram in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Import Libraries",
          "language": "python",
          "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.cluster import AgglomerativeClustering\nfrom scipy.cluster.hierarchy import linkage, dendrogram, fcluster\nprint('Ward clustering toolkit ready!')",
          "explanation": "Import scikit-learn and SciPy hierarchy tools.",
          "expectedOutput": "Ward clustering toolkit ready!"
        },
        {
          "cellNumber": 2,
          "title": "Library Titles",
          "language": "python",
          "code": "titles = [\n    'Intro to AI & Neural Nets',\n    'Deep Learning & AI Systems',\n    'NLP & Text Summarization',\n    'Organic Chemistry Basics',\n    'Thermodynamics & Physics'\n]\nprint('Books:', len(titles))",
          "explanation": "Short descriptive titles make dendrogram labels easy to read.",
          "expectedOutput": "Books: 5"
        },
        {
          "cellNumber": 3,
          "title": "TF-IDF Dense Matrix",
          "language": "python",
          "code": "vec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(titles).toarray()\nprint('Dense shape:', X.shape)",
          "explanation": "SciPy's linkage expects a dense array.",
          "expectedOutput": "Dense shape: (5, N)"
        },
        {
          "cellNumber": 4,
          "title": "Compute Ward Linkage Matrix",
          "language": "python",
          "code": "Z = linkage(X, method='ward')\nprint('Linkage matrix (c1, c2, dist, size):')\nprint(np.round(Z, 3))",
          "explanation": "Each row logs a merge between two clusters and the Ward distance.",
          "expectedOutput": "4×4 linkage matrix"
        },
        {
          "cellNumber": 5,
          "title": "Plot Dendrogram",
          "language": "python",
          "code": "plt.figure(figsize=(8, 4))\ndendrogram(Z, labels=titles, orientation='right')\nplt.title(\"Ward's Hierarchical Clustering Dendrogram\")\nplt.xlabel('Ward Distance')\nplt.tight_layout()\nplt.show()",
          "explanation": "Visualize the nested merge tree of library books.",
          "expectedOutput": "Horizontal dendrogram plot"
        },
        {
          "cellNumber": 6,
          "title": "Cut Dendrogram Into 2 Clusters",
          "language": "python",
          "code": "clusters = fcluster(Z, t=2, criterion='maxclust')\nfor t, c in zip(titles, clusters):\n    print(f'Cluster {c}: {t}')",
          "explanation": "Extract flat cluster labels from the hierarchy.",
          "expectedOutput": "AI/NLP books together; Chemistry/Physics together"
        },
        {
          "cellNumber": 7,
          "title": "Compare With scikit-learn",
          "language": "python",
          "code": "agg = AgglomerativeClustering(n_clusters=2, linkage='ward')\nprint('sklearn labels:', agg.fit_predict(X))",
          "explanation": "Confirm scikit-learn produces identical partitions.",
          "expectedOutput": "Matching 2-cluster partition"
        },
        {
          "cellNumber": 8,
          "title": "Check Merge Order",
          "language": "python",
          "code": "print('First merge joined AI pair at distance:', round(Z[0, 2], 3))\nprint('Final merge joined macro domains at distance:', round(Z[-1, 2], 3))",
          "explanation": "Verify that similar books merge low and distinct domains merge high.",
          "expectedOutput": "Final distance > First distance"
        }
      ]
    },
    "challenge": {
      "id": "u3-17-ch1",
      "title": "Compare Linkage Methods",
      "problem": "Run SciPy linkage with method='ward', 'complete', and 'average' on X and print the final merge distance of each.",
      "input": "Dense TF-IDF matrix X.",
      "expectedOutput": "Comparison table of final merge distances.",
      "constraints": [
        "Use the same matrix X across all three methods."
      ],
      "hints": [
        "Loop over `['ward', 'complete', 'average']` and print `Z[-1, 2]`."
      ],
      "evaluationCriteria": [
        "All 3 methods evaluated",
        "Clear observation on Ward compactness"
      ],
      "sampleSolution": "for m in ['ward', 'complete', 'average']:\n    z = linkage(X, method=m)\n    print(f'{m:10s} final dist = {z[-1, 2]:.3f}')",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "When would you choose Ward's Agglomerative Clustering over K-Means on a campus library dataset?",
      "pairGuidance": "Think about corpus size, reproducibility, and exploring multiple granularities.",
      "sampleResponses": [
        {
          "persona": "Data Librarian",
          "response": "For a few hundred or thousand books, Ward's gives a deterministic hierarchy I can cut at any depth without retraining."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Ward's Agglomerative Hierarchical Clustering",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "State the core goal of Ward's Agglomerative Hierarchical Clustering in one clear sentence.",
          "Trace how the campus library query \"Find me books about AI and NLP, please!\" benefits from minimum-variance bottom-up merging.",
          "Name one input and one expected output of this stage."
        ],
        "communicationPrompt": "Explain Ward's Agglomerative Hierarchical Clustering to a first-year student without using jargon.",
        "solution": {
          "summary": "Ward's Agglomerative Hierarchical Clustering transforms raw text signals into structured representations using minimum-variance bottom-up merging.",
          "technicalSteps": [
            "Receive the preprocessed library query or document collection.",
            "Apply minimum-variance bottom-up merging to reveal structure or relevance.",
            "Pass the structured result to the next downstream NLP task."
          ],
          "keyTakeaway": "Ward's method builds balanced document hierarchies without fixing K beforehand."
        }
      },
      {
        "level": 2,
        "title": "Guided Walkthrough: Ward's Agglomerative Hierarchical Clustering",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Walk through the input-process-output pipeline step by step.",
          "Identify the main parameters or equations controlling minimum-variance bottom-up merging.",
          "Run the Python snippet mentally and predict the printed result."
        ],
        "communicationPrompt": "Compare what happens when you slightly modify one input term or parameter.",
        "solution": {
          "summary": "Running minimum-variance bottom-up merging produces deterministic, interpretable scores or groupings.",
          "technicalSteps": [
            "Prepare clean, normalized text inputs.",
            "Execute the transformation or scoring function.",
            "Inspect the output and verify that it matches linguistic intuition."
          ],
          "codeOrWorkedExample": "Z = linkage(X, method='ward')",
          "language": "python",
          "expectedOutput": "Hierarchical linkage matrix and dendrogram",
          "keyTakeaway": "Ward's method builds balanced document hierarchies without fixing K beforehand."
        }
      },
      {
        "level": 3,
        "title": "Diagnostic Analysis: Ward's Agglomerative Hierarchical Clustering",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Test an edge case (very short text, noisy punctuation, or duplicate words).",
          "Diagnose one limitation of minimum-variance bottom-up merging in real campus library catalogs.",
          "Suggest one preprocessing or tuning improvement."
        ],
        "communicationPrompt": "Defend why your chosen improvement reduces errors without hurting recall.",
        "solution": {
          "summary": "Edge cases reveal how sensitive minimum-variance bottom-up merging is to vocabulary sparsity and noise.",
          "technicalSteps": [
            "Measure output stability before and after cleaning.",
            "Identify false positives or weak groupings caused by stopwords or rare terms.",
            "Apply filtering, weighting, or parameter tuning to restore quality."
          ],
          "keyTakeaway": "Garbage in, garbage out: clean features dramatically boost downstream analytics."
        }
      },
      {
        "level": 4,
        "title": "Design Challenge: Ward's Agglomerative Hierarchical Clustering",
        "modeLabel": "Capstone Mini-Task",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a mini library-assistant feature powered by Ward's Agglomerative Hierarchical Clustering.",
          "Specify how you would evaluate its quality quantitatively.",
          "Document one trade-off between accuracy, speed, and interpretability."
        ],
        "communicationPrompt": "Pitch your design in 60 seconds to the university librarian.",
        "solution": {
          "summary": "A production-ready library feature pairs minimum-variance bottom-up merging with clear evaluation metrics and human-readable outputs.",
          "technicalSteps": [
            "Define success metrics (precision, coherence, silhouette score, or user satisfaction).",
            "Benchmark a simple baseline against the tuned pipeline.",
            "Surface explanations alongside results so students trust recommendations."
          ],
          "keyTakeaway": "Ward's method builds balanced document hierarchies without fixing K beforehand."
        }
      }
    ]
  }
];
