import type { PracticalExperiment } from "@/types/nlp";

export const experimentsPart1: PracticalExperiment[] = [
  {
    "id": "experiment-01",
    "number": 1,
    "slug": "experiment-01",
    "title": "Text Preprocessing",
    "shortTitle": "Text Preprocessing",
    "coMapping": [
      "CO1",
      "CO2"
    ],
    "bloomLevel": "Apply",
    "unitRefs": [
      "unit-1"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-1",
        "slug": "normalizing-text",
        "title": "Normalizing Text"
      },
      {
        "unitId": "unit-1",
        "slug": "regular-expressions-for-tokenizing-text",
        "title": "Regular Expressions for Tokenizing Text"
      }
    ],
    "difficulty": "Beginner",
    "estimatedMinutes": 40,
    "tools": [
      "Python",
      "NLTK",
      "spaCy",
      "Regular Expressions"
    ],
    "offlineNote": "Uses self-contained multi-sentence text with abbreviations and punctuation; downloads NLTK punkt/punkt_tab safely with regex fallback.",
    "notebookFilename": "experiment-01.ipynb",
    "aim": "Write a Python program using NLTK to perform essential text preprocessing operations: tokenization, stemming, lemmatization, and pattern detection using regular expressions.",
    "background": "Raw text is a continuous stream of characters. Before any frequency count, POS tagger, or classifier can run, text must be segmented into sentences and split into word tokens while respecting abbreviations like 'Dr.', 'U.S.A.', and decimal numbers like '3.14'.",
    "motivation": "Improper tokenization splits 'don't' or 'Dr. Rao' incorrectly, corrupting every downstream NLP metric.",
    "problemStatement": "Given raw campus library text containing punctuation, mixed casing, emails/course codes, and inflected words, perform tokenization, Porter stemming, WordNet lemmatization, and regex pattern detection.",
    "learningOutcomes": [
      "Perform sentence segmentation using NLTK sent_tokenize.",
      "Perform word tokenization using NLTK word_tokenize and RegexpTokenizer.",
      "Handle missing NLTK corpora gracefully in fresh Google Colab environments.",
      "Interpret differences between whitespace splitting, regex tokenization, and Punkt tokenization."
    ],
    "algorithm": [
      "Import nltk and re; download 'punkt' and 'punkt_tab' if not already cached.",
      "Define a raw multi-sentence input paragraph with abbreviations and punctuation.",
      "Run nltk.sent_tokenize(text) to split into sentences.",
      "Run nltk.word_tokenize(sentence) and RegexpTokenizer(r'\\w+') to compare token outputs.",
      "Optionally demonstrate spaCy tokenization if installed, with a clean try/except fallback."
    ],
    "flowchart": {
      "title": "Experiment 1: Text Preprocessing Flowchart",
      "caption": "From raw character stream to segmented sentences and clean tokens.",
      "type": "flow",
      "nodes": [
        {
          "id": "in",
          "label": "Raw Paragraph",
          "sublabel": "Abbreviations & punctuation"
        },
        {
          "id": "sent",
          "label": "sent_tokenize()",
          "sublabel": "Sentence boundaries",
          "highlight": true
        },
        {
          "id": "word",
          "label": "word_tokenize()",
          "sublabel": "Word & punct tokens",
          "highlight": true
        },
        {
          "id": "cmp",
          "label": "Regex / spaCy Compare",
          "sublabel": "Token interpretation"
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Setup & Resource Downloads",
        "language": "python",
        "code": "import re\nimport nltk\nfor res in ['punkt', 'punkt_tab', 'wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.tokenize import word_tokenize, sent_tokenize\nfrom nltk.stem import PorterStemmer, WordNetLemmatizer\nprint('Preprocessing libraries ready!')",
        "explanation": "Import regex and NLTK tokenizers, stemmer, and lemmatizer safely for Colab.",
        "expectedOutput": "Preprocessing libraries ready!"
      },
      {
        "cellNumber": 2,
        "title": "Sample Input Text",
        "language": "python",
        "code": "text = \"Find me books about AI and NLP, please! Contact library@campus.edu for B24EA0602 manuals. Students are studying tokenized corpora and running models.\"\nprint(text)",
        "explanation": "Define our continuous campus library request with an email, course code, and inflected words.",
        "expectedOutput": "Printed raw text"
      },
      {
        "cellNumber": 3,
        "title": "Sentence & Word Tokenization",
        "language": "python",
        "code": "sents = sent_tokenize(text)\ntokens = word_tokenize(text)\nprint('Sentences:', len(sents))\nprint('First 15 tokens:', tokens[:15])",
        "explanation": "Segment text into sentences and word tokens.",
        "expectedOutput": "3 sentences and token list"
      },
      {
        "cellNumber": 4,
        "title": "Regex Pattern Detection",
        "language": "python",
        "code": "emails = re.findall(r'[\\w.-]+@[\\w.-]+', text)\ncodes = re.findall(r'\\b[A-Z]\\d{2}[A-Z]{2}\\d{4}\\b', text)\nprint('Detected emails:', emails)\nprint('Detected course codes:', codes)",
        "explanation": "Extract structured emails and university course codes using regular expressions.",
        "expectedOutput": "['library@campus.edu'] and ['B24EA0602']"
      },
      {
        "cellNumber": 5,
        "title": "Porter Stemming",
        "language": "python",
        "code": "stemmer = PorterStemmer()\nwords = ['books', 'studying', 'running', 'models', 'tokenized', 'corpora']\nprint('Stems:', [(w, stemmer.stem(w)) for w in words])",
        "explanation": "Apply rule-based suffix stripping via PorterStemmer.",
        "expectedOutput": "Pairs of word -> stem"
      },
      {
        "cellNumber": 6,
        "title": "WordNet Lemmatization",
        "language": "python",
        "code": "lemmatizer = WordNetLemmatizer()\nprint('Noun lemmas:', [(w, lemmatizer.lemmatize(w, pos='n')) for w in words])\nprint('Verb lemmas:', [(w, lemmatizer.lemmatize(w, pos='v')) for w in ['studying', 'running', 'tokenized']])",
        "explanation": "Reduce words to valid dictionary base forms with POS context.",
        "expectedOutput": "Accurate dictionary lemmas"
      },
      {
        "cellNumber": 7,
        "title": "Side-by-Side Comparison",
        "language": "python",
        "code": "print(f'{\"Word\":12s} | {\"Stem\":12s} | {\"Lemma(v/n)\":12s}')\nprint('-' * 42)\nfor w in ['studying', 'running', 'studies', 'books']:\n    p = 'v' if w in {'studying', 'running'} else 'n'\n    print(f'{w:12s} | {stemmer.stem(w):12s} | {lemmatizer.lemmatize(w, pos=p):12s}')",
        "explanation": "Contrast aggressive stemming with linguistically valid lemmatization.",
        "expectedOutput": "Formatted comparison table"
      },
      {
        "cellNumber": 8,
        "title": "Optional spaCy Cross-Check",
        "language": "python",
        "code": "try:\n    import spacy\n    nlp = spacy.blank('en')\n    print('spaCy tokens:', [t.text for t in nlp(sents[0])])\nexcept ImportError:\n    print('Install spaCy with: !pip install -q spacy')",
        "explanation": "Show clean integration with spaCy tokenization while remaining resilient offline.",
        "expectedOutput": "spaCy tokens or install hint"
      }
    ],
    "codeInterpretation": [
      "NLTK's Punkt tokenizer uses unsupervised abbreviation detection so 'Dr.' and 'Jan.' do not falsely end sentences.",
      "word_tokenize separates punctuation and splits contractions ('Isn't' -> 'Is', 'n't'), whereas regex r'\\w+' strips punctuation."
    ],
    "sampleInput": "\"Dr. Ananya Rao visited Bengaluru on Jan. 15, 2026! She spent Rs. 1,250.50 on NLP textbooks.\"",
    "expectedOutput": "3 segmented sentences and 30+ clean tokens with contraction/punctuation separation.",
    "outputInterpretation": "Sentence segmentation correctly preserves 'Dr.' and 'Jan.' inside Sentence 1, and word tokenization isolates currency/numbers cleanly.",
    "realWorldApplication": "Every search indexer, chatbot, and LLM preprocessing pipeline starts with sentence and word tokenization.",
    "vivaQuestions": [
      {
        "question": "Why does string.split('.') fail for sentence segmentation?",
        "answer": "Periods appear inside abbreviations ('Dr.', 'Mr.'), initials, URLs, and decimal numbers ('3.14')."
      },
      {
        "question": "How does NLTK word_tokenize handle contractions like \"don't\"?",
        "answer": "Using Penn Treebank rules, it splits \"don't\" into ['do', \"n't\"]."
      },
      {
        "question": "When would you choose RegexpTokenizer over word_tokenize?",
        "answer": "When you want to discard punctuation or extract only alphanumeric tokens or hashtags."
      },
      {
        "question": "What is the purpose of downloading 'punkt_tab' in newer NLTK versions?",
        "answer": "NLTK 3.9+ moved Punkt tokenizer tables into 'punkt_tab' for security and cleaner packaging."
      }
    ],
    "challenge": {
      "id": "exp-01-ch",
      "title": "Social-Media-Safe Tokenizer",
      "problem": "Write a regex tokenizer that preserves #hashtags, @mentions, and hyphenated words like 'state-of-the-art' as single tokens.",
      "input": "\"Loving #NLP2026 with @reva_univ — truly state-of-the-art!\"",
      "expectedOutput": "['Loving', '#NLP2026', 'with', '@reva_univ', 'truly', 'state-of-the-art']",
      "constraints": [
        "Use RegexpTokenizer or re.findall."
      ],
      "hints": [
        "Use pattern r'[#@]?[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*'."
      ],
      "evaluationCriteria": [
        "Preserves hashtags, mentions, and hyphenated compounds"
      ],
      "sampleSolution": "re.findall(r'[#@]?[A-Za-z0-9_]+(?:-[A-Za-z0-9_]+)*', text)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully implemented end-to-end text preprocessing combining tokenization, regular expression pattern detection, Porter stemming, and WordNet lemmatization.",
    "rubric": [
      {
        "criterion": "Environment & NLTK Setup",
        "excellent": "Downloads punkt/punkt_tab cleanly with error handling",
        "good": "Imports work with minor warnings",
        "needsImprovement": "Fails on missing corpus",
        "marks": 2
      },
      {
        "criterion": "Segmentation & Tokenization",
        "excellent": "Accurately segments sentences and compares NLTK vs Regex",
        "good": "Runs tokenization with minor formatting gaps",
        "needsImprovement": "Uses only naive split()",
        "marks": 4
      },
      {
        "criterion": "Interpretation & Viva",
        "excellent": "Clearly explains abbreviation & contraction handling",
        "good": "Basic explanation",
        "needsImprovement": "No interpretation",
        "marks": 4
      }
    ]
  },
  {
    "id": "experiment-02",
    "number": 2,
    "slug": "experiment-02",
    "title": "Parts-of-Speech Tagging",
    "shortTitle": "POS Tagging",
    "coMapping": [
      "CO3"
    ],
    "bloomLevel": "Apply",
    "unitRefs": [
      "unit-2"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-2",
        "slug": "using-a-tagger",
        "title": "Using a Tagger"
      },
      {
        "unitId": "unit-2",
        "slug": "mapping-words-to-properties-using-python-dictionaries",
        "title": "Mapping Words to Properties Using Python Dictionaries"
      },
      {
        "unitId": "unit-2",
        "slug": "automatic-tagging",
        "title": "Automatic Tagging"
      }
    ],
    "difficulty": "Beginner",
    "estimatedMinutes": 40,
    "tools": [
      "Python",
      "NLTK POS Tagger"
    ],
    "offlineNote": "Auto-downloads averaged_perceptron_tagger_eng and universal_tagset with safe fallback.",
    "notebookFilename": "experiment-02.ipynb",
    "aim": "Develop a Python program to perform Parts-of-Speech (POS) tagging using both NLTK's built-in automatic tagger and a custom dictionary-based lookup tagger.",
    "background": "Parts-of-Speech tagging assigns a grammatical category (Noun, Verb, Adjective, Adverb, etc.) to each token in context. The same word ('book', 'run', 'light') can wear different tags depending on its neighbors.",
    "motivation": "POS tags are essential inputs for lemmatization, chunking, Named Entity Recognition, and syntactic parsing.",
    "problemStatement": "Tag sentences containing ambiguous words using NLTK's pos_tag, map Penn Treebank tags to Universal tags, and count grammatical categories.",
    "learningOutcomes": [
      "Run nltk.pos_tag on tokenized sentences.",
      "Distinguish Penn Treebank tags (NN, VB, JJ, RB) from Universal tags (NOUN, VERB, ADJ, ADV).",
      "Analyze how context resolves POS ambiguity."
    ],
    "algorithm": [
      "Download punkt_tab, averaged_perceptron_tagger_eng, and universal_tagset.",
      "Tokenize input sentences with nltk.word_tokenize.",
      "Apply nltk.pos_tag(tokens) and nltk.pos_tag(tokens, tagset='universal').",
      "Group and count nouns, verbs, adjectives, and adverbs."
    ],
    "flowchart": {
      "title": "Experiment 3: POS Tagging Workflow",
      "caption": "Tokenizing text and assigning context-aware grammatical tags.",
      "type": "flow",
      "nodes": [
        {
          "id": "s",
          "label": "Input Sentence",
          "sublabel": "e.g., 'Book a flight'"
        },
        {
          "id": "t",
          "label": "word_tokenize()",
          "sublabel": "Token sequence"
        },
        {
          "id": "p",
          "label": "nltk.pos_tag()",
          "sublabel": "Penn / Universal tags",
          "highlight": true
        },
        {
          "id": "g",
          "label": "Category Summary",
          "sublabel": "Nouns, Verbs, Adj, Adv"
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Setup & POS Tagger Resources",
        "language": "python",
        "code": "import nltk\nfor res in ['punkt', 'punkt_tab', 'averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng']:\n    try:\n        nltk.data.find(res)\n    except LookupError:\n        nltk.download(res, quiet=True)\nprint('POS tagging toolkit ready!')",
        "explanation": "Ensure NLTK tokenizer and perceptron POS tagger are installed.",
        "expectedOutput": "POS tagging toolkit ready!"
      },
      {
        "cellNumber": 2,
        "title": "Input Campus Library Query",
        "language": "python",
        "code": "sentence = 'Find me books about AI and NLP, please!'\ntokens = nltk.word_tokenize(sentence)\nprint('Tokens:', tokens)",
        "explanation": "Tokenize the student request.",
        "expectedOutput": "List of word and punctuation tokens"
      },
      {
        "cellNumber": 3,
        "title": "Automatic POS Tagging (NLTK Built-In)",
        "language": "python",
        "code": "auto_tags = nltk.pos_tag(tokens)\nprint('Automatic tags:', auto_tags)",
        "explanation": "Apply NLTK's pretrained Averaged Perceptron Tagger.",
        "expectedOutput": "(token, Penn-Treebank tag) pairs"
      },
      {
        "cellNumber": 4,
        "title": "Dictionary-Based Lookup Tagger",
        "language": "python",
        "code": "lexicon = {\n    'find': 'VB', 'me': 'PRP', 'books': 'NNS',\n    'about': 'IN', 'ai': 'NNP', 'and': 'CC', 'nlp': 'NNP', 'please': 'UH'\n}\ndef dict_tagger(toks, mapping, default='NN'):\n    return [(t, mapping.get(t.lower(), default)) for t in toks]\ndict_tags = dict_tagger(tokens, lexicon)\nprint('Dictionary tags:', dict_tags)",
        "explanation": "Tag words deterministically using a Python dictionary with default backoff.",
        "expectedOutput": "Dictionary-assigned POS tags"
      },
      {
        "cellNumber": 5,
        "title": "Compare Automatic vs Dictionary Tags",
        "language": "python",
        "code": "for (w, a), (_, d) in zip(auto_tags, dict_tags):\n    match = 'MATCH' if a == d else 'DIFF'\n    print(f'{w:10s} | Auto={a:5s} | Dict={d:5s} | {match}')",
        "explanation": "Compare coverage and precision of both tagging strategies.",
        "expectedOutput": "Row-by-row comparison"
      },
      {
        "cellNumber": 6,
        "title": "Handle Ambiguous Word ('book')",
        "language": "python",
        "code": "s1 = nltk.word_tokenize('I will read a good book tonight.')\ns2 = nltk.word_tokenize('Please book a study room today.')\nprint('Noun context:', nltk.pos_tag(s1))\nprint('Verb context:', nltk.pos_tag(s2))",
        "explanation": "Show how automatic taggers use context to resolve 'book' (NN vs VB).",
        "expectedOutput": "book tagged NN then VB"
      },
      {
        "cellNumber": 7,
        "title": "Count Tag Distribution",
        "language": "python",
        "code": "from collections import Counter\ntag_counts = Counter(tag for _, tag in auto_tags)\nprint('POS counts:', dict(tag_counts))",
        "explanation": "Summarize grammatical composition of the query.",
        "expectedOutput": "Frequency dict of POS tags"
      },
      {
        "cellNumber": 8,
        "title": "NLTK UnigramTagger Demo",
        "language": "python",
        "code": "model = {'find': 'VB', 'books': 'NNS', 'ai': 'NNP'}\nut = nltk.UnigramTagger(model=model, backoff=nltk.DefaultTagger('NN'))\nprint('UnigramTagger:', ut.tag(tokens))",
        "explanation": "Demonstrate NLTK's native dictionary-backed UnigramTagger with backoff.",
        "expectedOutput": "Tagged tokens using UnigramTagger"
      }
    ],
    "codeInterpretation": [
      "nltk.pos_tag uses an Averaged Perceptron sequence model trained on Penn Treebank news text.",
      "Using tagset='universal' maps 45 fine tags down to 12 intuitive categories."
    ],
    "sampleInput": "\"Please book a flight to Bengaluru.\" vs \"She read an interesting NLP book.\"",
    "expectedOutput": "('book', 'VERB') in sentence 1 and ('book', 'NOUN') in sentence 2.",
    "outputInterpretation": "The tagger resolves lexical ambiguity using preceding words ('Please' vs 'NLP').",
    "realWorldApplication": "Used in grammar checkers, text-to-speech pronunciation ('record' noun vs verb), and syntactic chunking.",
    "vivaQuestions": [
      {
        "question": "Why is POS tagging harder than a simple dictionary lookup?",
        "answer": "Many common words are ambiguous (e.g., 'book', 'run', 'present') and need context."
      },
      {
        "question": "What is the difference between NN, NNS, and NNP?",
        "answer": "NN is singular noun, NNS is plural noun, NNP is proper noun."
      },
      {
        "question": "What algorithm powers NLTK's default pos_tag?",
        "answer": "An Averaged Perceptron sequence tagger."
      },
      {
        "question": "Why use the Universal Tagset?",
        "answer": "It simplifies cross-lingual comparison and reduces 45+ tags to 12 standard classes."
      }
    ],
    "challenge": {
      "id": "exp-03-ch",
      "title": "Adjective-Noun Pair Extractor",
      "problem": "Write a loop over tagged tokens to extract all consecutive (JJ, NN/NNS) Adjective + Noun pairs from a paragraph.",
      "input": "\"The smart student built a fast parser and clean dataset.\"",
      "expectedOutput": "[('smart', 'student'), ('fast', 'parser'), ('clean', 'dataset')]",
      "constraints": [
        "Use nltk.pos_tag."
      ],
      "hints": [
        "Check tagged[i][1].startswith('JJ') and tagged[i+1][1].startswith('NN')."
      ],
      "evaluationCriteria": [
        "Extracts all 3 pairs"
      ],
      "sampleSolution": "pairs = [(t[i][0], t[i+1][0]) for i in range(len(t)-1) if t[i][1].startswith('JJ') and t[i+1][1].startswith('NN')]",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully performed both automatic POS tagging and dictionary-based tagging, comparing accuracy on ambiguous words.",
    "rubric": [
      {
        "criterion": "Tagger Execution",
        "excellent": "Runs both Penn & Universal tagsets cleanly",
        "good": "Runs Penn tagset only",
        "needsImprovement": "Errors on tagging",
        "marks": 4
      },
      {
        "criterion": "Ambiguity Analysis",
        "excellent": "Demonstrates context-dependent tag shifts",
        "good": "Single sentence only",
        "needsImprovement": "No analysis",
        "marks": 3
      },
      {
        "criterion": "Viva & Challenge",
        "excellent": "Answers all viva & solves challenge",
        "good": "Partial answers",
        "needsImprovement": "Incomplete",
        "marks": 3
      }
    ]
  },
  {
    "id": "experiment-03",
    "number": 3,
    "slug": "experiment-03",
    "title": "Word Frequency and Language Models",
    "shortTitle": "Frequency & Language Models",
    "coMapping": [
      "CO1",
      "CO2",
      "CO3"
    ],
    "bloomLevel": "Analyze",
    "unitRefs": [
      "unit-1",
      "unit-2"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-1",
        "slug": "computing-with-language-simple-statistics",
        "title": "Computing with Language: Simple Statistics"
      },
      {
        "unitId": "unit-2",
        "slug": "n-gram-tagging",
        "title": "N-Gram Tagging"
      }
    ],
    "difficulty": "Beginner",
    "estimatedMinutes": 40,
    "tools": [
      "Python",
      "NLTK",
      "WordCloud",
      "Matplotlib"
    ],
    "offlineNote": "Includes an offline corpus of NLP paragraphs and gracefully handles WordCloud installation in Colab.",
    "notebookFilename": "experiment-03.ipynb",
    "aim": "Implement word frequency analysis, WordCloud visualization, unigram and bigram language models, and n-gram probability calculations in Python.",
    "background": "Raw text contains hundreds of function words ('the', 'is', 'and') that dominate raw counts. Filtering stopwords and computing a Frequency Distribution (FreqDist) reveals the core thematic vocabulary of a corpus, which can be visualized intuitively as a Word Cloud.",
    "motivation": "Exploratory text analytics starts by seeing which terms dominate a corpus before building classifiers or topic models.",
    "problemStatement": "Given a multi-paragraph text corpus, clean and filter stopwords, compute the top 15 word frequencies, and render a proportional Word Cloud.",
    "learningOutcomes": [
      "Compute frequency distributions using nltk.FreqDist.",
      "Remove punctuation and stopwords before frequency ranking.",
      "Generate and customize a WordCloud plot with Matplotlib."
    ],
    "algorithm": [
      "Install/import nltk, wordcloud, and matplotlib.",
      "Tokenize corpus and convert tokens to lowercase alphabetic words.",
      "Filter out NLTK English stopwords.",
      "Build FreqDist and print top 15 most common words.",
      "Generate WordCloud from filtered text/frequencies and display via plt.imshow()."
    ],
    "flowchart": {
      "title": "Experiment 2: Frequency & WordCloud Pipeline",
      "caption": "From raw corpus to stopword-filtered FreqDist and WordCloud image.",
      "type": "flow",
      "nodes": [
        {
          "id": "c",
          "label": "Text Corpus",
          "sublabel": "Multi-paragraph text"
        },
        {
          "id": "f",
          "label": "Tokenize & Filter",
          "sublabel": "Lowercase + no stopwords"
        },
        {
          "id": "fd",
          "label": "nltk.FreqDist",
          "sublabel": "Top-15 word counts",
          "highlight": true
        },
        {
          "id": "wc",
          "label": "WordCloud + Plot",
          "sublabel": "Matplotlib visual",
          "highlight": true
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Setup & Imports",
        "language": "python",
        "code": "from collections import Counter\nimport matplotlib.pyplot as plt\nimport nltk\nfor res in ['punkt', 'punkt_tab']:\n    try:\n        nltk.data.find(f'tokenizers/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.util import ngrams\nprint('Frequency & LM toolkit ready!')",
        "explanation": "Load Counter, Matplotlib, and NLTK n-gram utilities.",
        "expectedOutput": "Frequency & LM toolkit ready!"
      },
      {
        "cellNumber": 2,
        "title": "Sample Campus Corpus",
        "language": "python",
        "code": "corpus = \"\"\"\nFind me books about AI and NLP please.\nAI books help students learn machine learning.\nNLP books explain language models and text processing.\nStudents love AI and NLP projects in the library.\n\"\"\"\ntokens = [t.lower() for t in nltk.word_tokenize(corpus) if t.isalpha()]\nprint('Total tokens:', len(tokens), '| Unique types:', len(set(tokens)))",
        "explanation": "Build a reproducible mini corpus anchored to our library assistant.",
        "expectedOutput": "Total tokens and unique word types"
      },
      {
        "cellNumber": 3,
        "title": "Word Frequency Distribution",
        "language": "python",
        "code": "freq = Counter(tokens)\nprint('Top 10 words:', freq.most_common(10))",
        "explanation": "Compute raw unigram frequency counts.",
        "expectedOutput": "Top 10 most frequent words"
      },
      {
        "cellNumber": 4,
        "title": "Generate WordCloud (With Fallback)",
        "language": "python",
        "code": "try:\n    from wordcloud import WordCloud\n    wc = WordCloud(width=600, height=300, background_color='white').generate(' '.join(tokens))\n    plt.figure(figsize=(8, 4))\n    plt.imshow(wc, interpolation='bilinear')\n    plt.axis('off')\n    plt.title('Campus Library Corpus WordCloud')\n    plt.show()\nexcept ImportError:\n    print('Install WordCloud in Colab: !pip install -q wordcloud')",
        "explanation": "Render a WordCloud visualization of the corpus.",
        "expectedOutput": "WordCloud image"
      },
      {
        "cellNumber": 5,
        "title": "Unigram Language Model Probabilities",
        "language": "python",
        "code": "N = len(tokens)\nunigram_probs = {w: c / N for w, c in freq.items()}\nfor w, p in sorted(unigram_probs.items(), key=lambda x: x[1], reverse=True)[:6]:\n    print(f'P({w}) = {p:.4f}')",
        "explanation": "Compute Maximum Likelihood unigram probabilities P(w) = count(w)/N.",
        "expectedOutput": "Top 6 unigram probabilities"
      },
      {
        "cellNumber": 6,
        "title": "Bigram Counts & Probabilities",
        "language": "python",
        "code": "bigrams = list(ngrams(tokens, 2))\nbg_counts = Counter(bigrams)\nprint('Sample bigram probabilities:')\nfor (w1, w2), c in bg_counts.most_common(8):\n    prob = c / freq[w1]\n    print(f'P({w2} | {w1}) = {c}/{freq[w1]} = {prob:.3f}')",
        "explanation": "Compute conditional bigram probabilities P(w2 | w1) = count(w1, w2) / count(w1).",
        "expectedOutput": "Top 8 conditional bigram probabilities"
      },
      {
        "cellNumber": 7,
        "title": "Sentence Probability (With Laplace Smoothing)",
        "language": "python",
        "code": "V = len(freq)\ndef bigram_sent_prob(words):\n    p = 1.0\n    for w1, w2 in zip(words[:-1], words[1:]):\n        p *= (bg_counts[(w1, w2)] + 1) / (freq[w1] + V)\n    return p\nprint('P(ai and nlp) =', f'{bigram_sent_prob([\"ai\",\"and\",\"nlp\"]):.6f}')\nprint('P(nlp and coffee) =', f'{bigram_sent_prob([\"nlp\",\"and\",\"coffee\"]):.6f}')",
        "explanation": "Prevent zero-probability collapse on unseen bigrams using add-one smoothing.",
        "expectedOutput": "Higher probability for seen phrase"
      },
      {
        "cellNumber": 8,
        "title": "Plot Top Word Frequencies",
        "language": "python",
        "code": "top_words, top_vals = zip(*freq.most_common(8))\nplt.figure(figsize=(7, 3.5))\nplt.bar(top_words, top_vals, color='#0f766e')\nplt.title('Top 8 Word Frequencies')\nplt.ylabel('Count')\nplt.tight_layout()\nplt.show()",
        "explanation": "Visualize dominant vocabulary with Matplotlib.",
        "expectedOutput": "Bar chart of top 8 words"
      }
    ],
    "codeInterpretation": [
      "Removing stopwords before FreqDist prevents 'and'/'the' from dominating the WordCloud.",
      "generate_from_frequencies(fdist) gives exact control over which tokens appear in the cloud."
    ],
    "sampleInput": "5-sentence NLP corpus.",
    "expectedOutput": "Top-10 frequency table, bar chart, and WordCloud image.",
    "outputInterpretation": "Domain terms like 'language', 'text', 'processing', and 'word' emerge as the largest words in the cloud.",
    "realWorldApplication": "Used in survey analytics, social media trend dashboards, and literature review screening.",
    "vivaQuestions": [
      {
        "question": "What is a FreqDist in NLTK?",
        "answer": "A dictionary subclass that records how many times each outcome (token) occurs."
      },
      {
        "question": "Why must stopwords be removed before creating a Word Cloud?",
        "answer": "Function words like 'the' and 'is' have the highest counts but carry zero thematic meaning."
      },
      {
        "question": "What are hapax legomena?",
        "answer": "Words that appear only once in a given corpus."
      },
      {
        "question": "What is a limitation of Word Clouds?",
        "answer": "Word Clouds ignore word order, multi-word phrases, and exact numerical differences."
      }
    ],
    "challenge": {
      "id": "exp-02-ch",
      "title": "Bigram Word Cloud",
      "problem": "Compute bigram frequencies with nltk.bigrams(clean_tokens), join them as 'word1_word2', and generate a bigram Word Cloud.",
      "input": "clean_tokens list.",
      "expectedOutput": "WordCloud highlighting phrases like 'language_processing'.",
      "constraints": [
        "Use nltk.bigrams."
      ],
      "hints": [
        "bg = ['_'.join(p) for p in nltk.bigrams(clean_tokens)]."
      ],
      "evaluationCriteria": [
        "Correct bigram FreqDist",
        "Bigram WordCloud generated"
      ],
      "sampleSolution": "bg = ['_'.join(p) for p in nltk.bigrams(clean_tokens)]\nprint(FreqDist(bg).most_common(5))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully computed word frequencies, rendered a WordCloud and bar chart, and calculated unigram and smoothed bigram language model probabilities.",
    "rubric": [
      {
        "criterion": "Preprocessing & Stopwords",
        "excellent": "Clean lowercase alphabetic filtering",
        "good": "Minor punctuation left",
        "needsImprovement": "No stopword removal",
        "marks": 3
      },
      {
        "criterion": "FreqDist & Visualization",
        "excellent": "Accurate FreqDist + Bar Chart + WordCloud",
        "good": "FreqDist + one plot",
        "needsImprovement": "Missing visualization",
        "marks": 4
      },
      {
        "criterion": "Interpretation & Viva",
        "excellent": "Explains hapaxes and WordCloud limits",
        "good": "Basic summary",
        "needsImprovement": "No interpretation",
        "marks": 3
      }
    ]
  },
  {
    "id": "experiment-04",
    "number": 4,
    "slug": "experiment-04",
    "title": "Word Sense Disambiguation",
    "shortTitle": "WSD (Lesk)",
    "coMapping": [
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "unitRefs": [
      "unit-4"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-4",
        "slug": "understanding-synsets",
        "title": "Understanding Synsets"
      },
      {
        "unitId": "unit-4",
        "slug": "word-sense-disambiguation",
        "title": "Word Sense Disambiguation"
      }
    ],
    "difficulty": "Intermediate",
    "estimatedMinutes": 35,
    "tools": [
      "Python",
      "NLTK",
      "Lesk Algorithm"
    ],
    "offlineNote": "Auto-downloads wordnet and punkt_tab; tests bank, bat, crane, and mouse.",
    "notebookFilename": "experiment-04.ipynb",
    "aim": "Implement basic Word Sense Disambiguation (WSD) using NLTK's Lesk algorithm for given sentences.",
    "background": "Words like 'bank', 'bat', 'crane', and 'mouse' have multiple dictionary senses. The Lesk algorithm disambiguates a word by picking the WordNet synset whose definition and examples share the most words with the input sentence.",
    "motivation": "Without WSD, machine translation and search engines confuse 'river bank' with 'commercial bank'.",
    "problemStatement": "Given sentences containing ambiguous words, run nltk.wsd.lesk with and without POS hints, inspect the winning synset definitions, and compare against a custom overlap counter.",
    "learningOutcomes": [
      "Use nltk.wsd.lesk(context, word, pos) on ambiguous sentences.",
      "Compare predictions with and without POS constraints.",
      "Inspect synset glosses to explain why Lesk succeeded or failed."
    ],
    "algorithm": [
      "Download wordnet, punkt, and punkt_tab.",
      "Tokenize each test sentence.",
      "Call lesk(tokens, target_word, pos='n').",
      "Print the predicted synset name and definition.",
      "Compare against a custom stopword-filtered Lesk overlap function."
    ],
    "flowchart": {
      "title": "Experiment 6: Lesk WSD Flowchart",
      "caption": "Comparing sentence context tokens with WordNet synset glosses.",
      "type": "flow",
      "nodes": [
        {
          "id": "in",
          "label": "Sentence + Target",
          "sublabel": "e.g., 'bank'"
        },
        {
          "id": "wn",
          "label": "WordNet Synsets",
          "sublabel": "Candidate glosses"
        },
        {
          "id": "ov",
          "label": "Overlap Counter",
          "sublabel": "|Context ∩ Gloss|",
          "highlight": true
        },
        {
          "id": "out",
          "label": "Predicted Sense",
          "sublabel": "Synset + Definition",
          "highlight": true
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Setup NLTK & WordNet",
        "language": "python",
        "code": "import nltk\nfor res in ['wordnet', 'omw-1.4', 'punkt', 'punkt_tab']:\n    try:\n        nltk.download(res, quiet=True)\n    except Exception:\n        pass\nfrom nltk.wsd import lesk\nfrom nltk.corpus import wordnet as wn\nprint('Lesk & WordNet ready!')",
        "explanation": "Load WordNet and NLTK Lesk.",
        "expectedOutput": "Lesk & WordNet ready!"
      },
      {
        "cellNumber": 2,
        "title": "Test Sentences for Ambiguous Words",
        "language": "python",
        "code": "cases = [\n    ('I went to the bank to deposit cash.', 'bank', 'n'),\n    ('The boat landed on the muddy river bank.', 'bank', 'n'),\n    ('The cricketer hit a six with his wooden bat.', 'bat', 'n'),\n    ('A nocturnal bat flew across the dark cave.', 'bat', 'n'),\n    ('Click the computer mouse to open the file.', 'mouse', 'n'),\n    ('The cat caught a tiny mouse in the barn.', 'mouse', 'n')\n]\nprint('Test cases:', len(cases))",
        "explanation": "Prepare 6 contrasting WSD test cases.",
        "expectedOutput": "Test cases: 6"
      },
      {
        "cellNumber": 3,
        "title": "Run NLTK Lesk Algorithm",
        "language": "python",
        "code": "for sent, target, pos in cases:\n    tokens = nltk.word_tokenize(sent.lower())\n    sense = lesk(tokens, target, pos=pos)\n    print(f'[{target}] {sent}')\n    print(f'  -> {sense.name()}: {sense.definition()}')",
        "explanation": "Disambiguate each sentence using POS-constrained Lesk.",
        "expectedOutput": "Synset predictions and definitions"
      },
      {
        "cellNumber": 4,
        "title": "Effect of Omitting POS Tag",
        "language": "python",
        "code": "s = 'The crane lifted heavy steel beams at the site.'\nprint('With pos=\"n\":', lesk(nltk.word_tokenize(s), 'crane', pos='n'))\nprint('Without pos  :', lesk(nltk.word_tokenize(s), 'crane'))",
        "explanation": "Show how omitting POS can allow verb senses to compete.",
        "expectedOutput": "Comparison with/without POS"
      },
      {
        "cellNumber": 5,
        "title": "Inspect All Candidate Senses of 'bank'",
        "language": "python",
        "code": "for i, syn in enumerate(wn.synsets('bank', pos='n')[:5], 1):\n    print(f'{i}. {syn.name()}: {syn.definition()}')",
        "explanation": "View top 5 WordNet noun senses for 'bank'.",
        "expectedOutput": "5 WordNet definitions"
      },
      {
        "cellNumber": 6,
        "title": "Transparent Overlap Counter",
        "language": "python",
        "code": "def trace_lesk(sentence, word):\n    ctx = set(nltk.word_tokenize(sentence.lower())) - {'the', 'a', 'to', 'in', 'on', 'is', '.'}\n    scored = []\n    for syn in wn.synsets(word, pos='n'):\n        gloss = set(nltk.word_tokenize(syn.definition().lower()))\n        overlap = ctx & gloss\n        scored.append((len(overlap), syn.name(), sorted(overlap)))\n    for cnt, name, ov in sorted(scored, reverse=True)[:3]:\n        print(f'  overlap={cnt} {name} matched={ov}')\nprint('Tracing \"deposit cash at the bank\":')\ntrace_lesk('I went to the bank to deposit cash.', 'bank')",
        "explanation": "Reveal exact overlapping words that drove the decision.",
        "expectedOutput": "Top 3 candidate senses with overlap count"
      },
      {
        "cellNumber": 7,
        "title": "Handle Unknown Word Safely",
        "language": "python",
        "code": "print('Unknown word result:', lesk(['hello', 'world'], 'qwertyxyz'))",
        "explanation": "Verify graceful None return for out-of-WordNet words.",
        "expectedOutput": "None"
      },
      {
        "cellNumber": 8,
        "title": "Summary",
        "language": "python",
        "code": "print('Lesk WSD experiment complete!')",
        "explanation": "Confirmation.",
        "expectedOutput": "Completion message"
      }
    ],
    "codeInterpretation": [
      "NLTK's lesk() returns a WordNet Synset object (or None if the word is not in WordNet).",
      "Removing stopwords in our custom tracer prevents 'the'/'a'/'in' from creating false ties."
    ],
    "sampleInput": "\"Click the computer mouse to open the file.\"",
    "expectedOutput": "mouse.n.04: a hand-operated electronic device that controls the coordinates of a cursor on your computer screen.",
    "outputInterpretation": "The word 'computer' in the sentence overlaps with 'computer' in the device gloss, selecting mouse.n.04 over rodent mouse.n.01.",
    "realWorldApplication": "Used in bilingual dictionary lookup, semantic search, and classical QA pipelines.",
    "vivaQuestions": [
      {
        "question": "What inputs does NLTK's lesk() function take?",
        "answer": "A tokenized context list, the target word string, and an optional POS tag ('n', 'v', 'a', 'r')."
      },
      {
        "question": "What is a major weakness of the original Lesk algorithm?",
        "answer": "WordNet definitions are short, so valid contexts often share zero exact words with the gloss."
      },
      {
        "question": "How does Extended Lesk improve accuracy?",
        "answer": "It expands each gloss with definitions of hypernyms, hyponyms, and example sentences."
      },
      {
        "question": "What does lesk() return if no overlap is found?",
        "answer": "It falls back to the first WordNet synset (or None if the word isn't in WordNet)."
      }
    ],
    "challenge": {
      "id": "exp-06-ch",
      "title": "Multi-Word Sentence Disambiguator",
      "problem": "Write a function that disambiguates EVERY noun in a sentence using pos_tag + lesk(..., pos='n') and prints each noun's WordNet definition.",
      "input": "\"The bat flew near the bank.\"",
      "expectedOutput": "Synset definitions for 'bat' and 'bank'.",
      "constraints": [
        "Use pos_tag + lesk."
      ],
      "hints": [
        "Filter tokens where tag.startswith('NN')."
      ],
      "evaluationCriteria": [
        "Disambiguates all nouns in one pass"
      ],
      "sampleSolution": "for w, t in nltk.pos_tag(toks):\n    if t.startswith('NN'): print(w, '->', lesk(toks, w, 'n'))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "result": "Successfully implemented Word Sense Disambiguation using NLTK's Lesk algorithm.",
    "rubric": [
      {
        "criterion": "Lesk Implementation",
        "excellent": "Tests multiple ambiguous words with POS",
        "good": "Single word only",
        "needsImprovement": "Errors",
        "marks": 4
      },
      {
        "criterion": "Overlap Tracing",
        "excellent": "Explains overlap & limitations clearly",
        "good": "Basic output only",
        "needsImprovement": "No explanation",
        "marks": 3
      },
      {
        "criterion": "Viva & Challenge",
        "excellent": "Complete",
        "good": "Partial",
        "needsImprovement": "Missing",
        "marks": 3
      }
    ]
  },
  {
    "id": "experiment-05",
    "number": 5,
    "slug": "experiment-05",
    "title": "Hidden Markov Model",
    "shortTitle": "HMM POS Tagging",
    "coMapping": [
      "CO3",
      "CO4"
    ],
    "bloomLevel": "Analyze",
    "unitRefs": [
      "unit-2"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-2",
        "slug": "n-gram-tagging",
        "title": "N-Gram Tagging"
      }
    ],
    "difficulty": "Intermediate",
    "estimatedMinutes": 50,
    "tools": [
      "Python",
      "NumPy",
      "NLTK"
    ],
    "offlineNote": "Includes a complete worked numerical Viterbi decoding example from scratch with NumPy.",
    "notebookFilename": "experiment-05.ipynb",
    "aim": "Write a Python program to demonstrate Hidden Markov Model (HMM) basics with a simple POS tagging example and Viterbi decoding.",
    "background": "In POS tagging, words are observed (visible), while POS tags are hidden states. A Hidden Markov Model models two probabilities: Transition P(tag_i | tag_{i-1}) and Emission P(word_i | tag_i). The Viterbi algorithm finds the most probable hidden tag sequence in O(T * S^2) time.",
    "motivation": "HMMs were the foundational sequence models in speech recognition, POS tagging, and bioinformatics before neural sequence models.",
    "problemStatement": "Given a 2-state HMM (NOUN, VERB) with explicit transition and emission matrices, compute the most likely POS tag sequence for 'fish sleep' and 'cats chase fish' using Viterbi.",
    "learningOutcomes": [
      "Distinguish hidden states (POS tags) from observations (words).",
      "Compute transition and emission probabilities from a tiny tagged corpus.",
      "Trace and implement Viterbi dynamic programming in NumPy."
    ],
    "algorithm": [
      "Define hidden states S = ['NOUN', 'VERB'] and start probabilities π.",
      "Define transition matrix A[prev_tag, curr_tag] and emission matrix B[tag, word].",
      "Initialize Viterbi table V[0, s] = π[s] * B[s, w_0].",
      "For each subsequent word t, compute V[t, s] = max_prev(V[t-1, prev] * A[prev, s]) * B[s, w_t] and store backpointers.",
      "Backtrack from argmax(V[T-1]) to recover the optimal tag sequence."
    ],
    "flowchart": {
      "title": "Experiment 7: HMM Viterbi Decoding",
      "caption": "Combining Transition (A) and Emission (B) probabilities to decode hidden POS tags.",
      "type": "flow",
      "nodes": [
        {
          "id": "obs",
          "label": "Observed Words",
          "sublabel": "e.g., 'cats chase fish'"
        },
        {
          "id": "ab",
          "label": "Transition A & Emission B",
          "sublabel": "P(t2|t1), P(w|t)"
        },
        {
          "id": "vit",
          "label": "Viterbi DP Table",
          "sublabel": "Max path + backpointer",
          "highlight": true
        },
        {
          "id": "out",
          "label": "Best Tag Sequence",
          "sublabel": "NOUN VERB NOUN",
          "highlight": true
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Define HMM States, Start, Transition & Emission",
        "language": "python",
        "code": "import numpy as np\n\nstates = ['NOUN', 'VERB']\npi = {'NOUN': 0.8, 'VERB': 0.2}\nA = {\n    'NOUN': {'NOUN': 0.2, 'VERB': 0.8},\n    'VERB': {'NOUN': 0.7, 'VERB': 0.3}\n}\nB = {\n    'NOUN': {'cats': 0.4, 'fish': 0.4, 'sleep': 0.1, 'chase': 0.1},\n    'VERB': {'cats': 0.05, 'fish': 0.15, 'sleep': 0.4, 'chase': 0.4}\n}\nprint('HMM parameters initialized!')",
        "explanation": "Set up an intuitive worked-example HMM for NOUN/VERB.",
        "expectedOutput": "HMM parameters initialized!"
      },
      {
        "cellNumber": 2,
        "title": "Worked Numerical Trace for 'fish sleep'",
        "language": "python",
        "code": "# Step t=0 ('fish'):\nv0_n = pi['NOUN'] * B['NOUN']['fish']   # 0.8 * 0.4 = 0.32\nv0_v = pi['VERB'] * B['VERB']['fish']   # 0.2 * 0.15 = 0.03\n# Step t=1 ('sleep'):\n# To NOUN: max(0.32*0.2, 0.03*0.7) * 0.1 = 0.064 * 0.1 = 0.0064\n# To VERB: max(0.32*0.8, 0.03*0.3) * 0.4 = 0.256 * 0.4 = 0.1024\nprint(f't=0: NOUN={v0_n:.4f}, VERB={v0_v:.4f}')\nprint('t=1: NOUN=0.0064, VERB=0.1024 -> Best: NOUN -> VERB')",
        "explanation": "Hand-checkable numerical calculation showing 'fish sleep' = NOUN VERB.",
        "expectedOutput": "t=0 and t=1 Viterbi scores"
      },
      {
        "cellNumber": 3,
        "title": "Implement General Viterbi Decoder",
        "language": "python",
        "code": "def viterbi(words):\n    V = [{}]\n    path = {}\n    for s in states:\n        V[0][s] = pi[s] * B[s].get(words[0], 1e-4)\n        path[s] = [s]\n    for t in range(1, len(words)):\n        V.append({})\n        new_path = {}\n        for s in states:\n            prob, best_prev = max(\n                (V[t-1][prev] * A[prev][s] * B[s].get(words[t], 1e-4), prev)\n                for prev in states\n            )\n            V[t][s] = prob\n            new_path[s] = path[best_prev] + [s]\n        path = new_path\n    best_last = max(states, key=lambda s: V[-1][s])\n    return path[best_last], V[-1][best_last], V\n\ntags, prob, table = viterbi(['fish', 'sleep'])\nprint('Decoded:', list(zip(['fish', 'sleep'], tags)), 'Prob:', round(prob, 5))",
        "explanation": "Implement the full Viterbi dynamic programming algorithm.",
        "expectedOutput": "[('fish', 'NOUN'), ('sleep', 'VERB')] Prob: 0.1024"
      },
      {
        "cellNumber": 4,
        "title": "Decode 'cats chase fish'",
        "language": "python",
        "code": "sent = ['cats', 'chase', 'fish']\ntags2, prob2, _ = viterbi(sent)\nprint('Decoded:', list(zip(sent, tags2)), 'Prob:', round(prob2, 6))",
        "explanation": "Verify 'fish' at the end is tagged NOUN after VERB 'chase'.",
        "expectedOutput": "[('cats', 'NOUN'), ('chase', 'VERB'), ('fish', 'NOUN')]"
      },
      {
        "cellNumber": 5,
        "title": "Print Full Viterbi Probability Table",
        "language": "python",
        "code": "for t, row in enumerate(table):\n    print(f'Step {t}:', {k: round(v, 5) for k, v in row.items()})",
        "explanation": "Inspect intermediate dynamic programming probabilities.",
        "expectedOutput": "Step 0 and Step 1 probabilities"
      },
      {
        "cellNumber": 6,
        "title": "Estimate A & B from a Mini Tagged Corpus",
        "language": "python",
        "code": "from collections import Counter, defaultdict\ncorpus = [[('cats', 'NOUN'), ('chase', 'VERB'), ('fish', 'NOUN')], [('fish', 'NOUN'), ('sleep', 'VERB')]]\nemis = defaultdict(Counter)\nfor s in corpus:\n    for w, t in s: emis[t][w] += 1\nprint('Emission counts NOUN:', dict(emis['NOUN']))",
        "explanation": "Show how HMM tables are learned by counting a tagged corpus.",
        "expectedOutput": "Emission counts for NOUN"
      },
      {
        "cellNumber": 7,
        "title": "NLTK HiddenMarkovModelTagger Demo",
        "language": "python",
        "code": "from nltk.tag import hmm\ntrainer = hmm.HiddenMarkovModelTrainer()\nhmm_tagger = trainer.train_supervised(corpus)\nprint('NLTK HMM tagger:', hmm_tagger.tag(['cats', 'sleep']))",
        "explanation": "Train NLTK's built-in HMM tagger on the tagged corpus.",
        "expectedOutput": "[('cats', 'NOUN'), ('sleep', 'VERB')]"
      },
      {
        "cellNumber": 8,
        "title": "Summary",
        "language": "python",
        "code": "print('HMM POS tagging & Viterbi decoding complete!')",
        "explanation": "Confirmation.",
        "expectedOutput": "Completion message"
      }
    ],
    "codeInterpretation": [
      "Notice how 'fish' is tagged NOUN in both 'fish sleep' (start of sentence) and 'cats chase fish' (after VERB), driven by π(NOUN)=0.8 and A(VERB->NOUN)=0.7.",
      "Viterbi avoids exponential brute-force O(S^T) by storing only the best path ending at each state at each step."
    ],
    "sampleInput": "['cats', 'chase', 'fish']",
    "expectedOutput": "[('cats', 'NOUN'), ('chase', 'VERB'), ('fish', 'NOUN')]",
    "outputInterpretation": "Transition + emission probabilities resolve 'fish' cleanly without hard-coded grammar rules.",
    "realWorldApplication": "Used in POS tagging, speech recognition, DNA gene-finding, and financial regime detection.",
    "vivaQuestions": [
      {
        "question": "Why are POS tags called 'hidden' states in an HMM?",
        "answer": "We only observe the raw words in text; the underlying grammatical tags are hidden and must be inferred."
      },
      {
        "question": "What is the difference between Transition and Emission probabilities?",
        "answer": "Transition P(t_i | t_{i-1}) models tag-to-tag sequences; Emission P(w_i | t_i) models word likelihood given a tag."
      },
      {
        "question": "Why do we use the Viterbi algorithm instead of brute force?",
        "answer": "Brute force checks S^T paths; Viterbi uses dynamic programming in O(T * S^2) time."
      },
      {
        "question": "What happens if an unseen word has emission probability 0?",
        "answer": "We must apply smoothing (e.g., 1e-4) so the entire path probability does not collapse to zero."
      }
    ],
    "challenge": {
      "id": "exp-07-ch",
      "title": "Log-Space Viterbi",
      "problem": "Modify viterbi() to add math.log(prob) instead of multiplying probabilities so long 100-word sentences never underflow.",
      "input": "['cats', 'chase', 'fish']",
      "expectedOutput": "Identical tag sequence with negative log-probability score.",
      "constraints": [
        "Use math.log."
      ],
      "hints": [
        "Replace * with + on math.log(...) values."
      ],
      "evaluationCriteria": [
        "Uses log addition accurately"
      ],
      "sampleSolution": "V[t][s] = max(V[t-1][prev] + math.log(A[prev][s]) + math.log(B[s].get(w, 1e-4)))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "result": "Successfully demonstrated HMM transition/emission probabilities and Viterbi POS decoding.",
    "rubric": [
      {
        "criterion": "HMM Formulation",
        "excellent": "Clear A, B, π and worked numbers",
        "good": "Missing numerical trace",
        "needsImprovement": "Incorrect matrices",
        "marks": 4
      },
      {
        "criterion": "Viterbi Implementation",
        "excellent": "Working Viterbi + NLTK HMM",
        "good": "Only NLTK HMM",
        "needsImprovement": "Fails to decode",
        "marks": 3
      },
      {
        "criterion": "Viva & Challenge",
        "excellent": "All answered",
        "good": "Partial",
        "needsImprovement": "Missing",
        "marks": 3
      }
    ]
  }
];
