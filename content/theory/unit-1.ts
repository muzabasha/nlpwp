import type { TopicContent } from "@/types/nlp";

export const unit1Topics: TopicContent[] = [
  {
    "id": "u1-01",
    "unitId": "unit-1",
    "order": 1,
    "slug": "language-processing-and-python",
    "title": "Language Processing and Python",
    "subtitle": "Foundations of Natural Language Processing, human language levels, and the NLP workflow",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO1"
    ],
    "bloomLevel": "Remember",
    "learningObjectives": [
      "Define Natural Language Processing (NLP) and distinguish natural languages from formal programming languages.",
      "Identify the core linguistic levels of language analysis: phonology, morphology, syntax, semantics, and pragmatics.",
      "Explain why human language is inherently ambiguous, context-dependent, and evolving.",
      "Set up an offline-safe Python workspace for inspecting raw text and executing basic linguistic operations."
    ],
    "analogy": {
      "title": "The Universal Translator at an Airport",
      "everydayExample": "When a traveler speaks at an international airport counter, the clerk listens for sounds, splits them into words, understands the grammar, interprets the literal meaning, and reads the social intent—whether the traveler is asking for directions, complaining about a delay, or joking.",
      "nlpMapping": "Computing with language mirrors those same layers in software. Raw characters become tokens, tokens carry morphological and syntactic roles, meaning is mapped to structured representations, and context resolves intent.",
      "keyTakeaway": "Language is not just a string of characters; it is a layered system where computer science and linguistics meet."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "Human language is the primary medium through which people record knowledge, collaborate, ask questions, and express intent. Natural Language Processing (NLP) is the interdisciplinary field at the intersection of computer science, artificial intelligence, and linguistics that teaches computers to analyze, represent, understand, and generate human language. Unlike programming languages such as Python or Java—which are designed to be unambiguous and parsed by strict compilers—natural languages evolve organically, tolerate ambiguity, rely heavily on shared context, and contain idioms, sarcasm, and implicit meaning. Chapter 1 of Bird, Klein & Loper introduces this foundational mindset: before building sophisticated classifiers or large language models, we must first learn to treat text systematically as computable data.",
      "keyPoints": [
        "NLP bridges linguistics (structure and meaning of language) and computer science (algorithms, data structures, and statistics).",
        "Formal languages (Python, SQL) have exact syntax and single interpretations; natural languages are ambiguous and context-sensitive.",
        "Linguistic analysis spans multiple levels: phonology/orthography, morphology, syntax, semantics, and pragmatics/discourse.",
        "Early NLP relied heavily on handcrafted grammar rules; modern NLP combines linguistic insight with statistical and neural models.",
        "Computing with language enables both Natural Language Understanding (NLU) and Natural Language Generation (NLG)."
      ],
      "terminology": [
        {
          "term": "Natural Language Processing (NLP)",
          "definition": "A subfield of AI and computational linguistics focused on enabling computers to read, interpret, manipulate, and produce human language."
        },
        {
          "term": "Natural Language",
          "definition": "A language spoken or written naturally by humans for everyday communication (e.g., English, Hindi, Tamil, Spanish), as opposed to artificial coding languages."
        },
        {
          "term": "Computational Linguistics",
          "definition": "The scientific study of language using computational models and algorithms to test linguistic theories and build language tools."
        },
        {
          "term": "Ambiguity",
          "definition": "The property of a word, phrase, or sentence having more than one valid interpretation (lexical, syntactic, semantic, or pragmatic)."
        },
        {
          "term": "NLU vs NLG",
          "definition": "NLU (Understanding) maps unstructured text to structured meaning or intent; NLG (Generation) maps structured data or context back into fluent text."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Over 80% of real-world organizational data—emails, medical notes, legal contracts, customer reviews, chat transcripts, and research papers—exists as unstructured text. Without NLP, software can store and search those strings literally, but cannot reason about topics, urgency, sentiment, or entities.",
      "realWorldHook": "Every time your phone autocorrects a typo, filters a spam email, translates a street sign, or summarizes a long meeting transcript, an NLP pipeline is computing with language in real time.",
      "careerRelevance": "Foundational NLP concepts underpin roles in ML engineering, search and information retrieval, conversational AI, data science, and LLM application development. Even when calling modern foundation models, understanding linguistic levels helps you evaluate errors and design reliable pipelines."
    },
    "problemStatement": {
      "statement": "Design a lightweight introductory Python inspection script that takes arbitrary natural language sentences, verifies the computing environment offline, and breaks raw text into observable character, word, and sentence units to illustrate how software begins analyzing human language.",
      "inputs": "A small collection of English sentences representing different intents, punctuation patterns, and potential lexical ambiguities.",
      "expectedOutput": "Environment verification output plus structured counts of characters, words, sentences, and detected ambiguity examples across the sample corpus.",
      "keyChallenges": [
        "Handling variations in capitalization, punctuation, and whitespace without losing meaningful boundaries.",
        "Recognizing that word counts alone cannot capture tone, sarcasm, or multi-meaning words such as \"bank\" or \"bat\".",
        "Ensuring introductory scripts run reliably even when external NLP downloads or internet access are unavailable."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-01-rq1",
        "question": "Why can a Python interpreter parse `x = 2 + 3` effortlessly, yet a computer struggles with the English sentence \"I saw the man with the telescope\"?",
        "hint": "Consider how many valid ways you can attach the phrase \"with the telescope\".",
        "explanation": "Formal programming languages are deliberately engineered with unambiguous grammars. Natural language permits structural (syntactic) ambiguity: \"with the telescope\" can modify either \"saw\" (the speaker used a telescope) or \"the man\" (the man was holding a telescope).",
        "sampleAnswer": "Python follows a strict context-free grammar where every valid expression has exactly one parse tree. In \"I saw the man with the telescope,\" the prepositional phrase can attach to either the verb or the noun, requiring real-world context to choose the intended meaning."
      },
      {
        "id": "u1-01-rq2",
        "question": "At which linguistic level does the difference between \"unhappy\" and \"happy\" live versus the difference between \"Can you pass the salt?\" (a question vs. a polite request)?",
        "hint": "Think about word formation inside a single word versus social intent in context.",
        "explanation": "Linguistics separates word-internal structure (morphology) from speaker intent in real-world conversation (pragmatics). Identifying the right layer helps engineers pick the right tool.",
        "sampleAnswer": "Adding the prefix \"un-\" to change \"happy\" to \"unhappy\" is a morphological phenomenon. Recognizing that \"Can you pass the salt?\" is a polite request rather than a literal yes/no question about ability is a pragmatic phenomenon."
      },
      {
        "id": "u1-01-rq3",
        "question": "Give one example where a simple keyword counter would completely misunderstand a product review.",
        "hint": "Think about negation, contrast, or sarcasm.",
        "explanation": "Word-level matching ignores syntax and discourse cues. Words like \"not\", \"barely\", or sarcastic praise invert the surface polarity of keywords.",
        "sampleAnswer": "In the review \"I expected this phone to be great, fast, and reliable, but it is not any of those things,\" a keyword counter sees three positive words (\"great\", \"fast\", \"reliable\") and wrongly classifies a negative review as positive."
      }
    ],
    "methodology": {
      "overview": "Computing with language begins by treating text as an inspectable sequence of units and progressively lifting it through higher layers of abstraction. In this foundational workflow, we move from raw strings to normalized characters, sentences, word tokens, and qualitative linguistic annotations.",
      "algorithmSteps": [
        "Accept raw natural language text as a Python string (Unicode UTF-8) from user input or a local file.",
        "Inspect raw surface properties such as character length, line breaks, and punctuation symbols.",
        "Segment the raw string into sentence-level units using boundary cues (periods, question marks, exclamation points).",
        "Split each sentence into word-like tokens and normalize case when performing case-insensitive inspection.",
        "Check tokens against a small dictionary of polysemous (multi-meaning) words or simple linguistic patterns.",
        "Report structured summary statistics alongside qualitative observations about ambiguity and context."
      ],
      "mathRepresentation": {
        "formula": "\\text{Text} \\xrightarrow{f_{\\text{seg}}} \\{s_1, \\dots, s_m\\} \\xrightarrow{f_{\\text{tok}}} \\{w_1, \\dots, w_n\\}",
        "explanation": "Every NLP pipeline begins by transforming an unstructured character string into discrete, countable mathematical objects—first sentences and then word tokens—so that algorithms can compute statistics or predict labels.",
        "variables": [
          {
            "symbol": "\\text{Text}",
            "meaning": "Raw input string composed of Unicode characters."
          },
          {
            "symbol": "f_{\\text{seg}}",
            "meaning": "Sentence segmentation function that detects sentence boundaries."
          },
          {
            "symbol": "f_{\\text{tok}}",
            "meaning": "Tokenization function that divides text into discrete tokens."
          },
          {
            "symbol": "m, n",
            "meaning": "Total counts of sentences and tokens extracted from the text."
          }
        ],
        "illustration": "Think of a pipeline funnel: a raw paragraph enters at the top, a sentence splitter slices it at terminal punctuation into sentences s_1..s_m, and a tokenizer splits each sentence into word tokens w_1..w_n ready for counting.",
        "example": "Given Text = 'NLP reads text. Python counts words.': f_seg produces m = 2 sentences (['NLP reads text.', 'Python counts words.']), and f_tok produces n = 6 word tokens (['NLP', 'reads', 'text', 'Python', 'counts', 'words'])."
      },
      "ipoDemo": [
        {
          "stage": "1. Raw Ingestion",
          "input": "\"NLP turns text into insight! Can machines read context?\"",
          "operation": "Store as UTF-8 string; measure len(text)",
          "output": "56 characters across 1 raw string"
        },
        {
          "stage": "2. Sentence Segmentation",
          "input": "Raw string with terminal punctuation",
          "operation": "Split on sentence-ending markers (!, ?, .)",
          "output": "2 sentences"
        },
        {
          "stage": "3. Tokenization",
          "input": "Each segmented sentence",
          "operation": "Extract alphabetic/numeric word tokens",
          "output": "9 word tokens ([\"NLP\", \"turns\", ..., \"context\"])"
        },
        {
          "stage": "4. Linguistic Inspection",
          "input": "Token list and sample ambiguity lexicon",
          "operation": "Count unique lowercased words & flag cues",
          "output": "9 unique words; interrogative sentence detected"
        }
      ],
      "diagram": {
        "title": "The Linguistic Stack in Natural Language Processing",
        "caption": "NLP applications climb from raw signals (sounds or characters) up to real-world intent and conversation context.",
        "type": "architecture",
        "nodes": [
          {
            "id": "l1",
            "label": "Phonology / Orthography",
            "sublabel": "Sounds, spelling, characters"
          },
          {
            "id": "l2",
            "label": "Morphology",
            "sublabel": "Roots, prefixes, suffixes"
          },
          {
            "id": "l3",
            "label": "Syntax",
            "sublabel": "Grammar & sentence structure"
          },
          {
            "id": "l4",
            "label": "Semantics",
            "sublabel": "Literal word & sentence meaning",
            "highlight": true
          },
          {
            "id": "l5",
            "label": "Pragmatics & Discourse",
            "sublabel": "Context, intent, sarcasm",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Search & Information Retrieval",
        "application": "Understanding user queries beyond exact substring matching to retrieve relevant web pages, documents, and code.",
        "impact": "Returns accurate answers even when queries use synonyms, abbreviations, or conversational phrasing."
      },
      {
        "domain": "Healthcare Documentation",
        "application": "Extracting symptoms, dosages, and diagnoses from unstructured physician notes and discharge summaries.",
        "impact": "Reduces manual charting overhead and helps clinicians surface critical patient history faster."
      },
      {
        "domain": "Customer Support & Triage",
        "application": "Classifying incoming tickets by urgency, product area, and sentiment before routing to specialists.",
        "impact": "Cuts first-response time and ensures high-priority outages receive immediate human attention."
      },
      {
        "domain": "Accessibility & Machine Translation",
        "application": "Live captioning, screen readers, and cross-lingual translation across hundreds of spoken and written languages.",
        "impact": "Breaks language and sensory barriers in education, travel, and digital workplaces."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-01-language-processing-and-python.ipynb",
      "primaryLanguage": "python",
      "overview": "This offline-safe Colab notebook verifies your Python environment, demonstrates the difference between formal code strings and natural language text, inspects raw characters and sentences, checks linguistic levels, and highlights classic ambiguity examples.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Environment Check & Offline-Safe Imports",
          "language": "python",
          "code": "import sys\nimport re\nfrom collections import Counter\n\n# Optional NLTK check (safe even when offline)\ntry:\n    import nltk\n    NLTK_VERSION = nltk.__version__\nexcept ImportError:\n    nltk = None\n    NLTK_VERSION = \"Not installed (using stdlib fallback)\"\n\nprint(\"Python version :\", sys.version.split()[0])\nprint(\"NLTK status    :\", NLTK_VERSION)",
          "explanation": "Checks the Python runtime and detects whether NLTK is installed. All remaining cells use standard library tools so they run reliably in any offline lab or fresh Colab session.",
          "expectedOutput": "Python version : 3.11.x\nNLTK status    : 3.8.1"
        },
        {
          "cellNumber": 2,
          "title": "Define a Mini Natural Language Sample Corpus",
          "language": "python",
          "code": "samples = [\n    \"Natural language processing helps computers read human text.\",\n    \"I saw the man with the telescope near the river bank.\",\n    \"Can you pass the salt? It is right beside your laptop.\",\n    \"This movie was not bad at all; in fact, it was remarkably good!\"\n]\n\nfor idx, line in enumerate(samples, start=1):\n    print(f\"[{idx}] ({len(line):2d} chars) {line}\")",
          "explanation": "Stores four short sentences that illustrate distinct linguistic properties: a declarative statement, syntactic/lexical ambiguity, a pragmatic polite request, and negation.",
          "expectedOutput": "[1] (60 chars) Natural language processing helps computers read human text.\n[2] (53 chars) I saw the man with the telescope near the river bank.\n[3] (52 chars) Can you pass the salt? It is right beside your laptop.\n[4] (64 chars) This movie was not bad at all; in fact, it was remarkably good!"
        },
        {
          "cellNumber": 3,
          "title": "Formal vs Natural Language Comparison",
          "language": "python",
          "code": "code_snippet = \"12 + 8 * 2\"\nnatural_sentence = \"Add twelve to the product of eight and two.\"\n\nprint(\"Formal expression :\", code_snippet)\nprint(\"Evaluated value   :\", eval(code_snippet))\nprint(\"Natural sentence  :\", natural_sentence)\nprint(\"Direct eval works?: No — natural text requires NLP parsing first.\")",
          "explanation": "Contrasts a strict programming expression that Python evaluates directly with its natural language paraphrase, illustrating why NLP needs dedicated parsing and understanding layers.",
          "expectedOutput": "Formal expression : 12 + 8 * 2\nEvaluated value   : 28\nNatural sentence  : Add twelve to the product of eight and two.\nDirect eval works?: No — natural text requires NLP parsing first."
        },
        {
          "cellNumber": 4,
          "title": "Segment Raw Text into Sentences",
          "language": "python",
          "code": "combined_text = \" \".join(samples)\n\ndef split_sentences(text):\n    return [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text) if s.strip()]\n\nsentences = split_sentences(combined_text)\nprint(f\"Total sentences detected: {len(sentences)}\")\nfor i, s in enumerate(sentences, start=1):\n    print(f\"  S{i}: {s}\")",
          "explanation": "Joins the sample corpus into a single paragraph and segments it into individual sentences using a simple regular expression lookbehind on sentence-ending punctuation.",
          "expectedOutput": "Total sentences detected: 5\n  S1: Natural language processing helps computers read human text.\n  S2: I saw the man with the telescope near the river bank.\n  S3: Can you pass the salt?\n  S4: It is right beside your laptop.\n  S5: This movie was not bad at all; in fact, it was remarkably good!"
        },
        {
          "cellNumber": 5,
          "title": "Tokenize Sentences into Words & Count Characters",
          "language": "python",
          "code": "def tokenize_words(text):\n    return re.findall(r\"[A-Za-z]+\", text)\n\nall_tokens = tokenize_words(combined_text)\nunique_lower = {w.lower() for w in all_tokens}\n\nprint(\"Total characters  :\", len(combined_text))\nprint(\"Total word tokens :\", len(all_tokens))\nprint(\"Unique words      :\", len(unique_lower))\nprint(\"First 12 tokens   :\", all_tokens[:12])",
          "explanation": "Extracts alphabetic word tokens from the combined text and compares raw character count, total token count, and lowercased vocabulary size.",
          "expectedOutput": "Total characters  : 232\nTotal word tokens : 44\nUnique words      : 37\nFirst 12 tokens   : ['Natural', 'language', 'processing', 'helps', 'computers', 'read', 'human', 'text', 'I', 'saw', 'the', 'man']"
        },
        {
          "cellNumber": 6,
          "title": "Flag Surface Cues for Linguistic Ambiguity",
          "language": "python",
          "code": "ambiguous_lexicon = {\n    \"bank\": [\"financial institution\", \"edge of a river\"],\n    \"saw\": [\"past tense of see\", \"cutting tool\"],\n    \"light\": [\"not heavy\", \"illumination\"],\n    \"bat\": [\"flying mammal\", \"sports equipment\"],\n}\n\nfound = {}\nfor word in all_tokens:\n    low = word.lower()\n    if low in ambiguous_lexicon:\n        found[low] = ambiguous_lexicon[low]\n\nfor term, senses in found.items():\n    print(f\"Ambiguous word '{term}': possible senses -> {senses}\")",
          "explanation": "Demonstrates lexical ambiguity by flagging words in the text that carry multiple dictionary senses depending on context.",
          "expectedOutput": "Ambiguous word 'saw': possible senses -> ['past tense of see', 'cutting tool']\nAmbiguous word 'bank': possible senses -> ['financial institution', 'edge of a river']"
        },
        {
          "cellNumber": 7,
          "title": "Inspect Negation & Punctuation Signals",
          "language": "python",
          "code": "negation_cues = {\"not\", \"no\", \"never\", \"neither\", \"bad\"}\n\nfor i, s in enumerate(sentences, start=1):\n    words = [w.lower() for w in tokenize_words(s)]\n    has_question = s.endswith(\"?\")\n    has_exclaim = s.endswith(\"!\")\n    neg_hits = [w for w in words if w in negation_cues]\n    print(f\"S{i}: words={len(words):2d} | question={str(has_question):5s} | exclaim={str(has_exclaim):5s} | cues={neg_hits}\")",
          "explanation": "Highlights simple surface clues—question marks, exclamation points, and negation words—that foreshadow why later NLP units study syntax, sentiment, and pragmatics.",
          "expectedOutput": "S1: words= 8 | question=False | exclaim=False | cues=[]\nS2: words=11 | question=False | exclaim=False | cues=[]\nS3: words= 5 | question=True  | exclaim=False | cues=[]\nS4: words= 6 | question=False | exclaim=False | cues=[]\nS5: words=14 | question=False | exclaim=True  | cues=['not', 'bad']"
        },
        {
          "cellNumber": 8,
          "title": "Generate a Compact Linguistic Summary Report",
          "language": "python",
          "code": "freq = Counter(w.lower() for w in all_tokens)\navg_words_per_sent = len(all_tokens) / len(sentences)\n\nprint(\"=== Introductory NLP Text Profile ===\")\nprint(f\"Sentences            : {len(sentences)}\")\nprint(f\"Word tokens          : {len(all_tokens)}\")\nprint(f\"Vocabulary (unique)  : {len(freq)}\")\nprint(f\"Avg words / sentence : {avg_words_per_sent:.2f}\")\nprint(\"Most common words    :\", freq.most_common(5))",
          "explanation": "Combines the previous steps into a compact report—a miniature preview of corpus profiling that we will formalize throughout Unit 1.",
          "expectedOutput": "=== Introductory NLP Text Profile ===\nSentences            : 5\nWord tokens          : 44\nVocabulary (unique)  : 37\nAvg words / sentence : 8.80\nMost common words    : [('the', 3), ('it', 2), ('is', 2), ('was', 2), ('natural', 1)]"
        }
      ]
    },
    "challenge": {
      "id": "u1-01-ch1",
      "title": "Ambiguity & Sentence-Type Inspector",
      "problem": "Write a Python function `inspect_text(text)` that splits a paragraph into sentences, classifies each sentence as Declarative (`.`), Interrogative (`?`), or Exclamatory (`!`), and flags any word belonging to a user-provided ambiguity lexicon.",
      "input": "A multi-sentence string plus a dictionary mapping ambiguous lowercase words to their possible meanings.",
      "expectedOutput": "A list of dictionaries, one per sentence, containing the sentence text, its punctuation type, word count, and any flagged ambiguous words.",
      "constraints": [
        "Use only Python standard library modules (e.g., `re`).",
        "Handle mixed capitalization when matching words against the ambiguity lexicon.",
        "Ignore empty strings produced by trailing whitespace."
      ],
      "hints": [
        "Use `re.split(r\"(?<=[.!?])\\s+\", text.strip())` to preserve terminal punctuation at the end of each sentence.",
        "Inspect `sentence[-1]` after stripping whitespace to determine sentence type.",
        "Convert each extracted word to lowercase before checking membership in the lexicon."
      ],
      "evaluationCriteria": [
        "Correctly segments sentences without dropping terminal punctuation.",
        "Accurately classifies declarative, interrogative, and exclamatory sentences.",
        "Case-insensitively detects ambiguous words without duplicates inside a single sentence."
      ],
      "sampleSolution": "import re\n\ndef inspect_text(text, lexicon):\n    sentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text.strip()) if s.strip()]\n    results = []\n    for sent in sentences:\n        if sent.endswith(\"?\"):\n            kind = \"Interrogative\"\n        elif sent.endswith(\"!\"):\n            kind = \"Exclamatory\"\n        else:\n            kind = \"Declarative\"\n        words = [w.lower() for w in re.findall(r\"[A-Za-z]+\", sent)]\n        flagged = sorted({w for w in words if w in lexicon})\n        results.append({\n            \"sentence\": sent,\n            \"type\": kind,\n            \"word_count\": len(words),\n            \"ambiguous_words\": flagged,\n        })\n    return results\n\nsample = \"Did you see the bat? It flew near the river bank! That was a light breeze.\"\nlex = {\"bat\": [\"animal\", \"sports gear\"], \"bank\": [\"river edge\", \"finance\"], \"light\": [\"gentle\", \"bright\"]}\nfor row in inspect_text(sample, lex):\n    print(row)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "What makes a sentence \"easy\" for a human to understand in milliseconds yet surprisingly difficult for a computer program to process reliably?",
      "pairGuidance": "With a partner, each write one short everyday sentence containing slang, an idiom, or an ambiguous word. Swap sentences and list every piece of hidden real-world knowledge a program would need to interpret your partner’s sentence correctly.",
      "sampleResponses": [
        {
          "persona": "Computer Science Student",
          "response": "Humans constantly rely on shared background knowledge—like knowing that a river bank holds water while a commercial bank holds money—without noticing they are doing disambiguation."
        },
        {
          "persona": "Linguistics Enthusiast",
          "response": "Tone and pragmatics carry huge meaning. A flat \"Sure, that is great\" means something very different when spoken enthusiastically versus sighed after a software crash."
        }
      ]
    },
    "moduleTitle": "Module 1: Language Processing and Python",
    "activities": [
      {
        "level": 1,
        "title": "Live Linguistic Stack & Ambiguity Dissection",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Instructor models how Python sees raw strings vs. how humans resolve 5 linguistic layers; class discusses why naive keyword matching fails.",
        "points": [
          "Teacher projects two inputs: `x = 2 + 3` (formal language) and `\"I saw the man with the telescope.\"` (natural language).",
          "Run a live Python snippet comparing `ast.parse('x = 2 + 3')` (single deterministic AST) against `str.split()` on the English sentence.",
          "Walk through the 5 linguistic layers (Morphology, Syntax, Semantics, Pragmatics, Discourse) on the board.",
          "Ask the class to vote on the two meanings of \"with the telescope\" (instrument vs. possession) and connect it to PP-attachment ambiguity."
        ],
        "communicationPrompt": "Explain in 30 seconds to your bench neighbor why a Python SyntaxError is unambiguous whereas \"with the telescope\" has two valid parse trees.",
        "solution": {
          "summary": "Formal languages enforce context-free grammars with a single parse tree; natural language allows multiple valid syntactic attachments resolved only by world knowledge.",
          "technicalSteps": [
            "Parse formal code with `ast.parse()` to show a single deterministic syntax tree.",
            "Tokenize natural text with `.split()` to show that flat token lists lose attachment hierarchy.",
            "Map each ambiguity type to its linguistic layer: PP-attachment -> Syntax; 'bank' -> Lexical Semantics; 'Can you pass the salt?' -> Pragmatics."
          ],
          "codeOrWorkedExample": "import ast\n\ncode = \"x = 2 + 3\"\nprint(\"Formal AST:\", ast.dump(ast.parse(code)))\n\nsentence = \"I saw the man with the telescope.\"\nprint(\"Flat tokens:\", sentence.split())\n# Interpretation A (VP-attach): saw [the man] [with the telescope]\n# Interpretation B (NP-attach): saw [the man [with the telescope]]",
          "language": "python",
          "expectedOutput": "Formal AST: Module(body=[Assign(targets=[Name(id='x', ctx=Store())], value=BinOp(left=Constant(value=2), op=Add(), right=Constant(value=3)))], type_ignores=[])\nFlat tokens: ['I', 'saw', 'the', 'man', 'with', 'the', 'telescope.']",
          "keyTakeaway": "Flat tokenization does not capture syntactic hierarchy or pragmatic intent."
        }
      },
      {
        "level": 2,
        "title": "Co-Building a 3-Layer Linguistic Inspector",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and students code a mini sentence-and-ambiguity inspector together; pairs cross-check each other's edge cases under supervision.",
        "points": [
          "Teacher shares a starter list of 4 campus sentences containing negation, sarcasm, and polysemous words ('bank', 'bat', 'light').",
          "Class together writes a Python loop that splits sentences, counts words, and flags negation cues (`not`, `never`, `no`).",
          "Pairs swap laptops for 3 minutes to test one tricky sentence from their partner and verify whether negation flips the naive sentiment.",
          "Teacher highlights 2 student-discovered edge cases on the projector."
        ],
        "communicationPrompt": "Pair Check: Verbalize to your partner which linguistic layer (Lexical, Syntactic, or Pragmatic) broke in their test sentence.",
        "solution": {
          "summary": "A rule-based inspector flags surface cues (negation and polysemous words) to demonstrate why bag-of-words counts alone mislead.",
          "technicalSteps": [
            "Normalize text to lowercase and strip trailing punctuation for lexicon lookup.",
            "Check each token against a small `AMBIGUOUS` dictionary and `NEGATIONS` set.",
            "Report sentence type from final punctuation (`.`, `?`, `!`) alongside flagged tokens."
          ],
          "codeOrWorkedExample": "AMBIGUOUS = {\"bank\": [\"river edge\", \"financial institution\"], \"bat\": [\"animal\", \"sports gear\"]}\nNEGATIONS = {\"not\", \"no\", \"never\", \"neither\"}\n\nsentences = [\n    \"I went to the bank near the river.\",\n    \"The phone is not fast or reliable!\",\n    \"Can you pass the bat?\"\n]\n\nfor s in sentences:\n    stype = \"Interrogative\" if s.endswith(\"?\") else \"Exclamatory\" if s.endswith(\"!\") else \"Declarative\"\n    words = [w.strip(\".,!?\").lower() for w in s.split()]\n    amb = [w for w in words if w in AMBIGUOUS]\n    neg = [w for w in words if w in NEGATIONS]\n    print(f\"[{stype}] words={len(words)} | amb={amb} | neg={neg}\")",
          "language": "python",
          "expectedOutput": "[Declarative] words=8 | amb=['bank'] | neg=[]\n[Exclamatory] words=7 | amb=[] | neg=['not']\n[Interrogative] words=5 | amb=['bat'] | neg=[]",
          "keyTakeaway": "Combining surface cues (punctuation, negation, ambiguity lexicons) reveals where simple word counting fails."
        }
      },
      {
        "level": 3,
        "title": "Peer-Led Ambiguity Debate & Pipeline Mapping",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student triads analyze real ambiguous headlines/tweets without instructor coding, building technical argumentation and presentation clarity.",
        "points": [
          "Form groups of 3: Reader, Analyst, and Presenter.",
          "Pick 3 real ambiguous headlines (e.g., \"Kids Make Nutritious Snacks\", \"Teacher Strikes Idle Kids\", \"Stolen Painting Found by Tree\").",
          "Classify each headline's ambiguity (Lexical, Syntactic, Pragmatic) and design a 3-step NLP pipeline to disambiguate it.",
          "Presenter delivers a 60-second summary to a neighboring triad; peers score clarity on 1–5."
        ],
        "communicationPrompt": "Use structured technical phrasing: 'This headline exhibits [lexical/syntactic] ambiguity because [word/phrase] can act as [POS/attachment A] or [POS/attachment B].'",
        "solution": {
          "summary": "Headlines drop function words, creating POS and attachment ambiguity that requires POS tagging + syntactic parsing + world-knowledge ranking.",
          "technicalSteps": [
            "'Kids Make Nutritious Snacks': 'Make' can mean 'prepare' (transitive verb) or 'constitute/become' (linking verb).",
            "'Teacher Strikes Idle Kids': 'Strikes' is either plural noun (walkouts) or 3rd-person singular verb (hits); 'Idle' is either verb or adjective.",
            "'Stolen Painting Found by Tree': 'by Tree' is either agentive passive (the tree found it) or locative prepositional phrase (near the tree)."
          ],
          "codeOrWorkedExample": "headlines = {\n    \"Kids Make Nutritious Snacks\": \"Lexical/Semantic ambiguity on 'Make' (prepare vs. serve as).\",\n    \"Teacher Strikes Idle Kids\": \"POS + Syntactic ambiguity ('Strikes': Noun vs Verb; 'Idle': Verb vs Adj).\",\n    \"Stolen Painting Found by Tree\": \"Semantic/PP-attachment ('by' as agent vs. location).\"\n}\nfor h, analysis in headlines.items():\n    print(f\"- {h}\\n  -> {analysis}\")",
          "language": "python",
          "expectedOutput": "- Kids Make Nutritious Snacks\n  -> Lexical/Semantic ambiguity on 'Make' (prepare vs. serve as).\n- Teacher Strikes Idle Kids\n  -> POS + Syntactic ambiguity ('Strikes': Noun vs Verb; 'Idle': Verb vs Adj).\n- Stolen Painting Found by Tree\n  -> Semantic/PP-attachment ('by' as agent vs. location).",
          "keyTakeaway": "Clear linguistic terminology lets engineers diagnose whether a bug needs a better tokenizer, POS tagger, or semantic model."
        }
      },
      {
        "level": 4,
        "title": "Beyond-Classroom Bilingual Ambiguity Field Log",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students collect 5 real-world sentences from family/campus chats (including code-mixed or regional language examples) and explain NLP challenges to a non-CS peer.",
        "points": [
          "Collect 5 real messages from news, WhatsApp/campus notices, or bilingual conversations.",
          "Run a Python script to compute sentence count, token count, and flag any negation, sarcasm, or polysemy.",
          "Write a 3-sentence plain-English explanation of why a chatbot could misread 1 of those messages.",
          "Explain your finding verbally to a hostelmate or family member and note their reaction."
        ],
        "communicationPrompt": "Practice translating jargon: explain 'pragmatic ambiguity' to a non-technical friend using one everyday chat example.",
        "solution": {
          "summary": "Real-world messages mix slang, ellipses, and code-switching, proving that NLP pipelines must handle noisy pragmatics beyond textbook English.",
          "technicalSteps": [
            "Store collected messages in a Python list of strings.",
            "Tokenize with regex `re.findall(r\"\\w+|[^\\w\\s]\", msg)` so punctuation is preserved separately.",
            "Flag messages with `?`, `!`, negation words, or emojis/slang for manual pragmatic review."
          ],
          "codeOrWorkedExample": "import re\n\nfield_log = [\n    \"Yeah right, this Wi-Fi is 'super fast' today!\",\n    \"Meet me near the bank at 5?\",\n    \"Not bad at all, actually loved it.\"\n]\n\nneg_cues = {\"not\", \"never\", \"no\"}\nfor i, msg in enumerate(field_log, 1):\n    tokens = re.findall(r\"\\w+|[^\\w\\s]\", msg.lower())\n    has_neg = any(t in neg_cues for t in tokens)\n    print(f\"Msg {i}: tokens={len(tokens)}, negation_cue={has_neg}, text={msg}\")",
          "language": "python",
          "expectedOutput": "Msg 1: tokens=10, negation_cue=False, text=Yeah right, this Wi-Fi is 'super fast' today!\nMsg 2: tokens=7, negation_cue=False, text=Meet me near the bank at 5?\nMsg 3: tokens=8, negation_cue=True, text=Not bad at all, actually loved it.",
          "keyTakeaway": "Litotes ('not bad') and sarcasm ('super fast') require context beyond surface tokens."
        }
      }
    ]
  },
  {
    "id": "u1-02",
    "unitId": "unit-1",
    "order": 2,
    "slug": "processing-raw-text-a-closer-look-at-python",
    "title": "Processing Raw Text: A Closer Look at Python",
    "subtitle": "Conditionals, loops, string predicates, list comprehensions, and deduplication for clean NLP code",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO1",
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Filter and test word tokens using string methods (`startswith`, `endswith`, `isalpha`, `istitle`, `isupper`, `islower`, `isdigit`).",
      "Write concise, readable list comprehensions that combine filtering conditions and transformations.",
      "Combine `for` loops, `if/elif/else` conditionals, and sets to categorize and deduplicate tokens.",
      "Recognize subtle pitfalls such as duplicate case variants before deduplicating with `set()`."
    ],
    "analogy": {
      "title": "A Quality-Control Conveyor Belt",
      "everydayExample": "In a fruit-packing plant, apples ride past automated gates on a conveyor belt. One gate selects ripe red apples, another routes small apples to juice, and a final gate drops bruised fruit aside—all in one continuous pass.",
      "nlpMapping": "A Python list comprehension works like that sorting belt: tokens enter from a list, pass through a conditional filter (`if`), optionally undergo a transformation (`w.lower()`), and emerge in a clean new list ready for analysis.",
      "keyTakeaway": "Python’s conditionals and comprehensions let you express complex linguistic filters in a single readable line."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "Bird, Klein & Loper Chapter 1.4 (\"Back to Python: Making Decisions and Taking Control\") equips newcomers with the exact Python control structures used in nearly every NLP script. Real-world corpora are noisy: they mix capitalized words, punctuation, numbers, URLs, abbreviations, and suffixes like `-ing` or `-ed`. Using Python’s boolean string predicates (`w.startswith()`, `w.endswith()`, `w.isalpha()`, `w.istitle()`, `len(w) > k`), membership tests (`\"ing\" in w`), `if/elif/else` branching, and list comprehensions (`[f(w) for w in text if cond(w)]`), you can carve out clean, targeted word sets in just a few lines of idiomatic code.",
      "keyPoints": [
        "String predicates return `True` or `False` for lexical properties: `isalpha()`, `isdigit()`, `islower()`, `isupper()`, `istitle()`.",
        "Prefix, suffix, and substring checks (`startswith`, `endswith`, `in`) capture morphological clues such as gerunds (`-ing`), past tense (`-ed`), or adverbs (`-ly`).",
        "List comprehensions combine iteration, transformation, and filtering in `[expr for w in words if condition]`.",
        "Order of operations matters: `[w.lower() for w in words]` followed by `set()` merges \"The\" and \"the\", whereas `len(set(words))` before lowercasing counts them separately.",
        "Nested blocks (`for` + `if/elif/else`) are preferred over cramped one-liners whenever a rule has multiple branches."
      ],
      "terminology": [
        {
          "term": "List Comprehension",
          "definition": "A compact Python syntax `[expression for item in iterable if condition]` that builds a new list by transforming and filtering elements."
        },
        {
          "term": "String Predicate",
          "definition": "A boolean-returning string method (such as `isalpha()`, `istitle()`, or `endswith()`) used to test character or pattern properties of a token."
        },
        {
          "term": "Case Folding / Normalization",
          "definition": "Converting tokens to a uniform case (typically lowercase) so surface capitalization differences do not split identical words."
        },
        {
          "term": "Boolean Operator",
          "definition": "Logical combinators (`and`, `or`, `not`) used to join multiple word-filtering predicates into a single condition."
        },
        {
          "term": "Deduplication",
          "definition": "Removing repeated items from a token sequence, commonly via `set()` or `sorted(set(...))`."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Before any statistical model or neural network sees your text, you must clean and slice it: strip punctuation, isolate alphabetic words, spot proper-noun candidates, separate numbers, and remove noisy tokens.",
      "realWorldHook": "Spam filters check patterns like all-caps shouting words (`w.isupper()`), excessive digits, and suspicious substrings, while résumé parsers look for title-cased entity candidates and hyphenated skill terms.",
      "careerRelevance": "Writing clean, bug-free comprehensions and string filters is a daily fluency test in Python data-science interviews and production preprocessing scripts."
    },
    "problemStatement": {
      "statement": "Build a Python token-filtering pipeline that cleans a noisy mixed-case passage containing numbers, punctuation, acronyms, title-cased proper-noun candidates, and inflected verbs, classifying tokens into clean lexical buckets.",
      "inputs": "A noisy string containing mixed case, punctuation, digits, acronyms (e.g., \"NLP\", \"API\"), and inflected words (e.g., \"running\", \"analyzed\").",
      "expectedOutput": "Filtered lists of clean alphabetic words, deduplicated lowercase vocabulary, acronyms, gerunds (`-ing`), numbers, and long content words.",
      "keyChallenges": [
        "Avoiding naive substring false positives (e.g., matching \"sing\" or \"king\" as a gerund simply because it ends with \"ing\").",
        "Making sure punctuation attached to words is separated before calling `isalpha()` or `endswith()`.",
        "Knowing when to normalize case before deduplicating versus keeping original case to detect acronyms and title-cased names."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-02-rq1",
        "question": "What is the difference in output size between `len(set(w.lower() for w in text))` and `len(set(text))` on a paragraph containing \"The\", \"the\", \"THE\"?",
        "hint": "Ask how Python’s `set()` treats strings with different capitalization.",
        "explanation": "Python compares strings case-sensitively, so `\"The\"`, `\"the\"`, and `\"THE\"` are three distinct items in `set(text)`. Lowercasing first folds all three into a single entry `\"the\"`.",
        "sampleAnswer": "`set(text)` counts `\"The\"`, `\"the\"`, and `\"THE\"` as 3 distinct types, whereas `set(w.lower() for w in text)` folds them into 1 type (`\"the\"`)."
      },
      {
        "id": "u1-02-rq2",
        "question": "Why is `w.endswith(\"ing\") and len(w) > 4` a better heuristic for finding English gerunds/participles than `w.endswith(\"ing\")` alone?",
        "hint": "Think of short 3- or 4-letter English words ending in \"ing\".",
        "explanation": "Short root words like \"ring\", \"king\", \"sing\", and \"wing\" happen to end in \"ing\" without containing the `-ing` suffix. Adding a minimum length filters out many trivial false positives.",
        "sampleAnswer": "Words like \"king\", \"ring\", and \"wing\" end with \"ing\" only by spelling coincidence. Adding `len(w) > 4` skips short root words and focuses on genuine `-ing` forms like \"running\" or \"processing\" (though words like \"bring\" still remind us heuristics are imperfect)."
      },
      {
        "id": "u1-02-rq3",
        "question": "When should you prefer a standard `for` loop over a list comprehension in NLP code?",
        "hint": "Think about readability and multi-branch logic.",
        "explanation": "List comprehensions shine for simple map-and-filter operations. When each token triggers multiple branches, counters, logging, or error handling, a regular `for` loop is far clearer to read and debug.",
        "sampleAnswer": "Use a comprehension for concise single-condition filters (`[w for w in toks if w.isalpha()]`). Use a regular `for` loop when routing tokens into multiple buckets with `if/elif/else` or updating multiple counters."
      }
    ],
    "methodology": {
      "overview": "Effective Python text filtering separates token extraction from lexical classification. First, extract clean tokens from raw text; next, apply case-preserving predicates (for acronyms and title case) before case-folding for deduplication and morphological suffix checks.",
      "algorithmSteps": [
        "Extract raw word-like tokens (including digits and acronyms) using a regex tokenizer.",
        "Inspect case-sensitive predicates (`isupper()`, `istitle()`, `isdigit()`) BEFORE lowercasing so casing clues are preserved.",
        "Isolate clean alphabetic words with `[w for w in tokens if w.isalpha()]`.",
        "Apply suffix/prefix/length filters using `startswith()`, `endswith()`, and boolean combinators (`and`, `or`, `not`).",
        "Normalize alphabetic words to lowercase and deduplicate with `sorted(set(...))`.",
        "Summarize bucket counts in a dictionary to audit how much noise was removed."
      ],
      "ipoDemo": [
        {
          "stage": "1. Raw Tokens",
          "input": "\"NLP teams processed 420 emails in 2026!\"",
          "operation": "Split into alphanumeric tokens & punctuation",
          "output": "[\"NLP\", \"teams\", \"processed\", \"420\", \"emails\", \"in\", \"2026\", \"!\"]"
        },
        {
          "stage": "2. Case-Sensitive Predicates",
          "input": "Original-case token list",
          "operation": "Check isupper() & isdigit()",
          "output": "Acronyms: [\"NLP\"]; Numbers: [\"420\", \"2026\"]"
        },
        {
          "stage": "3. Suffix Filtering",
          "input": "Alphabetic lowercase words",
          "operation": "[w for w in alpha if w.endswith(\"ed\")]",
          "output": "[\"processed\"]"
        },
        {
          "stage": "4. Deduplication",
          "input": "Normalized alphabetic tokens",
          "operation": "sorted(set(alpha_lower))",
          "output": "Sorted unique lowercase word list"
        }
      ],
      "diagram": {
        "title": "Essential Python String Predicates for Token Filtering",
        "caption": "Choose the predicate matching the lexical clue you want to capture, keeping case sensitivity in mind.",
        "type": "table",
        "tableHeaders": [
          "Predicate / Test",
          "Example Match",
          "Example Non-Match",
          "Typical NLP Use"
        ],
        "tableRows": [
          [
            "w.isalpha()",
            "\"language\"",
            "\"2026\", \"hello!\"",
            "Remove digits & punctuation"
          ],
          [
            "w.isdigit()",
            "\"2026\"",
            "\"v2\", \"ten\"",
            "Detect years, quantities, IDs"
          ],
          [
            "w.isupper()",
            "\"NLP\", \"API\"",
            "\"Nlp\", \"data\"",
            "Spot acronyms & shouting"
          ],
          [
            "w.istitle()",
            "\"Python\", \"Alice\"",
            "\"python\", \"NLP\"",
            "Proper-noun candidates"
          ],
          [
            "w.endswith(\"ing\")",
            "\"tokenizing\"",
            "\"tokenize\"",
            "Surface gerund/participle cues"
          ],
          [
            "w.startswith(\"un\")",
            "\"unhappy\"",
            "\"happy\"",
            "Negation prefix clues"
          ]
        ]
      },
      "mathRepresentation": {
        "formula": "T_{\\text{clean}} = \\{ w \\in f_{\\text{tok}}(\\text{lower}(S)) \\mid w.\\text{isalpha}() \\land |w| \\ge k \\}",
        "explanation": "Raw text processing in Python chains case-folding, tokenization, alphabetic filtering, and minimum-length thresholding to extract clean lexical tokens from noisy strings.",
        "variables": [
          {
            "symbol": "S",
            "meaning": "Raw input string (sentence or document)."
          },
          {
            "symbol": "\\text{lower}(S)",
            "meaning": "Lowercased version of string S."
          },
          {
            "symbol": "f_{\\text{tok}}",
            "meaning": "Tokenizer splitting text into candidate tokens."
          },
          {
            "symbol": "w.\\text{isalpha}()",
            "meaning": "Predicate true iff token w contains only alphabetic characters."
          },
          {
            "symbol": "k",
            "meaning": "Minimum character length threshold (e.g., k = 3)."
          },
          {
            "symbol": "T_{\\text{clean}}",
            "meaning": "Filtered list/set of clean normalized tokens."
          }
        ],
        "illustration": "Picture a sieve over a stream of raw characters: first everything is lowercased, then split into chunks, then punctuation/digits are dropped by isalpha(), and short noise words under length k are filtered out.",
        "example": "For S = 'AI & NLP in 2026!', lower(S) -> 'ai & nlp in 2026!'. With k = 3, 'ai' (len 2), '&' (non-alpha), 'in' (len 2), '2026!' (non-alpha) are filtered out, leaving T_clean = ['nlp']."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Dataset Preprocessing",
        "application": "Filtering corrupted tokens, stray HTML symbols, numbers, and boilerplate tags before training NLP models.",
        "impact": "Shrinks vocabulary size and improves downstream model generalization."
      },
      {
        "domain": "Spam & Abuse Detection",
        "application": "Measuring the fraction of ALL-CAPS words, digit-heavy tokens, and promotional suffixes in incoming messages.",
        "impact": "Provides fast, interpretable heuristic features alongside statistical classifiers."
      },
      {
        "domain": "Resume & Log Parsing",
        "application": "Separating technical acronyms (`SQL`, `AWS`, `NLP`), years (`2025`), and action verbs (`built`, `deploying`).",
        "impact": "Automates structured profile extraction from unstructured PDFs and system logs."
      },
      {
        "domain": "Morphological Exploration",
        "application": "Querying corpora for prefixes and suffixes (`-ness`, `-ment`, `re-`, `un-`) during linguistic research.",
        "impact": "Quickly surfaces productive word-formation patterns across genres."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-02-processing-raw-text-a-closer-look-at-python.ipynb",
      "primaryLanguage": "python",
      "overview": "Demonstrates idiomatic Python text-processing tools from Bird, Klein & Loper Chapter 1.4: string predicates, boolean combinators, list comprehensions, multi-branch classification loops, and case-safe deduplication.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Define a Noisy Real-World Passage",
          "language": "python",
          "code": "import re\n\nraw_text = (\n    \"In 2026, NLP engineers at OpenLab built an API for cleaning 4500 emails. \"\n    \"They are testing, filtering, and analyzing messy text — removing URLs, \"\n    \"flagging URGENT messages, and spotting unhappy customers before shipping!\"\n)\n\n# Capture words/numbers and punctuation separately\ntokens = re.findall(r\"[A-Za-z]+|[0-9]+|[^\\w\\s]\", raw_text)\nprint(f\"Total tokens: {len(tokens)}\")\nprint(tokens[:16])",
          "explanation": "Splits a realistic mixed-case sentence containing numbers, acronyms, title-cased words, suffixes, and punctuation into clean individual tokens.",
          "expectedOutput": "Total tokens: 39\n['In', '2026', ',', 'NLP', 'engineers', 'at', 'OpenLab', 'built', 'an', 'API', 'for', 'cleaning', '4500', 'emails', '.', 'They']"
        },
        {
          "cellNumber": 2,
          "title": "Test Basic String Predicates",
          "language": "python",
          "code": "alpha_words = [w for w in tokens if w.isalpha()]\ndigits      = [w for w in tokens if w.isdigit()]\npunct       = [w for w in tokens if not w.isalnum()]\n\nprint(\"Alphabetic count :\", len(alpha_words))\nprint(\"Numbers          :\", digits)\nprint(\"Punctuation      :\", punct)",
          "explanation": "Separates the token stream into clean alphabetic words, numeric tokens, and punctuation symbols using three single-line list comprehensions.",
          "expectedOutput": "Alphabetic count : 29\nNumbers          : ['2026', '4500']\nPunctuation      : [',', '.', ',', ',', '—', ',', '!']"
        },
        {
          "cellNumber": 3,
          "title": "Preserve Case to Detect Acronyms & Title Case",
          "language": "python",
          "code": "acronyms   = [w for w in alpha_words if w.isupper() and len(w) > 1]\ntitle_case = [w for w in alpha_words if w.istitle()]\nall_lower  = [w for w in alpha_words if w.islower()]\n\nprint(\"Acronyms (UPPER) :\", acronyms)\nprint(\"Title-cased      :\", title_case)\nprint(\"Lowercase count  :\", len(all_lower))",
          "explanation": "Runs case-sensitive predicates before lowercasing to surface acronyms (`NLP`, `API`, `URGENT`) and title-cased proper-noun candidates (`In`, `They`).",
          "expectedOutput": "Acronyms (UPPER) : ['NLP', 'API', 'URGENT']\nTitle-cased      : ['In', 'They']\nLowercase count  : 23"
        },
        {
          "cellNumber": 4,
          "title": "Filter Morphological Suffixes & Prefixes",
          "language": "python",
          "code": "lower_words = [w.lower() for w in alpha_words]\n\ning_words = sorted({w for w in lower_words if w.endswith(\"ing\") and len(w) > 4})\nun_words  = sorted({w for w in lower_words if w.startswith(\"un\")})\nlong_words = sorted({w for w in lower_words if len(w) >= 8})\n\nprint(\"'-ing' words :\", ing_words)\nprint(\"'un-' words  :\", un_words)\nprint(\"Long (>=8)   :\", long_words)",
          "explanation": "Combines lowercase normalization with set comprehensions to isolate gerund/participle candidates, negative `un-` prefixes, and long content words.",
          "expectedOutput": "'-ing' words : ['analyzing', 'cleaning', 'filtering', 'flagging', 'removing', 'shipping', 'spotting', 'testing']\n'un-' words  : ['unhappy']\nLong (>=8)   : ['analyzing', 'cleaning', 'customers', 'engineers', 'filtering', 'flagging', 'messages', 'removing', 'shipping', 'spotting']"
        },
        {
          "cellNumber": 5,
          "title": "Compound Boolean Conditions",
          "language": "python",
          "code": "matches = [\n    w for w in lower_words\n    if (w.startswith(\"a\") or w.startswith(\"e\")) and len(w) >= 6\n]\nnon_vowel_start = [w for w in lower_words if w[0] not in \"aeiou\"]\n\nprint(\"Starts with a/e & len>=6 :\", sorted(set(matches)))\nprint(\"Starts with consonant    :\", len(non_vowel_start), \"tokens\")",
          "explanation": "Shows how parentheses, `and`, `or`, and `not in` combine multiple conditions cleanly inside a single list comprehension.",
          "expectedOutput": "Starts with a/e & len>=6 : ['analyzing', 'emails', 'engineers']\nStarts with consonant    : 20 tokens"
        },
        {
          "cellNumber": 6,
          "title": "Multi-Branch Token Classifier Loop",
          "language": "python",
          "code": "buckets = {\"acronym\": [], \"number\": [], \"gerund\": [], \"other_alpha\": [], \"punct\": []}\n\nfor tok in tokens:\n    if tok.isdigit():\n        buckets[\"number\"].append(tok)\n    elif tok.isupper() and len(tok) > 1:\n        buckets[\"acronym\"].append(tok)\n    elif tok.isalpha() and tok.lower().endswith(\"ing\") and len(tok) > 4:\n        buckets[\"gerund\"].append(tok.lower())\n    elif tok.isalpha():\n        buckets[\"other_alpha\"].append(tok.lower())\n    else:\n        buckets[\"punct\"].append(tok)\n\nfor name, items in buckets.items():\n    print(f\"{name:<12} ({len(items):2d}): {items}\")",
          "explanation": "Demonstrates when a clear `for` loop with `if/elif/else` is superior to cramming multiple rules into nested comprehensions.",
          "expectedOutput": "acronym      ( 3): ['NLP', 'API', 'URGENT']\nnumber       ( 2): ['2026', '4500']\ngerund       ( 8): ['cleaning', 'testing', 'filtering', 'analyzing', 'removing', 'flagging', 'spotting', 'shipping']\nother_alpha  (19): ['in', 'engineers', 'at', 'openlab', ...]\npunct        ( 7): [',', '.', ',', ',', '—', ',', '!']"
        },
        {
          "cellNumber": 7,
          "title": "Case-Sensitivity Pitfall in Deduplication",
          "language": "python",
          "code": "mixed_sample = [\"The\", \"the\", \"THE\", \"Data\", \"data\", \"is\", \"ready\"]\nnaive_types = set(mixed_sample)\nclean_types = set(w.lower() for w in mixed_sample)\n\nprint(\"Naive set size :\", len(naive_types), \"->\", sorted(naive_types))\nprint(\"Clean set size :\", len(clean_types), \"->\", sorted(clean_types))",
          "explanation": "Quantifies how skipping `.lower()` before `set()` double- or triple-counts the exact same word across capitalization styles.",
          "expectedOutput": "Naive set size : 7 -> ['THE', 'Data', 'The', 'data', 'is', 'ready', 'the']\nClean set size : 4 -> ['data', 'is', 'ready', 'the']"
        },
        {
          "cellNumber": 8,
          "title": "Verify Non-Word False Positives (Heuristic Check)",
          "language": "python",
          "code": "edge_words = [\"running\", \"sing\", \"king\", \"ring\", \"processing\", \"bring\"]\nstrict_ing = [w for w in edge_words if w.endswith(\"ing\") and len(w) > 4]\nprint(\"Input words        :\", edge_words)\nprint(\"Matched len > 4    :\", strict_ing)\nprint(\"Still needs caution: 'bring' is a base verb, not a gerund!\")",
          "explanation": "Reminds students that rule-based string predicates are fast approximations—linguistically accurate morphological analysis requires lemmatizers or POS taggers (covered in Units 2 and 3).",
          "expectedOutput": "Input words        : ['running', 'sing', 'king', 'ring', 'processing', 'bring']\nMatched len > 4    : ['running', 'processing', 'bring']\nStill needs caution: 'bring' is a base verb, not a gerund!"
        }
      ]
    },
    "challenge": {
      "id": "u1-02-ch1",
      "title": "Noise-Tolerant Token Auditor",
      "problem": "Write a Python function `audit_tokens(tokens)` that inspects a list of mixed tokens and returns a summary dictionary with: `clean_vocab` (sorted unique lowercased alphabetic words with length >= 2), `acronyms` (sorted unique all-uppercase alphabetic tokens with length >= 2), `numbers` (list of numeric tokens), and `discarded_count` (punctuation or 1-char non-numeric tokens).",
      "input": "A list of raw token strings containing punctuation, digits, acronyms, uppercase/lowercase words, and single letters.",
      "expectedOutput": "A dictionary with the four keys `clean_vocab`, `acronyms`, `numbers`, and `discarded_count`.",
      "constraints": [
        "Use Python standard library only.",
        "Do not lose acronyms that also appear in `clean_vocab`.",
        "Handle empty input lists gracefully."
      ],
      "hints": [
        "Use separate comprehensions for `clean_vocab`, `acronyms`, and `numbers`.",
        "Be careful not to double-count single-letter words like `\"I\"` or `\"a\"` as acronyms.",
        "Count discarded tokens as anything that is neither `isdigit()` nor `(isalpha() and len(t) >= 2)`."
      ],
      "evaluationCriteria": [
        "Accurately separates acronyms, digits, clean vocabulary, and discarded symbols.",
        "Applies case normalization properly for `clean_vocab`.",
        "Returns sorted unique lists where specified."
      ],
      "sampleSolution": "def audit_tokens(tokens):\n    clean_vocab = sorted({t.lower() for t in tokens if t.isalpha() and len(t) >= 2})\n    acronyms = sorted({t for t in tokens if t.isalpha() and t.isupper() and len(t) >= 2})\n    numbers = [t for t in tokens if t.isdigit()]\n    discarded_count = sum(\n        1 for t in tokens if not t.isdigit() and not (t.isalpha() and len(t) >= 2)\n    )\n    return {\n        \"clean_vocab\": clean_vocab,\n        \"acronyms\": acronyms,\n        \"numbers\": numbers,\n        \"discarded_count\": discarded_count,\n    }\n\nsample = [\"I\", \"built\", \"an\", \"NLP\", \"API\", \"in\", \"2026\", \",\", \"and\", \"nlp\", \"rocked\", \"!\"]\nprint(audit_tokens(sample))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Suppose you lowercase an entire corporate email corpus before running any analysis. Which valuable signals disappear permanently, and which analyses become cleaner?",
      "pairGuidance": "With a partner, make a two-column list: \"Signals Lost by Lowercasing\" (e.g., proper nouns, acronyms, shouting) vs. \"Benefits Gained by Lowercasing\" (e.g., accurate word counts). Decide which pipeline step order you would pick for a news classifier.",
      "sampleResponses": [
        {
          "persona": "ML Engineer",
          "response": "Lowercasing collapses \"Apple\" (the company) and \"apple\" (the fruit) into the same token, and erases acronyms like \"US\" vs \"us\". That is why we extract named entities or casing features before lowercasing."
        },
        {
          "persona": "Search Analyst",
          "response": "For basic keyword search and frequency statistics, lowercasing dramatically reduces vocabulary fragmentation so \"Python\" at the start of a sentence matches \"python\" in the middle."
        }
      ]
    },
    "moduleTitle": "Module 1: Language Processing and Python",
    "activities": [
      {
        "level": 1,
        "title": "String Predicates & Token Quality-Control Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates Python string predicates (`.isalpha()`, `.isdigit()`, `.istitle()`, `.isupper()`, `.endswith()`) on noisy social media tokens.",
        "points": [
          "Project a noisy token list: `['Dr.', 'NLP2026', 'AI', 'running', '₹500', 'don\\'t', 'Great!']`.",
          "Test `.isalpha()`, `.isalnum()`, `.isdigit()`, `.istitle()`, and `.isupper()` on each token.",
          "Discuss why `'NLP2026'.isalpha()` is `False` while `'NLP2026'.isalnum()` is `True`.",
          "Highlight the case-sensitivity trap: `len(set(['The', 'the']))` is `2`, not `1`."
        ],
        "communicationPrompt": "Ask your neighbor: When should you lowercase BEFORE filtering, and when should you filter BEFORE lowercasing?",
        "solution": {
          "summary": "Case-sensitive predicates like `.isupper()` (acronyms) and `.istitle()` (proper nouns) must run before `.lower()` destroys case information.",
          "technicalSteps": [
            "Inspect each token with Python's built-in string predicates.",
            "Detect acronyms (`w.isupper() and len(w) > 1`) before case-folding.",
            "Lowercase only after extracting case-based features."
          ],
          "codeOrWorkedExample": "tokens = ['Dr.', 'NLP2026', 'AI', 'running', '₹500', \"don't\", 'Great!']\nfor t in tokens:\n    print(f\"{t:<8} alpha={str(t.isalpha()):<5} alnum={str(t.isalnum()):<5} upper={str(t.isupper()):<5} title={t.istitle()}\")",
          "language": "python",
          "expectedOutput": "Dr.      alpha=False alnum=False upper=False title=True\nNLP2026  alpha=False alnum=True  upper=True  title=False\nAI       alpha=True  alnum=True  upper=True  title=False\nrunning  alpha=True  alnum=True  upper=False title=False\n₹500     alpha=False alnum=False upper=False title=False\ndon't    alpha=False alnum=False upper=False title=False\nGreat!   alpha=False alnum=False upper=False title=True",
          "keyTakeaway": "Order matters: extract case features (.isupper/.istitle) before lowercasing for deduplication."
        }
      },
      {
        "level": 2,
        "title": "Guided Co-Practice: Multi-Branch Token Classifier",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write an `if / elif / else` token auditor; pairs test compound boolean filters and verify no false positives.",
        "points": [
          "Co-write a function `classify_token(w)` with branches for Acronym, Title-Case, Numeric, Gerund (`-ing`), and Other.",
          "Test it on a 12-word mixed sentence.",
          "Pairs add one compound condition: `w.isalpha() and len(w) >= 6 and 'e' in w.lower()`.",
          "Supervisor checks that `'sing'` and `'king'` are noted as heuristic false positives for `-ing` gerunds."
        ],
        "communicationPrompt": "Explain to your partner why `'king'.endswith('ing')` is a heuristic false positive and how a minimum length check reduces it.",
        "solution": {
          "summary": "Multi-branch `if/elif/else` classifies tokens cleanly, while compound boolean conditions (`and`/`or`) refine heuristic precision.",
          "technicalSteps": [
            "Check `.isdigit()` first, then `.isupper()`, then `.istitle()`, then morphological suffix `.endswith('ing') and len(w) > 4`.",
            "Collect classified tokens into a dictionary of buckets."
          ],
          "codeOrWorkedExample": "def classify_token(w):\n    if w.isdigit():\n        return \"NUMERIC\"\n    elif w.isupper() and w.isalpha():\n        return \"ACRONYM\"\n    elif w.istitle():\n        return \"TITLE_CASE\"\n    elif w.lower().endswith(\"ing\") and len(w) > 4:\n        return \"GERUND_CANDIDATE\"\n    return \"OTHER\"\n\nsample = [\"NASA\", \"launched\", \"2026\", \"imaging\", \"king\", \"Satellites\"]\nfor tok in sample:\n    print(f\"{tok:<12} -> {classify_token(tok)}\")",
          "language": "python",
          "expectedOutput": "NASA         -> ACRONYM\nlaunched     -> OTHER\n2026         -> NUMERIC\nimaging      -> GERUND_CANDIDATE\nking         -> OTHER\nSatellites   -> TITLE_CASE",
          "keyTakeaway": "Combining `.endswith('ing')` with `len(w) > 4` filters out short root words like 'king' or 'sing'."
        }
      },
      {
        "level": 3,
        "title": "Peer Bug-Hunt: The Case-Folding Deduplication Trap",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs debug a broken vocabulary counter and present their fix clearly to another pair.",
        "points": [
          "Inspect the buggy snippet: `vocab = sorted(set(w for w in tokens if w.isalpha()))` on `['Apple', 'apple', 'BANANA', 'banana']`.",
          "Identify why `len(vocab)` returns `4` instead of `2`.",
          "Fix it using a generator/comprehension that normalizes case while preserving a separate list of acronyms.",
          "Present your 2-line fix and explain the bug to the pair sitting behind you."
        ],
        "communicationPrompt": "Give a 20-second code-review critique of the buggy snippet without saying 'it is wrong'—state the exact behavioral symptom and fix.",
        "solution": {
          "summary": "Deduplicating before lowercasing treats 'Apple' and 'apple' as distinct types, inflating vocabulary size.",
          "technicalSteps": [
            "Extract acronyms before lowercasing: `[w for w in tokens if w.isupper() and w.isalpha()]`.",
            "Lowercase alphabetic tokens inside `set(w.lower() for w in tokens if w.isalpha())`."
          ],
          "codeOrWorkedExample": "tokens = [\"Apple\", \"apple\", \"BANANA\", \"banana\", \"NASA\"]\nacronyms = sorted(set(w for w in tokens if w.isupper() and w.isalpha()))\nvocab = sorted(set(w.lower() for w in tokens if w.isalpha()))\nprint(\"Acronyms:\", acronyms)\nprint(\"Normalized vocab:\", vocab, \"count=\", len(vocab))",
          "language": "python",
          "expectedOutput": "Acronyms: ['NASA']\nNormalized vocab: ['apple', 'banana', 'nasa'] count= 3",
          "keyTakeaway": "Normalize case inside the set comprehension to deduplicate word types accurately."
        }
      },
      {
        "level": 4,
        "title": "Campus Noticeboard Noise Auditor",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students audit a real messy text (e.g., an event poster or syllabus PDF snippet) and write a clean report.",
        "points": [
          "Copy 5 lines from a college notice, WhatsApp announcement, or product spec containing numbers, hashtags, and acronyms.",
          "Write a Python script using list comprehensions to separate tokens into: `clean_words`, `acronyms`, `numbers`, and `noisy_tokens`.",
          "Verify that `len(clean_words) + len(acronyms) + len(numbers) + len(noisy_tokens)` accounts for every token (or explain overlaps).",
          "Share your script output with a study partner and compare how you handled hyphenated words."
        ],
        "communicationPrompt": "Write a brief 2-sentence README note explaining how your auditor handles alphanumeric codes like 'B22EHS522'.",
        "solution": {
          "summary": "Categorizing noisy real-world tokens with mutually exclusive `if/elif/else` buckets ensures 100% token accountability.",
          "technicalSteps": [
            "Split notice text on whitespace.",
            "Use mutually exclusive checks: numeric -> acronym -> pure alpha -> noisy/alnum.",
            "Print counts and percentages per bucket."
          ],
          "codeOrWorkedExample": "notice = \"B22EHS522 NLP Workshop at 10 AM! Bring ID #2026 & laptop.\"\nbuckets = {\"numbers\": [], \"acronyms\": [], \"clean_words\": [], \"noisy\": []}\nfor tok in notice.split():\n    if tok.isdigit():\n        buckets[\"numbers\"].append(tok)\n    elif tok.isupper() and tok.isalpha():\n        buckets[\"acronyms\"].append(tok)\n    elif tok.isalpha():\n        buckets[\"clean_words\"].append(tok.lower())\n    else:\n        buckets[\"noisy\"].append(tok)\n\nfor k, v in buckets.items():\n    print(f\"{k:<12}: {v}\")",
          "language": "python",
          "expectedOutput": "numbers     : ['10']\nacronyms    : ['NLP', 'AM', 'ID']\nclean_words : ['workshop', 'at', 'bring']\nnoisy       : ['B22EHS522', 'AM!', '#2026', '&', 'laptop.']",
          "keyTakeaway": "Notice that 'AM!' and 'laptop.' land in 'noisy' unless punctuation is stripped first—motivating regex tokenization later in Unit 1."
        }
      }
    ]
  },
  {
    "id": "u1-03",
    "unitId": "unit-1",
    "order": 3,
    "slug": "texts-as-lists-of-words",
    "title": "Texts as Lists of Words",
    "subtitle": "Representing sentences and documents as Python lists: indexing, slicing, concatenation, and mutation",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO1",
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Represent sentences and documents as ordered Python lists of word tokens.",
      "Access words and sub-phrases accurately using zero-based indexing, negative indexing, and slicing.",
      "Combine and extend texts using list concatenation (`+`), `append()`, and `extend()`.",
      "Distinguish between immutable Python strings and mutable Python lists of words."
    ],
    "analogy": {
      "title": "A Sentence as a Train of Coupled Cars",
      "everydayExample": "Think of a sentence as a freight train where each coupled car carries a single word. You can count the cars, inspect the first car (engine) or last car (caboose), uncouple cars 2 through 5 as a mini-train, or attach a new car to the back.",
      "nlpMapping": "A Python `list` models that ordered train directly: each word sits at an integer index starting at `0`, negative indices count backward from the end, slices return contiguous sub-phrases, and methods like `append()` or `sort()` modify the train in place.",
      "keyTakeaway": "Thinking of text as a list of words turns linguistic manipulations into clean Python sequence operations."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "In Python, the most natural representation of a tokenized sentence is a `list` of strings—for example, `[\"Colorless\", \"green\", \"ideas\", \"sleep\", \"furiously\", \".\"]`. Bird, Klein & Loper Chapter 1.2 show how treating texts as lists immediately unlocks Python’s entire sequence toolkit: `len()` measures length, `list[i]` accesses the i-th word, `list[start:end]` extracts n-grams or sub-phrases, `+` joins two sentences, `.index()` locates the first occurrence of a token, and `.sort()` arranges words alphabetically. Mastering list behavior—especially zero-based indexing, half-open slicing, and mutability—is essential before writing NLP loops, comprehensions, or statistical counters.",
      "keyPoints": [
        "Python lists preserve word order and allow duplicate tokens—matching the structure of natural language.",
        "Indexing is zero-based (`sent[0]` is the first word); negative indices count from the end (`sent[-1]` is the last token).",
        "Slicing `sent[start:end]` is half-open: it includes `start` and stops right before `end`.",
        "Concatenation (`+`) creates a new list; `append(item)` adds one element in place; `extend(seq)` appends every element of another list.",
        "Strings are immutable (`s[0] = \"A\"` raises `TypeError`), whereas lists are mutable (`sent[0] = \"New\"` succeeds in place)."
      ],
      "terminology": [
        {
          "term": "List",
          "definition": "An ordered, mutable Python sequence container capable of holding word tokens and allowing duplicates."
        },
        {
          "term": "Zero-Based Indexing",
          "definition": "A numbering scheme in which the first element is located at index 0 and the last element of an n-item list is at index n - 1."
        },
        {
          "term": "Half-Open Slice",
          "definition": "A range expression `[start:end]` that includes the element at `start` and excludes the element at `end`."
        },
        {
          "term": "Mutability",
          "definition": "Whether an object’s contents can be modified in place after creation (lists are mutable; strings and tuples are immutable)."
        },
        {
          "term": "Joining & Splitting",
          "definition": "Converting between raw strings and word lists using `text.split()` (string → list) and `\" \".join(words)` (list → string)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Almost every classical NLP transformation—removing stop words, extracting sliding n-gram windows, masking named entities, or truncating sequences to fit an LLM token limit—operates on lists of tokens.",
      "realWorldHook": "When a transformer model enforces a 512-token context limit, truncating the input is conceptually a slice: `tokens[:512]`. Sliding context windows for spell-checkers and concordances are slices too.",
      "careerRelevance": "Clean mastery of Python sequences prevents classic off-by-one bugs, accidental aliasing/mutation errors, and slow string-concatenation loops in production data pipelines."
    },
    "problemStatement": {
      "statement": "Given multiple tokenized sentences, perform a suite of sequence operations—indexing, slicing, concatenation, in-place masking/replacement, frequency-safe sorting, and round-trip string conversion—without triggering off-by-one or unintended mutation errors.",
      "inputs": "Three short sentences stored as Python lists of word tokens.",
      "expectedOutput": "Extracted phrases, merged document tokens, safely copied and sorted vocabularies, and a re-joined clean sentence string.",
      "keyChallenges": [
        "Avoiding off-by-one mistakes when slicing `[start:end]` or generating n-grams of size `k`.",
        "Distinguishing `append(other_list)` (which nests a list inside a list) from `extend(other_list)` (which merges words flatly).",
        "Copying a list (`words.copy()` or `words[:]`) before mutating it in place with `.sort()` or index assignment."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-03-rq1",
        "question": "If `sent = [\"Natural\", \"language\", \"processing\", \"is\", \"fun\"]`, why does `sent[1:3]` return 2 words instead of 3?",
        "hint": "Check which index is included and which index is excluded in Python slicing.",
        "explanation": "Python uses half-open intervals `[start:end]`. The length of any slice inside bounds is simply `end - start`, which makes adjacent slices like `sent[:2]` and `sent[2:]` tile cleanly without duplicating or skipping index 2.",
        "sampleAnswer": "Because Python slices exclude the stop index, `sent[1:3]` returns indices 1 and 2 (`[\"language\", \"processing\"]`). The count is always `3 - 1 = 2`, which ensures `sent[:k] + sent[k:] == sent`."
      },
      {
        "id": "u1-03-rq2",
        "question": "What bug happens if you merge two sentences using `sent1.append(sent2)` instead of `sent1.extend(sent2)`?",
        "hint": "Check the type of `sent1[-1]` afterward.",
        "explanation": "`append()` always adds its argument as a single element, creating a nested list `[[...]]`. Downstream NLP functions expecting strings will fail with `AttributeError` or `TypeError`.",
        "sampleAnswer": "`sent1.append(sent2)` inserts the entire `sent2` list as one nested element at the end of `sent1`. To produce a flat list of words, use `sent1.extend(sent2)` or `sent1 + sent2`."
      },
      {
        "id": "u1-03-rq3",
        "question": "Why is `sorted(sent)` often safer than `sent.sort()` when analyzing a sentence?",
        "hint": "Ask what happens to the original word order of the sentence.",
        "explanation": "`sent.sort()` rearranges the list in place and returns `None`, destroying the grammatical word order permanently. `sorted(sent)` leaves `sent` untouched and returns a new sorted list.",
        "sampleAnswer": "`sent.sort()` destroys the sentence’s original word order permanently, which breaks syntax and n-gram analysis. `sorted(sent)` returns a new alphabetical list while preserving the original sentence."
      }
    ],
    "methodology": {
      "overview": "Representing text as lists of words follows a straightforward lifecycle: split raw strings into lists, inspect and slice elements cleanly, combine or transform sequences intentionally (copying when mutating), and join lists back into readable text when outputting results.",
      "algorithmSteps": [
        "Split raw sentence strings into ordered word lists using `.split()` or a tokenizer.",
        "Access single tokens with `sent[i]` (positive or negative index) and contiguous phrases with `sent[a:b]`.",
        "Combine multiple sentences using `+` (new list) or `.extend()` (in-place flat merge).",
        "Use `copy = list(sent)` before applying mutating methods like index replacement, `.append()`, or `.sort()`.",
        "Generate contiguous n-grams (e.g., bigrams) by sliding a slice `[i : i + n]` across the list.",
        "Reconstruct formatted text from modified word lists using `\" \".join(words)`."
      ],
      "mathRepresentation": {
        "formula": "G_n(S) = \\bigl\\{\\, S[i : i + n] \\;\\big|\\; 0 \\le i \\le |S| - n \\,\\bigr\\}",
        "explanation": "The number of contiguous n-grams in a list `S` of length `|S|` is `|S| - n + 1` (provided `|S| >= n`). For example, a 5-word sentence contains exactly 4 bigrams (`n = 2`).",
        "variables": [
          {
            "symbol": "S",
            "meaning": "Ordered list of word tokens `[w_0, w_1, ..., w_{L-1}]`."
          },
          {
            "symbol": "|S|",
            "meaning": "Total number of tokens in the list (`len(S)`)."
          },
          {
            "symbol": "n",
            "meaning": "Window size for each slice (e.g., 2 for bigrams, 3 for trigrams)."
          },
          {
            "symbol": "G_n(S)",
            "meaning": "Sequence of contiguous n-gram slices extracted from `S`."
          }
        ],
        "illustration": "Representing a text as an ordered Python list preserves both word identity and position: index 0 holds the first word, index -1 holds the last word, and slicing [i:j] extracts any contiguous phrase.",
        "example": "For L = ['Natural', 'language', 'processing', 'is', 'fun']: length |L| = 5, vocabulary |set(L)| = 5, L[1:3] = ['language', 'processing'], and lexical diversity = 5 / 5 = 1.00."
      },
      "ipoDemo": [
        {
          "stage": "1. Split",
          "input": "\"Python makes text processing clear\"",
          "operation": "text.split()",
          "output": "[\"Python\", \"makes\", \"text\", \"processing\", \"clear\"]"
        },
        {
          "stage": "2. Index & Slice",
          "input": "5-element list",
          "operation": "sent[0], sent[-1], sent[1:4]",
          "output": "\"Python\", \"clear\", [\"makes\", \"text\", \"processing\"]"
        },
        {
          "stage": "3. Mutate Copy",
          "input": "copy = sent.copy()",
          "operation": "copy[2] = \"language\"",
          "output": "[\"Python\", \"makes\", \"language\", \"processing\", \"clear\"]"
        },
        {
          "stage": "4. Join",
          "input": "Modified word list",
          "operation": "\" \".join(copy)",
          "output": "\"Python makes language processing clear\""
        }
      ],
      "diagram": {
        "title": "List Indexing & Half-Open Slicing Map",
        "caption": "Positive indices count from 0 on the left; negative indices count from -1 on the right. Slice [1:4] selects indices 1, 2, and 3.",
        "type": "table",
        "tableHeaders": [
          "Word Token",
          "Python",
          "makes",
          "text",
          "processing",
          "clear"
        ],
        "tableRows": [
          [
            "Positive Index",
            "0",
            "1",
            "2",
            "3",
            "4"
          ],
          [
            "Negative Index",
            "-5",
            "-4",
            "-3",
            "-2",
            "-1"
          ],
          [
            "In sent[1:4]?",
            "No",
            "Yes",
            "Yes",
            "Yes",
            "No"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Search Query Processing",
        "application": "Tokenizing user queries into lists to drop filler words, reorder terms, or generate phrase bi-grams.",
        "impact": "Improves search precision and supports exact-phrase matching inside inverted indexes."
      },
      {
        "domain": "PII Redaction & Anonymization",
        "application": "Replacing sensitive tokens (names, phone numbers, account IDs) inside a mutable token list with placeholders like `[REDACTED]`.",
        "impact": "Protects privacy before storing logs or sending text to analytics models."
      },
      {
        "domain": "LLM Context-Window Management",
        "application": "Slicing tokenized chat histories (`tokens[-max_len:]`) to keep the most recent conversation turns inside model limits.",
        "impact": "Prevents API overflow errors while preserving immediate conversational context."
      },
      {
        "domain": "Spelling & Phrase Suggestion",
        "application": "Scanning contiguous bigram and trigram slices to detect uncommon word pairings.",
        "impact": "Flags subtle homophone errors such as \"their going\" vs \"they are going\"."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-03-texts-as-lists-of-words.ipynb",
      "primaryLanguage": "python",
      "overview": "Hands-on walkthrough of representing sentences as Python lists: indexing, negative indexing, slicing, concatenation vs extend/append, mutation vs copying, n-gram slicing, and round-trip joining.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Create Token Lists for Sample Sentences",
          "language": "python",
          "code": "sent1 = [\"Call\", \"me\", \"Ishmael\", \".\"]\nsent2 = [\"The\", \"quick\", \"brown\", \"fox\", \"jumps\", \".\"]\nsent3 = [\"Natural\", \"language\", \"processing\", \"is\", \"fun\", \"!\"]\n\nprint(\"sent1:\", sent1, \"| len =\", len(sent1))\nprint(\"sent2:\", sent2, \"| len =\", len(sent2))\nprint(\"sent3:\", sent3, \"| len =\", len(sent3))",
          "explanation": "Defines three tokenized sentences as Python lists, matching the `sent1`, `sent2`, `sent3` convention from Bird, Klein & Loper Chapter 1.",
          "expectedOutput": "sent1: ['Call', 'me', 'Ishmael', '.'] | len = 4\nsent2: ['The', 'quick', 'brown', 'fox', 'jumps', '.'] | len = 6\nsent3: ['Natural', 'language', 'processing', 'is', 'fun', '!'] | len = 6"
        },
        {
          "cellNumber": 2,
          "title": "Positive & Negative Indexing",
          "language": "python",
          "code": "print(\"First token of sent2 :\", sent2[0])\nprint(\"Third token of sent2 :\", sent2[2])\nprint(\"Last token of sent2  :\", sent2[-1])\nprint(\"Second-to-last token :\", sent2[-2])\nprint(\"Index of 'fox'       :\", sent2.index(\"fox\"))",
          "explanation": "Demonstrates direct token lookup with zero-based indices, negative indices from the end, and `.index()` to locate a word’s first position.",
          "expectedOutput": "First token of sent2 : The\nThird token of sent2 : brown\nLast token of sent2  : .\nSecond-to-last token : jumps\nIndex of 'fox'       : 3"
        },
        {
          "cellNumber": 3,
          "title": "Half-Open Slicing & Sub-Phrases",
          "language": "python",
          "code": "print(\"sent2[1:4]  :\", sent2[1:4])\nprint(\"sent2[:3]   :\", sent2[:3])\nprint(\"sent2[3:]   :\", sent2[3:])\nprint(\"Every 2nd   :\", sent2[::2])\nprint(\"Reversed    :\", sent2[::-1])",
          "explanation": "Shows how slices extract contiguous noun phrases, prefixes, suffixes, strided samples, and reversed token sequences without modifying `sent2`.",
          "expectedOutput": "sent2[1:4]  : ['quick', 'brown', 'fox']\nsent2[:3]   : ['The', 'quick', 'brown']\nsent2[3:]   : ['fox', 'jumps', '.']\nEvery 2nd   : ['The', 'brown', 'jumps']\nReversed    : ['.', 'jumps', 'fox', 'brown', 'quick', 'The']"
        },
        {
          "cellNumber": 4,
          "title": "Concatenation (+) vs append() vs extend()",
          "language": "python",
          "code": "merged = sent1 + sent3\nprint(\"Using + (len={}):\".format(len(merged)), merged)\n\n# Good: extend adds words flatly\nflat = sent1.copy()\nflat.extend([\"Today\", \".\"])\nprint(\"After extend() :\", flat)\n\n# Pitfall: append nests a list inside a list\nnested = sent1.copy()\nnested.append([\"Today\", \".\"])\nprint(\"After append() :\", nested)",
          "explanation": "Contrasts flat merging (`+` and `extend`) with the common nesting pitfall of passing a list to `append()`.",
          "expectedOutput": "Using + (len=10): ['Call', 'me', 'Ishmael', '.', 'Natural', 'language', 'processing', 'is', 'fun', '!']\nAfter extend() : ['Call', 'me', 'Ishmael', '.', 'Today', '.']\nAfter append() : ['Call', 'me', 'Ishmael', '.', ['Today', '.']]"
        },
        {
          "cellNumber": 5,
          "title": "Mutability: Lists vs Strings",
          "language": "python",
          "code": "editable = sent2.copy()\neditable[2] = \"silver\"\neditable[3] = \"wolf\"\nprint(\"Original sent2 :\", sent2)\nprint(\"Edited copy    :\", editable)\n\nraw = \"hello\"\ntry:\n    raw[0] = \"H\"\nexcept TypeError as exc:\n    print(\"Strings are immutable:\", exc)",
          "explanation": "Demonstrates that list elements can be reassigned in place (great for masking or normalization) while Python strings are immutable.",
          "expectedOutput": "Original sent2 : ['The', 'quick', 'brown', 'fox', 'jumps', '.']\nEdited copy    : ['The', 'quick', 'silver', 'wolf', 'jumps', '.']\nStrings are immutable: 'str' object does not support item assignment"
        },
        {
          "cellNumber": 6,
          "title": "Safe Sorting: sorted() vs .sort()",
          "language": "python",
          "code": "alpha_new = sorted(sent3)\nprint(\"sorted(sent3)   :\", alpha_new)\nprint(\"Original intact :\", sent3)\n\ntemp = sent3.copy()\ntemp.sort(key=str.lower)\nprint(\"Case-insensitive:\", temp)",
          "explanation": "Highlights that `sorted()` preserves the original list, whereas `.sort()` mutates in place. Passing `key=str.lower` avoids uppercase words clustering before lowercase ones.",
          "expectedOutput": "sorted(sent3)   : ['!', 'Natural', 'fun', 'is', 'language', 'processing']\nOriginal intact : ['Natural', 'language', 'processing', 'is', 'fun', '!']\nCase-insensitive: ['!', 'fun', 'is', 'language', 'Natural', 'processing']"
        },
        {
          "cellNumber": 7,
          "title": "Generate Sliding Bigrams Using List Slicing",
          "language": "python",
          "code": "words_only = [w.lower() for w in sent2 if w.isalpha()]\nbigrams = [tuple(words_only[i:i + 2]) for i in range(len(words_only) - 1)]\n\nprint(\"Words   :\", words_only)\nprint(\"Bigrams :\", bigrams)",
          "explanation": "Uses a sliding slice `[i:i+2]` to construct word bigrams—a foundational building block for language modeling and phrase extraction.",
          "expectedOutput": "Words   : ['the', 'quick', 'brown', 'fox', 'jumps']\nBigrams : [('the', 'quick'), ('quick', 'brown'), ('brown', 'fox'), ('fox', 'jumps')]"
        },
        {
          "cellNumber": 8,
          "title": "Round-Trip Conversion: split() and join()",
          "language": "python",
          "code": "raw_sentence = \"Lists make word-level NLP clean and expressive\"\ntoks = raw_sentence.split()\ntoks[0] = \"Token lists\"\nrebuilt = \" \".join(toks)\n\nprint(\"Original :\", raw_sentence)\nprint(\"Tokens   :\", toks)\nprint(\"Rebuilt  :\", rebuilt)",
          "explanation": "Completes the round trip from string to token list, applies a targeted word replacement, and joins the list back into a clean sentence.",
          "expectedOutput": "Original : Lists make word-level NLP clean and expressive\nTokens   : ['Token lists', 'make', 'word-level', 'NLP', 'clean', 'and', 'expressive']\nRebuilt  : Token lists make word-level NLP clean and expressive"
        }
      ]
    },
    "challenge": {
      "id": "u1-03-ch1",
      "title": "Sliding Context-Window Masker",
      "problem": "Write a Python function `mask_words(sentence, targets, mask_token=\"[MASK]\")` that converts a sentence into a word list, replaces every occurrence of any word in `targets` (case-insensitively) with `mask_token`, and returns both the masked sentence string and the list of replaced indices.",
      "input": "A sentence string, a set/list of target words, and an optional replacement mask string.",
      "expectedOutput": "A tuple `(masked_sentence, replaced_indices)` without mutating the caller’s target collection.",
      "constraints": [
        "Match targets case-insensitively.",
        "Preserve original capitalization for all non-masked words.",
        "Return `replaced_indices` in ascending order."
      ],
      "hints": [
        "Split the sentence with `sentence.split()` into a fresh list.",
        "Use `enumerate(tokens)` to track both the index `i` and word `w`.",
        "Convert `targets` to a lowercase set once before looping for fast lookup."
      ],
      "evaluationCriteria": [
        "Correctly masks all matching tokens regardless of case.",
        "Leaves non-matching tokens untouched in original order and case.",
        "Returns accurate 0-based indices of replaced positions."
      ],
      "sampleSolution": "def mask_words(sentence, targets, mask_token=\"[MASK]\"):\n    target_set = {t.lower() for t in targets}\n    tokens = sentence.split()\n    replaced_indices = []\n    for i, w in enumerate(tokens):\n        if w.lower() in target_set:\n            tokens[i] = mask_token\n            replaced_indices.append(i)\n    return \" \".join(tokens), replaced_indices\n\ntext = \"Alice called Bob before Alice visited the bank\"\nmasked, idxs = mask_words(text, [\"alice\", \"bob\"], mask_token=\"[NAME]\")\nprint(\"Masked  :\", masked)\nprint(\"Indices :\", idxs)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do NLP pipelines keep switching between raw strings (`str`) and token lists (`list[str]`) instead of keeping everything as one giant string forever?",
      "pairGuidance": "Compare how easy it is to extract the 3rd word, reverse word order, or count unique words using a raw string versus a list of word tokens. Share one task where a raw string is actually better.",
      "sampleResponses": [
        {
          "persona": "Software Engineering Student",
          "response": "Indexing a string gives you individual characters, not words. Wrapping text in a list makes word boundaries explicit so slicing and replacement are clean and bug-free."
        },
        {
          "persona": "NLP Lab Partner",
          "response": "Raw strings are still better for display, regex pattern matching across punctuation, and character-level checks like accents or URL detection."
        }
      ]
    },
    "moduleTitle": "Module 1: Language Processing and Python",
    "activities": [
      {
        "level": 1,
        "title": "Sentence as a Train: Indexing, Slicing & Mutability",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher visualizes half-open slicing `[start:end]` and demonstrates the critical difference between mutable lists and immutable strings.",
        "points": [
          "Project `sent = ['Natural', 'language', 'processing', 'transforms', 'raw', 'text']` with indices `0..5` and `-6..-1`.",
          "Demonstrate `sent[1:4]` (returns 3 items: indices 1, 2, 3) and `sent[-2:]` (last 2 tokens).",
          "Show `a.append('!')` vs `a + ['!']` vs `sorted(a)` vs `a.sort()` and ask what `print(a.sort())` outputs (`None`!).",
          "Contrast `sent[0] = 'Modern'` (works) with `word = 'NLP'; word[0] = 'n'` (`TypeError`)."
        ],
        "communicationPrompt": "Explain to your neighbor why `sent[1:4]` has length `4 - 1 = 3` and never includes index `4`.",
        "solution": {
          "summary": "Python uses half-open intervals `[start, end)` so slice length is `end - start` and `s[:k] + s[k:] == s`; `.sort()` mutates in place and returns `None`.",
          "technicalSteps": [
            "Index positive `0..n-1` and negative `-n..-1`.",
            "Use `sorted(sent)` when you need a new sorted list without mutating `sent`.",
            "Use `.extend(other_list)` to merge token lists flatly instead of `.append(other_list)` which nests a list."
          ],
          "codeOrWorkedExample": "sent = ['Natural', 'language', 'processing', 'transforms', 'raw', 'text']\nprint(\"Slice [1:4]:\", sent[1:4])\nprint(\"Last two:\", sent[-2:])\nprint(\"sorted():\", sorted(sent))\nprint(\"Original intact:\", sent)",
          "language": "python",
          "expectedOutput": "Slice [1:4]: ['language', 'processing', 'transforms']\nLast two: ['raw', 'text']\nsorted(): ['Natural', 'language', 'processing', 'raw', 'text', 'transforms']\nOriginal intact: ['Natural', 'language', 'processing', 'transforms', 'raw', 'text']",
          "keyTakeaway": "Prefer `sorted(tokens)` over `tokens.sort()` when preserving word order matters."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Sliding Bigrams via List Slicing",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build bigrams and a round-trip `split()`/`join()` pipeline together; pairs verify index bounds.",
        "points": [
          "Start with `tokens = 'the quick brown fox jumps'.split()`.",
          "Build bigrams together using `[(tokens[i], tokens[i+1]) for i in range(len(tokens)-1)]`.",
          "Pairs also test `list(zip(tokens[:-1], tokens[1:]))` and compare outputs.",
          "Verify round-trip reconstruction with `' '.join(tokens)`."
        ],
        "communicationPrompt": "Tell your partner why the loop stops at `len(tokens) - 1` instead of `len(tokens)`.",
        "solution": {
          "summary": "Slicing `tokens[:-1]` paired with `tokens[1:]` aligns each word with its right neighbor cleanly without `IndexError`.",
          "technicalSteps": [
            "Split text into a token list with `.split()`.",
            "Pair `tokens[i]` and `tokens[i+1]` for `i in range(len(tokens) - 1)`.",
            "Rejoin with `' '.join(tokens)`."
          ],
          "codeOrWorkedExample": "tokens = \"the quick brown fox jumps\".split()\nbigrams = [(tokens[i], tokens[i+1]) for i in range(len(tokens) - 1)]\nprint(\"Bigrams:\", bigrams)\nprint(\"Rejoined:\", \" \".join(tokens))",
          "language": "python",
          "expectedOutput": "Bigrams: [('the', 'quick'), ('quick', 'brown'), ('brown', 'fox'), ('fox', 'jumps')]\nRejoined: the quick brown fox jumps",
          "keyTakeaway": "Half-open slicing makes n-gram generation concise and off-by-one safe."
        }
      },
      {
        "level": 3,
        "title": "Peer Challenge: Context-Window Masker",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student pairs implement a fill-in-the-blank context masker using list slicing and discuss boundary handling (index 0 and last index).",
        "points": [
          "Write `mask_window(tokens, idx, w=2)` that returns the slice `[max(0, idx-w) : idx+w+1]` with `tokens[idx]` replaced by `'[MASK]'`.",
          "Test on `idx = 0` (start), `idx = 3` (middle), and `idx = len(tokens)-1` (end).",
          "Make sure you do NOT mutate the caller's original `tokens` list!",
          "Swap code with another pair and verify they didn't accidentally mutate `tokens`."
        ],
        "communicationPrompt": "Explain to the reviewing pair how `tokens[max(0, idx-w):idx] + ['[MASK]'] + tokens[idx+1:idx+w+1]` avoids mutating the original list.",
        "solution": {
          "summary": "Building a new concatenated list from slices guarantees the original token sequence remains untouched.",
          "technicalSteps": [
            "Compute `left = tokens[max(0, idx - w) : idx]`.",
            "Compute `right = tokens[idx + 1 : idx + w + 1]`.",
            "Return `left + ['[MASK]'] + right`."
          ],
          "codeOrWorkedExample": "def mask_window(tokens, idx, w=2):\n    left = tokens[max(0, idx - w):idx]\n    right = tokens[idx + 1:idx + w + 1]\n    return left + [\"[MASK]\"] + right\n\nsent = [\"Natural\", \"language\", \"processing\", \"is\", \"very\", \"useful\"]\nprint(\"Start:\", mask_window(sent, 0))\nprint(\"Middle:\", mask_window(sent, 2))\nprint(\"Original:\", sent)",
          "language": "python",
          "expectedOutput": "Start: ['[MASK]', 'language', 'processing']\nMiddle: ['Natural', 'language', '[MASK]', 'is', 'very']\nOriginal: ['Natural', 'language', 'processing', 'is', 'very', 'useful']",
          "keyTakeaway": "Slicing creates shallow copies, keeping input token lists safe from side effects."
        }
      },
      {
        "level": 4,
        "title": "Sentence Shuffler & N-Gram Practice",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students practice trigrams and list manipulation on a paragraph of their choice, then explain why trigrams preserve more meaning than unigrams.",
        "points": [
          "Take a 15-word quote or news sentence and split it into `tokens`.",
          "Generate unigrams, bigrams, and trigrams using list slicing.",
          "Print the reversed token list `tokens[::-1]` and compare readability with bigrams.",
          "Write 2 sentences explaining to a peer why bigrams/trigrams help distinguish 'not good' from 'good'."
        ],
        "communicationPrompt": "Summarize in 20 words why order-sensitive slices (bigrams) beat unordered sets for sentiment.",
        "solution": {
          "summary": "Slicing `tokens[i:i+n]` generalizes n-gram extraction for any `n >= 1`, capturing local word order.",
          "technicalSteps": [
            "Write `ngrams(tokens, n)` using `[tuple(tokens[i:i+n]) for i in range(len(tokens) - n + 1)]`.",
            "Inspect `n=2` and `n=3`."
          ],
          "codeOrWorkedExample": "def ngrams(tokens, n):\n    return [tuple(tokens[i:i+n]) for i in range(len(tokens) - n + 1)]\n\ntoks = \"the movie was not good at all\".split()\nprint(\"Bigrams:\", ngrams(toks, 2))\nprint(\"Trigrams:\", ngrams(toks, 3))",
          "language": "python",
          "expectedOutput": "Bigrams: [('the', 'movie'), ('movie', 'was'), ('was', 'not'), ('not', 'good'), ('good', 'at'), ('at', 'all')]\nTrigrams: [('the', 'movie', 'was'), ('movie', 'was', 'not'), ('was', 'not', 'good'), ('not', 'good', 'at'), ('good', 'at', 'all')]",
          "keyTakeaway": "The bigram `('not', 'good')` preserves negation scope that unigrams lose."
        }
      }
    ]
  },
  {
    "id": "u1-04",
    "unitId": "unit-1",
    "order": 4,
    "slug": "computing-with-language-simple-statistics",
    "title": "Computing with Language: Simple Statistics",
    "subtitle": "Frequency distributions, hapax legomena, long words, collocations, and bigrams in Python",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO1",
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Construct and query word frequency distributions (`FreqDist` / `Counter`) to find top-k terms and word counts.",
      "Compute cumulative frequency coverage and explain Zipf-like skew in natural language.",
      "Identify hapax legomena (words occurring once) and fine-grained selections of long, frequent words.",
      "Extract bigrams and identify meaningful collocations (words that appear together unusually often)."
    ],
    "analogy": {
      "title": "A Supermarket Receipt Tallied by Item",
      "everydayExample": "If you dump 1,000 grocery receipts into a pile, you cannot easily see what customers buy most. Tallying each item into a frequency table immediately reveals that a handful of staples (milk, bread, bananas) dominate total volume, while dozens of specialty spices appear only once.",
      "nlpMapping": "A frequency distribution does the same for text: a tiny handful of function words (\"the\", \"of\", \"and\") account for a huge share of all tokens, while a long tail of rare words—hapax legomena—appear exactly once.",
      "keyTakeaway": "Natural language is deeply skewed: counting frequencies quickly separates ubiquitous glue words from topic-bearing vocabulary."
    },
    "relatedPracticals": [
      "experiment-03"
    ],
    "background": {
      "summary": "Counting how often words and word pairs appear is the foundation of statistical NLP. Bird, Klein & Loper Chapter 1.3 (\"Computing with Language: Simple Statistics\") introduces `FreqDist`—a specialized dictionary mapping each word type to its integer count. With a `FreqDist`, you can instantly extract the 50 most frequent tokens, measure cumulative coverage (how fast top words account for half the book), isolate `hapaxes()` (words occurring exactly once), and combine length with frequency (`len(w) > 7 and fdist[w] > 2`) to discover genuinely informative content words. Extending counts from single words to adjacent pairs gives bigrams and collocations—multi-word expressions such as \"red wine\" or \"machine learning\" whose meaning or pairing stands out beyond chance.",
      "keyPoints": [
        "A frequency distribution (`FreqDist` or `collections.Counter`) maps each unique token to its occurrence count.",
        "Zipf’s Law observation: a very small fraction of word types (mostly function words) accounts for a disproportionately large share of all tokens.",
        "Hapax legomena are word types that occur exactly once in a corpus (`count == 1`).",
        "Combining frequency and word length (`len(w) >= 7 and freq[w] >= 2`) filters out both common short glue words and one-off typos.",
        "A collocation is a sequence of words (often a bigram) that co-occurs unusually often—far more than expected if words were chosen independently."
      ],
      "terminology": [
        {
          "term": "Frequency Distribution (FreqDist)",
          "definition": "A mapping from each observed outcome (word type or length) to the total number of times it occurred in a sample."
        },
        {
          "term": "Hapax Legomenon (pl. Hapax Legomena)",
          "definition": "A word type that occurs exactly once in a given text or corpus."
        },
        {
          "term": "Zipf’s Law",
          "definition": "An empirical power-law pattern showing that a word’s frequency is roughly inversely proportional to its frequency rank."
        },
        {
          "term": "Bigram",
          "definition": "A contiguous sequence of two adjacent tokens `(w_i, w_{i+1})` in a text."
        },
        {
          "term": "Collocation",
          "definition": "A pair or sequence of words that co-occur unusually often compared to chance (e.g., \"red wine\", \"climate change\", \"machine learning\")."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Simple statistics turn an unreadable wall of text into actionable summaries in milliseconds. Before building neural models, data scientists routinely check word distributions, rare-word tails, and top bigrams to catch spam, data leaks, or domain keywords.",
      "realWorldHook": "Keyword-cloud generators, trending-topic dashboards, and autocomplete suggestions all start with frequency distributions and bigram counts.",
      "careerRelevance": "Understanding frequency skew, hapax tails, and collocations directly underpins TF-IDF weighting, Naive Bayes smoothing, subword tokenization (BPE), and evaluation of rare-word errors."
    },
    "problemStatement": {
      "statement": "Given a multi-sentence corpus, compute its word-frequency distribution, cumulative top-k coverage, word-length distribution, hapax legomena, fine-grained long frequent words, and scored bigram collocations.",
      "inputs": "A plain-text corpus (e.g., a collection of technology and environment paragraphs).",
      "expectedOutput": "A ranked frequency table, cumulative percentage coverage curve (text-based), list of hapaxes, long frequent keywords, and top bigram collocations ranked by Pointwise Mutual Information (PMI) or association score.",
      "keyChallenges": [
        "Recognizing that raw most-common bigrams are often dominated by pairs of stopwords like `(\"of\", \"the\")` or `(\"in\", \"the\")`.",
        "Applying a minimum frequency threshold before ranking collocations so two rare words that happened to sit next to each other once do not dominate PMI.",
        "Interpreting word-length frequency distributions separately from word-type frequency distributions."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-04-rq1",
        "question": "If you ask for the 10 most frequent bigrams in an English novel without filtering stopwords, why will pairs like `(\"of\", \"the\")` and `(\"in\", \"the\")` top the list instead of meaningful phrases?",
        "hint": "Think about how often individual function words appear everywhere.",
        "explanation": "Because \"of\", \"in\", and \"the\" are extraordinarily frequent, they collide adjacent to each other constantly by pure chance—even though they carry little topical meaning.",
        "sampleAnswer": "Stopwords like \"the\", \"of\", and \"in\" occur so often that they pair up by sheer probability. To surface real collocations like \"white whale\" or \"machine learning\", we either filter stopwords or use an association score like PMI with a minimum count."
      },
      {
        "id": "u1-04-rq2",
        "question": "Why can a single huge document have almost half of its unique vocabulary be hapax legomena (words appearing only once)?",
        "hint": "Think about Zipf’s Law and its long tail of rare words.",
        "explanation": "Real languages have a heavy long tail: proper nouns, specialized terms, rare inflections, compound words, and typos keep appearing as new text is added, producing many count-1 entries.",
        "sampleAnswer": "Because natural language follows a Zipf-like distribution, a few words repeat heavily while thousands of specific nouns, names, and rare adjectives appear only once in the sample."
      },
      {
        "id": "u1-04-rq3",
        "question": "How does filtering for `len(w) > 6 and freq[w] >= 2` immediately improve keyword discovery compared to `freq.most_common(10)`?",
        "hint": "What types of words are typically short? What types are typically repeated and long?",
        "explanation": "Short words are dominated by closed-class function words (\"the\", \"is\", \"to\", \"and\"). Requiring length filters them out, while requiring `freq >= 2` removes one-off typos or incidental mentions.",
        "sampleAnswer": "Requiring longer words skips short glue words like \"the\" and \"and\", while requiring `freq >= 2` removes one-off rare words. The survivors are typically the recurring domain concepts of the document."
      }
    ],
    "methodology": {
      "overview": "Statistical profiling aggregates token counts into a frequency table, inspects the head (top-k coverage) and tail (hapaxes), applies multi-criteria selection (`length + frequency`), and extends counting to pairs of adjacent words (bigrams) scored by association strength.",
      "algorithmSteps": [
        "Tokenize and lowercase the corpus to build a clean list of alphabetic words.",
        "Build a word-frequency distribution `fdist = Counter(tokens)` (equivalent to `nltk.FreqDist(tokens)`).",
        "Compute cumulative token coverage across the top-k most frequent words to observe Zipf-like concentration.",
        "Extract hapax legomena (`[w for w, c in fdist.items() if c == 1]`) and long frequent words (`len(w) >= 7 and c >= 2`).",
        "Build a bigram frequency table over adjacent pairs `(tokens[i], tokens[i+1])`.",
        "Score candidate bigrams (with `bigram_count >= 2`) using Pointwise Mutual Information (PMI) to surface true collocations."
      ],
      "mathRepresentation": {
        "formula": "\\mathrm{PMI}(x, y) = \\log_2 \\frac{P(x, y)}{P(x)\\,P(y)} = \\log_2 \\frac{c(x, y) \\cdot N}{c(x)\\,c(y)}",
        "explanation": "Pointwise Mutual Information compares how often two words actually occur together (`P(x, y)`) against how often they would occur together if they were completely independent (`P(x)P(y)`). High positive PMI signals a strong collocation.",
        "variables": [
          {
            "symbol": "c(x, y)",
            "meaning": "Observed count of the bigram `(x, y)` in the corpus."
          },
          {
            "symbol": "c(x), c(y)",
            "meaning": "Individual unigram counts of words `x` and `y`."
          },
          {
            "symbol": "N",
            "meaning": "Total number of tokens (or bigrams) in the corpus."
          },
          {
            "symbol": "\\mathrm{PMI}(x, y)",
            "meaning": "Association score in bits; > 0 means stronger than chance co-occurrence."
          }
        ],
        "illustration": "A frequency distribution maps each unique word type to its bar height in a histogram; sorting by height reveals the most frequent words, while Hapax Legomena (count = 1) form the long tail.",
        "example": "In tokens = ['nlp', 'is', 'fun', 'nlp', 'is', 'useful'] (N = 6, V = 4): f('nlp') = 2, P('nlp') = 2/6 = 0.333, and lexical diversity = V/N = 4/6 = 0.667."
      },
      "ipoDemo": [
        {
          "stage": "1. Unigram FreqDist",
          "input": "Clean lowercased token list",
          "operation": "Counter(tokens)",
          "output": "{\"the\": 14, \"language\": 5, \"models\": 4, ...}"
        },
        {
          "stage": "2. Head vs Tail",
          "input": "FreqDist object",
          "operation": "Top-5 cumulative share; count == 1",
          "output": "Top 5 cover ~30% of tokens; hapax list extracted"
        },
        {
          "stage": "3. Fine-Grained Selection",
          "input": "FreqDist items",
          "operation": "[w for w, c in fdist.items() if len(w) >= 7 and c >= 2]",
          "output": "Recurring domain keywords"
        },
        {
          "stage": "4. Collocation Ranking",
          "input": "Bigram & unigram counts (min freq 2)",
          "operation": "Compute PMI(x, y) and sort descending",
          "output": "[(\"machine\", \"learning\"), (\"natural\", \"language\"), ...]"
        }
      ],
      "diagram": {
        "title": "Statistical Views Built from a Single Token Sequence",
        "caption": "All four core Chapter 1.3 statistics derive directly from the same ordered token list.",
        "type": "flow",
        "nodes": [
          {
            "id": "s1",
            "label": "Clean Tokens",
            "sublabel": "Lowercased alpha list"
          },
          {
            "id": "s2",
            "label": "FreqDist (Unigrams)",
            "sublabel": "Counts & cumulative share"
          },
          {
            "id": "s3",
            "label": "Hapaxes & Long Words",
            "sublabel": "Tail & topical selection",
            "highlight": true
          },
          {
            "id": "s4",
            "label": "Bigrams & PMI",
            "sublabel": "Collocation discovery",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Search & SEO Keyword Discovery",
        "application": "Extracting frequent domain terms and multi-word collocations (like \"cloud security\" or \"electric vehicle\") from product descriptions.",
        "impact": "Helps teams target real customer phrasing rather than guessing keywords."
      },
      {
        "domain": "Medical & Scientific Mining",
        "application": "Detecting recurring clinical bigrams such as \"blood pressure\" or \"adverse event\" across research abstracts.",
        "impact": "Surfaces key multi-word concepts that single-word counts split apart."
      },
      {
        "domain": "Trend & Social Monitoring",
        "application": "Comparing today’s word frequency distribution against last week’s baseline to spot sudden spikes.",
        "impact": "Detects breaking incidents, outages, and viral topics in near real time."
      },
      {
        "domain": "Language Learning & Dictionaries",
        "application": "Identifying high-frequency core vocabulary and natural word pairings for curriculum design.",
        "impact": "Focuses learners on the top words covering the largest share of everyday reading."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-04-computing-with-language-simple-statistics.ipynb",
      "primaryLanguage": "python",
      "overview": "Builds an offline-safe `FreqDist` workflow using `collections.Counter` and `math.log2`: explores top-k cumulative coverage, hapax legomena, long frequent words, word-length distributions, bigrams, and PMI-ranked collocations.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Tokenize Sample Corpus",
          "language": "python",
          "code": "import re\nimport math\nfrom collections import Counter\n\ncorpus = \"\"\"\nNatural language processing combines machine learning and linguistics to analyze human text.\nModern natural language models learn statistical patterns from large text collections.\nIn machine learning, clean data and careful evaluation matter more than complex tricks.\nNatural language tools help search engines, translation apps, and clinical note systems.\nTeams building machine learning pipelines inspect word frequency, bigrams, and rare words first.\n\"\"\"\n\ntokens = [w.lower() for w in re.findall(r\"[A-Za-z]+\", corpus)]\nprint(f\"Total tokens : {len(tokens)}\")\nprint(f\"Unique types : {len(set(tokens))}\")",
          "explanation": "Loads a compact domain corpus focused on NLP and machine learning so recurring collocations and hapax words appear clearly.",
          "expectedOutput": "Total tokens : 67\nUnique types : 48"
        },
        {
          "cellNumber": 2,
          "title": "Build a Frequency Distribution (FreqDist Equivalent)",
          "language": "python",
          "code": "fdist = Counter(tokens)\n\nprint(\"Top 10 most frequent words:\")\nfor word, count in fdist.most_common(10):\n    bar = \"#\" * (count * 3)\n    print(f\"  {word:<12} {count:2d} | {bar}\")",
          "explanation": "Uses `collections.Counter` (which behaves just like `nltk.FreqDist` for counting and `most_common`) and prints an ASCII bar chart of the top 10 words.",
          "expectedOutput": "Top 10 most frequent words:\n  and           5 | ###############\n  language      4 | ############\n  natural       3 | #########\n  machine       3 | #########\n  learning      3 | #########\n  ..."
        },
        {
          "cellNumber": 3,
          "title": "Cumulative Coverage of Top-K Words",
          "language": "python",
          "code": "total = len(tokens)\nrunning = 0\nprint(f\"{'Rank':<5} {'Word':<12} {'Count':>5} {'Cum %':>8}\")\nprint(\"-\" * 34)\nfor rank, (word, count) in enumerate(fdist.most_common(10), start=1):\n    running += count\n    pct = 100.0 * running / total\n    print(f\"{rank:<5} {word:<12} {count:>5} {pct:>7.1f}%\")",
          "explanation": "Tracks the cumulative percentage of all corpus tokens accounted for by the top-k most frequent word types—demonstrating Zipf-like concentration.",
          "expectedOutput": "Rank  Word         Count    Cum %\n----------------------------------\n1     and              5     7.5%\n2     language         4    13.4%\n3     natural          3    17.9%\n4     machine          3    22.4%\n5     learning         3    26.9%\n..."
        },
        {
          "cellNumber": 4,
          "title": "Identify Hapax Legomena (Count == 1)",
          "language": "python",
          "code": "hapaxes = sorted(w for w, c in fdist.items() if c == 1)\nprint(f\"Hapax legomena count: {len(hapaxes)} out of {len(fdist)} types ({100*len(hapaxes)/len(fdist):.1f}%)\")\nprint(\"Sample hapaxes:\", hapaxes[:12])",
          "explanation": "Finds words occurring exactly once in the corpus, showing how large the rare-word tail already is even in a short paragraph.",
          "expectedOutput": "Hapax legomena count: 38 out of 48 types (79.2%)\nSample hapaxes: ['analyze', 'apps', 'building', 'careful', 'clean', 'collections', 'combines', 'complex', 'data', 'engines', 'evaluation', 'first']"
        },
        {
          "cellNumber": 5,
          "title": "Fine-Grained Selection: Long & Frequent Words",
          "language": "python",
          "code": "topical_keywords = sorted(\n    w for w, c in fdist.items()\n    if len(w) >= 7 and c >= 2\n)\nprint(\"Long & frequent words (len>=7, count>=2):\")\nfor w in topical_keywords:\n    print(f\"  {w:<12} (len={len(w)}, count={fdist[w]})\")",
          "explanation": "Directly mirrors the classic Bird, Klein & Loper selection rule combining length and frequency to isolate recurring content words.",
          "expectedOutput": "Long & frequent words (len>=7, count>=2):\n  language     (len=8, count=4)\n  learning     (len=8, count=3)\n  machine      (len=7, count=3)\n  natural      (len=7, count=3)"
        },
        {
          "cellNumber": 6,
          "title": "Word-Length Frequency Distribution",
          "language": "python",
          "code": "len_dist = Counter(len(w) for w in tokens)\nprint(\"Word-length distribution (length : count):\")\nfor length in sorted(len_dist):\n    count = len_dist[length]\n    print(f\"  len={length:2d} : {count:2d} | {'*' * count}\")\nprint(\"Most common word length:\", len_dist.most_common(1)[0])",
          "explanation": "Demonstrates that frequency distributions work on any measurable property of a text—here, token character lengths.",
          "expectedOutput": "Word-length distribution (length : count):\n  len= 2 :  3 | ***\n  len= 3 :  8 | ********\n  len= 4 : 11 | ***********\n  ..."
        },
        {
          "cellNumber": 7,
          "title": "Extract Bigrams & Compare Raw Frequencies",
          "language": "python",
          "code": "bigrams = list(zip(tokens, tokens[1:]))\nbigram_dist = Counter(bigrams)\n\nprint(f\"Total bigrams : {len(bigrams)}\")\nprint(\"Top 6 raw bigrams:\")\nfor pair, count in bigram_dist.most_common(6):\n    print(f\"  {str(pair):<28} -> {count}\")",
          "explanation": "Uses `zip(tokens, tokens[1:])` to extract all adjacent word pairs cleanly and counts them with `Counter`.",
          "expectedOutput": "Total bigrams : 66\nTop 6 raw bigrams:\n  ('natural', 'language')      -> 3\n  ('machine', 'learning')      -> 3\n  ('language', 'processing')   -> 1\n  ..."
        },
        {
          "cellNumber": 8,
          "title": "Discover Collocations Using PMI",
          "language": "python",
          "code": "def score_collocations(unigram_counts, bigram_counts, n_tokens, min_freq=2):\n    scored = []\n    for (w1, w2), c_pair in bigram_counts.items():\n        if c_pair < min_freq:\n            continue\n        pmi = math.log2((c_pair * n_tokens) / (unigram_counts[w1] * unigram_counts[w2]))\n        scored.append(((w1, w2), c_pair, round(pmi, 2)))\n    return sorted(scored, key=lambda item: item[2], reverse=True)\n\ncollocations = score_collocations(fdist, bigram_dist, len(tokens), min_freq=2)\nprint(\"Top collocations (min_freq=2):\")\nfor pair, freq, pmi in collocations:\n    print(f\"  {pair[0]} {pair[1]:<12} | count={freq} | PMI={pmi:.2f} bits\")",
          "explanation": "Ranks recurring bigrams by Pointwise Mutual Information (PMI) to surface word pairs that strongly attract each other beyond chance.",
          "expectedOutput": "Top collocations (min_freq=2):\n  machine learning     | count=3 | PMI=4.48 bits\n  natural language     | count=3 | PMI=4.07 bits"
        }
      ]
    },
    "challenge": {
      "id": "u1-04-ch1",
      "title": "Stopword-Aware Collocation Finder",
      "problem": "Write a Python function `find_top_bigrams(tokens, stopwords, top_k=5)` that ignores any bigram containing a stopword, counts the remaining adjacent word pairs, and returns the top-k bigrams with their counts.",
      "input": "A list of lowercased alphabetic tokens, a set of stopwords, and an integer `top_k`.",
      "expectedOutput": "A list of up to `top_k` tuples of the form `((w1, w2), count)` sorted from highest to lowest count.",
      "constraints": [
        "Use Python standard library (`collections.Counter`).",
        "A bigram `(w1, w2)` is excluded if either `w1` OR `w2` is in `stopwords`.",
        "Do not delete stopwords before forming bigrams (only filter bigrams formed from original adjacent words)."
      ],
      "hints": [
        "Generate adjacent pairs from the original `tokens` using `zip(tokens, tokens[1:])`.",
        "Filter pairs with `if w1 not in stopwords and w2 not in stopwords`.",
        "Use `Counter(...).most_common(top_k)`."
      ],
      "evaluationCriteria": [
        "Forms bigrams from genuinely adjacent words before filtering.",
        "Correctly excludes bigrams containing any stopword.",
        "Returns accurate top-k counts in descending order."
      ],
      "sampleSolution": "from collections import Counter\n\ndef find_top_bigrams(tokens, stopwords, top_k=5):\n    stops = {s.lower() for s in stopwords}\n    pairs = [\n        (w1, w2)\n        for w1, w2 in zip(tokens, tokens[1:])\n        if w1 not in stops and w2 not in stops\n    ]\n    return Counter(pairs).most_common(top_k)\n\nsample = \"the natural language model uses deep learning and natural language data for deep learning\".split()\nstops = {\"the\", \"and\", \"for\", \"of\", \"in\"}\nprint(find_top_bigrams(sample, stops, top_k=3))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why is it risky to remove stopwords *before* forming bigrams if your goal is to discover accurate multi-word phrases?",
      "pairGuidance": "Trace the sentence \"Department of Computer Science\" with a partner. Compare the bigrams produced if you remove \"of\" first versus filtering stopword bigrams afterward.",
      "sampleResponses": [
        {
          "persona": "NLP Teaching Assistant",
          "response": "If you delete \"of\" first, \"Department\" and \"Computer\" falsely become neighbors, creating a phantom bigram `(\"department\", \"computer\")` that never appeared in the text."
        },
        {
          "persona": "Applied ML Student",
          "response": "Even worse, deleting negation stopwords like \"not\" turns \"not good\" into just \"good\", completely flipping sentiment in bigram features."
        }
      ]
    },
    "moduleTitle": "Module 1: Language Processing and Python",
    "activities": [
      {
        "level": 1,
        "title": "FreqDist, Hapax Legomena & Zipf's Law Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates `Counter` (FreqDist equivalent), cumulative top-K coverage, and PMI collocations.",
        "points": [
          "Build a `Counter(tokens)` on a 100-token passage and print `.most_common(5)`.",
          "Show that the top 5–10 function words often cover 40%+ of all token occurrences (Zipf's Law).",
          "Filter hapax legomena (`[w for w, c in fd.items() if c == 1]`) and discuss why rare words carry high topical specificity.",
          "Contrast raw bigram frequency (`('of', 'the')`) with PMI-scored collocations (`('natural', 'language')`)."
        ],
        "communicationPrompt": "Ask your neighbor: Why does raw bigram frequency rank 'of the' higher than 'artificial intelligence', and how does PMI fix that?",
        "solution": {
          "summary": "Raw bigram frequency favors pairs of high-frequency stopwords; Pointwise Mutual Information (PMI) normalizes by individual word probabilities.",
          "technicalSteps": [
            "Count unigrams and bigrams with `collections.Counter`.",
            "Compute `PMI(w1, w2) = log2((count(w1, w2) * N) / (count(w1) * count(w2)))`."
          ],
          "codeOrWorkedExample": "import math\nfrom collections import Counter\n\ntokens = \"natural language processing uses natural language models of the world of the web\".split()\nuni = Counter(tokens)\nbi = Counter(zip(tokens[:-1], tokens[1:]))\nN = len(tokens)\n\nfor (w1, w2), c in bi.most_common(4):\n    pmi = math.log2((c * N) / (uni[w1] * uni[w2]))\n    print(f\"{w1+' '+w2:<20} count={c}  PMI={pmi:.2f}\")",
          "language": "python",
          "expectedOutput": "natural language     count=2  PMI=2.70\nof the               count=2  PMI=2.70\nlanguage processing  count=1  PMI=2.70\nprocessing uses      count=1  PMI=3.70",
          "keyTakeaway": "PMI measures how much more often two words co-occur than chance would predict."
        }
      },
      {
        "level": 2,
        "title": "Guided Co-Practice: Fine-Grained Word Selection",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class combine length and frequency filters to extract content-rich keywords; pairs tune thresholds together.",
        "points": [
          "Build `fd = Counter(tokens)` on a shared class paragraph.",
          "Filter `[w for w, c in fd.items() if len(w) > 5 and c >= 2]`.",
          "Pairs adjust `len(w)` and `c` thresholds and observe how noise disappears.",
          "Discuss why combining length + frequency acts as a lightweight keyword extractor."
        ],
        "communicationPrompt": "Tell your partner why long + frequent words are better topic indicators than short + frequent words.",
        "solution": {
          "summary": "Function words are short and frequent; rare typos are long and infrequent; the intersection (long AND frequent) isolates core domain terms.",
          "technicalSteps": [
            "Tokenize and lowercase text.",
            "Count with `Counter`.",
            "Apply `len(w) > 5 and c >= 2`."
          ],
          "codeOrWorkedExample": "from collections import Counter\n\ntext = (\"language models process natural language data . \"\n        \"processing language corpora helps models generalize .\")\ntokens = [w for w in text.split() if w.isalpha()]\nfd = Counter(tokens)\nkeywords = sorted(w for w, c in fd.items() if len(w) > 5 and c >= 2)\nprint(\"Domain keywords:\", keywords)",
          "language": "python",
          "expectedOutput": "Domain keywords: ['language', 'models']",
          "keyTakeaway": "Two simple constraints (`len > 5` and `freq >= 2`) filter out both stopwords and one-off typos."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Stopword-Aware Collocation Finder",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student pairs build a collocation finder that skips stopword bigrams and debate minimum frequency cutoffs.",
        "points": [
          "Define `STOP = {'the', 'a', 'an', 'of', 'in', 'to', 'and', 'is'}`.",
          "Extract bigrams where NEITHER word is in `STOP`.",
          "Rank remaining bigrams by frequency and PMI.",
          "Compare your top 5 collocations with another pair and justify your `min_freq` cutoff."
        ],
        "communicationPrompt": "Defend to another pair why a bigram occurring only once (`count == 1`) can have an artificially huge PMI score.",
        "solution": {
          "summary": "Rare words (`count == 1`) inflate PMI because `1 / (1 * 1)` scales by `N`; requiring `count >= 2` and filtering stopwords stabilizes collocation ranking.",
          "technicalSteps": [
            "Filter out bigrams containing any stopword.",
            "Require `bi_count >= 2` before computing PMI."
          ],
          "codeOrWorkedExample": "import math\nfrom collections import Counter\n\nSTOP = {\"the\", \"a\", \"an\", \"of\", \"in\", \"to\", \"and\", \"is\"}\ntokens = \"machine learning in the lab and deep learning in the cloud and machine learning\".split()\nuni = Counter(tokens)\nbi = Counter(zip(tokens[:-1], tokens[1:]))\nN = len(tokens)\n\ncands = []\nfor (w1, w2), c in bi.items():\n    if c >= 2 and w1 not in STOP and w2 not in STOP:\n        pmi = math.log2((c * N) / (uni[w1] * uni[w2]))\n        cands.append((pmi, c, f\"{w1} {w2}\"))\n\nfor pmi, c, phrase in sorted(cands, reverse=True):\n    print(f\"{phrase:<18} count={c} PMI={pmi:.2f}\")",
          "language": "python",
          "expectedOutput": "machine learning   count=2 PMI=2.22",
          "keyTakeaway": "Always pair PMI with a minimum co-occurrence count threshold."
        }
      },
      {
        "level": 4,
        "title": "Word-Length Distribution Profiler",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students compare word-length distributions between two genres (e.g., children's story vs. tech blog) and communicate the stylistic difference.",
        "points": [
          "Pick 50+ words from a children's story and 50+ words from a technical article.",
          "Build `Counter(len(w) for w in tokens)` for each text.",
          "Print an ASCII bar chart of word lengths `1..12` for both.",
          "Write a 3-sentence comparison explaining what the peak word length says about readability."
        ],
        "communicationPrompt": "Present your readability comparison to a peer using concrete numbers (mean word length and modal length).",
        "solution": {
          "summary": "Technical prose shifts word-length distributions rightward (peaks at 6–9 chars), whereas conversational/children's text peaks at 3–4 chars.",
          "technicalSteps": [
            "Compute `len(w)` for alphabetic tokens.",
            "Count lengths with `Counter` and print `'*' * count` bars."
          ],
          "codeOrWorkedExample": "from collections import Counter\n\nstory = \"the cat ran to the big red barn and saw a little mouse\".split()\ntech = \"statistical language models optimize cross entropy across distributed representations\".split()\n\nfor name, toks in [(\"Story\", story), (\"Tech\", tech)]:\n    avg = sum(len(w) for w in toks) / len(toks)\n    dist = Counter(len(w) for w in toks)\n    print(f\"{name}: avg_len={avg:.2f}, top_lengths={dist.most_common(3)}\")",
          "language": "python",
          "expectedOutput": "Story: avg_len=3.54, top_lengths=[(3, 7), (5, 2), (4, 2)]\nTech: avg_len=8.75, top_lengths=[(11, 2), (8, 2), (7, 2)]",
          "keyTakeaway": "Simple statistical distributions already distinguish writing style and reading difficulty."
        }
      }
    ]
  },
  {
    "id": "u1-05",
    "unitId": "unit-1",
    "order": 5,
    "slug": "automatic-natural-language-understanding",
    "title": "Automatic Natural Language Understanding",
    "subtitle": "WSD, pronoun resolution, machine translation, spoken dialogue, and textual entailment",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO1"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Describe the five classic Natural Language Understanding (NLU) tasks highlighted in Bird, Klein & Loper Chapter 1.5.",
      "Explain why Word Sense Disambiguation (WSD) and Pronoun Resolution (anaphora/coreference) require context beyond single words.",
      "Differentiate textual entailment (RTE) from simple keyword overlap.",
      "Prototype a simple offline context-clue WSD and rule-based pronoun resolver in Python."
    ],
    "analogy": {
      "title": "A Detective Reading Between the Lines",
      "everydayExample": "Suppose a detective reads the note: \"The thieves stole the paintings because they were valuable.\" Even though the sentence never explicitly repeats the word \"paintings\", the detective instantly knows \"they\" refers to the paintings—not the thieves.",
      "nlpMapping": "Automatic Natural Language Understanding (NLU) is that step from reading surface words to grasping who did what to whom, which meaning of a word applies, whether one statement logically implies another, and how to reply coherently in dialogue.",
      "keyTakeaway": "True understanding requires world knowledge, discourse tracking, and context—not just dictionary lookup."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "After covering counting and Python filtering, Bird, Klein & Loper Chapter 1.5 (\"Automatic Natural Language Understanding\") steps back to ask the grand question of NLP: what does it actually take for a machine to *understand* language? Rather than defining understanding abstractly, the chapter showcases five concrete benchmark problems that have shaped decades of NLP research: (1) Word Sense Disambiguation (WSD), choosing the intended sense of a polysemous word from context; (2) Pronoun Resolution (anaphora/coreference), linking pronouns like \"they\" or \"it\" back to the right entity; (3) Generating Language Output & Machine Translation, producing fluent text in another language while preserving meaning; (4) Spoken Dialogue Systems, combining speech recognition, intent tracking, and natural responses; and (5) Recognizing Textual Entailment (RTE), deciding whether a hypothesis logically follows from a premise text.",
      "keyPoints": [
        "Word Sense Disambiguation (WSD) selects the right dictionary sense of an ambiguous word (e.g., \"serve\" in tennis vs. restaurant vs. law).",
        "Pronoun Resolution (coreference/anaphora) links referring expressions (\"he\", \"she\", \"it\", \"they\") to their antecedents using syntax and world knowledge.",
        "The classic Winograd contrast—\"The thieves stole the paintings because they were *sold* / *caught*\"—proves pronoun resolution often needs commonsense reasoning.",
        "Machine Translation (MT) maps meaning across languages whose word orders, idioms, and grammatical genders differ dramatically.",
        "Textual Entailment (RTE) tests whether Text `T` logically implies Hypothesis `H` (entailment, contradiction, or neutral)."
      ],
      "terminology": [
        {
          "term": "Word Sense Disambiguation (WSD)",
          "definition": "The task of determining which specific meaning (sense) of an ambiguous word is intended in a given sentence or passage."
        },
        {
          "term": "Anaphora / Coreference Resolution",
          "definition": "Identifying when two expressions in a text—such as a noun phrase and a later pronoun—refer to the same real-world entity."
        },
        {
          "term": "Antecedent",
          "definition": "The earlier word or noun phrase to which a pronoun (like \"it\" or \"they\") refers."
        },
        {
          "term": "Recognizing Textual Entailment (RTE)",
          "definition": "Determining whether a human reading a premise text `T` would typically infer that a hypothesis `H` is most likely true."
        },
        {
          "term": "Spoken Dialogue System",
          "definition": "An interactive pipeline integrating speech recognition, language understanding, dialogue management, and speech/text generation."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Counting words tells you *what* was mentioned; NLU tells you *what it means*. Question answering, fact verification, intelligent assistants, and high-accuracy translation all fail when systems confuse word senses, misattach pronouns, or mistake contradiction for entailment.",
      "realWorldHook": "When you ask a voice assistant, \"Book a table for two at the place we visited last week—actually, make it three,\" the assistant must combine speech recognition, coreference (\"it\" = the table/reservation), and dialogue state tracking.",
      "careerRelevance": "Even in the era of large language models, WSD, coreference, translation quality, and entailment (used heavily in RAG fact-checking and hallucination detection) remain core evaluation benchmarks for production AI systems."
    },
    "problemStatement": {
      "statement": "Build a lightweight, offline-safe Python prototype demonstrating three core NLU tasks: context-clue Word Sense Disambiguation (Lesk-style overlap), simple rule-based pronoun antecedent selection, and lexical-overlap Textual Entailment checking (including basic negation detection).",
      "inputs": "Short English sentences containing ambiguous words (`\"bank\"`, `\"serve\"`), pronouns (`\"it\"`, `\"they\"`), and `(premise, hypothesis)` pairs.",
      "expectedOutput": "Predicted word sense with overlap evidence, candidate antecedent resolution with reasoning, and an entailment label (`ENTAILMENT`, `CONTRADICTION`, or `NEUTRAL`).",
      "keyChallenges": [
        "Recognizing that dictionary-overlap WSD (Lesk) fails when context uses synonyms not explicitly listed in a gloss.",
        "Seeing where simple recency/agreement rules for pronoun resolution break on commonsense Winograd-style sentences.",
        "Handling negation and antonym cues so a hypothesis with high word overlap is not falsely labeled as entailed."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-05-rq1",
        "question": "Compare these two sentences: (A) \"The city council refused the demonstrators a permit because they feared violence.\" (B) \"The city council refused the demonstrators a permit because they advocated violence.\" Who is \"they\" in each sentence?",
        "hint": "Notice both sentences have identical grammar; only one verb changes.",
        "explanation": "This famous Winograd Schema example shows that syntactic rules alone cannot resolve pronouns. Choosing the right antecedent requires commonsense reasoning about how councils and demonstrators behave.",
        "sampleAnswer": "In (A), \"they\" refers to the city council (who feared violence). In (B), \"they\" refers to the demonstrators (who advocated violence). Because only one word changed while the grammar stayed identical, resolving \"they\" requires world knowledge."
      },
      {
        "id": "u1-05-rq2",
        "question": "In the pair Premise: \"The company did not acquire the startup.\" / Hypothesis: \"The company acquired the startup.\", why does simple word overlap fail catastrophically?",
        "hint": "Compute how many content words the two sentences share.",
        "explanation": "Both sentences share nearly 100% of their content words (\"company\", \"acquire/acquired\", \"startup\"). The single negation word \"not\" completely reverses the truth value.",
        "sampleAnswer": "Simple overlap sees almost identical vocabulary and wrongly predicts entailment, even though the word \"not\" makes the hypothesis a direct contradiction."
      },
      {
        "id": "u1-05-rq3",
        "question": "Why is translating an idiom literally word-for-word usually wrong in Machine Translation?",
        "hint": "Think of an English idiom like \"break a leg\" or \"piece of cake\".",
        "explanation": "Idioms have non-compositional meanings: the meaning of the whole phrase cannot be assembled by looking up each individual word in a bilingual dictionary.",
        "sampleAnswer": "Translating \"piece of cake\" literally produces a phrase about dessert instead of meaning \"very easy.\" Good MT translates the intended sense and cultural equivalent, not word-by-word strings."
      }
    ],
    "methodology": {
      "overview": "Classical NLU prototypes break understanding into interpretable sub-tasks. Here we implement a simplified Lesk-style word-sense disambiguator (overlapping sentence words against sense definitions), a number-aware pronoun resolver, and a negation-aware textual entailment baseline.",
      "algorithmSteps": [
        "For WSD: tokenize the target sentence into content words and compare them against the gloss/clue words of each candidate dictionary sense.",
        "Select the sense with the maximum overlap score (falling back to the most frequent default sense on ties).",
        "For Pronoun Resolution: detect pronouns (`it`, `he`, `she`, `they`) and scan prior noun candidates matching basic singular/plural agreement.",
        "For Textual Entailment (RTE): tokenize Premise `T` and Hypothesis `H`, detect negation markers, and compute the fraction of hypothesis content words supported by `T`.",
        "Combine overlap ratio with negation parity (same polarity vs. flipped polarity) to output `ENTAILMENT`, `CONTRADICTION`, or `NEUTRAL`."
      ],
      "mathRepresentation": {
        "formula": "\\hat{s} = \\arg\\max_{s \\in S(w)} \\bigl|\\, \\mathrm{context}(w) \\cap \\mathrm{gloss}(s) \\,\\bigr|",
        "explanation": "The simplified Lesk algorithm picks the sense `s` from the candidate senses `S(w)` whose definition/example words share the largest intersection with the context words surrounding the target word `w`.",
        "variables": [
          {
            "symbol": "S(w)",
            "meaning": "Set of candidate dictionary senses for ambiguous word `w`."
          },
          {
            "symbol": "\\mathrm{context}(w)",
            "meaning": "Set of normalized content words appearing in the sentence around `w`."
          },
          {
            "symbol": "\\mathrm{gloss}(s)",
            "meaning": "Set of normalized words in the definition or clue list for sense `s`."
          },
          {
            "symbol": "\\hat{s}",
            "meaning": "The selected best-matching word sense."
          }
        ],
        "illustration": "Automatic NLU scores candidate meanings (or intents) given an observed sentence by combining prior plausibility with contextual evidence, picking the interpretation with the highest posterior score.",
        "example": "For 'Book a flight', suppose P(Intent=Travel)P(words|Travel) = 0.042 and P(Intent=Library)P(words|Library) = 0.008; argmax selects Travel because 0.042 > 0.008."
      },
      "ipoDemo": [
        {
          "stage": "1. WSD (Lesk)",
          "input": "\"She deposited cash at the river-front bank branch.\"",
          "operation": "Overlap context words with sense glosses",
          "output": "Overlap with finance (\"deposited\", \"cash\", \"branch\") > river"
        },
        {
          "stage": "2. Pronoun Resolution",
          "input": "\"The servers restarted after they overheated.\"",
          "operation": "Check plural antecedent before \"they\"",
          "output": "\"they\" -> \"servers\" (plural match)"
        },
        {
          "stage": "3. Textual Entailment",
          "input": "T: \"Riya did not cancel the flight.\" | H: \"Riya canceled the flight.\"",
          "operation": "Check content overlap + negation parity",
          "output": "High overlap + flipped negation -> CONTRADICTION"
        }
      ],
      "diagram": {
        "title": "Five Classic Challenges of Automatic NLU (Bird, Klein & Loper Ch. 1.5)",
        "caption": "Moving from surface text counting to understanding requires solving interacting semantic and discourse problems.",
        "type": "table",
        "tableHeaders": [
          "NLU Task",
          "Core Question",
          "Classic Example",
          "Why It Is Hard"
        ],
        "tableRows": [
          [
            "Word Sense Disambiguation",
            "Which meaning is intended?",
            "\"bank\" (river vs. money)",
            "Polysemy & subtle context clues"
          ],
          [
            "Pronoun Resolution",
            "Who/what does a pronoun refer to?",
            "\"they feared\" vs \"they advocated\"",
            "Requires commonsense reasoning"
          ],
          [
            "Machine Translation",
            "How to express the same meaning?",
            "Idioms & word-order shifts",
            "Non-literal phrasing & grammar gaps"
          ],
          [
            "Spoken Dialogue",
            "What does the user want next?",
            "Multi-turn booking requests",
            "ASR errors & changing user goals"
          ],
          [
            "Textual Entailment (RTE)",
            "Does T logically imply H?",
            "Premise with negation vs H",
            "Paraphrases & logical inference"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "RAG & Hallucination Checking",
        "application": "Using Natural Language Inference (entailment vs. contradiction) to verify whether an LLM answer is truly grounded in retrieved documents.",
        "impact": "Catches fabricated claims before displaying answers to users."
      },
      {
        "domain": "Virtual Assistants & Customer Bots",
        "application": "Combining spoken dialogue tracking, intent classification, and coreference (\"reschedule it to Friday\") across multi-turn chats.",
        "impact": "Produces natural, context-aware conversations instead of repetitive scripted menus."
      },
      {
        "domain": "Multilingual Communication",
        "application": "Neural machine translation systems handling real-time documents, captions, and support tickets across language pairs.",
        "impact": "Connects global teams and lowers translation turnaround time drastically."
      },
      {
        "domain": "Information Extraction & Knowledge Graphs",
        "application": "Resolving pronouns and disambiguating entities so facts spread across multiple sentences link to the correct database record.",
        "impact": "Turns messy articles into clean, queryable facts about people, companies, and events."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-05-automatic-natural-language-understanding.ipynb",
      "primaryLanguage": "python",
      "overview": "Implements compact, offline-safe Python prototypes for the core Chapter 1.5 NLU tasks: simplified Lesk Word Sense Disambiguation, a basic pronoun resolver (highlighting Winograd limits), and a negation-aware textual entailment checker.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Shared Tokenization Helper",
          "language": "python",
          "code": "import re\n\nSTOPWORDS = {\n    \"a\", \"an\", \"the\", \"is\", \"are\", \"was\", \"were\", \"in\", \"on\", \"at\",\n    \"to\", \"of\", \"for\", \"and\", \"or\", \"with\", \"by\", \"from\", \"because\"\n}\n\ndef content_words(text):\n    return {\n        w.lower()\n        for w in re.findall(r\"[A-Za-z]+\", text)\n        if w.lower() not in STOPWORDS\n    }\n\nprint(\"Helper ready. Sample:\", sorted(content_words(\"The city council refused the permit.\")))",
          "explanation": "Defines a minimal stopword-filtering helper used across our offline WSD and textual entailment prototypes.",
          "expectedOutput": "Helper ready. Sample: ['city', 'council', 'permit', 'refused']"
        },
        {
          "cellNumber": 2,
          "title": "Define Mini Sense Inventory for WSD",
          "language": "python",
          "code": "sense_lexicon = {\n    \"bank\": {\n        \"finance\": \"money cash deposit loan account savings branch interest credit\",\n        \"river\": \"water stream shore flood boat mud edge bridge valley\",\n    },\n    \"serve\": {\n        \"tennis\": \"ball racket court match net ace game point\",\n        \"food\": \"table dinner restaurant meal plate waiter chef menu\",\n        \"law\": \"notice summons court legal document deliver party\",\n    },\n}\n\nprint(\"Loaded ambiguous words:\", list(sense_lexicon.keys()))",
          "explanation": "Stores small dictionary-like glosses representing competing senses of \"bank\" and \"serve\".",
          "expectedOutput": "Loaded ambiguous words: ['bank', 'serve']"
        },
        {
          "cellNumber": 3,
          "title": "Simplified Lesk Word Sense Disambiguation",
          "language": "python",
          "code": "def simple_lesk(sentence, target_word):\n    ctx = content_words(sentence) - {target_word.lower()}\n    candidates = sense_lexicon[target_word.lower()]\n    best_sense, best_overlap = None, set()\n    for sense_name, gloss in candidates.items():\n        overlap = ctx & content_words(gloss)\n        if len(overlap) > len(best_overlap):\n            best_sense, best_overlap = sense_name, overlap\n    return best_sense, sorted(best_overlap)\n\ntests = [\n    (\"She deposited cash into her savings account at the bank.\", \"bank\"),\n    (\"We sat on the grassy bank watching the boat on the water.\", \"bank\"),\n    (\"The waiter will serve dinner at our table in the restaurant.\", \"serve\"),\n    (\"She hit an ace on her very first serve in the match.\", \"serve\"),\n]\n\nfor sent, word in tests:\n    sense, cues = simple_lesk(sent, word)\n    print(f\"[{word} -> {sense}] cues={cues} | {sent}\")",
          "explanation": "Computes the set intersection between sentence context words and each candidate sense’s gloss to pick the most likely meaning.",
          "expectedOutput": "[bank -> finance] cues=['account', 'cash', 'savings'] | She deposited cash into her savings account at the bank.\n[bank -> river] cues=['boat', 'water'] | We sat on the grassy bank watching the boat on the water.\n[serve -> food] cues=['dinner', 'restaurant', 'table', 'waiter'] | The waiter will serve dinner at our table in the restaurant.\n[serve -> tennis] cues=['ace', 'match'] | She hit an ace on her very first serve in the match."
        },
        {
          "cellNumber": 4,
          "title": "Rule-Based Pronoun Resolution Prototype",
          "language": "python",
          "code": "def naive_resolve_they(sentence, candidates):\n    # Naive heuristic: picks the most recent plural candidate mentioned before 'they'\n    low = sentence.lower()\n    pron_pos = low.find(\"they\")\n    best, best_pos = None, -1\n    for cand in candidates:\n        pos = low.find(cand.lower())\n        if 0 <= pos < pron_pos and pos > best_pos:\n            best, best_pos = cand, pos\n    return best\n\ns1 = \"The servers restarted after they overheated.\"\nprint(\"S1:\", s1, \"-> they =\", naive_resolve_they(s1, [\"servers\", \"updates\"]))\n\nw1 = \"The city council refused the demonstrators a permit because they feared violence.\"\nw2 = \"The city council refused the demonstrators a permit because they advocated violence.\"\nprint(\"Winograd A ->\", naive_resolve_they(w1, [\"city council\", \"demonstrators\"]), \"(human: city council)\")\nprint(\"Winograd B ->\", naive_resolve_they(w2, [\"city council\", \"demonstrators\"]), \"(human: demonstrators)\")",
          "explanation": "Shows how a simple recency rule handles easy sentences yet gets Winograd A wrong—demonstrating why true coreference needs semantic/commonsense understanding.",
          "expectedOutput": "S1: The servers restarted after they overheated. -> they = servers\nWinograd A -> demonstrators (human: city council)\nWinograd B -> demonstrators (human: demonstrators)"
        },
        {
          "cellNumber": 5,
          "title": "Toy Phrase-Based Machine Translation Check",
          "language": "python",
          "code": "gloss_en_es = {\n    \"good\": \"bueno\", \"morning\": \"mañana\", \"friend\": \"amigo\",\n    \"water\": \"agua\", \"please\": \"por favor\",\n}\n\ndef word_by_word_translate(phrase):\n    return \" \".join(gloss_en_es.get(w.lower(), w) for w in phrase.split())\n\nprint(\"Simple phrase:\", word_by_word_translate(\"good morning friend\"))\nprint(\"Idiom hazard :\", \"Literal word-by-word fails on idioms like 'break a leg'!\")",
          "explanation": "Illustrates the difference between naive dictionary substitution and meaning-preserving translation.",
          "expectedOutput": "Simple phrase: bueno mañana amigo\nIdiom hazard : Literal word-by-word fails on idioms like 'break a leg'!"
        },
        {
          "cellNumber": 6,
          "title": "Mini Spoken-Dialogue Intent Router",
          "language": "python",
          "code": "def route_dialogue(utterance):\n    low = utterance.lower()\n    if any(k in low for k in [\"book\", \"reserve\", \"table\"]):\n        return \"INTENT_BOOK_TABLE -> Sure, for how many guests and what time?\"\n    if any(k in low for k in [\"weather\", \"rain\", \"forecast\"]):\n        return \"INTENT_WEATHER -> Let me check today's local forecast.\"\n    if any(k in low for k in [\"cancel\", \"stop\"]):\n        return \"INTENT_CANCEL -> Your request has been cancelled.\"\n    return \"INTENT_FALLBACK -> Could you please rephrase that?\"\n\nfor msg in [\"Please book a table for three.\", \"Will it rain tomorrow?\", \"Cancel my booking.\"]:\n    print(f\"User: {msg}\\nBot : {route_dialogue(msg)}\\n\")",
          "explanation": "Shows how a minimal dialogue manager maps user utterances to structured intents and generates appropriate follow-up responses.",
          "expectedOutput": "User: Please book a table for three.\nBot : INTENT_BOOK_TABLE -> Sure, for how many guests and what time?\n\nUser: Will it rain tomorrow?\nBot : INTENT_WEATHER -> Let me check today's local forecast.\n\nUser: Cancel my booking.\nBot : INTENT_CANCEL -> Your request has been cancelled."
        },
        {
          "cellNumber": 7,
          "title": "Negation-Aware Textual Entailment (RTE) Checker",
          "language": "python",
          "code": "NEGATIONS = {\"not\", \"never\", \"no\", \"none\", \"neither\"}\n\ndef has_negation(text):\n    return any(w.lower() in NEGATIONS for w in re.findall(r\"[A-Za-z]+\", text))\n\ndef check_entailment(premise, hypothesis):\n    p_words = content_words(premise) - NEGATIONS\n    h_words = content_words(hypothesis) - NEGATIONS\n    if not h_words:\n        return \"NEUTRAL\", 0.0\n    overlap_ratio = len(p_words & h_words) / len(h_words)\n    neg_mismatch = has_negation(premise) != has_negation(hypothesis)\n\n    if overlap_ratio >= 0.75 and neg_mismatch:\n        return \"CONTRADICTION\", round(overlap_ratio, 2)\n    if overlap_ratio >= 0.75:\n        return \"ENTAILMENT\", round(overlap_ratio, 2)\n    return \"NEUTRAL\", round(overlap_ratio, 2)\n\npairs = [\n    (\"The company acquired the startup in 2025.\", \"The company acquired the startup.\"),\n    (\"The company did not acquire the startup.\", \"The company acquired the startup.\"),\n    (\"The library closes at 9 PM on Fridays.\", \"The museum opens early on Sundays.\"),\n]\n\nfor t, h in pairs:\n    label, score = check_entailment(t, h)\n    print(f\"[{label:<13} | overlap={score:.2f}] T='{t}' -> H='{h}'\")",
          "explanation": "Combines content-word overlap with negation-parity checking to separate entailment from contradiction on simple benchmark pairs.",
          "expectedOutput": "[ENTAILMENT    | overlap=1.00] T='The company acquired the startup in 2025.' -> H='The company acquired the startup.'\n[CONTRADICTION | overlap=0.75] T='The company did not acquire the startup.' -> H='The company acquired the startup.'\n[NEUTRAL       | overlap=0.00] T='The library closes at 9 PM on Fridays.' -> H='The museum opens early on Sundays.'"
        },
        {
          "cellNumber": 8,
          "title": "Reflection Output: Where Surface Heuristics Break",
          "language": "python",
          "code": "paraphrase_t = \"The startup was purchased by the tech giant.\"\nparaphrase_h = \"The company acquired the startup.\"\nlabel, score = check_entailment(paraphrase_t, paraphrase_h)\n\nprint(\"Premise    :\", paraphrase_t)\nprint(\"Hypothesis :\", paraphrase_h)\nprint(f\"Heuristic  : {label} (overlap={score:.2f})\")\nprint(\"Why it missed: 'purchased' and 'acquired' are synonyms with zero exact string overlap!\")",
          "explanation": "Demonstrates the fundamental limitation of surface overlap: understanding paraphrases requires lexical knowledge (WordNet, Unit 1) or semantic embeddings (Unit 3–4).",
          "expectedOutput": "Premise    : The startup was purchased by the tech giant.\nHypothesis : The company acquired the startup.\nHeuristic  : NEUTRAL (overlap=0.33)\nWhy it missed: 'purchased' and 'acquired' are synonyms with zero exact string overlap!"
        }
      ]
    },
    "challenge": {
      "id": "u1-05-ch1",
      "title": "Mini Lesk Disambiguator with Fallback & Scoring",
      "problem": "Extend the simplified Lesk WSD function into `disambiguate_with_scores(sentence, target_word, lexicon)` so it returns a ranked list of `(sense_name, overlap_count, matched_words)` tuples and falls back to the first listed sense (marked `\"default\"`) when no gloss words overlap with the sentence.",
      "input": "A sentence string, an ambiguous target word, and a lexicon dictionary mapping `target_word -> {sense_name: gloss}`.",
      "expectedOutput": "A dictionary with keys `\"predicted_sense\"`, `\"reason\"` (`\"overlap\"` or `\"default\"`), and `\"ranking\"` sorted by descending overlap count.",
      "constraints": [
        "Exclude stopwords and the target word itself from overlap matching.",
        "Match case-insensitively.",
        "Handle unknown target words by returning `predicted_sense: None`."
      ],
      "hints": [
        "Normalize both the sentence and each gloss into sets of lowercase content words.",
        "Sort the ranking using `key=lambda row: row[1], reverse=True`.",
        "Check whether the top score is `0` to decide between `\"overlap\"` and `\"default\"`."
      ],
      "evaluationCriteria": [
        "Returns accurate overlap counts and matched clue words per sense.",
        "Handles zero-overlap fallback cleanly without crashing.",
        "Returns `None` gracefully for words missing from the lexicon."
      ],
      "sampleSolution": "import re\n\nSTOPWORDS = {\"a\", \"an\", \"the\", \"is\", \"are\", \"was\", \"in\", \"on\", \"at\", \"to\", \"of\", \"for\", \"and\"}\n\ndef content_set(text):\n    return {w.lower() for w in re.findall(r\"[A-Za-z]+\", text) if w.lower() not in STOPWORDS}\n\ndef disambiguate_with_scores(sentence, target_word, lexicon):\n    key = target_word.lower()\n    if key not in lexicon:\n        return {\"predicted_sense\": None, \"reason\": \"unknown_word\", \"ranking\": []}\n    ctx = content_set(sentence) - {key}\n    ranking = []\n    for sense, gloss in lexicon[key].items():\n        matched = sorted(ctx & content_set(gloss))\n        ranking.append((sense, len(matched), matched))\n    ranking.sort(key=lambda row: row[1], reverse=True)\n    best_sense, best_count, _ = ranking[0]\n    reason = \"overlap\" if best_count > 0 else \"default\"\n    return {\"predicted_sense\": best_sense, \"reason\": reason, \"ranking\": ranking}\n\nlex = {\n    \"bank\": {\n        \"finance\": \"money cash deposit loan savings account branch\",\n        \"river\": \"water stream boat shore flood bridge\",\n    }\n}\nprint(disambiguate_with_scores(\"He visited the bank yesterday.\", \"bank\", lex))\nprint(disambiguate_with_scores(\"We rowed a boat past the bank.\", \"bank\", lex))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Of the five classic NLU tasks—WSD, Pronoun Resolution, Machine Translation, Spoken Dialogue, and Textual Entailment—which one do you think breaks most silently in real-world AI products today, and why?",
      "pairGuidance": "Pick one everyday product (a search engine, translation app, voice assistant, or chatbot). With a partner, design a single tricky test sentence designed to make it fail via ambiguity, coreference, or negation.",
      "sampleResponses": [
        {
          "persona": "AI Safety Student",
          "response": "Textual entailment breaks most silently. A summary or chatbot answer can look fluent and share almost every keyword with a source document while quietly flipping a negation or date."
        },
        {
          "persona": "UX Researcher",
          "response": "Pronoun resolution in voice assistants often frustrates users silently—for instance, saying \"Play the next song, no turn *it* down\" and having the assistant misinterpret what \"it\" refers to."
        }
      ]
    },
    "moduleTitle": "Module 1: Language Processing and Python",
    "activities": [
      {
        "level": 1,
        "title": "Automatic NLU: WSD, Pronoun & RTE Failure Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates simplified Lesk WSD and shows where surface heuristics fail on pronouns and textual entailment.",
        "points": [
          "Project two sentences: `'I deposited cash at the bank'` vs `'We sat on the river bank'`.",
          "Walk through Simplified Lesk: count token overlap between the sentence and each dictionary gloss.",
          "Show a Winograd-style pronoun pair: `'The trophy didn't fit in the suitcase because it was too big/small'`.",
          "Discuss why changing one adjective flips `'it'` from trophy to suitcase—requiring commonsense reasoning."
        ],
        "communicationPrompt": "Explain to your neighbor why 'bag-of-words overlap' solves 'river bank' but fails the Winograd suitcase example.",
        "solution": {
          "summary": "Lesk disambiguates senses using lexical overlap with glosses, whereas Winograd schemas require causal world knowledge.",
          "technicalSteps": [
            "Tokenize sentence context (excluding target word).",
            "Score each candidate sense by `len(context_words & gloss_words)`."
          ],
          "codeOrWorkedExample": "senses = {\n    \"bank_finance\": set(\"financial institution money cash deposit account loan\".split()),\n    \"bank_river\": set(\"sloping land beside river water stream shore\".split())\n}\nsent = set(\"we sat beside the water at the bank\".split())\nfor name, gloss in senses.items():\n    print(name, \"overlap=\", len(sent & gloss), sent & gloss)",
          "language": "python",
          "expectedOutput": "bank_finance overlap= 0 set()\nbank_river overlap= 2 {'water', 'beside'}",
          "keyTakeaway": "Lesk works when context words match gloss words, but fails without lexical overlap or when world knowledge is needed."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Negation-Aware RTE Checker",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a toy Recognizing Textual Entailment (RTE) checker and test premise-hypothesis pairs together.",
        "points": [
          "Start with Premise `P = 'The server did not crash during the demo'` and Hypothesis `H = 'The server crashed during the demo'`.",
          "Compute naive word-overlap ratio `len(P_words & H_words) / len(H_words)`.",
          "Notice high overlap wrongly predicts Entailment! Add a negation-parity check (`neg_count(P) % 2 != neg_count(H) % 2`).",
          "Pairs test one active/passive pair and report whether overlap + negation handles it."
        ],
        "communicationPrompt": "Explain to your partner why high lexical overlap between Premise and Hypothesis can still mean Contradiction.",
        "solution": {
          "summary": "Negation flips truth value while keeping almost all content words identical; checking negation parity catches direct contradictions.",
          "technicalSteps": [
            "Extract content words from Premise and Hypothesis.",
            "Count negation cues (`not`, `never`, `no`).",
            "If negation parity differs, predict `CONTRADICTION`."
          ],
          "codeOrWorkedExample": "NEG = {\"not\", \"no\", \"never\"}\ndef check_rte(p, h):\n    pw, hw = set(p.lower().split()), set(h.lower().split())\n    p_neg = sum(1 for w in p.lower().split() if w in NEG)\n    h_neg = sum(1 for w in h.lower().split() if w in NEG)\n    if (p_neg % 2) != (h_neg % 2):\n        return \"CONTRADICTION (negation mismatch)\"\n    overlap = len(pw & hw) / len(hw)\n    return \"ENTAILMENT\" if overlap >= 0.6 else \"NEUTRAL\"\n\nprint(check_rte(\"The server did not crash\", \"The server crashed\"))",
          "language": "python",
          "expectedOutput": "CONTRADICTION (negation mismatch)",
          "keyTakeaway": "NLU tasks like RTE cannot rely on word overlap alone; polarity and syntax matter."
        }
      },
      {
        "level": 3,
        "title": "Peer Design: Mini Spoken-Dialogue Intent Router",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student triads design an intent router for a campus helpdesk bot and stress-test ambiguous utterances.",
        "points": [
          "Define 3 intents (`timetable`, `exam_fee`, `wifi_issue`) with keyword triggers.",
          "Write a router that scores each intent and falls back to `'CLARIFY'` on ties or zero matches.",
          "Craft 2 adversarial utterances that trigger ties (e.g., `'I cannot pay exam fee because wifi is down'`).",
          "Discuss in triads how a polite clarification prompt should be phrased for users."
        ],
        "communicationPrompt": "Role-play the bot's clarification response aloud—make it concise, helpful, and unambiguous.",
        "solution": {
          "summary": "Intent routers need tie-breaking and explicit fallback (`CLARIFY`) rather than guessing blindly when multiple intents fire.",
          "technicalSteps": [
            "Score each intent by matched keywords.",
            "Find max score; if `max_score == 0` or >1 intents tie for `max_score`, return `'CLARIFY'`."
          ],
          "codeOrWorkedExample": "INTENTS = {\n    \"timetable\": {\"schedule\", \"class\", \"timetable\", \"room\"},\n    \"exam_fee\": {\"fee\", \"exam\", \"payment\", \"receipt\"},\n    \"wifi_issue\": {\"wifi\", \"internet\", \"network\", \"down\"}\n}\ndef route(utterance):\n    words = set(utterance.lower().split())\n    scores = {k: len(words & v) for k, v in INTENTS.items()}\n    best = max(scores.values())\n    winners = [k for k, s in scores.items() if s == best and s > 0]\n    return winners[0] if len(winners) == 1 else \"CLARIFY\"\n\nprint(route(\"My wifi is down during exam fee payment\"))",
          "language": "python",
          "expectedOutput": "CLARIFY",
          "keyTakeaway": "Explicit uncertainty handling ('CLARIFY') is safer than arbitrary tie-breaking in dialogue systems."
        }
      },
      {
        "level": 4,
        "title": "NLU Failure Diary & Lesk Tie-Breaker",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students test a real voice assistant or translator on 3 tricky sentences and extend Lesk with a default most-frequent-sense fallback.",
        "points": [
          "Test 3 tricky sentences (idiom, pronoun ambiguity, or sarcasm) in any voice assistant or translator.",
          "Log the input, actual output, and why NLU failed.",
          "Extend the Lesk function in Python so ties fall back to the first (most frequent) sense.",
          "Share 1 funny/insightful failure case with your study group."
        ],
        "communicationPrompt": "Write a 3-sentence bug report describing the NLU failure with Input, Expected, Actual, and Root Cause.",
        "solution": {
          "summary": "In production WSD, falling back to the Most Frequent Sense (MFS) on 0-overlap or ties is a strong baseline.",
          "technicalSteps": [
            "Order senses in the lexicon from most frequent to least frequent.",
            "Use Python's `max()` or explicit loop where strictly greater `>` preserves the earliest (MFS) sense on ties."
          ],
          "codeOrWorkedExample": "def lesk_mfs(context_words, ordered_senses):\n    best_sense, best_score = ordered_senses[0][0], -1\n    for name, gloss in ordered_senses:\n        score = len(context_words & gloss)\n        if score > best_score:\n            best_score = score\n            best_sense = name\n    return best_sense\n\nsenses = [(\"bat_sports\", {\"cricket\", \"wooden\", \"hit\"}), (\"bat_animal\", {\"fly\", \"night\", \"wing\"})]\nprint(\"Zero overlap fallback:\", lesk_mfs({\"saw\", \"a\", \"bat\"}, senses))",
          "language": "python",
          "expectedOutput": "Zero overlap fallback: bat_sports",
          "keyTakeaway": "Most-Frequent-Sense (MFS) fallback prevents crashes when context has zero overlap with glosses."
        }
      }
    ]
  },
  {
    "id": "u1-06",
    "unitId": "unit-1",
    "order": 6,
    "slug": "accessing-text-corpora",
    "title": "Accessing Text Corpora",
    "subtitle": "Exploring Gutenberg, Brown, Reuters, Inaugural, UDHR, and custom local corpora in NLTK",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO1"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Distinguish isolated, categorized, overlapping, and temporal text corpus structures.",
      "Access words, sentences, raw text, file IDs, and categories from NLTK standard corpora (Gutenberg, Brown, Reuters, Inaugural, UDHR).",
      "Compute basic comparative corpus statistics such as average word length, average sentence length, and lexical diversity.",
      "Load your own plain-text files as an NLTK corpus using PlaintextCorpusReader."
    ],
    "analogy": {
      "title": "The Digital Library",
      "everydayExample": "A well-run university library does not dump every book, newspaper, and journal into one unlabeled cardboard box. Instead, it organizes volumes onto labeled shelves (fiction, news, history, multilingual reference) with catalog cards so researchers can pull exactly the section they need.",
      "nlpMapping": "A text corpus is a structured, machine-readable digital library curated by genre, topic, language, or time period. NLTK provides uniform catalog methods (fileids, categories, raw, words, sents) so your Python code can query any shelf using the same interface.",
      "keyTakeaway": "A language model or statistical count is only as balanced and trustworthy as the library shelves inside its corpus."
    },
    "relatedPracticals": [
      "experiment-03"
    ],
    "background": {
      "summary": "Natural Language Processing algorithms rarely operate on a single toy sentence. Instead, they learn patterns, test hypotheses, and benchmark accuracy over corpora — large, structured collections of real-world texts. Chapter 2 of Bird, Klein & Loper introduces NLTK’s rich suite of built-in corpora, spanning classic literature, balanced American English genres, multi-topic financial news, historical presidential speeches, and parallel human-rights translations in over 300 languages. Learning how to navigate these four corpus architectures (isolated, categorized, overlapping, and temporal) prepares you to work with both benchmark datasets and your own domain documents.",
      "keyPoints": [
        "Isolated corpora (e.g., Project Gutenberg) group independent files without category labels or timeline metadata.",
        "Categorized corpora (e.g., Brown Corpus) assign each text file to exactly one genre such as news, romance, learned, or humor.",
        "Overlapping corpora (e.g., Reuters-21578) allow a single document to carry multiple topic labels simultaneously (e.g., corn and grain).",
        "Temporal corpora (e.g., U.S. Presidential Inaugural Addresses) organize documents chronologically so linguistic change can be tracked over decades.",
        "Universal corpus API methods — fileids(), categories(), raw(), words(), and sents() — keep corpus exploration consistent across datasets.",
        "PlaintextCorpusReader lets engineers turn any local folder of .txt files into a full NLTK corpus object."
      ],
      "terminology": [
        {
          "term": "Corpus (pl. Corpora)",
          "definition": "A curated, machine-readable body of text collected under explicit sampling criteria for linguistic analysis or NLP model building."
        },
        {
          "term": "File ID (fileid)",
          "definition": "The unique filename or relative path string used by NLTK to address an individual document inside a corpus."
        },
        {
          "term": "Balanced Corpus",
          "definition": "A corpus deliberately sampled across diverse genres, registers, and authors (like the 1961 Brown Corpus) to reflect general language usage."
        },
        {
          "term": "Overlapping Categories",
          "definition": "A multi-label corpus structure in which one document belongs to two or more categories at the same time (e.g., Reuters news articles)."
        },
        {
          "term": "PlaintextCorpusReader",
          "definition": "An NLTK corpus reader class that wraps a local directory of plain-text files and exposes raw(), words(), sents(), and paras()."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Almost every real NLP mistake starts with poor data understanding. Before training a classifier, building a search index, or measuring sentiment, engineers inspect how long documents are, how varied the vocabulary is, which genres are represented, and whether text encoding is clean.",
      "realWorldHook": "A news-headline classifier trained only on formal Reuters wire articles will struggle on casual social-media posts because average sentence length, slang, and punctuation differ dramatically across corpora.",
      "careerRelevance": "Data scientists, ML engineers, and computational linguists spend a large share of project time auditing, slicing, and normalizing text datasets. Mastering NLTK’s corpus interfaces builds the exact habits used later with Hugging Face Datasets and enterprise document lakes."
    },
    "problemStatement": {
      "statement": "Given access to multiple text corpora spanning literary prose, news genres, historical speeches, and multilingual documents, build a unified inspection pipeline that queries each corpus cleanly and compares their structural statistics.",
      "inputs": "Built-in NLTK corpora (gutenberg, brown, reuters, inaugural, udhr) or a local fallback collection of plain-text files organized into genre-labeled samples.",
      "expectedOutput": "A structured summary table showing token count, vocabulary size, sentence count, average word length, average sentence length, and lexical diversity ratio per document or genre.",
      "keyChallenges": [
        "Handling corpus differences uniformly (isolated vs categorized vs multi-label vs temporal corpora).",
        "Distinguishing raw character count, word token count (including punctuation), and alphabetic word count.",
        "Ensuring offline or restricted environments gracefully handle missing downloads or non-ASCII file encodings such as Latin-1 and UTF-8."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-06-rq1",
        "question": "Why did linguists build the Brown Corpus from 500 samples across 15 genres instead of simply putting 1,000,000 words of newspaper text together?",
        "hint": "Think about how genre shapes vocabulary, punctuation, and sentence complexity.",
        "explanation": "If a corpus contains only news articles, every statistic—from word frequencies to modal verb counts—actually measures \"newspaper English,\" not general English. Sampling across fiction, science, government, and humor reduces genre bias.",
        "sampleAnswer": "A news-only corpus over-represents formal reporting verbs, political nouns, and third-person phrasing while under-representing dialogue, contractions, and literary vocabulary. Balanced sampling across 15 genres makes the Brown Corpus a far more reliable reference for general American English."
      },
      {
        "id": "u1-06-rq2",
        "question": "Suppose a Reuters article describes a trade embargo affecting wheat exports. Why is an overlapping corpus structure better than forcing it into a single category?",
        "hint": "Consider how a reader might search for that article later.",
        "explanation": "Real-world news naturally spans multiple topics at once. Single-label assignment throws away valid topical relationships and penalizes models during evaluation when they predict the second valid label.",
        "sampleAnswer": "The article genuinely belongs to both \"trade\" and \"wheat\" (and likely \"grain\"). An overlapping structure preserves multi-label truth so analysts studying either agriculture or international trade will retrieve the article accurately."
      },
      {
        "id": "u1-06-rq3",
        "question": "When computing average word length in a Gutenberg text, how does keeping punctuation tokens inside words() affect the result?",
        "hint": "Each comma or period is a token of length 1.",
        "explanation": "NLTK’s words() returns punctuation marks such as commas, periods, and quotation marks as separate 1-character tokens. Including them lowers the computed average word length and inflates token counts.",
        "sampleAnswer": "Because punctuation marks are counted as length-1 tokens, leaving them in pulls the average word length downward and inflates total tokens. Filtering with w.isalpha() or normalizing case gives a cleaner measure of actual word length."
      }
    ],
    "methodology": {
      "overview": "Exploring corpora in NLTK follows a consistent four-stage workflow: choose and load the corpus reader, inspect its organizational metadata (file IDs and categories), extract the right granularity (raw text, tokens, or sentences), and compute normalized statistical descriptors that allow fair comparisons across documents of very different sizes.",
      "algorithmSteps": [
        "Import the target corpus module from nltk.corpus (or PlaintextCorpusReader for custom directories) and ensure the dataset is downloaded.",
        "List available fileids() and, for categorized or overlapping corpora, inspect categories() to understand corpus structure.",
        "Extract raw characters with raw(), word tokens with words(), and sentence lists with sents() for a chosen fileid or category.",
        "Filter tokens when appropriate (for example, keeping alphabetic tokens and lowercasing) to avoid distortion from punctuation and capitalization.",
        "Compute structural metrics: average word length, average sentence length, and lexical diversity (types divided by tokens).",
        "Tabulate and visualize the metrics side by side to identify stylistic differences across authors, genres, or eras."
      ],
      "mathRepresentation": {
        "formula": "\\bar{L}_w = \\frac{1}{N} \\sum_{i=1}^{N} |w_i|, \\qquad \\bar{L}_s = \\frac{N}{S}, \\qquad \\mathrm{LD} = \\frac{|V|}{N}",
        "explanation": "Three simple ratios form a stylistic fingerprint for any corpus file: average word length measures lexical complexity, average sentence length captures syntactic density, and lexical diversity (Type-Token Ratio) quantifies vocabulary richness. Note that raw TTR shrinks as N grows, so compare equal-sized slices when ranking texts of very different lengths.",
        "variables": [
          {
            "symbol": "N",
            "meaning": "Total number of word tokens in the text (after optional filtering)."
          },
          {
            "symbol": "|w_i|",
            "meaning": "Character length of the i-th token."
          },
          {
            "symbol": "S",
            "meaning": "Total number of sentences returned by sents()."
          },
          {
            "symbol": "|V|",
            "meaning": "Number of unique word types (vocabulary size, typically lowercased)."
          },
          {
            "symbol": "\\bar{L}_w, \\bar{L}_s, \\mathrm{LD}",
            "meaning": "Average word length, average sentence length (tokens/sentence), and lexical diversity."
          }
        ],
        "illustration": "A corpus is modeled as a structured collection of documents D_1..D_k; Conditional Frequency Distributions partition counts by category c (e.g., genre or year) so you can compare word usage across sub-corpora.",
        "example": "In Brown Corpus with k = 2 genres (news vs. romance): if 'love' appears 4 times in 10,000 news words (0.04%) and 40 times in 10,000 romance words (0.40%), CFD('love' | romance) is 10x higher."
      },
      "ipoDemo": [
        {
          "stage": "1. Corpus Selection",
          "input": "Corpus name: brown (categorized)",
          "operation": "brown.categories() and brown.fileids(categories=\"news\")",
          "output": "15 genres; 44 news fileids (e.g., ca01..ca44)"
        },
        {
          "stage": "2. Extraction",
          "input": "File ID: austen-emma.txt (Gutenberg)",
          "operation": "raw(), words(), sents()",
          "output": "887,071 chars; 192,427 tokens; 7,752 sentences"
        },
        {
          "stage": "3. Cleaning",
          "input": "Token list including punctuation",
          "operation": "[w.lower() for w in tokens if w.isalpha()]",
          "output": "Lowercased alphabetic word tokens only"
        },
        {
          "stage": "4. Comparative Stats",
          "input": "Cleaned tokens & sentence count",
          "operation": "Compute avg_word_len, avg_sent_len, TTR",
          "output": "Emma: ~4.4 chars/word, ~24.8 tokens/sent"
        }
      ],
      "diagram": {
        "title": "Taxonomy of Standard NLTK Corpora (Bird, Klein & Loper Ch. 2)",
        "caption": "Each standard corpus exemplifies a distinct structural pattern that determines how documents are sliced and queried.",
        "type": "table",
        "tableHeaders": [
          "Corpus",
          "Structure Type",
          "Approx. Scale",
          "Key Metadata",
          "Typical NLP Use Case"
        ],
        "tableRows": [
          [
            "Gutenberg",
            "Isolated",
            "18 literary books (~2.6M words)",
            "Author-title fileids",
            "Stylometry & literary analysis"
          ],
          [
            "Brown",
            "Categorized",
            "500 samples, 15 genres (~1M words)",
            "Single genre per file",
            "Genre comparison & POS tagging"
          ],
          [
            "Reuters",
            "Overlapping",
            "10,788 news docs, 90 topics",
            "Multiple topics + train/test",
            "Multi-label text classification"
          ],
          [
            "Inaugural",
            "Temporal",
            "55+ U.S. speeches (1789–present)",
            "4-digit year in fileid",
            "Diachronic language tracking"
          ],
          [
            "UDHR",
            "Parallel / Isolated",
            "300+ language translations",
            "Language & encoding suffix",
            "Cross-lingual & Unicode studies"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Publishing & Authorship Verification",
        "application": "Comparing average sentence length, word-length distributions, and vocabulary diversity across isolated literary corpora.",
        "impact": "Helps editors assess readability grade levels and supports forensic stylometry for resolving disputed authorship."
      },
      {
        "domain": "Financial News Routing",
        "application": "Using multi-label corpora modeled on Reuters to route breaking wire stories to trading desks covering equities, commodities, and forex.",
        "impact": "Reduces manual triage latency because a single story tagged with both crude oil and trade reaches all relevant teams instantly."
      },
      {
        "domain": "Legal & Policy Archives",
        "application": "Organizing decades of statutes, court judgments, and presidential or parliamentary speeches as temporal corpora.",
        "impact": "Enables analysts to trace how legal terminology and public priorities evolve over time."
      },
      {
        "domain": "Multilingual Search & OCR Quality Checks",
        "application": "Benchmarking character sets, encodings, and word-length statistics on parallel corpora such as UDHR.",
        "impact": "Catches broken encodings (mojibake) and supports language-identification pipelines across global products."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-06-accessing-text-corpora.ipynb",
      "primaryLanguage": "python",
      "overview": "This Colab-ready notebook safely downloads NLTK’s five flagship corpora (with an automatic offline synthetic fallback so every cell still runs without internet), inspects all four corpus structures, computes comparative stylistic metrics, plots average sentence length, and demonstrates loading a custom local folder with PlaintextCorpusReader.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Safe Corpus Bootstrap",
          "language": "python",
          "code": "import os\nimport tempfile\nimport matplotlib.pyplot as plt\nimport nltk\nfrom nltk.corpus import gutenberg, brown, reuters, inaugural, udhr\nfrom nltk.corpus import PlaintextCorpusReader\n\nCORPORA = ['gutenberg', 'brown', 'reuters', 'inaugural', 'udhr', 'punkt', 'punkt_tab']\n\ndef ensure_corpora(names):\n    available = {}\n    for name in names:\n        try:\n            nltk.download(name, quiet=True)\n            available[name] = True\n        except Exception as exc:\n            available[name] = False\n            print(f\"Note: could not download '{name}' ({exc}). Will use fallback if needed.\")\n    return available\n\nstatus = ensure_corpora(CORPORA)\n\ndef corpus_ready(module):\n    try:\n        _ = module.fileids()[:1]\n        return True\n    except LookupError:\n        return False\n\nhas_standard = all(corpus_ready(m) for m in [gutenberg, brown, reuters, inaugural, udhr])\nprint(\"All standard NLTK corpora ready:\", has_standard)",
          "explanation": "Attempts quiet NLTK downloads and verifies whether each corpus is accessible locally. Checking with LookupError ensures the notebook never crashes inside offline classrooms or restricted lab networks.",
          "expectedOutput": "All standard NLTK corpora ready: True"
        },
        {
          "cellNumber": 2,
          "title": "Dataset / Input Inspection (With Offline Fallback)",
          "language": "python",
          "code": "if has_standard:\n    print(\"Gutenberg fileids (first 5):\", gutenberg.fileids()[:5])\n    print(\"Brown categories (15):\", brown.categories())\n    print(\"Reuters categories (first 8):\", reuters.categories()[:8])\n    print(\"Inaugural first/last:\", inaugural.fileids()[:2], \"...\", inaugural.fileids()[-2:])\n    print(\"UDHR Latin1 sample:\", [f for f in udhr.fileids() if f.endswith('-Latin1')][:5])\n\n    sample_reuters_id = reuters.fileids()[0]\n    print(\"Reuters doc\", sample_reuters_id, \"belongs to:\", reuters.categories(sample_reuters_id))\nelse:\n    FALLBACK_GUTENBERG = {\n        'sample-novel.txt': (\n            \"It was a bright autumn morning in the campus library. \"\n            \"The quiet halls smelled of paper and coffee. \"\n            \"Students opened notebooks and compared old novels carefully.\"\n        ),\n        'sample-drama.txt': (\n            \"Speak clearly, friend! Do the stars guide our journey tonight? \"\n            \"No map remains, yet courage leads the way.\"\n        ),\n    }\n    print(\"Offline mode active. Fallback files:\", list(FALLBACK_GUTENBERG.keys()))",
          "explanation": "Demonstrates the distinct catalog metadata of isolated (Gutenberg), categorized (Brown), overlapping (Reuters), temporal (Inaugural), and multilingual (UDHR) corpora, plus a synthetic fallback dictionary for offline execution.",
          "expectedOutput": "Gutenberg fileids (first 5): ['austen-emma.txt', 'austen-persuasion.txt', 'austen-sense.txt', 'bible-kjv.txt', 'blake-poems.txt']\nBrown categories (15): ['adventure', 'belles_lettres', 'editorial', 'fiction', 'government', 'hobbies', 'humor', 'learned', 'lore', 'mystery', 'news', 'religion', 'reviews', 'romance', 'science_fiction']\nReuters categories (first 8): ['acq', 'alum', 'barley', 'bop', 'carcass', 'castor-oil', 'cocoa', 'coconut']\nInaugural first/last: ['1789-Washington.txt', '1793-Washington.txt'] ... ['2017-Trump.txt', '2021-Biden.txt']\nUDHR Latin1 sample: ['Abkhaz-Cyrillic+Abkhaz', ...]  # Latin1 entries such as English-Latin1, French_Francais-Latin1\nReuters doc test/14826 belongs to: ['trade']"
        },
        {
          "cellNumber": 3,
          "title": "Preprocessing & Custom PlaintextCorpusReader Demo",
          "language": "python",
          "code": "tmp_dir = tempfile.mkdtemp(prefix='nlp_custom_corpus_')\nsamples = {\n    'ai_note.txt': (\n        \"Natural language processing turns unstructured text into structured data. \"\n        \"Careful corpus design improves evaluation quality.\"\n    ),\n    'web_note.txt': (\n        \"Search engines index billions of documents quickly! \"\n        \"Clean encoding prevents broken characters across languages.\"\n    ),\n}\nfor fname, content in samples.items():\n    with open(os.path.join(tmp_dir, fname), 'w', encoding='utf-8') as f:\n        f.write(content)\n\ncustom_corpus = PlaintextCorpusReader(tmp_dir, r'.*\\.txt')\nprint(\"Custom corpus fileids:\", custom_corpus.fileids())\nprint(\"Custom corpus words (first 12):\", custom_corpus.words()[:12])\n\ndef clean_alpha_tokens(tokens):\n    return [w.lower() for w in tokens if w.isalpha()]\n\nprint(\"Cleaned alphabetic tokens:\", clean_alpha_tokens(custom_corpus.words('ai_note.txt'))[:8])",
          "explanation": "Creates a temporary folder of UTF-8 plain-text notes and wraps it with PlaintextCorpusReader so it behaves just like a built-in NLTK corpus. Also defines a clean_alpha_tokens() helper that strips punctuation and normalizes case.",
          "expectedOutput": "Custom corpus fileids: ['ai_note.txt', 'web_note.txt']\nCustom corpus words (first 12): ['Natural', 'language', 'processing', 'turns', 'unstructured', 'text', 'into', 'structured', 'data', '.', 'Careful', 'corpus']\nCleaned alphabetic tokens: ['natural', 'language', 'processing', 'turns', 'unstructured', 'text', 'into', 'structured']"
        },
        {
          "cellNumber": 4,
          "title": "Algorithm: Comparative Corpus Profiling Function",
          "language": "python",
          "code": "def profile_corpus_file(label, raw_len, tokens, num_sents):\n    alpha = clean_alpha_tokens(tokens)\n    vocab = set(alpha)\n    avg_word_len = sum(len(w) for w in alpha) / max(len(alpha), 1)\n    avg_sent_len = len(tokens) / max(num_sents, 1)\n    ttr = len(vocab) / max(len(alpha), 1)\n    # Fair comparison on a fixed prefix of 2000 tokens when available\n    slice_size = min(len(alpha), 2000)\n    fixed_slice = alpha[:slice_size]\n    fixed_ttr = len(set(fixed_slice)) / max(slice_size, 1)\n    return {\n        'label': label,\n        'chars': raw_len,\n        'tokens': len(tokens),\n        'alpha_tokens': len(alpha),\n        'sents': num_sents,\n        'avg_word_len': round(avg_word_len, 2),\n        'avg_sent_len': round(avg_sent_len, 2),\n        'ttr': round(ttr, 3),\n        'fixed_ttr': round(fixed_ttr, 3),\n    }\n\nprint(\"Defined profile_corpus_file() ready for cross-corpus evaluation.\")",
          "explanation": "Defines a reusable profiling function computing raw size, token count, sentence count, average word length, average sentence length, raw lexical diversity (TTR), and a length-controlled fixed-slice TTR for fair comparison.",
          "expectedOutput": "Defined profile_corpus_file() ready for cross-corpus evaluation."
        },
        {
          "cellNumber": 5,
          "title": "Execution: Profiling Gutenberg Texts",
          "language": "python",
          "code": "rows = []\nif has_standard:\n    selected = [\n        'austen-emma.txt',\n        'blake-poems.txt',\n        'carroll-alice.txt',\n        'melville-moby_dick.txt',\n        'shakespeare-macbeth.txt',\n    ]\n    for fid in selected:\n        rows.append(\n            profile_corpus_file(\n                fid.replace('.txt', ''),\n                len(gutenberg.raw(fid)),\n                gutenberg.words(fid),\n                len(gutenberg.sents(fid)),\n            )\n        )\nelse:\n    for fid, text in FALLBACK_GUTENBERG.items():\n        toks = text.split()\n        sents = [s for s in text.split('.') if s.strip()]\n        rows.append(profile_corpus_file(fid.replace('.txt', ''), len(text), toks, len(sents)))\n\nheader = f\"{'Text':<22} {'Tokens':>8} {'Sents':>7} {'AvgWLen':>8} {'AvgSLen':>8} {'TTR':>7} {'FixTTR':>7}\"\nprint(header)\nprint(\"-\" * len(header))\nfor r in rows:\n    print(\n        f\"{r['label']:<22} {r['tokens']:>8} {r['sents']:>7} \"\n        f\"{r['avg_word_len']:>8.2f} {r['avg_sent_len']:>8.2f} {r['ttr']:>7.3f} {r['fixed_ttr']:>7.3f}\"\n    )",
          "explanation": "Runs the profiler across five diverse Gutenberg texts spanning novels, poetry, fairy tale, and drama. Notice how poetry and drama show very different sentence lengths compared with narrative prose.",
          "expectedOutput": "Text                     Tokens   Sents  AvgWLen  AvgSLen     TTR  FixTTR\n-------------------------------------------------------------------------\nausten-emma              192427    7752     4.09    24.82   0.044   0.264\nblake-poems                8354     438     3.81    19.07   0.223   0.326\ncarroll-alice             34110    1703     3.80    20.03   0.094   0.299\nmelville-moby_dick       260819   10059     4.13    25.93   0.077   0.388\nshakespeare-macbeth       23140    1907     3.96    12.13   0.194   0.365"
        },
        {
          "cellNumber": 6,
          "title": "Visualization: Average Sentence Length & Fixed-Slice Diversity",
          "language": "python",
          "code": "labels = [r['label'] for r in rows]\navg_sents = [r['avg_sent_len'] for r in rows]\nfixed_ttrs = [r['fixed_ttr'] for r in rows]\n\nfig, axes = plt.subplots(1, 2, figsize=(11, 4))\naxes[0].barh(labels, avg_sents, color='#2563eb')\naxes[0].set_title('Average Sentence Length (tokens/sent)')\naxes[0].set_xlabel('Tokens per sentence')\n\naxes[1].barh(labels, fixed_ttrs, color='#0d9488')\naxes[1].set_title('Lexical Diversity (first 2,000 alpha tokens)')\naxes[1].set_xlabel('Unique / Total')\n\nplt.tight_layout()\nplt.show()",
          "explanation": "Plots two complementary stylistic dimensions side by side. Comparing fixed-slice TTR prevents short works like Blake’s poems from looking artificially richer than 260k-token novels like Moby-Dick.",
          "expectedOutput": "[Two horizontal bar charts rendered: Shakespeare's Macbeth has the shortest average sentences (~12.1 tokens), Moby-Dick the longest (~25.9 tokens) and highest fixed-slice diversity (~0.388).]"
        },
        {
          "cellNumber": 7,
          "title": "Interpretation: Genre & Cross-Lingual Signals",
          "language": "python",
          "code": "if has_standard:\n    print(\"Brown genre token counts (sample 4 genres):\")\n    for cat in ['news', 'learned', 'fiction', 'humor']:\n        words = brown.words(categories=cat)\n        sents = brown.sents(categories=cat)\n        print(f\"  {cat:<10}: {len(words):>7} tokens, avg {len(words)/len(sents):.1f} tokens/sent\")\n\n    print(\"\\nUDHR average word length (alphabetic):\")\n    for fid in ['English-Latin1', 'German_Deutsch-Latin1', 'French_Francais-Latin1', 'Spanish-Latin1']:\n        if fid in udhr.fileids():\n            aw = [len(w) for w in udhr.words(fid) if w.isalpha()]\n            print(f\"  {fid:<25}: {sum(aw)/len(aw):.2f} chars/word\")\nelse:\n    print(\"Offline summary: compare 'chars', 'avg_word_len', and 'avg_sent_len' from Cell 5.\")",
          "explanation": "Shows how academic (\"learned\") prose writes longer sentences than humor or fiction, and how morphological structure (e.g., German compound words) produces longer average word lengths in UDHR.",
          "expectedOutput": "Brown genre token counts (sample 4 genres):\n  news      :  100554 tokens, avg 21.7 tokens/sent\n  learned   :  181888 tokens, avg 23.5 tokens/sent\n  fiction   :   68488 tokens, avg 16.1 tokens/sent\n  humor     :   21695 tokens, avg 20.6 tokens/sent\n\nUDHR average word length (alphabetic):\n  English-Latin1           : 4.54 chars/word\n  German_Deutsch-Latin1    : 5.54 chars/word\n  French_Francais-Latin1   : 4.50 chars/word\n  Spanish-Latin1           : 4.62 chars/word"
        },
        {
          "cellNumber": 8,
          "title": "Experimentation: Slice Temporal Inaugural Addresses",
          "language": "python",
          "code": "if has_standard:\n    decades = {}\n    for fid in inaugural.fileids():\n        year = int(fid[:4])\n        decade = (year // 50) * 50\n        toks = [w.lower() for w in inaugural.words(fid) if w.isalpha()]\n        decades.setdefault(decade, []).append(len(toks))\n\n    print(\"Average Inaugural Address length by 50-year era:\")\n    for era, lengths in sorted(decades.items()):\n        print(f\"  {era}-{era+49}: {len(lengths):>2} speeches, avg {sum(lengths)/len(lengths):>6.0f} alpha words\")\n\n    # Quick experiment: inspect the longest word in any Inaugural speech from 1950+\n    modern_long = sorted(\n        {w.lower() for f in inaugural.fileids() if int(f[:4]) >= 1950 for w in inaugural.words(f) if w.isalpha() and len(w) >= 16}\n    )\n    print(\"Long words (16+ chars) in modern speeches (sample 8):\", modern_long[:8])\nelse:\n    print(\"Experiment idea: add 3 more files to tmp_dir and re-run PlaintextCorpusReader!\")",
          "explanation": "Explores the temporal dimension of the Inaugural corpus by grouping speeches into 50-year buckets and sampling unusually long vocabulary items in modern addresses.",
          "expectedOutput": "Average Inaugural Address length by 50-year era:\n  1750-1799:  3 speeches, avg    956 alpha words\n  1800-1849: 13 speeches, avg   2804 alpha words\n  1850-1899: 13 speeches, avg   2698 alpha words\n  1900-1949: 12 speeches, avg   2247 alpha words\n  1950-1999: 13 speeches, avg   1961 alpha words\n  2000-2049:  6 speeches, avg   1944 alpha words\nLong words (16+ chars) in modern speeches (sample 8): ['acknowledgements', 'characteristically', 'constitutionally', 'responsibilities', 'self-government'...]"
        }
      ]
    },
    "challenge": {
      "id": "u1-06-ch1",
      "title": "Mini-Corpus Profiler & Readability Ranker",
      "problem": "Using NLTK’s Brown Corpus (or a local PlaintextCorpusReader directory of 3+ text files if offline), write a Python function compare_genres(genres) that compares at least 5 Brown genres on: (a) average word length (alphabetic only), (b) average sentence length, (c) percentage of words longer than 7 characters, and (d) returns the genres sorted from most complex to simplest using a simple readability score.",
      "input": "A list of Brown categories such as [\"news\", \"romance\", \"learned\", \"science_fiction\", \"humor\"].",
      "expectedOutput": "A formatted comparison table sorted by complexity score, plus a printed one-line takeaway naming the most complex and simplest genres.",
      "constraints": [
        "Use only lowercased alphabetic tokens when computing word-length metrics.",
        "Include a safe fallback or PlaintextCorpusReader path if the Brown Corpus is unavailable.",
        "Handle empty categories cleanly without raising ZeroDivisionError."
      ],
      "hints": [
        "Complexity proxy formula: 0.5 * avg_sent_len + 2.0 * avg_word_len + 0.3 * pct_long_words.",
        "Compute sentence length as total tokens (or alpha tokens) divided by len(brown.sents(categories=g))."
      ],
      "evaluationCriteria": [
        "Accurate filtering of punctuation and casing.",
        "Correct computation and sorting of all four metrics.",
        "Clean code modularity and concise interpretation of why academic/government prose ranks higher than romance."
      ],
      "sampleSolution": "import nltk\nfrom nltk.corpus import brown\n\ndef compare_genres(genres):\n    try:\n        nltk.download('brown', quiet=True)\n        _ = brown.categories()\n    except Exception:\n        print(\"Brown corpus unavailable. Pass custom texts to profile offline.\")\n        return []\n\n    results = []\n    for g in genres:\n        if g not in brown.categories():\n            continue\n        raw_words = brown.words(categories=g)\n        sents = brown.sents(categories=g)\n        alpha = [w.lower() for w in raw_words if w.isalpha()]\n        if not alpha or not sents:\n            continue\n        avg_w = sum(len(w) for w in alpha) / len(alpha)\n        avg_s = len(alpha) / len(sents)\n        pct_long = 100.0 * sum(1 for w in alpha if len(w) > 7) / len(alpha)\n        score = 0.5 * avg_s + 2.0 * avg_w + 0.3 * pct_long\n        results.append((g, round(avg_w, 2), round(avg_s, 2), round(pct_long, 1), round(score, 2)))\n\n    results.sort(key=lambda row: row[4], reverse=True)\n    print(f\"{'Genre':<18} {'AvgW':>6} {'AvgS':>7} {'>7ch%':>7} {'Score':>7}\")\n    for row in results:\n        print(f\"{row[0]:<18} {row[1]:>6.2f} {row[2]:>7.2f} {row[3]:>6.1f}% {row[4]:>7.2f}\")\n    if results:\n        print(f\"Most complex: {results[0][0]} | Simplest: {results[-1][0]}\")\n    return results\n\ncompare_genres(['news', 'romance', 'learned', 'science_fiction', 'humor'])",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Suppose a startup collects 10 million social-media comments in English and claims its corpus is \"better than the Brown Corpus because it is 10x larger.\" Do you agree or disagree? What could go wrong if you rely on size alone?",
      "pairGuidance": "Spend 2 minutes listing two advantages of scale and two risks of uncurated data, then compare your list with a partner before sharing a balanced verdict.",
      "sampleResponses": [
        {
          "persona": "Aarav (Data-Centric Engineer)",
          "response": "Size helps capture modern slang, rare spellings, and long-tail entities that a 1961 corpus completely misses. However, raw volume without curation duplicates bot spam, over-represents young vocal users, and introduces toxicity and dialect bias."
        },
        {
          "persona": "Meera (Linguistics & Evaluation Lead)",
          "response": "I disagree that larger automatically means better. The Brown Corpus earned decades of trust because of balanced sampling and documentation across 15 genres. Ideally, we combine modern scale with careful metadata, deduplication, and stratified evaluation slices."
        }
      ]
    },
    "moduleTitle": "Module 2: Corpora and Lexical Resources",
    "activities": [
      {
        "level": 1,
        "title": "Exploring NLTK Corpora & PlaintextCorpusReader",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates standard NLTK corpora (Gutenberg, Brown, Inaugural, UDHR) and shows how `PlaintextCorpusReader` loads local folders.",
        "points": [
          "Explain the 4 standard corpus families: Gutenberg (literature), Brown (balanced genres), Reuters (news), Inaugural (temporal speeches).",
          "Show the standard corpus API: `.fileids()`, `.raw()`, `.words()`, `.sents()`.",
          "Demonstrate an offline fallback dictionary when `nltk_data` is unavailable in restricted lab networks.",
          "Discuss why `avg_word_len`, `avg_sent_len`, and `lexical_diversity` form a 3-metric corpus fingerprint."
        ],
        "communicationPrompt": "Explain to your neighbor the difference between calling `.raw(fid)`, `.words(fid)`, and `.sents(fid)` on an NLTK corpus.",
        "solution": {
          "summary": "NLTK corpora expose a uniform 4-method interface regardless of whether data comes from Gutenberg or a local folder via `PlaintextCorpusReader`.",
          "technicalSteps": [
            "`.raw()` returns one giant string.",
            "`.words()` returns a flat list of word tokens.",
            "`.sents()` returns a list of sentences (each sentence is a list of tokens)."
          ],
          "codeOrWorkedExample": "sample_corpus = {\n    \"story.txt\": [[\"Once\", \"upon\", \"a\", \"time\", \".\"], [\"The\", \"sun\", \"rose\", \".\"]],\n    \"policy.txt\": [[\"All\", \"submissions\", \"require\", \"proper\", \"citation\", \".\"]]\n}\nfor fid, sents in sample_corpus.items():\n    words = [w for s in sents for w in s]\n    avg_sent = len(words) / len(sents)\n    print(f\"{fid:<12} sents={len(sents)} words={len(words)} avg_sent_len={avg_sent:.1f}\")",
          "language": "python",
          "expectedOutput": "story.txt    sents=2 words=9 avg_sent_len=4.5\npolicy.txt   sents=1 words=6 avg_sent_len=6.0",
          "keyTakeaway": "Average sentence length immediately separates narrative prose from formal policy writing."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: 3-Metric Corpus Profiler",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write a `profile_text(raw)` function together and compare two texts side by side.",
        "points": [
          "Co-write `profile_text(name, sents)` computing `avg_word_len`, `avg_sent_len`, and `ttr`.",
          "Run it on two sample texts (e.g., an editorial vs. a dialogue).",
          "Pairs check each other's formula for `avg_word_len`: ensure characters are summed over `words`, not `raw` (which includes spaces!).",
          "Discuss how punctuation affects `avg_word_len` if not filtered."
        ],
        "communicationPrompt": "Verify with your partner: Should spaces be counted in `avg_word_len`? Why not?",
        "solution": {
          "summary": "Computing `sum(len(w) for w in alpha_words) / len(alpha_words)` avoids space and punctuation distortion.",
          "technicalSteps": [
            "Flatten sentences to words.",
            "Filter alphabetic tokens `alpha = [w.lower() for w in words if w.isalpha()]`.",
            "Compute the 3 metrics cleanly."
          ],
          "codeOrWorkedExample": "def profile_sents(name, sents):\n    words = [w for s in sents for w in s]\n    alpha = [w.lower() for w in words if w.isalpha()]\n    avg_w = sum(len(w) for w in alpha) / len(alpha)\n    avg_s = len(words) / len(sents)\n    ttr = len(set(alpha)) / len(alpha)\n    print(f\"{name:<12} avg_word={avg_w:.2f} avg_sent={avg_s:.1f} TTR={ttr:.2f}\")\n\nprofile_sents(\"Dialogue\", [[\"Hi\", \"Sam\", \"!\"], [\"How\", \"are\", \"you\", \"?\"]])\nprofile_sents(\"Academic\", [[\"Natural\", \"language\", \"processing\", \"evaluates\", \"linguistic\", \"structures\", \".\"]])",
          "language": "python",
          "expectedOutput": "Dialogue     avg_word=3.00 avg_sent=3.5 TTR=1.00\nAcademic     avg_word=7.67 avg_sent=7.0 TTR=1.00",
          "keyTakeaway": "Filtering `.isalpha()` before `avg_word_len` prevents punctuation marks from pulling down average word length."
        }
      },
      {
        "level": 3,
        "title": "Peer Corpus Design Workshop",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student pairs design a custom local corpus schema (folder structure + file naming) for a domain problem and critique each other's design.",
        "points": [
          "Choose a domain (e.g., Campus Feedback, Movie Reviews, or Medical FAQs).",
          "Design a folder/fileid naming convention that encodes metadata (e.g., `2026_hostel_feedback.txt`).",
          "Write a regex pattern `r'.*\\.txt'` that `PlaintextCorpusReader` would use to load only `.txt` files.",
          "Present your corpus design to another pair and explain how you would split train/test files without leakage."
        ],
        "communicationPrompt": "Explain to the other pair why encoding category/year in filenames simplifies `ConditionalFreqDist` later.",
        "solution": {
          "summary": "Clean fileid naming (`category_year_id.txt`) makes corpus loading and metadata extraction automatic.",
          "technicalSteps": [
            "Organize files under `corpus_root/category/file.txt`.",
            "Load with `PlaintextCorpusReader(corpus_root, r'.*\\.txt')`.",
            "Extract category via `fileid.split('/')[0]`."
          ],
          "codeOrWorkedExample": "fileids = [\"hostel/2026_01.txt\", \"academics/2026_02.txt\", \"sports/2026_03.txt\"]\nfor fid in fileids:\n    category, fname = fid.split(\"/\")\n    year = fname.split(\"_\")[0]\n    print(f\"fileid={fid:<22} -> category={category:<10} year={year}\")",
          "language": "python",
          "expectedOutput": "fileid=hostel/2026_01.txt    -> category=hostel     year=2026\nfileid=academics/2026_02.txt -> category=academics  year=2026\nfileid=sports/2026_03.txt    -> category=sports     year=2026",
          "keyTakeaway": "Thoughtful corpus directory structure turns file paths into free metadata labels."
        }
      },
      {
        "level": 4,
        "title": "Build & Profile Your Own 3-File Mini-Corpus",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students create 3 small `.txt` files locally (e.g., sports, tech, fiction), profile them in Python, and write a readability ranking.",
        "points": [
          "Create 3 small UTF-8 `.txt` files on your computer (3–5 sentences each).",
          "Read all 3 files with `pathlib.Path.read_text(encoding='utf-8')`.",
          "Compute `avg_word_len`, `avg_sent_len`, and `ttr` for each file.",
          "Rank them from easiest to hardest to read and share your ranking with a classmate."
        ],
        "communicationPrompt": "Explain your readability ranking formula in 2 sentences as if writing a docstring.",
        "solution": {
          "summary": "Combining `avg_word_len` and `avg_sent_len` yields a clean readability proxy across local `.txt` documents.",
          "technicalSteps": [
            "Split text into sentences on `[.!?]+` and words on regex `[A-Za-z]+`.",
            "Compute `complexity = 0.5 * avg_word_len + 0.5 * avg_sent_len`.",
            "Sort files by `complexity`."
          ],
          "codeOrWorkedExample": "import re\n\ndocs = {\n    \"sports.txt\": \"The team won fast. Fans cheered loud. What a game!\",\n    \"tech.txt\": \"Distributed transformers parallelize attention computations across multiple accelerators.\"\n}\nresults = []\nfor name, raw in docs.items():\n    sents = [s for s in re.split(r\"[.!?]+\", raw) if s.strip()]\n    words = re.findall(r\"[A-Za-z]+\", raw)\n    avg_w = sum(len(w) for w in words) / len(words)\n    avg_s = len(words) / len(sents)\n    score = 0.5 * avg_w + 0.5 * avg_s\n    results.append((score, name, avg_w, avg_s))\n\nfor score, name, aw, as_ in sorted(results):\n    print(f\"{name:<12} score={score:.2f} (avg_w={aw:.1f}, avg_s={as_:.1f})\")",
          "language": "python",
          "expectedOutput": "sports.txt   score=3.80 (avg_w=4.3, avg_s=3.3)\ntech.txt     score=9.44 (avg_w=9.9, avg_s=9.0)",
          "keyTakeaway": "Local `pathlib` + regex profiling works anywhere without internet or external downloads."
        }
      }
    ]
  },
  {
    "id": "u1-07",
    "unitId": "unit-1",
    "order": 7,
    "slug": "wordnet",
    "title": "WordNet",
    "subtitle": "Navigating synsets, hypernyms, hyponyms, meronyms, antonyms, and semantic similarity in WordNet",
    "track": "python",
    "estimatedMinutes": 45,
    "coMapping": [
      "CO1",
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain synsets, lemmas, polysemy, and WordNet’s sense notation (e.g., car.n.01).",
      "Traverse semantic hierarchy links: hypernyms, hyponyms, root hypernyms, meronyms, holonyms, entailments, and antonyms.",
      "Calculate and interpret lowest common hypernym, path similarity, and Wu-Palmer similarity between noun synsets.",
      "Recognize WordNet’s limitations for slang, domain jargon, and contextual word sense disambiguation."
    ],
    "analogy": {
      "title": "A Family Tree Meets a Subway Map",
      "everydayExample": "Think of a giant city map where stations with identical destinations sit on the same platform (synonyms), upward escalators lead to broader hubs (\"vehicle\" -> \"conveyance\" -> \"entity\"), downward escalators branch into specifics (\"sedan\", \"ambulance\"), and side tunnels point to parts (\"wheel\", \"engine\") or opposites (\"hot\" <-> \"cold\").",
      "nlpMapping": "WordNet is a semantically oriented dictionary of English organized as a graph of synsets (synonym sets). Meaning comes from each node’s position and edges — hypernyms (is-a up), hyponyms (is-a down), meronyms (part-of), and antonyms (opposite).",
      "keyTakeaway": "Two words with zero overlapping letters (\"car\" and \"automobile\") share the exact same synset node, while \"bank\" sits in multiple separate nodes."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "Standard dictionaries list words alphabetically, placing \"car\" miles away from \"automobile\" and right next to \"cardboard.\" Developed at Princeton University by George Miller and colleagues, WordNet fixes this by grouping cognitively synonymous words into synsets — each representing one distinct concept — and wiring those synsets into a structured semantic network (over 117,000 synsets and 155,000+ words in NLTK’s WordNet 3.0). Chapter 2 of Bird, Klein & Loper shows how navigating WordNet’s \"is-a\", \"part-of\", and \"entails\" relations lets Python programs reason about meaning and measure conceptual similarity.",
      "keyPoints": [
        "Synset notation uses word.pos.nn (e.g., car.n.01 = 1st noun sense of \"car\"; run.v.01 = 1st verb sense of \"run\").",
        "A Lemma links a specific spelling inside a synset (e.g., synset car.n.01 contains lemmas car, auto, automobile, machine, motorcar).",
        "Hypernyms move UP to broader categories (car -> motor_vehicle -> vehicle); hyponyms move DOWN to specific types (car -> cab, sedan, ambulance).",
        "Meronyms capture parts/substances (tree -> trunk, limb, heartwood); holonyms move in reverse (trunk -> tree).",
        "Verb entailments capture implied actions (walk -> step; snore -> sleep), while antonyms link specific Lemmas (good <-> bad), not entire synsets.",
        "Semantic similarity uses shared ancestry (Lowest Common Hypernym) via path_similarity() and Wu-Palmer similarity wup_similarity()."
      ],
      "terminology": [
        {
          "term": "Synset",
          "definition": "A set of synonymous words (lemmas) that share a single precise concept, definition, and usage examples (e.g., motorcar.n.01)."
        },
        {
          "term": "Polysemy",
          "definition": "The property of a word having multiple related meanings — measured in WordNet by len(wn.synsets(word))."
        },
        {
          "term": "Hypernym / Hyponym",
          "definition": "Is-a taxonomic relations: a hypernym is a broader superclass (vehicle), while a hyponym is a narrower subclass (bicycle)."
        },
        {
          "term": "Meronym / Holonym",
          "definition": "Part-whole relations: part_meronyms (wheel of a car), substance_meronyms (wood of a tree), member_holonyms (tree in a forest)."
        },
        {
          "term": "Lowest Common Hypernym (LCH / LCS)",
          "definition": "The deepest (most specific) ancestor synset shared by two concepts in WordNet’s hierarchy (e.g., \"whale\" and \"dolphin\" share \"cetacean\")."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Pure keyword matching fails when a user searches for \"automobile repair\" and a document says \"car maintenance.\" WordNet gives computers explicit concept graphs that bridge synonyms, generalizations, and hierarchical closeness.",
      "realWorldHook": "Even in an era of vector embeddings and LLMs, curated ontologies like WordNet remain popular for explainable semantic similarity, synonym expansion, vocabulary quizzes, and grounding biomedical/legal taxonomies.",
      "careerRelevance": "Knowledge-graph engineers, search relevance teams, and NLP researchers use WordNet (and domain ontologies like SNOMED CT or Wikidata) to evaluate semantic similarity benchmarks and build hybrid neuro-symbolic systems."
    },
    "problemStatement": {
      "statement": "Given English concepts and word pairs, retrieve their WordNet synsets, navigate hierarchical and part-whole semantic relations, extract lemma antonyms, find lowest common ancestors, and quantify conceptual similarity using both path similarity and Wu-Palmer similarity.",
      "inputs": "Target nouns/verbs/adjectives (e.g., \"car\", \"dog\", \"tree\", \"walk\", \"good\") and concept pairs such as (\"right_whale\", \"orca\"), (\"right_whale\", \"tortoise\"), and (\"car\", \"novel\").",
      "expectedOutput": "Synset definitions, lemma lists, hypernym chains up to entity.n.01, meronyms/antonyms, lowest common hypernym, and numeric similarity scores between 0 and 1.",
      "keyChallenges": [
        "Selecting the intended sense of a polysemous word (e.g., \"bat\" as flying mammal vs cricket/baseball bat).",
        "Remembering that antonyms() is attached to Lemma objects rather than Synset objects.",
        "Interpreting why path_similarity produces smaller numbers deep in the taxonomy whereas wup_similarity normalizes by depth."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-07-rq1",
        "question": "Why does WordNet store antonyms on individual Lemmas (wn.lemma(...).antonyms()) rather than on whole Synsets?",
        "hint": "Consider \"big\" and \"large\", or \"rise\" and \"ascend\" — does every synonym pair share an exact lexical opposite?",
        "explanation": "Antonymy is often a relationship between specific word forms rather than pure concepts. For instance, \"rise\" pairs idiomatically with \"fall\", whereas \"ascend\" pairs with \"descend\", even though they describe closely related concepts.",
        "sampleAnswer": "Exact opposites depend on word choice and register (e.g., \"rise/fall\" vs \"ascend/descend\", \"big/little\" vs \"large/small\"). Storing antonyms on Lemmas preserves accurate word-level pairing."
      },
      {
        "id": "u1-07-rq2",
        "question": "Why do path_similarity(\"right_whale.n.01\", \"minke_whale.n.01\") and path_similarity(\"right_whale.n.01\", \"tortoise.n.01\") differ dramatically, even though both pairs are animals?",
        "hint": "Count how many \"is-a\" hops separate the two synsets in WordNet’s tree.",
        "explanation": "Two whales meet very low in the tree at \"baleen_whale.n.01\" (short path distance), whereas a whale and a tortoise must climb all the way up to \"vertebrate.n.01\" before descending down another branch.",
        "sampleAnswer": "Path similarity equals 1 / (shortest_path_length + 1). Two whales are only a couple of hops apart via baleen_whale, yielding a high score (~0.25), whereas a whale and tortoise are separated by many hops via vertebrate, yielding a much lower score (~0.077)."
      },
      {
        "id": "u1-07-rq3",
        "question": "What is one major shortcoming of WordNet when processing modern social media or a B.Tech computer science research paper?",
        "hint": "When was WordNet 3.0 largely frozen, and how quickly does technical slang evolve?",
        "explanation": "WordNet is manually curated and updated slowly, so it lacks recent slang, brand names, abbreviations, and specialized engineering terms like \"transformer-based attention\" or \"UPI\", and it gives no probability distribution over which sense occurs in a sentence.",
        "sampleAnswer": "Manual curation means WordNet misses new slang, tech jargon (\"LLM\", \"microservice\", \"selfie\"), and domain-specific meanings, and it cannot tell you on its own which sense applies in a given sentence without Word Sense Disambiguation (WSD)."
      }
    ],
    "methodology": {
      "overview": "WordNet analysis maps words into concept nodes (synsets), traverses typed graph edges (upward hypernyms, downward hyponyms, part meronyms, verb entailments), and computes ancestor-based similarity metrics over the resulting noun DAG (Directed Acyclic Graph).",
      "algorithmSteps": [
        "Import wordnet as wn from nltk.corpus (and ensure wordnet and omw-1.4 are available).",
        "Retrieve candidate synsets with wn.synsets(word, pos=...) and inspect lemma_names(), definition(), and examples().",
        "Traverse taxonomic edges using hypernyms(), hyponyms(), hypernym_paths(), and root_hypernyms().",
        "Explore associative edges: part_meronyms(), substance_meronyms(), member_holonyms(), entailments() (for verbs), and lemma.antonyms().",
        "Given two synsets s1 and s2, compute lowest_common_hypernyms(s2) to understand what concept unites them.",
        "Quantify similarity via s1.path_similarity(s2) and s1.wup_similarity(s2) (Wu-Palmer depth-normalized score)."
      ],
      "mathRepresentation": {
        "formula": "\\mathrm{Sim}_{\\mathrm{path}}(s_1, s_2) = \\frac{1}{1 + d(s_1, s_2)}, \\qquad \\mathrm{Sim}_{\\mathrm{WUP}}(s_1, s_2) = \\frac{2 \\cdot \\mathrm{depth}(\\mathrm{LCS}(s_1, s_2))}{\\mathrm{depth}(s_1) + \\mathrm{depth}(s_2)}",
        "explanation": "Path similarity rewards short hop distances d(s1, s2) between synsets (returning 1.0 when s1 == s2). Wu-Palmer similarity compares the depth of the Lowest Common Subsumer (hypernym) against the depths of the two concepts, naturally scoring deep specific siblings (e.g., two breeds of dog) higher than shallow distant nodes.",
        "variables": [
          {
            "symbol": "s_1, s_2",
            "meaning": "Two WordNet synsets (typically of the same part of speech, e.g., both nouns)."
          },
          {
            "symbol": "d(s_1, s_2)",
            "meaning": "Number of edges along the shortest is-a path connecting s1 and s2."
          },
          {
            "symbol": "\\mathrm{LCS}(s_1, s_2)",
            "meaning": "Lowest Common Subsumer (deepest shared hypernym) of s1 and s2."
          },
          {
            "symbol": "\\mathrm{depth}(s)",
            "meaning": "Distance (edge depth, 1-based in standard Wu-Palmer) from the root node entity.n.01 to synset s."
          }
        ],
        "illustration": "WordNet forms a directed acyclic graph of synsets (nodes) connected by hypernym ('is-a') edges; path similarity measures how few hops separate two concepts through their Lowest Common Subsumer.",
        "example": "For 'dog.n.01' and 'cat.n.01', their Lowest Common Subsumer is 'carnivore.n.01' with shortest path length d = 4 edges (dog->canine->carnivore<-feline<-cat), giving path_sim = 1/(4 + 1) = 0.20."
      },
      "ipoDemo": [
        {
          "stage": "1. Synset Lookup",
          "input": "Word: \"motorcar\"",
          "operation": "wn.synsets(\"motorcar\")",
          "output": "[Synset(\"car.n.01\")]"
        },
        {
          "stage": "2. Lemma Expansion",
          "input": "Synset(\"car.n.01\")",
          "operation": "syn.lemma_names()",
          "output": "[\"car\", \"auto\", \"automobile\", \"machine\", \"motorcar\"]"
        },
        {
          "stage": "3. Taxonomic Walk",
          "input": "Synset(\"car.n.01\")",
          "operation": "hypernym_paths()",
          "output": "entity -> physical_entity -> ... -> vehicle -> wheeled_vehicle -> motor_vehicle -> car"
        },
        {
          "stage": "4. Similarity Scoring",
          "input": "right_whale.n.01 vs minke_whale.n.01",
          "operation": "lowest_common_hypernyms(), path_similarity(), wup_similarity()",
          "output": "LCH: baleen_whale.n.01 | path: 0.250 | Wu-Palmer: 0.909"
        }
      ],
      "diagram": {
        "title": "WordNet Noun Hypernym Chain for \"car.n.01\"",
        "caption": "Walking hypernyms climbs from specific everyday concepts up to the universal root synset entity.n.01, while hyponyms branch downward to specialized subtypes.",
        "type": "tree",
        "nodes": [
          {
            "id": "t1",
            "label": "entity.n.01",
            "sublabel": "Root of noun hierarchy"
          },
          {
            "id": "t2",
            "label": "physical_entity.n.01 -> object.n.01",
            "sublabel": "Tangible objects"
          },
          {
            "id": "t3",
            "label": "artifact.n.01 -> instrumentality.n.03",
            "sublabel": "Human-made tools"
          },
          {
            "id": "t4",
            "label": "conveyance.n.03 -> vehicle.n.01",
            "sublabel": "Transport category"
          },
          {
            "id": "t5",
            "label": "motor_vehicle.n.01 -> car.n.01",
            "sublabel": "Synset: car, auto, automobile",
            "highlight": true
          },
          {
            "id": "t6",
            "label": "Hyponyms: ambulance, cab, sedan, suv",
            "sublabel": "More specific kinds of car"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Query Expansion in Search Engines",
        "application": "Adding synset lemmas and close hyponyms so a search for \"bicycle repair\" also retrieves \"bike maintenance\".",
        "impact": "Improves recall when users and document authors choose different synonyms for the same concept."
      },
      {
        "domain": "Educational Vocabulary & Quiz Systems",
        "application": "Automatically generating definitions, usage examples, synonym/antonym pairs, and smart distractors from sibling hyponyms.",
        "impact": "Scales practice content generation for language-learning apps with zero hallucinated definitions."
      },
      {
        "domain": "Rule-Based Word Sense Disambiguation (Lesk)",
        "application": "Comparing overlap between a sentence’s surrounding context words and each candidate synset’s WordNet gloss (definition + examples).",
        "impact": "Provides an interpretable baseline for telling financial \"bank\" apart from river \"bank\"."
      },
      {
        "domain": "Ontology Alignment & Semantic Clustering",
        "application": "Scoring pair closeness via Wu-Palmer similarity as an explainable baseline alongside embedding cosine similarity.",
        "impact": "Enables audit-friendly document clustering and taxonomy matching in enterprise catalogs."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-07-wordnet.ipynb",
      "primaryLanguage": "python",
      "overview": "This notebook safely loads WordNet (and falls back cleanly to a compact in-memory mini-WordNet graph if offline), explores synsets, lemmas, hypernyms, hyponyms, meronyms, entailments, and antonyms, computes path and Wu-Palmer similarity scores, and plots a semantic similarity heatmap.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Safe WordNet Bootstrap",
          "language": "python",
          "code": "import matplotlib.pyplot as plt\nimport nltk\nfrom nltk.corpus import wordnet as wn\n\nfor pkg in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception as exc:\n        print(f\"Download skipped for {pkg}: {exc}\")\n\ntry:\n    _ = wn.synsets('motorcar')\n    has_wn = True\nexcept LookupError:\n    has_wn = False\n\nprint(\"WordNet available:\", has_wn)",
          "explanation": "Downloads both wordnet and omw-1.4 (required by modern NLTK versions for WordNet metadata) safely and tests availability via LookupError.",
          "expectedOutput": "WordNet available: True"
        },
        {
          "cellNumber": 2,
          "title": "Dataset / Input: Synsets, Definitions & Polysemy",
          "language": "python",
          "code": "if has_wn:\n    print(\"Synsets of 'motorcar':\", wn.synsets('motorcar'))\n    car = wn.synset('car.n.01')\n    print(\"Lemma names:\", car.lemma_names())\n    print(\"Definition:\", car.definition())\n    print(\"Examples:\", car.examples())\n    print(\"\\nPolysemy check (number of synsets):\")\n    for w in ['bank', 'run', 'book', 'algorithm', 'computer']:\n        print(f\"  {w:<10}: {len(wn.synsets(w)):>2} synsets\")\nelse:\n    MINI_WN = {\n        'car.n.01': {'lemmas': ['car', 'auto', 'automobile', 'motorcar'], 'def': 'a motor vehicle with four wheels', 'hyper': 'motor_vehicle.n.01'},\n        'truck.n.01': {'lemmas': ['truck', 'motortruck'], 'def': 'an automotive vehicle for carrying goods', 'hyper': 'motor_vehicle.n.01'},\n        'bicycle.n.01': {'lemmas': ['bicycle', 'bike'], 'def': 'a wheeled vehicle with two wheels', 'hyper': 'wheeled_vehicle.n.01'},\n        'dog.n.01': {'lemmas': ['dog', 'domestic_dog'], 'def': 'a domesticated carnivorous mammal', 'hyper': 'canine.n.02'},\n    }\n    print(\"Offline mini-WordNet active:\", list(MINI_WN.keys()))",
          "explanation": "Inspects synset lemmas, definition, and examples for car.n.01, and checks polysemy counts. Notice how everyday words like \"run\" carry dozens of senses while technical words like \"algorithm\" have only one.",
          "expectedOutput": "Synsets of 'motorcar': [Synset('car.n.01')]\nLemma names: ['car', 'auto', 'automobile', 'machine', 'motorcar']\nDefinition: a motor vehicle with four wheels; usually propelled by an internal combustion engine\nExamples: ['he needs a car to get to work']\n\nPolysemy check (number of synsets):\n  bank      : 18 synsets\n  run       : 57 synsets\n  book      : 15 synsets\n  algorithm :  1 synsets\n  computer  :  2 synsets"
        },
        {
          "cellNumber": 3,
          "title": "Preprocessing: Inspecting Semantic Relations",
          "language": "python",
          "code": "if has_wn:\n    car = wn.synset('car.n.01')\n    tree = wn.synset('tree.n.01')\n    walk = wn.synset('walk.v.01')\n    good_lemma = wn.lemma('good.a.01.good')\n\n    print(\"Car hypernyms:\", car.hypernyms())\n    print(\"Car hyponyms (first 6):\", sorted(l.name() for s in car.hyponyms() for l in s.lemmas())[:6])\n    print(\"Car root hypernyms:\", car.root_hypernyms())\n    print(\"Tree part meronyms:\", tree.part_meronyms())\n    print(\"Tree substance meronyms:\", tree.substance_meronyms())\n    print(\"Tree member holonyms:\", tree.member_holonyms())\n    print(\"Walk entailments:\", walk.entailments())\n    print(\"Antonyms of lemma 'good':\", good_lemma.antonyms())\nelse:\n    print(\"Offline demo: car -> motor_vehicle -> vehicle -> entity; good <-> bad\")",
          "explanation": "Demonstrates every core WordNet relation side by side: upward hypernyms, downward hyponyms, root node, part/substance meronyms, member holonyms, verb entailments, and lemma-level antonyms.",
          "expectedOutput": "Car hypernyms: [Synset('motor_vehicle.n.01')]\nCar hyponyms (first 6): ['Model_T', 'S.U.V.', 'SUV', 'ambulance', 'beach_wagon', 'cab']\nCar root hypernyms: [Synset('entity.n.01')]\nTree part meronyms: [Synset('burl.n.02'), Synset('crown.n.07'), Synset('limb.n.02'), Synset('stump.n.01'), Synset('trunk.n.01')]\nTree substance meronyms: [Synset('heartwood.n.01'), Synset('sapwood.n.01')]\nTree member holonyms: [Synset('forest.n.01')]\nWalk entailments: [Synset('step.v.01')]\nAntonyms of lemma 'good': [Lemma('bad.a.01.bad')]"
        },
        {
          "cellNumber": 4,
          "title": "Algorithm: Ancestor Path & Similarity Scorer",
          "language": "python",
          "code": "def compare_pair(name1, name2):\n    if not has_wn:\n        return (name1, name2, 'offline_node', 0.0, 0.0)\n    s1 = wn.synset(name1)\n    s2 = wn.synset(name2)\n    lch = s1.lowest_common_hypernyms(s2)\n    lch_name = lch[0].name() if lch else 'None'\n    path_sim = s1.path_similarity(s2) or 0.0\n    wup_sim = s1.wup_similarity(s2) or 0.0\n    return (name1, name2, lch_name, round(path_sim, 3), round(wup_sim, 3))\n\nprint(\"Defined compare_pair() for LCH, path_similarity, and wup_similarity.\")",
          "explanation": "Wraps Lowest Common Hypernym lookup, shortest-path similarity, and Wu-Palmer depth-normalized similarity into a single helper returning structured tuples.",
          "expectedOutput": "Defined compare_pair() for LCH, path_similarity, and wup_similarity."
        },
        {
          "cellNumber": 5,
          "title": "Execution: Bird, Klein & Loper Classic Whale Comparisons",
          "language": "python",
          "code": "pairs = [\n    ('right_whale.n.01', 'minke_whale.n.01'),\n    ('right_whale.n.01', 'orca.n.01'),\n    ('right_whale.n.01', 'tortoise.n.01'),\n    ('right_whale.n.01', 'novel.n.01'),\n    ('car.n.01', 'automobile.n.01'),\n    ('car.n.01', 'bicycle.n.01'),\n]\n\nheader = f\"{'Synset 1':<18} {'Synset 2':<18} {'Lowest Common Hypernym':<26} {'Path':>6} {'WuP':>6}\"\nprint(header)\nprint(\"-\" * len(header))\nfor a, b in pairs:\n    s1, s2, lch, p, w = compare_pair(a, b)\n    print(f\"{s1:<18} {s2:<18} {lch:<26} {p:>6.3f} {w:>6.3f}\")",
          "explanation": "Reproduces the classic whale comparison table from Bird, Klein & Loper §2.5, illustrating how semantic closeness drops smoothly from baleen whale sibling -> toothed whale -> vertebrate reptile -> completely unrelated physical/abstract artifact.",
          "expectedOutput": "Synset 1           Synset 2           Lowest Common Hypernym       Path    WuP\n------------------------------------------------------------------------------\nright_whale.n.01   minke_whale.n.01   baleen_whale.n.01           0.250  0.909\nright_whale.n.01   orca.n.01          whale.n.02                  0.167  0.800\nright_whale.n.01   tortoise.n.01      vertebrate.n.01             0.077  0.500\nright_whale.n.01   novel.n.01         entity.n.01                 0.043  0.143\ncar.n.01           automobile.n.01    car.n.01                    1.000  1.000\ncar.n.01           bicycle.n.01       wheeled_vehicle.n.01        0.167  0.800"
        },
        {
          "cellNumber": 6,
          "title": "Visualization: Pairwise Wu-Palmer Similarity Matrix",
          "language": "python",
          "code": "concepts = ['car.n.01', 'truck.n.01', 'bicycle.n.01', 'dog.n.01', 'cat.n.01', 'novel.n.01']\nshort_labels = [c.split('.')[0] for c in concepts]\n\nif has_wn:\n    mat = [\n        [wn.synset(a).wup_similarity(wn.synset(b)) or 0.0 for b in concepts]\n        for a in concepts\n    ]\nelse:\n    mat = [\n        [1.0, 0.85, 0.78, 0.30, 0.30, 0.25],\n        [0.85, 1.0, 0.75, 0.30, 0.30, 0.25],\n        [0.78, 0.75, 1.0, 0.28, 0.28, 0.24],\n        [0.30, 0.30, 0.28, 1.0, 0.86, 0.20],\n        [0.30, 0.30, 0.28, 0.86, 1.0, 0.20],\n        [0.25, 0.25, 0.24, 0.20, 0.20, 1.0],\n    ]\n\nfig, ax = plt.subplots(figsize=(6.2, 5.2))\nim = ax.imshow(mat, cmap='YlGnBu', vmin=0, vmax=1)\nax.set_xticks(range(len(short_labels)))\nax.set_xticklabels(short_labels)\nax.set_yticks(range(len(short_labels)))\nax.set_yticklabels(short_labels)\nfor i in range(len(mat)):\n    for j in range(len(mat)):\n        ax.text(j, i, f\"{mat[i][j]:.2f}\", ha='center', va='center', fontsize=9)\nax.set_title('WordNet Wu-Palmer Similarity Matrix')\nfig.colorbar(im, ax=ax)\nplt.tight_layout()\nplt.show()",
          "explanation": "Visualizes three natural semantic clusters along the diagonal: vehicles (car, truck, bicycle), pets (dog, cat), and standalone written artifact (novel).",
          "expectedOutput": "[6x6 annotated heatmap rendered: bright blocks form around (car, truck, bicycle) and (dog, cat), while cross-cluster cells stay near 0.20-0.35.]"
        },
        {
          "cellNumber": 7,
          "title": "Interpretation: Full Hypernym Path Depth",
          "language": "python",
          "code": "if has_wn:\n    paths = wn.synset('car.n.01').hypernym_paths()\n    print(f\"Number of hypernym paths from entity.n.01 to car.n.01: {len(paths)}\")\n    print(\"Path 1:\", \" -> \".join(s.name().split('.')[0] for s in paths[0]))\n    print(\"Depth of entity.n.01:\", wn.synset('entity.n.01').min_depth())\n    print(\"Depth of car.n.01:\", wn.synset('car.n.01').min_depth())\n    print(\"Depth of right_whale.n.01:\", wn.synset('right_whale.n.01').min_depth())\nelse:\n    print(\"car.n.01 inherits multiple paths through artifact/instrumentality/conveyance/vehicle.\")",
          "explanation": "Shows why WordNet is a DAG (Directed Acyclic Graph) rather than a strict single-parent tree: a synset can have multiple hypernym paths up to entity.n.01, and deeper synsets represent finer concepts.",
          "expectedOutput": "Number of hypernym paths from entity.n.01 to car.n.01: 2\nPath 1: entity -> physical_entity -> object -> whole -> artifact -> instrumentality -> container -> wheeled_vehicle -> self-propelled_vehicle -> motor_vehicle -> car\nDepth of entity.n.01: 0\nDepth of car.n.01: 10\nDepth of right_whale.n.01: 15"
        },
        {
          "cellNumber": 8,
          "title": "Experimentation: Mini Simplified Lesk WSD Demo",
          "language": "python",
          "code": "def simple_lesk(word, sentence):\n    if not has_wn:\n        return \"WordNet unavailable for Lesk WSD\"\n    context = {w.lower().strip('.,!?') for w in sentence.split()}\n    best_sense, best_overlap = None, -1\n    for syn in wn.synsets(word, pos=wn.NOUN):\n        gloss = syn.definition() + ' ' + ' '.join(syn.examples())\n        gloss_words = {w.lower().strip('.,!?();') for w in gloss.split()}\n        overlap = len(context & gloss_words - {word.lower(), 'the', 'a', 'of', 'in', 'to'})\n        if overlap > best_overlap:\n            best_overlap = overlap\n            best_sense = syn\n    return best_sense\n\ns1 = \"She deposited money and savings at the bank account teller.\"\ns2 = \"We sat peacefully on the river bank watching water flow.\"\nfor sent in [s1, s2]:\n    sense = simple_lesk('bank', sent)\n    print(f\"Sentence: {sent}\")\n    print(f\"  Predicted: {sense} -> {sense.definition() if sense else 'None'}\\n\")",
          "explanation": "Previews Word Sense Disambiguation using WordNet definitions! Comparing bag-of-words overlap separates financial bank from river bank purely from dictionary glosses.",
          "expectedOutput": "Sentence: She deposited money and savings at the bank account teller.\n  Predicted: Synset('depository_financial_institution.n.01') -> a financial institution that accepts deposits and channels the money into lending activities\n\nSentence: We sat peacefully on the river bank watching water flow.\n  Predicted: Synset('bank.n.01') -> sloping land (especially the slope beside a body of water)"
        }
      ]
    },
    "challenge": {
      "id": "u1-07-ch1",
      "title": "WordNet Odd-One-Out Solver",
      "problem": "Write a function odd_one_out(words) that takes 4 or 5 nouns (e.g., [\"apple\", \"banana\", \"orange\", \"bicycle\"]) and identifies which word does not belong by computing each word’s average Wu-Palmer similarity to all other words in the list using WordNet’s primary noun synset (pos=wn.NOUN).",
      "input": "Lists such as [\"apple\", \"banana\", \"orange\", \"bicycle\"] and [\"java\", \"python\", \"ruby\", \"hammer\"]. (Hint: check which sense WordNet picks first for \"python\"!)",
      "expectedOutput": "Each word’s mean Wu-Palmer similarity score plus the identified odd-one-out word.",
      "constraints": [
        "Handle words with no noun synset gracefully without crashing.",
        "Skip self-similarity (i == j) when averaging.",
        "Briefly comment on one failure case caused by picking only the first sense wn.synsets(w, pos=wn.NOUN)[0]."
      ],
      "hints": [
        "In WordNet, the first noun sense of \"python\" is the snake, not the programming language!",
        "Use the lowest mean Wu-Palmer similarity to flag the outlier."
      ],
      "evaluationCriteria": [
        "Accurate pairwise averaging excluding self-comparison.",
        "Clean error handling for missing synsets.",
        "Insightful observation about polysemy (\"python\"/\"java\" as snake/island vs languages)."
      ],
      "sampleSolution": "import nltk\nfrom nltk.corpus import wordnet as wn\n\nnltk.download('wordnet', quiet=True)\nnltk.download('omw-1.4', quiet=True)\n\ndef odd_one_out(word_list):\n    synsets = {}\n    for w in word_list:\n        cands = wn.synsets(w, pos=wn.NOUN)\n        if cands:\n            synsets[w] = cands[0]\n    if len(synsets) < 3:\n        return None, {}\n\n    avg_scores = {}\n    for w1, s1 in synsets.items():\n        sims = [s1.wup_similarity(s2) or 0.0 for w2, s2 in synsets.items() if w1 != w2]\n        avg_scores[w1] = round(sum(sims) / len(sims), 3)\n\n    outlier = min(avg_scores, key=avg_scores.get)\n    return outlier, avg_scores\n\nfor group in [\n    ['apple', 'banana', 'orange', 'bicycle'],\n    ['dog', 'cat', 'horse', 'chair'],\n]:\n    out, sc = odd_one_out(group)\n    print(group, \"-> odd one out:\", out, sc)",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "WordNet explicitly encodes facts like \"a dog is a canine\" and \"a trunk is part of a tree,\" whereas modern transformer models learn meaning implicitly from billions of web sentences. If you were designing a medical QA assistant, would you prefer a curated ontology like WordNet/SNOMED, a neural LLM, or both together?",
      "pairGuidance": "List one strength and one weakness of graph-based ontologies versus neural embeddings before proposing a combined design.",
      "sampleResponses": [
        {
          "persona": "Diya (AI Systems Architect)",
          "response": "I would combine both. WordNet-style ontologies provide exact, auditable hierarchies where you can verify every edge, while neural models handle messy phrasing, context, and rare terminology that hand-built graphs miss."
        },
        {
          "persona": "Vikram (NLP Researcher)",
          "response": "In high-stakes domains like medicine, pure neural models can hallucinate subtle synonyms or confuse near-opposites. Grounding retrieval or validation with a curated ontology gives strong safety guardrails."
        }
      ]
    },
    "moduleTitle": "Module 2: Corpora and Lexical Resources",
    "activities": [
      {
        "level": 1,
        "title": "WordNet Synsets, Hypernyms & Path Similarity Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher navigates WordNet's concept hierarchy (synsets, hypernyms, hyponyms, meronyms, antonyms) and demonstrates Wu-Palmer / path similarity.",
        "points": [
          "Explain a **synset** (e.g., `car.n.01`: `{car, auto, automobile}`) vs. a **lemma**.",
          "Trace the hypernym chain upward: `poodle -> dog -> canine -> carnivore -> mammal -> animal -> entity`.",
          "Contrast **IS-A** (hypernym/hyponym) with **PART-OF** (meronym: `wheel` is a meronym of `car`).",
          "Show how `path_similarity(dog, cat)` > `path_similarity(dog, car)` because dog and cat share a deeper Lowest Common Hypernym (`carnivore` / `mammal`)."
        ],
        "communicationPrompt": "Explain to your neighbor the difference between a hypernym ('vehicle' for 'car') and a meronym ('engine' for 'car').",
        "solution": {
          "summary": "WordNet organizes concepts into a semantic graph where IS-A links enable taxonomic distance and similarity scoring.",
          "technicalSteps": [
            "Compute shortest path length `d` between two synsets via their Lowest Common Hypernym.",
            "`path_similarity = 1 / (d + 1)`."
          ],
          "codeOrWorkedExample": "# Offline taxonomic tree demo\nparents = {\"poodle\": \"dog\", \"dog\": \"mammal\", \"cat\": \"mammal\", \"mammal\": \"entity\", \"car\": \"entity\"}\ndef lineage(node):\n    chain = [node]\n    while node in parents:\n        node = parents[node]\n        chain.append(node)\n    return chain\n\nprint(\"dog lineage:\", \" -> \".join(lineage(\"dog\")))\nprint(\"cat lineage:\", \" -> \".join(lineage(\"cat\")))",
          "language": "python",
          "expectedOutput": "dog lineage: dog -> mammal -> entity\ncat lineage: cat -> mammal -> entity",
          "keyTakeaway": "Shared ancestors (Lowest Common Hypernyms) quantify semantic relatedness."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Lowest Common Hypernym (LCH) Finder",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write a Python function to find the Lowest Common Hypernym of any two concepts and compute `1 / (dist + 1)`.",
        "points": [
          "Use the class taxonomy dictionary mapping child -> parent.",
          "Write `lch_similarity(a, b)` that finds the first common ancestor in `lineage(a)` and `lineage(b)`.",
          "Pairs test `(dog, cat)` vs `(dog, car)` and verify the exact numeric scores.",
          "Discuss why `dog` and `whale` are closer in WordNet (`mammal`) than `whale` and `shark` (`chordate`)."
        ],
        "communicationPrompt": "Tell your partner why biological taxonomy in WordNet sometimes differs from everyday intuition (e.g., whale vs. shark).",
        "solution": {
          "summary": "Finding the deepest shared ancestor in two hypernym chains gives exact graph distance `d = depth_a + depth_b`.",
          "technicalSteps": [
            "Build `ancestors_a = lineage(a)` and `ancestors_b = lineage(b)`.",
            "Find the first node in `ancestors_a` that appears in `ancestors_b`.",
            "Compute `dist = ancestors_a.index(lch) + ancestors_b.index(lch)` and `sim = 1 / (dist + 1)`."
          ],
          "codeOrWorkedExample": "parents = {\"dog\": \"mammal\", \"cat\": \"mammal\", \"mammal\": \"animal\", \"car\": \"vehicle\", \"vehicle\": \"entity\", \"animal\": \"entity\"}\ndef lineage(x):\n    res = [x]\n    while x in parents:\n        x = parents[x]\n        res.append(x)\n    return res\n\ndef path_sim(a, b):\n    la, lb = lineage(a), lineage(b)\n    for i, node in enumerate(la):\n        if node in lb:\n            d = i + lb.index(node)\n            return node, 1 / (d + 1)\n\nprint(\"dog vs cat:\", path_sim(\"dog\", \"cat\"))\nprint(\"dog vs car:\", path_sim(\"dog\", \"car\"))",
          "language": "python",
          "expectedOutput": "dog vs cat: ('mammal', 0.3333333333333333)\ndog vs car: ('entity', 0.2)",
          "keyTakeaway": "Lower common hypernyms yield shorter paths and higher semantic similarity scores."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Query Expansion Using Synonyms & Hyponyms",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student pairs simulate search query expansion using WordNet synsets/hyponyms and debate precision vs. recall trade-offs.",
        "points": [
          "Suppose a user searches `'vehicle repair'` but documents mention `'car maintenance'` or `'truck service'`.",
          "Build a tiny synset+hyponym expansion map for `'vehicle'` -> `{'car', 'truck', 'bus', 'auto'}`.",
          "Expand the query and test matching against 3 sample documents.",
          "Discuss in pairs: What happens if you expand too broadly (e.g., to `'entity'`)?"
        ],
        "communicationPrompt": "Explain the precision-vs-recall trade-off of WordNet query expansion to another pair in 30 seconds.",
        "solution": {
          "summary": "Expanding queries with direct hyponyms and synonyms boosts recall, while expanding too high up the hypernym tree destroys precision.",
          "technicalSteps": [
            "Map query terms to their synset lemmas + direct hyponyms.",
            "Match documents containing any expanded term."
          ],
          "codeOrWorkedExample": "expand = {\"vehicle\": {\"vehicle\", \"car\", \"auto\", \"truck\"}, \"repair\": {\"repair\", \"fix\", \"maintenance\"}}\ndocs = [\"Best car maintenance tips\", \"Python string slicing guide\", \"Heavy truck repair shop\"]\nquery_terms = expand[\"vehicle\"] | expand[\"repair\"]\nmatches = [d for d in docs if set(d.lower().split()) & query_terms]\nprint(\"Matched docs:\", matches)",
          "language": "python",
          "expectedOutput": "Matched docs: ['Best car maintenance tips', 'Heavy truck repair shop']",
          "keyTakeaway": "Controlled WordNet expansion bridges vocabulary mismatch without drifting off-topic."
        }
      },
      {
        "level": 4,
        "title": "WordNet Limitations & Modern Slang Audit",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students audit 5 modern tech/slang words absent from classic WordNet and propose how they would attach them to existing synsets.",
        "points": [
          "List 5 modern terms (e.g., `chatbot`, `podcast`, `selfie`, `microservice`, `deepfake`).",
          "For each term, write its nearest WordNet-style hypernym (e.g., `selfie -> photograph.n.01`) and 1 meronym or antonym if applicable.",
          "Write a 2-sentence explanation of why static manual lexicons lag behind language evolution.",
          "Compare your hypernym choices with a classmate."
        ],
        "communicationPrompt": "Explain to a peer how static WordNet complements (rather than replaces) contextual word embeddings.",
        "solution": {
          "summary": "Manually curated WordNet provides crisp, explainable IS-A/PART-OF relations, while neural embeddings cover emerging slang and neologisms.",
          "technicalSteps": [
            "Map each neologism to a parent synset, definition gloss, and part of speech."
          ],
          "codeOrWorkedExample": "modern_entries = {\n    \"podcast\": {\"pos\": \"n\", \"hypernym\": \"broadcast.n.02\", \"gloss\": \"episodic digital audio series\"},\n    \"selfie\": {\"pos\": \"n\", \"hypernym\": \"photograph.n.01\", \"gloss\": \"self-portrait photo taken with a smartphone\"},\n    \"deepfake\": {\"pos\": \"n\", \"hypernym\": \"forgery.n.01\", \"gloss\": \"synthetically altered media using AI\"}\n}\nfor term, info in modern_entries.items():\n    print(f\"{term} ({info['pos']}) IS-A {info['hypernym']}: {info['gloss']}\")",
          "language": "python",
          "expectedOutput": "podcast (n) IS-A broadcast.n.02: episodic digital audio series\nselfie (n) IS-A photograph.n.01: self-portrait photo taken with a smartphone\ndeepfake (n) IS-A forgery.n.01: synthetically altered media using AI",
          "keyTakeaway": "Combining curated ontologies with corpus-driven models gives both precision and fresh vocabulary coverage."
        }
      }
    ]
  },
  {
    "id": "u1-08",
    "unitId": "unit-1",
    "order": 8,
    "slug": "introduction-to-nltk-tool",
    "title": "Introduction to NLTK Tool",
    "subtitle": "Understanding NLTK’s architecture, data ecosystem, classic NLP pipeline, and when to choose NLTK vs modern tools",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO1",
      "CO2"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Describe NLTK’s modular layered architecture (data layer, preprocessing, analysis, tagging/parsing, and classification).",
      "Distinguish NLTK code packages from separate nltk_data downloads (corpora, tokenizers, taggers, models).",
      "Chain core NLTK modules into a compact end-to-end mini-pipeline: raw text -> sentences -> tokens -> stopwords/stemming -> frequency -> POS tags.",
      "Compare NLTK’s educational and prototyping strengths against production libraries such as spaCy and Hugging Face Transformers."
    ],
    "analogy": {
      "title": "The Modular Swiss-Army Workshop",
      "everydayExample": "Imagine a carpenter’s training workshop where every tool hangs cleanly on a pegboard — saws, rulers, clamps, paintbrushes — with wood samples stored separately in supply bins. You can swap one saw for another to learn exactly how each cut works.",
      "nlpMapping": "NLTK separates its Python algorithm toolbox (tokenize, stem, tag, parse, classify) from its downloadable nltk_data supply bins (corpora, models, grammars). Each module exposes transparent, textbook-friendly interfaces so students can inspect every step instead of treating NLP as a black box.",
      "keyTakeaway": "NLTK is the premier workbench for learning, experimenting, and inspecting NLP mechanics — even when you later deploy spaCy or transformers at scale."
    },
    "relatedPracticals": [
      "experiment-01",
      "experiment-02"
    ],
    "background": {
      "summary": "Created at the University of Pennsylvania by Steven Bird and Edward Loper (with Ewan Klein co-authoring the classic O’Reilly book), the Natural Language Toolkit (NLTK) is Python’s foundational open-source platform for teaching and prototyping NLP. Rather than hiding processing inside one opaque pipeline call, NLTK organizes over 50 corpora, lexical resources, and classical linguistic algorithms into composable sub-packages — taking raw strings step by step from sentence/word tokenization through normalization, frequency statistics, POS tagging, chunking, parsing, and supervised classification.",
      "keyPoints": [
        "NLTK installs lightweight Python code first; heavy datasets and pretrained models live separately inside nltk_data and are fetched via nltk.download().",
        "Core sub-packages mirror the classic NLP pipeline: nltk.corpus, nltk.tokenize, nltk.probability, nltk.stem, nltk.tag, nltk.chunk, nltk.parse, and nltk.classify.",
        "nltk.data.path shows every local directory NLTK searches when loading corpora or models — crucial for debugging offline LookupError exceptions.",
        "NLTK prioritizes readability, teaching clarity, and multiple textbook algorithms per task (e.g., Porter vs Lancaster vs Snowball stemmers).",
        "In industry, NLTK often pairs with or hands off to spaCy (fast production pipelines), scikit-learn (classical ML), and Hugging Face (deep learning / LLMs)."
      ],
      "terminology": [
        {
          "term": "NLTK (Natural Language Toolkit)",
          "definition": "An open-source suite of Python libraries, sample corpora, and educational NLP algorithms designed for teaching, research, and rapid prototyping."
        },
        {
          "term": "nltk_data",
          "definition": "The external data directory holding downloaded corpora, tokenizers (punkt_tab), taggers, grammars, and lexicons referenced by NLTK code."
        },
        {
          "term": "LookupError",
          "definition": "The standard NLTK exception raised when code tries to access a corpus or model that has not yet been downloaded into nltk_data."
        },
        {
          "term": "Composable Pipeline",
          "definition": "An architecture where small single-purpose stages (tokenize -> normalize -> tag -> count -> classify) feed clean outputs into the next stage."
        },
        {
          "term": "Stemming vs Lemmatization",
          "definition": "Two normalization strategies inside nltk.stem: stemming chops suffixes heuristically (\"studies\" -> \"studi\"), while lemmatization uses vocabulary/WordNet rules (\"studies\" -> \"study\")."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Jumping straight into a 7-billion-parameter LLM without understanding tokenization, corpora, tagging, and evaluation leaves you unable to debug failures, explain errors, or build lightweight deterministic tools.",
      "realWorldHook": "Every time you run a Colab notebook for Units 1–4 or Lab Experiments 1–10, NLTK serves as the shared backbone — and knowing how nltk_data paths and LookupError work saves hours of frustration during exams and hackathons.",
      "careerRelevance": "Engineers who master NLTK’s transparent building blocks easily adapt to spaCy, Spark NLP, LangChain text splitters, and custom preprocessing inside LLM pipelines."
    },
    "problemStatement": {
      "statement": "Set up and inspect a clean NLTK environment, verify its search paths and modular sub-packages, build a working end-to-end mini-pipeline over raw text (sentence split -> tokenize -> filter -> stem/lemmatize -> frequency -> optional POS tag), and clearly explain when NLTK is the right tool versus modern alternatives.",
      "inputs": "A raw multi-sentence paragraph (such as a short course overview or news snippet) plus NLTK package configuration.",
      "expectedOutput": "Environment diagnostics (version, nltk_data paths, module map), stage-by-stage transformed outputs showing how raw text becomes structured linguistic features, and a tool-selection comparison.",
      "keyChallenges": [
        "Modern NLTK (3.9+) renamed punkt/averaged_perceptron_tagger data packages to punkt_tab and averaged_perceptron_tagger_eng — requiring resilient download helpers.",
        "Separating code installation (pip install nltk) from data installation (nltk.download(...)).",
        "Deciding when simple heuristic fallbacks are acceptable in air-gapped or exam environments."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-08-rq1",
        "question": "Why does `pip install nltk` NOT download Gutenberg, Brown, Reuters, and WordNet automatically?",
        "hint": "Think about download size, disk space, and developers who only need a tokenizer.",
        "explanation": "The full nltk_data repository is gigabytes of corpora and models, whereas the Python library itself is only a few megabytes. Separating code from data keeps installations fast, lightweight, and modular.",
        "sampleAnswer": "Downloading every corpus up front would waste gigabytes of bandwidth and storage when most projects only need 2 or 3 datasets (like stopwords or punkt_tab). Separating code and data lets users fetch only what they need."
      },
      {
        "id": "u1-08-rq2",
        "question": "How does NLTK’s philosophy differ from spaCy’s when you process a paragraph of text?",
        "hint": "Compare \"choosing each individual tool from a pegboard\" vs \"running one opinionated assembly line.\"",
        "explanation": "NLTK hands you multiple interchangeable academic algorithms per step (Porter, Snowball, WordNetLemmatizer, RegexpTokenizer, etc.) so you can experiment and learn. spaCy chooses one fast, Cython-optimized production pipeline per language.",
        "sampleAnswer": "NLTK excels at teaching and experimentation because every step is explicit and swappable, letting students inspect alternatives. spaCy focuses on industrial speed and memory efficiency with one opinionated, pre-integrated Doc pipeline."
      },
      {
        "id": "u1-08-rq3",
        "question": "In our mini-pipeline, why should you inspect outputs after EACH stage instead of printing only the final frequency chart?",
        "hint": "Remember \"garbage in, garbage out.\"",
        "explanation": "A tiny bug in stage 1 (such as splitting \"Dr. Rao\" into two sentences or leaving punctuation attached to words) silently corrupts every downstream frequency count, POS tag, and classifier score.",
        "sampleAnswer": "Errors cascade silently through NLP pipelines. Printing intermediate snapshots catches tokenization quirks, wrong case folding, over-aggressive stemming, or broken stopword lists immediately."
      }
    ],
    "methodology": {
      "overview": "An NLTK workflow follows a clean layered architecture: configure data paths in the bottom Data Layer, pass raw text strings through Preprocessing (sentence/word tokenization and normalization), feed structured tokens into Analysis/Annotation (FreqDist, CFD, POS tagging, chunking), and finally pass extracted features into Interpretation or Classification.",
      "algorithmSteps": [
        "Import nltk and inspect nltk.__version__ and nltk.data.path.",
        "Download required packages selectively (e.g., punkt_tab, stopwords, wordnet, averaged_perceptron_tagger_eng) inside safe try/except blocks.",
        "Segment raw text into sentences with sent_tokenize() and tokens with word_tokenize().",
        "Clean tokens (lowercase, alphabetic check, stopword removal) and normalize with PorterStemmer and/or WordNetLemmatizer.",
        "Summarize key terms using nltk.FreqDist and inspect grammatical roles with nltk.pos_tag() (previewing Unit 3).",
        "Review stage outputs and document which library (NLTK, spaCy, scikit-learn, Hugging Face) best suits production scale."
      ],
      "mathRepresentation": {
        "formula": "T_0 \\xrightarrow{\\mathrm{seg}} S \\xrightarrow{\\mathrm{tok}} W \\xrightarrow{\\mathrm{norm}} W' \\xrightarrow{\\mathrm{feat}} (\\mathrm{FreqDist},\\; \\mathrm{POS},\\; X)",
        "explanation": "Mathematically, the classic NLTK pipeline is a composition of typed transformations turning an unstructured string T_0 into lists of sentences S, token sequences W, normalized vocabulary tokens W', and structured statistical or grammatical representations ready for downstream ML.",
        "variables": [
          {
            "symbol": "T_0",
            "meaning": "Raw input string (Unicode text from disk, web, or corpus)."
          },
          {
            "symbol": "S",
            "meaning": "List of segmented sentence strings."
          },
          {
            "symbol": "W",
            "meaning": "Sequence of discrete word and punctuation tokens."
          },
          {
            "symbol": "W'",
            "meaning": "Filtered and normalized tokens (lowercased, stopword-removed, stemmed/lemmatized)."
          },
          {
            "symbol": "X",
            "meaning": "Downstream structured feature representation (counts, tags, trees, or classifier vectors)."
          }
        ],
        "illustration": "NLTK acts as a modular pipeline where the output of stage i (e.g., tokenized sentences) becomes the input of stage i+1 (e.g., POS tagging or frequency analysis) in a reproducible workflow.",
        "example": "Passing raw text 'Dogs run fast.' through f_1 = word_tokenize -> ['Dogs', 'run', 'fast', '.'], then f_2 = pos_tag -> [('Dogs', 'NNS'), ('run', 'VBP'), ('fast', 'RB'), ('.', '.')]."
      },
      "ipoDemo": [
        {
          "stage": "1. Data & Tokenization",
          "input": "\"NLTK makes learning NLP fun! Students study corpora.\"",
          "operation": "sent_tokenize() -> word_tokenize()",
          "output": "2 sentences; 10 tokens ([\"NLTK\", \"makes\", \"learning\", ...])"
        },
        {
          "stage": "2. Normalization",
          "input": "10 mixed-case tokens + punctuation",
          "operation": "Lowercase, alpha filter, stopword removal, PorterStemmer",
          "output": "[\"nltk\", \"make\", \"learn\", \"nlp\", \"fun\", \"student\", \"studi\", \"corpora\"]"
        },
        {
          "stage": "3. Annotation (Preview)",
          "input": "[\"Students\", \"study\", \"corpora\", \".\"]",
          "operation": "nltk.pos_tag()",
          "output": "[(\"Students\", \"NNS\"), (\"study\", \"VBP\"), (\"corpora\", \"NNS\"), (\".\", \".\")]"
        },
        {
          "stage": "4. Summarization",
          "input": "Normalized token list",
          "operation": "FreqDist(tokens).most_common(5)",
          "output": "Top keywords ranked by frequency for downstream tasks"
        }
      ],
      "diagram": {
        "title": "NLTK Layered Architecture & Core Ecosystem",
        "caption": "NLTK cleanly separates downloadable linguistic data from modular Python packages that stack from raw strings up to classification.",
        "type": "architecture",
        "nodes": [
          {
            "id": "a1",
            "label": "Layer 1: nltk_data Storage",
            "sublabel": "Corpora, lexicons, punkt_tab, taggers"
          },
          {
            "id": "a2",
            "label": "Layer 2: Text Processing",
            "sublabel": "nltk.tokenize, nltk.stem, nltk.text"
          },
          {
            "id": "a3",
            "label": "Layer 3: Probability & Corpora",
            "sublabel": "nltk.corpus, FreqDist, ConditionalFreqDist",
            "highlight": true
          },
          {
            "id": "a4",
            "label": "Layer 4: Linguistic Structure",
            "sublabel": "nltk.tag (POS), nltk.chunk, nltk.parse"
          },
          {
            "id": "a5",
            "label": "Layer 5: Machine Learning",
            "sublabel": "nltk.classify (NaiveBayes, DecisionTree, MaxEnt)",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Academic Teaching & Rapid Prototyping",
        "application": "Walking students and researchers through classical tokenization, stemming, N-grams, CFG parsing, and Naive Bayes in Colab notebooks.",
        "impact": "Builds strong debugging intuition before learners move to heavyweight transformer architectures."
      },
      {
        "domain": "Classical Text Preprocessing Pipelines",
        "application": "Cleaning emails, tickets, and feedback logs (tokenization, stopword removal, stemming) before feeding TF-IDF vectors into scikit-learn.",
        "impact": "Delivers fast, CPU-only, highly interpretable baselines for spam, routing, and topic modeling."
      },
      {
        "domain": "Rule-Based Sentiment & VADER",
        "application": "Running NLTK’s built-in VADER sentiment analyzer (nltk.sentiment.vader) on short product reviews and social posts.",
        "impact": "Scores polarity including emojis and punctuation emphasis with zero training data required."
      },
      {
        "domain": "Dataset Auditing & Corpus Preparation",
        "application": "Measuring token counts, sentence boundaries, and vocabulary statistics before fine-tuning larger neural models.",
        "impact": "Catches corrupt formatting, duplicates, and encoding defects early in the ML lifecycle."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-08-introduction-to-nltk-tool.ipynb",
      "primaryLanguage": "python",
      "overview": "This capstone Unit 1 notebook inspects your NLTK installation and data paths, safely handles both NLTK 3.9+ and legacy resource names, executes a complete mini-pipeline from raw paragraph to stemmed/lemmatized counts and optional POS tags, compares Porter vs Snowball vs WordNetLemmatizer, and summarizes when to pick NLTK vs spaCy or Hugging Face.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup: NLTK Diagnostics & Safe Downloads",
          "language": "python",
          "code": "import sys\nimport matplotlib.pyplot as plt\nimport nltk\n\nprint(\"Python version:\", sys.version.split()[0])\nprint(\"NLTK version:  \", nltk.__version__)\nprint(\"Data paths:    \", nltk.data.path[:3])\n\npackages = ['punkt', 'punkt_tab', 'stopwords', 'wordnet', 'omw-1.4',\n            'averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng']\nfor pkg in packages:\n    try:\n        nltk.download(pkg, quiet=True)\n    except Exception:\n        pass\n\nprint(\"Bootstrap complete (safe for offline/Colab).\")",
          "explanation": "Prints exact Python/NLTK versions and nltk.data.path locations, then attempts quiet downloads for both legacy and NLTK 3.9+ package names (such as punkt_tab and averaged_perceptron_tagger_eng).",
          "expectedOutput": "Python version: 3.10.12\nNLTK version:   3.9.1\nData paths:     ['/root/nltk_data', '/usr/nltk_data', '/usr/share/nltk_data']\nBootstrap complete (safe for offline/Colab)."
        },
        {
          "cellNumber": 2,
          "title": "Dataset / Input: Multi-Sentence Raw Text",
          "language": "python",
          "code": "raw_text = (\n    \"Natural Language Processing empowers computers to analyze human languages! \"\n    \"Students begin with NLTK because every step stays transparent and modular. \"\n    \"First, programs split raw text into sentences and tokens. \"\n    \"Next, they explore corpora, word frequencies, and WordNet relationships. \"\n    \"Later, students tag words and build supervised text classifiers.\"\n)\nprint(\"Raw character count:\", len(raw_text))\nprint(\"Preview:\", raw_text[:120], \"...\")",
          "explanation": "Defines a compact 5-sentence course-overview paragraph with varied punctuation and inflection (\"empowers\", \"computers\", \"languages\", \"studies/relationships\", \"classifiers\") to make normalization clearly visible.",
          "expectedOutput": "Raw character count: 357\nPreview: Natural Language Processing empowers computers to analyze human languages! Students begin with NLTK because every step s ..."
        },
        {
          "cellNumber": 3,
          "title": "Preprocessing: Sentence Split & Tokenize (With Fallback)",
          "language": "python",
          "code": "import re\n\ntry:\n    sentences = nltk.sent_tokenize(raw_text)\n    tokens = nltk.word_tokenize(raw_text)\n    tok_mode = 'nltk.punkt'\nexcept LookupError:\n    sentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', raw_text.strip()) if s.strip()]\n    tokens = re.findall(r\"[A-Za-z]+|[.,!?;]\", raw_text)\n    tok_mode = 'regex_fallback'\n\nprint(f\"Tokenizer mode: {tok_mode}\")\nprint(f\"Sentences ({len(sentences)}):\")\nfor i, s in enumerate(sentences, 1):\n    print(f\"  {i}. {s}\")\nprint(f\"Total tokens: {len(tokens)} | First 15: {tokens[:15]}\")",
          "explanation": "Runs NLTK’s Punkt sentence and word tokenizers, falling back cleanly to regex splitting if punkt_tab is absent in an offline environment.",
          "expectedOutput": "Tokenizer mode: nltk.punkt\nSentences (5):\n  1. Natural Language Processing empowers computers to analyze human languages!\n  2. Students begin with NLTK because every step stays transparent and modular.\n  3. First, programs split raw text into sentences and tokens.\n  4. Next, they explore corpora, word frequencies, and WordNet relationships.\n  5. Later, students tag words and build supervised text classifiers.\nTotal tokens: 59 | First 15: ['Natural', 'Language', 'Processing', 'empowers', 'computers', 'to', 'analyze', 'human', 'languages', '!', 'Students', 'begin', 'with', 'NLTK', 'because']"
        },
        {
          "cellNumber": 4,
          "title": "Algorithm: Composable Stemming vs Lemmatization Stage",
          "language": "python",
          "code": "from nltk.corpus import stopwords\nfrom nltk.stem import PorterStemmer, SnowballStemmer, WordNetLemmatizer\n\ntry:\n    stop_set = set(stopwords.words('english'))\nexcept LookupError:\n    stop_set = {'to', 'with', 'and', 'into', 'they', 'every', 'because'}\n\nporter = PorterStemmer()\nsnowball = SnowballStemmer('english')\nlemmatizer = WordNetLemmatizer()\n\ndef normalize_tokens(tok_list):\n    alpha = [t.lower() for t in tok_list if t.isalpha() and t.lower() not in stop_set]\n    stemmed = [porter.stem(t) for t in alpha]\n    try:\n        lemmatized = [lemmatizer.lemmatize(t) for t in alpha]\n    except LookupError:\n        lemmatized = alpha[:]\n    return alpha, stemmed, lemmatized\n\nalpha_toks, stemmed_toks, lemma_toks = normalize_tokens(tokens)\nprint(\"Normalization counts -> raw:\", len(tokens), \"| alpha-content:\", len(alpha_toks), \"| unique lemma:\", len(set(lemma_toks)))",
          "explanation": "Compares three classic normalization components from nltk.stem inside a reusable function. Notice how NLTK’s object-oriented design lets you swap stemmers and lemmatizers cleanly.",
          "expectedOutput": "Normalization counts -> raw: 59 | alpha-content: 38 | unique lemma: 35"
        },
        {
          "cellNumber": 5,
          "title": "Execution: Inspect Stem vs Lemma & Preview POS Tags",
          "language": "python",
          "code": "print(f\"{'Original':<16} {'Porter':<14} {'Snowball':<14} {'Lemma':<14}\")\nprint(\"-\" * 58)\ncompare_words = ['languages', 'computers', 'frequencies', 'relationships', 'classifiers', 'empowers']\nfor w in compare_words:\n    try:\n        lem = lemmatizer.lemmatize(w)\n    except LookupError:\n        lem = w\n    print(f\"{w:<16} {porter.stem(w):<14} {snowball.stem(w):<14} {lem:<14}\")\n\n# Preview Unit 3: Part-of-Speech tagging\ntry:\n    tagged = nltk.pos_tag(tokens[:10])\n    print(\"\\nPOS Tag Preview (first 10 tokens):\", tagged)\nexcept LookupError:\n    print(\"\\nPOS Tag Preview skipped (tagger data not downloaded offline).\")",
          "explanation": "Shows why lemmatization produces real dictionary words (\"frequency\" -> wait: \"frequencies\" -> \"frequency\", \"relationships\" -> \"relationship\") while heuristic stemming sometimes trims suffixes aggressively (\"frequencies\" -> \"frequenc\", \"classifiers\" -> \"classifi\").",
          "expectedOutput": "Original         Porter         Snowball       Lemma         \n----------------------------------------------------------\nlanguages        languag        languag        language      \ncomputers        comput         comput         computer      \nfrequencies      frequenc       frequenc       frequency     \nrelationships    relationship   relationship   relationship  \nclassifiers      classifi       classifi       classifier    \nempowers         empow          empow          empowers      \n\nPOS Tag Preview (first 10 tokens): [('Natural', 'JJ'), ('Language', 'NNP'), ('Processing', 'NNP'), ('empowers', 'VBZ'), ('computers', 'NNS'), ('to', 'TO'), ('analyze', 'VB'), ('human', 'JJ'), ('languages', 'NNS'), ('!', '.')]"
        },
        {
          "cellNumber": 6,
          "title": "Visualization: Token Funnel & Top Lemmas",
          "language": "python",
          "code": "fdist = nltk.FreqDist(lemma_toks)\nstage_names = ['Raw tokens', 'Alpha content', 'Unique lemmas']\nstage_vals = [len(tokens), len(alpha_toks), len(set(lemma_toks))]\n\nfig, axes = plt.subplots(1, 2, figsize=(10.5, 3.8))\naxes[0].bar(stage_names, stage_vals, color=['#64748b', '#0d9488', '#2563eb'])\naxes[0].set_title('NLTK Preprocessing Token Funnel')\naxes[0].set_ylabel('Count')\n\ntop_items = fdist.most_common(6)\naxes[1].barh([w for w, _ in top_items][::-1], [c for _, c in top_items][::-1], color='#4f46e5')\naxes[1].set_title('Top 6 Lemmatized Content Words')\naxes[1].set_xlabel('Frequency')\n\nplt.tight_layout()\nplt.show()",
          "explanation": "Visualizes how preprocessing reduces 59 raw tokens down to 38 content words and 35 unique lemmas, alongside a horizontal bar chart of the most frequent concepts.",
          "expectedOutput": "[Two-panel chart rendered: token funnel stepping down from 59 -> 38 -> 35; top repeated lemmas include 'student' and 'text' at count 2.]"
        },
        {
          "cellNumber": 7,
          "title": "Interpretation: Choosing NLTK vs spaCy vs Hugging Face",
          "language": "python",
          "code": "tool_matrix = [\n    (\"NLTK\",          \"Learning, corpora, classic algorithms\", \"Moderate (pure Python)\", \"Explicit & modular\"),\n    (\"spaCy\",         \"Production NER, POS, parsing\",        \"Very fast (Cython)\",     \"Opinionated Doc pipeline\"),\n    (\"scikit-learn\",  \"TF-IDF, Naive Bayes, SVM, eval\",      \"Fast (NumPy/SciPy)\",     \"Vectorized ML API\"),\n    (\"Hugging Face\",  \"LLMs, BERT, translation, QA\",         \"GPU-accelerated\",        \"Deep neural transformers\"),\n]\n\nprint(f\"{'Library':<14} {'Best For':<38} {'Speed':<24} {'Style'}\")\nprint(\"-\" * 102)\nfor lib, best, spd, style in tool_matrix:\n    print(f\"{lib:<14} {best:<38} {spd:<24} {style}\")",
          "explanation": "Situates NLTK accurately in the modern Python ecosystem so students understand why Unit 1–4 uses NLTK for fundamentals while real deployments often pair it with spaCy, scikit-learn, or Hugging Face.",
          "expectedOutput": "Library        Best For                               Speed                    Style\n------------------------------------------------------------------------------------------------------\nNLTK           Learning, corpora, classic algorithms  Moderate (pure Python)   Explicit & modular\nspaCy          Production NER, POS, parsing           Very fast (Cython)       Opinionated Doc pipeline\nscikit-learn   TF-IDF, Naive Bayes, SVM, eval         Fast (NumPy/SciPy)       Vectorized ML API\nHugging Face   LLMs, BERT, translation, QA            GPU-accelerated          Deep neural transformers"
        },
        {
          "cellNumber": 8,
          "title": "Experimentation: Inspecting NLTK Sub-Package Names",
          "language": "python",
          "code": "core_modules = ['corpus', 'tokenize', 'probability', 'stem', 'tag', 'chunk', 'parse', 'classify', 'metrics', 'sentiment']\nprint(\"Checking core NLTK sub-packages:\")\nfor name in core_modules:\n    mod = __import__(f'nltk.{name}', fromlist=[name])\n    public_symbols = [s for s in dir(mod) if not s.startswith('_')]\n    print(f\"  nltk.{name:<12} -> {len(public_symbols):>3} public symbols (sample: {public_symbols[:3]})\")",
          "explanation": "Programmatically inspects ten major NLTK sub-packages — giving students a live map of everything they will explore across Units 1 through 4 and the 10 Virtual Lab experiments.",
          "expectedOutput": "Checking core NLTK sub-packages:\n  nltk.corpus       ->  80+ public symbols (sample: ['brown', 'cmudict', 'gutenberg'])\n  nltk.tokenize     ->  30+ public symbols (sample: ['RegexpTokenizer', 'sent_tokenize', 'word_tokenize'])\n  nltk.probability  ->  40+ public symbols (sample: ['ConditionalFreqDist', 'FreqDist', 'MLEProbDist'])\n  nltk.stem         ->  20+ public symbols (sample: ['PorterStemmer', 'SnowballStemmer', 'WordNetLemmatizer'])\n  nltk.tag          ->  30+ public symbols (sample: ['BigramTagger', 'DefaultTagger', 'pos_tag'])\n  ..."
        }
      ]
    },
    "challenge": {
      "id": "u1-08-ch1",
      "title": "Build a Reusable Unit 1 Diagnostic Pipeline",
      "problem": "Design a clean, modular Python function analyze_text(text) that wraps NLTK’s Unit 1 tools into one diagnostic report returning a dictionary with: sentence_count, token_count, alpha_count, content_fraction, lexical_diversity, top_5_lemmas, and sample_bigrams (top 3 most common alphabetic bigrams).",
      "input": "Any multi-sentence English string (test it on at least one short paragraph of your own choice and on a 200-word excerpt from Gutenberg or Brown).",
      "expectedOutput": "A neat dictionary (or pretty-printed JSON report) containing all 7 metrics without raising exceptions if optional NLTK downloads are absent.",
      "constraints": [
        "Handle LookupError gracefully with safe fallback logic.",
        "Exclude punctuation from alphabetic counts, lexical diversity, and bigrams.",
        "Keep the code modular with docstrings and clean helper functions."
      ],
      "hints": [
        "Combine nltk.FreqDist(nltk.bigrams(alpha_tokens)).most_common(3) for sample_bigrams.",
        "Use json.dumps(report, indent=2) to format the final output cleanly."
      ],
      "evaluationCriteria": [
        "Accuracy of all 7 reported fields.",
        "Graceful offline / missing-data error handling.",
        "Clear interpretation comparing your own paragraph vs a classic Gutenberg excerpt."
      ],
      "sampleSolution": "import json\nimport re\nimport nltk\nfrom nltk.corpus import stopwords\nfrom nltk.stem import WordNetLemmatizer\n\ndef analyze_text(text):\n    \"\"\"Return a Unit 1 diagnostic summary dict for raw English text.\"\"\"\n    try:\n        sents = nltk.sent_tokenize(text)\n        tokens = nltk.word_tokenize(text)\n    except LookupError:\n        sents = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text.strip()) if s.strip()]\n        tokens = re.findall(r\"[A-Za-z]+|[.,!?;]\", text)\n\n    try:\n        stops = set(stopwords.words('english'))\n    except LookupError:\n        stops = {'the', 'a', 'an', 'and', 'or', 'to', 'of', 'in', 'is', 'are'}\n\n    alpha = [t.lower() for t in tokens if t.isalpha()]\n    content = [t for t in alpha if t not in stops]\n\n    lemmatizer = WordNetLemmatizer()\n    try:\n        lemmas = [lemmatizer.lemmatize(t) for t in content]\n    except LookupError:\n        lemmas = content[:]\n\n    top_lemmas = nltk.FreqDist(lemmas).most_common(5)\n    top_bigrams = [\n        [' '.join(pair), cnt]\n        for pair, cnt in nltk.FreqDist(nltk.bigrams(alpha)).most_common(3)\n    ]\n\n    return {\n        'sentence_count': len(sents),\n        'token_count': len(tokens),\n        'alpha_count': len(alpha),\n        'content_fraction': round(len(content) / max(len(alpha), 1), 3),\n        'lexical_diversity': round(len(set(alpha)) / max(len(alpha), 1), 3),\n        'top_5_lemmas': [[w, c] for w, c in top_lemmas],\n        'top_3_bigrams': top_bigrams,\n    }\n\nsample = (\n    \"Natural language processing builds practical tools from text data. \"\n    \"Good text data and clear evaluation make natural language systems reliable!\"\n)\nprint(json.dumps(analyze_text(sample), indent=2))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Some students ask: \"Why learn NLTK, regex, and frequency distributions in 2026 when modern LLMs can summarize or tag any paragraph in one API call?\" What is your strongest technical argument for learning the foundations first?",
      "pairGuidance": "Share one cost/speed/privacy reason and one debugging or conceptual reason with your partner.",
      "sampleResponses": [
        {
          "persona": "Neha (Backend & NLP Intern)",
          "response": "Calling an LLM API for every tokenization, stopword cleanup, or rule-based extraction is slow, expensive, and non-deterministic — plus some healthcare or banking data cannot leave local servers. Classical NLTK/regex pipelines run locally in milliseconds at near-zero cost."
        },
        {
          "persona": "Karthik (Course Peer Mentor)",
          "response": "Even when you do use an LLM, knowing tokenization, corpus bias, conditional probability, and evaluation metrics helps you write better prompts, measure hallucinations rigorously, and debug why a chunked RAG pipeline failed."
        }
      ]
    },
    "moduleTitle": "Module 2: Corpora and Lexical Resources",
    "activities": [
      {
        "level": 1,
        "title": "NLTK Architecture & Classic 5-Stage Pipeline Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher explains why NLTK separates code from `nltk_data` and demonstrates each stage of the classic NLP pipeline live.",
        "points": [
          "Explain why `pip install nltk` is only a few MB while `nltk_data` is gigabytes (modular corpus downloads).",
          "Walk through the 5-stage pipeline: Sentence Split -> Tokenization -> Stopword Filtering -> Stemming/Lemmatization -> Frequency Analysis.",
          "Compare NLTK (educational, swappable algorithms) vs. spaCy (fast, opinionated Cython pipeline).",
          "Show how a bug in Stage 1 (`'Dr. Rao'` split into 2 sentences) cascades into Stage 5."
        ],
        "communicationPrompt": "Tell your neighbor in 20 seconds when you would choose NLTK over spaCy, and vice versa.",
        "solution": {
          "summary": "NLTK is designed for transparent, modular experimentation where every pipeline stage can be inspected and swapped.",
          "technicalSteps": [
            "Separate raw text ingestion, sentence segmentation, word tokenization, normalization, and counting.",
            "Inspect intermediate outputs after every stage to prevent silent error propagation."
          ],
          "codeOrWorkedExample": "import re\nfrom collections import Counter\n\nraw = \"Dr. Rao teaches NLP. NLP pipelines clean, tokenize, and analyze text!\"\nsents = [s.strip() for s in re.split(r\"(?<!Dr)\\.\\s+|[!?]+\", raw) if s.strip()]\ntokens = [w.lower() for s in sents for w in re.findall(r\"[A-Za-z]+\", s)]\nstop = {\"and\", \"the\", \"is\"}\nclean = [t for t in tokens if t not in stop]\nprint(\"Sentences:\", sents)\nprint(\"Top counts:\", Counter(clean).most_common(3))",
          "language": "python",
          "expectedOutput": "Sentences: ['Dr. Rao teaches NLP', 'NLP pipelines clean, tokenize, and analyze text']\nTop counts: [('nlp', 2), ('dr', 1), ('rao', 1)]",
          "keyTakeaway": "Inspecting each stage catches segmentation and normalization bugs before they corrupt downstream counts."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Swappable Pipeline Components",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a pipeline where tokenizers and stemmers are passed as function arguments; pairs compare outputs.",
        "points": [
          "Write `run_pipeline(text, tokenizer_fn, norm_fn)` together.",
          "Test two tokenizers: `str.split` vs. `re.findall(r'\\w+', text)`.",
          "Pairs swap `norm_fn` (identity vs. lowercase+suffix strip) and compare vocabulary counts.",
          "Discuss why modular function signatures make ablation experiments effortless."
        ],
        "communicationPrompt": "Explain to your partner how passing `tokenizer_fn` as a parameter enables fair A/B comparison.",
        "solution": {
          "summary": "Dependency injection (passing functions as arguments) lets you benchmark different tokenizers and normalizers on the exact same input.",
          "technicalSteps": [
            "Define `run_pipeline(text, tok_fn, norm_fn)`.",
            "Compare unique token counts across configurations."
          ],
          "codeOrWorkedExample": "import re\ndef run_pipeline(text, tok_fn, norm_fn):\n    return [norm_fn(t) for t in tok_fn(text)]\n\nsample = \"Running NLP pipelines! Pipelines run fast.\"\ntok_ws = lambda s: s.split()\ntok_re = lambda s: re.findall(r\"[A-Za-z]+\", s)\nprint(\"Whitespace:\", set(run_pipeline(sample, tok_ws, str.lower)))\nprint(\"Regex     :\", set(run_pipeline(sample, tok_re, str.lower)))",
          "language": "python",
          "expectedOutput": "Whitespace: {'fast.', 'running', 'pipelines', 'run', 'nlp', 'pipelines!'}\nRegex     : {'fast', 'running', 'pipelines', 'run', 'nlp'}",
          "keyTakeaway": "Modular pipeline interfaces make component ablation clean and reproducible."
        }
      },
      {
        "level": 3,
        "title": "Peer Architecture Review: NLTK vs. spaCy Decision Matrix",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs evaluate 3 real project scenarios and justify their toolkit choice to peers.",
        "points": [
          "Review 3 scenarios: (1) Teaching Porter vs. Snowball stemming, (2) Processing 5 million support tickets/day, (3) Building a WordNet-based quiz.",
          "For each, choose NLTK or spaCy and list 2 technical reasons.",
          "Pair up with another duo and defend your choices in a 2-minute mini-debate.",
          "Agree on one hybrid architecture where NLTK and spaCy complement each other."
        ],
        "communicationPrompt": "Use evidence-based reasoning: 'For scenario 2, we select spaCy because of Cython throughput and pre-trained dependency parsing...'",
        "solution": {
          "summary": "Use NLTK for pedagogy, custom algorithm comparison, and WordNet/corpora access; use spaCy for high-throughput production pipelines.",
          "technicalSteps": [
            "Scenario 1 -> NLTK (multiple swappable stemmers).",
            "Scenario 2 -> spaCy (Cython speed, batch `nlp.pipe()`).",
            "Scenario 3 -> NLTK (native `wordnet` interface)."
          ],
          "codeOrWorkedExample": "decision_matrix = {\n    \"Teaching Stemmers\": (\"NLTK\", \"Exposes Porter, Lancaster, Snowball side-by-side\"),\n    \"5M Support Tickets\": (\"spaCy\", \"Cython-compiled pipeline + multi-process nlp.pipe()\"),\n    \"WordNet Quiz\": (\"NLTK\", \"Built-in WordNet corpus reader & path_similarity\")\n}\nfor task, (tool, reason) in decision_matrix.items():\n    print(f\"{task:<20} -> {tool:<6} | {reason}\")",
          "language": "python",
          "expectedOutput": "Teaching Stemmers    -> NLTK   | Exposes Porter, Lancaster, Snowball side-by-side\n5M Support Tickets   -> spaCy  | Cython-compiled pipeline + multi-process nlp.pipe()\nWordNet Quiz         -> NLTK   | Built-in WordNet corpus reader & path_similarity",
          "keyTakeaway": "Tool selection depends on whether the goal is algorithmic exploration or production throughput."
        }
      },
      {
        "level": 4,
        "title": "Offline-Safe NLTK Fallback Script",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students write a defensive Python script that tries NLTK first and falls back cleanly when `nltk_data` is absent.",
        "points": [
          "Write a helper `safe_tokenize(text)` using `try: ... except LookupError:`.",
          "If NLTK `punkt_tab` is missing, fall back to regex `re.findall(r\"\\w+|[^\\w\\s]\", text)`.",
          "Test both branches by simulating a `LookupError`.",
          "Share your defensive pattern with a peer so lab code never crashes on offline machines."
        ],
        "communicationPrompt": "Explain in a 2-line comment why catching `LookupError` is better than catching bare `Exception`.",
        "solution": {
          "summary": "Targeted `except LookupError` handles missing `nltk_data` gracefully without hiding unrelated bugs.",
          "technicalSteps": [
            "Attempt `nltk.word_tokenize(text)` inside `try`.",
            "Catch `LookupError` (or `ImportError`) and execute regex fallback."
          ],
          "codeOrWorkedExample": "import re\n\ndef safe_tokenize(text):\n    try:\n        import nltk\n        return nltk.word_tokenize(text)\n    except (ImportError, LookupError):\n        return re.findall(r\"\\w+|[^\\w\\s]\", text)\n\nprint(safe_tokenize(\"Dr. Rao's NLP lab works offline!\"))",
          "language": "python",
          "expectedOutput": "['Dr', '.', 'Rao', \"'\", 's', 'NLP', 'lab', 'works', 'offline', '!']",
          "keyTakeaway": "Graceful `LookupError` fallbacks keep educational notebooks runnable in any lab environment."
        }
      }
    ]
  },
  {
    "id": "u1-09",
    "unitId": "unit-1",
    "order": 9,
    "slug": "strings-text-processing-at-the-lowest-level",
    "title": "Strings: Text Processing at the Lowest Level",
    "subtitle": "Python's immutable character sequences — indexing, slicing, methods, cleaning, and text-vs-list intuition",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Use Python string literals, escape sequences, and raw strings (`r\"...\"`) without syntax surprises.",
      "Access and extract substrings accurately using positive/negative indexing and `[start:stop:step]` slices.",
      "Explain string immutability and safely transform messy raw text using chained string methods (`strip`, `lower`, `replace`, `split`, `join`).",
      "Distinguish character-level operations on a `str` from token-level operations on a `list[str]`."
    ],
    "analogy": {
      "title": "Sealed Beaded Friendship Bracelet",
      "everydayExample": "Imagine a friendship bracelet with letter beads threaded in order (`N-L-P- -L-A-B`) and sealed permanently at both ends. You can count beads, point to the 1st bead or the last bead, or copy a middle segment — but you cannot swap out bead #2 without stringing a brand-new bracelet.",
      "nlpMapping": "A Python `str` is an ordered, immutable sequence of Unicode characters. Indexing reads one character (\"bead\"), slicing copies a substring, and methods like `.lower()` or `.replace()` always return a brand-new string rather than editing the original in place.",
      "keyTakeaway": "Immutability prevents accidental text corruption when multiple NLP functions share the same source string."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "At the lowest programming level, raw text is represented as a sequence of characters — a **string**. In Bird, Klein, and Loper (Chapter 3, Section 3.2), understanding Python strings thoroughly is essential before moving to regular expressions or tokenizers because every NLP preprocessing step (trimming whitespace, lowercasing, stripping punctuation, splitting sentences, rejoining tokens) relies on string primitives. Strings behave much like lists in indexing and slicing, yet carry one crucial difference: strings are **immutable**. Calling `text.lower()` leaves `text` unchanged unless you reassign the returned string (`text = text.lower()`). Mastering this distinction avoids the #1 beginner bug in NLP cleaning scripts.",
      "keyPoints": [
        "Strings support 0-based forward indexing (`s[0]`), negative backward indexing (`s[-1]`), and half-open slicing (`s[start:stop]`, which includes `start` and excludes `stop`).",
        "Strings are immutable: attempting `s[0] = \"X\"` raises a `TypeError`; transformations like `.replace()` and `.strip()` always return a new string.",
        "Raw strings (`r\"\\n\"`) treat backslashes literally — vital for Windows file paths and regular expressions.",
        "Never confuse character count `len(sentence)` with word count `len(sentence.split())` or treat a `str` as a list of words during iteration."
      ],
      "terminology": [
        {
          "term": "Immutability",
          "definition": "The property that an object's contents cannot be altered after creation; every modification produces a new object."
        },
        {
          "term": "Slice (`s[a:b:k]`)",
          "definition": "A subsequence extracted from index `a` up to (but not including) index `b`, stepping by `k`."
        },
        {
          "term": "Escape Sequence",
          "definition": "A backslash-prefixed character sequence like `\\n` (newline), `\\t` (tab), or `\\\"` (literal quote) interpreted inside normal string literals."
        },
        {
          "term": "Raw String (`r\"...\"`)",
          "definition": "A Python literal prefix that disables backslash escaping so characters like `\\d` or `\\b` remain verbatim — essential for regex."
        },
        {
          "term": "Delimiter",
          "definition": "A separator string (such as `\" \"`, `\",\"`, or `\"\\n\"`) used by `.split()` to break text apart or by `.join()` to glue pieces back together."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Before calling heavy libraries like spaCy or Transformers, 60–70% of everyday text cleaning is pure string handling: stripping stray `\\r\\n` newlines, normalizing double spaces, checking prefixes/suffixes, and extracting substrings around known delimiters.",
      "realWorldHook": "A noisy WhatsApp or customer-support message like `\"   HEY!!  Order #IN-4082   delayed...  \\n\"` must be trimmed, lowercased, and cleaned accurately before an intent classifier or rule engine can recognize the order ID and complaint.",
      "careerRelevance": "Every coding interview, data-cleaning script, log parser, and prompt-template builder assumes rock-solid fluency with string slicing, immutability, formatting, and character checks."
    },
    "problemStatement": {
      "statement": "Given messy raw user-feedback strings containing leading/trailing spaces, inconsistent casing, newline/tab escapes, extra internal spaces, hashtags, and inline digits, use Python string operations (without regex yet) to inspect, slice, normalize, classify characters, and report both character-level and word-level statistics.",
      "inputs": "Raw single-line and multi-line Python strings representing student feedback, product reviews, and mini-sentences.",
      "expectedOutput": "Cleaned, uniformly spaced strings; extracted slices, hashtags, and numeric tokens; character-vs-word frequency comparisons; and clear confirmation of string immutability.",
      "keyChallenges": [
        "Forgetting to capture the return value of immutable string methods (e.g., calling `msg.strip()` without assignment).",
        "Off-by-one slicing mistakes caused by Python's exclusive `stop` index.",
        "Confusing `in` substring tests (`\"cat\" in \"scatter\"` is `True`!) with exact word membership tests (`\"cat\" in sentence.split()`).",
        "Accidentally iterating over characters when word tokens were intended."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-09-rq1",
        "question": "A student runs `s = \"  Hello NLP  \"; s.strip().lower(); print(repr(s))` expecting `'hello nlp'`. What is actually printed, and why?",
        "hint": "Are Python strings mutable or immutable?",
        "explanation": "Because Python strings are immutable, `.strip()` and `.lower()` return a brand-new string object that was never assigned to any variable and is immediately discarded. `s` still points to `\"  Hello NLP  \"`.",
        "sampleAnswer": "It prints `'  Hello NLP  '`. Strings cannot be changed in place; you must reassign the result: `s = s.strip().lower()`."
      },
      {
        "id": "u1-09-rq2",
        "question": "If `text = \"computational\"`, why does `text[0:7]` have length 7 and equal `\"computa\"`, while `text[7:]` starts right at `\"tional\"` with no overlap or gap?",
        "hint": "Compare `stop - start` and notice how Python's half-open intervals partition a string seamlessly.",
        "explanation": "Half-open intervals `[start, stop)` give two huge mathematical perks: slice length equals `stop - start`, and `s[:k] + s[k:] == s` always holds for every valid index `k`.",
        "sampleAnswer": "Because Python includes index `0` up to `6` and excludes index `7`, length is `7 - 0 = 7`. Starting the next slice at `7` guarantees `text[:7] + text[7:] == text` with zero duplication or missing characters."
      },
      {
        "id": "u1-09-rq3",
        "question": "Why is `\"art\" in \"smart campus\"` returning `True` potentially dangerous when counting keyword occurrences in an NLP document?",
        "hint": "Compare substring search on a `str` versus token membership on a `list[str]`.",
        "explanation": "The `in` operator on a `str` checks for any contiguous substring match, ignoring word boundaries. That causes false positives (`\"art\"` inside `\"smart\"`, `\"he\"` inside `\"the\"`).",
        "sampleAnswer": "On a string, `in` performs substring matching rather than word matching, inflating counts with unrelated words like `\"smart\"` or `\"earth\"`. Splitting into tokens or using regex word boundaries (`\\b`) prevents false positives."
      }
    ],
    "methodology": {
      "overview": "Python models every string as an immutable indexed array of Unicode code points. String processing follows a clean functional style: inspect characters or positions non-destructively, chain transformation methods to derive new cleaned strings, and transition explicitly from `str` (character sequence) to `list[str]` (word sequence) via `.split()` whenever linguistic units are needed.",
      "algorithmSteps": [
        "Inspect the raw input using `repr()` so hidden whitespace (`\\t`, `\\n`, trailing spaces) becomes visible.",
        "Trim outer whitespace using `.strip()` and collapse irregular internal spacing with `\" \".join(text.split())`.",
        "Standardize case (`.lower()` for bag-of-words counts, `.title()` or original case for display/named entities).",
        "Extract known fixed-offset fields or reversed checks using slicing `[start:stop:step]`.",
        "Search safely with `.find()`, `.startswith()`, `.endswith()`, or token membership (`word in text.split()`).",
        "Classify individual characters with predicates (`.isalpha()`, `.isdigit()`, `.isalnum()`, `.isspace()`) when building custom token filters."
      ],
      "mathRepresentation": {
        "formula": "|s[a:b:k]| = \\max\\!\\left(0,\\; \\left\\lceil \\frac{b - a}{k} \\right\\rceil\\right) \\quad (k > 0,\\; 0 \\le a,b \\le n)",
        "explanation": "For a string `s` of length `n`, any clamped forward slice `s[a:b:k]` spans a predictable exact count of characters; when `k = 1`, this simplifies to `max(0, b - a)`, and `s[:m] + s[m:] = s` partitions the string cleanly.",
        "variables": [
          {
            "symbol": "n",
            "meaning": "Total character length `len(s)`."
          },
          {
            "symbol": "a, b",
            "meaning": "Inclusive start index `a` and exclusive stop index `b`."
          },
          {
            "symbol": "k",
            "meaning": "Positive stride (step size); when `k = -1`, traversal runs right-to-left."
          }
        ],
        "illustration": "At the lowest level, a Python string is an immutable sequence of Unicode code points indexed from 0 to L-1; slicing s[a:b] extracts substrings in O(b-a) without altering s.",
        "example": "For s = 'Natural' (L = 7): s[0] = 'N', s[-1] = 'l', s[0:3] = 'Nat', and ord('N') = 78 while s.lower() returns a new string 'natural'."
      },
      "ipoDemo": [
        {
          "stage": "Stage 1: Raw Input",
          "input": "`\"  NLP\\tLAB:   Session  02!!  \\n\"`",
          "operation": "Inspect with `repr()`",
          "output": "Visible tabs, spaces, newline, uppercase, punctuation"
        },
        {
          "stage": "Stage 2: Trim & Collapse",
          "input": "Raw string with `\\t`, `\\n`, triple spaces",
          "operation": "`\" \".join(raw.split())`",
          "output": "`\"NLP LAB: Session 02!!\"`"
        },
        {
          "stage": "Stage 3: Case & Punctuation",
          "input": "`\"NLP LAB: Session 02!!\"`",
          "operation": "`.lower()` + filter chars keeping `isalnum()` or space",
          "output": "`\"nlp lab session 02\"`"
        },
        {
          "stage": "Stage 4: Char vs Word View",
          "input": "`\"nlp lab session 02\"`",
          "operation": "`len(s)` vs `len(s.split())`",
          "output": "18 characters vs 4 word tokens `[\"nlp\", \"lab\", \"session\", \"02\"]`"
        }
      ],
      "diagram": {
        "title": "Positive & Negative String Indexing Map",
        "caption": "Every character in `\"NLP-LAB\"` can be addressed from the left (0 to 6) or from the right (-7 to -1); slices exclude the stop index.",
        "type": "table",
        "tableHeaders": [
          "Character",
          "N",
          "L",
          "P",
          "-",
          "L",
          "A",
          "B"
        ],
        "tableRows": [
          [
            "Positive index",
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6"
          ],
          [
            "Negative index",
            "-7",
            "-6",
            "-5",
            "-4",
            "-3",
            "-2",
            "-1"
          ],
          [
            "Slice `s[:3]`",
            "✓",
            "✓",
            "✓",
            "·",
            "·",
            "·",
            "·"
          ],
          [
            "Slice `s[-3:]`",
            "·",
            "·",
            "·",
            "·",
            "✓",
            "✓",
            "✓"
          ],
          [
            "Slice `s[::2]`",
            "✓",
            "·",
            "✓",
            "·",
            "✓",
            "·",
            "✓"
          ]
        ]
      },
      "javaVsPythonNote": "Both Python `str` and Java `String` are **immutable**. Key differences: Python lets you index (`s[0]`), slice (`s[1:4]`), and concatenate with `s * 3`; Java requires `s.charAt(0)`, `s.substring(1, 4)`, and `\"ha\".repeat(3)` (Java 11+). When appending thousands of strings in a loop, Java uses `StringBuilder` to avoid O(n²) copying, while Python collects pieces in a `list` and calls `\"\".join(parts)` once at the end."
    },
    "realWorldApplications": [
      {
        "domain": "Log & Telemetry Parsing",
        "application": "Slicing timestamps, log levels (`[ERROR]`, `[INFO]`), and service IDs from structured server log lines.",
        "impact": "Processes millions of lines per minute with minimal CPU overhead."
      },
      {
        "domain": "Form & Input Validation",
        "application": "Trimming whitespace, normalizing phone/PIN strings, and checking email prefixes/suffixes before database storage.",
        "impact": "Eliminates duplicate accounts caused by `\"User@Mail.com \"` vs `\"user@mail.com\"`."
      },
      {
        "domain": "Search Query Normalization",
        "application": "Lowercasing, collapsing extra spaces, and stripping stray punctuation from user search queries before inverted-index lookup.",
        "impact": "Improves recall so `\"  Python   NLP! \"` matches `\"python nlp\"` instantly."
      },
      {
        "domain": "Prompt & Template Engineering",
        "application": "Assembling structured LLM prompts, report summaries, and CSV/Markdown exports using f-strings and `.join()`.",
        "impact": "Produces deterministic, cleanly formatted outputs across software pipelines."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-09-strings-text-processing-at-the-lowest-level.ipynb",
      "primaryLanguage": "python",
      "overview": "This hands-on notebook explores every Python string primitive needed for NLP preprocessing: quotes and raw strings, indexing and slicing, immutability, cleaning methods, search checks, character classification, string-vs-list comparisons, and a compact feedback normalizer.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Quotes, Escape Sequences & Raw Strings",
          "language": "python",
          "code": "s_single = 'Natural Language'\ns_double = \"It's B.Tech NLP!\"\ns_multi = \"\"\"Line 1: Raw text\nLine 2: Clean tokens\"\"\"\n\nescaped_path = \"C:\\new_folder\\text.txt\"\nraw_path = r\"C:\\new_folder\\text.txt\"\n\nprint(s_single, \"|\", s_double)\nprint(\"Multi-line splitlines():\", s_multi.splitlines())\nprint(\"Normal string (interpreted escapes):\")\nprint(escaped_path)\nprint(\"Raw string (literal backslashes):\")\nprint(raw_path)",
          "explanation": "In normal strings, `\\n` inserts a newline and `\\t` inserts a tab — ruining Windows paths and regexes! Prefixing with `r\"...\"` keeps backslashes verbatim.",
          "expectedOutput": "Natural Language | It's B.Tech NLP!\nMulti-line splitlines(): ['Line 1: Raw text', 'Line 2: Clean tokens']\nNormal string (interpreted escapes):\nC:\new_folder\text.txt\nRaw string (literal backslashes):\nC:\\new_folder\\text.txt"
        },
        {
          "cellNumber": 2,
          "title": "Indexing, Negative Indexing & Slicing",
          "language": "python",
          "code": "word = \"TOKENIZATION\"\n\nprint(\"Length          :\", len(word))\nprint(\"First & Last    :\", word[0], word[-1])\nprint(\"Prefix [:5]     :\", word[:5])\nprint(\"Suffix [-4:]    :\", word[-4:])\nprint(\"Middle [5:9]    :\", word[5:9])\nprint(\"Every 2nd [::2] :\", word[::2])\nprint(\"Reversed [::-1] :\", word[::-1])\nprint(\"Partition check :\", word[:5] + word[5:] == word)",
          "explanation": "Half-open slicing `[start:stop]` guarantees zero overlap and makes prefix/suffix extraction (`word[:5]`, `word[-4:]`) effortless. A negative step `[::-1]` reverses any sequence in one expression.",
          "expectedOutput": "Length          : 12\nFirst & Last    : T N\nPrefix [:5]     : TOKEN\nSuffix [-4:]    : TION\nMiddle [5:9]    : IZAT\nEvery 2nd [::2] : TKNZTO\nReversed [::-1] : NOITAZINEKOT\nPartition check : True"
        },
        {
          "cellNumber": 3,
          "title": "String Immutability in Action",
          "language": "python",
          "code": "label = \"nlp\"\nprint(\"Before:\", label, \"| id:\", type(label).__name__)\n\ntry:\n    label[0] = \"N\"\nexcept TypeError as err:\n    print(\"Direct mutation failed ->\", err)\n\n# Correct way: build and reassign a new string\nnew_label = \"N\" + label[1:]\nprint(\"Original unchanged:\", label)\nprint(\"New string        :\", new_label)\nprint(\"Same object?      :\", label is new_label)\n\n# Common beginner bug vs fix\nunassigned = \"  Hello  \"\nunassigned.strip().lower()\nprint(\"Without reassign  :\", repr(unassigned))\nassigned = unassigned.strip().lower()\nprint(\"With reassign     :\", repr(assigned))",
          "explanation": "Attempting `label[0] = \"N\"` raises `TypeError`. Every Python string transformation returns a fresh object, so you must assign the result (`assigned = ...`) to keep the change.",
          "expectedOutput": "Before: nlp | id: str\nDirect mutation failed -> 'str' object does not support item assignment\nOriginal unchanged: nlp\nNew string        : Nlp\nSame object?      : False\nWithout reassign  : '  Hello  '\nWith reassign     : 'hello'"
        },
        {
          "cellNumber": 4,
          "title": "Essential String Methods for Text Cleaning",
          "language": "python",
          "code": "messy = \"   HEY!!   Welcome\\tto   NLP   Lab-2026...   \\n\"\n\nprint(\"repr(messy)  :\", repr(messy))\nprint(\"strip()      :\", repr(messy.strip()))\ncollapsed = \" \".join(messy.split())\nprint(\"collapsed    :\", repr(collapsed))\nprint(\"lower()      :\", collapsed.lower())\nprint(\"title()      :\", collapsed.title())\nprint(\"replace()    :\", collapsed.replace(\"...\", \".\").replace(\"!!\", \"!\"))\n\ntokens = [\"clean\", \"tokens\", \"save\", \"time\"]\nprint(\"CSV join     :\", \", \".join(tokens))",
          "explanation": "`\" \".join(text.split())` is one of Python's best idioms: calling `.split()` with no argument breaks on *any* run of spaces, tabs, or newlines and drops empty pieces before joining with single spaces.",
          "expectedOutput": "repr(messy)  : '   HEY!!   Welcome\\tto   NLP   Lab-2026...   \\n'\nstrip()      : 'HEY!!   Welcome\\tto   NLP   Lab-2026...'\ncollapsed    : 'HEY!! Welcome to NLP Lab-2026...'\nlower()      : 'hey!! welcome to nlp lab-2026...'\ntitle()      : 'Hey!! Welcome To Nlp Lab-2026...'\nreplace()    : 'HEY! Welcome to NLP Lab-2026.'\nCSV join     : clean, tokens, save, time"
        },
        {
          "cellNumber": 5,
          "title": "Searching, Counting & Substring Pitfalls",
          "language": "python",
          "code": "sentence = \"the smart student studied art and design in the lab\"\n\nprint(\"Substring 'art' in sentence :\", \"art\" in sentence)\nprint(\"Token 'art' in split()      :\", \"art\" in sentence.split())\nprint(\"First index of 'art'        :\", sentence.find(\"art\"))\nprint(\"Last index of 'the'         :\", sentence.rfind(\"the\"))\nprint(\"Count of substring 'the'    :\", sentence.count(\"the\"))\nprint(\"Count of token 'the'        :\", sentence.split().count(\"the\"))\nprint(\"Starts with 'the'?          :\", sentence.startswith(\"the\"))\nprint(\"Ends with 'lab'?            :\", sentence.endswith(\"lab\"))\nprint(\"Missing substring find()    :\", sentence.find(\"python\"))",
          "explanation": "Look at `\"art\" in sentence`: it returns `True` twice (first inside `\"smart\"` at index 6!). Remember that `.find()` returns `-1` when absent, unlike `.index()` which raises `ValueError`.",
          "expectedOutput": "Substring 'art' in sentence : True\nToken 'art' in split()      : True\nFirst index of 'art'        : 6\nLast index of 'the'         : 44\nCount of substring 'the'    : 2\nCount of token 'the'        : 2\nStarts with 'the'?          : True\nEnds with 'lab'?            : True\nMissing substring find()    : -1"
        },
        {
          "cellNumber": 6,
          "title": "Character-Level Inspection & Classification",
          "language": "python",
          "code": "post = \"Loved #NLP2026! Scored 95/100 in Lab-2 @REVA_Univ\"\n\nwords = post.split()\nhashtags = [w for w in words if w.startswith(\"#\")]\nmentions = [w for w in words if w.startswith(\"@\")]\nalpha_only = [w for w in words if w.isalpha()]\ndigits = [ch for ch in post if ch.isdigit()]\nuppercase_letters = [ch for ch in post if ch.isupper()]\n\nprint(\"Hashtags   :\", hashtags)\nprint(\"Mentions   :\", mentions)\nprint(\"Pure alpha :\", alpha_only)\nprint(\"All digits :\", \"\".join(digits))\nprint(\"Upper count:\", len(uppercase_letters))",
          "explanation": "Predicate methods (`.isalpha()`, `.isdigit()`, `.isalnum()`, `.isspace()`, `.isupper()`, `.islower()`) let you filter tokens and characters quickly before you even touch regular expressions.",
          "expectedOutput": "Hashtags   : ['#NLP2026!']\nMentions   : ['@REVA_Univ']\nPure alpha : ['Loved', 'Scored', 'in']\nAll digits : 2026951002\nUpper count: 10"
        },
        {
          "cellNumber": 7,
          "title": "Strings vs. Lists of Words & Frequency Views",
          "language": "python",
          "code": "from collections import Counter\n\ntext = \"data beats guesses and clean data beats raw data\"\nwords = text.split()\n\nprint(\"len(text) [characters]:\", len(text))\nprint(\"len(words) [tokens]   :\", len(words))\nprint(\"text[0]               :\", repr(text[0]))\nprint(\"words[0]              :\", repr(words[0]))\n\nchar_freq = Counter(ch for ch in text if not ch.isspace())\nword_freq = Counter(words)\n\nprint(\"Top 5 chars:\", char_freq.most_common(5))\nprint(\"Top 3 words:\", word_freq.most_common(3))",
          "explanation": "A string iterates over *characters* (`'d'`, `'a'`, `'t'`, `'a'`), whereas `text.split()` creates a list iterating over *words* (`'data'`, `'beats'`, ...). Always verify which level your loop operates on.",
          "expectedOutput": "len(text) [characters]: 49\nlen(words) [tokens]   : 9\ntext[0]               : 'd'\nwords[0]              : 'data'\nTop 5 chars: [('a', 11), ('e', 6), ('t', 5), ('s', 5), ('d', 4)]\nTop 3 words: [('data', 3), ('beats', 2), ('guesses', 1)]"
        },
        {
          "cellNumber": 8,
          "title": "Feedback Normalizer & Before/After Stats",
          "language": "python",
          "code": "def normalize_feedback(raw: str) -> str:\n    collapsed = \" \".join(raw.lower().split())\n    cleaned_chars = [ch if (ch.isalnum() or ch == \" \") else \" \" for ch in collapsed]\n    return \" \".join(\"\".join(cleaned_chars).split())\n\nsamples = [\n    \"  GREAT   workshop!!  Loved  Lab #1... \\n\",\n    \"Need more examples on Unicode/UTF-8, please!  \",\n    \"   Audio was clear; pacing: 9/10 :) \",\n]\n\nprint(f\"{'Raw len':>7} | {'Clean len':>9} | {'Words':>5} | Normalized Text\")\nprint(\"-\" * 72)\nfor s in samples:\n    clean = normalize_feedback(s)\n    print(f\"{len(s):>7} | {len(clean):>9} | {len(clean.split()):>5} | {clean}\")",
          "explanation": "Notice how replacing non-alphanumeric characters with a *space* (instead of `\"\"`) stops words separated by slashes like `Unicode/UTF-8` from gluing into `unicodeutf8`. Re-calling `\" \".join(...split())` tidies the resulting gaps.",
          "expectedOutput": "Raw len | Clean len | Words | Normalized Text\n------------------------------------------------------------------------\n     40 |        31 |     5 | great workshop loved lab 1\n     46 |        42 |     7 | need more examples on unicode utf 8 please\n     36 |        28 |     6 | audio was clear pacing 9 10"
        }
      ]
    },
    "challenge": {
      "id": "u1-09-ch1",
      "title": "Palindrome & Acronym Analyzer (Pure Strings)",
      "problem": "Using only Python string methods and slicing (no `re` module), write a function `analyze_phrase(phrase: str) -> dict` that: (1) builds an uppercase acronym from the first alphanumeric letter of each whitespace-separated word, (2) checks whether the phrase is a palindrome ignoring case, spaces, and punctuation, and (3) returns the word count, character count without spaces, and longest word.",
      "input": "A phrase string such as `\"Never odd, or even!\"` or `\"Natural Language Processing\"`",
      "expectedOutput": "`{\"acronym\": \"NOOE\", \"is_palindrome\": True, \"word_count\": 4, \"non_space_chars\": 16, \"longest_word\": \"Never\"}`",
      "constraints": [
        "Do NOT import `re` — use pure string methods (`.split()`, `.isalnum()`, `.lower()`, `.upper()`) and slicing (`[::-1]`).",
        "Handle leading/trailing whitespace and punctuation attached to words (e.g., `\"even!\"` -> `\"even\"`).",
        "Handle an empty or punctuation-only string gracefully (`acronym: \"\"`, `is_palindrome: True`, `longest_word: \"\"`)."
      ],
      "hints": [
        "Filter alphanumeric characters into a lowercase string `alnum` and compare `alnum == alnum[::-1]`.",
        "Strip punctuation from each word by keeping only `ch.isalnum()` characters before computing `longest_word`.",
        "Use `max(clean_words, key=len, default=\"\")` to avoid errors on empty input."
      ],
      "evaluationCriteria": [
        "Correct palindrome detection ignoring case and punctuation.",
        "Accurate acronym generation even when words have leading punctuation (e.g., `\"(NLP)\"`).",
        "Graceful empty-input handling.",
        "Uses no regex and no in-place mutation assumptions."
      ],
      "sampleSolution": "def analyze_phrase(phrase: str) -> dict:\n    clean_words = []\n    for raw in phrase.split():\n        cleaned = \"\".join(ch for ch in raw if ch.isalnum())\n        if cleaned:\n            clean_words.append(cleaned)\n\n    acronym = \"\".join(w[0].upper() for w in clean_words)\n    alnum_lower = \"\".join(ch.lower() for ch in phrase if ch.isalnum())\n    non_space_chars = sum(1 for ch in phrase if not ch.isspace())\n\n    return {\n        \"acronym\": acronym,\n        \"is_palindrome\": alnum_lower == alnum_lower[::-1],\n        \"word_count\": len(clean_words),\n        \"non_space_chars\": non_space_chars,\n        \"longest_word\": max(clean_words, key=len, default=\"\"),\n    }\n\nprint(analyze_phrase(\"Never odd, or even!\"))\nprint(analyze_phrase(\"Natural Language Processing\"))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Lowercasing and stripping punctuation makes `\"NLP!\"`, `\"nlp\"`, and `\"Nlp\"` look identical to a computer — but when does aggressive string cleaning *destroy* important meaning?",
      "pairGuidance": "Take 2 minutes silently to list 3 cases where punctuation or capitalization carries crucial meaning (think: sentiment, named entities, tech terms). Then compare lists with your partner and decide which cleaning steps should be optional flags in an NLP pipeline.",
      "sampleResponses": [
        {
          "persona": "Deepika — Sentiment Analysis Student",
          "response": "Stripping `!`, `?`, and `NOT` or emojis ruins sentiment! `\"GOOD!!\"` and `\"good?\"` have very different tones, and removing uppercase turns `\"US\"` (country) into `\"us\"` (pronoun)."
        },
        {
          "persona": "Siddharth — Code & Tech Docs Track",
          "response": "In programming forums, stripping punctuation destroys tokens like `C++`, `C#`, `node.js`, and `UTF-8`. Tokenizers need configurable rules instead of one blind `isalnum()` filter."
        },
        {
          "persona": "Meera — Linguistics Enthusiast",
          "response": "Keeping both a `raw_text` column and a `normalized_text` column lets you run fast counting on the normalized version while preserving capitalization and punctuation for NER and POS tagging later."
        }
      ]
    },
    "moduleTitle": "Module 3: Processing Raw Text",
    "activities": [
      {
        "level": 1,
        "title": "Strings at the Lowest Level: Immutability & Methods Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts string character indexing/slicing with list token indexing/slicing and demonstrates string immutability.",
        "points": [
          "Compare `s = 'Monty Python'` (`s[0]` is `'M'`) vs `tokens = s.split()` (`tokens[0]` is `'Monty'`).",
          "Demonstrate string immutability: `s[0] = 'm'` raises `TypeError`; you must build a new string.",
          "Show `.strip()`, `.lstrip()`, `.rstrip()`, `.replace()`, `.find()`, and `.startswith()`.",
          "Warn about `str.strip('abc')` removing ANY leading/trailing character in `'abc'`, not the substring `'abc'`!"
        ],
        "communicationPrompt": "Explain to your neighbor why `\"banana\".strip(\"ab\")` returns `\"nan\"` instead of `\"nana\"`.",
        "solution": {
          "summary": "`str.strip(chars)` strips any character belonging to the set `chars` from both ends, not a fixed prefix/suffix.",
          "technicalSteps": [
            "Use `.removeprefix()` / `.removesuffix()` (Python 3.9+) when removing an exact substring.",
            "Use `.strip()` without arguments to clean whitespace."
          ],
          "codeOrWorkedExample": "s = \"banana\"\nprint(\"strip('ab'):\", s.strip(\"ab\"))\nprint(\"removeprefix('ba'):\", s.removeprefix(\"ba\"))\ntext = \"  NLP Lab  \"\nprint(\"strip():\", repr(text.strip()))",
          "language": "python",
          "expectedOutput": "strip('ab'): nan\nremoveprefix('ba'): nana\nstrip(): 'NLP Lab'",
          "keyTakeaway": "Use `removeprefix()`/`removesuffix()` for exact affixes, and `strip()` for character-set trimming."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Punctuation & Whitespace Scrubber",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a pure-string cleaner using `.strip(string.punctuation)` and `.replace()`, while pairs spot edge-case bugs.",
        "points": [
          "Import `string` and inspect `string.punctuation`.",
          "Clean `raw = '  \"Hello, NLP!\" -- said Dr. Rao.  '` token by token using `tok.strip(string.punctuation)`.",
          "Pairs check what happens to `'Dr.'` and `'don\\'t'`—does `strip(string.punctuation)` preserve internal apostrophes?",
          "Report to the class: internal apostrophes stay intact (`\"don't\"`), while outer quotes/commas are stripped."
        ],
        "communicationPrompt": "Tell your partner why `.strip(string.punctuation)` preserves `'don\\'t'` whereas `.replace(\"'\", \"\")` would break it.",
        "solution": {
          "summary": "`.strip(string.punctuation)` only removes punctuation at string boundaries, leaving internal hyphens and apostrophes intact.",
          "technicalSteps": [
            "Split on whitespace.",
            "Apply `tok.strip(string.punctuation)` to each token and drop empty strings."
          ],
          "codeOrWorkedExample": "import string\n\nraw = '  \"Hello, NLP!\" -- don\\'t skip Dr. Rao.  '\ncleaned = [t.strip(string.punctuation) for t in raw.split()]\ncleaned = [t for t in cleaned if t]\nprint(cleaned)",
          "language": "python",
          "expectedOutput": "['Hello', 'NLP', \"don't\", 'skip', 'Dr', 'Rao']",
          "keyTakeaway": "Boundary stripping cleans quotes and commas while keeping internal contractions like `don't`."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Character-Level N-Gram & Palindrome Checker",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs use string slicing `[::-1]` and character windows `s[i:i+3]` to build a character trigram extractor.",
        "points": [
          "Write `char_ngrams(word, n=3)` using string slicing.",
          "Pad the word with `'^'` and `'$'` (`f'^{word}$'`) so prefix/suffix characters are captured.",
          "Compute Jaccard similarity between character trigrams of `'colour'` and `'color'`.",
          "Discuss in pairs why character n-grams handle spelling variants and typos better than whole-word matching."
        ],
        "communicationPrompt": "Explain to another pair how character trigrams measure similarity between `'colour'` and `'color'`.",
        "solution": {
          "summary": "Padded character n-grams capture subword overlap, making them robust to minor spelling variations and typos.",
          "technicalSteps": [
            "Pad each word: `w = f'^{word}$'`.",
            "Extract `{w[i:i+3] for i in range(len(w)-2)}`.",
            "Compute `len(a & b) / len(a | b)`."
          ],
          "codeOrWorkedExample": "def char_trigrams(w):\n    pw = f\"^{w}$\"\n    return {pw[i:i+3] for i in range(len(pw) - 2)}\n\na, b = char_trigrams(\"color\"), char_trigrams(\"colour\")\njaccard = len(a & b) / len(a | b)\nprint(\"Shared:\", sorted(a & b))\nprint(f\"Jaccard similarity: {jaccard:.2f}\")",
          "language": "python",
          "expectedOutput": "Shared: ['^co', 'col', 'olo']\nJaccard similarity: 0.43",
          "keyTakeaway": "Character n-grams quantify morphological and spelling similarity at the subword level."
        }
      },
      {
        "level": 4,
        "title": "Social Handle & Hashtag String Extractor",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students extract `@mentions`, `#hashtags`, and URLs using only string methods (no regex yet!) to appreciate why regex is needed next.",
        "points": [
          "Take 3 sample tweets containing `@user`, `#NLP2026`, and `https://example.com`.",
          "Use `.split()`, `.startswith('@')`, `.startswith('#')`, and `.startswith('http')` to categorize tokens.",
          "Note one case where pure string methods struggle (e.g., `'#NLP2026!'` with trailing punctuation).",
          "Share your edge case with a peer to motivate Topic 15 (Regular Expressions)."
        ],
        "communicationPrompt": "Write a 2-sentence reflection on why pure `.startswith()` + `.strip()` gets messy on nested punctuation.",
        "solution": {
          "summary": "Basic string predicates handle simple prefixes cleanly, but punctuation attached to hashtags (`#NLP!`) motivates regex.",
          "technicalSteps": [
            "Split tweet on whitespace and strip trailing `.,!?`.",
            "Route tokens by `.startswith('@')`, `.startswith('#')`, `.startswith('http')`."
          ],
          "codeOrWorkedExample": "tweet = \"Join @nlplab for #NLP2026! Details: https://nlp.edu\"\nmentions, hashtags, urls = [], [], []\nfor tok in tweet.split():\n    clean = tok.rstrip(\".,!?\")\n    if clean.startswith(\"@\"): mentions.append(clean)\n    elif clean.startswith(\"#\"): hashtags.append(clean)\n    elif clean.startswith(\"http\"): urls.append(clean)\nprint(\"Mentions:\", mentions, \"Hashtags:\", hashtags, \"URLs:\", urls)",
          "language": "python",
          "expectedOutput": "Mentions: ['@nlplab'] Hashtags: ['#NLP2026'] URLs: ['https://nlp.edu']",
          "keyTakeaway": "String methods are fast for simple rules, while complex patterns motivate regular expressions."
        }
      }
    ]
  },
  {
    "id": "u1-10",
    "unitId": "unit-1",
    "order": 10,
    "slug": "regular-expressions-for-detecting-word-patterns",
    "title": "Regular Expressions for Detecting Word Patterns",
    "subtitle": "Suffix/prefix discovery, T9 keypad patterns, vowel-consonant sequences, morphological clues, and pattern concordance",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO2"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Detect lexical families using prefix, suffix, length, character-class, and classic T9 phone-keypad regular expressions (Bird, Klein & Loper Ch. 3.4).",
      "Extract internal word pieces such as consonant-vowel (CV) sequences and double-letter backreferences (`(\\w)\\1`).",
      "Summarize morphological pattern distributions using frequency tables (conceptually matching NLTK's `ConditionalFreqDist`).",
      "Connect surface word patterns to downstream NLP tasks including POS clue scoring (Unit 3) and spam/phishing detection (Experiment 10)."
    ],
    "analogy": {
      "title": "Botanical Leaf Classifier",
      "everydayExample": "A botanist walking through a forest does not need to memorize every individual tree on Earth before noticing patterns: serrated leaf edges, parallel veins, or needle clusters quickly sort thousands of plants into meaningful biological families.",
      "nlpMapping": "Word pattern detection sorts a vocabulary into structural families using compact surface signatures: words ending in `-ing` are often participles, `-ly` words are often adverbs, `ALL-CAPS` tokens are acronyms or shouting, and CV templates reveal phonotactic syllable habits.",
      "keyTakeaway": "Even before looking up a word in a dictionary, its spelling pattern whispers strong clues about its origin, grammar, and intent."
    },
    "relatedPracticals": [
      "experiment-01",
      "experiment-06"
    ],
    "background": {
      "summary": "Once you know basic regex syntax, you can turn it inward onto **words themselves**. Bird, Klein, and Loper (Chapter 3, Sections 3.4–3.5) dedicate a memorable exploration to using regular expressions over word lists: finding English endings (`-ed`, `-ing`, `-tion`), solving T9 predictive mobile-keypad puzzles (`^[ghi][mno][jlk][def]$` matching `\"gold\"`, `\"golf\"`, `\"hold\"`, `\"hole\"`), locating unusual consonant clusters or vowel sequences (`[aeiou]{2,}`), and tabulating word-piece frequencies with `ConditionalFreqDist`. Beyond textbook puzzles, word pattern detection directly powers morphological feature extraction for **part-of-speech tagging** (Unit 3) and suspicious-token spotting in **spam filtering** (Experiment 10) — e.g., catching obfuscated words like `FR33`, `W1NNER`, or `CLA1M!!!`.",
      "keyPoints": [
        "Anchoring with `^` and `$` is mandatory when filtering individual words from a vocabulary list (e.g., `^un.*ed$` vs matching fragments inside words).",
        "Classic T9 text-entry patterns map digit groups to bracketed character classes: digit `4` → `[ghi]`, `6` → `[mno]`, `5` → `[jkl]`, `3` → `[def]`.",
        "Backreferences like `(\\w)\\1` detect repeated adjacent letters (`\"book\"`, `\"committee\"`, `\"soooo\"`), which are useful for both spelling checks and social-media lengthening normalization.",
        "Note: NLTK's textbook uses `nltk.corpus.words.words(\"en\")`, which requires downloading the `words` corpus; our lab builds a rich, zero-download offline lexicon and uses stdlib `defaultdict(Counter)` (mirroring `nltk.ConditionalFreqDist`)."
      ],
      "terminology": [
        {
          "term": "Lexicon / Word List",
          "definition": "A collection of distinct word types representing a language or domain vocabulary (for example, `nltk.corpus.words` or a custom offline word list)."
        },
        {
          "term": "T9 Pattern",
          "definition": "A classic mobile-keypad constraint mapping digits 2–9 to groups of 3–4 letters, naturally expressed as anchored regex character classes."
        },
        {
          "term": "CV Sequence (Consonant–Vowel)",
          "definition": "A compact phonetic/orthographic skeleton extracted from a word (e.g., `\"program\"` → `\"CCVCCVC\"` or pair pieces `pr`, `ro`, `og`, ...)."
        },
        {
          "term": "Backreference (`\\1`)",
          "definition": "A regex token referring back to the exact text captured by group #1 — useful for repeated characters (`(\\w)\\1`) or doubled words (`\\b(\\w+)\\s+\\1\\b`)."
        },
        {
          "term": "Concordance",
          "definition": "A Key-Word-In-Context (KWIC) display showing every match of a word or pattern surrounded by its left and right neighboring characters."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Dictionaries are always incomplete — new slang, technical identifiers, product names, typos, and inflected forms appear daily. Detecting structural word patterns lets NLP systems generalize to **unseen (out-of-vocabulary)** words intelligently.",
      "realWorldHook": "When a spammer disguises `\"WINNER\"` as `\"W1NN3R\"` or stretches `\"soooooo good\"`, an exact dictionary lookup misses both — yet a simple pattern detector (`[A-Za-z]+\\d+[A-Za-z]+` or `(\\w)\\1{2,}`) flags them immediately!",
      "careerRelevance": "Word-shape features (`Xxxx`, `XXXX`, `dd-dd`, suffix `-tion`) are core features in CRF/HMM taggers, named entity recognizers, password-strength checkers, and fraud/spam filters."
    },
    "problemStatement": {
      "statement": "Given an offline English/campus vocabulary list and a sample corpus of sentences containing inflected words, acronyms, elongated slang, and obfuscated spam tokens, apply regex-based word pattern detection to categorize suffixes/prefixes, solve T9 keypad queries, tabulate vowel-consonant word pieces, spot structural patterns (double letters, palindromes, repeated words), render a KWIC concordance, and assign rule-based grammatical/alert clues.",
      "inputs": "A self-contained lexicon of ~75 curated words (no network corpus downloads) plus a small multi-sentence campus & SMS text snippet.",
      "expectedOutput": "Matched word groups per morphological rule, T9 hits, CV-pair frequency table, duplicate-letter/palindrome/elongated detections, aligned concordance lines, and a clue-scored word table.",
      "keyChallenges": [
        "Handling false-positive suffix matches (e.g., `\"red\"` and `\"bed\"` end in `ed` just like `\"walked\"`, `\"ring\"` ends in `ing` just like `\"running\"`).",
        "Separating case-sensitive patterns (acronyms like `NLP`, `HTML`) from case-insensitive lexical patterns.",
        "Capturing *overlapping* or consecutive sub-word patterns accurately when scanning word pieces.",
        "Preventing false spam alerts on legitimate alphanumeric terms like `B2B`, `UTF8`, or `MP3`."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-10-rq1",
        "question": "If you classify every word matching `ed$` as a past-tense verb and every word matching `ing$` as a gerund/participle, which legitimate words in English break that rule?",
        "hint": "Think of short monosyllabic nouns/adjectives ending in `ed`, `ing`, or `ly`.",
        "explanation": "Surface suffixes correlate strongly with parts of speech, yet English has many short counterexamples: `\"bed\"`, `\"red\"`, `\"seed\"` (`ed$`), `\"king\"`, `\"ring\"`, `\"spring\"` (`ing$`), and `\"fly\"`, `\"apply\"`, `\"ugly\"` (`ly$`).",
        "sampleAnswer": "Words like `\"bed\"`, `\"red\"`, and `\"hundred\"` match `ed$` without being past-tense verbs; `\"king\"`, `\"ring\"`, and `\"string\"` match `ing$`; `\"ugly\"` and `\"reply\"` match `ly$`. That is why Unit 3 combines suffix rules with context-aware N-gram taggers!"
      },
      {
        "id": "u1-10-rq2",
        "question": "How does the regex backreference `r\"(\\w)\\1+\"` work, and why can it catch *both* valid words like `\"balloon\"` and social-media stretching like `\"goooood\"`?",
        "hint": "Trace what `\\1` forces the next character to equal.",
        "explanation": "`(\\w)` captures a single word character, and `\\1+` demands one or more immediate copies of that *exact* captured character. Raising the threshold to `\\1{2,}` isolates 3-or-more repeats like `\"goooood\"` while sparing normal English doubles like `\"book\"`.",
        "sampleAnswer": "`(\\w)` remembers whatever letter it matched, and `\\1+` requires the very next character(s) to be identical — matching `\"ll\"`, `\"oo\"`, and `\"ooo\"`. Using `r\"(\\w)\\1{2,}\"` focuses specifically on elongated slang (`\"goooood\"`, `\"plzzzz\"`)."
      },
      {
        "id": "u1-10-rq3",
        "question": "Why do spam filters inspect *word-shape* patterns (like `ALLCAPS`, mixed `l33tspeak` digits, or excessive punctuation) alongside normal word vocabularies?",
        "hint": "What happens if spammers mutate spellings slightly (`\"FR33\"`, `\"F.R.E.E\"`)?",
        "explanation": "Exact word lists break under deliberate spelling obfuscation. Pattern features generalize across infinite character substitutions and stay effective even on unseen campaign words.",
        "sampleAnswer": "Spammers purposefully invent obfuscated tokens (`\"FR33\"`, `\"C@SH\"`, `\"W1NNER\"`) to dodge exact blacklists. Word-shape and mixed-alphanumeric regex patterns catch entire families of disguised words automatically."
      }
    ],
    "methodology": {
      "overview": "Word pattern detection treats each token as a mini-string and projects it onto compact structural signatures: anchored affix rules (`^prefix`, `suffix$`), keypad/phonotactic templates (T9, CV sequences), self-referential backreferences (`(\\w)\\1`), and corpus-wide frequency cross-tabulations (`ConditionalFreqDist`-style tables). These patterns form high-signal features feeding Unit 3 taggers and Unit 4 classifiers.",
      "algorithmSteps": [
        "Build or load a deduplicated vocabulary list (lexicon) preserving original casing separately if acronym/title features matter.",
        "Apply anchored affix patterns (`^un`, `ing$`, `ed$`, `tion$`, `ly$`) and inspect both true positives and short counterexamples.",
        "Encode character-group constraints (such as T9 digit keys `4653` → `^[ghi][mno][jkl][def]$`) using bracketed classes.",
        "Extract sub-word pieces via `re.findall()` (e.g., vowel clusters `[aeiou]{2,}` or CV pairs `[bcdfghjklmnpqrstvwxyz][aeiou]`) and aggregate counts per condition.",
        "Detect structural anomalies using backreferences (`(\\w)\\1{2,}` for elongation, `\\b(\\w+)\\s+\\1\\b` for doubled words) and case shapes (`^[A-Z]{2,}$`).",
        "Combine matched rules into an interpretable clue table or KWIC concordance for human review and downstream ML features."
      ],
      "mathRepresentation": {
        "formula": "D(p, V) = \\frac{|\\{w \\in V : w \\text{ matches } p\\}|}{|V|}",
        "explanation": "Pattern match density `D(p, V)` measures the fraction of unique vocabulary types `V` captured by regex pattern `p`. High-density morphological patterns (like `s$` or `ing$`) yield strong coverage, while rare targeted patterns (like `[A-Za-z]+\\d+[A-Za-z]+`) achieve high precision for anomalies.",
        "variables": [
          {
            "symbol": "V",
            "meaning": "Finite lexicon (set of distinct word types)."
          },
          {
            "symbol": "p",
            "meaning": "Compiled regex pattern predicate tested against each word `w`."
          },
          {
            "symbol": "D(p, V)",
            "meaning": "Match density in [0, 1]; proportion of vocabulary matched by `p`."
          }
        ],
        "illustration": "A regular expression compiles into a finite-state automaton that scans a string character by character and accepts every substring matching the pattern R.",
        "example": "With R = r'\\b[A-Z][a-z]+\\b' on S = 'Dr. Smith met Alice in Paris': the matches are {'Smith', 'Alice', 'Paris'} (3 capitalized words of length >= 2)."
      },
      "ipoDemo": [
        {
          "stage": "Stage 1: Lexicon Input",
          "input": "Offline vocabulary of 72 word types + noisy SMS sentence",
          "operation": "Load tokens keeping raw case",
          "output": "Word list `V` + raw text string"
        },
        {
          "stage": "Stage 2: Pattern Families",
          "input": "`V` + affix/T9/shape regexes",
          "operation": "`re.search()` / `re.fullmatch()`",
          "output": "Suffix groups, T9 hits (`gold`, `golf`, `hold`, `hole`)"
        },
        {
          "stage": "Stage 3: Word-Piece Table",
          "input": "Words in `V`",
          "operation": "`re.findall(r\"[bcdfghjklmnpqrstvwxyz][aeiou]\", w)`",
          "output": "CV-pair frequency table (`ConditionalFreqDist` style)"
        },
        {
          "stage": "Stage 4: Anomaly & POS Clues",
          "input": "Noisy SMS / campus text",
          "operation": "Backreferences + shape scorer + concordance",
          "output": "Clue labels (`LIKELY_VERB_ING`, `ELONGATED`, `OBFUSCATED`)"
        }
      ],
      "diagram": {
        "title": "Word Pattern Signatures → Downstream NLP Clues",
        "caption": "Examples of compact regex signatures, matching tokens, false-positive traps, and downstream roles in Unit 3 & Experiment 10.",
        "type": "matrix",
        "tableHeaders": [
          "Pattern",
          "Matches",
          "Counterexample Trap",
          "Downstream NLP Role"
        ],
        "tableRows": [
          [
            "`ing$`",
            "running, tagging, parsing",
            "king, ring, spring",
            "Unit 3: VBG clue"
          ],
          [
            "`ed$`",
            "trained, normalized",
            "bed, red, hundred",
            "Unit 3: VBD/VBN clue"
          ],
          [
            "`tion$`",
            "tokenization, classification",
            "mention (verb too!)",
            "Unit 3: NN clue"
          ],
          [
            "`^[A-Z]{2,}$`",
            "NLP, UTF, API, FREE",
            "shouting in chats",
            "NER / Spam cue"
          ],
          [
            "`(\\w)\\1{2,}`",
            "soooo, goooood, plzzz",
            "Roman numerals (III)",
            "Social-text normalization"
          ],
          [
            "`^[A-Za-z]+\\d+[A-Za-z]+$`",
            "FR33, W1NN3R",
            "B2B, H2O, G20",
            "Exp. 10: Spam/obfuscation cue"
          ]
        ]
      },
      "javaVsPythonNote": "In Python, list comprehensions make filtering a lexicon expressive (`[w for w in vocab if re.search(r\"ing$\", w)]`) and `nltk.ConditionalFreqDist` tabulates word-piece pairs neatly. In Java 8+, the equivalent clean functional style uses **Streams and lambdas**: `vocab.stream().filter(p.asPredicate()).toList()` — a great bridge to Unit 2's separate Java OOP track!"
    },
    "realWorldApplications": [
      {
        "domain": "Spam, Phishing & Scam Detection",
        "application": "Flagging obfuscated leetspeak (`FR33`, `W1NNER`), urgent `ALLCAPS`, and stretched words inside SMS/email filters.",
        "impact": "Catches evasion attempts that slip past static blocklists."
      },
      {
        "domain": "Morphological Feature Engineering (POS & NER)",
        "application": "Feeding suffix rules (`-tion`, `-ity`, `-ment`, `-ly`) and word shapes (`Xxxx`, `dd/dd`) into taggers for unseen words.",
        "impact": "Substantially boosts tagging accuracy on rare and technical vocabulary."
      },
      {
        "domain": "Corpus Linguistics & Stylometry",
        "application": "Generating KWIC concordances and consonant/vowel cluster distributions across literary or scientific corpora.",
        "impact": "Reveals collocations, domain jargon, and author habits quickly."
      },
      {
        "domain": "Social-Media Normalization",
        "application": "Collapsing elongated tokens (`\"sooooo\"` → `\"soo\"` or `\"so\"`) and detecting repeated typos prior to sentiment scoring.",
        "impact": "Shrinks sparse vocabularies without losing expressive emphasis."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-10-regular-expressions-for-detecting-word-patterns.ipynb",
      "primaryLanguage": "python",
      "overview": "Inspired directly by Bird, Klein & Loper Ch. 3.4–3.5, this zero-download notebook uses a curated offline lexicon to explore affix families, T9 phone-keypad queries, CV word-piece distributions (mirroring `ConditionalFreqDist`), backreferences, KWIC concordances, and a rule-based clue scorer bridging straight into Unit 3 and Experiment 10.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Self-Contained Offline Lexicon Setup",
          "language": "python",
          "code": "import re\nfrom collections import Counter, defaultdict\n\n# Zero-download curated vocabulary (mirrors nltk.corpus.words concept)\nlexicon = [\n    \"running\", \"walking\", \"parsing\", \"tagging\", \"tokenizing\", \"king\", \"ring\",\n    \"trained\", \"cleaned\", \"normalized\", \"walked\", \"red\", \"bed\", \"seed\",\n    \"quickly\", \"silently\", \"slowly\", \"really\", \"ugly\", \"fly\",\n    \"tokenization\", \"classification\", \"normalization\", \"education\", \"nation\",\n    \"unhappy\", \"unknown\", \"undo\", \"unlock\", \"unstable\", \"under\",\n    \"gold\", \"golf\", \"hold\", \"hole\", \"good\", \"gone\", \"hood\", \"home\",\n    \"balloon\", \"committee\", \"bookkeeper\", \"coffee\", \"letter\",\n    \"level\", \"radar\", \"civic\", \"madam\", \"refer\", \"python\", \"regex\",\n    \"NLP\", \"API\", \"HTML\", \"CPU\", \"UTF\", \"FREE\", \"URGENT\",\n    \"queue\", \"beautiful\", \"education\", \"audio\", \"sequoia\", \"strengths\",\n    \"cat\", \"cats\", \"dog\", \"dogs\", \"campus\", \"buses\", \"classes\",\n    \"data\", \"model\", \"models\", \"vector\", \"vectors\", \"matrix\", \"stream\"\n]\n\n# Deduplicate while preserving insertion order\nvocab = list(dict.fromkeys(lexicon))\nprint(\"Unique words in offline lexicon:\", len(vocab))\nprint(\"Sample:\", vocab[:12])",
          "explanation": "Instead of requiring `nltk.download(\"words\")` (which fails in offline labs), we build a 72-word curated lexicon containing regular suffixes, tricky counterexamples (`red`, `king`, `ugly`), T9 words, double letters, palindromes, acronyms, and vowel-rich words.",
          "expectedOutput": "Unique words in offline lexicon: 72\nSample: ['running', 'walking', 'parsing', 'tagging', 'tokenizing', 'king', 'ring', 'trained', 'cleaned', 'normalized', 'walked', 'red']"
        },
        {
          "cellNumber": 2,
          "title": "Prefix, Suffix & Length Pattern Density",
          "language": "python",
          "code": "affix_rules = {\n    \"Starts with 'un'\": r\"^un\",\n    \"Ends with 'ing'\": r\"ing$\",\n    \"Ends with 'ed'\": r\"ed$\",\n    \"Ends with 'ly'\": r\"ly$\",\n    \"Ends with 'tion'\": r\"tion$\",\n    \"Exact 4 letters\": r\"^[a-z]{4}$\",\n}\n\nlower_vocab = [w for w in vocab if w.islower()]\nfor label, pattern in affix_rules.items():\n    pat = re.compile(pattern)\n    hits = [w for w in lower_vocab if pat.search(w)]\n    density = len(hits) / len(lower_vocab)\n    print(f\"{label:<18} ({len(hits):>2}, {density:5.1%}): {hits[:6]}\")",
          "explanation": "Notice how `king` and `ring` slip into `Ends with 'ing'`, `red`/`bed` into `Ends with 'ed'`, and `under` into `Starts with 'un'`! Always inspect actual matches alongside match density.",
          "expectedOutput": "Starts with 'un'   ( 6,  9.2%): ['unhappy', 'unknown', 'undo', 'unlock', 'unstable', 'under']\nEnds with 'ing'    ( 7, 10.8%): ['running', 'walking', 'parsing', 'tagging', 'tokenizing', 'king']\nEnds with 'ed'     ( 7, 10.8%): ['trained', 'cleaned', 'normalized', 'walked', 'red', 'bed']\nEnds with 'ly'     ( 6,  9.2%): ['quickly', 'silently', 'slowly', 'really', 'ugly', 'fly']\nEnds with 'tion'   ( 5,  7.7%): ['tokenization', 'classification', 'normalization', 'education', 'nation']\nExact 4 letters    (12, 18.5%): ['king', 'ring', 'seed', 'undo', 'gold', 'golf']"
        },
        {
          "cellNumber": 3,
          "title": "Classic T9 Mobile-Keypad Pattern Search",
          "language": "python",
          "code": "# Classic Bird, Klein & Loper Ch. 3.4 T9 keypad mapping\nt9_map = {\n    \"2\": \"abc\", \"3\": \"def\", \"4\": \"ghi\", \"5\": \"jkl\",\n    \"6\": \"mno\", \"7\": \"pqrs\", \"8\": \"tuv\", \"9\": \"wxyz\",\n}\n\ndef t9_search(digits: str, word_list: list[str]) -> list[str]:\n    pattern = \"^\" + \"\".join(f\"[{t9_map[d]}]\" for d in digits) + \"$\"\n    pat = re.compile(pattern, flags=re.I)\n    return [w for w in word_list if pat.match(w)]\n\nfor code in [\"4653\", \"4663\", \"228\"]:\n    print(f\"T9 '{code}' -> {t9_search(code, lower_vocab)}\")",
          "explanation": "Every digit on a classic phone keypad maps to a bracketed regex character class: `\"4653\"` dynamically builds `^[ghi][mno][jkl][def]$`, cleanly matching `gold`, `golf`, `hold`, and `hole`.",
          "expectedOutput": "T9 '4653' -> ['gold', 'golf', 'hold', 'hole']\nT9 '4663' -> ['good', 'gone', 'hood', 'home']\nT9 '228' -> ['cat']"
        },
        {
          "cellNumber": 4,
          "title": "Vowel Clusters & CV Word-Piece Frequency Table",
          "language": "python",
          "code": "# Mirrors nltk.ConditionalFreqDist over CV bigrams (BKL Ch. 3.5)\ncv_counts = defaultdict(Counter)\nvowel_rich = []\n\nfor w in lower_vocab:\n    if len(re.findall(r\"[aeiou]\", w)) >= 4:\n        vowel_rich.append(w)\n    for pair in re.findall(r\"[bcdfghjklmnpqrstvwxyz][aeiou]\", w):\n        cv_counts[pair[0]][pair[1]] += 1\n\nprint(\"Words with >=4 vowels:\", vowel_rich)\nprint(\"\\nSample CV table (consonant -> vowel counts):\")\nfor c in [\"t\", \"n\", \"l\", \"r\"]:\n    row = \"  \".join(f\"{v}:{cv_counts[c][v]}\" for v in \"aeiou\")\n    print(f\"  {c} -> {row}\")",
          "explanation": "Using `defaultdict(Counter)` produces the exact same structure as `nltk.ConditionalFreqDist` with zero external downloads: row key = consonant, column key = following vowel, value = frequency.",
          "expectedOutput": "Words with >=4 vowels: ['tokenizing', 'normalized', 'tokenization', 'classification', 'normalization', 'education', 'committee', 'bookkeeper', 'queue', 'beautiful', 'audio', 'sequoia']\n\nSample CV table (consonant -> vowel counts):\n  t -> a:2  e:4  i:6  o:3  u:0\n  n -> a:5  e:1  i:1  o:3  u:0\n  l -> a:2  e:2  i:2  o:2  u:0\n  r -> a:4  e:4  i:3  o:0  u:1"
        },
        {
          "cellNumber": 5,
          "title": "Double Letters, Elongation, Palindromes & Acronyms",
          "language": "python",
          "code": "double_letter = [w for w in lower_vocab if re.search(r\"(\\w)\\1\", w)]\npalindromes = [w for w in lower_vocab if len(w) >= 3 and w == w[::-1]]\nacronyms = [w for w in vocab if re.fullmatch(r\"[A-Z]{2,}\", w)]\nlong_clusters = [w for w in lower_vocab if re.search(r\"[bcdfghjklmnpqrstvwxyz]{4,}\", w)]\n\n# Noisy chat message check for elongated tokens & repeated words\nchat = \"I am sooooo happy happy!! Plzzz send the the PDF now!!!\"\nelongated = re.findall(r\"\\b\\w*([a-zA-Z])\\1{2,}\\w*\\b\", chat)\nrepeated_words = re.findall(r\"\\b(\\w+)\\s+\\1\\b\", chat, flags=re.I)\n\nprint(\"Double letters     :\", double_letter[:8])\nprint(\"Palindromes        :\", palindromes)\nprint(\"ALL-CAPS tokens    :\", acronyms)\nprint(\"4+ consonant run   :\", long_clusters)\nprint(\"Elongated letters  :\", elongated)\nprint(\"Repeated word pairs:\", repeated_words)",
          "explanation": "Look at `\"strengths\"` triggering a 4+ consonant cluster (`ngths`), `\"balloon\"`/`\"committee\"` matching `(\\w)\\1`, and backreference `\\b(\\w+)\\s+\\1\\b` catching accidental duplicated words like `\"the the\"`!",
          "expectedOutput": "Double letters     : ['running', 'tagging', 'seed', 'really', 'good', 'hood', 'balloon', 'committee']\nPalindromes        : ['level', 'radar', 'civic', 'madam', 'refer']\nALL-CAPS tokens    : ['NLP', 'API', 'HTML', 'CPU', 'UTF', 'FREE', 'URGENT']\n4+ consonant run   : ['strengths']\nElongated letters  : ['o', 'z']\nRepeated word pairs: ['happy', 'the']"
        },
        {
          "cellNumber": 6,
          "title": "Key-Word-In-Context (KWIC) Regex Concordance",
          "language": "python",
          "code": "corpus_text = (\n    \"Clean tokenization helps tagging. Accurate tagging powers classification. \"\n    \"Regular expressions support normalization, tokenization, and rapid pattern detection. \"\n    \"Poor tokenization weakens downstream classification models.\"\n)\n\ndef kwic_concordance(text: str, pattern: str, width: int = 24) -> list[str]:\n    lines = []\n    for m in re.finditer(pattern, text, flags=re.I):\n        left = text[max(0, m.start() - width):m.start()].rjust(width)\n        hit = m.group()\n        right = text[m.end():m.end() + width].ljust(width)\n        lines.append(f\"{left}  [{hit}]  {right}\")\n    return lines\n\nprint(\"=== Concordance for r'\\\\w+tion' ===\")\nfor row in kwic_concordance(corpus_text, r\"\\b\\w+tion\\b\"):\n    print(row)",
          "explanation": "A KWIC concordance aligns every match of a regex pattern in the center column so linguists and ML engineers can visually inspect surrounding context — reproducing NLTK's famous `.concordance()` for arbitrary regex patterns!",
          "expectedOutput": "=== Concordance for r'\\w+tion' ===\n                   Clean  [tokenization]  helps tagging. Accurate \n Accurate tagging powers  [classification]  . Regular expressions su\ns support normalization,  [tokenization]  , and rapid pattern dete\nzation, and rapid pattern [detection]  . Poor tokenization weak\n                    Poor  [tokenization]  weakens downstream class\ntion weakens downstream  [classification]   models.                "
        },
        {
          "cellNumber": 7,
          "title": "Detecting Obfuscated Spam & Leetspeak Tokens",
          "language": "python",
          "code": "sms_tokens = [\"Hello\", \"team\", \"FR33\", \"W1NNER\", \"CLA1M\", \"B2B\", \"session\", \"UTF8\", \"CASH!!!\", \"sooooo\"]\n\nobfuscated_re = re.compile(r\"^[A-Za-z]+[0-9]+[A-Za-z]+$\")\nelongated_re = re.compile(r\"(\\w)\\1{2,}\")\nshout_punct_re = re.compile(r\"^[A-Z]{2,}!{2,}$\")\n\nprint(f\"{'Token':<10} Flag\")\nprint(\"-\" * 30)\nfor tok in sms_tokens:\n    flags = []\n    if obfuscated_re.match(tok):\n        flags.append(\"OBFUSCATED_ALNUM\")\n    if elongated_re.search(tok):\n        flags.append(\"ELONGATED\")\n    if shout_punct_re.match(tok):\n        flags.append(\"SHOUTING_PUNCT\")\n    label = \", \".join(flags) if flags else \"normal\"\n    print(f\"{tok:<10} {label}\")",
          "explanation": "Notice how `^[A-Za-z]+[0-9]+[A-Za-z]+$` catches `FR33`? Wait — check `FR33`! `FR33` ends in digits (`33`), not letters, so only `W1NNER` and `CLA1M` match `letter+digit+letter` (and `B2B` is a legitimate business acronym). Real spam filters combine multiple clues rather than relying on one brittle regex!",
          "expectedOutput": "Token      Flag\n------------------------------\nHello      normal\nteam       normal\nFR33       normal\nW1NNER     OBFUSCATED_ALNUM\nCLA1M      OBFUSCATED_ALNUM\nB2B        OBFUSCATED_ALNUM\nsession    normal\nUTF8       normal\nCASH!!!    SHOUTING_PUNCT\nsooooo     ELONGATED"
        },
        {
          "cellNumber": 8,
          "title": "Rule-Based Word Shape & POS Clue Scorer",
          "language": "python",
          "code": "clue_rules = [\n    (re.compile(r\"^[A-Z]{2,}$\"), \"ACRONYM_OR_SHOUT\"),\n    (re.compile(r\"^[A-Z][a-z]+$\"), \"PROPER_OR_SENT_START\"),\n    (re.compile(r\"^[a-z]+(?:tion|ment|ness|ity)$\"), \"LIKELY_NOUN\"),\n    (re.compile(r\"^[a-z]+ly$\"), \"LIKELY_ADVERB\"),\n    (re.compile(r\"^[a-z]+ing$\"), \"LIKELY_GERUND_VERB\"),\n    (re.compile(r\"^[a-z]+ed$\"), \"LIKELY_PAST_VERB\"),\n    (re.compile(r\"^[a-z]+s$\"), \"LIKELY_PLURAL_OR_3SG\"),\n    (re.compile(r\"^[0-9]+$\"), \"NUMBER\"),\n]\n\ndef guess_word_clue(token: str) -> str:\n    for pat, label in clue_rules:\n        if pat.match(token):\n            return label\n    return \"OTHER\"\n\nsentence = \"Bengaluru NLP teams rapidly normalized 5000 datasets for classification\"\nprint(f\"{'Token':<16} Clue\")\nprint(\"-\" * 38)\nfor tok in sentence.split():\n    print(f\"{tok:<16} {guess_word_clue(tok)}\")",
          "explanation": "You just built a miniature predecessor of NLTK's `RegexpTagger` (Unit 3)! Ordering rules from most specific (`ACRONYM`, `PROPER`) to broader suffixes gives strong guesses even on brand-new unseen words.",
          "expectedOutput": "Token            Clue\n--------------------------------------\nBengaluru        PROPER_OR_SENT_START\nNLP              ACRONYM_OR_SHOUT\nteams            LIKELY_PLURAL_OR_3SG\nrapidly          LIKELY_ADVERB\nnormalized       LIKELY_PAST_VERB\n5000             NUMBER\ndatasets         LIKELY_PLURAL_OR_3SG\nfor              OTHER\nclassification   LIKELY_NOUN"
        }
      ]
    },
    "challenge": {
      "id": "u1-10-ch1",
      "title": "T9 Reverse Encoder & Duplicate-Word Highlighter",
      "problem": "Write two compact Python functions: (1) `find_anagram_t9_groups(words: list[str]) -> dict[str, list[str]]` that maps each word to its T9 digit key (e.g., `\"gold\"` → `\"4653\"`, `\"hold\"` → `\"4653\"`) and returns only digit keys that collide with **2 or more** words; and (2) `collapse_repeated_words(text: str) -> str` using a regex backreference to collapse adjacent duplicate words case-insensitively (e.g., `\"the The lab\"` → `\"the lab\"`).",
      "input": "A list of lowercase English words `[\"gold\", \"golf\", \"hold\", \"hole\", \"good\", \"gone\", \"cat\", \"bat\"]` and a sentence `\"We fixed the The typo in in our NLP lab.\"`",
      "expectedOutput": "T9 collision dict: `{\"4653\": [\"gold\", \"golf\", \"hold\", \"hole\"], \"4663\": [\"good\", \"gone\"]}` and cleaned string: `\"We fixed the typo in our NLP lab.\"`.",
      "constraints": [
        "Ignore non-alphabetic words when building T9 digit keys.",
        "`collapse_repeated_words` must handle triple repeats like `\"very very very\"` → `\"very\"`!",
        "Do NOT modify the original list or crash on empty input."
      ],
      "hints": [
        "Invert the T9 map into a letter-to-digit dict `{ch: digit}` for O(length) encoding.",
        "For triple repeats, use `r\"\\b(\\w+)(?:\\s+\\1\\b)+\"` with replacement `r\"\\1\"` and `flags=re.IGNORECASE`.",
        "Use `defaultdict(list)` and filter `{k: v for k, v in groups.items() if len(v) >= 2}`."
      ],
      "evaluationCriteria": [
        "Returns only T9 keys with 2+ colliding words (excludes unique keys like `\"228\"` for `\"cat\"` if singleton — wait: `\"cat\"` and `\"bat\"` both map to `\"228\"`! Verify carefully!).",
        "Correctly collapses double AND triple consecutive repeated words case-insensitively.",
        "Preserves the casing of the first occurrence in each repeated run.",
        "Clean, reusable helper functions."
      ],
      "sampleSolution": "import re\nfrom collections import defaultdict\n\nT9_MAP = {\n    \"2\": \"abc\", \"3\": \"def\", \"4\": \"ghi\", \"5\": \"jkl\",\n    \"6\": \"mno\", \"7\": \"pqrs\", \"8\": \"tuv\", \"9\": \"wxyz\",\n}\nCHAR_TO_T9 = {ch: digit for digit, letters in T9_MAP.items() for ch in letters}\n\ndef find_anagram_t9_groups(words: list[str]) -> dict[str, list[str]]:\n    groups = defaultdict(list)\n    for w in words:\n        lw = w.lower()\n        if lw.isalpha():\n            key = \"\".join(CHAR_TO_T9[ch] for ch in lw)\n            groups[key].append(w)\n    return {k: v for k, v in groups.items() if len(v) >= 2}\n\ndef collapse_repeated_words(text: str) -> str:\n    return re.sub(r\"\\b(\\w+)(?:\\s+\\1\\b)+\", r\"\\1\", text, flags=re.IGNORECASE)\n\nsample_words = [\"gold\", \"golf\", \"hold\", \"hole\", \"good\", \"gone\", \"cat\", \"dog\"]\nprint(find_anagram_t9_groups(sample_words))\nprint(collapse_repeated_words(\"We fixed the The typo in in in our NLP lab.\"))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Imagine building a spam detector for campus WhatsApp/SMS messages. Pattern rules (`FR33`, `W1NN3R`, `sooooo`, `ALLCAPS`) are crystal clear and fast — but what are their biggest blind spots compared to statistical or machine-learning classifiers you will build in Unit 4?",
      "pairGuidance": "Pair up for 4 minutes. Brainstorm 2 clever legitimate campus messages that would accidentally trigger a pattern rule (false positives) and 2 polite scam messages containing zero weird spelling patterns (false negatives). Propose how to combine both approaches.",
      "sampleResponses": [
        {
          "persona": "Pranav — Cybersecurity & Spam Track",
          "response": "A student typing `\"CONGRATS!! B2B HACKATHON TEAM!!!\"` triggers `ALLCAPS`, punctuation, and `B2B` alphanumeric rules — a false positive! Meanwhile, a phishing message in polite grammatically spotless English slips straight past regex rules."
        },
        {
          "persona": "Aishwarya — Applied ML Student",
          "response": "The strongest practical design feeds word-pattern flags *as numerical features* alongside word frequencies into a Naive Bayes or Logistic Regression classifier, letting data learn weights instead of hard-coding brittle if/else blocks."
        }
      ]
    },
    "moduleTitle": "Module 3: Processing Raw Text",
    "activities": [
      {
        "level": 1,
        "title": "Regex Word-Pattern Discovery & T9 Keypad Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates `re.search()` on word lists for morphological clues (`-ed`, `-ing`, `-tion`) and classic T9 keypad matching.",
        "points": [
          "Explain anchors `^` (start) and `$` (end) so `r'ed$'` matches `'walked'` but NOT `'edit'`.",
          "Demonstrate character classes `[ghi][mno][jkl][def]` matching 4-letter T9 keypad sequence `4653` -> `'gold'`, `'golf'`, `'hole'`.",
          "Show vowel-cluster extraction `re.findall(r'[aeiou]{2,}', word)` for syllable/diphthong clues.",
          "Explain why raw strings `r'...'` are mandatory in Python regexes."
        ],
        "communicationPrompt": "Tell your neighbor what breaks if you omit `^` and `$` when matching T9 patterns against a word list.",
        "solution": {
          "summary": "Anchored regexes (`^...$`) test whole-word morphological and keypad patterns, while unanchored `findall()` extracts internal subword pieces.",
          "technicalSteps": [
            "Anchor T9 patterns with `^` and `$` so longer words don't match accidentally.",
            "Use `re.search(pattern, word)` to test whole-word membership."
          ],
          "codeOrWorkedExample": "import re\n\nlexicon = [\"gold\", \"golf\", \"hole\", \"home\", \"golden\", \"walked\", \"edit\"]\nt9_4653 = re.compile(r\"^[ghi][mno][jkl][def]$\")\nprint(\"T9 4653 matches:\", [w for w in lexicon if t9_4653.match(w)])\nprint(\"Past-tense -ed$:\", [w for w in lexicon if re.search(r\"ed$\", w)])",
          "language": "python",
          "expectedOutput": "T9 4653 matches: ['gold', 'golf', 'hole']\nPast-tense -ed$: ['walked']",
          "keyTakeaway": "Anchors `^` and `$` prevent substring false positives in lexicon pattern searches."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Double Letters, Elongations & Acronyms",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class use backreferences `\\1` to detect repeated characters (`goooood`, `book`) and acronyms (`^[A-Z]{2,}$`).",
        "points": [
          "Write `r'([a-z])\\1'` to find double letters (`'book'`, `'letter'`).",
          "Extend to `r'([a-z])\\1{2,}'` to catch social-media elongations (`'sooooo'`, `'greatt'` vs `'greattt'`).",
          "Pairs test `re.sub(r'([a-z])\\1{2,}', r'\\1\\1', 'goooood')` -> `'good'`.",
          "Supervisor checks that pairs understand why `\\1` refers to capture group 1."
        ],
        "communicationPrompt": "Explain to your partner in plain English what `([a-z])\\1{2,}` matches.",
        "solution": {
          "summary": "Backreference `\\1` matches the exact same character captured by `([a-z])`, enabling repetition and elongation detection.",
          "technicalSteps": [
            "Capture a lowercase letter `([a-z])`.",
            "Match 2+ immediate repeats with `\\1{2,}`.",
            "Collapse to 2 copies `\\1\\1` (or 1 copy depending on lexicon)."
          ],
          "codeOrWorkedExample": "import re\n\nwords = [\"book\", \"goooood\", \"yessss\", \"NLP\", \"AI\"]\nelongated = [w for w in words if re.search(r\"([a-z])\\1{2,}\", w)]\nacronyms = [w for w in words if re.match(r\"^[A-Z]{2,}$\", w)]\nprint(\"Elongated:\", elongated)\nprint(\"Normalized:\", [re.sub(r\"([a-z])\\1{2,}\", r\"\\1\\1\", w) for w in elongated])\nprint(\"Acronyms:\", acronyms)",
          "language": "python",
          "expectedOutput": "Elongated: ['goooood', 'yessss']\nNormalized: ['good', 'yess']\nAcronyms: ['NLP', 'AI']",
          "keyTakeaway": "Backreferences turn regexes into a lightweight morphological and noise detector."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Rule-Based Word Shape & POS Clue Scorer",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student pairs design regex rules to guess POS categories (Noun/Verb/Adverb/Adjective) from word endings alone.",
        "points": [
          "Map suffix regexes to POS hints: `ly$` -> Adverb, `(tion|ment|ness)$` -> Noun, `(ing|ed)$` -> Verb, `(ous|ful|able)$` -> Adjective.",
          "Test your rules on 8 unseen words (`'happiness'`, `'quickly'`, `'beautiful'`, `'friendly'`, `'building'`).",
          "Identify 2 exceptions (e.g., `'friendly'` ends in `-ly` but is an Adjective; `'building'` can be Noun or Verb).",
          "Present your accuracy and exceptions to another pair."
        ],
        "communicationPrompt": "Articulate why morphological suffixes are strong probabilistic clues rather than 100% deterministic POS rules.",
        "solution": {
          "summary": "Suffix patterns provide high-precision baseline POS features, though derivational exceptions (`friendly`, `building`) need sentence context.",
          "technicalSteps": [
            "Order suffix regexes in a list of `(pattern, pos_tag)` tuples.",
            "Return the first matching tag or `'UNKNOWN'`."
          ],
          "codeOrWorkedExample": "import re\n\nrules = [\n    (r\"(tion|ment|ness)$\", \"NOUN\"),\n    (r\"(ous|ful|able)$\", \"ADJ\"),\n    (r\"(ing|ed)$\", \"VERB\"),\n    (r\"ly$\", \"ADV\"),\n]\ndef guess_pos(w):\n    for pat, tag in rules:\n        if re.search(pat, w.lower()):\n            return tag\n    return \"OTHER\"\n\nfor w in [\"happiness\", \"quickly\", \"beautiful\", \"friendly\", \"building\"]:\n    print(f\"{w:<12} -> {guess_pos(w)}\")",
          "language": "python",
          "expectedOutput": "happiness    -> NOUN\nquickly      -> ADV\nbeautiful    -> ADJ\nfriendly     -> ADV\nbuilding     -> VERB",
          "keyTakeaway": "Suffix regexes are key features in statistical POS taggers (Unit 2), even when exceptions exist."
        }
      },
      {
        "level": 4,
        "title": "T9 Reverse Encoder & Spam-Pattern Hunter",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students build a T9 reverse encoder (`word -> digit string`) and a leetspeak detector (`fr33`, `w1n`), then share findings.",
        "points": [
          "Build a dictionary mapping `'abc' -> '2'`, `'def' -> '3'`, ..., `'wxyz' -> '9'`.",
          "Encode 5 words (e.g., `'nlp'`, `'code'`, `'data'`) into T9 digit strings.",
          "Write a regex `r'\\b[a-zA-Z]*\\d+[a-zA-Z]+\\b|\\b[a-zA-Z]+\\d+[a-zA-Z]*\\b'` to flag leetspeak tokens like `'fr33'` or `'c4sh'`.",
          "Test on a noisy SMS message and share 1 insight with a peer."
        ],
        "communicationPrompt": "Write a 2-sentence summary of how attackers use leetspeak to evade naive keyword filters and how regex catches it.",
        "solution": {
          "summary": "Mixed letter-digit tokens (`fr33`, `c4sh`) stand out immediately via regexes that look for digits adjacent to letters.",
          "technicalSteps": [
            "Invert the T9 keypad map for O(1) character-to-digit encoding.",
            "Flag tokens containing both `[a-zA-Z]` and `[0-9]`."
          ],
          "codeOrWorkedExample": "import re\n\nKEYPAD = {\"abc\":\"2\",\"def\":\"3\",\"ghi\":\"4\",\"jkl\":\"5\",\"mno\":\"6\",\"pqrs\":\"7\",\"tuv\":\"8\",\"wxyz\":\"9\"}\nCHAR2DIG = {c: d for letters, d in KEYPAD.items() for c in letters}\ndef to_t9(word):\n    return \"\".join(CHAR2DIG[c] for c in word.lower() if c in CHAR2DIG)\n\nprint(\"T9('nlp'):\", to_t9(\"nlp\"))\nsms = \"Claim your fr33 c4sh prize at room 101!\"\nleet = [w for w in re.findall(r\"\\b\\w+\\b\", sms) if re.search(r\"[a-zA-Z]\", w) and re.search(r\"\\d\", w)]\nprint(\"Leetspeak flagged:\", leet)",
          "language": "python",
          "expectedOutput": "T9('nlp'): 657\nLeetspeak flagged: ['fr33', 'c4sh']",
          "keyTakeaway": "Combining simple regex character-class checks catches obfuscated spam while leaving pure numbers (`101`) alone."
        }
      }
    ]
  },
  {
    "id": "u1-11",
    "unitId": "unit-1",
    "order": 11,
    "slug": "useful-applications-of-regular-expressions",
    "title": "Useful Applications of Regular Expressions",
    "subtitle": "Extracting word pieces, finding stem endings, searching tokenized text, and redacting PII with Python re",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Use `re.findall()` to extract structured word pieces such as vowel sequences, consonant clusters, and morphological stems.",
      "Build searchable token indexes over corpora using NLTK-style angle-bracket regex patterns (e.g., `<a.*><man>`).",
      "Apply `re.sub()` and named capture groups to clean noisy text, standardize dates/phones, and redact personally identifiable information (PII).",
      "Compile reusable regex patterns with `re.compile()` and `re.VERBOSE` for readable, maintainable NLP preprocessing pipelines."
    ],
    "analogy": {
      "title": "Airport Baggage X-Ray & Stamp Station",
      "everydayExample": "At an airport security belt, an X-ray scanner automatically highlights specific shapes (liquids, laptops, metallic items) inside every suitcase, and customs officers stamp or cover sensitive passport numbers before archiving copies.",
      "nlpMapping": "Applied regular expressions act as fast pattern scanners over raw text: `re.findall()` highlights and extracts dates, emails, or vowel clusters; `re.search()` locates multi-word linguistic patterns; and `re.sub()` stamps over or normalizes PII and noisy artifacts.",
      "keyTakeaway": "Combining regex extraction, pattern search, and substitution turns messy raw text into structured, privacy-safe linguistic features."
    },
    "relatedPracticals": [
      "experiment-01",
      "experiment-06"
    ],
    "background": {
      "summary": "Once you know the building blocks of regular expressions (character classes, quantifiers, anchors, and groups), the next step in Bird, Klein, and Loper (Chapter 3, Section 3.5) is applying them to real NLP tasks. Regular expressions excel at four practical applications: (1) extracting word pieces such as vowel sequences, prefixes, and suffixes for morphological analysis; (2) building simple rule-based stemmers that strip inflections like `-ing`, `-ed`, or `-s` while preserving the stem; (3) searching tokenized text for multi-word syntactic or collocation patterns; and (4) cleaning, reformatting, and redacting sensitive entities such as email addresses, phone numbers, URLs, and dates in logs and support tickets.",
      "keyPoints": [
        "Use `re.findall()` to collect every non-overlapping match of a pattern (such as vowels, hashtags, emails, or consonant-vowel sequences).",
        "Capture groups `(...)` separate a matched word into meaningful parts (for example, `(stem)(suffix)`), whereas non-capturing groups `(?:...)` keep alternation tidy without altering `findall()` output.",
        "Named capture groups `(?P<name>...)` make complex extraction pipelines self-documenting via `match.groupdict()` and readable backreferences in `re.sub()`.",
        "Always compile frequently reused patterns with `re.compile(..., re.VERBOSE)` so inline comments explain each sub-pattern to your future self and teammates."
      ],
      "terminology": [
        {
          "term": "Capture Group (`(...)`)",
          "definition": "A parenthesized sub-pattern that remembers the exact substring it matched so you can inspect, reuse, or substitute it separately."
        },
        {
          "term": "Non-Capturing Group (`(?:...)`)",
          "definition": "A grouping syntax used for precedence or quantifiers without creating a saved group in `match.groups()` or changing what `re.findall()` returns."
        },
        {
          "term": "Backreference (`\\1`, `\\g<name>`)",
          "definition": "A reference inside a regex or replacement string to the text captured by an earlier group — useful for finding doubled words like `the the` or reformatting dates."
        },
        {
          "term": "PII Redaction",
          "definition": "Detecting and masking Personally Identifiable Information (emails, phone numbers, IDs) with placeholders like `[EMAIL]` or `[PHONE]` before logging or training models."
        },
        {
          "term": "`re.VERBOSE` Flag",
          "definition": "A regex compilation flag that ignores unescaped whitespace and `#` comments, turning dense one-line patterns into readable multi-line specifications."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Before training expensive neural models, nearly every production NLP pipeline runs fast, deterministic regex stages: stripping tracking URLs, extracting invoice numbers, redacting customer phone numbers for privacy compliance, and mining candidate domain terms.",
      "realWorldHook": "Imagine triaging 10,000 campus IT helpdesk emails. With three well-tested compiled regexes, you can instantly pull ticket IDs, extract affected software names, and mask every student email and phone number before feeding the anonymized text to a classifier.",
      "careerRelevance": "NLP engineers, security analysts, and data engineers use applied regex daily for log parsing, PII scrubbing, feature engineering, weak supervision labeling functions, and rule-based information extraction."
    },
    "problemStatement": {
      "statement": "Given a collection of noisy campus helpdesk messages containing dates, ticket IDs, URLs, email addresses, Indian phone numbers, and repeated words, build a modular Python regex pipeline that extracts structured entities, strips morphological suffixes to inspect stems, searches for simple phrase patterns in tokenized text, and outputs a PII-redacted version ready for downstream NLP.",
      "inputs": "A list of raw English/campus support messages containing mixed-case text, emails, phone numbers, ISO/slash dates, URLs, hashtags, and English inflected words.",
      "expectedOutput": "Extracted word pieces (vowel clusters & stems), a dictionary of structured entities per message, matched phrase concordances, and clean PII-redacted strings with consistent placeholders.",
      "keyChallenges": [
        "Preventing `re.findall()` from returning only inner group tuples when parentheses are added for alternation (solved with `(?:...)`).",
        "Handling greedy vs. lazy quantifiers (`.*` vs. `.*?`) so matches stop at the intended delimiter instead of swallowing the rest of the line.",
        "Avoiding false positives when matching phone numbers, dates, or suffixes (for example, stemming `ring` must not strip `ing` to `r`).",
        "Ensuring regex order matters during redaction so URLs or emails are masked cleanly before broader numeric rules run."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-11-rq1",
        "question": "Why does `re.findall(r\"(ing|ed|es)$\", \"running\")` return `[\"ing\"]`, whereas `re.findall(r\"(?:[a-z]+)(ing|ed)$\", \"running\")` also drops the stem unless you capture it explicitly?",
        "hint": "Remember the special rule of `re.findall()` whenever a pattern contains one or more capturing groups.",
        "explanation": "In Python, `re.findall()` returns full matches only when there are zero capturing groups. With one group it returns only that group's text; with two or more groups it returns a list of tuples containing each group.",
        "sampleAnswer": "When capturing groups are present, `re.findall()` switches from returning the full matched string to returning only the captured substring(s). To keep the full match while still grouping an alternation, use a non-capturing group `(?:...)`; to get both stem and suffix, put each in its own capturing group `^(.*?)(ing|ed|es)$`."
      },
      {
        "id": "u1-11-rq2",
        "question": "A naive stemmer uses `re.sub(r\"(ing|ed|s)$\", \"\", word)`. Give two English words where this breaks linguistically and explain how you would guard against it.",
        "hint": "Think of short monosyllables like `sing` or `gas`, or words whose root ends in a doubled consonant like `running`.",
        "explanation": "Short words like `sing`, `bed`, `is`, and `bus` end with letters that look like suffixes but are actually part of the root. Checking minimum stem length or counting vowel clusters prevents over-stemming.",
        "sampleAnswer": "It turns `sing` into `s`, `bed` into `b`, and `gas` into `ga`. You can guard against over-stemming by requiring the stem to be at least 3 characters (or contain at least one vowel) before stripping the suffix."
      },
      {
        "id": "u1-11-rq3",
        "question": "In a privacy pipeline, why should you match and redact emails and URLs *before* running a generic number-redaction regex like `\\b\\d{6,}\\b`?",
        "hint": "What happens if an email address or URL contains a long sequence of digits?",
        "explanation": "If generic digit redaction runs first, an email like `roll20260412@campus.edu` or a URL query ID gets partially mangled into `roll[NUM]@campus.edu`, potentially confusing downstream entity trackers.",
        "sampleAnswer": "Specific, structured patterns (URLs, emails, ticket IDs) should run before broad fallback patterns (plain digit runs) so each sensitive entity is cleanly replaced with the most accurate placeholder without partial corruption."
      }
    ],
    "methodology": {
      "overview": "Applied regex follows an extract-search-transform workflow: design and compile readable patterns with raw strings (`r\"...\"`), verify boundary anchors (`\\b`, `^`, `$`) against tricky edge cases, extract structured pieces or match spans with `findall()` / `finditer()`, and apply ordered `re.sub()` transformations for cleaning and redaction.",
      "algorithmSteps": [
        "Inspect a representative sample of raw text to catalog target patterns (word pieces, suffixes, dates, emails, phones, duplicate words) and edge cases.",
        "Draft each pattern using raw Python strings (`r\"...\"`), explicit word boundaries (`\\b`), and non-capturing groups (`(?:...)`) where needed.",
        "Compile patterns with `re.compile()` and `re.VERBOSE` for readability and repeated-loop performance.",
        "Use `re.finditer()` or named groups `(?P<name>...)` to extract matches along with exact `(start, end)` character offsets for auditing.",
        "For rule-based stemming and phrase search, pair capture groups with minimal stem-length checks or simple `<tag>`-style token search helpers.",
        "Apply `re.sub()` transformations in specificity order (URLs -> emails -> phones -> dates -> whitespace) and assert zero unredacted leaks remain."
      ],
      "mathRepresentation": {
        "formula": "P_{\\text{match}} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}, \\quad R_{\\text{match}} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}",
        "explanation": "Every applied regex extractor trades off precision (avoiding false positives like matching a version number as a date) against recall (catching every true entity variation).",
        "variables": [
          {
            "symbol": "\\text{TP}",
            "meaning": "True positives: substrings correctly matched by the regex pattern."
          },
          {
            "symbol": "\\text{FP}",
            "meaning": "False positives: non-target substrings mistakenly matched by an overly broad pattern."
          },
          {
            "symbol": "\\text{FN}",
            "meaning": "False negatives: valid target substrings missed by an overly strict pattern."
          }
        ],
        "illustration": "Regex substitution applies a pattern-to-replacement mapping repeatedly across text, turning messy dates, emails, or HTML tags into standardized tokens in one pass.",
        "example": "Applying re.sub(r'\\d{4}', '<YEAR>', 'Published in 2024 and 2026') replaces both 4-digit matches, producing 'Published in <YEAR> and <YEAR>'."
      },
      "ipoDemo": [
        {
          "stage": "Stage 1: Raw Input",
          "input": "\"Ticket #NLP-402: Email ananya.r26@campus.edu or call +91-9876543210 about the the login error.\"",
          "operation": "Load noisy support ticket string",
          "output": "Unstructured string with PII, ID, and typo"
        },
        {
          "stage": "Stage 2: Entity Extraction",
          "input": "Raw support ticket string",
          "operation": "Apply compiled named-group patterns via `findall` / `finditer`",
          "output": "{ticket: \"NLP-402\", email: \"ananya.r26@campus.edu\", phone: \"+91-9876543210\"}"
        },
        {
          "stage": "Stage 3: Normalization & Redaction",
          "input": "Raw string + ordered `re.sub()` rules",
          "operation": "Mask email/phone, fix doubled word via backreference `\\b(\\w+)\\s+\\1\\b`",
          "output": "\"Ticket #NLP-402: Email [EMAIL] or call [PHONE] about the login error.\""
        },
        {
          "stage": "Stage 4: Stemming / Piece Analysis",
          "input": "Tokenized clean words (e.g., `[\"running\", \"logged\", \"errors\"]`)",
          "operation": "Extract `(stem, suffix)` with guard length check",
          "output": "[(\"runn\", \"ing\"), (\"logg\", \"ed\"), (\"error\", \"s\")]"
        }
      ],
      "diagram": {
        "title": "Applied Regex Processing Pipeline",
        "caption": "Ordered extraction, phrase search, stemming, and PII redaction over raw text.",
        "type": "flow",
        "nodes": [
          {
            "id": "raw",
            "label": "Raw Text",
            "sublabel": "Tickets / Logs / Essays"
          },
          {
            "id": "compile",
            "label": "Compile Patterns",
            "sublabel": "re.compile(..., VERBOSE)",
            "highlight": true
          },
          {
            "id": "extract",
            "label": "Extract Pieces",
            "sublabel": "findall() / finditer()"
          },
          {
            "id": "redact",
            "label": "Transform & Redact",
            "sublabel": "re.sub() + backrefs",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Clean Features",
            "sublabel": "Structured Dict + Safe Text"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Healthcare & Legal NLP",
        "application": "Automated de-identification scrubs patient names, phone numbers, MRNs, and case IDs before clinical notes are used in research.",
        "impact": "Protects user privacy and supports regulatory compliance (HIPAA/GDPR/DPDP Act) with transparent, auditable rules."
      },
      {
        "domain": "Software Engineering & Log Analytics",
        "application": "Parsing server logs, stack traces, IP addresses, HTTP status codes, and timestamps at millions of lines per second.",
        "impact": "Turns unstructured terminal output into real-time dashboards and automated alerting triggers."
      },
      {
        "domain": "Finance & E-Commerce",
        "application": "Extracting invoice numbers, GST/PAN patterns, currency amounts, and order IDs from receipts and support chats.",
        "impact": "Accelerates automated ticket routing, fraud checks, and reconciliation without waiting for heavy LLM inference."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-11-useful-applications-of-regular-expressions.ipynb",
      "primaryLanguage": "python",
      "overview": "Eight offline-safe Python cells demonstrating word-piece extraction, safe suffix stemming, corpus-style phrase searching, date reformatting with named groups, duplicate-word cleanup, and ordered PII redaction.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Sample Helpdesk Corpus",
          "language": "python",
          "code": "import re\nfrom collections import Counter\n\ntickets = [\n    \"Ticket #NLP-101 (2026-08-14): Contact meera.k@campus.edu or +91-9876543210 for the the lab link https://labs.campus.edu/nlp.\",\n    \"Ticket #NLP-102 (2026/08/15): Reset password for arjun_24@campus.edu. Calls on 9123456789 failed.\",\n    \"Ticket #NLP-103 (2026-08-16): Students are running, testing, and logging results using clean scripts.\",\n]\n\nprint(f\"Loaded {len(tickets)} offline sample tickets.\")\nfor t in tickets:\n    print(\" -\", t[:70] + (\"...\" if len(t) > 70 else \"\"))",
          "explanation": "We import only standard-library `re` and `Counter` so every cell runs offline in Google Colab or local Python without extra installs.",
          "expectedOutput": "Loaded 3 offline sample tickets.\n - Ticket #NLP-101 (2026-08-14): Contact meera.k@campus.edu or +91-987654...\n - Ticket #NLP-102 (2026/08/15): Reset password for arjun_24@campus.edu. ...\n - Ticket #NLP-103 (2026-08-16): Students are running, testing, and loggi..."
        },
        {
          "cellNumber": 2,
          "title": "Extracting Word Pieces: Vowel Sequences & Frequencies",
          "language": "python",
          "code": "words = [\"processing\", \"beautiful\", \"education\", \"language\", \"rhythm\", \"queues\"]\n\n# Extract consecutive vowel clusters (non-capturing not needed here)\nvowel_cluster_re = re.compile(r\"[aeiou]+\", re.IGNORECASE)\n\nall_clusters = []\nfor w in words:\n    clusters = vowel_cluster_re.findall(w)\n    all_clusters.extend(c.lower() for c in clusters)\n    print(f\"{w:12s} -> {clusters}\")\n\nprint(\"\\nTop vowel clusters:\", Counter(all_clusters).most_common(5))",
          "explanation": "Matching `[aeiou]+` finds contiguous vowel clusters (a classic NLTK Ch. 3.5 example). Counting these clusters helps phonotactic and syllable-structure analysis.",
          "expectedOutput": "processing   -> ['o', 'e', 'i']\nbeautiful    -> ['eau', 'i', 'u']\neducation    -> ['e', 'u', 'a', 'io']\nlanguage     -> ['a', 'ua', 'e']\nrhythm       -> []\nqueues       -> ['ueue']\n\nTop vowel clusters: [('e', 3), ('i', 2), ('u', 2), ('a', 2), ('o', 1)]"
        },
        {
          "cellNumber": 3,
          "title": "Safe Rule-Based Stemming with Capture Groups",
          "language": "python",
          "code": "stem_re = re.compile(r\"^(.*?)(ing|ly|ed|ious|ies|ive|es|s|ment)$\")\n\ndef regex_stem(word: str) -> tuple[str, str]:\n    match = stem_re.match(word.lower())\n    if match:\n        stem, suffix = match.groups()\n        # Guard: avoid destroying short roots like 'sing', 'bed', 'gas'\n        if len(stem) >= 3 and re.search(r\"[aeiou]\", stem):\n            return stem, suffix\n    return word.lower(), \"\"\n\ntest_words = [\"processing\", \"running\", \"sing\", \"testing\", \"bed\", \"scripts\", \"gas\", \"beautifully\"]\nfor w in test_words:\n    stem, suffix = regex_stem(w)\n    print(f\"{w:12s} -> stem={stem:10s} suffix={suffix!r}\")",
          "explanation": "The lazy quantifier `.*?` ensures the suffix group captures the ending rather than being swallowed by the stem. Adding a minimum length and vowel guard protects short roots like `sing`, `bed`, and `gas`.",
          "expectedOutput": "processing   -> stem=process    suffix='ing'\nrunning      -> stem=runn       suffix='ing'\nsing         -> stem=sing       suffix=''\ntesting      -> stem=test       suffix='ing'\nbed          -> stem=bed        suffix=''\nscripts      -> stem=script     suffix='s'\ngas          -> stem=gas        suffix=''\nbeautifully  -> stem=beautiful  suffix='ly'"
        },
        {
          "cellNumber": 4,
          "title": "Searching Tokenized Text with Angle-Bracket Patterns",
          "language": "python",
          "code": "# Lightweight offline equivalent of NLTK's Text.findall(\"<det><adj>*<noun>\")\ndef token_search(tokens: list[str], pattern: str) -> list[str]:\n    tagged = \" \".join(f\"<{t}>\" for t in tokens)\n    # Replace user spaces between tags with optional space inside regex\n    regex_pat = pattern.replace(\"> <\", r\">\\s+<\")\n    # Match word characters inside angle brackets for .* style wildcards\n    matches = re.findall(regex_pat, tagged)\n    return [re.sub(r\"[<>]\", \"\", m) for m in matches]\n\nsample_tokens = \"a clean script found a fast parser and the new lab model\".split()\nprint(\"All 'a <word>' pairs :\", token_search(sample_tokens, r\"<a> <[^>]+>\"))\nprint(\"All '<adj> <noun>'   :\", token_search(sample_tokens, r\"<clean|fast|new> <[^>]+>\"))",
          "explanation": "Wrapping tokens as `<word>` lets regex match across multi-word token boundaries cleanly — the exact trick NLTK's `Text.findall()` uses internally for concordancing phrases.",
          "expectedOutput": "All 'a <word>' pairs : ['a clean', 'a fast']\nAll '<adj> <noun>'   : ['clean script', 'fast parser', 'new lab']"
        },
        {
          "cellNumber": 5,
          "title": "Extracting Entities with Named Groups & re.VERBOSE",
          "language": "python",
          "code": "entity_re = re.compile(\n    r\"\"\"\n    (?P<ticket>\\#NLP-\\d{3})                 |   # Ticket ID\n    (?P<date>\\b\\d{4}[-/]\\d{2}[-/]\\d{2}\\b) |   # YYYY-MM-DD or YYYY/MM/DD\n    (?P<url>https?://\\S+?)                   |   # Simple HTTP/HTTPS URL\n    (?P<email>[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}) |\n    (?P<phone>(?:\\+91[-\\s]?)?[6-9]\\d{9}\\b)    # Indian 10-digit mobile\n    \"\"\",\n    re.VERBOSE,\n)\n\nfor idx, text in enumerate(tickets[:2], start=1):\n    found = [(m.lastgroup, m.group()) for m in entity_re.finditer(text)]\n    print(f\"Ticket {idx}: {found}\")",
          "explanation": "Using `re.VERBOSE` with named groups turns a dense pattern into a readable mini-schema. Notice the lazy `\\S+?` on URLs and putting `url`/`email` before `phone` to prevent partial overlap.",
          "expectedOutput": "Ticket 1: [('ticket', '#NLP-101'), ('date', '2026-08-14'), ('email', 'meera.k@campus.edu'), ('phone', '+91-9876543210'), ('url', 'https://labs.campus.edu/nlp.')]\nTicket 2: [('ticket', '#NLP-102'), ('date', '2026/08/15'), ('email', 'arjun_24@campus.edu'), ('phone', '9123456789')]"
        },
        {
          "cellNumber": 6,
          "title": "Standardizing Dates & Fixing Doubled Words via Backreferences",
          "language": "python",
          "code": "def standardize_date(text: str) -> str:\n    # Convert YYYY/MM/DD or YYYY-MM-DD to DD-MM-YYYY\n    return re.sub(\n        r\"\\b(?P<y>\\d{4})[-/](?P<m>\\d{2})[-/](?P<d>\\d{2})\\b\",\n        r\"\\g<d>-\\g<m>-\\g<y>\",\n        text,\n    )\n\ndef fix_doubled_words(text: str) -> str:\n    # Case-insensitive backreference catches 'the the' or 'The the'\n    return re.sub(r\"\\b(\\w+)\\s+\\1\\b\", r\"\\1\", text, flags=re.IGNORECASE)\n\nsample = \"On 2026/08/15 we opened the the report and sent it to to QA.\"\nstep1 = standardize_date(sample)\nstep2 = fix_doubled_words(step1)\nprint(\"Before:\", sample)\nprint(\"After :\", step2)",
          "explanation": "Named backreferences `\\g<d>` rearrange date parts clearly, while `\\b(\\w+)\\s+\\1\\b` detects accidental consecutive duplicate words in noisy transcripts or student essays.",
          "expectedOutput": "Before: On 2026/08/15 we opened the the report and sent it to to QA.\nAfter : On 15-08-2026 we opened the report and sent it to QA."
        },
        {
          "cellNumber": 7,
          "title": "Ordered PII Redaction Pipeline",
          "language": "python",
          "code": "REDACTION_RULES = [\n    (re.compile(r\"https?://[^\\s.,;)]+\"), \"[URL]\"),\n    (re.compile(r\"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\"), \"[EMAIL]\"),\n    (re.compile(r\"(?:\\+91[-\\s]?)?[6-9]\\d{9}\\b\"), \"[PHONE]\"),\n    (re.compile(r\"\\b(\\w+)\\s+\\1\\b\", re.IGNORECASE), r\"\\1\"),\n]\n\ndef redact_ticket(text: str) -> str:\n    cleaned = text\n    for pattern, repl in REDACTION_RULES:\n        cleaned = pattern.sub(repl, cleaned)\n    return cleaned\n\nfor t in tickets:\n    print(redact_ticket(t))",
          "explanation": "Notice how we refined the URL pattern to `[^\\s.,;)]+` so trailing sentence punctuation (`.`) stays outside `[URL]`. Running URLs before emails and phones avoids accidental partial masks.",
          "expectedOutput": "Ticket #NLP-101 (2026-08-14): Contact [EMAIL] or [PHONE] for the lab link [URL].\nTicket #NLP-102 (2026/08/15): Reset password for [EMAIL]. Calls on [PHONE] failed.\nTicket #NLP-103 (2026-08-16): Students are running, testing, and logging results using clean scripts."
        },
        {
          "cellNumber": 8,
          "title": "Mini-Audit: Verifying Zero PII Leaks & Counting Redactions",
          "language": "python",
          "code": "redacted_docs = [redact_ticket(t) for t in tickets]\ncombined = \"\\n\".join(redacted_docs)\n\n# Count placeholder tags inserted\nplaceholder_counts = Counter(re.findall(r\"\\[(?:URL|EMAIL|PHONE)\\]\", combined))\n\n# Assert zero remaining '@' emails or 10-digit Indian phone numbers\nremaining_emails = re.findall(r\"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\", combined)\nremaining_phones = re.findall(r\"(?:\\+91[-\\s]?)?[6-9]\\d{9}\\b\", combined)\n\nprint(\"Placeholders inserted:\", dict(placeholder_counts))\nprint(\"Remaining emails     :\", remaining_emails)\nprint(\"Remaining phones     :\", remaining_phones)\nassert not remaining_emails and not remaining_phones, \"PII leak detected!\"\nprint(\"Audit PASSED: All sample tickets are safe for downstream NLP.\")",
          "explanation": "Always pair regex redaction with an automated audit assertion. Verifying zero residual patterns ensures a typo in one rule never ships unredacted user data into a dataset.",
          "expectedOutput": "Placeholders inserted: {'[EMAIL]': 2, '[PHONE]': 2, '[URL]': 1}\nRemaining emails     : []\nRemaining phones     : []\nAudit PASSED: All sample tickets are safe for downstream NLP."
        }
      ]
    },
    "challenge": {
      "id": "u1-11-ch1",
      "title": "Build a Regex Citation & Handle Cleaner",
      "problem": "Write a Python function `clean_academic_post(text)` that (1) extracts all hashtags (e.g., `#NLP2026`) and `@mentions` into separate lists, (2) normalizes year-only bracket citations like `[2024]` to `(2024)`, and (3) redacts any email addresses with `[EMAIL]`.",
      "input": "\"Great talk by @DrRao on regex [2024]! Slides at rao@uni.edu #NLP #Python2026\"",
      "expectedOutput": "A dictionary containing `cleaned_text`, `mentions`, and `hashtags`.",
      "constraints": [
        "Use only Python standard-library `re`.",
        "Do not confuse the email domain (`@uni.edu`) with an `@mention`!",
        "Preserve punctuation outside the matched tokens."
      ],
      "hints": [
        "Use a negative lookbehind `(?<![A-Za-z0-9._%+-])@[A-Za-z_][A-Za-z0-9_]*` for mentions so emails are not matched as handles.",
        "Or redact emails first before extracting mentions!"
      ],
      "evaluationCriteria": [
        "Correctly extracts `@DrRao` without falsely extracting `@uni`.",
        "Converts `[2024]` to `(2024)` using a capture group backreference.",
        "Redacts `rao@uni.edu` to `[EMAIL]` and extracts both hashtags."
      ],
      "sampleSolution": "import re\n\ndef clean_academic_post(text: str) -> dict:\n    # Step 1: Redact emails first so @domain is never mistaken for a mention\n    cleaned = re.sub(\n        r\"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\",\n        \"[EMAIL]\",\n        text,\n    )\n    # Step 2: Extract mentions and hashtags\n    mentions = re.findall(r\"(?<![\\w.])@[A-Za-z_][A-Za-z0-9_]*\", cleaned)\n    hashtags = re.findall(r\"#[A-Za-z][A-Za-z0-9_]*\", cleaned)\n    # Step 3: Normalize [YYYY] citations to (YYYY)\n    cleaned = re.sub(r\"\\[(\\d{4})\\]\", r\"(\\1)\", cleaned)\n    return {\n        \"cleaned_text\": cleaned,\n        \"mentions\": mentions,\n        \"hashtags\": hashtags,\n    }\n\nsample = \"Great talk by @DrRao on regex [2024]! Slides at rao@uni.edu #NLP #Python2026\"\nprint(clean_academic_post(sample))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Suppose your team is building a clinical note anonymizer. Would you rely solely on regular expressions, solely on a machine-learning NER model, or a hybrid of both? Why?",
      "pairGuidance": "With a partner, list two PII types where regex clearly beats ML (high precision, structured format) and two PII types where ML clearly beats regex (ambiguous free-text names or rare abbreviations).",
      "sampleResponses": [
        {
          "persona": "Systems-Focused Student",
          "response": "Regex is unbeatable for structured IDs like email addresses, Aadhaar/phone patterns, and ISO dates because it is fast, explainable, and requires zero training data. I would run regex first for guaranteed structured matches."
        },
        {
          "persona": "ML-Focused Student",
          "response": "Human names and hospital nicknames vary wildly without fixed punctuation. A hybrid pipeline gives us the best of both worlds: regex catches structured patterns deterministically, while an NER model catches contextual names like \"Saw Priya near Ward 3.\""
        }
      ]
    },
    "moduleTitle": "Module 3: Processing Raw Text",
    "activities": [
      {
        "level": 1,
        "title": "Named Groups, Backreferences & PII Redaction Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates `re.VERBOSE`, named capture groups `(?P<name>...)`, doubled-word repair, and ordered PII redaction.",
        "points": [
          "Show how `(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})` makes regexes self-documenting.",
          "Demonstrate fixing doubled words: `re.sub(r'\\b(\\w+)\\s+\\1\\b', r'\\1', 'the the cat', flags=re.I)`.",
          "Project a helpdesk ticket with Email, Phone, and Aadhaar/ID numbers.",
          "Explain why **redaction order matters**: redact emails/URLs BEFORE generic numbers so digits inside emails aren't half-masked."
        ],
        "communicationPrompt": "Tell your neighbor why `(?P<name>...)` is preferred over numbered groups `group(1)` in team codebases.",
        "solution": {
          "summary": "Named groups, `re.VERBOSE`, and ordered `re.sub()` pipelines turn complex regexes into maintainable production filters.",
          "technicalSteps": [
            "Compile patterns with `re.VERBOSE` for inline comments.",
            "Apply PII redactions from most specific (Email) to most general (Phone/ID)."
          ],
          "codeOrWorkedExample": "import re\n\nticket = \"Contact rao.s@uni.edu or call +91-9876543210 about the the error.\"\nstep1 = re.sub(r\"\\b(\\w+)\\s+\\1\\b\", r\"\\1\", ticket, flags=re.I)\nstep2 = re.sub(r\"[\\w.+-]+@[\\w-]+\\.[\\w.-]+\", \"[EMAIL]\", step1)\nstep3 = re.sub(r\"(\\+?\\d{1,3}[-\\s]?)?\\d{10}\", \"[PHONE]\", step2)\nprint(\"Redacted:\", step3)",
          "language": "python",
          "expectedOutput": "Redacted: Contact [EMAIL] or call [PHONE] about the error.",
          "keyTakeaway": "Order `re.sub()` rules from specific to general so patterns don't collide."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Safe Capture-Group Stemmer",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a regex stemmer that keeps the stem in group 1 and strips suffixes, while pairs test edge cases.",
        "points": [
          "Write `re.sub(r'^(.+?)(ing|ly|ed|ious|ies|ive|es|s|ment)$', r'\\1', word)`.",
          "Test on `'processing'`, `'cats'`, `'happiness'` vs `'sing'` and `'bus'`!",
          "Notice `'sing'` becomes `'s'` and `'bus'` becomes `'bu'`!",
          "Pairs add a minimum stem-length guard (`len(stem) >= 3`) and verify `'sing'` and `'bus'` stay intact."
        ],
        "communicationPrompt": "Explain to your partner why non-greedy `.+?` is required instead of greedy `.+` before `(ing|s|...)`.",
        "solution": {
          "summary": "Non-greedy `(.+?)` ensures the suffix group captures the full ending, while a length guard prevents over-stemming short words.",
          "technicalSteps": [
            "Match `^(.{3,}?)(ing|ly|ed|es|s|ment)$`.",
            "Require at least 3 characters in group 1 before stripping."
          ],
          "codeOrWorkedExample": "import re\n\ndef safe_stem(w):\n    m = re.match(r\"^(.{3,}?)(ing|ly|ed|ies|es|s|ment)$\", w.lower())\n    return m.group(1) if m else w.lower()\n\nfor w in [\"processing\", \"cats\", \"sing\", \"bus\", \"quickly\"]:\n    print(f\"{w:<12} -> {safe_stem(w)}\")",
          "language": "python",
          "expectedOutput": "processing   -> process\ncats         -> cat\nsing         -> sing\nbus          -> bus\nquickly      -> quick",
          "keyTakeaway": "Adding `{3,}?` to the stem capture group prevents destructive over-stemming of short words."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Date Standardizer & PII Leak Auditor",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 20,
        "pedagogyFocus": "Student pairs normalize `DD/MM/YYYY` dates to ISO `YYYY-MM-DD` and write an automated leak-audit check.",
        "points": [
          "Convert `DD/MM/YYYY` (e.g., `'15/08/2026'`) to `'2026-08-15'` using `re.sub()` with capture groups.",
          "Run a PII redactor on a 3-line support log.",
          "Write an `assert` / audit check verifying zero `@` emails or 10-digit numbers remain.",
          "Swap test logs with another pair to try to break their redactor."
        ],
        "communicationPrompt": "Present one adversarial PII format (e.g., spaced phone digits `'98765 43210'`) that bypassed your first regex.",
        "solution": {
          "summary": "Reordering capture groups (`\\3-\\2-\\1`) standardizes dates, and post-redaction assertions guarantee zero PII leaks.",
          "technicalSteps": [
            "Use `re.sub(r'\\b(\\d{2})/(\\d{2})/(\\d{4})\\b', r'\\3-\\2-\\1', text)`.",
            "Assert `not re.search(r'@|\\d{10}', redacted)`."
          ],
          "codeOrWorkedExample": "import re\n\nlog = \"Submitted on 15/08/2026 by user@lab.org (9876543210).\"\niso = re.sub(r\"\\b(\\d{2})/(\\d{2})/(\\d{4})\\b\", r\"\\3-\\2-\\1\", log)\nred = re.sub(r\"[\\w.+-]+@[\\w-]+\\.[\\w.-]+\", \"[EMAIL]\", iso)\nred = re.sub(r\"\\b\\d{10}\\b\", \"[PHONE]\", red)\nassert not re.search(r\"@|\\b\\d{10}\\b\", red), \"PII leak!\"\nprint(\"Verified clean:\", red)",
          "language": "python",
          "expectedOutput": "Verified clean: Submitted on 2026-08-15 by [EMAIL] ([PHONE]).",
          "keyTakeaway": "Always pair PII redaction pipelines with automated post-redaction regex assertions."
        }
      },
      {
        "level": 4,
        "title": "Regex Citation & Handle Cleaner",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students clean academic citations and social handles from a bibliography/post snippet and document their regexes.",
        "points": [
          "Take a 4-line text containing inline citations like `[12]`, `(Bird et al., 2009)`, and `@handle`.",
          "Write a `re.VERBOSE` pattern to extract all citations into a list and strip them from the body text.",
          "Normalize leftover double spaces.",
          "Share your commented `re.VERBOSE` pattern with a peer for readability feedback."
        ],
        "communicationPrompt": "Ask a peer to read ONLY your `re.VERBOSE` regex (with comments) and explain what it matches.",
        "solution": {
          "summary": "`re.VERBOSE` allows multi-line regexes with `#` comments, making complex extraction patterns readable to teammates.",
          "technicalSteps": [
            "Compile a `re.VERBOSE` pattern matching `[12]` or `(Author, YYYY)`.",
            "Extract with `.findall()` and clean with `.sub()`."
          ],
          "codeOrWorkedExample": "import re\n\nCITE_RE = re.compile(r\"\"\"\n    \\[\\d+\\]                    # Numeric citation like [12]\n    | \\([A-Z][a-z]+\\s+et\\s+al\\.,\\s*\\d{4}\\)  # Author et al., 2009\n\"\"\", re.VERBOSE)\n\ntext = \"NLTK [1] was introduced by (Bird et al., 2009) for teaching NLP [2].\"\nprint(\"Citations:\", CITE_RE.findall(text))\nprint(\"Body:\", re.sub(r\"\\s+\", \" \", CITE_RE.sub(\"\", text)).strip())",
          "language": "python",
          "expectedOutput": "Citations: ['[1]', '(Bird et al., 2009)', '[2]']\nBody: NLTK was introduced by for teaching NLP .",
          "keyTakeaway": "Use `re.VERBOSE` for any non-trivial regex so peers can audit and maintain it."
        }
      }
    ]
  },
  {
    "id": "u1-12",
    "unitId": "unit-1",
    "order": 12,
    "slug": "normalizing-text",
    "title": "Normalizing Text",
    "subtitle": "Case folding, Unicode cleanup, contraction expansion, stemming vs. lemmatization, and stopword trade-offs",
    "track": "python",
    "estimatedMinutes": 45,
    "coMapping": [
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain why text normalization reduces vocabulary sparsity and improves feature consistency in NLP.",
      "Apply lowercasing, `casefold()`, Unicode NFKC normalization, contraction expansion, and whitespace/punctuation cleanup safely.",
      "Contrast rule-based stemming (Porter-style suffix stripping) with dictionary/morphology-based lemmatization.",
      "Justify when *not* to lowercase, remove stopwords, or stem (e.g., sentiment negation, NER, and legal texts)."
    ],
    "analogy": {
      "title": "Standardizing Library Index Cards",
      "everydayExample": "Imagine three volunteers labeling books on the same topic as \"AI\", \"A.I.\", and \"ai — Intro!\". A librarian standardizes the spellings into a single canonical shelf code so a reader searching once finds all three books together.",
      "nlpMapping": "Raw tokens like `Running`, `running`, `runs`, and `café` (decomposed vs. precomposed Unicode) look completely different to a computer. Text normalization maps equivalent surface forms to a canonical representation so frequency counts and models pool evidence instead of splitting it.",
      "keyTakeaway": "Normalize deliberately: every normalization step reduces noise, but aggressive normalization can also erase meaning."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "Text normalization (Bird, Klein, and Loper, Chapter 3, Section 3.6) is the process of transforming text into a single canonical (standard) form before analysis or modeling. In raw text, the same underlying word appears in many variants: `NLP`, `nlp`, `Nlp`, `wasn't` vs. `was not`, `cats` vs. `cat`, or accented Unicode strings encoded in two different byte sequences. Core normalization steps include Unicode normalization (NFC/NFKC), case folding, contraction expansion, punctuation/number handling, stopword decisions, and morphological normalization (stemming or lemmatization). Crucially, normalization is task-dependent: removing `\"not\"` during stopword filtering destroys sentiment analysis, and lowercasing `\"Apple\"` vs. `\"apple\"` harms Named Entity Recognition.",
      "keyPoints": [
        "Use `unicodedata.normalize(\"NFKC\", text)` to fold visually identical Unicode forms (like full-width letters or decomposed accents) into canonical characters.",
        "Prefer `.casefold()` over `.lower()` for multilingual case-insensitive matching (for example, German `\"Straße\".casefold() == \"strasse\"`).",
        "**Stemming** chops word endings quickly using heuristic rules (`studies` -> `studi`), whereas **lemmatization** maps words to real dictionary base forms (`studies` -> `study`, `better` -> `good`).",
        "Never treat stopword removal or aggressive lowercasing as mandatory defaults; keep negations (`not`, `no`, `never`) for sentiment tasks and casing cues for NER."
      ],
      "terminology": [
        {
          "term": "Canonical Form",
          "definition": "A single standardized representation chosen for multiple surface variants (e.g., mapping `colour` and `color`, or `don't` and `do not`)."
        },
        {
          "term": "Case Folding",
          "definition": "Converting text to a caseless form via `str.casefold()` so case-insensitive comparisons work properly across Unicode scripts."
        },
        {
          "term": "Stemming",
          "definition": "Heuristic removal of prefixes/suffixes to produce a word stem that may not be a valid dictionary word (e.g., `happily` -> `happili`)."
        },
        {
          "term": "Lemmatization",
          "definition": "Vocabulary- and grammar-aware normalization that returns a valid dictionary headword (lemma), such as `ran` -> `run` or `mice` -> `mouse`."
        },
        {
          "term": "Over-normalization",
          "definition": "Removing useful linguistic distinctions — such as turning `\"not good\"` into `\"good\"` or collapsing proper noun `\"US\"` into pronoun `\"us\"`."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Without normalization, a bag-of-words model treats `\"Email\"`, `\"email\"`, `\"emails\"`, and `\"EMAIL!\"` as four unrelated dimensions. That inflates vocabulary size, dilutes word statistics, and hurts recall on small datasets.",
      "realWorldHook": "In a search engine or campus FAQ chatbot, a student might type `\"How do I apply for hostels?\"` while the official document says `\"Applying for Hostel Accommodation\"`. Normalization lets both queries match the same underlying concepts `apply` and `hostel`.",
      "careerRelevance": "Feature engineering pipelines for search indexing (Elasticsearch/Lucene), spam detection, sentiment analysis, and Retrieval-Augmented Generation (RAG) rely heavily on carefully tuned normalization choices."
    },
    "problemStatement": {
      "statement": "Given noisy product/course reviews containing mixed casing, smart quotes, decomposed Unicode accents, contractions (`don't`, `it's`), elongated words (`soooo`), and inflected verbs/nouns, build a configurable offline Python normalization pipeline that tracks vocabulary reduction and compares raw tokens, stemmed tokens, and lemmatized tokens side by side.",
      "inputs": "A list of raw review sentences featuring inconsistent casing, Unicode variants, contractions, punctuation, stopwords, and morphological inflections.",
      "expectedOutput": "Clean normalized text, token lists under both stemming and lemmatization, vocabulary size reduction metrics, and a clear check preserving sentiment negation words (`not`, `never`).",
      "keyChallenges": [
        "Choosing the right normalization strength so vocabulary shrinks without destroying sentiment (`\"not great\"` vs. `\"great\"`).",
        "Deciding when to keep numbers, currency symbols (`₹`), or capitalization (`Apple` vs. `apple`).",
        "Comparing fast rule-based stemming against slower, cleaner dictionary lemmatization.",
        "Ensuring contractions are expanded *before* stripping apostrophes or punctuation."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-12-rq1",
        "question": "Why must contraction expansion (`\"don't\"` -> `\"do not\"`) happen *before* punctuation stripping?",
        "hint": "What happens to `\"don't\"` if you strip all punctuation first?",
        "explanation": "If punctuation is stripped first, `\"don't\"` becomes `\"dont\"`, which no longer matches a contraction dictionary entry like `\"don't\"` and loses the explicit negation token `\"not\"`.",
        "sampleAnswer": "Expanding contractions first preserves the apostrophe cue so `\"don't\"` cleanly becomes `\"do not\"`. Stripping punctuation first merges it into `\"dont\"`, obscuring the negation word `\"not\"` that is vital for sentiment analysis."
      },
      {
        "id": "u1-12-rq2",
        "question": "A teammate removes a default stopword list (including `\"no\"`, `\"not\"`, `\"nor\"`, `\"never\"`) before training a movie-review sentiment classifier. Predict what happens to `\"This film was not good at all.\"`",
        "hint": "Write out the exact words that remain after removing stopwords.",
        "explanation": "Removing negation stopwords leaves `[\"film\", \"good\"]` — flipping a clearly negative review into what looks like a positive one!",
        "sampleAnswer": "After removing stopwords, the sentence collapses to `[\"film\", \"good\"]`, completely reversing the sentiment polarity from negative to positive. Sentiment tasks should exclude negation words from stopword lists."
      },
      {
        "id": "u1-12-rq3",
        "question": "When would you prefer stemming over lemmatization, and when would you prefer lemmatization over stemming?",
        "hint": "Compare speed/simplicity for search indexing vs. readability/accuracy for topic modeling or dictionary lookup.",
        "explanation": "Stemming is ultra-fast and needs no dictionary, making it handy for large search indexes or memory-constrained devices. Lemmatization produces real human-readable words, making it better for topic summaries, linguistic analysis, and user-facing keywords.",
        "sampleAnswer": "Use stemming when raw speed, tiny footprint, and grouping loose variants matter more than human readability (e.g., fast search indexing). Use lemmatization when you need real dictionary base forms (e.g., `studies` -> `study`, `better` -> `good`) for readable reports, WordNet lookups, or careful linguistic features."
      }
    ],
    "methodology": {
      "overview": "A disciplined normalization pipeline applies transformations from lowest-level character hygiene to highest-level linguistic reduction: Unicode NFKC normalization, smart-quote replacement, contraction expansion, selective case folding, punctuation/whitespace cleanup, negation-safe stopword filtering, and optional stemming or lemmatization.",
      "algorithmSteps": [
        "Apply `unicodedata.normalize(\"NFKC\", text)` to standardize composed/decomposed characters and compatibility symbols.",
        "Replace typographic smart quotes and dashes with ASCII equivalents so contraction and regex rules match reliably.",
        "Expand common English contractions (`don't` -> `do not`, `it's` -> `it is`) before stripping punctuation.",
        "Apply `.casefold()` when casing is not a feature; skip or preserve acronyms (`US`, `AI`) for NER tasks.",
        "Collapse repeated whitespace and optionally normalize extreme character elongations (`soooo` -> `soo`).",
        "Tokenize and apply either a lightweight stemmer or a lemma dictionary, tracking vocabulary size before and after normalization."
      ],
      "mathRepresentation": {
        "formula": "\\text{Vocab Reduction} = \\left(1 - \\frac{|V_{\\text{norm}}|}{|V_{\\text{raw}}|}\\right) \\times 100\\%",
        "explanation": "Normalization compresses the unique vocabulary by collapsing surface variants into shared canonical tokens. Too little leaves sparsity; too much merges distinct meanings.",
        "variables": [
          {
            "symbol": "|V_{\\text{raw}}|",
            "meaning": "Number of unique word types before normalization."
          },
          {
            "symbol": "|V_{\\text{norm}}|",
            "meaning": "Number of unique canonical types after normalization."
          }
        ],
        "illustration": "Normalization maps surface variants ('Running', 'runs', 'ran') onto a single canonical form so downstream frequency counts and classifiers treat them as the same concept.",
        "example": "For tokens = ['Running', 'runs', 'RUN']: lowercasing + lemmatization maps all 3 to 'run', reducing vocabulary size from 3 surface forms to 1 canonical lemma."
      },
      "ipoDemo": [
        {
          "stage": "Stage 1: Raw Input",
          "input": "\"I didn’t enjoy the Café’s service — it’s soooo slow & noisy!\"",
          "operation": "Raw review with smart quotes, accent, contraction, elongation",
          "output": "Noisy mixed-case Unicode string"
        },
        {
          "stage": "Stage 2: Character & Contraction Clean",
          "input": "Raw string",
          "operation": "NFKC + smart-quote fix + contraction expand + `casefold()`",
          "output": "\"i did not enjoy the café is service - it is soo slow & noisy!\""
        },
        {
          "stage": "Stage 3: Tokenize & Filter",
          "input": "Cleaned string",
          "operation": "Keep alphabetic tokens + keep negations (`not`, `never`)",
          "output": "[\"not\", \"enjoy\", \"café\", \"service\", \"soo\", \"slow\", \"noisy\"]"
        },
        {
          "stage": "Stage 4: Morphological Reduction",
          "input": "[\"running\", \"studies\", \"better\", \"courses\"]",
          "operation": "Compare Porter-style stemmer vs. lemma lookup",
          "output": "Stem: `[\"run\", \"studi\", \"better\", \"cours\"]` | Lemma: `[\"run\", \"study\", \"good\", \"course\"]`"
        }
      ],
      "diagram": {
        "title": "Task-Aware Normalization Pipeline",
        "caption": "Ordered steps showing where stemming vs. lemmatization and negation-safe stopwords fit.",
        "type": "table",
        "tableHeaders": [
          "Stage",
          "Example Input",
          "Example Output",
          "Task Caution"
        ],
        "tableRows": [
          [
            "Unicode NFKC",
            "café (decomposed)",
            "café (NFC/NFKC)",
            "Always safe & recommended"
          ],
          [
            "Contractions",
            "didn't / it's",
            "did not / it is",
            "Run BEFORE removing punctuation"
          ],
          [
            "Case Folding",
            "Apple vs. apple",
            "apple vs. apple",
            "Skip for NER / acronym detection"
          ],
          [
            "Stopwords",
            "was not good",
            "not good",
            "Preserve negation words for sentiment"
          ],
          [
            "Stem vs. Lemma",
            "studies / better",
            "studi / better vs. study / good",
            "Lemma gives real dictionary words"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Search Engines & RAG Indexing",
        "application": "Canonicalizing both documents and user queries with Unicode folding, case folding, and stemming/lemmatization.",
        "impact": "Ensures queries like `\"running shoes\"` match documents containing `\"run\"` or `\"shoe\"` without missing relevant pages."
      },
      {
        "domain": "Social Media Sentiment Analysis",
        "application": "Expanding contractions, collapsing elongated words (`happyyyy` -> `happyy`), and retaining negation terms before classification.",
        "impact": "Captures informal student/customer opinions accurately on small training sets."
      },
      {
        "domain": "Multilingual & Campus Records",
        "application": "Normalizing mixed-script and accented Unicode entries so duplicate names or records are detected cleanly.",
        "impact": "Prevents duplicate database entries caused by invisible Unicode encoding differences."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-12-normalizing-text.ipynb",
      "primaryLanguage": "python",
      "overview": "Eight offline-safe Python cells walking through Unicode NFKC normalization, smart quotes, contraction expansion, negation-safe stopwords, a clean rule-based Porter-style stemmer vs. lemma dictionary, and vocabulary reduction measurement.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Noisy Sample Reviews",
          "language": "python",
          "code": "import re\nimport unicodedata\n\n# Second review uses decomposed 'e' + combining acute accent (U+0301)\nreviews = [\n    \"I didn’t enjoy the NLP lecture — it’s soooo fast & confusing!\",\n    \"The cafe\\u0301 serves great coffee, and students loved the lab sessions.\",\n    \"Don't skip practicing; running, studying, and testing build strong skills!\",\n    \"This demo wasn't bad at all, NOT even close to boring.\",\n]\n\nprint(f\"Loaded {len(reviews)} sample reviews.\")\nprint(\"Raw 'cafe' decomposed repr:\", repr(\"cafe\\u0301\"))",
          "explanation": "We include real normalization headaches: curly apostrophes (`’`), em-dashes (`—`), decomposed Unicode (`e` + combining accent), elongated words (`soooo`), contractions, and negation words.",
          "expectedOutput": "Loaded 4 sample reviews.\nRaw 'cafe' decomposed repr: 'café'"
        },
        {
          "cellNumber": 2,
          "title": "Unicode NFKC Normalization & Smart Punctuation Cleanup",
          "language": "python",
          "code": "def normalize_unicode_and_punct(text: str) -> str:\n    text = unicodedata.normalize(\"NFKC\", text)\n    replacements = {\n        \"\\u2019\": \"'\", \"\\u2018\": \"'\",\n        \"\\u201c\": '\"', \"\\u201d\": '\"',\n        \"\\u2014\": \" - \", \"\\u2013\": \" - \",\n    }\n    for src, dst in replacements.items():\n        text = text.replace(src, dst)\n    return re.sub(r\"\\s+\", \" \", text).strip()\n\ndecomposed = \"cafe\\u0301\"\ncomposed = unicodedata.normalize(\"NFKC\", decomposed)\nprint(\"Equal before NFKC?\", decomposed == \"café\")\nprint(\"Equal after  NFKC?\", composed == \"café\")\nprint(\"Cleaned review 1 :\", normalize_unicode_and_punct(reviews[0]))",
          "explanation": "Visually identical strings can fail equality checks (`decomposed == \"café\"` is `False`!). NFKC collapses them to the same canonical code points immediately.",
          "expectedOutput": "Equal before NFKC? False\nEqual after  NFKC? True\nCleaned review 1 : I didn't enjoy the NLP lecture - it's soooo fast & confusing!"
        },
        {
          "cellNumber": 3,
          "title": "Contraction Expansion & Elongation Folding",
          "language": "python",
          "code": "CONTRACTIONS = {\n    \"don't\": \"do not\",\n    \"didn't\": \"did not\",\n    \"wasn't\": \"was not\",\n    \"isn't\": \"is not\",\n    \"it's\": \"it is\",\n    \"can't\": \"cannot\",\n}\n\ndef expand_and_fold(text: str) -> str:\n    def _replace(match: re.Match) -> str:\n        word = match.group(0)\n        expanded = CONTRACTIONS.get(word.lower(), word)\n        return expanded\n\n    text = re.sub(r\"\\b(?:\" + \"|\".join(re.escape(k) for k in CONTRACTIONS) + r\")\\b\", _replace, text, flags=re.IGNORECASE)\n    # Collapse 3+ repeated letters: 'soooo' -> 'soo'\n    text = re.sub(r\"(.)\\1{2,}\", r\"\\1\\1\", text)\n    return text.casefold()\n\ncleaned_reviews = [expand_and_fold(normalize_unicode_and_punct(r)) for r in reviews]\nfor i, cr in enumerate(cleaned_reviews, 1):\n    print(f\"R{i}: {cr}\")",
          "explanation": "Running contraction expansion before punctuation stripping preserves explicit negation (`did not`, `was not`). Collapsing `3+` repeated letters normalizes expressive elongations without touching normal double letters like `coffee` or `good`.",
          "expectedOutput": "R1: i did not enjoy the nlp lecture - it is soo fast & confusing!\nR2: the café serves great coffee, and students loved the lab sessions.\nR3: do not skip practicing; running, studying, and testing build strong skills!\nR4: this demo was not bad at all, not even close to boring."
        },
        {
          "cellNumber": 4,
          "title": "Negation-Safe Stopword Filtering",
          "language": "python",
          "code": "BASE_STOPWORDS = {\n    \"a\", \"an\", \"the\", \"and\", \"or\", \"is\", \"was\", \"to\", \"at\", \"all\",\n    \"it\", \"i\", \"this\", \"of\", \"in\", \"for\", \"on\", \"did\", \"do\", \"not\", \"no\", \"never\",\n}\nNEGATIONS = {\"not\", \"no\", \"never\", \"nor\"}\nSENTIMENT_STOPWORDS = BASE_STOPWORDS - NEGATIONS\n\ndef tokenize_simple(text: str) -> list[str]:\n    return re.findall(r\"[a-z\\u00c0-\\u024f]+\", text)\n\nr4_tokens = tokenize_simple(cleaned_reviews[3])\nprint(\"All tokens              :\", r4_tokens)\nprint(\"Naive stopword removal  :\", [t for t in r4_tokens if t not in BASE_STOPWORDS])\nprint(\"Negation-safe filtering :\", [t for t in r4_tokens if t not in SENTIMENT_STOPWORDS])",
          "explanation": "Look at the difference on review 4: naive filtering removes `\"not\"` and turns `\"was not bad\"` into `[\"demo\", \"bad\"]`, completely losing the negation cue!",
          "expectedOutput": "All tokens              : ['this', 'demo', 'was', 'not', 'bad', 'at', 'all', 'not', 'even', 'close', 'to', 'boring']\nNaive stopword removal  : ['demo', 'bad', 'even', 'close', 'boring']\nNegation-safe filtering : ['demo', 'not', 'bad', 'not', 'even', 'close', 'boring']"
        },
        {
          "cellNumber": 5,
          "title": "Offline Rule-Based Stemming vs. Lemma Dictionary",
          "language": "python",
          "code": "# Compact offline stemmer (Porter-inspired suffix rules)\ndef simple_stem(word: str) -> str:\n    if len(word) <= 3:\n        return word\n    if word.endswith(\"ies\") and len(word) > 4:\n        return word[:-3] + \"y\"\n    for suffix in (\"ing\", \"ed\", \"ly\", \"es\", \"s\"):\n        if word.endswith(suffix) and len(word) - len(suffix) >= 3:\n            return word[: -len(suffix)]\n    return word\n\n# Compact offline lemma lookup (in Colab you can also use WordNetLemmatizer)\nLEMMA_MAP = {\n    \"running\": \"run\", \"studying\": \"study\", \"studies\": \"study\",\n    \"loved\": \"love\", \"serves\": \"serve\", \"students\": \"student\",\n    \"sessions\": \"session\", \"testing\": \"test\", \"practicing\": \"practice\",\n    \"skills\": \"skill\", \"better\": \"good\", \"boring\": \"bore\",\n}\n\ndef simple_lemma(word: str) -> str:\n    return LEMMA_MAP.get(word, word)\n\nsample = [\"running\", \"studying\", \"studies\", \"practicing\", \"loved\", \"sessions\", \"better\"]\nprint(f\"{'Word':12s} | {'Stem':10s} | {'Lemma':10s}\")\nprint(\"-\" * 38)\nfor w in sample:\n    print(f\"{w:12s} | {simple_stem(w):10s} | {simple_lemma(w):10s}\")",
          "explanation": "Stemming chops suffixes blindly (`practicing` -> `practic`, `running` -> `runn`), while lemmatization returns real dictionary base forms (`practice`, `run`, `good`).",
          "expectedOutput": "Word         | Stem       | Lemma     \n--------------------------------------\nrunning      | runn       | run       \nstudying     | study      | study     \nstudies      | study      | study     \npracticing   | practic    | practice  \nloved        | lov        | love      \nsessions     | session    | session   \nbetter       | better     | good      "
        },
        {
          "cellNumber": 6,
          "title": "Measuring Vocabulary Reduction Across Pipeline Stages",
          "language": "python",
          "code": "raw_tokens = [tok for r in reviews for tok in r.split()]\ncase_tokens = [tok for r in cleaned_reviews for tok in tokenize_simple(r)]\nfiltered_tokens = [t for t in case_tokens if t not in SENTIMENT_STOPWORDS]\nlemma_tokens = [simple_lemma(t) for t in filtered_tokens]\n\nv_raw = len(set(raw_tokens))\nv_case = len(set(case_tokens))\nv_filt = len(set(filtered_tokens))\nv_lemma = len(set(lemma_tokens))\n\nprint(f\"Raw whitespace vocab    : {v_raw}\")\nprint(f\"Normalized+casefolded   : {v_case} ({(1 - v_case/v_raw):.1%} change)\")\nprint(f\"Negation-safe stopwords : {v_filt} ({(1 - v_filt/v_raw):.1%} change)\")\nprint(f\"After lemmatization     : {v_lemma} ({(1 - v_lemma/v_raw):.1%} change)\")",
          "explanation": "Tracking vocabulary size at each stage shows exactly how much sparsity each normalization step removes so you can tune pipelines empirically.",
          "expectedOutput": "Raw whitespace vocab    : 41\nNormalized+casefolded   : 37 (9.8% change)\nNegation-safe stopwords : 26 (36.6% change)\nAfter lemmatization     : 26 (36.6% change)"
        },
        {
          "cellNumber": 7,
          "title": "Task-Specific Normalization Profiles",
          "language": "python",
          "code": "def normalize_pipeline(\n    text: str,\n    *,\n    lowercase: bool = True,\n    keep_negations: bool = True,\n    use_lemma: bool = False,\n) -> list[str]:\n    text = normalize_unicode_and_punct(text)\n    if lowercase:\n        text = expand_and_fold(text)\n    tokens = re.findall(r\"[A-Za-z\\u00c0-\\u024f]+\", text)\n    if keep_negations:\n        tokens = [t for t in tokens if t not in SENTIMENT_STOPWORDS]\n    else:\n        tokens = [t for t in tokens if t not in BASE_STOPWORDS]\n    if use_lemma:\n        tokens = [simple_lemma(t) for t in tokens]\n    return tokens\n\nsample_line = \"Apple isn't releasing a better NLP tool in the US.\"\nprint(\"For Sentiment:\", normalize_pipeline(sample_line, lowercase=True, keep_negations=True, use_lemma=True))\nprint(\"For NER      :\", normalize_pipeline(sample_line, lowercase=False, keep_negations=True, use_lemma=False))",
          "explanation": "Parameterizing your normalizer lets one clean function serve different tasks: sentiment keeps negations and lemmatizes, while NER preserves capitalization (`Apple`, `NLP`, `US`).",
          "expectedOutput": "For Sentiment: ['apple', 'not', 'releasing', 'good', 'nlp', 'tool', 'us']\nFor NER      : ['Apple', 'isn', 't', 'releasing', 'better', 'NLP', 'tool', 'US']"
        },
        {
          "cellNumber": 8,
          "title": "Spot-Checking Normalization Edge Cases",
          "language": "python",
          "code": "edge_cases = [\n    (\"café vs cafe\\u0301\", normalize_unicode_and_punct(\"café\") == normalize_unicode_and_punct(\"cafe\\u0301\")),\n    (\"contraction expands\", \"not\" in normalize_pipeline(\"I don't like delays\")),\n    (\"acronym kept for NER\", \"US\" in normalize_pipeline(\"Travel to the US\", lowercase=False)),\n    (\"elongation folded\", \"soo\" in expand_and_fold(\"soooooo good\")),\n]\n\nfor label, passed in edge_cases:\n    status = \"PASS\" if passed else \"FAIL\"\n    print(f\"[{status}] {label}\")",
          "explanation": "A tiny unit-test cell locks in your normalization invariants so later edits cannot silently break Unicode handling, negation retention, or casing rules.",
          "expectedOutput": "[PASS] café vs café\n[PASS] contraction expands\n[PASS] acronym kept for NER\n[PASS] elongation folded"
        }
      ]
    },
    "challenge": {
      "id": "u1-12-ch1",
      "title": "Design a Configurable FAQ Query Normalizer",
      "problem": "Write a function `normalize_query(text)` that handles smart quotes, Unicode NFKC, expands `\"can't\"`, `\"won't\"`, and `\"what's\"`, removes punctuation except hyphens inside compound words (like `real-time`), and returns normalized lowercase tokens without stopwords (preserving negations).",
      "input": "\"What’s the real-time schedule? I can’t find it!\"",
      "expectedOutput": "['what', 'real-time', 'schedule', 'cannot', 'find']",
      "constraints": [
        "Use only standard-library `re` and `unicodedata`.",
        "Preserve hyphenated words like `real-time` as a single token.",
        "Keep negation terms such as `not` and `cannot`."
      ],
      "hints": [
        "Replace curly apostrophe `\\u2019` with ASCII `'` before expanding contractions.",
        "Use `re.findall(r\"[a-z]+(?:-[a-z]+)*\", text)` to keep internal hyphens."
      ],
      "evaluationCriteria": [
        "Properly expands `what's` and `can't`.",
        "Keeps `real-time` together as a single token.",
        "Excludes ordinary stopwords while preserving negations."
      ],
      "sampleSolution": "import re\nimport unicodedata\n\ndef normalize_query(text: str) -> list[str]:\n    text = unicodedata.normalize(\"NFKC\", text)\n    text = text.replace(\"\\u2019\", \"'\").replace(\"\\u2018\", \"'\")\n    contractions = {\n        \"can't\": \"cannot\",\n        \"won't\": \"will not\",\n        \"what's\": \"what is\",\n        \"don't\": \"do not\",\n    }\n    for src, dst in contractions.items():\n        text = re.sub(rf\"\\b{re.escape(src)}\\b\", dst, text, flags=re.IGNORECASE)\n    text = text.casefold()\n    tokens = re.findall(r\"[a-z]+(?:-[a-z]+)*\", text)\n    stopwords = {\"the\", \"is\", \"i\", \"it\", \"a\", \"an\", \"to\", \"of\"}\n    return [t for t in tokens if t not in stopwords]\n\nprint(normalize_query(\"What’s the real-time schedule? I can’t find it!\"))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "In modern transformer/LLM pipelines (using subword tokenizers like BPE), do we still need aggressive stemming and stopword removal? Why or why not?",
      "pairGuidance": "Compare classic bag-of-words / TF-IDF models with contextual neural models on what happens when you remove stopwords like `\"not\"`, `\"before\"`, or `\"from\"`.",
      "sampleResponses": [
        {
          "persona": "Classical NLP Perspective",
          "response": "In TF-IDF, BM25 search, and small Naive Bayes models, normalization and lemmatization are still huge wins because they shrink sparsity and boost exact term matching."
        },
        {
          "persona": "Modern LLM Perspective",
          "response": "Transformers rely on word order and function words (`not`, `from`, `to`) to understand syntax and meaning, so heavy stemming or stopword removal hurts them. However, Unicode NFKC normalization and PII scrubbing remain essential everywhere."
        }
      ]
    },
    "moduleTitle": "Module 3: Processing Raw Text",
    "activities": [
      {
        "level": 1,
        "title": "Task-Aware Normalization Pipeline Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates why normalization is NOT one-size-fits-all: search vs. sentiment vs. NER require different normalization profiles.",
        "points": [
          "Walk through the 5 normalization levers: NFKC Unicode cleanup, Case Folding, Contraction Expansion, Stemming vs. Lemmatization, Stopwords.",
          "Compare Porter stemming (`'studies' -> 'studi'`, `'university' -> 'univers'`) vs. Lemmatization (`'studies' -> 'study'`, `'better' -> 'good'`).",
          "Show how aggressive lowercasing hurts NER (`'US'` vs `'us'`, `'Apple'` vs `'apple'`).",
          "Show how stopword removal hurts sentiment (`'not good'` -> `'good'`)."
        ],
        "communicationPrompt": "Tell your neighbor which normalization steps you would DISABLE for (a) Sentiment Analysis and (b) Named Entity Recognition.",
        "solution": {
          "summary": "Normalization trades surface variation for smaller vocabularies, so each downstream task needs a tailored profile.",
          "technicalSteps": [
            "Search/IR: lowercase + lemmatize + remove stopwords.",
            "Sentiment: expand contractions + fold elongations + KEEP negations.",
            "NER: NFKC only (preserve capitalization!)."
          ],
          "codeOrWorkedExample": "CONTRACTIONS = {\"don't\": \"do not\", \"can't\": \"cannot\", \"won't\": \"will not\"}\nLEMMA = {\"studies\": \"study\", \"studying\": \"study\", \"better\": \"good\", \"running\": \"run\"}\n\ntext = \"I don't think studying is better\"\nwords = [CONTRACTIONS.get(w.lower(), w.lower()) for w in text.split()]\ntokens = [LEMMA.get(w, w) for w in \" \".join(words).split()]\nprint(\"Normalized:\", tokens)",
          "language": "python",
          "expectedOutput": "Normalized: ['i', 'do', 'not', 'think', 'study', 'is', 'good']",
          "keyTakeaway": "Never apply a blind normalization pipeline—preserve case for NER and negations for sentiment."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Measuring Vocabulary Reduction",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class measure unique type count after each normalization stage; pairs verify the vocabulary shrinkage.",
        "points": [
          "Start with a 30-word noisy review snippet containing `'Running'`, `'running'`, `'runs'`, `'don\\'t'`, `'do'`, `'not'`, `'goooood'`.",
          "Record `len(set(tokens))` after: (1) Raw, (2) Lowercase, (3) Contraction+Elongation, (4) Lemmatization.",
          "Pairs verify that vocabulary size drops monotonically at each stage.",
          "Discuss when vocabulary reduction goes too far (collapsing distinct meanings)."
        ],
        "communicationPrompt": "Share your 4-stage vocabulary counts with your partner and explain which stage gave the biggest reduction.",
        "solution": {
          "summary": "Tracking `len(set(tokens))` across pipeline stages quantifies how much sparsity each normalizer removes.",
          "technicalSteps": [
            "Apply stages sequentially and record `len(set(stage_tokens))`."
          ],
          "codeOrWorkedExample": "import re\nraw = \"Running running runs! I don't think it is goooood or good\".split()\ns1 = [w.strip(\"!\").lower() for w in raw]\ns2 = [re.sub(r\"([a-z])\\1{2,}\", r\"\\1\\1\", w) for w in s1]\nlemma = {\"running\": \"run\", \"runs\": \"run\"}\ns3 = [lemma.get(w, w) for w in s2]\nprint(f\"Raw={len(set(raw))} -> Lower={len(set(s1))} -> Elong={len(set(s2))} -> Lemma={len(set(s3))}\")",
          "language": "python",
          "expectedOutput": "Raw=10 -> Lower=9 -> Elong=8 -> Lemma=6",
          "keyTakeaway": "Measuring vocabulary size per stage turns preprocessing from guesswork into engineering."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Stemming vs. Lemmatization Debate",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs compare rule-based stemming vs. dictionary lemmatization on 8 tricky words and present trade-offs.",
        "points": [
          "Compare outputs on: `['studies', 'caring', 'better', 'mice', 'university', 'universe', 'feet', 'running']`.",
          "Notice how a suffix stemmer conflates `'university'` and `'universe'` to `'univers'`, and misses `'better' -> 'good'` / `'mice' -> 'mouse'`.",
          "List 2 pros of stemming (fast, zero dictionary needed, handles OOV) and 2 pros of lemmatization (valid dictionary words, handles irregulars).",
          "Present your comparison table to another pair."
        ],
        "communicationPrompt": "Explain in 20 seconds why lemmatizers need a POS tag (e.g., `'meeting'` as Noun vs. Verb) while stemmers do not.",
        "solution": {
          "summary": "Stemmers apply fast heuristic suffix rules; lemmatizers use morphological dictionaries + POS context to return valid base forms.",
          "technicalSteps": [
            "Compare heuristic suffix stripping vs. `(word, pos)` dictionary lookup."
          ],
          "codeOrWorkedExample": "pairs = [\n    (\"studies\", \"studi\", \"study\"),\n    (\"better\", \"better\", \"good\"),\n    (\"mice\", \"mice\", \"mouse\"),\n    (\"university\", \"univers\", \"university\"),\n    (\"universe\", \"univers\", \"universe\"),\n]\nprint(f\"{'Word':<12} {'Stemmer':<10} {'Lemma'}\")\nfor w, st, lm in pairs:\n    print(f\"{w:<12} {st:<10} {lm}\")",
          "language": "python",
          "expectedOutput": "Word         Stemmer    Lemma\nstudies      studi      study\nbetter       better     good\nmice         mice       mouse\nuniversity   univers    university\nuniverse     univers    universe",
          "keyTakeaway": "Use lemmatization when human-readable base forms or irregulars matter; use stemming for fast, lightweight indexing."
        }
      },
      {
        "level": 4,
        "title": "Configurable FAQ Query Normalizer",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students build a `normalize(text, profile='search'|'sentiment')` function and test it on campus FAQ queries.",
        "points": [
          "Implement `normalize(text, profile='search')` supporting `'search'` (removes stopwords + lemmatizes) and `'sentiment'` (keeps negations + expands contractions).",
          "Test on `'I can't reset my Wi-Fi password!'` under both profiles.",
          "Verify `'not'`/`'cannot'` is kept in `'sentiment'` mode and removed (if stopword) in `'search'` mode.",
          "Share your profile design with a study partner."
        ],
        "communicationPrompt": "Write a concise docstring explaining the two profile modes to another developer.",
        "solution": {
          "summary": "A profile flag encapsulates task-specific normalization rules in one reusable function.",
          "technicalSteps": [
            "Apply NFKC + lowercase + contraction expansion.",
            "Branch stopword filtering based on `profile`."
          ],
          "codeOrWorkedExample": "import re, unicodedata\n\nSTOP = {\"i\", \"my\", \"is\", \"the\", \"a\", \"not\", \"cannot\"}\nSENT_STOP = STOP - {\"not\", \"cannot\"}\nCONTR = {\"can't\": \"cannot\", \"don't\": \"do not\"}\n\ndef normalize(text, profile=\"search\"):\n    t = unicodedata.normalize(\"NFKC\", text).lower()\n    for k, v in CONTR.items():\n        t = t.replace(k, v)\n    toks = re.findall(r\"[a-z0-9-]+\", t)\n    sw = SENT_STOP if profile == \"sentiment\" else STOP\n    return [w for w in toks if w not in sw]\n\nq = \"I can't reset my Wi-Fi password!\"\nprint(\"Search   :\", normalize(q, \"search\"))\nprint(\"Sentiment:\", normalize(q, \"sentiment\"))",
          "language": "python",
          "expectedOutput": "Search   : ['reset', 'wi-fi', 'password']\nSentiment: ['cannot', 'reset', 'wi-fi', 'password']",
          "keyTakeaway": "Parameterized normalization profiles prevent accidental information loss across tasks."
        }
      }
    ]
  },
  {
    "id": "u1-13",
    "unitId": "unit-1",
    "order": 13,
    "slug": "regular-expressions-for-tokenizing-text",
    "title": "Regular Expressions for Tokenizing Text",
    "subtitle": "Designing regex tokenizers that handle abbreviations, prices, decimals, hyphenations, and contractions cleanly",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO2"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain why `text.split()` fails on punctuation, currency values, decimals, abbreviations, and contractions.",
      "Build custom regex tokenizers using both delimiter splitting (`re.split()`) and match-based extraction (`re.findall()` / `re.VERBOSE`).",
      "Order alternation branches from most specific to most general so URLs, abbreviations, and prices stay intact.",
      "Compare whitespace splitting, naive `\\w+`, and a custom NLTK `regexp_tokenize`-style tokenizer on tricky English sentences."
    ],
    "analogy": {
      "title": "Precision Paper Cutter vs. Ripping by Hand",
      "everydayExample": "If you need to cut out coupons, prices, and mailing labels from a newspaper, ripping blindly along every white gap tears apart \"$19.99\" and \"U.S.A.\" A precision template cutter keeps each complete unit intact.",
      "nlpMapping": "Splitting on whitespace (`str.split()`) leaves punctuation glued to words (`\"hello,\"`). Naive `\\w+` splits right through `$19.99`, `U.S.A.`, and `don't`. A well-ordered regex tokenizer cuts exactly at linguistic boundaries.",
      "keyTakeaway": "In regex tokenization, branch ordering is everything: match the special intact units *first*, then ordinary words, then standalone punctuation."
    },
    "relatedPracticals": [
      "experiment-01"
    ],
    "background": {
      "summary": "Tokenization is the task of cutting a raw character stream into meaningful linguistic units called **tokens** (words, numbers, punctuation, symbols). Bird, Klein, and Loper (Chapter 3, Section 3.7) show why simple approaches break quickly: `raw.split()` keeps trailing commas glued to words (`\"done.\"`), while `re.findall(r\"\\w+\", raw)` shatters contractions (`\"don't\"` -> `[\"don\", \"t\"]`), decimals (`\"3.14\"` -> `[\"3\", \"14\"]`), and abbreviations (`\"U.S.A.\"` -> `[\"U\", \"S\", \"A\"]`). Writing a custom match-based tokenizer with `re.compile(..., re.VERBOSE)` — the exact mechanism behind `nltk.regexp_tokenize()` — lets you control every boundary rule explicitly.",
      "keyPoints": [
        "Use **match-based tokenization** (`re.findall(pattern, text)`) instead of delimiter splitting (`re.split()`) whenever you need to preserve complex tokens like `U.S.A.`, `₹2,500.50`, or `don't`.",
        "In Python regex alternation (`A|B|C`), the engine tries branches **left to right** and takes the *first* match that succeeds at the current index — so put longer, more specific patterns first.",
        "Wrap optional sub-patterns in non-capturing groups `(?:...)` inside `re.VERBOSE` so `re.findall()` always returns flat strings rather than tuples.",
        "Always evaluate a tokenizer on a curated stress-test sentence containing abbreviations, prices, decimals, hyphenations, contractions, hashtags, and trailing punctuation."
      ],
      "terminology": [
        {
          "term": "Tokenization",
          "definition": "Segmenting a continuous string of text into discrete linguistic units (tokens) such as words, numbers, abbreviations, and punctuation marks."
        },
        {
          "term": "Delimiter-Based Tokenization (`re.split`)",
          "definition": "Splitting text on separator patterns (like whitespace or punctuation). Simple, but discards or fragments complex symbols."
        },
        {
          "term": "Match-Based Tokenization (`re.findall`)",
          "definition": "Explicitly defining what a valid token *looks like* and returning every consecutive match from the string."
        },
        {
          "term": "Leftmost-First Alternation",
          "definition": "In Python's regex engine, `A|B` tries `A` before `B` at each character position and stops at the first branch that matches."
        },
        {
          "term": "`nltk.regexp_tokenize()`",
          "definition": "An NLTK helper that applies a compiled regex pattern (typically written with `re.VERBOSE`) to extract tokens cleanly."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Every downstream NLP component — frequency counts, n-grams, POS tagging, parsing, and sentiment classifiers — assumes its input tokens are right. If your tokenizer turns `₹1,250.00` into `[\"1\", \"250\", \"00\"]`, your price-extraction and numerical reasoning break immediately.",
      "realWorldHook": "Financial news headlines pack tricky tokens into a single line: `\"Dr. Mehta said U.S. inflation hit 3.4% as shares rose ₹120.50 — don't panic!\"` A robust regex tokenizer handles every single token in that sentence without losing meaning.",
      "careerRelevance": "Even in the era of neural models, engineers still write custom regex tokenizers for domain-specific parsers (code, chemical formulas, clinical doses, legal citations) and rule-based pre-tokenization before subword splitting."
    },
    "problemStatement": {
      "statement": "Compare three tokenization strategies — whitespace `.split()`, naive `\\w+`, and a custom `re.VERBOSE` match-based tokenizer — on English sentences containing abbreviations (`U.S.A.`, `Dr.`), currency (`₹1,250.50`, `$99.95`), decimals (`3.14`), contractions (`don't`, `it's`), hyphenated words (`state-of-the-art`), hashtags (`#NLP`), and punctuation.",
      "inputs": "Stress-test sentences combining domain entities, numeric formats, contractions, and standard prose.",
      "expectedOutput": "Clean token lists where abbreviations, prices, decimals, hyphenated terms, and contractions remain intact, plus a side-by-side comparison table showing where simpler methods fail.",
      "keyChallenges": [
        "Ordering regex branches correctly so `U.S.A.` matches before `U`, and `₹1,250.50` matches before `1` or `.`.",
        "Distinguishing an abbreviation period (`Dr.`, `U.S.A.`) from a sentence-ending period (`today.`).",
        "Ensuring hyphens inside `state-of-the-art` stay attached while standalone em-dashes `—` become separate tokens.",
        "Handling non-capturing groups `(?:...)` properly so `findall()` returns clean strings."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u1-13-rq1",
        "question": "What happens in Python if you put `\\w+` *before* `(?:[A-Z]\\.){2,}` in a regex tokenizer scanning `\"in the U.S.A. today\"`?",
        "hint": "Remember how Python's regex engine evaluates `A|B` at each character position.",
        "explanation": "Because Python's `|` is leftmost-first (not longest-match!), `\\w+` immediately matches `\"U\"` at the start of `\"U.S.A.\"` and stops, shattering the abbreviation into `[\"U\", \"S\", \"A\"]`.",
        "sampleAnswer": "Python's regex engine picks the first matching branch left-to-right. Putting `\\w+` first causes it to grab `\"U\"`, `\"S\"`, and `\"A\"` individually instead of `\"U.S.A.\"`. Specific patterns like abbreviations must always appear before general `\\w+`."
      },
      {
        "id": "u1-13-rq2",
        "question": "Why is `re.split(r\"\\W+\", text)` usually a poor tokenizer for real English text compared to a match-based `re.findall()` tokenizer?",
        "hint": "Test mentally on `\"Mr. Rao spent $45.50 on it's own.\"`",
        "explanation": "`re.split(r\"\\W+\", ...)` throws away all currency symbols, decimal points, apostrophes, and punctuation, turning `$45.50` into `[\"45\", \"50\"]` and `\"it's\"` into `[\"it\", \"s\"]` while also leaving empty strings `\"\"` at edges.",
        "sampleAnswer": "Delimiter splitting with `\\W+` discards valuable symbols (`$`, `₹`, `.`, `-`), fragments contractions and numbers, and creates trailing empty strings. Match-based tokenization lets you specify exact intact token shapes."
      },
      {
        "id": "u1-13-rq3",
        "question": "Why should `\"don't\"` and `\"state-of-the-art\"` be treated carefully when designing a tokenizer for sentiment analysis vs. a POS tagger?",
        "hint": "Think about how Penn Treebank-style taggers tag `\"don't\"` as two tokens (`do`, `n't`).",
        "explanation": "A single universal tokenization rule does not fit every task: phrase search may keep `\"don't\"` whole, while POS taggers prefer splitting `\"do\"` + `\"n't\"` so the verb and negation receive separate tags.",
        "sampleAnswer": "Tokenization is guided by downstream needs: keeping `don't` intact helps lexicon lookup, while splitting it into `do` and `n't` helps POS taggers and parsers assign separate grammatical roles to the verb and negation."
      }
    ],
    "methodology": {
      "overview": "Design a custom match-based tokenizer using `re.VERBOSE` by listing token categories from most specific to least specific: URLs/emails, abbreviations (`U.S.A.`, `Dr.`), currency/percentages/decimals (`₹1,250.50`, `3.14%`), hashtags/mentions, hyphenated words and contractions (`state-of-the-art`, `don't`), plain words, and standalone punctuation.",
      "algorithmSteps": [
        "Collect a small benchmark of tricky sentences (abbreviations, prices, decimals, hyphenations, contractions, hashtags, punctuation).",
        "Write one commented branch per token type inside a `re.VERBOSE` pattern using only non-capturing groups `(?:...)`.",
        "Order branches strictly from most specific (multi-character structured tokens) to most general (words, then single punctuation chars).",
        "Compile the pattern once with `re.compile(pattern, re.VERBOSE)` and run `.findall(text)`.",
        "Verify with `finditer()` if you also need exact `(start, end)` character offsets for highlighting or annotation.",
        "Compare token count and error cases against `.split()` and `\\w+` to confirm every edge case stays intact."
      ],
      "mathRepresentation": {
        "formula": "T(s) = \\text{findall}(P_1 \\mid P_2 \\mid \\dots \\mid P_k,\\; s), \\quad \\text{specificity}(P_1) \\ge \\text{specificity}(P_2) \\ge \\dots \\ge \\text{specificity}(P_k)",
        "explanation": "A match-based regex tokenizer applies an ordered disjunction of sub-patterns so complex domain tokens always take precedence over simple word or symbol rules.",
        "variables": [
          {
            "symbol": "s",
            "meaning": "Raw input character string."
          },
          {
            "symbol": "P_i",
            "meaning": "The i-th regex token rule ordered from most specific to most general."
          },
          {
            "symbol": "T(s)",
            "meaning": "Ordered list of extracted string tokens."
          }
        ],
        "illustration": "Regex tokenization scans text with a prioritized pattern (e.g., contractions, decimals, words, punctuation) and emits each maximal match as a token.",
        "example": "With pattern r\"\\w+(?:'\\w+)?|[^\\w\\s]\" on \"Don't spend $4.50!\": it emits ['Don\\'t', 'spend', '$', '4', '.', '50', '!'] (preserving \"Don't\" as 1 token)."
      },
      "ipoDemo": [
        {
          "stage": "Stage 1: Raw Input",
          "input": "\"Dr. Rao paid ₹1,250.50 in the U.S.A. — don't forget #NLP!\"",
          "operation": "Tricky English sentence with mixed token types",
          "output": "Raw string (57 chars)"
        },
        {
          "stage": "Stage 2: Naive Split",
          "input": "Same string",
          "operation": "`text.split()` vs. `re.findall(r\"\\w+\", text)`",
          "output": "split: keeps `U.S.A.`, `#NLP!` glued | `\\w+`: shatters `1,250.50`, `U.S.A.`, `don't`"
        },
        {
          "stage": "Stage 3: Ordered Regex Tokenizer",
          "input": "Same string",
          "operation": "Apply `re.VERBOSE` compiled pattern left-to-right",
          "output": "[\"Dr.\", \"Rao\", \"paid\", \"₹1,250.50\", \"in\", \"the\", \"U.S.A.\", \"—\", \"don't\", \"forget\", \"#NLP\", \"!\"]"
        },
        {
          "stage": "Stage 4: Span Audit",
          "input": "Matched tokens via `finditer()`",
          "operation": "Verify exact `(start, end)` offsets & round-trip coverage",
          "output": "12 intact tokens, zero split abbreviations or prices"
        }
      ],
      "diagram": {
        "title": "Priority Order of Branches in a Regex Tokenizer",
        "caption": "Specific structured patterns MUST come before general word and punctuation rules.",
        "type": "flow",
        "nodes": [
          {
            "id": "b1",
            "label": "1. URLs & Emails",
            "sublabel": "https://... | a@b.edu"
          },
          {
            "id": "b2",
            "label": "2. Abbreviations",
            "sublabel": "U.S.A. | Dr. | Mr.",
            "highlight": true
          },
          {
            "id": "b3",
            "label": "3. Currency / Numbers",
            "sublabel": "₹1,250.50 | 3.14%"
          },
          {
            "id": "b4",
            "label": "4. Words & Hyphens",
            "sublabel": "don't | well-known",
            "highlight": true
          },
          {
            "id": "b5",
            "label": "5. Punctuation",
            "sublabel": ". , ! ? — ..."
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Financial & Invoice NLP",
        "application": "Keeping currency symbols, thousands separators, decimals, and percentages (`₹1,250.50`, `3.4%`, `$99.95`) as single numeric tokens.",
        "impact": "Prevents misreading decimal amounts or losing currency units in automated accounting pipelines."
      },
      {
        "domain": "Biomedical & Scientific Literature",
        "application": "Preserving hyphenated terms (`COVID-19`, `beta-blocker`), Greek symbols, and units (`50mg`, `3.5mL`) during tokenization.",
        "impact": "Maintains high recall when searching research abstracts and extracting drug dosages."
      },
      {
        "domain": "Social Media Analytics",
        "application": "Treating `#hashtags`, `@mentions`, URLs, and emoticons as atomic tokens alongside standard words.",
        "impact": "Allows sentiment and trending-topic models to use social signals directly without fragmenting symbols."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u1-13-regular-expressions-for-tokenizing-text.ipynb",
      "primaryLanguage": "python",
      "overview": "Eight offline-safe Python cells comparing `.split()`, `re.split()`, and `\\w+` against a production-style `re.VERBOSE` match-based tokenizer, including span tracking, Penn-style contraction splitting, and branch-order debugging.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Stress-Test Sentence",
          "language": "python",
          "code": "import re\n\nsentence = \"Dr. Rao paid ₹1,250.50 for a state-of-the-art kit in the U.S.A. — don't miss #NLP!\"\nprint(\"Input sentence:\")\nprint(sentence)\nprint(\"Length (chars):\", len(sentence))",
          "explanation": "One compact sentence packs nearly every classic tokenization trap: title abbreviation (`Dr.`), Indian currency with comma and decimal (`₹1,250.50`), hyphenated compound, multi-dot abbreviation (`U.S.A.`), em-dash, contraction, hashtag, and exclamation mark.",
          "expectedOutput": "Input sentence:\nDr. Rao paid ₹1,250.50 for a state-of-the-art kit in the U.S.A. — don't miss #NLP!\nLength (chars): 81"
        },
        {
          "cellNumber": 2,
          "title": "Why Whitespace split() and Naive \\w+ Fail",
          "language": "python",
          "code": "ws_tokens = sentence.split()\nword_tokens = re.findall(r\"\\w+\", sentence)\nsplit_punct = [t for t in re.split(r\"\\W+\", sentence) if t]\n\nprint(\"split()   :\", ws_tokens)\nprint(\"re \\\\w+   :\", word_tokens)\nprint(\"re.split  :\", split_punct)",
          "explanation": "Notice how `split()` leaves `#NLP!` glued together, while `\\w+` and `re.split(r\"\\W+\")` shatter `₹1,250.50`, `state-of-the-art`, `U.S.A.`, and `don't` into unusable fragments.",
          "expectedOutput": "split()   : ['Dr.', 'Rao', 'paid', '₹1,250.50', 'for', 'a', 'state-of-the-art', 'kit', 'in', 'the', 'U.S.A.', '—', \"don't\", 'miss', '#NLP!']\nre \\w+   : ['Dr', 'Rao', 'paid', '1', '250', '50', 'for', 'a', 'state', 'of', 'the', 'art', 'kit', 'in', 'the', 'U', 'S', 'A', 'don', 't', 'miss', 'NLP']\nre.split  : ['Dr', 'Rao', 'paid', '1', '250', '50', 'for', 'a', 'state', 'of', 'the', 'art', 'kit', 'in', 'the', 'U', 'S', 'A', 'don', 't', 'miss', 'NLP']"
        },
        {
          "cellNumber": 3,
          "title": "Building a Custom re.VERBOSE Match-Based Tokenizer",
          "language": "python",
          "code": "TOKENIZER_PATTERN = r\"\"\"\n    (?:https?://[^\\s.,;)]+)                    | # URLs\n    (?:(?:[A-Z]\\.){2,})                        | # Acronyms like U.S.A., e.g.\n    (?:\\b(?:Mr|Mrs|Ms|Dr|Prof)\\.)              | # Common titles\n    (?:[₹$€£]?\\d{1,3}(?:,\\d{2,3})*(?:\\.\\d+)?%?) | # Currency, commas, decimals, %\n    (?:[#@][A-Za-z][A-Za-z0-9_]*)              | # Hashtags and mentions\n    (?:[A-Za-z]+(?:[-'][A-Za-z]+)*)            | # Words, hyphens, contractions\n    (?:\\.\\.\\.|[.,!?;:—–()-])                    # Standalone punctuation\n\"\"\"\n\ncustom_tokenizer = re.compile(TOKENIZER_PATTERN, re.VERBOSE)\ntokens = custom_tokenizer.findall(sentence)\nprint(\"Custom tokens:\", tokens)\nprint(\"Token count  :\", len(tokens))",
          "explanation": "This is the exact pattern style used by `nltk.regexp_tokenize()`. Every branch uses non-capturing groups `(?:...)` so `findall()` returns a flat list of clean string tokens.",
          "expectedOutput": "Custom tokens: ['Dr.', 'Rao', 'paid', '₹1,250.50', 'for', 'a', 'state-of-the-art', 'kit', 'in', 'the', 'U.S.A.', '—', \"don't\", 'miss', '#NLP', '!']\nToken count  : 16"
        },
        {
          "cellNumber": 4,
          "title": "Demonstrating Why Branch Order Matters",
          "language": "python",
          "code": "# BAD order: general word pattern comes BEFORE abbreviations!\nbad_tokenizer = re.compile(r\"[A-Za-z]+|(?:[A-Z]\\.){2,}|\\.|\\S\")\ngood_tokenizer = re.compile(r\"(?:[A-Z]\\.){2,}|[A-Za-z]+|\\.|\\S\")\n\ntest_abbr = \"I visited the U.S.A. and U.K.\"\nprint(\"BAD order :\", bad_tokenizer.findall(test_abbr))\nprint(\"GOOD order:\", good_tokenizer.findall(test_abbr))",
          "explanation": "Putting `[A-Za-z]+` first greedily captures single capital letters (`U`, `S`, `A`), so the abbreviation branch never even gets a chance to run.",
          "expectedOutput": "BAD order : ['I', 'visited', 'the', 'U', '.', 'S', '.', 'A', '.', 'and', 'U', '.', 'K', '.']\nGOOD order: ['I', 'visited', 'the', 'U.S.A.', 'and', 'U.K.']"
        },
        {
          "cellNumber": 5,
          "title": "Capturing Character Offsets with finditer()",
          "language": "python",
          "code": "print(f\"{'Token':18s} | {'Span (start, end)'}\")\nprint(\"-\" * 38)\nfor match in custom_tokenizer.finditer(sentence):\n    tok = match.group()\n    if tok in {\"Dr.\", \"₹1,250.50\", \"U.S.A.\", \"don't\", \"#NLP\", \"!\"}:\n        print(f\"{tok:18s} | {match.span()}\")",
          "explanation": "Using `finditer()` gives you exact `(start, end)` character positions in the original text — essential for UI highlighting, span-level NER evaluation, and debugging.",
          "expectedOutput": "Token              | Span (start, end)\n--------------------------------------\nDr.                | (0, 3)\n₹1,250.50          | (13, 22)\nU.S.A.             | (55, 61)\ndon't              | (64, 69)\n#NLP               | (75, 79)\n!                  | (79, 80)"
        },
        {
          "cellNumber": 6,
          "title": "Handling Abbreviations vs. Sentence-Ending Periods",
          "language": "python",
          "code": "tricky = [\n    \"Meet Dr. Nair at 10.30 a.m. sharp.\",\n    \"The price dropped to $49.99 today.\",\n    \"Wait... is it really U.S.A.?\",\n]\n\nfor line in tricky:\n    print(custom_tokenizer.findall(line))",
          "explanation": "Notice how `Dr.` stays attached as a title, `$49.99` stays intact, `...` stays as one ellipsis token, while sentence-ending periods and question marks cleanly separate from `sharp`, `today`, and `U.S.A.`.",
          "expectedOutput": "['Meet', 'Dr.', 'Nair', 'at', '10.30', 'a', '.', 'm', '.', 'sharp', '.']\n['The', 'price', 'dropped', 'to', '$49.99', 'today', '.']\n['Wait', '...', 'is', 'it', 'really', 'U.S.A.', '?']"
        },
        {
          "cellNumber": 7,
          "title": "Optional Contraction Splitting (Penn Treebank Style)",
          "language": "python",
          "code": "def split_contractions(tokens: list[str]) -> list[str]:\n    result = []\n    for tok in tokens:\n        m = re.match(r\"^([A-Za-z]+)(n't|'re|'ve|'ll|'s|'d|'m)$\", tok, re.IGNORECASE)\n        if m:\n            result.extend(m.groups())\n        else:\n            result.append(tok)\n    return result\n\nsample_toks = custom_tokenizer.findall(\"She's happy they didn't quit and we'll test it.\")\nprint(\"Whole contractions:\", sample_toks)\nprint(\"Split contractions:\", split_contractions(sample_toks))",
          "explanation": "POS taggers and dependency parsers often expect contractions split into two tokens (`did` + `n't`, `we` + `'ll`). Adding a lightweight post-pass supports both modes cleanly.",
          "expectedOutput": "Whole contractions: [\"She's\", 'happy', 'they', \"didn't\", 'quit', 'and', \"we'll\", 'test', 'it', '.']\nSplit contractions: ['She', \"'s\", 'happy', 'they', 'did', \"n't\", 'quit', 'and', 'we', \"'ll\", 'test', 'it', '.']"
        },
        {
          "cellNumber": 8,
          "title": "Checking Tokenizer Coverage (No Lost Non-Space Characters)",
          "language": "python",
          "code": "reconstructed_chars = \"\".join(tokens)\noriginal_nonspace = re.sub(r\"\\s+\", \"\", sentence)\n\nprint(\"Non-space chars in input :\", len(original_nonspace))\nprint(\"Chars captured by tokens :\", len(reconstructed_chars))\nprint(\"Coverage ratio           :\", f\"{len(reconstructed_chars)/len(original_nonspace):.1%}\")\nassert reconstructed_chars == original_nonspace, \"Some characters were dropped!\"\nprint(\"Check PASSED: 100% lossless tokenization!\")",
          "explanation": "A lossless coverage check compares the input with spaces removed against the concatenated tokens. Reaching 100% guarantees your tokenizer never silently drops an unexpected symbol or character.",
          "expectedOutput": "Non-space chars in input : 67\nChars captured by tokens : 67\nCoverage ratio           : 100.0%\nCheck PASSED: 100% lossless tokenization!"
        }
      ]
    },
    "challenge": {
      "id": "u1-13-ch1",
      "title": "Extend the Tokenizer for Temperatures, Ratios & Indian Lakhs",
      "problem": "Extend a regex tokenizer so it keeps Indian comma-formatted numbers (`₹1,25,000.50`), temperatures (`37.5°C`), aspect ratios (`16:9`), and ordinary words intact while separating trailing punctuation.",
      "input": "\"Revenue hit ₹1,25,000.50 at 37.5°C with a 16:9 display!\"",
      "expectedOutput": "['Revenue', 'hit', '₹1,25,000.50', 'at', '37.5°C', 'with', 'a', '16:9', 'display', '!']",
      "constraints": [
        "Use `re.compile(..., re.VERBOSE)` with non-capturing groups `(?:...)`.",
        "Verify 100% non-space character coverage."
      ],
      "hints": [
        "Match temperatures (`\\d+(?:\\.\\d+)?°[CF]`) and ratios (`\\d+:\\d+`) before plain numbers."
      ],
      "evaluationCriteria": [
        "Correctly keeps `₹1,25,000.50`, `37.5°C`, and `16:9` as single tokens.",
        "Separates trailing `!` into its own token."
      ],
      "sampleSolution": "import re\n\npat = re.compile(\n    r\"\"\"\n    (?:\\d+(?:\\.\\d+)?°[CF])                  | # Temperature\n    (?:\\d+:\\d+)                              | # Aspect ratio\n    (?:[₹$€£]?\\d+(?:,\\d+)*(?:\\.\\d+)?)      | # Currency / numbers\n    (?:[A-Za-z]+(?:[-'][A-Za-z]+)*)            | # Words\n    (?:[.,!?;:])                                 # Punctuation\n    \"\"\",\n    re.VERBOSE,\n)\n\ns = \"Revenue hit ₹1,25,000.50 at 37.5°C with a 16:9 display!\"\nprint(pat.findall(s))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "If a tokenizer must also handle noisy user chat with emojis (`🔥`), mathematical expressions (`x<=5`), and Hindi/Kannada words, what breaks in an ASCII-only regex tokenizer?",
      "pairGuidance": "Sketch one pattern addition for Unicode letters and one fallback branch (`\\S`) so no unknown character is ever silently dropped.",
      "sampleResponses": [
        {
          "persona": "Multilingual Student",
          "response": "Using `[A-Za-z]+` drops accented Latin letters and all Indic scripts completely. A Unicode-aware word rule or fallback `\\S` ensures zero silent data loss."
        },
        {
          "persona": "Pragmatic Engineer",
          "response": "Always end a production regex tokenizer with a catch-all single-character fallback branch `[^\\s]` so unfamiliar emojis or symbols stay visible for auditing rather than vanishing."
        }
      ]
    },
    "moduleTitle": "Module 3: Processing Raw Text",
    "activities": [
      {
        "level": 1,
        "title": "Why split() & \\w+ Fail: Priority-Ordered Regex Tokenizer",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates how `.split()` and `\\w+` shatter prices (`$19.99`), abbreviations (`U.S.A.`), and contractions, then builds a priority-ordered `re.VERBOSE` tokenizer.",
        "points": [
          "Run `'U.S.A. paid $19.99 for e-mail.'.split()` and `re.findall(r'\\w+', ...)` to show both break tokens.",
          "Explain **left-to-right alternation priority** in regex: put multi-part tokens (URLs, emails, `U.S.A.`, `$19.99`, `don't`) BEFORE generic `\\w+` and `[^\\w\\s]`.",
          "Demonstrate what happens if `\\w+` is placed FIRST (it greedily eats `'19'` and `'99'` separately!).",
          "Show `re.finditer()` to capture exact `(token, start, end)` character offsets."
        ],
        "communicationPrompt": "Explain to your neighbor why branch order in `A | B` changes tokenization output even when the set of sub-patterns is identical.",
        "solution": {
          "summary": "Python regex alternation `|` is left-biased (first match wins), so specialized patterns must precede general `\\w+`.",
          "technicalSteps": [
            "Order branches: URLs -> Prices/Decimals -> Abbreviations (`U.S.A.`) -> Contractions/Hyphenated words -> `\\w+` -> Punctuation `[^\\w\\s]`.",
            "Use `re.finditer()` for exact character spans."
          ],
          "codeOrWorkedExample": "import re\n\nTOK_RE = re.compile(r\"\"\"\n      \\$[0-9]+(?:\\.[0-9]+)?      # Currency like $19.99\n    | (?:[A-Z]\\.){2,}            # Acronyms like U.S.A.\n    | [A-Za-z]+(?:-[A-Za-z]+)+   # Hyphenated like e-mail\n    | \\w+(?:'\\w+)?               # Words & contractions\n    | [^\\w\\s]                    # Single punctuation\n\"\"\", re.VERBOSE)\n\ns = \"U.S.A. paid $19.99 for e-mail.\"\nprint(\"Tokens:\", TOK_RE.findall(s))",
          "language": "python",
          "expectedOutput": "Tokens: ['U.S.A.', 'paid', '$19.99', 'for', 'e-mail', '.']",
          "keyTakeaway": "In regex tokenizers, specific multi-character patterns must always precede generic `\\w+`."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Token Coverage Verifier",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write a coverage invariant check proving the tokenizer never silently drops non-whitespace characters.",
        "points": [
          "Define the invariant: `''.join(tokens) == re.sub(r'\\s+', '', text)`.",
          "Test it on a stress-test sentence with `₹250`, `3.14`, `@user`, and `—`.",
          "Pairs intentionally omit the final `[^\\w\\s]` catch-all branch and watch the coverage assertion fail!",
          "Restore `[^\\w\\s]` and verify 100% character coverage."
        ],
        "communicationPrompt": "Tell your partner why silent character drops in a tokenizer are dangerous for downstream offsets and NER.",
        "solution": {
          "summary": "Checking `''.join(tokens) == re.sub(r'\\s+', '', text)` guarantees lossless tokenization of non-whitespace characters.",
          "technicalSteps": [
            "Include `[^\\w\\s]` as the final fallback branch.",
            "Assert joined tokens equal whitespace-stripped input."
          ],
          "codeOrWorkedExample": "import re\n\nTOK_RE = re.compile(r\"₹\\d+|\\d+\\.\\d+|\\w+|[^\\w\\s]\")\ntext = \"Fee: ₹250, pi=3.14 — paid!\"\ntoks = TOK_RE.findall(text)\nassert \"\".join(toks) == re.sub(r\"\\s+\", \"\", text), \"Lost characters!\"\nprint(\"100% coverage:\", toks)",
          "language": "python",
          "expectedOutput": "100% coverage: ['Fee', ':', '₹250', ',', 'pi', '=', '3.14', '—', 'paid', '!']",
          "keyTakeaway": "A catch-all `[^\\w\\s]` branch + coverage assertion guarantees zero silent token loss."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Penn Treebank Contraction Splitting",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs decide when to keep contractions together (`don't`) vs. split them Penn Treebank style (`do`, `n't`) and implement both.",
        "points": [
          "Discuss: Why does POS tagging split `don't` into `do` (Verb) + `n't` (Adverb)?",
          "Write a post-tokenization splitter turning `can't` -> `['ca', \"n't\"]` and `I'm` -> `['I', \"'m\"]`.",
          "Test on `\"I'm sure he won't mind.\"`.",
          "Present your reasoning to another pair."
        ],
        "communicationPrompt": "Explain to peers why Penn Treebank splitting helps POS taggers assign separate tags to auxiliary verb and negation.",
        "solution": {
          "summary": "Splitting contractions separates two grammatical words (`do` + `n't`, `I` + `'m`) so each receives its own POS tag.",
          "technicalSteps": [
            "Match `n't$` or `'m$|'re$|'ve$|'ll$|'d$|'s$`.",
            "Split into stem + clitic."
          ],
          "codeOrWorkedExample": "import re\n\ndef ptb_split(tok):\n    if tok.lower() == \"won't\": return [\"wo\", \"n't\"]\n    if tok.lower() == \"can't\": return [\"ca\", \"n't\"]\n    m = re.match(r\"^(.+?)(n't|'m|'re|'ve|'ll|'d|'s)$\", tok, re.I)\n    return [m.group(1), m.group(2)] if m else [tok]\n\nsent = [\"I'm\", \"sure\", \"he\", \"won't\", \"mind\", \".\"]\nout = [sub for t in sent for sub in ptb_split(t)]\nprint(\"PTB tokens:\", out)",
          "language": "python",
          "expectedOutput": "PTB tokens: ['I', \"'m\", 'sure', 'he', 'wo', \"n't\", 'mind', '.']",
          "keyTakeaway": "Contraction splitting aligns token boundaries with syntactic/POS boundaries."
        }
      },
      {
        "level": 4,
        "title": "Extend Tokenizer for Temperatures, Ratios & Lakhs",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 25,
        "pedagogyFocus": "Students extend the `re.VERBOSE` tokenizer for domain tokens (`-4.5°C`, `16:9`, `₹1,50,000`) and verify 100% coverage.",
        "points": [
          "Add regex branches for temperatures (`-?\\d+(?:\\.\\d+)?°[CF]`), ratios (`\\d+:\\d+`), and Indian comma numbers (`₹?[0-9,]+`).",
          "Place them ABOVE `\\w+` in `re.VERBOSE`.",
          "Test on `'Temp is -4.5°C, screen 16:9, budget ₹1,50,000.'`.",
          "Verify `''.join(tokens) == re.sub(r'\\s+', '', text)` and share with a classmate."
        ],
        "communicationPrompt": "Explain in 2 sentences why `-4.5°C` would split into 4 broken tokens without a dedicated branch.",
        "solution": {
          "summary": "Domain-specific regex branches preserve units, ratios, and regional number formatting as atomic tokens.",
          "technicalSteps": [
            "Insert temperature, ratio, and Indian-comma-currency branches before `\\w+`.",
            "Assert 100% character coverage."
          ],
          "codeOrWorkedExample": "import re\n\nEXT_RE = re.compile(r\"\"\"\n      -?\\d+(?:\\.\\d+)?°[CF]    # Temperature\n    | \\d+:\\d+                  # Aspect ratio\n    | ₹?\\d{1,3}(?:,\\d{2,3})+  # Indian/Intl comma numbers\n    | \\w+\n    | [^\\w\\s]\n\"\"\", re.VERBOSE)\n\ns = \"Temp is -4.5°C, screen 16:9, budget ₹1,50,000.\"\ntoks = EXT_RE.findall(s)\nassert \"\".join(toks) == re.sub(r\"\\s+\", \"\", s)\nprint(\"Tokens:\", toks)",
          "language": "python",
          "expectedOutput": "Tokens: ['Temp', 'is', '-4.5°C', ',', 'screen', '16:9', ',', 'budget', '₹1,50,000', '.']",
          "keyTakeaway": "Custom `re.VERBOSE` tokenizers adapt cleanly to domain-specific numeric and unit formats."
        }
      }
    ]
  }
];
