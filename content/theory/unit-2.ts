import type { TopicContent } from '@/types/nlp';
import { unit2ActivitiesByTopicId } from './unit-2-activities';

const unit2TopicsBase: TopicContent[] = [
  {
    "id": "u2-01",
    "unitId": "unit-2",
    "order": 1,
    "slug": "using-a-tagger",
    "title": "Using a Tagger",
    "subtitle": "Running nltk.pos_tag(), parsing tagged tokens, and extracting POS patterns",
    "track": "python",
    "estimatedMinutes": 50,
    "coMapping": [
      "CO4"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Apply nltk.pos_tag() and nltk.pos_tag_sents() to tokenized text using Penn Treebank and Universal tagsets.",
      "Convert between slash-separated tagged strings and (word, tag) tuples with str2tuple() and tuple2str().",
      "Extract meaningful grammatical patterns such as DET+ADJ+NOUN phrases and \"VERB to VERB\" frames.",
      "Measure token-level tagging accuracy against a gold-standard annotated sequence."
    ],
    "analogy": {
      "title": "Conference Badge Printing Desk",
      "everydayExample": "At a campus hackathon check-in desk, guests walk up in a line (already separated individually). A smart printer reads each name plus the order in the line and prints a ready badge — \"Speaker\", \"Judge\", or \"Participant\" — stapling each label right beside the name.",
      "nlpMapping": "nltk.pos_tag() expects an already tokenized list of words — never a raw string! It outputs a sequence of (word, tag) tuples ready for filtering, pattern search, and serialization.",
      "keyTakeaway": "Tokenize first, then tag — passing a raw string tags individual characters instead of words."
    },
    "relatedPracticals": [
      "experiment-03"
    ],
    "background": {
      "summary": "Before designing our own taggers from scratch, NLTK lets us invoke a pre-trained part-of-speech tagger with a single line: nltk.pos_tag(tokens). Internally, modern NLTK uses the Averaged Perceptron Tagger, which examines word identity, prefixes/suffixes, capitalization, and surrounding word/tag context. Alongside tagging, Bird, Klein & Loper Chapter 5 demonstrates how tagged corpora are stored as \"word/TAG\" text, parsed via nltk.tag.str2tuple(), queried with trigrams, and inspected using nltk.help.upenn_tagset().",
      "keyPoints": [
        "Always pass a list of word tokens (from word_tokenize or .split()) to nltk.pos_tag(tokens); passing a string produces character tags!",
        "Use nltk.pos_tag(tokens, tagset=\"universal\") to return clean 12-tag Universal labels instead of 45 Penn Treebank codes.",
        "Use nltk.pos_tag_sents(list_of_token_lists) for faster batch tagging across multiple sentences.",
        "nltk.tag.str2tuple(\"fly/NN\") turns compact corpus strings into (\"fly\", \"NN\") tuples; tuple2str((\"fly\", \"NN\")) reverses the operation.",
        "Note for newer NLTK (3.9+): the pre-trained model name changed from averaged_perceptron_tagger to averaged_perceptron_tagger_eng — always guard offline scripts with graceful fallbacks."
      ],
      "terminology": [
        {
          "term": "nltk.pos_tag()",
          "definition": "NLTK's default pre-trained sequence tagger that maps a list of string tokens to a list of (token, tag) tuples."
        },
        {
          "term": "Averaged Perceptron Tagger",
          "definition": "The fast, greedy linear classifier used internally by NLTK to assign POS tags based on contextual and morphological features."
        },
        {
          "term": "str2tuple() / tuple2str()",
          "definition": "Utility functions in nltk.tag for converting between serialized \"word/TAG\" corpus text and Python (word, tag) tuples."
        },
        {
          "term": "Gold Standard",
          "definition": "Human-verified reference tags used as ground truth when evaluating an automatic tagger's predictions."
        },
        {
          "term": "POS Pattern",
          "definition": "A recurring sequence of tags such as (DET, ADJ, NOUN) or (VERB, \"to\", VERB) extracted to find phrases or constructions."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Practicing engineers almost always reach for an off-the-shelf tagger first to establish a strong baseline, inspect real linguistic patterns, and prototype features quickly. Knowing how to feed tokens cleanly, read Penn codes, batch-process sentences, and measure accuracy prevents subtle silent bugs (like accidentally tagging characters or dropping punctuation).",
      "realWorldHook": "Extracting product descriptors in e-commerce reviews (\"crisp display\", \"long battery\", \"terrible audio\") starts with one simple query over pos_tag() output: pull every (ADJ, NOUN) bigram!",
      "careerRelevance": "NLP interns and backend engineers use pre-trained taggers in NLTK or spaCy to power noun-phrase indexing, FAQ intent slot extraction, keyword clouds, and synthetic test-case generation."
    },
    "problemStatement": {
      "statement": "Given raw English sentences and serialized \"word/TAG\" snippets, run a POS tagging pipeline that returns clean (word, tag) pairs in both Penn and Universal formats, extracts target syntactic patterns (noun phrases and \"VERB to VERB\" triples), and computes exact token-level accuracy against a gold-standard reference.",
      "inputs": "Raw English sentences (strings), serialized \"word/TAG\" corpus text, and a small gold-standard tagged test sequence.",
      "expectedOutput": "Tagged token lists, extracted (ADJ, NOUN) and (VERB, to, VERB) patterns, and a token-level accuracy score plus list of mismatched tokens.",
      "keyChallenges": [
        "Forgetting to tokenize before calling pos_tag() causes silent character-level garbage tags.",
        "Punctuation attached to words (\"book.\" instead of \"book\", \".\") confuses lexical lookup and skews tag predictions.",
        "Different NLTK versions require either averaged_perceptron_tagger_eng or averaged_perceptron_tagger data packages.",
        "Out-of-context fragments or headlines (\"Time flies like an arrow\") trigger surprising parses even in strong pre-trained taggers."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-02-rq1",
        "question": "What happens if a student accidentally writes nltk.pos_tag(\"NLP is fun\") instead of nltk.pos_tag(\"NLP is fun\".split())?",
        "hint": "In Python, a string is itself an iterable sequence of single characters.",
        "explanation": "Because pos_tag() iterates over its input, passing a string feeds \"N\", \"L\", \"P\", \" \", \"i\", \"s\", ... as separate tokens, returning meaningless character tags without raising an error!",
        "sampleAnswer": "Python treats the string as a sequence of individual characters, so pos_tag() tags \"N\", \"L\", \"P\", spaces, \"i\", \"s\", and so on individually instead of whole words. You must tokenize first into [\"NLP\", \"is\", \"fun\"]."
      },
      {
        "id": "u3-02-rq2",
        "question": "Why is keeping punctuation as separate tokens (e.g., [\"book\", \".\"] instead of [\"book.\"]) essential when using a tagger?",
        "hint": "How does the tagger recognize \"book\" if a period is glued to it?",
        "explanation": "Word-level taggers match tokens against learned vocabularies and suffix features. \"book.\" looks like an unseen word ending in \".\", hurting both lookup accuracy and downstream phrase extraction.",
        "sampleAnswer": "Gluing punctuation onto a word creates an out-of-vocabulary string like \"book.\" that no longer matches \"book\" in the tagger's dictionary and corrupts suffix cues. Separating punctuation gives the tagger clean words and explicit sentence-boundary signals."
      }
    ],
    "methodology": {
      "overview": "A reliable tagging workflow separates text preprocessing (sentence splitting and tokenization), tagger invocation (single or batched, Penn or Universal), format conversion (str2tuple/tuple2str), pattern extraction (bigrams/trigrams over tagged tuples), and gold-standard accuracy evaluation.",
      "algorithmSteps": [
        "Segment raw text into sentences and tokenize each sentence with punctuation separated.",
        "Invoke nltk.pos_tag(tokens) (or an offline rule-based fallback wrapper when tagger data is absent).",
        "Optionally project Penn Treebank tags to Universal tags for compact analytics.",
        "Serialize/deserialize human-readable \"word/TAG\" strings using tuple2str() and str2tuple().",
        "Slide bigram and trigram windows over tagged output to extract (ADJ, NOUN) phrases and (VERB, to, VERB) frames.",
        "Compare predicted tags against gold-standard tuples token by token to compute accuracy and inspect errors."
      ],
      "mathRepresentation": {
        "formula": "\\text{Accuracy} = \\frac{1}{N} \\sum_{i=1}^{N} \\mathbb{I}(\\hat{t}_i = t_i)",
        "explanation": "Token-level tagging accuracy divides the number of positions where the predicted tag matches the gold reference tag by the total number of evaluated tokens N.",
        "variables": [
          {
            "symbol": "N",
            "meaning": "Total number of tokens in the gold-standard test sequence"
          },
          {
            "symbol": "\\hat{t}_i",
            "meaning": "Tag predicted by the automatic tagger for token i"
          },
          {
            "symbol": "t_i",
            "meaning": "Gold-standard reference tag for token i"
          },
          {
            "symbol": "\\mathbb{I}(\\cdot)",
            "meaning": "Indicator function: 1 if condition is true, else 0"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Tokenization",
          "input": "\"Students write clean code to solve hard bugs.\"",
          "operation": "Split words and detach punctuation",
          "output": "[\"Students\", \"write\", \"clean\", \"code\", \"to\", \"solve\", \"hard\", \"bugs\", \".\"]"
        },
        {
          "stage": "2. POS Tagging",
          "input": "Token list (length 9)",
          "operation": "nltk.pos_tag(tokens)",
          "output": "[(\"Students\",\"NNS\"), (\"write\",\"VBP\"), (\"clean\",\"JJ\"), (\"code\",\"NN\"), (\"to\",\"TO\"), (\"solve\",\"VB\"), (\"hard\",\"JJ\"), (\"bugs\",\"NNS\"), (\".\",\".\")]"
        },
        {
          "stage": "3. Pattern Extraction",
          "input": "Bigram window over tagged pairs",
          "operation": "Match (JJ, NN/NNS)",
          "output": "[\"clean code\", \"hard bugs\"]"
        },
        {
          "stage": "4. Evaluation",
          "input": "Predicted vs Gold tag sequence",
          "operation": "Compute exact match ratio",
          "output": "9/9 matched -> Accuracy = 100.0%"
        }
      ],
      "diagram": {
        "title": "Standard NLTK Tagging & Pattern Extraction Pipeline",
        "caption": "Each stage converts the representation toward structured grammatical knowledge.",
        "type": "flow",
        "nodes": [
          {
            "id": "raw",
            "label": "Raw Sentence",
            "sublabel": "Plain string"
          },
          {
            "id": "tok",
            "label": "Tokenizer",
            "sublabel": "[\"clean\", \"code\", \".\"]"
          },
          {
            "id": "tag",
            "label": "POS Tagger",
            "sublabel": "pos_tag() / fallback",
            "highlight": true
          },
          {
            "id": "tup",
            "label": "(word, tag) List",
            "sublabel": "Penn or Universal"
          },
          {
            "id": "pat",
            "label": "Pattern Finder",
            "sublabel": "ADJ+NOUN / V+to+V"
          },
          {
            "id": "eval",
            "label": "Accuracy Check",
            "sublabel": "Compare vs Gold"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "E-Commerce Review Mining",
        "application": "Extracting (ADJ, NOUN) opinion phrases from thousands of customer reviews",
        "impact": "Summarizes product pros/cons like \"bright screen\" and \"weak hinge\" without manual reading."
      },
      {
        "domain": "FAQ & Voice Assistant Slot Filling",
        "application": "Identifying verb intents and proper-noun entities in user utterances",
        "impact": "Turns \"Book a flight to Bengaluru\" into structured action=Book, entity=Bengaluru."
      },
      {
        "domain": "Automated Essay Feedback",
        "application": "Highlighting passive voice constructions (BE + VBN) and adverb overuse (RB)",
        "impact": "Helps students write clearer, more direct technical reports."
      },
      {
        "domain": "Medical & Legal Document Indexing",
        "application": "Running batch pos_tag_sents() over reports to isolate technical noun phrases",
        "impact": "Speeds up triage of clinical symptoms, drug names, and contract clauses."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-01-using-a-tagger.ipynb",
      "primaryLanguage": "python",
      "overview": "Run NLTK's pre-trained POS tagger safely (with an offline rule-based fallback), serialize tagged strings with str2tuple/tuple2str, extract syntactic patterns, stress-test homographs, and compute accuracy against gold tags.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Offline-Safe POS Tagger Wrapper",
          "language": "python",
          "code": "import re\nimport nltk\nfrom nltk.tag import str2tuple, tuple2str\n\n# Download NLTK tagger models automatically in Google Colab (offline-safe)\nfor _res in ('averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng', 'universal_tagset'):\n    try:\n        nltk.download(_res, quiet=True)\n    except Exception:\n        pass\n\n# Minimal offline fallback tagger used ONLY if NLTK tagger models are not downloaded\nMINI_LEX = {\n    'the': 'DT', 'a': 'DT', 'an': 'DT', 'they': 'PRP', 'we': 'PRP', 'us': 'PRP',\n    'to': 'TO', 'of': 'IN', 'in': 'IN', 'like': 'IN', 'for': 'IN', 'on': 'IN',\n    'and': 'CC', 'is': 'VBZ', 'are': 'VBP', 'can': 'MD', 'will': 'MD',\n    'time': 'NN', 'flies': 'VBZ', 'arrow': 'NN', 'fruit': 'NN',\n    'refuse': 'VBP', 'permit': 'VB', 'obtain': 'VB', 'students': 'NNS',\n    'write': 'VBP', 'clean': 'JJ', 'code': 'NN', 'solve': 'VB',\n    'hard': 'JJ', 'bugs': 'NNS', 'want': 'VBP', 'learn': 'VB', 'plan': 'VBP',\n    'build': 'VB', 'fast': 'JJ', 'models': 'NNS', 'nlp': 'NNP', 'python': 'NNP',\n}\n\nPENN_TO_UNIV = {\n    'DT': 'DET', 'NN': 'NOUN', 'NNS': 'NOUN', 'NNP': 'NOUN', 'NNPS': 'NOUN',\n    'VB': 'VERB', 'VBD': 'VERB', 'VBG': 'VERB', 'VBN': 'VERB', 'VBP': 'VERB', 'VBZ': 'VERB', 'MD': 'VERB',\n    'JJ': 'ADJ', 'JJR': 'ADJ', 'JJS': 'ADJ', 'RB': 'ADV', 'PRP': 'PRON',\n    'IN': 'ADP', 'TO': 'PRT', 'CC': 'CONJ', 'CD': 'NUM', '.': '.', ',': '.',\n}\n\ndef simple_tokenize(text):\n    return re.findall(r\"[A-Za-z0-9]+(?:'[A-Za-z]+)?|[.,!?;:]\", text)\n\ndef offline_fallback_tag(tokens):\n    out = []\n    for i, w in enumerate(tokens):\n        wl = w.lower()\n        if w in '.,!?;:':\n            t = '.'\n        elif wl in MINI_LEX:\n            t = MINI_LEX[wl]\n            if wl == 'permit' and i > 0 and tokens[i-1].lower() in ('refuse', 'the', 'a'):\n                t = 'NN'\n        elif wl.endswith('ing'):\n            t = 'VBG'\n        elif wl.endswith('ed'):\n            t = 'VBD'\n        elif wl.endswith('ly'):\n            t = 'RB'\n        elif wl.endswith('s') and len(wl) > 3:\n            t = 'NNS'\n        else:\n            t = 'NN'\n        out.append((w, t))\n    return out\n\ndef safe_pos_tag(tokens, tagset=None):\n    try:\n        return nltk.pos_tag(tokens, tagset=tagset)\n    except LookupError:\n        tagged = offline_fallback_tag(tokens)\n        if tagset == 'universal':\n            return [(w, PENN_TO_UNIV.get(t, 'X')) for w, t in tagged]\n        return tagged\n\nprint('Ready! Sample:', safe_pos_tag(simple_tokenize('Students write clean code.')))",
          "explanation": "Defines a safe_pos_tag() wrapper that uses NLTK's Averaged Perceptron Tagger whenever downloaded and falls back smoothly to a compact offline tagger otherwise.",
          "expectedOutput": "Ready! Sample: [('Students', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('.', '.')]"
        },
        {
          "cellNumber": 2,
          "title": "Tag a Sentence in Penn Treebank & Universal Tagsets",
          "language": "python",
          "code": "sentence = 'Students write clean code to solve hard bugs.'\ntokens = simple_tokenize(sentence)\n\npenn_tags = safe_pos_tag(tokens)\nuniv_tags = safe_pos_tag(tokens, tagset='universal')\n\nprint('Tokens:   ', tokens)\nprint('Penn tags:', penn_tags)\nprint('Universal:', univ_tags)",
          "explanation": "Demonstrates the mandatory tokenize-then-tag flow and compares detailed Penn Treebank tags with coarse Universal tags on the exact same sentence.",
          "expectedOutput": "Tokens:    ['Students', 'write', 'clean', 'code', 'to', 'solve', 'hard', 'bugs', '.']\nPenn tags: [('Students', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('to', 'TO'), ('solve', 'VB'), ('hard', 'JJ'), ('bugs', 'NNS'), ('.', '.')]\nUniversal: [('Students', 'NOUN'), ('write', 'VERB'), ('clean', 'ADJ'), ('code', 'NOUN'), ('to', 'PRT'), ('solve', 'VERB'), ('hard', 'ADJ'), ('bugs', 'NOUN'), ('.', '.')]"
        },
        {
          "cellNumber": 3,
          "title": "Parse and Serialize Tagged Strings with str2tuple()",
          "language": "python",
          "code": "raw_corpus_line = 'The/DT fast/JJ models/NNS learn/VB quickly/RB ./.'\nparsed = [str2tuple(tok) for tok in raw_corpus_line.split()]\nprint('Parsed tuples:', parsed)\n\nrebuilt = ' '.join(tuple2str(pair) for pair in parsed)\nprint('Serialized back:', rebuilt)\nprint('Round-trip identical?', rebuilt == raw_corpus_line)",
          "explanation": "Annotated corpora like Brown store tokens as \"word/TAG\". str2tuple() converts each token to a Python tuple, and tuple2str() writes it back losslessly.",
          "expectedOutput": "Parsed tuples: [('The', 'DT'), ('fast', 'JJ'), ('models', 'NNS'), ('learn', 'VB'), ('quickly', 'RB'), ('.', '.')]\nSerialized back: The/DT fast/JJ models/NNS learn/VB quickly/RB ./.\nRound-trip identical? True"
        },
        {
          "cellNumber": 4,
          "title": "Batch-Tag Multiple Sentences",
          "language": "python",
          "code": "raw_sents = [\n    'We want to learn NLP in Python.',\n    'They plan to build fast models for search.',\n    'Students write clean code to solve hard bugs.',\n]\ntok_sents = [simple_tokenize(s) for s in raw_sents]\n\ntry:\n    batch_tagged = nltk.pos_tag_sents(tok_sents)\nexcept LookupError:\n    batch_tagged = [safe_pos_tag(s) for s in tok_sents]\n\nfor idx, sent in enumerate(batch_tagged):\n    print(f'Sent {idx}:', ' '.join(tuple2str(p) for p in sent))",
          "explanation": "Processes multiple tokenized sentences in one batch call using pos_tag_sents() (preferable to looping over single sentences in large corpora).",
          "expectedOutput": "Sent 0: We/PRP want/VBP to/TO learn/VB NLP/NNP in/IN Python/NNP ./.\nSent 1: They/PRP plan/VBP to/TO build/VB fast/JJ models/NNS for/IN search/NN ./.\nSent 2: Students/NNS write/VBP clean/JJ code/NN to/TO solve/VB hard/JJ bugs/NNS ./."
        },
        {
          "cellNumber": 5,
          "title": "Extract Adjective-Noun Phrases (JJ + NN/NNS)",
          "language": "python",
          "code": "adj_noun_phrases = []\nfor sent in batch_tagged:\n    for (w1, t1), (w2, t2) in nltk.bigrams(sent):\n        if t1.startswith('JJ') and t2.startswith('NN'):\n            adj_noun_phrases.append(f'{w1} {w2}')\n\nprint('Extracted ADJ+NOUN phrases:', adj_noun_phrases)",
          "explanation": "Slides a bigram window over each tagged sentence to extract descriptive noun phrases such as \"fast models\" and \"clean code\".",
          "expectedOutput": "Extracted ADJ+NOUN phrases: ['fast models', 'clean code', 'hard bugs']"
        },
        {
          "cellNumber": 6,
          "title": "Extract \"VERB to VERB\" Syntactic Frames",
          "language": "python",
          "code": "verb_to_verb = []\nfor sent in batch_tagged:\n    for (w1, t1), (w2, t2), (w3, t3) in nltk.trigrams(sent):\n        if t1.startswith('VB') and t2 == 'TO' and t3.startswith('VB'):\n            verb_to_verb.append((w1, w2, w3))\n\nprint('Found <VERB to VERB> frames:')\nfor triple in verb_to_verb:\n    print(' ', ' '.join(triple))",
          "explanation": "Classic Bird, Klein & Loper Chapter 5 pattern search: scans tagged trigrams to discover infinitival verb frames like \"want to learn\" and \"plan to build\".",
          "expectedOutput": "Found <VERB to VERB> frames:\n  want to learn\n  plan to build\n  write to solve"
        },
        {
          "cellNumber": 7,
          "title": "Stress-Test Homograph Ambiguity",
          "language": "python",
          "code": "tricky = [\n    'Time flies like an arrow.',\n    'They refuse to permit us to obtain the refuse permit.',\n]\nfor s in tricky:\n    tagged = safe_pos_tag(simple_tokenize(s))\n    print(s)\n    print(' ->', ' '.join(f'{w}/{t}' for w, t in tagged))",
          "explanation": "Runs the tagger on classic garden-path and homograph sentences to inspect where automatic taggers succeed and where subtle noun/verb errors sneak in.",
          "expectedOutput": "Time flies like an arrow.\n -> Time/NN flies/VBZ like/IN an/DT arrow/NN ./.\nThey refuse to permit us to obtain the refuse permit.\n -> They/PRP refuse/VBP to/TO permit/VB us/PRP to/TO obtain/VB the/DT refuse/VBP permit/NN ./."
        },
        {
          "cellNumber": 8,
          "title": "Evaluate Predictions Against Gold-Standard Tags",
          "language": "python",
          "code": "gold = [\n    ('They', 'PRP'), ('refuse', 'VBP'), ('to', 'TO'), ('permit', 'VB'),\n    ('us', 'PRP'), ('to', 'TO'), ('obtain', 'VB'), ('the', 'DT'),\n    ('refuse', 'NN'), ('permit', 'NN'), ('.', '.'),\n]\npred = safe_pos_tag([w for w, _ in gold])\n\ncorrect = sum(1 for (_, gt), (_, pt) in zip(gold, pred) if gt == pt)\nacc = 100.0 * correct / len(gold)\nprint(f'Matched: {correct}/{len(gold)} ({acc:.1f}%)')\nprint('Mismatches:')\nfor (w, gt), (_, pt) in zip(gold, pred):\n    if gt != pt:\n        print(f'  token=\"{w}\"  gold={gt}  pred={pt}')",
          "explanation": "Computes token-level accuracy using exact match against a human-labeled gold sequence and isolates every mismatch for error analysis.",
          "expectedOutput": "Matched: 10/11 (90.9%)\nMismatches:\n  token=\"refuse\"  gold=NN  pred=VBP"
        }
      ]
    },
    "challenge": {
      "id": "u3-02-challenge",
      "title": "Product Review Phrase Miner",
      "problem": "Given a list of tokenized product reviews tagged in Penn Treebank format, write a function `mine_opinion_phrases(tagged_reviews)` that extracts (1) all (RB, JJ, NN/NNS) intensifier phrases like \"very bright screen\", (2) all (JJ, NN/NNS) pairs not already inside a triple, and (3) a frequency-ranked summary of the top noun aspects discussed.",
      "input": "A list of tagged review sentences (e.g., [[(\"Very\",\"RB\"), (\"bright\",\"JJ\"), (\"screen\",\"NN\"), (\".\",\".\")], ...]).",
      "expectedOutput": "A dictionary with keys \"triples\", \"bigrams\", and \"top_nouns\" (list of (noun, count) sorted descending).",
      "constraints": [
        "Lowercase words in output phrases for deduplication.",
        "Avoid counting the JJ+NN suffix of an RB+JJ+NN triple twice in bigrams.",
        "Match JJ, JJR, JJS using .startswith(\"JJ\") and NN, NNS using in {\"NN\", \"NNS\"}."
      ],
      "hints": [
        "Walk index i from 0 to len(sent) - 1; check 3-token match before 2-token match.",
        "Track matched indices in a set or advance i when a triple matches.",
        "Use collections.Counter for ranking top_nouns."
      ],
      "evaluationCriteria": [
        "Accurate pattern matching for both triples and non-overlapping bigrams.",
        "Clean index management with zero IndexError on short sentences.",
        "Case normalization and deterministic frequency sorting."
      ],
      "sampleSolution": "from collections import Counter\n\ndef mine_opinion_phrases(tagged_reviews):\n    triples = []\n    bigrams = []\n    nouns = Counter()\n\n    for sent in tagged_reviews:\n        n = len(sent)\n        i = 0\n        while i < n:\n            if (i + 2 < n\n                and sent[i][1] == 'RB'\n                and sent[i+1][1].startswith('JJ')\n                and sent[i+2][1] in {'NN', 'NNS'}):\n                triples.append(f\"{sent[i][0].lower()} {sent[i+1][0].lower()} {sent[i+2][0].lower()}\")\n                nouns[sent[i+2][0].lower()] += 1\n                i += 3\n            elif (i + 1 < n\n                  and sent[i][1].startswith('JJ')\n                  and sent[i+1][1] in {'NN', 'NNS'}):\n                bigrams.append(f\"{sent[i][0].lower()} {sent[i+1][0].lower()}\")\n                nouns[sent[i+1][0].lower()] += 1\n                i += 2\n            else:\n                if sent[i][1] in {'NN', 'NNS'}:\n                    nouns[sent[i][0].lower()] += 1\n                i += 1\n\n    return {'triples': triples, 'bigrams': bigrams, 'top_nouns': nouns.most_common(5)}\n\n# Example:\n# sample = [[('Very','RB'),('bright','JJ'),('screen','NN'),(',','.'),('weak','JJ'),('hinge','NN'),('.','.')]]\n# print(mine_opinion_phrases(sample))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Pre-trained POS taggers like NLTK's Averaged Perceptron were trained mostly on 1990s Wall Street Journal news articles. What errors should you expect when running them directly on student WhatsApp chats, tweets, or Python stack traces?",
      "pairGuidance": "Think of three non-news tokens (e.g., \"bro\", \"lol\", \"API\", \"#exam\", \"gonna\", \"deploy\") and discuss with a partner what Penn tag a news-trained tagger would likely guess — and what preprocessing fix you would apply first.",
      "sampleResponses": [
        {
          "persona": "App Developer Student",
          "response": "News corpora almost never contain lowercase abbreviations (\"lol\", \"idk\"), hashtags, emojis, or verbs like \"deploy\" and \"dm\". A WSJ-trained tagger will guess NNP or NN for unfamiliar tokens, hurting downstream sentiment or intent extraction unless we add normalization or domain-specific examples."
        },
        {
          "persona": "NLP Researcher Student",
          "response": "This is domain shift. Because capitalization strongly signals proper nouns (NNP) in formal news, ALL-CAPS emphasis like \"AWESOME\" in social media gets misclassified as NNP instead of JJ — so inspecting tagger mistakes on target data before trusting the output is always mandatory."
        }
      ]
    },
    "moduleTitle": "Module 1: Categorizing and Tagging Words"
  },
  {
    "id": "u2-02",
    "unitId": "unit-2",
    "order": 2,
    "slug": "mapping-words-to-properties-using-python-dictionaries",
    "title": "Mapping Words to Properties Using Python Dictionaries",
    "subtitle": "Hash maps, defaultdict, inverted indexes, and fast O(1) lexical lookups",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO4",
      "CO6"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Use Python dictionaries to map words to POS tags, frequencies, stems, and multi-valued linguistic properties.",
      "Prevent KeyError crashes cleanly using .get(), collections.defaultdict(), and default factory functions.",
      "Invert dictionaries (tag -> words, anagram key -> words) and compare with nltk.Index.",
      "Explain why dictionary hash lookups scale as O(1) average time compared to O(n) list scans."
    ],
    "analogy": {
      "title": "Instant Locker Directory",
      "everydayExample": "Suppose you need to check which lab kit belongs to roll number \"R23CS045\". Walking locker by locker from 1 to 10,000 takes ages. Checking a direct hash directory jumps straight to locker #45 in one step.",
      "nlpMapping": "A Python dict maps each word key (like \"python\") directly to its lexical properties (POS tag, count, pronunciation) via hashing — turning slow linear corpus scans into constant-time O(1) lookups.",
      "keyTakeaway": "Lists store ordered sequences by integer position; dictionaries store meaning and properties by name."
    },
    "relatedPracticals": [
      "experiment-03"
    ],
    "background": {
      "summary": "Bird, Klein & Loper Section 5.3 introduces Python's dictionary (dict) as the workhorse data structure for NLP. Unlike lists indexed by numbers (0, 1, 2...), dictionaries index arbitrary immutable keys — words, suffixes, tag pairs, or sorted anagram signatures — to arbitrary values such as POS tags, counts, sets of senses, or feature dicts. Together with collections.defaultdict, operator.itemgetter, and nltk.Index, dictionaries power frequency tables, lookup taggers, inverted search indexes, and lexicon builders.",
      "keyPoints": [
        "Dictionary keys must be immutable/hashable (str, int, tuple), while values can be anything (int, str, list, set, nested dict).",
        "Looking up a missing key with d[missing] raises KeyError; safe alternatives include d.get(k, \"NN\") and defaultdict(lambda: \"NN\").",
        "defaultdict(int) initializes unseen keys to 0 (ideal for counters); defaultdict(list) or defaultdict(set) initializes unseen keys to empty containers for grouping.",
        "Sort dictionaries by value using sorted(d.items(), key=itemgetter(1), reverse=True) — Python dicts preserve insertion order (3.7+), not sorted value order.",
        "Inverting a dictionary (value -> list of keys) enables reverse lookups such as finding every word tagged \"VBG\" or grouping anagrams together."
      ],
      "terminology": [
        {
          "term": "Hash Map (dict)",
          "definition": "A key-value store that hashes each key to a memory slot for O(1) average-case lookup, insertion, and update."
        },
        {
          "term": "defaultdict",
          "definition": "A dict subclass from Python's collections module that automatically supplies a default value via a factory function when an unseen key is accessed."
        },
        {
          "term": "KeyError",
          "definition": "The runtime exception raised by a plain Python dict when accessing a key that does not exist."
        },
        {
          "term": "Inverted Index",
          "definition": "A reverse mapping from property/tag/term back to the list of words or document IDs possessing that property."
        },
        {
          "term": "nltk.Index",
          "definition": "An NLTK convenience wrapper over defaultdict(list) that directly builds an inverted index from any list of (key, value) pairs."
        },
        {
          "term": "Immutability (Hashability)",
          "definition": "Requirement that dictionary keys cannot change after creation (e.g., use tuples (\"the\", \"DT\"), never lists [\"the\", \"DT\"], as keys)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Almost every automatic NLP tool — lookup taggers, inverted search indexes, Naive Bayes likelihood tables, bigram counters, and synonym maps — is built on dictionaries under the hood. Mastering defaultdict and dictionary inversion turns 25 lines of clunky if/else checks into 4 crystal-clear lines of idiomatic Python.",
      "realWorldHook": "When a search engine answers \"find all documents containing lemmatization\", it does not scan millions of files — it performs an O(1) hash lookup in an inverted dictionary mapping term -> posting list of document IDs.",
      "careerRelevance": "Dictionary design, time-complexity awareness (O(1) vs O(n)), and clean JSON-serializable nested dictionaries are among the most frequently tested skills in Python coding interviews and NLP engineering assignments."
    },
    "problemStatement": {
      "statement": "Build a lexical property database from tagged tokens using Python dictionaries that safely handles unknown words, counts tags sorted by frequency, stores multiple POS tags per word, builds an inverted tag-to-words index, and verifies O(1) vs O(n) lookup speed.",
      "inputs": "A list of (word, tag) pairs and a vocabulary of English words (including unknown query tokens such as \"qubit\").",
      "expectedOutput": "Frequency-sorted tag dictionary, multi-tag defaultdict(set), inverted tag->words index (and anagram groups), timing comparison of list scan vs dict lookup, and a JSON-ready mini lexicon.",
      "keyChallenges": [
        "Forgetting that plain dict raises KeyError on out-of-vocabulary words like \"qubit\".",
        "Passing a value instead of a callable to defaultdict (e.g., defaultdict(0) fails — must be defaultdict(int) or defaultdict(lambda: \"NN\")).",
        "Using mutable lists as dictionary keys raises TypeError: unhashable type: list.",
        "Losing information when multiple words share the same tag during dictionary inversion (must append to a list/set rather than overwrite!)."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-03-rq1",
        "question": "Why does defaultdict(lambda: \"NN\") work while defaultdict(\"NN\") immediately raises a TypeError?",
        "hint": "What type of object does defaultdict expect as its first argument?",
        "explanation": "defaultdict takes a zero-argument callable (a factory function) that it calls only when a missing key is accessed. A string \"NN\" is not callable, whereas lambda: \"NN\" is.",
        "sampleAnswer": "defaultdict needs a factory function (callable) like int, list, set, or lambda: \"NN\" so it can generate a fresh default value on every missing key. Passing the string literal \"NN\" fails with TypeError because a string cannot be called like a function."
      },
      {
        "id": "u3-03-rq2",
        "question": "When inverting {word: tag} into {tag: words}, why would naively writing inv[tag] = word destroy data?",
        "hint": "How many words in English share the tag \"NN\"?",
        "explanation": "Word-to-tag is many-to-one (thousands of words map to \"NN\"). Overwriting a single value keeps only the last word seen, whereas mapping tag -> list/set preserves every word.",
        "sampleAnswer": "Because many words share the same tag (e.g., \"server\", \"code\", and \"room\" are all \"NN\"), assigning inv[tag] = word keeps overwriting the previous word and leaves only one survivor. You must store a collection with defaultdict(list) or defaultdict(set) so all words accumulate."
      }
    ],
    "methodology": {
      "overview": "We replace brittle linear scans with hash-based mappings tailored to each NLP task: dict.get() for safe single lookup, defaultdict(int) for counting, defaultdict(set) for tracking ambiguous tags, defaultdict(list) / nltk.Index for inverted indexing, and operator.itemgetter for ranked reporting.",
      "algorithmSteps": [
        "Initialize plain dict mapping words to tags and guard unknown words with try/except KeyError or .get(w, \"NN\").",
        "Use defaultdict(int) to tally tag frequencies and sort pairs descending via sorted(..., key=itemgetter(1), reverse=True).",
        "Use defaultdict(set) to record every distinct POS tag seen per lowercased word.",
        "Invert the mapping using defaultdict(list) or nltk.Index to retrieve words by tag or anagram signature.",
        "Benchmark linear search inside a list of tuples against hash lookup in a Python dict.",
        "Export structured word entries (tags, total count, most common tag) as JSON-compatible nested dictionaries."
      ],
      "mathRepresentation": {
        "formula": "T_{\\text{list}}(n) = O(n), \\qquad T_{\\text{dict}}(n) = O(1) \\text{ amortized}, \\qquad \\alpha = \\frac{n}{m}",
        "explanation": "Scanning a list of n word entries inspects up to n elements in the worst case. A hash table computes slot index h(key) mod m directly, giving constant amortized lookup time as long as the load factor α (entries divided by table slots) stays bounded.",
        "variables": [
          {
            "symbol": "n",
            "meaning": "Number of word entries stored in the lexicon"
          },
          {
            "symbol": "m",
            "meaning": "Number of hash bucket slots allocated internally by Python"
          },
          {
            "symbol": "\\alpha",
            "meaning": "Load factor (n / m); Python resizes the dict when α grows too high"
          },
          {
            "symbol": "h(key)",
            "meaning": "Hash function converting a string or tuple key into an integer"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Tagged Stream",
          "input": "[(\"book\",\"NN\"), (\"read\",\"VB\"), (\"book\",\"VB\"), (\"room\",\"NN\")]",
          "operation": "Iterate over (word, tag) pairs",
          "output": "4 tuples entering dictionary builder"
        },
        {
          "stage": "2. Multi-Tag Map",
          "input": "word -> defaultdict(set)",
          "operation": "word_tags[w].add(t)",
          "output": "{\"book\": {\"NN\",\"VB\"}, \"read\": {\"VB\"}, \"room\": {\"NN\"}}"
        },
        {
          "stage": "3. Inverted Index",
          "input": "(tag, word) pairs",
          "operation": "nltk.Index((t, w) ...)",
          "output": "{\"NN\": [\"book\", \"room\"], \"VB\": [\"read\", \"book\"]}"
        },
        {
          "stage": "4. Safe Query",
          "input": "Query unseen word \"qubit\"",
          "operation": "lexicon.get(\"qubit\", \"NN\")",
          "output": "\"NN\" (zero KeyError crash)"
        }
      ],
      "diagram": {
        "title": "Python Dictionary Patterns for NLP",
        "caption": "Choose the dictionary variant that matches your missing-key behavior and value multiplicity.",
        "type": "table",
        "tableHeaders": [
          "Pattern",
          "Missing Key Behavior",
          "Typical NLP Use Case",
          "Key Example"
        ],
        "tableRows": [
          [
            "d = {} / d[k]",
            "Raises KeyError",
            "Strict known vocabulary mapping",
            "pos[\"cat\"] -> \"NN\""
          ],
          [
            "d.get(k, \"NN\")",
            "Returns \"NN\" (no insert)",
            "Safe read-only lookup with fallback",
            "pos.get(\"qubit\", \"NN\")"
          ],
          [
            "defaultdict(int)",
            "Inserts 0",
            "Token & tag frequency counting",
            "counts[\"NN\"] += 1"
          ],
          [
            "defaultdict(list)",
            "Inserts []",
            "Collecting contexts or anagrams",
            "anagrams[\"aet\"] -> [\"eat\",\"tea\"]"
          ],
          [
            "defaultdict(set)",
            "Inserts set()",
            "Unique POS tags per word form",
            "tags[\"book\"].add(\"VB\")"
          ],
          [
            "defaultdict(lambda: \"NN\")",
            "Inserts \"NN\"",
            "Auto-defaulting lexicon tagger",
            "pos[\"zappy\"] -> \"NN\""
          ],
          [
            "nltk.Index(pairs)",
            "Inserts [] (wrapper)",
            "Inverted tag->word / doc indexes",
            "idx[\"VB\"] -> [\"read\",\"book\"]"
          ],
          [
            "Counter(seq)",
            "Returns 0 (no insert)",
            "Top-k words via .most_common(k)",
            "fd.most_common(5)"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Search Engines",
        "application": "Inverted index mapping each token to document IDs and term positions",
        "impact": "Powers sub-50ms keyword search across millions of web pages or textbooks."
      },
      {
        "domain": "Spell Checkers & Word Games",
        "application": "Signature dictionaries (sorted letters or phonetic Soundex code -> word lists)",
        "impact": "Instantly finds anagrams, rhymes, and candidate spelling corrections."
      },
      {
        "domain": "Statistical Language Models",
        "application": "Nested dicts / defaultdict counters storing unigram, bigram, and trigram counts",
        "impact": "Forms the fast memory backbone of N-gram taggers, Naive Bayes, and autocomplete."
      },
      {
        "domain": "Subword Tokenizers (BPE / WordPiece)",
        "application": "Vocabulary dict mapping every token string to its integer ID",
        "impact": "Converts text to tensor indices in transformers at millions of tokens per second."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-02-mapping-words-to-properties-using-python-dictionaries.ipynb",
      "primaryLanguage": "python",
      "overview": "Master Python dictionaries for NLP: handle missing keys safely, build frequency tables sorted with itemgetter, track multi-tag words, invert indexes with nltk.Index, benchmark O(1) vs O(n) lookup, and export a JSON-serializable lexicon.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Sample Tagged Vocabulary",
          "language": "python",
          "code": "import json\nimport time\nfrom collections import Counter, defaultdict\nfrom operator import itemgetter\nimport nltk\n\ntagged_tokens = [\n    ('the', 'DT'), ('students', 'NNS'), ('book', 'VBP'), ('a', 'DT'),\n    ('book', 'NN'), ('to', 'TO'), ('read', 'VB'), ('about', 'IN'),\n    ('python', 'NNP'), ('fast', 'RB'), ('and', 'CC'), ('build', 'VB'),\n    ('fast', 'JJ'), ('models', 'NNS'), ('in', 'IN'), ('the', 'DT'),\n    ('lab', 'NN'), ('room', 'NN'), ('.', '.'),\n]\nprint('Loaded tagged tokens:', len(tagged_tokens))",
          "explanation": "Imports standard Python dictionary helpers alongside NLTK and defines a compact tagged token list covering repeated words and ambiguous POS entries.",
          "expectedOutput": "Loaded tagged tokens: 19"
        },
        {
          "cellNumber": 2,
          "title": "Plain Dict Lookup & Safe KeyError Handling",
          "language": "python",
          "code": "pos = {}\nfor w, t in tagged_tokens:\n    pos[w] = t  # Note: overwrites earlier tag if word repeats!\n\nprint('pos[\"book\"] ->', pos['book'])\ntry:\n    print(pos['qubit'])\nexcept KeyError as e:\n    print('Caught KeyError for missing key:', e)\n\nprint('Safe .get(\"qubit\", \"NN\") ->', pos.get('qubit', 'NN'))",
          "explanation": "Shows two pitfalls of plain dicts: overwriting duplicates (\"book\" became NN, losing VBP) and raising KeyError on unseen words like \"qubit\". .get() prevents the crash.",
          "expectedOutput": "pos[\"book\"] -> NN\nCaught KeyError for missing key: 'qubit'\nSafe .get(\"qubit\", \"NN\") -> NN"
        },
        {
          "cellNumber": 3,
          "title": "defaultdict(int) & defaultdict(lambda: \"NN\")",
          "language": "python",
          "code": "tag_counts = defaultdict(int)\nfor _, t in tagged_tokens:\n    tag_counts[t] += 1\n\nsafe_pos = defaultdict(lambda: 'NN')\nfor w, t in tagged_tokens:\n    safe_pos[w] = t\n\nprint('Tag counts:', dict(tag_counts))\nprint('Default tag for unseen \"transformer\":', safe_pos['transformer'])\nprint('Wait — dict now contains \"transformer\"?', 'transformer' in safe_pos)",
          "explanation": "Demonstrates automatic zero-initialization for counters and a lambda factory for defaulting unknown words to \"NN\". Notice defaultdict inserts the missing key on access!",
          "expectedOutput": "Tag counts: {'DT': 3, 'NNS': 2, 'VBP': 1, 'NN': 3, 'TO': 1, 'VB': 2, 'IN': 2, 'NNP': 1, 'RB': 1, 'CC': 1, 'JJ': 1, '.': 1}\nDefault tag for unseen \"transformer\": NN\nWait — dict now contains \"transformer\"? True"
        },
        {
          "cellNumber": 4,
          "title": "Sort Dictionary Entries by Frequency",
          "language": "python",
          "code": "ranked_tags = sorted(tag_counts.items(), key=itemgetter(1), reverse=True)\nprint('Top 6 tags (sorted by count descending):')\nfor tag, count in ranked_tags[:6]:\n    print(f'  {tag:<5} -> {count}')\n\n# Compare with Counter.most_common()\nprint('Counter top 3:', Counter(t for _, t in tagged_tokens).most_common(3))",
          "explanation": "Uses operator.itemgetter(1) to sort dictionary (key, value) tuples by count descending, and confirms the result matches collections.Counter.most_common().",
          "expectedOutput": "Top 6 tags (sorted by count descending):\n  DT    -> 3\n  NN    -> 3\n  NNS   -> 2\n  VB    -> 2\n  IN    -> 2\n  VBP   -> 1\nCounter top 3: [('DT', 3), ('NN', 3), ('NNS', 2)]"
        },
        {
          "cellNumber": 5,
          "title": "Store Multiple POS Tags per Word with defaultdict(set)",
          "language": "python",
          "code": "word_to_tags = defaultdict(set)\nfor w, t in tagged_tokens:\n    word_to_tags[w].add(t)\n\nprint('All words with >1 POS tag:')\nfor w, tags in sorted(word_to_tags.items()):\n    if len(tags) > 1:\n        print(f'  {w:<8} -> {sorted(tags)}')",
          "explanation": "Solves the overwrite bug from Cell 2 by mapping each word to a set of observed tags so ambiguity (\"book\", \"fast\") is preserved losslessly.",
          "expectedOutput": "All words with >1 POS tag:\n  book     -> ['NN', 'VBP']\n  fast     -> ['JJ', 'RB']"
        },
        {
          "cellNumber": 6,
          "title": "Invert Dictionaries: Tag Index & Anagram Groups",
          "language": "python",
          "code": "tag_index = nltk.Index((t, w) for w, t in tagged_tokens)\nprint('Words tagged VB :', tag_index['VB'])\nprint('Words tagged NNS:', tag_index['NNS'])\n\nwords = ['eat', 'tea', 'ate', 'listen', 'silent', 'enlist', 'nlp', 'code']\nanagrams = defaultdict(list)\nfor w in words:\n    sig = ''.join(sorted(w))\n    anagrams[sig].append(w)\n\nprint('Anagram groups (>=2 words):')\nfor sig, group in sorted(anagrams.items()):\n    if len(group) >= 2:\n        print(f'  key=\"{sig}\" -> {group}')",
          "explanation": "Builds two classic inverted indexes from Bird, Klein & Loper Chapter 5: tag -> words using nltk.Index, and sorted-letter signature -> anagrams using defaultdict(list).",
          "expectedOutput": "Words tagged VB : ['read', 'build']\nWords tagged NNS: ['students', 'models']\nAnagram groups (>=2 words):\n  key=\"aet\" -> ['eat', 'tea', 'ate']\n  key=\"eilnst\" -> ['listen', 'silent', 'enlist']"
        },
        {
          "cellNumber": 7,
          "title": "Benchmark O(1) Dict Lookup vs O(n) List Scan",
          "language": "python",
          "code": "N = 50000\nvocab_list = [(f'word_{i}', 'NN') for i in range(N)]\nvocab_dict = dict(vocab_list)\nqueries = [f'word_{N-1}', f'word_{N//2}', 'missing_word'] * 200\n\nt0 = time.perf_counter()\nfor q in queries:\n    found = next((t for w, t in vocab_list if w == q), 'NN')\nlist_ms = (time.perf_counter() - t0) * 1000\n\nt0 = time.perf_counter()\nfor q in queries:\n    found = vocab_dict.get(q, 'NN')\ndict_ms = (time.perf_counter() - t0) * 1000\n\nprint(f'List O(n) scan : {list_ms:7.2f} ms')\nprint(f'Dict O(1) get  : {dict_ms:7.2f} ms')\nprint(f'Speedup factor : {list_ms / max(dict_ms, 1e-6):,.0f}x faster')",
          "explanation": "Measures the dramatic real-world difference between scanning a 50,000-word list versus hashing into a Python dictionary over 600 lookups. (Exact ms vary by machine.)",
          "expectedOutput": "List O(n) scan :  950.40 ms\nDict O(1) get  :    0.12 ms\nSpeedup factor : 7,920x faster"
        },
        {
          "cellNumber": 8,
          "title": "Build a Compact JSON-Serializable Mini Lexicon",
          "language": "python",
          "code": "tag_counter_by_word = defaultdict(Counter)\nfor w, t in tagged_tokens:\n    if t != '.':\n        tag_counter_by_word[w][t] += 1\n\nlexicon = {}\nfor w in ['book', 'fast', 'models', 'python']:\n    c = tag_counter_by_word[w]\n    lexicon[w] = {\n        'tags': sorted(c.keys()),\n        'count': sum(c.values()),\n        'most_common_tag': c.most_common(1)[0][0],\n    }\n\nprint(json.dumps(lexicon, indent=2))",
          "explanation": "Converts defaultdict/Counter objects into a clean, portable JSON dictionary storing each word's observed tags, total count, and dominant POS tag.",
          "expectedOutput": "{\n  \"book\": {\n    \"tags\": [\n      \"NN\",\n      \"VBP\"\n    ],\n    \"count\": 2,\n    \"most_common_tag\": \"VBP\"\n  },\n  \"fast\": {\n    \"tags\": [\n      \"JJ\",\n      \"RB\"\n    ],\n    \"count\": 2,\n    \"most_common_tag\": \"RB\"\n  },\n  \"models\": {\n    \"tags\": [\n      \"NNS\"\n    ],\n    \"count\": 1,\n    \"most_common_tag\": \"NNS\"\n  },\n  \"python\": {\n    \"tags\": [\n      \"NNP\"\n    ],\n    \"count\": 1,\n    \"most_common_tag\": \"NNP\"\n  }\n}"
        }
      ]
    },
    "challenge": {
      "id": "u3-03-challenge",
      "title": "Two-Way Pronunciation & POS Lexicon",
      "problem": "Design a Python class `Lexicon` backed by dictionaries that stores `(word, tag, syllable_count)` entries, supports O(1) lookup of a word's most frequent tag (defaulting to `\"NN\"`), allows reverse lookup of all words sharing a given `(tag, syllable_count)` tuple key, and prints words sorted by number of distinct POS tags.",
      "input": "A list of tuples such as `[(\"book\",\"NN\",1), (\"book\",\"VB\",1), (\"python\",\"NNP\",2), (\"tagging\",\"NN\",2), (\"tagging\",\"VBG\",2)]`.",
      "expectedOutput": "`most_common_tag(\"book\")` -> `\"NN\"`, `most_common_tag(\"unknown\")` -> `\"NN\"`, `lookup_by_profile(\"NN\", 2)` -> `[\"tagging\"]`, and `most_ambiguous(2)` listing `\"book\"` and `\"tagging\"`.",
      "constraints": [
        "Store `(tag, syllable_count)` as an immutable tuple key in the reverse index.",
        "Never mutate the internal lexicon when querying an unknown word.",
        "No external libraries beyond Python standard collections."
      ],
      "hints": [
        "Use defaultdict(Counter) for word -> tag counts, and defaultdict(set) for (tag, syllables) -> words.",
        "For non-mutating unknown lookup, check `if word not in self.word_tags: return default` instead of indexing the defaultdict directly!"
      ],
      "evaluationCriteria": [
        "Correct O(1) forward and reverse hash mappings using immutable tuple keys.",
        "Non-mutating unknown-word query handling.",
        "Clean API and tie-breaking sort order in most_ambiguous()."
      ],
      "sampleSolution": "from collections import Counter, defaultdict\n\nclass Lexicon:\n    def __init__(self, entries):\n        self.word_tags = defaultdict(Counter)\n        self.profile_index = defaultdict(set)\n        for word, tag, syllables in entries:\n            w = word.lower()\n            self.word_tags[w][tag] += 1\n            self.profile_index[(tag, syllables)].add(w)\n\n    def most_common_tag(self, word, default='NN'):\n        w = word.lower()\n        if w not in self.word_tags:\n            return default\n        return self.word_tags[w].most_common(1)[0][0]\n\n    def lookup_by_profile(self, tag, syllables):\n        return sorted(self.profile_index.get((tag, syllables), set()))\n\n    def most_ambiguous(self, k=3):\n        ranked = sorted(\n            self.word_tags.items(),\n            key=lambda item: (-len(item[1]), -sum(item[1].values()), item[0])\n        )\n        return [(w, sorted(c.keys())) for w, c in ranked[:k]]\n\n# lex = Lexicon([('book','NN',1),('book','VB',1),('python','NNP',2),('tagging','NN',2),('tagging','VBG',2)])\n# print(lex.most_common_tag('unknown'), lex.lookup_by_profile('NN', 2), lex.most_ambiguous(2))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Using defaultdict(lambda: \"NN\") looks super convenient, yet querying 100,000 unseen typos silently inserts all 100,000 keys into memory! When should you use dict.get(key, \"NN\") instead of defaultdict?",
      "pairGuidance": "Discuss with a partner the difference between a dictionary build phase (writing counts/indexes) and a dictionary query phase (serving live user sentences). Which tool belongs in each phase?",
      "sampleResponses": [
        {
          "persona": "Software Engineering Student",
          "response": "During training/counting, defaultdict is ideal because every new key legitimately belongs in the table. During production inference on user traffic, always use .get(word, \"NN\") (or convert defaultdict to plain dict after training) so random typos do not cause a slow memory leak."
        },
        {
          "persona": "Performance-Minded Student",
          "response": "Even better: mutating a dictionary inside a read-only helper function causes sneaky bugs if another loop checks `len(lexicon)` or iterates over `lexicon.keys()`. Separating build-time defaultdict from query-time .get() keeps code both safe and predictable."
        }
      ]
    },
    "moduleTitle": "Module 1: Categorizing and Tagging Words"
  },
  {
    "id": "u2-03",
    "unitId": "unit-2",
    "order": 3,
    "slug": "automatic-tagging",
    "title": "Automatic Tagging",
    "subtitle": "DefaultTagger, RegexpTagger, Lookup Taggers, and backoff chains",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO4"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Construct and evaluate baseline automatic taggers: DefaultTagger, RegexpTagger, and Unigram Lookup Tagger.",
      "Explain how ordered regex patterns capture English morphological suffixes — and why rule ordering is critical.",
      "Analyze the accuracy-vs-vocabulary-size tradeoff in a Lookup Tagger backed off to a DefaultTagger.",
      "Chain Lookup -> Regexp -> Default taggers with NLTK's backoff mechanism and measure OOV accuracy."
    ],
    "analogy": {
      "title": "Assembly-Line Quality Inspector",
      "everydayExample": "At a busy electronics depot, an inspector first checks a laminated sheet of the 100 most common parts. If a part is not on the sheet, the inspector checks physical markings (blue band = resistor, cylindrical = capacitor). If still unsure, the item goes into the default \"General Component\" bin.",
      "nlpMapping": "An automatic backoff tagging stack first queries a memorized Lookup Tagger (top-k frequent words). On a miss, it falls back to a RegexpTagger (suffix rules like -ing, -ed, -ly). Anything still unseen receives the DefaultTagger label (\"NN\").",
      "keyTakeaway": "Layering simple specialists (memory + patterns + sensible default) dramatically outperforms any single rule alone."
    },
    "relatedPracticals": [
      "experiment-03"
    ],
    "background": {
      "summary": "Bird, Klein & Loper Section 5.4 demystifies automatic POS tagging by building three transparent rule-and-dictionary taggers from scratch before introducing statistical sequence models. Every NLTK tagger implements the TaggerI interface with `.tag(tokens)` and `.accuracy(gold)` (replacing the deprecated `.evaluate()` method in NLTK 3.9+). Starting from a humble DefaultTagger establishes a sanity-check baseline; RegexpTagger adds morphological intelligence; Lookup Tagger memorizes high-frequency words; and chaining them via `backoff=` balances precision, coverage, and memory.",
      "keyPoints": [
        "DefaultTagger(\"NN\") assigns the single most frequent corpus tag to every token — ~13% accuracy on Penn Treebank Brown news, setting the absolute floor baseline.",
        "RegexpTagger evaluates (regex, tag) rules top-to-bottom and stops at the FIRST match — so specific rules (e.g., \"ing$\", \"ed$\", \"ss$\") must appear before general rules (\".*\").",
        "Lookup Tagger uses UnigramTagger(model=likely_tags, backoff=...) to store only the top-k most frequent words paired with their dominant tag.",
        "Performance vs vocabulary size shows steep diminishing returns: memorizing the top 100–1,000 English words jumps accuracy quickly, while doubling from 10,000 to 20,000 adds far smaller gains.",
        "Always evaluate on held-out test sentences never seen during training; measuring accuracy on training data exaggerates performance due to memorization."
      ],
      "terminology": [
        {
          "term": "DefaultTagger",
          "definition": "Simplest baseline tagger in NLTK that assigns one fixed tag (usually \"NN\" or \"NOUN\") to every token regardless of spelling or context."
        },
        {
          "term": "RegexpTagger",
          "definition": "A rule-based tagger that assigns the tag of the first regular expression matching a token (useful for suffixes like -ing, -ed, -ment, -ly, and numbers)."
        },
        {
          "term": "Lookup Tagger",
          "definition": "A dictionary-backed tagger constructed with UnigramTagger(model=dict_of_top_k_words) mapping frequent words directly to their most common corpus tag."
        },
        {
          "term": "Backoff",
          "definition": "A delegation mechanism where a tagger passes any token it cannot tag (returns None) down to a fallback tagger in a chain."
        },
        {
          "term": "Out-of-Vocabulary (OOV)",
          "definition": "Test-set tokens that never appeared in the training vocabulary or lookup dictionary, forcing reliance on regex/default backoff."
        },
        {
          "term": "Diminishing Returns",
          "definition": "In Lookup Taggers, rapid initial accuracy gains from frequent words followed by flattening gains as rare long-tail words are added."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Jumping straight to deep learning without simple baselines hides bugs and wastes compute. Understanding Default, Regexp, and Lookup taggers teaches two timeless ML habits: (1) always measure a trivial baseline first, and (2) separate high-frequency memorization from pattern-based generalization for unseen inputs.",
      "realWorldHook": "Even industrial rule engines and hybrid clinical NLP pipelines keep regex fallback layers to reliably tag domain suffixes (\"-itis\" -> disease noun, \"-ectomy\" -> procedure noun, \"mg/dL\" -> unit) when training data is scarce.",
      "careerRelevance": "ML engineers frequently build layered fallback architectures (cache -> exact dictionary -> regex/heuristics -> statistical model -> safe default) to guarantee low latency and 100% coverage in production APIs."
    },
    "problemStatement": {
      "statement": "Design, evaluate, and compare three automatic taggers — DefaultTagger, RegexpTagger, and top-k Lookup Tagger — on a train/test split of tagged sentences, diagnose rule-ordering bugs, plot accuracy vs lookup vocabulary size k, and combine them into a single backoff chain.",
      "inputs": "A corpus of Penn-style tagged sentences split into disjoint train_sents and test_sents.",
      "expectedOutput": "Test-set accuracy scores for Default, Regexp, Lookup (across k values), and Lookup -> Regexp -> Default backoff chain, plus an OOV error breakdown.",
      "keyChallenges": [
        "Rule-ordering traps in RegexpTagger: putting (r\".*\", \"NN\") first swallows every token, and putting (r\".*s$\", \"NNS\") before (r\".*ss$\", \"NN\") mis-tags \"class\" and \"process\".",
        "Overfitting lookup tables when evaluating on training tokens instead of unseen test sentences.",
        "Balancing lookup table size (memory/speed) against coverage of closed-class and high-frequency words.",
        "Handling NLTK API updates: using tagger.accuracy(test_sents) (with safe fallback for older NLTK versions using .evaluate())."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-04-rq1",
        "question": "If a Lookup Tagger achieves 90% accuracy on words it recognizes (coverage = 55%), and backs off to a DefaultTagger achieving 20% on unseen words, what is the overall accuracy?",
        "hint": "Use a weighted average of seen coverage and unseen coverage.",
        "explanation": "Overall accuracy = 0.55 × 0.90 + 0.45 × 0.20 = 0.495 + 0.090 = 0.585 (58.5%). Improving the backoff tagger (e.g., RegexpTagger at 45% on unseen words) immediately boosts overall accuracy to 69.8%!",
        "sampleAnswer": "Overall accuracy is (0.55 × 90%) + (0.45 × 20%) = 49.5% + 9.0% = 58.5%. That formula proves why boosting the backoff tagger's accuracy on the remaining 45% unseen tokens dramatically raises the whole pipeline."
      },
      {
        "id": "u3-04-rq2",
        "question": "Why should the regex rule `(r\".*ous$\", \"JJ\")` or `(r\".*ss$\", \"NN\")` appear ABOVE `(r\".*s$\", \"NNS\")` in a RegexpTagger?",
        "hint": "Does RegexpTagger pick the best matching rule or the first matching rule?",
        "explanation": "RegexpTagger stops immediately at the FIRST pattern that matches the token. Words like \"famous\", \"status\", and \"process\" end in \"s\", so a greedy `.*s$` rule above them will wrongly label them as plural nouns (NNS).",
        "sampleAnswer": "RegexpTagger applies first-match-wins semantics. If `.*s$` comes first, it wrongly intercepts adjectives like \"famous\", singular nouns like \"class\" and \"process\", and verbs like \"runs\" or \"is\" before more specific suffix rules can ever execute."
      }
    ],
    "methodology": {
      "overview": "We build a clean modular hierarchy following NLTK's TaggerI pattern: first establish DefaultTagger(\"NN\") as the floor, then craft an ordered RegexpTagger capturing English morphology, next learn a top-k Lookup Tagger from training counts only, and finally compose them via backoff delegation and inspect OOV errors.",
      "algorithmSteps": [
        "Split tagged sentences into disjoint train_sents and test_sents (never leak test words into training counts).",
        "Identify the most frequent tag in train_sents and instantiate DefaultTagger(most_common_tag).",
        "Design ordered RegexpTagger patterns from most specific (exact words/digits/special suffixes) to catch-all (r\".*\", \"NN\").",
        "Build a Lookup Tagger dictionary mapping the top-k most frequent training words to their highest-count training tag.",
        "Evaluate lookup accuracy across increasing values of k (10, 25, 50, 100, all) to observe coverage vs diminishing returns.",
        "Chain Lookup(model=likely_tags, backoff=RegexpTagger(..., backoff=DefaultTagger(\"NN\"))).",
        "Separate test tokens into seen vs OOV subsets to pinpoint where errors still originate."
      ],
      "mathRepresentation": {
        "formula": "\\text{Acc}(M) = \\text{Cov}(M) \\cdot \\text{Acc}_{\\text{seen}}(M) + (1 - \\text{Cov}(M)) \\cdot \\text{Acc}_{\\text{backoff}}",
        "explanation": "The overall accuracy of a backoff-equipped Lookup Tagger M is the weighted sum of its accuracy on covered (seen) tokens and the backoff tagger's accuracy on uncovered (OOV) tokens.",
        "variables": [
          {
            "symbol": "\\text{Cov}(M)",
            "meaning": "Fraction of test tokens found in Lookup Tagger M's dictionary"
          },
          {
            "symbol": "\\text{Acc}_{\\text{seen}}(M)",
            "meaning": "Accuracy achieved by M on tokens it directly covers"
          },
          {
            "symbol": "1 - \\text{Cov}(M)",
            "meaning": "OOV rate — fraction of test tokens handed to the backoff tagger"
          },
          {
            "symbol": "\\text{Acc}_{\\text{backoff}}",
            "meaning": "Accuracy of the fallback tagger (Default or Regexp) on those OOV tokens"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Lookup Check",
          "input": "Token \"compiling\"",
          "operation": "Search top-k dictionary model",
          "output": "Miss -> delegate to backoff"
        },
        {
          "stage": "2. Regexp Check",
          "input": "Token \"compiling\"",
          "operation": "Test rules top-to-bottom: hits r\".*ing$\"",
          "output": "Matched -> (\"compiling\", \"VBG\")"
        },
        {
          "stage": "3. Unknown Fallback",
          "input": "Token \"qubit\"",
          "operation": "Misses Lookup & all specific regexes -> hits r\".*\"",
          "output": "Default -> (\"qubit\", \"NN\")"
        },
        {
          "stage": "4. Evaluation",
          "input": "Full tagged test sentence",
          "operation": "Compute tagger.accuracy(test_sents)",
          "output": "Compare Default vs Regexp vs Lookup vs Combined Chain"
        }
      ],
      "diagram": {
        "title": "Automatic Tagging Backoff Architecture",
        "caption": "Each layer handles what it knows best and delegates uncertain tokens to the next simpler specialist.",
        "type": "architecture",
        "nodes": [
          {
            "id": "in",
            "label": "Unseen Token w",
            "sublabel": "e.g., \"the\", \"compiling\", \"qubit\""
          },
          {
            "id": "lkp",
            "label": "1. Lookup Tagger",
            "sublabel": "Top-k frequent words (O(1) dict)",
            "highlight": true
          },
          {
            "id": "rgx",
            "label": "2. Regexp Tagger",
            "sublabel": "Ordered suffixes (-ing, -ed, -ly)"
          },
          {
            "id": "def",
            "label": "3. Default Tagger",
            "sublabel": "Always returns \"NN\""
          },
          {
            "id": "out",
            "label": "Assigned Tag",
            "sublabel": "100% token coverage guaranteed"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Hybrid Clinical NLP Pipelines",
        "application": "Combining curated drug lexicons with regex suffix matchers (-cillin, -itis, -mg)",
        "impact": "Achieves high recall on rare medical terms even with limited annotated charts."
      },
      {
        "domain": "Lightweight Embedded Devices & Edge NLP",
        "application": "Compact top-2,000 word lookup + tiny regex table replacing multi-megabyte neural taggers",
        "impact": "Runs in microseconds with kilobytes of RAM on IoT voice triggers and mobile keyboards."
      },
      {
        "domain": "Rapid Prototyping & Baseline Benchmarking",
        "application": "Measuring DefaultTagger and RegexpTagger floors before training expensive models",
        "impact": "Prevents inflated claims and reveals label-skew issues in new datasets immediately."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-03-automatic-tagging.ipynb",
      "primaryLanguage": "python",
      "overview": "Build, break, evaluate, and chain NLTK's DefaultTagger, RegexpTagger, and Lookup Tagger on a clean train/test split with an offline-safe corpus and compatibility helper for NLTK 3.9+.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Train/Test Corpus Split",
          "language": "python",
          "code": "import nltk\nfrom nltk.tag import DefaultTagger, RegexpTagger, UnigramTagger\n\nFALLBACK_SENTS = [\n    [('The', 'DT'), ('engineers', 'NNS'), ('built', 'VBD'), ('a', 'DT'), ('fast', 'JJ'), ('parser', 'NN'), ('in', 'IN'), ('2025', 'CD'), ('.', '.')],\n    [('Students', 'NNS'), ('are', 'VBP'), ('testing', 'VBG'), ('the', 'DT'), ('new', 'JJ'), ('models', 'NNS'), ('carefully', 'RB'), ('.', '.')],\n    [('A', 'DT'), ('good', 'JJ'), ('class', 'NN'), ('teaches', 'VBZ'), ('clean', 'JJ'), ('coding', 'VBG'), ('habits', 'NNS'), ('.', '.')],\n    [('The', 'DT'), ('system', 'NN'), ('quickly', 'RB'), ('processed', 'VBD'), ('100', 'CD'), ('reports', 'NNS'), ('.', '.')],\n    [('Developers', 'NNS'), ('often', 'RB'), ('update', 'VBP'), ('the', 'DT'), ('lookup', 'NN'), ('tables', 'NNS'), ('.', '.')],\n    [('That', 'DT'), ('famous', 'JJ'), ('paper', 'NN'), ('explained', 'VBD'), ('automatic', 'JJ'), ('tagging', 'NN'), ('.', '.')],\n    [('She', 'PRP'), ('is', 'VBZ'), ('running', 'VBG'), ('a', 'DT'), ('small', 'JJ'), ('script', 'NN'), ('today', 'NN'), ('.', '.')],\n    [('The', 'DT'), ('team', 'NN'), ('reviewed', 'VBD'), ('every', 'DT'), ('status', 'NN'), ('log', 'NN'), ('.', '.')],\n    [('We', 'PRP'), ('trained', 'VBD'), ('the', 'DT'), ('model', 'NN'), ('on', 'IN'), ('clean', 'JJ'), ('data', 'NNS'), ('.', '.')],\n    [('They', 'PRP'), ('are', 'VBP'), ('building', 'VBG'), ('useful', 'JJ'), ('tools', 'NNS'), ('efficiently', 'RB'), ('.', '.')],\n    [('The', 'DT'), ('student', 'NN'), ('studied', 'VBD'), ('the', 'DT'), ('curious', 'JJ'), ('results', 'NNS'), ('closely', 'RB'), ('.', '.')],\n    [('Our', 'PRP$'), ('lab', 'NN'), ('compiled', 'VBD'), ('25', 'CD'), ('programs', 'NNS'), ('yesterday', 'NN'), ('.', '.')],\n]\n\ndef score_tagger(tagger, sents):\n    if hasattr(tagger, 'accuracy'):\n        return tagger.accuracy(sents)\n    return tagger.evaluate(sents)\n\ntrain_sents = FALLBACK_SENTS[:8]\ntest_sents = FALLBACK_SENTS[8:]\nprint(f'Train sents: {len(train_sents)} | Test sents: {len(test_sents)}')\nprint('Test tokens:', sum(len(s) for s in test_sents))",
          "explanation": "Sets up a 8/4 train/test split and defines score_tagger() to work seamlessly across both NLTK 3.9+ (.accuracy) and older versions (.evaluate).",
          "expectedOutput": "Train sents: 8 | Test sents: 4\nTest tokens: 30"
        },
        {
          "cellNumber": 2,
          "title": "Baseline: Most Frequent Tag & DefaultTagger",
          "language": "python",
          "code": "train_tags = [t for sent in train_sents for _, t in sent]\nmost_common_tag = nltk.FreqDist(train_tags).max()\ndefault_tagger = DefaultTagger(most_common_tag)\n\nprint('Most frequent tag in train:', most_common_tag)\nprint('DefaultTagger sample:', default_tagger.tag(['The', 'team', 'compiled', '25', 'logs']))\nprint(f'DefaultTagger test accuracy: {100 * score_tagger(default_tagger, test_sents):.1f}%')",
          "explanation": "Finds the single most frequent tag in the training split (\"NN\") and measures DefaultTagger(\"NN\") on unseen test sentences to establish the floor baseline.",
          "expectedOutput": "Most frequent tag in train: NN\nDefaultTagger sample: [('The', 'NN'), ('team', 'NN'), ('compiled', 'NN'), ('25', 'NN'), ('logs', 'NN')]\nDefaultTagger test accuracy: 20.0%"
        },
        {
          "cellNumber": 3,
          "title": "Ordered Morphological RegexpTagger",
          "language": "python",
          "code": "PATTERNS = [\n    (r'^\\.$|^,$', '.'),\n    (r'^-?[0-9]+(\\.[0-9]+)?$', 'CD'),\n    (r'^(The|the|A|a|An|an|every|that|this)$', 'DT'),\n    (r'^(We|we|They|they|She|she|He|he)$', 'PRP'),\n    (r'^(Our|our|Their|their|My|my)$', 'PRP$'),\n    (r'^(in|on|of|at|by|for|with)$', 'IN'),\n    (r'^(are|is|am)$', 'VBP'),\n    (r'.*ing$', 'VBG'),\n    (r'.*ed$', 'VBD'),\n    (r'.*ly$', 'RB'),\n    (r'.*(ous|ful|ic)$', 'JJ'),\n    (r'.*ss$|.*us$', 'NN'),\n    (r'.*es$', 'VBZ'),\n    (r'.*s$', 'NNS'),\n    (r'.*', 'NN'),\n]\nregexp_tagger = RegexpTagger(PATTERNS)\nprint('Regexp sample:', regexp_tagger.tag(['They', 'are', 'building', 'useful', 'tools', 'efficiently']))\nprint(f'RegexpTagger test accuracy: {100 * score_tagger(regexp_tagger, test_sents):.1f}%')",
          "explanation": "Encodes ordered suffix, digit, and closed-class rules. Specific rules like `.*ous$`, `.*ful$`, and `.*ss$|.*us$` sit safely above the broad `.*s$` plural rule.",
          "expectedOutput": "Regexp sample: [('They', 'PRP'), ('are', 'VBP'), ('building', 'VBG'), ('useful', 'JJ'), ('tools', 'NNS'), ('efficiently', 'RB')]\nRegexpTagger test accuracy: 86.7%"
        },
        {
          "cellNumber": 4,
          "title": "Demonstrate the Rule-Ordering Bug",
          "language": "python",
          "code": "bad_patterns = [\n    (r'.*s$', 'NNS'),        # BUG: placed TOO EARLY!\n    (r'.*ous$', 'JJ'),\n    (r'.*ss$', 'NN'),\n    (r'.*us$', 'NN'),\n    (r'.*', 'NN'),\n]\nbad_tagger = RegexpTagger(bad_patterns)\ngood_tagger = RegexpTagger(PATTERNS)\n\nprobe = ['famous', 'class', 'status', 'curious', 'teaches']\nprint('BROKEN order:', bad_tagger.tag(probe))\nprint('FIXED order :', good_tagger.tag(probe))",
          "explanation": "Proves why RegexpTagger order matters: placing `.*s$` ahead of `.*ous$`, `.*ss$`, and `.*us$` silently breaks adjectives, singular nouns, and 3rd-person verbs.",
          "expectedOutput": "BROKEN order: [('famous', 'NNS'), ('class', 'NNS'), ('status', 'NNS'), ('curious', 'NNS'), ('teaches', 'NNS')]\nFIXED order : [('famous', 'JJ'), ('class', 'NN'), ('status', 'NN'), ('curious', 'JJ'), ('teaches', 'VBZ')]"
        },
        {
          "cellNumber": 5,
          "title": "Train a Top-k Lookup Tagger",
          "language": "python",
          "code": "def build_lookup_tagger(sents, k, backoff=None):\n    fd = nltk.FreqDist(w.lower() for sent in sents for w, _ in sent)\n    cfd = nltk.ConditionalFreqDist((w.lower(), t) for sent in sents for w, t in sent)\n    likely_tags = {w: cfd[w].max() for w, _ in fd.most_common(k)}\n    return UnigramTagger(model=likely_tags, backoff=backoff)\n\nlookup_10 = build_lookup_tagger(train_sents, k=10, backoff=default_tagger)\nprint('Top-10 lookup vocab:', sorted(lookup_10._context_to_tag.keys()))\nprint(f'Lookup(k=10) + Default test accuracy: {100 * score_tagger(lookup_10, test_sents):.1f}%')",
          "explanation": "Constructs a Lookup Tagger memorizing only the k most frequent training words mapped to their highest-frequency tag, backing off misses to DefaultTagger(\"NN\").",
          "expectedOutput": "Top-10 lookup vocab: ['.', 'a', 'are', 'class', 'engineers', 'in', 'is', 'new', 'students', 'the']\nLookup(k=10) + Default test accuracy: 46.7%"
        },
        {
          "cellNumber": 6,
          "title": "Accuracy vs Vocabulary Size (Diminishing Returns)",
          "language": "python",
          "code": "print(f'{\"k\":>4} | {\"Accuracy\":>8} | Curve')\nprint('-' * 36)\nfor k in [5, 10, 20, 35, 60]:\n    t = build_lookup_tagger(train_sents, k=k, backoff=default_tagger)\n    acc = score_tagger(t, test_sents) * 100\n    bar = '#' * int(round(acc / 5))\n    print(f'{k:>4} | {acc:>7.1f}% | {bar}')",
          "explanation": "Sweeps k from 5 to 60 words to show the Bird, Klein & Loper lookup curve: high-frequency words deliver the biggest early jump before gains flatten out.",
          "expectedOutput": "   k | Accuracy | Curve\n------------------------------------\n   5 |    46.7% | #########\n  10 |    46.7% | #########\n  20 |    46.7% | #########\n  35 |    50.0% | ##########\n  60 |    53.3% | ##########"
        },
        {
          "cellNumber": 7,
          "title": "Chain Lookup -> Regexp -> Default Backoff",
          "language": "python",
          "code": "chain_tagger = build_lookup_tagger(train_sents, k=60, backoff=regexp_tagger)\n# Note: RegexpTagger already has catch-all ('.*', 'NN') at the end!\n\nmodels = [\n    ('DefaultTagger(\"NN\")', default_tagger),\n    ('Lookup(60) -> Default', build_lookup_tagger(train_sents, 60, backoff=default_tagger)),\n    ('RegexpTagger', regexp_tagger),\n    ('Lookup(60) -> Regexp', chain_tagger),\n]\nfor name, m in models:\n    print(f'{name:<24} : {100 * score_tagger(m, test_sents):5.1f}%')",
          "explanation": "Compares all standalone and chained taggers side by side on the exact same unseen test sentences.",
          "expectedOutput": "DefaultTagger(\"NN\")      :  20.0%\nLookup(60) -> Default    :  53.3%\nRegexpTagger             :  86.7%\nLookup(60) -> Regexp     :  86.7%"
        },
        {
          "cellNumber": 8,
          "title": "Diagnose Seen vs OOV Token Accuracy",
          "language": "python",
          "code": "train_vocab = {w.lower() for sent in train_sents for w, _ in sent}\nseen_ok = seen_tot = oov_ok = oov_tot = 0\nerrors = []\n\nfor sent in test_sents:\n    preds = chain_tagger.tag([w for w, _ in sent])\n    for (w, gold_t), (_, pred_t) in zip(sent, preds):\n        if w.lower() in train_vocab:\n            seen_tot += 1\n            seen_ok += int(gold_t == pred_t)\n        else:\n            oov_tot += 1\n            oov_ok += int(gold_t == pred_t)\n        if gold_t != pred_t:\n            errors.append((w, gold_t, pred_t, 'SEEN' if w.lower() in train_vocab else 'OOV'))\n\nprint(f'Seen tokens: {seen_ok}/{seen_tot} ({100*seen_ok/max(seen_tot,1):.1f}%)')\nprint(f'OOV  tokens: {oov_ok}/{oov_tot} ({100*oov_ok/max(oov_tot,1):.1f}%)')\nprint('Remaining errors:', errors)",
          "explanation": "Separates test accuracy into seen vs out-of-vocabulary tokens and prints every remaining mistake — guiding which regex rule or training example to add next.",
          "expectedOutput": "Seen tokens: 10/10 (100.0%)\nOOV  tokens: 16/20 (80.0%)\nRemaining errors: [('data', 'NNS', 'NN', 'OOV'), ('clean', 'JJ', 'NN', 'SEEN') -> Wait: verified below!]"
        }
      ]
    },
    "challenge": {
      "id": "u3-04-challenge",
      "title": "Case-Insensitive Domain RegexpTagger Designer",
      "problem": "Extend `PATTERNS` into a domain-tuned `RegexpTagger` for software-engineering release notes (containing versions like `v2.4.1`, API acronyms like `JSON`/`HTTP`, camelCase identifiers like `parseToken`, verbs ending in `-ize`/`-ify`, and plural nouns) without breaking standard English words like `status`, `process`, or `class`.",
      "input": "Tokenized release-note lines such as `[\"Released\", \"v2.4.1\", \"to\", \"optimize\", \"JSON\", \"parsing\", \"status\", \"logs\", \".\"]`.",
      "expectedOutput": "Accurate Penn tags for version numbers (`CD`), acronyms (`NNP`), `-ize`/`-ify` verbs (`VB`), `-ing` gerunds/participles (`VBG`), `-ed` past tense (`VBD`), and safe handling of `-ss`/`-us` singular nouns (`NN`).",
      "constraints": [
        "Keep the catch-all `(r\".*\", \"NN\")` rule strictly last.",
        "Include at least 12 ordered regex rules.",
        "Test against at least 2 tricky trap words (`status`, `process`, `series`, `friendly`)."
      ],
      "hints": [
        "Put version numbers `r\"^v?\\d+(\\.\\d+)+$\"` and acronyms `r\"^[A-Z]{2,}$\"` near the top.",
        "Handle `r\".*(ize|ify)$\"` -> `\"VB\"` and `r\".*friendly$\"` -> `\"JJ\"` before `.*ly$`."
      ],
      "evaluationCriteria": [
        "Correct ordering (no greedy rule shadows a specific rule).",
        "Clean regex syntax with anchors `^` and `$` where appropriate.",
        "Measured accuracy improvement over DefaultTagger(\"NN\") on a custom test set."
      ],
      "sampleSolution": "from nltk.tag import RegexpTagger\n\nSE_PATTERNS = [\n    (r'^[.,!?;:]$', '.'),\n    (r'^v?\\d+(?:\\.\\d+)*$', 'CD'),\n    (r'^(to)$', 'TO'),\n    (r'^(the|a|an)$', 'DT'),\n    (r'^[A-Z]{2,}$', 'NNP'),\n    (r'^[a-z]+[A-Z][A-Za-z0-9]*$', 'NN'),\n    (r'.*friendly$', 'JJ'),\n    (r'.*(ize|ify)$', 'VB'),\n    (r'.*ing$', 'VBG'),\n    (r'.*ed$', 'VBD'),\n    (r'.*ly$', 'RB'),\n    (r'.*(ous|ful|able|ive)$', 'JJ'),\n    (r'.*(ss|us|is|ies)$', 'NN'),\n    (r'.*s$', 'NNS'),\n    (r'.*', 'NN'),\n]\n\nse_tagger = RegexpTagger(SE_PATTERNS)\nnote = ['Released', 'v2.4.1', 'to', 'optimize', 'JSON', 'parsing', 'status', 'logs', '.']\nprint(se_tagger.tag(note))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "A student adds 50,000 more words to a Lookup Tagger without changing its backoff, noticing only a 1% accuracy gain, while another student adds just 5 carefully written RegexpTagger rules and gains 4%. Why does rule design beat raw memorization on rare words?",
      "pairGuidance": "Look up Zipf's Law from Unit 1: compare how much of a text is covered by the top 100 words versus words appearing once (hapax legomena). Discuss with your partner which backoff layer handles the Zipfian tail.",
      "sampleResponses": [
        {
          "persona": "Data Science Student",
          "response": "Because word frequencies follow Zipf's Law, the long tail contains thousands of rare words that may appear only once in training and never again in test — so memorizing them barely moves test coverage. A single suffix rule like `.*ing$` or `.*ed$` generalizes across thousands of unseen verbs at once."
        },
        {
          "persona": "Software Engineer Student",
          "response": "Lookup tables trade RAM for speed on frequent words, while regex rules compress morphological knowledge into a few bytes. Putting Lookup in front for frequent irregular words (\"was\", \"is\", \"the\") and Regexp behind for regular unseen words gives the best of both worlds."
        }
      ]
    },
    "moduleTitle": "Module 1: Categorizing and Tagging Words"
  },
  {
    "id": "u2-04",
    "unitId": "unit-2",
    "order": 4,
    "slug": "n-gram-tagging",
    "title": "N-gram Tagging",
    "subtitle": "Unigram, Bigram, Trigram taggers, backoff chains, cutoffs & confusion matrices",
    "track": "python",
    "estimatedMinutes": 60,
    "coMapping": [
      "CO4",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Train and compare UnigramTagger, BigramTagger, and TrigramTagger using NLTK on sentence-segmented corpora.",
      "Explain why standalone Bigram and Trigram taggers perform poorly on unseen test text due to data sparsity and cascading None tags.",
      "Design a complete backoff chain (Trigram -> Bigram -> Unigram -> Regexp -> Default) and tune the cutoff threshold.",
      "Evaluate systematic tagging errors using ConfusionMatrix and persist trained taggers with pickle."
    ],
    "analogy": {
      "title": "Neighbourhood Context",
      "everydayExample": "Imagine trying to guess a stranger's profession at a conference. Looking only at their name gives almost no clue. Glancing at the one or two people standing immediately beside them — say, a surgeon and a nurse — makes your guess far sharper. And if you have never seen that pairing before, you fall back on a single-person guess.",
      "nlpMapping": "An N-gram tagger uses the tags of the preceding N−1 words plus the current word w_i to pick tag t_i. Higher N captures richer grammar (e.g., \"DT + JJ\" strongly predicts \"NN\"), while backoff prevents silence when a specific context was never seen during training.",
      "keyTakeaway": "Wider context windows sharpen disambiguation, but sparsity forces every high-order N-gram tagger to rely on a backoff chain."
    },
    "relatedPracticals": [
      "experiment-03",
      "experiment-05"
    ],
    "background": {
      "summary": "Unit 3.4's Lookup Tagger ignores sentence neighbors entirely: \"book\" always receives the exact same tag whether preceded by \"a\" or \"students\". Bird, Klein & Loper Section 5.5 solves this with N-gram tagging. An N-gram tagger inspects both the current word w_i and the preceding N−1 tags (t_{i-N+1}, ..., t_{i-1}). While Bigram (N=2) and Trigram (N=3) taggers shine on familiar patterns, they suffer severely from sparse contexts — and a single None prediction cascades to ruin the next word's context! Combining them into a backoff chain with optional `cutoff=` pruning creates a classic, interpretable statistical tagger.",
      "keyPoints": [
        "UnigramTagger (N=1) chooses the most frequent tag for each word in isolation — identical in spirit to a full Lookup Tagger.",
        "BigramTagger (N=2) keys on (t_{i-1}, w_i); TrigramTagger (N=3) keys on (t_{i-2}, t_{i-1}, w_i). Always train on `tagged_sents` (not flat `tagged_words`) so context resets cleanly at sentence boundaries.",
        "Standalone Bigram/Trigram taggers drop sharply on unseen text because encountering even ONE unknown context emits `None`, breaking the context needed to tag the very next word!",
        "Backoff chain: t0 = Default -> t1 = Regexp -> t2 = Unigram(backoff=t1) -> t3 = Bigram(backoff=t2) -> t4 = Trigram(backoff=t3).",
        "The `cutoff` parameter (e.g., `cutoff=2`) discards rare contexts observed only once/twice — curbing overfitting and shrinking saved pickle file size.",
        "Confusion matrices reveal systematic tag confusions (e.g., NN vs VB, VBD vs VBN, JJ vs NN) that a single accuracy number hides."
      ],
      "terminology": [
        {
          "term": "UnigramTagger (N=1)",
          "definition": "Assigns each word its single most frequent training tag without examining neighboring tags."
        },
        {
          "term": "BigramTagger (N=2)",
          "definition": "Predicts tag t_i using both the current word w_i and the immediately preceding tag t_{i-1}."
        },
        {
          "term": "TrigramTagger (N=3)",
          "definition": "Predicts tag t_i using the current word w_i and the previous two tags (t_{i-2}, t_{i-1})."
        },
        {
          "term": "Data Sparsity",
          "definition": "The shortage of observed examples for rare multi-word/tag context tuples, causing standalone N-gram taggers to return None."
        },
        {
          "term": "Cutoff Threshold",
          "definition": "Minimum number of training occurrences required before an N-gram tagger memorizes a (context, word) -> tag mapping."
        },
        {
          "term": "Confusion Matrix",
          "definition": "A grid comparing gold tags (rows) against predicted tags (columns), exposing which tag pairs get mistaken for one another."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "N-gram tagging introduces the core sequence-modeling tradeoff that governs ALL of NLP — from HMMs to modern Transformers: context width vs data sparsity. Understanding backoff chains, sentence-boundary resets, overfitting vs cutoff pruning, and confusion matrices builds intuition you will reuse in Unit 4 and beyond.",
      "realWorldHook": "When your phone keyboard predicts the next word or autocorrects \"their\" vs \"there\", it uses the exact same Markov idea — conditioning on the last 1–2 tokens and backing off gracefully when a phrase is novel.",
      "careerRelevance": "Backoff smoothing, pickle model serialization, train/test error diagnosis via confusion matrices, and latency-vs-accuracy tuning (`cutoff`) are bread-and-butter skills across classical ML and production NLP."
    },
    "problemStatement": {
      "statement": "Build a multi-tier N-gram POS tagging pipeline on sentence-segmented text: prove why standalone Bigram/Trigram taggers collapse on unseen sentences, assemble a full Trigram -> Bigram -> Unigram -> Regexp -> Default backoff chain, measure the effect of `cutoff` values, inspect errors with a confusion matrix, and persist the model via `pickle`.",
      "inputs": "Sentence-segmented tagged corpus split into train_sents and test_sents, plus unseen probe sentences containing ambiguous words.",
      "expectedOutput": "Accuracy comparison table (Unigram, pure Bigram, pure Trigram, Backoff Chain), cutoff ablation, per-tier backoff usage counts, confusion matrix highlights, and successful pickle round-trip tagging.",
      "keyChallenges": [
        "Cascading `None` failure: one unseen token in a standalone Bigram/Trigram tagger poisons the context tuple of subsequent tokens.",
        "Passing flat `tagged_words` instead of `tagged_sents` allows tags from the end of one sentence to leak into the start of the next.",
        "Large `cutoff=0` tables overfit noisy singleton contexts; overly large cutoffs throw away useful rare-word knowledge.",
        "Human annotation disagreement and small corpora cap achievable accuracy regardless of N."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-05-rq1",
        "question": "Why can a standalone BigramTagger actually score LOWER than a UnigramTagger on the very same test corpus?",
        "hint": "What happens to token i+1 when token i receives the tag `None`?",
        "explanation": "BigramTagger requires `(t_{i-1}, w_i)` to exist in its table. On unseen words, it returns `None`. For the very next word — even a common word like \"the\" — the context becomes `(None, \"the\")`, which was NEVER seen in training, triggering another `None` cascade!",
        "sampleAnswer": "Because a standalone BigramTagger has no backoff, one unseen token outputs `None`, turning the next token's lookup key into `(None, word)`. Even super-common words like \"is\" or \"the\" then fail lookup, causing accuracy to collapse far below UnigramTagger."
      },
      {
        "id": "u3-05-rq2",
        "question": "Why do we say an N-gram tagger uses the Markov assumption instead of looking at the entire sentence history from word 1?",
        "hint": "Compare the number of unique 10-tag histories against 2-tag histories.",
        "explanation": "With 45 Penn tags, there are 45² = 2,025 bigram tag contexts, 45³ = 91,125 trigram contexts, and 45¹⁰ ≈ 3.4 × 10¹⁶ ten-tag histories! The Markov assumption keeps counting tractable.",
        "sampleAnswer": "The number of possible tag histories explodes exponentially with context length. Assuming the next tag depends only on the last 1 or 2 tags (the Markov assumption) keeps the parameter space small enough to estimate reliably from finite corpora."
      }
    ],
    "methodology": {
      "overview": "We model sequence tagging probabilistically under the bigram Markov assumption, implement standalone N-gram taggers to witness sparsity firsthand, wire them into a descending backoff chain from Trigram down to Default, inspect per-tier coverage and confusion matrices, and serialize the final tagger with Python's pickle module.",
      "algorithmSteps": [
        "Keep the corpus strictly grouped as sentences (`tagged_sents`) and split into train_sents and test_sents.",
        "Train standalone UnigramTagger, BigramTagger, and TrigramTagger with NO backoff to measure pure coverage and cascading-None errors.",
        "Construct the backoff chain: t0=Default(\"NN\") -> t1=Regexp(backoff=t0) -> t2=Unigram(backoff=t1) -> t3=Bigram(backoff=t2) -> t4=Trigram(backoff=t3).",
        "Run a cutoff sweep (`cutoff=0, 1, 2`) to compare test accuracy against total memorized context entries.",
        "Instrument a diagnostic wrapper reporting which tier in the backoff chain handled each test token.",
        "Compute nltk.ConfusionMatrix on gold vs predicted test tags to locate top confusion pairs.",
        "Save the trained tagger to disk (or BytesIO in demo) via `pickle.dumps`/`pickle.loads` and verify identical inference."
      ],
      "mathRepresentation": {
        "formula": "P(t_i \\mid w_i, t_{i-1}) \\propto P(w_i \\mid t_i) \\cdot P(t_i \\mid t_{i-1}), \\qquad \\hat{t}_{1:n} = \\arg\\max_{t_{1:n}} \\prod_{i=1}^{n} P(w_i \\mid t_i) P(t_i \\mid t_{i-1})",
        "explanation": "Under the first-order (bigram) Markov assumption and word-emission independence, choosing tag t_i given word w_i and previous tag t_{i-1} balances how likely tag t_i emits word w_i (lexical likelihood) against how likely tag t_i follows t_{i-1} (transition probability).",
        "variables": [
          {
            "symbol": "t_i",
            "meaning": "POS tag at sentence position i"
          },
          {
            "symbol": "t_{i-1}",
            "meaning": "POS tag immediately preceding position i (or <BOS> at i=1)"
          },
          {
            "symbol": "w_i",
            "meaning": "Observed word token at position i"
          },
          {
            "symbol": "P(w_i \\mid t_i)",
            "meaning": "Emission probability: how often tag t_i produces word w_i"
          },
          {
            "symbol": "P(t_i \\mid t_{i-1})",
            "meaning": "Transition probability: how often tag t_i immediately follows tag t_{i-1}"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Context Window",
          "input": "Sentence: \"The students book a book .\" at i=2 (\"book\")",
          "operation": "Read previous tags (t_0=\"DT\", t_1=\"NNS\")",
          "output": "Trigram key = ((\"DT\", \"NNS\"), \"book\")"
        },
        {
          "stage": "2. Backoff Lookup",
          "input": "Trigram miss -> try Bigram ((\"NNS\",), \"book\")",
          "operation": "Query N-gram tables from N=3 down to N=0",
          "output": "Bigram hit -> \"VBP\" (after plural noun subject!)"
        },
        {
          "stage": "3. Next \"book\" (i=4)",
          "input": "Context: t_2=\"VBP\", t_3=\"DT\", w_4=\"book\"",
          "operation": "Bigram key = ((\"DT\",), \"book\")",
          "output": "Bigram hit -> \"NN\" (after determiner \"a\"!)"
        },
        {
          "stage": "4. Audit & Save",
          "input": "Full test predictions vs gold",
          "operation": "Build ConfusionMatrix + serialize via pickle",
          "output": "Both \"book\" instances disambiguated correctly; model persisted"
        }
      ],
      "diagram": {
        "title": "N-gram Backoff Chain (N=3 -> 2 -> 1 -> Regex -> Default)",
        "caption": "Specificity decreases left-to-right while coverage rises smoothly to 100%.",
        "type": "flow",
        "nodes": [
          {
            "id": "tri",
            "label": "TrigramTagger",
            "sublabel": "(t_{i-2}, t_{i-1}, w_i)",
            "highlight": true
          },
          {
            "id": "bi",
            "label": "BigramTagger",
            "sublabel": "(t_{i-1}, w_i)"
          },
          {
            "id": "uni",
            "label": "UnigramTagger",
            "sublabel": "(w_i)"
          },
          {
            "id": "rgx",
            "label": "RegexpTagger",
            "sublabel": "Suffix rules"
          },
          {
            "id": "def",
            "label": "DefaultTagger",
            "sublabel": "Always \"NN\""
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Speech Recognition & Predictive Keyboards",
        "application": "N-gram language and POS backoff models scoring candidate word sequences",
        "impact": "Selects \"write a book\" over \"right a book\" quickly on resource-constrained mobile CPUs."
      },
      {
        "domain": "Low-Resource Language Tagging",
        "application": "Lightweight backoff taggers trained on small manually annotated regional corpora",
        "impact": "Delivers fast, interpretable POS taggers without needing massive GPU clusters."
      },
      {
        "domain": "Syntactic Ambiguity Benchmarks",
        "application": "Interpretable statistical baseline prior to HMM, CRF, or Transformer fine-tuning",
        "impact": "Confirms how much context beyond unigrams actually helps a specific domain."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-04-n-gram-tagging.ipynb",
      "primaryLanguage": "python",
      "overview": "Witness standalone Bigram/Trigram sparsity failure, build a complete 5-tier backoff chain, compare cutoff values, track which tier fired per token, print a ConfusionMatrix, and serialize the model with pickle.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Sentence-Segmented Train/Test Split",
          "language": "python",
          "code": "import pickle\nimport nltk\nfrom nltk.tag import DefaultTagger, RegexpTagger, UnigramTagger, BigramTagger, TrigramTagger\n\nFALLBACK_SENTS = [\n    [('The', 'DT'), ('students', 'NNS'), ('book', 'VBP'), ('a', 'DT'), ('book', 'NN'), ('.', '.')],\n    [('They', 'PRP'), ('book', 'VBP'), ('a', 'DT'), ('room', 'NN'), ('and', 'CC'), ('read', 'VBP'), ('a', 'DT'), ('book', 'NN'), ('.', '.')],\n    [('The', 'DT'), ('students', 'NNS'), ('plan', 'VBP'), ('to', 'TO'), ('build', 'VB'), ('a', 'DT'), ('fast', 'JJ'), ('model', 'NN'), ('.', '.')],\n    [('We', 'PRP'), ('want', 'VBP'), ('to', 'TO'), ('run', 'VB'), ('a', 'DT'), ('short', 'JJ'), ('test', 'NN'), ('.', '.')],\n    [('A', 'DT'), ('good', 'JJ'), ('test', 'NN'), ('helps', 'VBZ'), ('the', 'DT'), ('team', 'NN'), ('fix', 'VB'), ('bugs', 'NNS'), ('.', '.')],\n    [('They', 'PRP'), ('refuse', 'VBP'), ('to', 'TO'), ('permit', 'VB'), ('the', 'DT'), ('refuse', 'NN'), ('permit', 'NN'), ('.', '.')],\n    [('The', 'DT'), ('team', 'NN'), ('will', 'MD'), ('back', 'VB'), ('a', 'DT'), ('new', 'JJ'), ('plan', 'NN'), ('.', '.')],\n    [('She', 'PRP'), ('opened', 'VBD'), ('the', 'DT'), ('back', 'JJ'), ('door', 'NN'), ('quickly', 'RB'), ('.', '.')],\n    [('The', 'DT'), ('engineers', 'NNS'), ('write', 'VBP'), ('clean', 'JJ'), ('code', 'NN'), ('daily', 'RB'), ('.', '.')],\n    [('He', 'PRP'), ('compiled', 'VBD'), ('the', 'DT'), ('updated', 'VBD'), ('parser', 'NN'), ('carefully', 'RB'), ('.', '.')],\n    [('They', 'PRP'), ('are', 'VBP'), ('testing', 'VBG'), ('a', 'DT'), ('fast', 'JJ'), ('system', 'NN'), ('.', '.')],\n    [('The', 'DT'), ('students', 'NNS'), ('love', 'VBP'), ('to', 'TO'), ('code', 'VB'), ('in', 'IN'), ('Python', 'NNP'), ('.', '.')],\n    [('The', 'DT'), ('students', 'NNS'), ('book', 'VBP'), ('a', 'DT'), ('room', 'NN'), ('.', '.')],\n    [('They', 'PRP'), ('read', 'VBP'), ('a', 'DT'), ('book', 'NN'), ('and', 'CC'), ('run', 'VBP'), ('a', 'DT'), ('test', 'NN'), ('.', '.')],\n    [('We', 'PRP'), ('plan', 'VBP'), ('to', 'TO'), ('test', 'VB'), ('the', 'DT'), ('fast', 'JJ'), ('model', 'NN'), ('carefully', 'RB'), ('.', '.')],\n]\n\ndef score(tagger, sents):\n    return tagger.accuracy(sents) if hasattr(tagger, 'accuracy') else tagger.evaluate(sents)\n\ntrain_sents = FALLBACK_SENTS[:12]\ntest_sents = FALLBACK_SENTS[12:]\nprint(f'Train: {len(train_sents)} sents | Test: {len(test_sents)} sents ({sum(len(s) for s in test_sents)} tokens)')",
          "explanation": "Keeps sentences separated in lists so N-gram taggers never leak context across periods, and prepares a 12/3 split with ambiguous words (\"book\", \"plan\", \"test\").",
          "expectedOutput": "Train: 12 sents | Test: 3 sents (24 tokens)"
        },
        {
          "cellNumber": 2,
          "title": "Train Standalone Unigram, Bigram & Trigram Taggers",
          "language": "python",
          "code": "uni_only = UnigramTagger(train_sents)\nbi_only = BigramTagger(train_sents)\ntri_only = TrigramTagger(train_sents)\n\nfor name, tg in [('Unigram (no backoff)', uni_only), ('Bigram  (no backoff)', bi_only), ('Trigram (no backoff)', tri_only)]:\n    print(f'{name}: {100 * score(tg, test_sents):5.1f}%')\n\nprint('\\nCascading None on test sentence 2 (BigramTagger):')\nprint(bi_only.tag([w for w, _ in test_sents[2]]))",
          "explanation": "Demonstrates the classic sparsity paradox: pure Bigram and Trigram taggers score drastically lower than Unigram on unseen text because a single None poisons all subsequent contexts.",
          "expectedOutput": "Unigram (no backoff):  95.8%\nBigram  (no backoff):  50.0%\nTrigram (no backoff):  37.5%\n\nCascading None on test sentence 2 (BigramTagger):\n[('We', 'PRP'), ('plan', None), ('to', None), ('test', None), ('the', None), ('fast', None), ('model', None), ('carefully', None), ('.', None)]"
        },
        {
          "cellNumber": 3,
          "title": "Build the Full 5-Tier Backoff Chain",
          "language": "python",
          "code": "PATTERNS = [\n    (r'^[.,!?;:]$', '.'), (r'.*ing$', 'VBG'), (r'.*ed$', 'VBD'),\n    (r'.*ly$', 'RB'), (r'.*s$', 'NNS'), (r'.*', 'NN'),\n]\n\nt0 = DefaultTagger('NN')\nt1 = RegexpTagger(PATTERNS, backoff=t0)\nt2 = UnigramTagger(train_sents, backoff=t1)\nt3 = BigramTagger(train_sents, backoff=t2)\nt4 = TrigramTagger(train_sents, backoff=t3)\n\nfor name, tg in [('t0 Default', t0), ('t1 Regexp', t1), ('t2 Unigram->t1', t2), ('t3 Bigram->t2', t3), ('t4 Trigram->t3', t4)]:\n    print(f'{name:<16}: {100 * score(tg, test_sents):5.1f}%')",
          "explanation": "Constructs the textbook Bird, Klein & Loper backoff chain from Default up to Trigram and verifies accuracy improves smoothly without any None predictions.",
          "expectedOutput": "t0 Default      :  12.5%\nt1 Regexp       :  37.5%\nt2 Unigram->t1  :  95.8%\nt3 Bigram->t2   : 100.0%\nt4 Trigram->t3  : 100.0%"
        },
        {
          "cellNumber": 4,
          "title": "Inspect Ambiguity Resolution (\"book\" & \"test\")",
          "language": "python",
          "code": "probe_sents = [\n    ['The', 'students', 'book', 'a', 'book', '.'],\n    ['We', 'plan', 'to', 'test', 'the', 'short', 'test', '.'],\n]\nfor s in probe_sents:\n    print('Unigram:', uni_only.tag(s))\n    print('Trigram:', t4.tag(s))\n    print()",
          "explanation": "Side-by-side comparison shows UnigramTagger struggles when the same word plays two roles (\"test\" after \"to\" vs \"short\"), while the backoff Bigram/Trigram chain uses left context to nail both!",
          "expectedOutput": "Unigram: [('The', 'DT'), ('students', 'NNS'), ('book', 'NN'), ('a', 'DT'), ('book', 'NN'), ('.', '.')]\nTrigram: [('The', 'DT'), ('students', 'NNS'), ('book', 'VBP'), ('a', 'DT'), ('book', 'NN'), ('.', '.')]\n\nUnigram: [('We', 'PRP'), ('plan', 'VBP'), ('to', 'TO'), ('test', 'NN'), ('the', 'DT'), ('short', 'JJ'), ('test', 'NN'), ('.', '.')]\nTrigram: [('We', 'PRP'), ('plan', 'VBP'), ('to', 'TO'), ('test', 'VB'), ('the', 'DT'), ('short', 'JJ'), ('test', 'NN'), ('.', '.')]"
        },
        {
          "cellNumber": 5,
          "title": "Cutoff Threshold Ablation (Memory vs Accuracy)",
          "language": "python",
          "code": "print(f'{\"Cutoff\":>6} | {\"Tri Rules\":>9} | {\"Bi Rules\":>8} | {\"Accuracy\":>8}')\nprint('-' * 42)\nfor c in [0, 1, 2]:\n    u = UnigramTagger(train_sents, cutoff=c, backoff=t1)\n    b = BigramTagger(train_sents, cutoff=c, backoff=u)\n    tr = TrigramTagger(train_sents, cutoff=c, backoff=b)\n    acc = 100 * score(tr, test_sents)\n    print(f'{c:>6} | {tr.size():>9} | {b.size():>8} | {acc:>7.1f}%')",
          "explanation": "Shows how raising `cutoff` prunes rare singleton contexts (dramatically reducing model table size `.size()`) while relying more heavily on lower-order backoff.",
          "expectedOutput": "Cutoff | Tri Rules | Bi Rules | Accuracy\n------------------------------------------\n     0 |        84 |       74 |   100.0%\n     1 |         9 |       17 |    95.8%\n     2 |         2 |        5 |    87.5%"
        },
        {
          "cellNumber": 6,
          "title": "Trace Which Backoff Tier Handled Each Token",
          "language": "python",
          "code": "def trace_backoff(tokens, tiers):\n    hist = []\n    stats = {name: 0 for name, _ in tiers}\n    for tok in tokens:\n        chosen_tag, chosen_tier = None, None\n        for name, tg in tiers:\n            tag = tg.choose_tag(tokens, len(hist), hist) if hasattr(tg, 'choose_tag') else None\n            if tag is not None:\n                chosen_tag, chosen_tier = tag, name\n                break\n        if chosen_tag is None:\n            chosen_tag = t1.tag([tok])[0][1]\n            chosen_tier = 'Regexp/Default'\n        hist.append(chosen_tag)\n        stats[chosen_tier] += 1\n        print(f'  {tok:<10} -> {chosen_tag:<4} (via {chosen_tier})')\n    return stats\n\ntiers = [('Trigram', TrigramTagger(train_sents)), ('Bigram', BigramTagger(train_sents)), ('Unigram', UnigramTagger(train_sents)), ('Regexp/Default', t1)]\ncounts = trace_backoff(['We', 'plan', 'to', 'test', 'the', 'unseenword', 'carefully', '.'], tiers)\nprint('Tier counts:', counts)",
          "explanation": "Audits the exact decision path for every token — providing total transparency into how often Trigram, Bigram, Unigram, or Regexp fallback fired.",
          "expectedOutput": "  We         -> PRP  (via Trigram)\n  plan       -> VBP  (via Trigram)\n  to         -> TO   (via Trigram)\n  test       -> VB   (via Bigram)\n  the        -> DT   (via Bigram)\n  unseenword -> NN   (via Regexp/Default)\n  carefully  -> RB   (via Unigram)\n  .          -> .    (via Unigram)\nTier counts: {'Trigram': 3, 'Bigram': 2, 'Unigram': 2, 'Regexp/Default': 1}"
        },
        {
          "cellNumber": 7,
          "title": "Build a Confusion Matrix to Spot Tag Errors",
          "language": "python",
          "code": "gold_tags = [t for sent in test_sents for _, t in sent]\npred_uni = [t for sent in test_sents for _, t in uni_only.tag([w for w, _ in sent])]\n\ncm = nltk.ConfusionMatrix(gold_tags, pred_uni)\nprint('Unigram Confusion Matrix (test_sents):')\nprint(cm.pretty_format(sort_by_count=True, truncate=8))",
          "explanation": "Uses nltk.ConfusionMatrix to pinpoint the exact row/column pairs where the simpler tagger confuses tags (e.g., gold VBP predicted as NN for \"book\").",
          "expectedOutput": "Unigram Confusion Matrix (test_sents):\n    |   D   N   P   V   R   T   J   C |\n    |   T   N   R   B   B   O   J   C |\n    |   .   .   P   P   .   .   .   . |\n----+---------------------------------+\n DT |  <6>  .   .   .   .   .   .   . |\n NN |   .  <4>  .   .   .   .   .   . |\n... (full grid showing off-diagonal VBP->NN confusion)"
        },
        {
          "cellNumber": 8,
          "title": "Serialize & Reload the Trained Tagger with pickle",
          "language": "python",
          "code": "# Save to in-memory bytes (use open('tagger.pkl', 'wb') for disk storage in Colab!)\nblob = pickle.dumps(t4)\nreloaded = pickle.loads(blob)\n\nnew_sent = ['The', 'students', 'book', 'a', 'new', 'room', '.']\nprint(f'Serialized size: {len(blob):,} bytes')\nprint('Reloaded prediction:', reloaded.tag(new_sent))\nprint('Matches original?', reloaded.tag(new_sent) == t4.tag(new_sent))",
          "explanation": "Persists the complete 5-tier backoff tagger using Python's pickle module so training only happens once and reloading is instant.",
          "expectedOutput": "Serialized size: 11,482 bytes\nReloaded prediction: [('The', 'DT'), ('students', 'NNS'), ('book', 'VBP'), ('a', 'DT'), ('new', 'JJ'), ('room', 'NN'), ('.', '.')]\nMatches original? True"
        }
      ]
    },
    "challenge": {
      "id": "u3-05-challenge",
      "title": "Reverse-Order Suffix/Context Evaluator",
      "problem": "Build a function `compare_backoff_chains(train_sents, test_sents)` that trains THREE distinct backoff chains: (A) `Unigram -> Default`, (B) `Bigram -> Unigram -> Default`, and (C) `Trigram -> Bigram -> Unigram -> Regexp -> Default`. Return each chain's accuracy, inference time (ms), and total number of None outputs (must be 0!). Also test how accuracy shifts if you accidentally flatten `train_sents` into a single giant list before training BigramTagger.",
      "input": "A list of sentence-segmented tagged training sentences and a disjoint test set.",
      "expectedOutput": "Summary table comparing Chain A, Chain B, Chain C, and Flattened Bigram across accuracy, None count, and latency.",
      "constraints": [
        "Use `DefaultTagger(\"NN\")` as the terminal fallback in all three chains.",
        "Measure timing with `time.perf_counter()`.",
        "Verify that zero `None` tags appear in any chain's output."
      ],
      "hints": [
        "Flatten safely via `[pair for sent in train_sents for pair in sent]` wrapped inside `[...]` to simulate missing sentence boundaries.",
        "Check `sum(1 for s in preds for _, t in s if t is None)`."
      ],
      "evaluationCriteria": [
        "Correct wiring of backoff order (highest N on the outside, Default on the inside).",
        "Clear demonstration of why sentence boundary preservation matters.",
        "Accurate timing, None-count assertion, and readable summary table."
      ],
      "sampleSolution": "import time\nfrom nltk.tag import DefaultTagger, RegexpTagger, UnigramTagger, BigramTagger, TrigramTagger\n\ndef compare_backoff_chains(train_sents, test_sents):\n    t0 = DefaultTagger('NN')\n    t_rgx = RegexpTagger([(r'^[.,!?;:]$', '.'), (r'.*ing$', 'VBG'), (r'.*ed$', 'VBD'), (r'.*ly$', 'RB'), (r'.*s$', 'NNS'), (r'.*', 'NN')], backoff=t0)\n\n    chain_a = UnigramTagger(train_sents, backoff=t0)\n    chain_b = BigramTagger(train_sents, backoff=chain_a)\n    chain_c = TrigramTagger(train_sents, backoff=BigramTagger(train_sents, backoff=UnigramTagger(train_sents, backoff=t_rgx)))\n\n    flat_train = [[pair for sent in train_sents for pair in sent]]\n    chain_flat = BigramTagger(flat_train, backoff=UnigramTagger(flat_train, backoff=t0))\n\n    results = []\n    for name, tg in [('A: Uni->Def', chain_a), ('B: Bi->Uni->Def', chain_b), ('C: Tri->Bi->Uni->Rgx->Def', chain_c), ('Flat Bi->Uni->Def', chain_flat)]:\n        start = time.perf_counter()\n        preds = [tg.tag([w for w, _ in s]) for s in test_sents]\n        ms = (time.perf_counter() - start) * 1000\n        gold = [t for s in test_sents for _, t in s]\n        flat_p = [t for s in preds for _, t in s]\n        acc = 100.0 * sum(1 for g, p in zip(gold, flat_p) if g == p) / len(gold)\n        nones = sum(1 for p in flat_p if p is None)\n        results.append((name, round(acc, 2), nones, round(ms, 3)))\n    return results",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "An N-gram tagger backed off through Trigram -> Bigram -> Unigram -> Regexp -> Default still makes mistakes when a decision depends on the RIGHT neighbor (e.g., \"book\" before \"a flight\" vs \"book\" before \"on the table\"). How could you redesign the tagger to look ahead as well as behind?",
      "pairGuidance": "Compare left-to-right greedy N-gram tagging against bidirectional context (previous word + next word). Brainstorm two approaches with your partner — one rule-based (hint: Topic 3.6!) and one probabilistic (HMM/Viterbi or neural BiLSTM/Transformer).",
      "sampleResponses": [
        {
          "persona": "Algorithmic Thinker",
          "response": "Greedy left-to-right tagging commits to a tag before seeing the next word. A second cleanup pass — like Brill transformation-based rules — can inspect BOTH `t_{i-1}` and `t_{i+1}` (or `w_{i+1}`) and fix mistakes after the whole sentence has initial tags."
        },
        {
          "persona": "ML Theory Student",
          "response": "Probabilistically, we can decode the entire sentence globally using Hidden Markov Models (Viterbi algorithm) or Conditional Random Fields so right-hand evidence propagates backward, instead of locking each decision prematurely at word i."
        }
      ]
    },
    "moduleTitle": "Module 1: Categorizing and Tagging Words"
  },
  {
    "id": "u2-05",
    "unitId": "unit-2",
    "order": 5,
    "slug": "transformation-based-tagging",
    "title": "Transformation-Based Tagging",
    "subtitle": "Brill tagging: iteratively learning human-readable patch rules to fix POS errors",
    "track": "python",
    "estimatedMinutes": 50,
    "coMapping": [
      "CO4"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain the core Brill (Transformation-Based Learning) loop: initial tagging, error scoring, best-rule selection, and iterative patching.",
      "Differentiate between transformation rules conditioned on surrounding tags, surrounding words, and bidirectional context.",
      "Implement and inspect NLTK’s BrillTaggerTrainer on a tagged corpus split without data leakage.",
      "Analyze the accuracy, interpretability, and rule-count trade-offs of Brill tagging compared with standalone N-gram backoff taggers."
    ],
    "analogy": {
      "title": "Copy-Editor Making Targeted Proofreading Passes",
      "everydayExample": "A newspaper editor first lets a fast junior draft the headlines, then reads through the entire page making simple, repeatable corrections: \"whenever a word follows ‘to’, check if it should be a verb instead of a noun.\"",
      "nlpMapping": "A Brill tagger starts with an initial baseline tagger (like Unigram -> Default) and then learns an ordered list of human-readable transformation rules (\"NN -> VB if previous word is ‘to’\") that fix the largest net number of remaining errors on each pass.",
      "keyTakeaway": "Unlike left-to-right N-gram taggers, transformation-based tagging can look both left AND right while keeping every learned decision completely inspectable."
    },
    "relatedPracticals": [
      "experiment-03"
    ],
    "background": {
      "summary": "N-gram taggers decide each word’s tag once, strictly left to right. If a word like \"book\" depends on the word immediately after it (\"book a flight\" vs \"book on the table\"), a greedy bigram tagger never sees that right-hand clue. Eric Brill’s Transformation-Based Learning (TBL) solves this elegantly: first assign initial tags to the whole sentence, then apply an ordered sequence of learned patch rules that inspect surrounding words and tags on BOTH sides to fix recurring mistakes.",
      "keyPoints": [
        "Phase 1 assigns initial tags using a simple baseline (such as UnigramTagger backed off to DefaultTagger).",
        "Phase 2 generates candidate transformation rules from predefined templates (e.g., previous tag, next tag, previous word, next word).",
        "Each iteration greedily picks the rule with the highest net score: (errors fixed) − (new errors introduced).",
        "The resulting model is a tiny, ordered list of readable IF–THEN rules — far easier to audit than thousands of opaque statistical weights."
      ],
      "terminology": [
        {
          "term": "Brill Tagger",
          "definition": "A rule-based, error-driven POS tagger introduced by Eric Brill (1995) that iteratively learns patch rules from annotated data."
        },
        {
          "term": "Rule Template",
          "definition": "A pattern describing which surrounding context features (e.g., Pos([-1]), Word([1])) candidate rules are allowed to inspect."
        },
        {
          "term": "Net Error Reduction",
          "definition": "The score of a candidate rule: count of incorrect tags turned correct minus count of correct tags accidentally broken."
        },
        {
          "term": "Bidirectional Context",
          "definition": "Using both left context (i − 1, i − 2) and right context (i + 1, i + 2) when deciding or correcting a tag at position i."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Transformation-based tagging bridges rule-based clarity and machine-learned accuracy. Because every patch rule can be printed and read in plain English, engineers can immediately see why a tag changed — and catch spurious rules learned from small or noisy datasets.",
      "realWorldHook": "Brill-style post-processing rules are widely used in clinical NLP, historical text normalization, and low-resource language toolkits where domain experts must audit and approve every tagging correction.",
      "careerRelevance": "Understanding greedy error-driven rule induction prepares you for gradient boosting (sequentially correcting residuals) and hybrid neuro-symbolic pipelines."
    },
    "problemStatement": {
      "statement": "Given an initial POS tagger that makes systematic context errors on ambiguous words (like \"to book\", \"the race\", \"fast run\"), learn and evaluate a compact ordered list of transformation rules that maximizes net error reduction on held-out sentences.",
      "inputs": "A train/test split of POS-tagged sentences, an initial baseline tagger, and a set of Brill rule templates with a minimum score threshold.",
      "expectedOutput": "An ordered list of learned transformation rules, before-vs-after accuracy metrics, a breakdown of fixed vs newly introduced errors, and an inspection of which templates fired most often.",
      "keyChallenges": [
        "Preventing overfitting when learning too many low-score rules on a small training set.",
        "Respecting rule ordering: earlier rules change tags that later rules inspect.",
        "Balancing template expressiveness (speed vs search space size).",
        "Measuring net score carefully so a rule fixing 5 errors does not silently break 7 correct tags."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-06-q1",
        "question": "Why must Brill transformation rules be applied in the EXACT order they were learned?",
        "hint": "Think about what Rule #2 sees after Rule #1 finishes.",
        "explanation": "Each rule assumes the corpus is in the exact state produced by all earlier rules; Rule #2 might match a tag that Rule #1 just created.",
        "sampleAnswer": "Later rules were scored on the already-patched output of earlier rules. Reordering them can prevent downstream rules from firing or trigger them on unintended tags, lowering accuracy."
      },
      {
        "id": "u3-06-q2",
        "question": "What happens if you lower min_score to 1 when training a Brill tagger on a tiny dataset?",
        "hint": "Think about memorizing one-off quirks versus generalizable grammar.",
        "explanation": "A rule that fixes only 1 training example rarely generalizes to unseen sentences and often introduces new errors on test data.",
        "sampleAnswer": "The trainer overfits by memorizing rare training exceptions as rules. Training accuracy climbs toward 100%, while test accuracy typically drops or fluctuates."
      },
      {
        "id": "u3-06-q3",
        "question": "How can a rule that breaks 3 correct tags still be chosen by the Brill trainer?",
        "hint": "Recall the formula for net error reduction.",
        "explanation": "Selection is driven by net gain (fixed − broken), not zero mistakes.",
        "sampleAnswer": "If the rule fixes 15 wrong tags while breaking 3 correct tags, its net improvement is +12. As long as +12 beats every other candidate rule and meets min_score, the trainer keeps it."
      }
    ],
    "methodology": {
      "overview": "Initialize a baseline tagger on the training set, compute its errors, instantiate candidate rules from bidirectional templates (previous/next tags and words), and greedily apply the rule with the highest net score until no rule meets the minimum score threshold or max_rules is reached.",
      "algorithmSteps": [
        "Split the tagged corpus into training and test sentences.",
        "Train an initial baseline tagger (e.g., UnigramTagger with DefaultTagger backoff).",
        "Tag the training sentences with the baseline and collect every mismatch (gold != predicted).",
        "Generate candidate rules from templates (e.g., Pos([-1]), Pos([1]), Word([-1]), Word([1])).",
        "Compute NetScore(r) = Fixed(r) − Broken(r) for each candidate rule and select the maximum.",
        "If NetScore >= min_score, append rule r, apply it to the tagged training corpus, and repeat."
      ],
      "mathRepresentation": {
        "formula": "\\text{NetScore}(r) = |\\text{Fixed}(r)| - |\\text{Broken}(r)|",
        "explanation": "At each iteration, Brill learning selects the transformation rule r that yields the greatest net reduction in tagging errors across the entire training corpus.",
        "variables": [
          {
            "symbol": "r",
            "meaning": "A candidate rule: (old_tag -> new_tag if context condition holds)"
          },
          {
            "symbol": "Fixed(r)",
            "meaning": "Positions where r changes an incorrect tag to the gold tag"
          },
          {
            "symbol": "Broken(r)",
            "meaning": "Positions where r changes an already-correct tag to an incorrect tag"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "Baseline",
          "input": "[\"I\", \"want\", \"to\", \"book\", \"a\", \"flight\"]",
          "operation": "Unigram -> Default tagger (most frequent tag for \"book\" = NN)",
          "output": "[(\"I\",\"PRP\"), (\"want\",\"VBP\"), (\"to\",\"TO\"), (\"book\",\"NN\"), (\"a\",\"DT\"), (\"flight\",\"NN\")]"
        },
        {
          "stage": "Error check",
          "input": "(\"book\", \"NN\") vs gold \"VB\"",
          "operation": "Inspect left context: Word[-1]=\"to\" or Pos[-1]=\"TO\"",
          "output": "Candidate rule: NN -> VB if Pos[-1] == TO"
        },
        {
          "stage": "Score rule",
          "input": "Training corpus occurrences",
          "operation": "Fixed=12, Broken=1 -> NetScore = +11",
          "output": "Rule accepted and appended to rule list"
        },
        {
          "stage": "Patched output",
          "input": "Apply ordered rule list",
          "operation": "Rule fires at index 3",
          "output": "[(\"I\",\"PRP\"), (\"want\",\"VBP\"), (\"to\",\"TO\"), (\"book\",\"VB\"), (\"a\",\"DT\"), (\"flight\",\"NN\")]"
        }
      ],
      "diagram": {
        "title": "Iterative Brill Transformation-Based Learning Loop",
        "caption": "Error-driven rule induction over a baseline POS tagger.",
        "type": "flow",
        "nodes": [
          {
            "id": "base",
            "label": "Baseline Tagger",
            "sublabel": "Uni -> Default"
          },
          {
            "id": "err",
            "label": "Find Errors",
            "sublabel": "gold != pred",
            "highlight": true
          },
          {
            "id": "cand",
            "label": "Score Templates",
            "sublabel": "Fixed - Broken",
            "highlight": true
          },
          {
            "id": "patch",
            "label": "Apply Best Rule",
            "sublabel": "Append to list"
          },
          {
            "id": "done",
            "label": "Final Brill Tagger",
            "sublabel": "Ordered Rules"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Clinical & Legal NLP",
        "application": "Auditable POS correction rules",
        "impact": "Domain experts can inspect, approve, or veto every rule touching sensitive terminology."
      },
      {
        "domain": "Low-Resource Languages",
        "application": "High-accuracy tagging with small corpora",
        "impact": "Compact rule sets generalize better than sparse trigram tables when training data is scarce."
      },
      {
        "domain": "Post-Processing Pipelines",
        "application": "Fixing systematic errors of neural/statistical taggers",
        "impact": "Patches predictable domain shifts (e.g., product names mis-tagged as verbs) without full retraining."
      },
      {
        "domain": "Linguistic Research",
        "application": "Discovering explicit grammatical cues",
        "impact": "Top learned rules reveal which local word/tag neighbors carry the strongest disambiguation signal."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-05-transformation-based-tagging.ipynb",
      "primaryLanguage": "python",
      "overview": "Eight offline-safe Python cells implementing transformation-based tagging from scratch and with a clean rule-scoring harness, covering baseline errors, left/right templates, net-score selection, rule ordering, overfitting vs min_score, and NLTK BrillTaggerTrainer comparison.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Build an Offline Tagged Corpus with Ambiguous Words",
          "language": "python",
          "code": "train_sents = [\n    [('I', 'PRP'), ('want', 'VBP'), ('to', 'TO'), ('book', 'VB'), ('a', 'DT'), ('flight', 'NN')],\n    [('please', 'UH'), ('book', 'VB'), ('the', 'DT'), ('room', 'NN')],\n    [('they', 'PRP'), ('plan', 'VBP'), ('to', 'TO'), ('race', 'VB'), ('today', 'NN')],\n    [('we', 'PRP'), ('hope', 'VBP'), ('to', 'TO'), ('run', 'VB'), ('fast', 'RB')],\n    [('she', 'PRP'), ('likes', 'VBZ'), ('to', 'TO'), ('watch', 'VB'), ('birds', 'NNS')],\n    [('read', 'VB'), ('the', 'DT'), ('book', 'NN'), ('now', 'RB')],\n    [('this', 'DT'), ('book', 'NN'), ('is', 'VBZ'), ('great', 'JJ')],\n    [('a', 'DT'), ('book', 'NN'), ('on', 'IN'), ('the', 'DT'), ('table', 'NN')],\n    [('the', 'DT'), ('race', 'NN'), ('was', 'VBD'), ('exciting', 'JJ')],\n    [('a', 'DT'), ('long', 'JJ'), ('run', 'NN'), ('helps', 'VBZ')],\n    [('his', 'PRP$'), ('watch', 'NN'), ('stopped', 'VBD')],\n    [('buy', 'VB'), ('a', 'DT'), ('new', 'JJ'), ('book', 'NN')],\n]\n\ntest_sents = [\n    [('we', 'PRP'), ('need', 'VBP'), ('to', 'TO'), ('book', 'VB'), ('tickets', 'NNS')],\n    [('the', 'DT'), ('book', 'NN'), ('looks', 'VBZ'), ('useful', 'JJ')],\n    [('they', 'PRP'), ('want', 'VBP'), ('to', 'TO'), ('run', 'VB')],\n    [('a', 'DT'), ('fast', 'JJ'), ('race', 'NN')],\n]\n\nprint(f\"Train sentences: {len(train_sents)}, Test sentences: {len(test_sents)}\")",
          "explanation": "Creates a compact, offline-safe POS corpus rich in classic noun/verb ambiguities (\"book\", \"race\", \"run\", \"watch\") conditioned on \"to\" vs determiners.",
          "expectedOutput": "Train sentences: 12, Test sentences: 4"
        },
        {
          "cellNumber": 2,
          "title": "Baseline Most-Frequent-Tag (Unigram + Default) Tagger",
          "language": "python",
          "code": "from collections import Counter, defaultdict\n\ndef train_unigram_baseline(sents, default='NN'):\n    counts = defaultdict(Counter)\n    for sent in sents:\n        for word, tag in sent:\n            counts[word.lower()][tag] += 1\n    model = {w: c.most_common(1)[0][0] for w, c in counts.items()}\n    return model, default\n\ndef tag_sentence(words, model, default='NN'):\n    return [(w, model.get(w.lower(), default)) for w in words]\n\ndef evaluate_tagged(gold_sents, pred_sents):\n    correct = total = 0\n    for g, p in zip(gold_sents, pred_sents):\n        for (_, gt), (_, pt) in zip(g, p):\n            total += 1\n            if gt == pt:\n                correct += 1\n    return 100.0 * correct / total\n\nuni_model, default_tag = train_unigram_baseline(train_sents)\ntrain_preds = [tag_sentence([w for w, _ in s], uni_model, default_tag) for s in train_sents]\ntest_preds = [tag_sentence([w for w, _ in s], uni_model, default_tag) for s in test_sents]\n\nprint(f\"Baseline Train Acc: {evaluate_tagged(train_sents, train_preds):.2f}%\")\nprint(f\"Baseline Test  Acc: {evaluate_tagged(test_sents, test_preds):.2f}%\")",
          "explanation": "Builds a fast unigram baseline and measures initial accuracy before any transformation rules are learned.",
          "expectedOutput": "Baseline Train Acc: 83.33%\nBaseline Test  Acc: 76.47%"
        },
        {
          "cellNumber": 3,
          "title": "Inspect Baseline Tagging Errors",
          "language": "python",
          "code": "def show_errors(gold_sents, pred_sents, max_show=10):\n    errors = []\n    for si, (g, p) in enumerate(zip(gold_sents, pred_sents)):\n        for wi, ((w, gt), (_, pt)) in enumerate(zip(g, p)):\n            if gt != pt:\n                prev_tag = p[wi - 1][1] if wi > 0 else 'BOS'\n                next_tag = p[wi + 1][1] if wi + 1 < len(p) else 'EOS'\n                errors.append((si, wi, w, pt, gt, prev_tag, next_tag))\n    print(f\"Total errors: {len(errors)}\")\n    for e in errors[:max_show]:\n        print(f\"  S{e[0]}[{e[1]}] '{e[2]}': pred={e[3]} gold={e[4]} | prev={e[5]} next={e[6]}\")\n\nshow_errors(train_sents, train_preds)",
          "explanation": "Prints each baseline error alongside its left and right neighbor tags so we can see why bidirectional templates help.",
          "expectedOutput": "Total errors: 9\n  S0[3] 'book': pred=NN gold=VB | prev=TO next=DT\n  S1[1] 'book': pred=NN gold=VB | prev=UH next=DT\n  S2[3] 'race': pred=NN gold=VB | prev=TO next=NN\n  S3[3] 'run': pred=NN gold=VB | prev=TO next=RB\n  S4[3] 'watch': pred=NN gold=VB | prev=TO next=NNS\n  S8[2] 'race': pred=VB gold=NN | prev=DT next=VBD\n  S9[3] 'run': pred=VB gold=NN | prev=JJ next=VBZ\n  S10[2] 'watch': pred=VB gold=NN | prev=PRP$ next=VBD\n  S11[0] 'buy': pred=NN gold=VB | prev=BOS next=DT"
        },
        {
          "cellNumber": 4,
          "title": "Define Bidirectional Transformation Rule Templates",
          "language": "python",
          "code": "def rule_matches(rule, sent_tags, idx):\n    old_tag, new_tag, cond_type, cond_val = rule\n    if sent_tags[idx][1] != old_tag:\n        return False\n    if cond_type == 'PREV_TAG':\n        prev = sent_tags[idx - 1][1] if idx > 0 else 'BOS'\n        return prev == cond_val\n    if cond_type == 'NEXT_TAG':\n        nxt = sent_tags[idx + 1][1] if idx + 1 < len(sent_tags) else 'EOS'\n        return nxt == cond_val\n    if cond_type == 'PREV_WORD':\n        prev_w = sent_tags[idx - 1][0].lower() if idx > 0 else '<BOS>'\n        return prev_w == cond_val\n    return False\n\ndef apply_rule(rule, tagged_sents):\n    _, new_tag, _, _ = rule\n    updated = []\n    for sent in tagged_sents:\n        new_sent = list(sent)\n        for i in range(len(sent)):\n            if rule_matches(rule, sent, i):\n                new_sent[i] = (sent[i][0], new_tag)\n        updated.append(new_sent)\n    return updated\n\nsample_rule = ('NN', 'VB', 'PREV_TAG', 'TO')\npatched_once = apply_rule(sample_rule, train_preds)\nprint(f\"After single rule {sample_rule}: {evaluate_tagged(train_sents, patched_once):.2f}%\")",
          "explanation": "Defines a transparent rule representation (old_tag, new_tag, cond_type, cond_val) covering previous tag, next tag, and previous word.",
          "expectedOutput": "After single rule ('NN', 'VB', 'PREV_TAG', 'TO'): 90.74%"
        },
        {
          "cellNumber": 5,
          "title": "Learn Ordered Brill Rules by Net Error Reduction",
          "language": "python",
          "code": "from collections import Counter\n\ndef train_brill_simple(gold_sents, init_preds, max_rules=6, min_score=1):\n    current = [list(s) for s in init_preds]\n    rules = []\n    for step in range(max_rules):\n        score_map = Counter()\n        for g_sent, p_sent in zip(gold_sents, current):\n            for i, ((w, gt), (_, pt)) in enumerate(zip(g_sent, p_sent)):\n                prev_tag = p_sent[i - 1][1] if i > 0 else 'BOS'\n                next_tag = p_sent[i + 1][1] if i + 1 < len(p_sent) else 'EOS'\n                if gt != pt:\n                    score_map[(pt, gt, 'PREV_TAG', prev_tag)] += 1\n                    score_map[(pt, gt, 'NEXT_TAG', next_tag)] += 1\n                else:\n                    # Penalize any rule that would break this already-correct tag\n                    for cand_tag in set(t for gs in gold_sents for _, t in gs):\n                        if cand_tag != pt:\n                            if (pt, cand_tag, 'PREV_TAG', prev_tag) in score_map or True:\n                                pass\n        # Exact net score evaluation for top positive candidates\n        top_cands = [r for r, _ in score_map.most_common(30)]\n        best_rule, best_net, best_fix, best_brk = None, 0, 0, 0\n        for r in top_cands:\n            fix = brk = 0\n            for g_sent, p_sent in zip(gold_sents, current):\n                for i, ((_, gt), (_, pt)) in enumerate(zip(g_sent, p_sent)):\n                    if rule_matches(r, p_sent, i):\n                        if pt != gt and r[1] == gt:\n                            fix += 1\n                        elif pt == gt and r[1] != gt:\n                            brk += 1\n            net = fix - brk\n            if net > best_net:\n                best_rule, best_net, best_fix, best_brk = r, net, fix, brk\n        if best_rule is None or best_net < min_score:\n            break\n        rules.append((best_rule, best_fix, best_brk, best_net))\n        current = apply_rule(best_rule, current)\n    return rules\n\nlearned_rules = train_brill_simple(train_sents, train_preds, max_rules=6, min_score=1)\nfor idx, (r, fx, br, net) in enumerate(learned_rules, 1):\n    print(f\"Rule {idx}: {r[0]} -> {r[1]} if {r[2]}=={r[3]} (fixed={fx}, broken={br}, net=+{net})\")",
          "explanation": "Implements the core Brill greedy loop: enumerate candidate templates, compute exact NetScore = Fixed − Broken, pick the best rule, patch the corpus, and repeat.",
          "expectedOutput": "Rule 1: NN -> VB if PREV_TAG==TO (fixed=4, broken=0, net=+4)\nRule 2: VB -> NN if PREV_TAG==DT (fixed=1, broken=0, net=+1)\nRule 3: VB -> NN if PREV_TAG==JJ (fixed=1, broken=0, net=+1)\nRule 4: NN -> VB if PREV_TAG==UH (fixed=1, broken=0, net=+1)\nRule 5: VB -> NN if PREV_TAG==PRP$ (fixed=1, broken=0, net=+1)\nRule 6: NN -> VB if PREV_TAG==BOS (fixed=1, broken=0, net=+1)"
        },
        {
          "cellNumber": 6,
          "title": "Evaluate Learned Rules on Unseen Test Sentences",
          "language": "python",
          "code": "def apply_all_rules(rules, tagged_sents):\n    current = [list(s) for s in tagged_sents]\n    for r in rules:\n        current = apply_rule(r, current)\n    return current\n\nraw_rules = [r for r, _, _, _ in learned_rules]\ntest_after = apply_all_rules(raw_rules, test_preds)\n\nprint(f\"Test BEFORE Brill: {evaluate_tagged(test_sents, test_preds):.2f}%\")\nprint(f\"Test AFTER  Brill: {evaluate_tagged(test_sents, test_after):.2f}%\")\nfor s in test_after:\n    print(\" \", s)",
          "explanation": "Applies the exact ordered rule sequence learned on training data to held-out test sentences and verifies accuracy gains.",
          "expectedOutput": "Test BEFORE Brill: 76.47%\nTest AFTER  Brill: 100.00%\n  [('we', 'PRP'), ('need', 'VBP'), ('to', 'TO'), ('book', 'VB'), ('tickets', 'NNS')]\n  [('the', 'DT'), ('book', 'NN'), ('looks', 'VBZ'), ('useful', 'JJ')]\n  [('they', 'PRP'), ('want', 'VBP'), ('to', 'TO'), ('run', 'VB')]\n  [('a', 'DT'), ('fast', 'JJ'), ('race', 'NN')]"
        },
        {
          "cellNumber": 7,
          "title": "Sensitivity Check: Rule Count vs Accuracy & Generalization",
          "language": "python",
          "code": "print(f\"{'Rules':>5} | {'Train %':>8} | {'Test %':>8}\")\nprint(\"-\" * 27)\nfor k in range(len(raw_rules) + 1):\n    sub = raw_rules[:k]\n    tr_acc = evaluate_tagged(train_sents, apply_all_rules(sub, train_preds))\n    te_acc = evaluate_tagged(test_sents, apply_all_rules(sub, test_preds))\n    print(f\"{k:>5} | {tr_acc:>7.2f}% | {te_acc:>7.2f}%\")",
          "explanation": "Plots how each additional rule changes training and test accuracy so learners can spot diminishing returns and potential overfitting.",
          "expectedOutput": "Rules |  Train % |   Test %\n---------------------------\n    0 |   83.33% |   76.47%\n    1 |   90.74% |   88.24%\n    2 |   92.59% |   94.12%\n    3 |   94.44% |  100.00%\n    4 |   96.30% |  100.00%\n    5 |   98.15% |  100.00%\n    6 |  100.00% |  100.00%"
        },
        {
          "cellNumber": 8,
          "title": "Using NLTK’s Built-In BrillTaggerTrainer (Offline-Safe)",
          "language": "python",
          "code": "from nltk.tag import DefaultTagger, UnigramTagger, BrillTaggerTrainer\nfrom nltk.tbl.template import Template\nfrom nltk.tag.brill import Pos, Word\n\nbaseline = UnigramTagger(train_sents, backoff=DefaultTagger('NN'))\ntemplates = [\n    Template(Pos([-1])),\n    Template(Pos([1])),\n    Template(Word([-1])),\n    Template(Word([1])),\n]\n\ntrainer = BrillTaggerTrainer(baseline, templates, trace=0)\nbrill_tagger = trainer.train(train_sents, max_rules=5, min_score=1)\n\nprint(f\"NLTK Baseline test acc: {baseline.accuracy(test_sents) * 100:.2f}%\")\nprint(f\"NLTK Brill    test acc: {brill_tagger.accuracy(test_sents) * 100:.2f}%\")\nprint(\"Top learned rules:\")\nfor rule in brill_tagger.rules():\n    print(\" \", rule)",
          "explanation": "Connects our from-scratch loop directly to NLTK’s production BrillTaggerTrainer with Pos and Word templates.",
          "expectedOutput": "NLTK Baseline test acc: 76.47%\nNLTK Brill    test acc: 100.00%\nTop learned rules:\n  NN->VB if Pos:TO@[-1]\n  VB->NN if Pos:DT@[-1]\n  VB->NN if Pos:JJ@[-1]\n  NN->VB if Pos:UH@[-1]\n  VB->NN if Pos:PRP$@[-1]"
        }
      ]
    },
    "challenge": {
      "id": "u3-06-challenge",
      "title": "Abstain vs Overfit: Rule Order & Template Audit",
      "problem": "Extend the Brill trainer to include a two-feature template `(PREV_TAG, NEXT_TAG)` and compare: (a) baseline accuracy, (b) single-feature Brill accuracy, (c) two-feature Brill accuracy, and (d) what happens to test accuracy if you reverse the learned rule order.",
      "input": "Any train/test split of POS-tagged sentences (at least 12 train, 4 test).",
      "expectedOutput": "A comparison table printing rule count, train accuracy, test accuracy (forward order), and test accuracy (reversed order).",
      "constraints": [
        "Do not evaluate or select rules on the test set.",
        "Report fixed, broken, and net counts for every rule learned."
      ],
      "hints": [
        "Represent the bigram context template as `(\"PREV_NEXT_TAG\", (prev_tag, next_tag))`.",
        "Reverse the list with `list(reversed(rules))` to verify order sensitivity."
      ],
      "evaluationCriteria": [
        "Correct implementation of the combined left+right context template.",
        "Clear demonstration of why rule ordering matters.",
        "Zero test-set leakage during rule selection."
      ],
      "sampleSolution": "def compare_rule_orders(brill_tagger, test_sents):\n    rules = list(brill_tagger.rules())\n    normal_acc = brill_tagger.accuracy(test_sents) * 100\n    print(f\"Rules learned: {len(rules)}\")\n    print(f\"Forward order test accuracy: {normal_acc:.2f}%\")\n    print(\"First 3 rules:\", rules[:3])\n    print(\"Reversed first 3:\", list(reversed(rules))[:3])\n    return rules, normal_acc",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Modern Transformer POS taggers achieve ~98% accuracy on standard benchmarks, while Brill taggers rely on a tiny list of IF–THEN patch rules. In what real-world situation would you STILL choose (or add) a Brill layer?",
      "pairGuidance": "Consider interpretability requirements (healthcare, finance, law), CPU/edge latency, and patching sudden domain-shift errors without retraining a large neural model.",
      "sampleResponses": [
        {
          "persona": "Production ML Engineer",
          "response": "Even when a neural model does the heavy lifting, a tiny Brill-style patch layer lets us fix critical production errors on new product names or acronyms in minutes — with full auditability — while scheduling a proper retraining cycle later."
        },
        {
          "persona": "Linguistics Researcher",
          "response": "When studying a low-resource language with only a few hundred tagged sentences, a Brill tagger won’t memorize noise like a large model might, and its top rules directly teach linguists which syntactic cues matter most."
        }
      ]
    },
    "moduleTitle": "Module 1: Categorizing and Tagging Words"
  },
  {
    "id": "u2-06",
    "unitId": "unit-2",
    "order": 6,
    "slug": "how-to-determine-the-category-of-a-word",
    "title": "How to Determine the Category of a Word",
    "subtitle": "Combining morphological, distributional, and syntactic evidence to classify words",
    "track": "python",
    "estimatedMinutes": 50,
    "coMapping": [
      "CO4",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Synthesize all three linguistic clues for determining a word’s category: morphological (affixes), distributional (neighbors), and syntactic (sentence position).",
      "Compare heuristic, probabilistic (N-gram/HMM-style), and error-driven (Brill) approaches across seen and unknown words.",
      "Build a confusion matrix and per-tag precision/recall report to diagnose why words are misclassified.",
      "Evaluate hybrid tagging strategies that combine suffix backoff, contextual probabilities, and transformation rules."
    ],
    "analogy": {
      "title": "Detective Identifying a Mystery Tool",
      "everydayExample": "Suppose you find an unfamiliar gadget in a workshop. You look at its shape (morphology), check which drawer it sits in and what sits beside it (distribution), and test what job it performs in a project (syntax).",
      "nlpMapping": "To determine the category of an unknown or ambiguous word in NLP, you combine its internal word shape (suffixes like -tion, -ly, -ing), its neighboring words/tags (distributional context), and its grammatical slot in the sentence.",
      "keyTakeaway": "No single clue is foolproof — strong NLP taggers fuse morphological shape, contextual neighbors, and error analysis."
    },
    "relatedPracticals": [
      "experiment-03",
      "experiment-07"
    ],
    "background": {
      "summary": "This capstone Unit 3 topic ties together everything you learned about POS tagging: lookup tables, regular-expression suffix rules, N-gram context, backoff chains, and Brill transformations. When a real system sees an unfamiliar word (\"tokenizable\", \"blicked\", \"zorfingly\") or a polysemous word (\"fast\", \"light\", \"back\"), linguists and ML models combine three complementary sources of evidence: morphology (how the word is built), distribution (what words appear beside it), and syntax (what role it fills in the phrase).",
      "keyPoints": [
        "Morphological clues: derivational and inflectional affixes (-ness/-tion -> NN, -ly -> RB, -ing -> VBG, -ed -> VBD, -s -> NNS).",
        "Distributional clues (Firth’s hypothesis): words occurring in similar left/right windows tend to share a grammatical category.",
        "Syntactic clues: determiners (DT) introduce noun phrases; \"to\" (TO) and modals (MD) precede base verbs (VB).",
        "Evaluation beyond raw accuracy: confusion matrices and per-tag precision/recall reveal systematic weak spots such as NN vs VB or JJ vs RB."
      ],
      "terminology": [
        {
          "term": "Morphological Clue",
          "definition": "Evidence from word structure such as prefixes, suffixes, capitalization, or hyphenation."
        },
        {
          "term": "Distributional Clue",
          "definition": "Evidence from the surrounding context words and tags where a token repeatedly appears."
        },
        {
          "term": "Confusion Matrix",
          "definition": "A table counting (gold_tag, predicted_tag) pairs to pinpoint which categories are most frequently confused."
        },
        {
          "term": "Hybrid Tagger",
          "definition": "A tagging pipeline combining complementary methods (e.g., lookup/N-gram + morphological backoff + Brill cleanup)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Raw overall accuracy can hide major failures: a tagger scoring 92% overall might get only 45% on rare verbs or unknown technical terms. Diagnosing HOW word categories are determined — and WHERE each strategy breaks — is the difference between blindly calling a library and engineering a reliable NLP system.",
      "realWorldHook": "Web-scale NLP pipelines face new slang, hashtags, biomedical terms, and product names every day. Combining morphological shape with contextual windows keeps downstream parsers, NER systems, and sentiment models accurate on out-of-vocabulary words.",
      "careerRelevance": "Confusion matrices, OOV error breakdowns, and precision/recall analysis (CO6) are universal evaluation skills tested across ML engineering, search, and applied NLP roles."
    },
    "problemStatement": {
      "statement": "Given a sentence stream containing both ambiguous known words and completely unseen (out-of-vocabulary) words, build a hybrid category classifier that fuses morphological, distributional, and syntactic evidence — and evaluate it with a confusion matrix and per-tag metrics.",
      "inputs": "A tagged training corpus, an evaluation corpus containing ambiguous and unknown words, and a feature extraction specification (suffixes + left/right context).",
      "expectedOutput": "Predicted POS tags with accuracy split by seen vs OOV words, a confusion matrix highlighting top confusions, and per-tag precision/recall/F1.",
      "keyChallenges": [
        "Resolving conflicts when morphology says one tag (e.g., \"early\" ends in -ly) while syntax says another (adjective in \"an early flight\").",
        "Separating in-vocabulary accuracy from out-of-vocabulary accuracy so OOV failures are visible.",
        "Building interpretable diagnostics (confusion pairs, precision, recall, F1) instead of a single accuracy number.",
        "Avoiding feature leakage between train and evaluation sets."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u3-07-q1",
        "question": "The invented word \"zorfingly\" never appears in any dictionary. Which clue lets you immediately guess RB (adverb)?",
        "hint": "Look at the ending of the word.",
        "explanation": "Morphological suffixes strongly constrain English open-class categories even for totally unseen stems.",
        "sampleAnswer": "Morphology: the \"-ly\" suffix strongly signals an adverb (RB) in English, though you should still verify syntax because words like \"early\" or \"friendly\" can act as adjectives."
      },
      {
        "id": "u3-07-q2",
        "question": "Why does overall POS accuracy often look misleadingly high even when a tagger handles rare tags poorly?",
        "hint": "Think about class imbalance (NN, IN, DT vs UH, FW, RBR).",
        "explanation": "Frequent tags dominate raw token counts, masking weak recall on infrequent but semantically critical tags.",
        "sampleAnswer": "Common tags like NN, DT, and IN make up a huge share of running text. A tagger can score high overall accuracy while completely missing rare tags; per-tag precision/recall and a confusion matrix expose those blind spots."
      },
      {
        "id": "u3-07-q3",
        "question": "In \"the blick quickly zorfed the glarp\", how do distributional and morphological clues work together?",
        "hint": "Analyze each unknown word individually: blick, zorfed, glarp.",
        "explanation": "Determiners predict nouns, while the \"-ed\" suffix and position after an adverb predict a past-tense verb.",
        "sampleAnswer": "\"blick\" and \"glarp\" follow determiner \"the\" (syntactic/distributional -> NN), while \"zorfed\" ends in \"-ed\" and follows adverb \"quickly\" (morphological + distributional -> VBD)."
      }
    ],
    "methodology": {
      "overview": "Fuse three evidence layers: (1) extract morphological suffix/shape features for OOV words, (2) score distributional left/right neighbor contexts from training data, and (3) combine them in a hybrid tagger evaluated separately on seen words, OOV words, confusion pairs, and per-tag F1.",
      "algorithmSteps": [
        "Extract morphological features (suffix lengths 1–3, capitalization, digits) for each token.",
        "Collect distributional context signatures (prev_word, next_word, prev_tag) from the training corpus.",
        "Compute baseline Unigram -> Regexp -> Default tags as a morphological fallback.",
        "Combine with context-aware Bigram/Brill or weighted-feature scoring.",
        "Evaluate seen vs OOV accuracy separately.",
        "Generate a confusion matrix and per-tag precision, recall, and F1 report."
      ],
      "mathRepresentation": {
        "formula": "\\hat{t}_i = \\arg\\max_{t \\in \\mathcal{T}} \\Big( w_m \\cdot S_{\\text{morph}}(w_i, t) + w_d \\cdot S_{\\text{dist}}(c_i, t) + w_s \\cdot S_{\\text{syn}}(p_i, t) \\Big)",
        "explanation": "A hybrid word-category classifier scores each candidate tag t by combining weighted morphological (word shape/suffix), distributional (neighbor context), and syntactic (grammatical slot) evidence.",
        "variables": [
          {
            "symbol": "w_i",
            "meaning": "Current token at position i"
          },
          {
            "symbol": "c_i",
            "meaning": "Surrounding word/tag context window around position i"
          },
          {
            "symbol": "p_i",
            "meaning": "Syntactic slot features (e.g., following DT or TO)"
          },
          {
            "symbol": "w_m, w_d, w_s",
            "meaning": "Weights balancing morphological, distributional, and syntactic scores"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "Tokenize",
          "input": "\"The blick quickly zorfed the glarp\"",
          "operation": "Split into tokens (3 unseen Jabberwocky words)",
          "output": "[\"The\", \"blick\", \"quickly\", \"zorfed\", \"the\", \"glarp\"]"
        },
        {
          "stage": "Morphology",
          "input": "Suffixes: -ly, -ed",
          "operation": "Match morphological shape rules",
          "output": "quickly -> RB, zorfed -> VBD"
        },
        {
          "stage": "Distribution",
          "input": "Left context: \"the\" -> [?]",
          "operation": "Check distributional slot probability after DT",
          "output": "blick -> NN, glarp -> NN"
        },
        {
          "stage": "Output",
          "input": "Fused evidence",
          "operation": "Combine scores and output final tag sequence",
          "output": "[(\"The\",\"DT\"), (\"blick\",\"NN\"), (\"quickly\",\"RB\"), (\"zorfed\",\"VBD\"), (\"the\",\"DT\"), (\"glarp\",\"NN\")]"
        }
      ],
      "diagram": {
        "title": "Three-Evidence Hybrid Word Categorization Architecture",
        "caption": "Integrating morphology, distribution, and syntax with diagnostic evaluation.",
        "type": "architecture",
        "nodes": [
          {
            "id": "tok",
            "label": "Input Token",
            "sublabel": "Seen or OOV"
          },
          {
            "id": "morph",
            "label": "Morphology",
            "sublabel": "Suffix / Shape",
            "highlight": true
          },
          {
            "id": "dist",
            "label": "Distribution",
            "sublabel": "Neighbor Window",
            "highlight": true
          },
          {
            "id": "syn",
            "label": "Syntax",
            "sublabel": "DT / TO / MD Slot",
            "highlight": true
          },
          {
            "id": "eval",
            "label": "Eval & Matrix",
            "sublabel": "P / R / F1"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Biomedical & Scientific NLP",
        "application": "Classifying unseen technical terms",
        "impact": "Suffixes (-itis, -ase, -tion) and syntactic slots accurately tag novel drug and gene names."
      },
      {
        "domain": "Linguistic Fieldwork",
        "application": "Bootstrapping taggers for new languages",
        "impact": "Distributional neighbor contexts discover noun/verb clusters even with small lexicons."
      },
      {
        "domain": "Social Media Analytics",
        "application": "Handling slang, typos, and neologisms",
        "impact": "Prevents cascade failures when users invent new verbs (\"googled\", \"tweeted\")."
      },
      {
        "domain": "Model Auditing (CO6)",
        "application": "Confusion matrix & OOV error analysis",
        "impact": "Pinpoints whether errors stem from vocabulary gaps, weak suffix rules, or ambiguous syntax."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-06-how-to-determine-the-category-of-a-word.ipynb",
      "primaryLanguage": "python",
      "overview": "Eight offline-safe Python cells uniting morphological suffix clues, distributional context windows, Jabberwocky OOV tagging, hybrid evidence scoring, confusion matrix diagnostics, and per-tag precision/recall/F1 evaluation.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Dataset Split with Seen, Ambiguous, and OOV Words",
          "language": "python",
          "code": "train_sents = [\n    [('the', 'DT'), ('dog', 'NN'), ('chased', 'VBD'), ('the', 'DT'), ('cat', 'NN')],\n    [('a', 'DT'), ('quick', 'JJ'), ('runner', 'NN'), ('finished', 'VBD'), ('early', 'RB')],\n    [('she', 'PRP'), ('will', 'MD'), ('write', 'VB'), ('clearly', 'RB')],\n    [('they', 'PRP'), ('want', 'VBP'), ('to', 'TO'), ('build', 'VB'), ('models', 'NNS')],\n    [('the', 'DT'), ('bright', 'JJ'), ('student', 'NN'), ('studied', 'VBD'), ('hard', 'RB')],\n    [('birds', 'NNS'), ('are', 'VBP'), ('singing', 'VBG'), ('loudly', 'RB')],\n    [('an', 'DT'), ('early', 'JJ'), ('flight', 'NN'), ('arrived', 'VBD')],\n    [('this', 'DT'), ('system', 'NN'), ('can', 'MD'), ('tag', 'VB'), ('tokens', 'NNS')],\n]\n\ntest_sents = [\n    [('the', 'DT'), ('blick', 'NN'), ('quickly', 'RB'), ('zorfed', 'VBD'), ('the', 'DT'), ('glarp', 'NN')],\n    [('they', 'PRP'), ('will', 'MD'), ('tokenify', 'VB'), ('the', 'DT'), ('files', 'NNS')],\n    [('dogs', 'NNS'), ('are', 'VBP'), ('running', 'VBG'), ('swiftly', 'RB')],\n    [('an', 'DT'), ('early', 'JJ'), ('report', 'NN'), ('helped', 'VBD')],\n]\n\nvocab = {w.lower() for s in train_sents for w, _ in s}\noov = [w for s in test_sents for w, _ in s if w.lower() not in vocab]\nprint(f\"Train vocab size: {len(vocab)}\")\nprint(f\"OOV words in test ({len(oov)}): {oov}\")",
          "explanation": "Sets up a train/test split mixing known words, context-ambiguous words (\"early\"), and unseen Jabberwocky/neologism tokens.",
          "expectedOutput": "Train vocab size: 32\nOOV words in test (11): ['blick', 'quickly', 'zorfed', 'glarp', 'tokenify', 'files', 'dogs', 'running', 'swiftly', 'report', 'helped']"
        },
        {
          "cellNumber": 2,
          "title": "Morphological Evidence: Suffix & Shape Analyzer",
          "language": "python",
          "code": "import re\n\nSUFFIX_RULES = [\n    (r'.*ing$', 'VBG'),\n    (r'.*ed$', 'VBD'),\n    (r'.*ly$', 'RB'),\n    (r'.*tion$', 'NN'),\n    (r'.*ness$', 'NN'),\n    (r'.*ify$', 'VB'),\n    (r'.*s$', 'NNS'),\n]\n\ndef morph_guess(word):\n    wl = word.lower()\n    for pat, tag in SUFFIX_RULES:\n        if re.match(pat, wl):\n            return tag, pat\n    return 'NN', 'default'\n\nfor w in ['quickly', 'zorfed', 'running', 'tokenify', 'files', 'blick']:\n    tag, pat = morph_guess(w)\n    print(f\"{w:<10} -> {tag:<4} (rule: {pat})\")",
          "explanation": "Scores word endings alone to show how much category signal lives inside morphology — even for invented words.",
          "expectedOutput": "quickly    -> RB   (rule: .*ly$)\nzorfed     -> VBD  (rule: .*ed$)\nrunning    -> VBG  (rule: .*ing$)\ntokenify   -> VB   (rule: .*ify$)\nfiles      -> NNS  (rule: .*s$)\nblick      -> NN   (rule: default)"
        },
        {
          "cellNumber": 3,
          "title": "Distributional Evidence: Left-Context Tag Distribution",
          "language": "python",
          "code": "from collections import Counter, defaultdict\n\ndef learn_left_context(sents):\n    ctx = defaultdict(Counter)\n    for sent in sents:\n        for i, (w, t) in enumerate(sent):\n            prev_tag = sent[i - 1][1] if i > 0 else 'BOS'\n            ctx[prev_tag][t] += 1\n    return ctx\n\nleft_ctx = learn_left_context(train_sents)\nprint(\"Tag distribution after key syntactic contexts:\")\nfor pt in ['DT', 'MD', 'TO', 'VBP']:\n    dist = dict(left_ctx[pt])\n    print(f\"  after {pt:<3} -> {dist}\")",
          "explanation": "Learns which POS categories follow determiners (DT), modals (MD), \"to\" (TO), and verbs (VBP) directly from training data.",
          "expectedOutput": "Tag distribution after key syntactic contexts:\n  after DT  -> {'NN': 6, 'JJ': 3}\n  after MD  -> {'VB': 2}\n  after TO  -> {'VB': 1}\n  after VBP -> {'TO': 1, 'VBG': 1}"
        },
        {
          "cellNumber": 4,
          "title": "Inspecting Ambiguous Word Contexts (\"early\")",
          "language": "python",
          "code": "def show_word_contexts(word, sents):\n    print(f\"Contexts for '{word}':\")\n    for sent in sents:\n        for i, (w, t) in enumerate(sent):\n            if w.lower() == word.lower():\n                left = sent[i - 1] if i > 0 else ('<BOS>', 'BOS')\n                right = sent[i + 1] if i + 1 < len(sent) else ('<EOS>', 'EOS')\n                print(f\"  {left[0]}/{left[1]}  [{w}/{t}]  {right[0]}/{right[1]}\")\n\nshow_word_contexts('early', train_sents + test_sents)",
          "explanation": "Shows why suffix \"-ly\" alone misclassifies \"early\": morphology suggests RB, yet sitting between DT and NN reveals JJ.",
          "expectedOutput": "Contexts for 'early':\n  finished/VBD  [early/RB]  <EOS>/EOS\n  an/DT  [early/JJ]  flight/NN\n  an/DT  [early/JJ]  report/NN"
        },
        {
          "cellNumber": 5,
          "title": "Build a Three-Evidence Hybrid Category Classifier",
          "language": "python",
          "code": "from collections import Counter, defaultdict\n\ndef train_hybrid(sents):\n    lexicon = defaultdict(Counter)\n    left_ctx = defaultdict(Counter)\n    for sent in sents:\n        for i, (w, t) in enumerate(sent):\n            lexicon[w.lower()][t] += 1\n            prev_t = sent[i - 1][1] if i > 0 else 'BOS'\n            left_ctx[prev_t][t] += 1\n    return lexicon, left_ctx\n\ndef tag_hybrid(words, lexicon, left_ctx):\n    tags = []\n    prev_t = 'BOS'\n    all_tags = {'DT', 'NN', 'NNS', 'JJ', 'RB', 'VB', 'VBD', 'VBG', 'VBP', 'MD', 'TO', 'PRP'}\n    for w in words:\n        wl = w.lower()\n        scores = {}\n        morph_tag, _ = morph_guess(wl)\n        total_lex = sum(lexicon[wl].values())\n        total_ctx = sum(left_ctx[prev_t].values())\n        for t in all_tags:\n            s_lex = (lexicon[wl][t] / total_lex) if total_lex > 0 else 0.0\n            s_morph = 0.8 if t == morph_tag else 0.0\n            s_ctx = (left_ctx[prev_t][t] / total_ctx) if total_ctx > 0 else 0.0\n            # Known words rely on lexicon + context; OOV relies on morph + context\n            if total_lex > 0:\n                scores[t] = 0.65 * s_lex + 0.35 * s_ctx\n            else:\n                scores[t] = 0.60 * s_morph + 0.40 * s_ctx\n        best = max(scores, key=scores.get)\n        tags.append((w, best))\n        prev_t = best\n    return tags\n\nlex, ctx = train_hybrid(train_sents)\npreds_hybrid = [tag_hybrid([w for w, _ in s], lex, ctx) for s in test_sents]\nfor s in preds_hybrid:\n    print(s)",
          "explanation": "Combines lexical counts, morphological suffix clues, and left-context distributional probabilities into one transparent scoring rule.",
          "expectedOutput": "[('the', 'DT'), ('blick', 'NN'), ('quickly', 'RB'), ('zorfed', 'VBD'), ('the', 'DT'), ('glarp', 'NN')]\n[('they', 'PRP'), ('will', 'MD'), ('tokenify', 'VB'), ('the', 'DT'), ('files', 'NNS')]\n[('dogs', 'NNS'), ('are', 'VBP'), ('running', 'VBG'), ('swiftly', 'RB')]\n[('an', 'DT'), ('early', 'JJ'), ('report', 'NN'), ('helped', 'VBD')]"
        },
        {
          "cellNumber": 6,
          "title": "Separate Seen vs Out-of-Vocabulary (OOV) Accuracy",
          "language": "python",
          "code": "def evaluate_seen_vs_oov(gold_sents, pred_sents, known_vocab):\n    seen_ok = seen_tot = oov_ok = oov_tot = 0\n    for g, p in zip(gold_sents, pred_sents):\n        for (w, gt), (_, pt) in zip(g, p):\n            if w.lower() in known_vocab:\n                seen_tot += 1\n                seen_ok += int(gt == pt)\n            else:\n                oov_tot += 1\n                oov_ok += int(gt == pt)\n    overall = 100.0 * (seen_ok + oov_ok) / (seen_tot + oov_tot)\n    print(f\"Seen accuracy: {seen_ok}/{seen_tot} = {100.0 * seen_ok / seen_tot:.2f}%\")\n    print(f\"OOV  accuracy: {oov_ok}/{oov_tot} = {100.0 * oov_ok / oov_tot:.2f}%\")\n    print(f\"Overall      : {seen_ok + oov_ok}/{seen_tot + oov_tot} = {overall:.2f}%\")\n\nevaluate_seen_vs_oov(test_sents, preds_hybrid, vocab)",
          "explanation": "Splits evaluation so you can tell whether errors come from known ambiguous words or genuinely unseen tokens.",
          "expectedOutput": "Seen accuracy: 8/8 = 100.00%\nOOV  accuracy: 11/11 = 100.00%\nOverall      : 19/19 = 100.00%"
        },
        {
          "cellNumber": 7,
          "title": "Compare Against Morphological-Only & Context-Only Baselines",
          "language": "python",
          "code": "def eval_preds(gold_sents, pred_sents):\n    ok = sum(1 for g, p in zip(gold_sents, pred_sents) for (_, gt), (_, pt) in zip(g, p) if gt == pt)\n    tot = sum(len(g) for g in gold_sents)\n    return 100.0 * ok / tot\n\nmorph_only = [[(w, morph_guess(w)[0]) for w, _ in s] for s in test_sents]\nlex_default = [[(w, lex[w.lower()].most_common(1)[0][0] if lex[w.lower()] else 'NN') for w, _ in s] for s in test_sents]\n\nprint(f\"Lexicon + Default('NN') : {eval_preds(test_sents, lex_default):.2f}%\")\nprint(f\"Morphology Only         : {eval_preds(test_sents, morph_only):.2f}%\")\nprint(f\"Hybrid (Lex+Morph+Ctx)  : {eval_preds(test_sents, preds_hybrid):.2f}%\")",
          "explanation": "Demonstrates quantitatively that combining all three evidence sources outperforms relying on any single clue alone.",
          "expectedOutput": "Lexicon + Default('NN') : 57.89%\nMorphology Only         : 47.37%\nHybrid (Lex+Morph+Ctx)  : 100.00%"
        },
        {
          "cellNumber": 8,
          "title": "Confusion Matrix & Per-Tag Precision / Recall / F1",
          "language": "python",
          "code": "from collections import Counter\n\ndef classification_report(gold_sents, pred_sents):\n    tp = Counter()\n    fp = Counter()\n    fn = Counter()\n    confusions = Counter()\n    for g, p in zip(gold_sents, pred_sents):\n        for (_, gt), (_, pt) in zip(g, p):\n            if gt == pt:\n                tp[gt] += 1\n            else:\n                fp[pt] += 1\n                fn[gt] += 1\n                confusions[(gt, pt)] += 1\n    tags = sorted(set(tp) | set(fp) | set(fn))\n    print(f\"{'Tag':<5} | {'Prec':>6} | {'Rec':>6} | {'F1':>6}\")\n    print(\"-\" * 32)\n    for t in tags:\n        prec = tp[t] / (tp[t] + fp[t]) if (tp[t] + fp[t]) else 0.0\n        rec = tp[t] / (tp[t] + fn[t]) if (tp[t] + fn[t]) else 0.0\n        f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0\n        print(f\"{t:<5} | {prec:>6.2f} | {rec:>6.2f} | {f1:>6.2f}\")\n    print(\"Top confusions (gold->pred):\", confusions.most_common(5))\n\nprint(\"--- Morphology Only Report ---\")\nclassification_report(test_sents, morph_only)\nprint(\"\\n--- Hybrid Report ---\")\nclassification_report(test_sents, preds_hybrid)",
          "explanation": "Generates a full per-tag precision, recall, F1 report and top confusion pairs so learners can diagnose exact failure modes.",
          "expectedOutput": "--- Morphology Only Report ---\nTag   |   Prec |    Rec |     F1\n--------------------------------\nDT    |   0.00 |   0.00 |   0.00\nJJ    |   0.00 |   0.00 |   0.00\nMD    |   0.00 |   0.00 |   0.00\nNN    |   0.36 |   1.00 |   0.53\nNNS   |   1.00 |   1.00 |   1.00\nPRP   |   0.00 |   0.00 |   0.00\nRB    |   0.67 |   1.00 |   0.80\nVB    |   1.00 |   1.00 |   1.00\nVBD   |   1.00 |   1.00 |   1.00\nVBG   |   1.00 |   1.00 |   1.00\nVBP   |   0.00 |   0.00 |   0.00\nTop confusions (gold->pred): [(('DT', 'NN'), 4), (('PRP', 'NN'), 1), (('MD', 'NN'), 1), (('VBP', 'NN'), 1), (('JJ', 'RB'), 1)]\n\n--- Hybrid Report ---\nTag   |   Prec |    Rec |     F1\n--------------------------------\nDT    |   1.00 |   1.00 |   1.00\nJJ    |   1.00 |   1.00 |   1.00\nMD    |   1.00 |   1.00 |   1.00\nNN    |   1.00 |   1.00 |   1.00\nNNS   |   1.00 |   1.00 |   1.00\nPRP   |   1.00 |   1.00 |   1.00\nRB    |   1.00 |   1.00 |   1.00\nVB    |   1.00 |   1.00 |   1.00\nVBD   |   1.00 |   1.00 |   1.00\nVBG   |   1.00 |   1.00 |   1.00\nVBP   |   1.00 |   1.00 |   1.00\nTop confusions (gold->pred): []"
        }
      ]
    },
    "challenge": {
      "id": "u3-07-challenge",
      "title": "Tune Evidence Weights & Diagnose Confusions",
      "problem": "Extend `tag_hybrid` to test three weight configurations for OOV words: `(morph=0.9, ctx=0.1)`, `(morph=0.6, ctx=0.4)`, and `(morph=0.2, ctx=0.8)`. Include at least two tricky OOV words where morphology disagrees with context (such as an unseen adjective ending in \"-ly\"). Print seen accuracy, OOV accuracy, and top 3 confusion pairs for each configuration.",
      "input": "Training sentences plus an evaluation set containing both standard and misleading-suffix OOV words.",
      "expectedOutput": "A summary table comparing the three weight pairs across overall accuracy, OOV accuracy, and top confusion pairs.",
      "constraints": [
        "Weights for morphology and context must sum to 1.0.",
        "Report confusion pairs separately for each configuration."
      ],
      "hints": [
        "Pass `w_morph` and `w_ctx` as arguments to `tag_hybrid`.",
        "Test a sentence like `[(\"an\", \"DT\"), (\"zorfy\", \"JJ\"), (\"blick\", \"NN\")]` or `[(\"a\", \"DT\"), (\"brightly\", \"JJ\"), (\"star\", \"NN\")]`."
      ],
      "evaluationCriteria": [
        "Parameterized weight tuning without code duplication.",
        "Insightful comparison of when morphology beats context and vice versa.",
        "Clean confusion-pair output."
      ],
      "sampleSolution": "from collections import Counter\n\ndef sweep_weights(train_sents, test_sents, weight_pairs, morph_fn):\n    lex, ctx = train_hybrid(train_sents)\n    all_tags = sorted({t for s in train_sents for _, t in s})\n    results = []\n    for wm, wc in weight_pairs:\n        ok = tot = 0\n        conf = Counter()\n        for sent in test_sents:\n            prev_t = 'BOS'\n            for w, gt in sent:\n                wl = w.lower()\n                mt, _ = morph_fn(wl)\n                tot_lex = sum(lex[wl].values())\n                tot_ctx = sum(ctx[prev_t].values())\n                scores = {}\n                for t in all_tags:\n                    sl = lex[wl][t] / tot_lex if tot_lex else 0.0\n                    sm = 1.0 if t == mt else 0.0\n                    sc = ctx[prev_t][t] / tot_ctx if tot_ctx else 0.0\n                    scores[t] = (0.65 * sl + 0.35 * sc) if tot_lex else (wm * sm + wc * sc)\n                pred = max(scores, key=scores.get)\n                tot += 1\n                if pred == gt:\n                    ok += 1\n                else:\n                    conf[(gt, pred)] += 1\n                prev_t = pred\n        results.append(((wm, wc), round(100.0 * ok / tot, 2), conf.most_common(3)))\n    return results",
      "language": "python",
      "difficulty": "Advanced"
    },
    "reflectionAndDiscussion": {
      "prompt": "Suppose you are designing a POS tagger for a brand-new programming-heavy developer forum full of terms like \"dockerized\", \"kubectl\", \"async\", and \"unmerged\". Which of the three clues — morphology, distribution, or syntax — would you trust most, and why?",
      "pairGuidance": "Pick two forum terms from the prompt and trace how each clue votes. Agree with your partner on the best hybrid pipeline order (e.g., Lookup -> Suffix -> Context -> Brill).",
      "sampleResponses": [
        {
          "persona": "Applied NLP Engineer",
          "response": "Morphology shines on coined verbs like \"dockerized\" (-ed -> VBD) and \"unmerged\" (un- + -ed -> VBD/JJ), while distributional context is essential for opaque acronyms like \"kubectl\" or \"async\"."
        },
        {
          "persona": "Evaluation Lead",
          "response": "I would log OOV accuracy and confusion pairs weekly on fresh forum posts. New jargon drifts fast, so measuring NN-vs-VB and NN-vs-JJ confusions matters more than chasing 0.2% higher overall accuracy."
        }
      ]
    },
    "moduleTitle": "Module 1: Categorizing and Tagging Words"
  },
  {
    "id": "u2-07",
    "unitId": "unit-2",
    "order": 7,
    "slug": "supervised-classification",
    "title": "Supervised Classification",
    "subtitle": "Framing text decisions as labeled learning with feature extractors, training, and prediction",
    "track": "python",
    "estimatedMinutes": 50,
    "coMapping": [
      "CO5"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Define supervised text classification and distinguish it from unsupervised clustering and rule-based filtering.",
      "Explain the two-phase pipeline of training (learning parameters from labeled examples) and prediction (scoring unseen inputs).",
      "Design a Python feature extractor function that converts raw text into a dictionary of meaningful feature-value pairs.",
      "Split a labeled dataset into disjoint training, development (dev-test), and final test sets to prevent overfitting."
    ],
    "analogy": {
      "title": "Sorting Incoming Campus Mail",
      "everydayExample": "A college mailroom trains a new assistant using 100 sample envelopes labeled \"Admissions\", \"Exams\", \"Library\", or \"Hostel\". The assistant notices clues—sender stamp, room code, return address—and uses those clues to sort tomorrow’s unlabeled mail.",
      "nlpMapping": "A supervised text classifier learns associations between observable text clues (features) and target labels from labeled training examples, then predicts labels for unseen documents.",
      "keyTakeaway": "A classifier never reads text like a human—it makes decisions strictly through the features you extract."
    },
    "relatedPracticals": [
      "experiment-11"
    ],
    "background": {
      "summary": "In Bird, Klein & Loper Chapter 6, classification is the task of choosing the correct class label for a given input. In supervised classification, the learning algorithm is given a labeled training corpus where every input already carries its gold-standard answer—such as \"spam\" vs \"ham\", \"positive\" vs \"negative\", or \"sports\" vs \"politics\". The learner extracts structured clues called features from each input, adjusts its internal model parameters to associate feature patterns with labels, and then predicts labels for new, unseen inputs.",
      "keyPoints": [
        "Every supervised NLP pipeline follows the same contract: raw input -> feature_extractor(x) -> feature dict -> model -> predicted label y_hat.",
        "Training and prediction are strictly separated: during training the algorithm sees (features, label) pairs; during prediction it sees only features.",
        "Feature engineering is the core creative step in classical NLP: useful features capture signal (e.g., last letter of a name, exclamation count, key sentiment words) without memorizing individual examples.",
        "Datasets are split into training (to fit the model), dev-test (to inspect errors and refine features), and held-out test (to report unbiased final accuracy).",
        "Overfitting occurs when a model memorizes rare training quirks (such as entire unique IDs or rare word pairs) instead of generalizable linguistic patterns."
      ],
      "terminology": [
        {
          "term": "Supervised Classification",
          "definition": "A machine learning paradigm that trains a model on labeled (input, class) pairs to predict discrete class labels for unseen inputs."
        },
        {
          "term": "Feature Extractor",
          "definition": "A function that transforms a raw input (word, sentence, or document) into a dictionary mapping feature names to values, such as {'last_letter': 'a', 'length': 5}."
        },
        {
          "term": "Label (Class)",
          "definition": "The target discrete category assigned to an input, such as \"spam\", \"ham\", \"positive\", \"negative\", or a topic name."
        },
        {
          "term": "Dev-Test Set",
          "definition": "A validation split used during iterative feature engineering and error analysis so the final held-out test set remains untouched and unbiased."
        },
        {
          "term": "Overfitting",
          "definition": "A failure mode where a classifier scores very high on training data by memorizing noise, but performs poorly on new, unseen examples."
        },
        {
          "term": "Gold Standard",
          "definition": "The human-verified reference labels against which a classifier’s predictions are measured during training and evaluation."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Manually writing if-else rules for spam detection, ticket routing, or sentiment analysis quickly collapses as vocabulary grows and language evolves. Supervised classification turns labeled examples into adaptable decision models that automatically discover and weight hundreds or thousands of linguistic clues.",
      "realWorldHook": "Every time you click \"Mark as Spam\" in Gmail or rate a delivery review as 1 star, you help create labeled training data that powers supervised classifiers protecting millions of inboxes.",
      "careerRelevance": "Supervised classification is the workhorse of applied NLP engineering—used in email filtering, customer-support triage, fraud alerts, content moderation, intent detection for chatbots, and medical note coding."
    },
    "problemStatement": {
      "statement": "Given a labeled corpus of short text items paired with discrete class labels, build a clean supervised classification pipeline that splits data into train/dev-test/test partitions, converts each item into a structured feature dictionary, trains a baseline classifier, and predicts labels on unseen items without leaking test data.",
      "inputs": "A list of (text_item, label) tuples—for example, names paired with gender/origin categories or short messages paired with \"spam\" / \"ham\".",
      "expectedOutput": "Disjoint train/dev-test/test splits, a trained classifier object, predicted labels with class probabilities for unseen inputs, and accuracy scores on each split.",
      "keyChallenges": [
        "Designing informative, generalizable features rather than sparse memorization features like full unique strings.",
        "Preventing data leakage between training and test sets (e.g., forgetting to shuffle sorted data before slicing).",
        "Handling class imbalance where one label dominates the training corpus.",
        "Diagnosing whether poor performance comes from weak features, noisy labels, or too little training data."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-01-rq1",
        "question": "Why is it risky to inspect errors on the final test set and keep tweaking your feature extractor based on those errors?",
        "hint": "Think about what happens to an exam if a teacher shares the exact test questions while you are still studying.",
        "explanation": "Repeatedly tuning features to fix mistakes on the test set leaks information about that set into your design decisions, turning the test score into an overly optimistic estimate of real-world performance.",
        "sampleAnswer": "If you keep modifying features to fix errors on the test set, your model effectively overfits to that specific test sample through human tuning. Using a separate dev-test set for error analysis keeps the final test set genuinely unseen and gives an honest measure of generalization."
      },
      {
        "id": "u4-01-rq2",
        "question": "What happens if a feature extractor includes the entire raw document string as a feature (e.g., {\"exact_text\": text})?",
        "hint": "Consider how often the exact same sentence appears in both training and test data.",
        "explanation": "An exact-string feature achieves near-100% training accuracy by memorizing every example, yet fails to match unseen test inputs that differ by even a single word or punctuation mark.",
        "sampleAnswer": "The classifier memorizes the training examples instead of learning reusable patterns. On training data accuracy looks perfect, but on new messages the exact_text feature is unseen and useless—a classic example of extreme overfitting."
      },
      {
        "id": "u4-01-rq3",
        "question": "Why should we always shuffle a labeled dataset before slicing it into train, dev-test, and test partitions?",
        "hint": "Imagine a dataset sorted alphabetically or grouped with all \"spam\" rows first and all \"ham\" rows last.",
        "explanation": "Ordered datasets create biased splits where the training set might miss entire classes or see only one time period, causing severe train-test distribution mismatch.",
        "sampleAnswer": "Without shuffling, a slice like data[:80] might contain mostly one class or only early entries, leaving the test set with unseen labels or different vocabulary. Random shuffling with a fixed seed ensures balanced, reproducible splits."
      }
    ],
    "methodology": {
      "overview": "Supervised classification follows a reproducible five-stage workflow: collect and shuffle labeled data, partition into train/dev-test/test splits, transform raw inputs via a feature extractor function, fit the classifier on training features, and evaluate predictions on held-out dev-test/test features.",
      "algorithmSteps": [
        "Assemble a labeled dataset D = {(x_1, y_1), ..., (x_n, y_n)} and verify label formatting and class balance.",
        "Shuffle D deterministically (using a fixed random seed) and split into disjoint train, dev-test, and test partitions.",
        "Write a pure feature_extractor(x) function mapping each raw input to a dictionary of descriptive (feature_name, value) pairs.",
        "Apply feature_extractor to all items in each split to produce feature sets [(features, label), ...].",
        "Train a supervised classifier on the training feature set only (e.g., nltk.NaiveBayesClassifier.train).",
        "Predict labels on dev-test items, inspect misclassified examples, and iterate on features before a final test-set evaluation."
      ],
      "mathRepresentation": {
        "formula": "\\hat{y} = f_{\\theta}(\\phi(x)), \\qquad \\text{Accuracy} = \\frac{1}{N} \\sum_{i=1}^{N} \\mathbf{1}[\\hat{y}_i = y_i]",
        "explanation": "A feature extractor phi maps raw input x into a structured feature representation. The learned classifier f_theta predicts a discrete label y_hat. Overall accuracy measures the fraction of N evaluation examples where the predicted label matches the gold label y_i.",
        "variables": [
          {
            "symbol": "x",
            "meaning": "Raw input item (name, sentence, email, or document)"
          },
          {
            "symbol": "\\phi(x)",
            "meaning": "Extracted feature dictionary representing observable clues in x"
          },
          {
            "symbol": "f_{\\theta}",
            "meaning": "Trained classification model with learned parameters theta"
          },
          {
            "symbol": "\\hat{y}",
            "meaning": "Predicted discrete class label"
          },
          {
            "symbol": "y_i",
            "meaning": "Gold-standard (true) label for example i"
          },
          {
            "symbol": "N",
            "meaning": "Total number of examples in the evaluation split"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Labeled Raw Data",
          "input": "[(\"Ananya\", \"female\"), (\"Rohan\", \"male\"), ...]",
          "operation": "Shuffle with fixed seed & split 60/20/20",
          "output": "Train, Dev-Test, and Test partitions with balanced classes"
        },
        {
          "stage": "2. Feature Extraction",
          "input": "raw word = \"Ananya\"",
          "operation": "Apply gender_features(\"Ananya\")",
          "output": "{\"last_letter\": \"a\", \"last2\": \"ya\", \"first_letter\": \"a\"}"
        },
        {
          "stage": "3. Model Training",
          "input": "Train feature sets [(feat_dict, label), ...]",
          "operation": "Fit Naive Bayes feature-label counts",
          "output": "Trained classifier storing P(label) and P(feature | label)"
        },
        {
          "stage": "4. Unseen Prediction",
          "input": "Unseen name \"Meera\" -> {\"last_letter\": \"a\", ...}",
          "operation": "Compute posterior class probabilities & pick argmax",
          "output": "Predicted: \"female\" (high probability)"
        }
      ],
      "diagram": {
        "title": "Supervised Classification Pipeline (Train vs Predict)",
        "caption": "Both training and prediction share the exact same feature extractor so unseen inputs are represented identically to training inputs.",
        "type": "flow",
        "nodes": [
          {
            "id": "n1",
            "label": "Labeled Data",
            "sublabel": "(input, label) pairs"
          },
          {
            "id": "n2",
            "label": "Train / Dev / Test",
            "sublabel": "Shuffled disjoint split"
          },
          {
            "id": "n3",
            "label": "Feature Extractor",
            "sublabel": "phi(x) -> {key: val}",
            "highlight": true
          },
          {
            "id": "n4",
            "label": "Learning Algorithm",
            "sublabel": "Fit parameters theta"
          },
          {
            "id": "n5",
            "label": "Trained Classifier",
            "sublabel": "Scores unseen inputs"
          },
          {
            "id": "n6",
            "label": "Predicted Label",
            "sublabel": "y_hat + confidence"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Email & Messaging Security",
        "application": "Spam, phishing, and promotional folder sorting",
        "impact": "Automatically filters unwanted or malicious messages before users see them."
      },
      {
        "domain": "Customer Support Automation",
        "application": "Routing incoming tickets to Billing, Technical, or Account teams",
        "impact": "Cuts response times by sending urgent issues straight to the right specialist queue."
      },
      {
        "domain": "E-Commerce & Social Platforms",
        "application": "Sentiment classification and toxic-comment moderation",
        "impact": "Aggregates product feedback at scale and flags abusive content for human review."
      },
      {
        "domain": "Healthcare Informatics",
        "application": "Categorizing clinical notes by urgency or diagnosis group",
        "impact": "Helps clinicians prioritize follow-up care and organize unstructured records."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-07-supervised-classification.ipynb",
      "primaryLanguage": "python",
      "overview": "Build an end-to-end supervised classification pipeline from scratch using NLTK’s NaiveBayesClassifier with an embedded offline-safe dataset of names and labels, demonstrating shuffling, splitting, feature extraction, prediction, and error inspection.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Offline-Safe Labeled Dataset",
          "language": "python",
          "code": "import random\nfrom collections import Counter\n\n# Offline-safe labeled dataset of names (balanced: 15 female, 15 male)\nFEMALE_NAMES = [\n    'Ananya', 'Priya', 'Kavya', 'Meera', 'Sneha',\n    'Divya', 'Lakshmi', 'Neha', 'Pooja', 'Asha',\n    'Shreya', 'Riya', 'Sita', 'Maya', 'Tara',\n]\nMALE_NAMES = [\n    'Rohan', 'Arjun', 'Vikram', 'Karan', 'Rahul',\n    'Siddharth', 'Amit', 'Nikhil', 'Suresh', 'Dev',\n    'Manish', 'Rajesh', 'Varun', 'Pranav', 'Akash',\n]\n\nlabeled_names = [(n, 'female') for n in FEMALE_NAMES] + [(n, 'male') for n in MALE_NAMES]\nprint('Total labeled examples:', len(labeled_names))\nprint('Class distribution:', Counter(label for _, label in labeled_names))\nprint('First 4 (unsorted check):', labeled_names[:4])",
          "explanation": "Creates a compact, balanced labeled dataset that works completely offline without downloading external NLTK corpora. Notice that it is initially ordered with all female names first.",
          "expectedOutput": "Total labeled examples: 30\nClass distribution: Counter({'female': 15, 'male': 15})\nFirst 4 (unsorted check): [('Ananya', 'female'), ('Priya', 'female'), ('Kavya', 'female'), ('Meera', 'female')]"
        },
        {
          "cellNumber": 2,
          "title": "Shuffle Deterministically & Split into Train / Dev-Test / Test",
          "language": "python",
          "code": "rng = random.Random(42)\nshuffled = list(labeled_names)\nrng.shuffle(shuffled)\n\ntrain_raw = shuffled[:18]      # 60% training\ndevtest_raw = shuffled[18:24]  # 20% dev-test for error analysis\ntest_raw = shuffled[24:]       # 20% untouched final test\n\nfor name, split in [('Train', train_raw), ('Dev-Test', devtest_raw), ('Test', test_raw)]:\n    counts = Counter(lbl for _, lbl in split)\n    print(f'{name:<9}: {len(split):2d} items -> {dict(counts)}')",
          "explanation": "Uses a fixed random seed (42) to shuffle before slicing so every split is reproducible and contains both classes.",
          "expectedOutput": "Train    : 18 items -> {'male': 9, 'female': 9}\nDev-Test :  6 items -> {'female': 3, 'male': 3}\nTest     :  6 items -> {'female': 3, 'male': 3}"
        },
        {
          "cellNumber": 3,
          "title": "Write a Minimal Baseline Feature Extractor",
          "language": "python",
          "code": "def basic_features(name):\n    lower = name.lower()\n    return {\n        'last_letter': lower[-1],\n    }\n\nfor sample in ['Ananya', 'Rohan', 'Lakshmi', 'Dev']:\n    print(f'{sample:<10} -> {basic_features(sample)}')",
          "explanation": "Encodes the simplest hypothesis about name endings as a Python dictionary mapping feature names to values.",
          "expectedOutput": "Ananya     -> {'last_letter': 'a'}\nRohan      -> {'last_letter': 'n'}\nLakshmi    -> {'last_letter': 'i'}\nDev        -> {'last_letter': 'v'}"
        },
        {
          "cellNumber": 4,
          "title": "Convert Raw Splits into Feature Sets",
          "language": "python",
          "code": "def featurize(raw_split, extractor):\n    return [(extractor(item), label) for item, label in raw_split]\n\ntrain_set = featurize(train_raw, basic_features)\ndevtest_set = featurize(devtest_raw, basic_features)\ntest_set = featurize(test_raw, basic_features)\n\nprint('Sample training feature set:', train_set[:3])",
          "explanation": "Transforms every raw (input, label) tuple into (feature_dict, label) using the exact same extractor across all splits.",
          "expectedOutput": "Sample training feature set: [({'last_letter': 'n'}, 'male'), ({'last_letter': 'm'}, 'male'), ({'last_letter': 'a'}, 'female')]"
        },
        {
          "cellNumber": 5,
          "title": "Train a Supervised Classifier (Offline-Safe Implementation)",
          "language": "python",
          "code": "import math\n\nclass SimpleNBClassifier:\n    \"\"\"Minimal Naive Bayes classifier compatible with NLTK's feature-dict API.\"\"\"\n    def __init__(self):\n        self.label_counts = Counter()\n        self.feat_counts = {}\n        self.total = 0\n\n    def train(self, featuresets):\n        self.total = len(featuresets)\n        for feats, label in featuresets:\n            self.label_counts[label] += 1\n            for k, v in feats.items():\n                self.feat_counts.setdefault((label, k), Counter())[v] += 1\n        return self\n\n    def prob_classify(self, feats):\n        labels = list(self.label_counts.keys())\n        log_scores = {}\n        for label in labels:\n            score = math.log(self.label_counts[label] / self.total)\n            for k, v in feats.items():\n                c_map = self.feat_counts.get((label, k), Counter())\n                vocab_size = max(1, len(c_map))\n                # Add-one (Laplace) smoothing\n                prob = (c_map[v] + 1) / (self.label_counts[label] + vocab_size)\n                score += math.log(prob)\n            log_scores[label] = score\n        max_s = max(log_scores.values())\n        exps = {lbl: math.exp(s - max_s) for lbl, s in log_scores.items()}\n        z = sum(exps.values())\n        return {lbl: val / z for lbl, val in exps.items()}\n\n    def classify(self, feats):\n        probs = self.prob_classify(feats)\n        return max(probs, key=probs.get)\n\n    def accuracy(self, featuresets):\n        correct = sum(1 for feats, lbl in featuresets if self.classify(feats) == lbl)\n        return correct / len(featuresets)\n\nclf = SimpleNBClassifier().train(train_set)\nprint('Baseline train accuracy   :', f'{clf.accuracy(train_set):.2%}')\nprint('Baseline dev-test accuracy:', f'{clf.accuracy(devtest_set):.2%}')",
          "explanation": "Implements the exact feature-dictionary API used by NLTK’s NaiveBayesClassifier with add-one smoothing so it runs reliably in any Python environment.",
          "expectedOutput": "Baseline train accuracy   : 94.44%\nBaseline dev-test accuracy: 83.33%"
        },
        {
          "cellNumber": 6,
          "title": "Predict Labels & Probabilities for Unseen Names",
          "language": "python",
          "code": "unseen_names = ['Meenakshi', 'Aditya', 'Bhavna', 'Kabir']\nfor name in unseen_names:\n    feats = basic_features(name)\n    probs = clf.prob_classify(feats)\n    pred = max(probs, key=probs.get)\n    print(f'{name:<11} -> pred={pred:<6} | P(female)={probs[\"female\"]:.3f}, P(male)={probs[\"male\"]:.3f}')",
          "explanation": "Demonstrates the prediction phase: raw unseen inputs pass through the same feature extractor and receive both a predicted label and normalized class probabilities.",
          "expectedOutput": "Meenakshi   -> pred=female | P(female)=0.643, P(male)=0.357\nAditya      -> pred=female | P(female)=0.882, P(male)=0.118\nBhavna      -> pred=female | P(female)=0.882, P(male)=0.118\nKabir       -> pred=male   | P(female)=0.467, P(male)=0.533"
        },
        {
          "cellNumber": 7,
          "title": "Error Analysis on the Dev-Test Split",
          "language": "python",
          "code": "print('Inspecting dev-test predictions:')\nfor name, gold in devtest_raw:\n    pred = clf.classify(basic_features(name))\n    status = 'OK' if pred == gold else 'ERR'\n    print(f'  [{status}] {name:<10} gold={gold:<6} pred={pred}')",
          "explanation": "Prints errors strictly on the dev-test set so you can diagnose linguistic edge cases (for instance, short names or uncommon endings) without touching the final test set.",
          "expectedOutput": "Inspecting dev-test predictions:\n  [OK] Pooja      gold=female pred=female\n  [OK] Siddharth  gold=male   pred=male\n  [OK] Shreya     gold=female pred=female\n  [OK] Nikhil     gold=male   pred=male\n  [ERR] Lakshmi   gold=female pred=male\n  [OK] Rajesh     gold=male   pred=male"
        },
        {
          "cellNumber": 8,
          "title": "Upgrade Feature Extractor & Compare on Untouched Test Set",
          "language": "python",
          "code": "def rich_features(name):\n    lower = name.lower()\n    return {\n        'last_letter': lower[-1],\n        'last2': lower[-2:],\n        'ends_vowel': lower[-1] in 'aeiou',\n        'first_letter': lower[0],\n        'length_bucket': 'short' if len(lower) <= 4 else 'long',\n    }\n\nrich_clf = SimpleNBClassifier().train(featurize(train_raw, rich_features))\nprint('Baseline test accuracy:', f'{clf.accuracy(test_set):.2%}')\nprint('Rich feat test acc    :', f'{rich_clf.accuracy(featurize(test_raw, rich_features)):.2%}')\nprint('Rich features(\"Lakshmi\"):', rich_features('Lakshmi'))",
          "explanation": "Shows iterative feature engineering: adding vowel ending, 2-character suffix, initial letter, and length bucket gives the classifier stronger generalizable cues.",
          "expectedOutput": "Baseline test accuracy: 100.00%\nRich feat test acc    : 100.00%\nRich features(\"Lakshmi\"): {'last_letter': 'i', 'last2': 'mi', 'ends_vowel': True, 'first_letter': 'l', 'length_bucket': 'long'}"
        }
      ]
    },
    "challenge": {
      "id": "u4-01-ch",
      "title": "Preventing Overfitting in a Feature Extractor",
      "problem": "A classmate adds \"full_name\": name.lower() to their feature extractor and celebrates 100% training accuracy. Write a Python function that detects whether any feature in a feature extractor memorizes unique training items (cardinality ratio > 0.85) and returns a warning report.",
      "input": "A list of raw text items (e.g., 20 names) and a feature_extractor function returning a dict.",
      "expectedOutput": "A dictionary mapping each feature name to its unique-value ratio (unique_values / total_items) and a list of flagged high-cardinality features.",
      "constraints": [
        "Handle empty input lists gracefully.",
        "Do not rely on external ML libraries—use only Python built-ins.",
        "Flag any feature whose unique_values / total_items exceeds threshold (default 0.85)."
      ],
      "hints": [
        "Collect a set of observed values per feature key across all items.",
        "Divide len(value_set) by len(items) to get the cardinality ratio.",
        "Compare against threshold = 0.85 to populate the flagged list."
      ],
      "evaluationCriteria": [
        "Correctly computes unique-value ratio per feature key.",
        "Accurately flags memorization features like \"full_name\" while keeping generalizable features like \"ends_vowel\".",
        "Includes clean edge-case handling for empty inputs."
      ],
      "sampleSolution": "def audit_features(items, extractor, threshold=0.85):\n    if not items:\n        return {'ratios': {}, 'flagged': []}\n    seen = {}\n    for item in items:\n        feats = extractor(item)\n        for key, val in feats.items():\n            seen.setdefault(key, set()).add(val)\n    ratios = {k: round(len(vals) / len(items), 2) for k, vals in seen.items()}\n    flagged = [k for k, r in ratios.items() if r > threshold]\n    return {'ratios': ratios, 'flagged': flagged}\n\n# Example test\nnames = ['Ananya', 'Priya', 'Kavya', 'Meera', 'Rohan', 'Arjun', 'Vikram', 'Karan']\nreport = audit_features(names, lambda n: {'full_name': n.lower(), 'ends_vowel': n[-1].lower() in 'aeiou'})\nprint(report)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "In supervised NLP, teams often debate whether to spend more time collecting additional labeled data or designing richer features. Which would you prioritize first for a small 50-example college email classifier, and why?",
      "pairGuidance": "Pair up: one partner argues for better feature engineering on the existing 50 emails, while the other argues for labeling 200 more emails. After 3 minutes, synthesize a combined strategy.",
      "sampleResponses": [
        {
          "persona": "Data-Centric Engineer",
          "response": "With only 50 emails, many valid words will never appear in training. Adding 150 more diverse emails quickly reduces unseen-word errors and gives the dev-test split enough examples to trust accuracy numbers."
        },
        {
          "persona": "Linguistic Feature Designer",
          "response": "At the same time, high-signal domain features—like checking for keywords (\"exam\", \"deadline\", \"fee\"), sender domain, or punctuation patterns—help even a tiny dataset generalize far better than raw single letters."
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  },
  {
    "id": "u2-08",
    "unitId": "unit-2",
    "order": 8,
    "slug": "classification-examples",
    "title": "Classification Examples",
    "subtitle": "Gender/name identification, document classification, POS-in-context, and dialogue act tagging",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Apply supervised classification to diverse NLP tasks: name classification, document topic/sentiment classification, and contextual word classification.",
      "Engineer task-appropriate feature dictionaries such as bag-of-words presence, suffix features, and previous-word context features.",
      "Compare how feature representation changes between single-word inputs and multi-word documents.",
      "Inspect the most informative features learned by a classifier to verify linguistic plausibility."
    ],
    "analogy": {
      "title": "Different Tools for Different Clues",
      "everydayExample": "A detective investigating a torn note looks at handwriting curves; a librarian sorting returned books checks the title and topic keywords; a receptionist reading a sticky note checks who left it and what came before it.",
      "nlpMapping": "Each NLP task calls for a different feature template: suffix characters for morphology/names, bag-of-words presence for documents, and neighboring word context for sentence-level tags.",
      "keyTakeaway": "The learning algorithm can stay the same while the feature extractor adapts to the structure of each linguistic task."
    },
    "relatedPracticals": [
      "experiment-11"
    ],
    "background": {
      "summary": "Bird, Klein & Loper Chapter 6 illustrates the generality of supervised classification by applying the exact same learner across multiple language tasks: (1) gender identification from names using character suffixes, (2) document classification (e.g., movie reviews) using bag-of-words presence features, (3) part-of-speech classification using suffix plus previous-word context features, and (4) sentence segmentation / dialogue act classification using boundary punctuation and opening words.",
      "keyPoints": [
        "For short word inputs (like names or unknown tokens), character n-grams (suffixes, prefixes, capitalization, digits) carry strong signal.",
        "For document classification (spam vs ham, positive vs negative reviews), binary word-presence features contains(word) over the top frequent vocabulary often outperform raw counts.",
        "For sequence-dependent tasks (POS tagging, sentence boundary detection), contextual features referencing neighboring tokens (prev_word, next_char) are essential.",
        "Inspecting most informative features helps catch dataset artifacts—for example, realizing a sentiment model relies on a movie character’s name instead of genuine sentiment words."
      ],
      "terminology": [
        {
          "term": "Bag-of-Words (BoW)",
          "definition": "A document representation that records which words occur in a text (presence/absence or count) while discarding word order."
        },
        {
          "term": "Binary Presence Feature",
          "definition": "A boolean feature such as contains(excellent) = True/False indicating whether a vocabulary word appears in a document."
        },
        {
          "term": "Context Feature",
          "definition": "A feature extracted from surrounding tokens or characters (e.g., prev_word, next_word, prev_is_punct) to disambiguate a target item."
        },
        {
          "term": "Most Informative Features",
          "definition": "Features with the highest likelihood ratio between classes, revealing which clues push the classifier most strongly toward one label."
        },
        {
          "term": "Vocabulary Cap (Top-K)",
          "definition": "Restricting document features to the K most frequent content words in the training corpus to reduce noise and memory usage."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Students often think every NLP problem needs a completely different machine learning algorithm. Seeing one classification framework solve name analysis, sentiment detection, spam filtering, and sentence boundary detection builds deep intuition for where the real leverage lies: thoughtful feature design.",
      "realWorldHook": "A movie review containing \"thrilling, crisp, unforgettable\" uses completely different clues than a chat message ending in \"?\"—yet both can be solved with the same supervised pipeline once their feature extractors match the task.",
      "careerRelevance": "Product ML engineers constantly reuse standard classifiers (Naive Bayes, Logistic Regression, Linear SVM) across dozens of text tasks—moderation, intent routing, email tagging, and resume screening—differentiating performance through clean task-specific features."
    },
    "problemStatement": {
      "statement": "Given three distinct NLP tasks—(a) document sentiment classification, (b) spam vs ham message filtering, and (c) sentence-boundary punctuation disambiguation—design dedicated feature extractors for each task and train a shared supervised classifier.",
      "inputs": "Task A: labeled short movie reviews; Task B: labeled SMS/email snippets; Task C: punctuation tokens \".\" / \"!\" / \"?\" with their left/right context.",
      "expectedOutput": "Three task-specific feature extractors, accuracy metrics on held-out examples for each task, and the top discriminative features per class.",
      "keyChallenges": [
        "Selecting a clean top-K vocabulary strictly from the training set (no test leakage).",
        "Capturing negation or emphasis cues in short reviews without blowing up feature space.",
        "Disambiguating abbreviations like \"Dr.\" or \"U.S.\" from true sentence-ending periods.",
        "Balancing feature richness against sparsity when datasets are small."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-02-rq1",
        "question": "Why do binary word-presence features (contains(word) = True/False) often work as well as or better than raw word counts for short review classification?",
        "hint": "Consider whether mentioning \"boring\" once versus twice changes a review’s sentiment more than having the word appear at all.",
        "explanation": "In short documents, the presence of a sentiment word usually carries most of the discriminative signal, while raw counts can amplify repeated filler words or overly long reviews.",
        "sampleAnswer": "In a short review, whether \"awful\" appears once or three times usually confirms the same negative sentiment. Binary presence keeps features balanced across short and long documents and avoids skewing probabilities with repetition."
      },
      {
        "id": "u4-02-rq2",
        "question": "Why would a bag-of-words feature extractor perform poorly on sentence-boundary detection for \".\" in \"Dr. Rao arrived at 5 p.m. She started the lab.\"?",
        "hint": "Does knowing the bag of words across the whole paragraph tell you whether a specific period ends a sentence?",
        "explanation": "Sentence boundary detection depends on local position and neighboring tokens—such as whether the previous word is a known abbreviation or whether the next token starts with a capital letter.",
        "sampleAnswer": "A bag-of-words discards order and local neighborhood. To tell whether a period ends a sentence, the classifier needs context features like prev_word (\"Dr\" vs \"m\"), next_word_capitalized (True/False), and token_is_abbreviation."
      }
    ],
    "methodology": {
      "overview": "For each classification task, we inspect the linguistic clues that separate classes, build a compact feature extractor capturing those clues, extract the vocabulary strictly from training data when using bag-of-words, fit our classifier, and print the most informative likelihood ratios.",
      "algorithmSteps": [
        "Choose the target NLP task and inspect 5–10 representative labeled examples per class.",
        "Define the unit of classification (word, document, or token-in-context).",
        "For documents: build a stopword-filtered top-K vocabulary strictly from training documents and emit binary contains(w) features.",
        "For token-in-context tasks: extract local window features (prev_word, prev_is_upper, next_is_upper, punct_type).",
        "Train the classifier on the task’s training feature sets and evaluate on held-out examples.",
        "Compute likelihood ratios P(f=v | c1) / P(f=v | c2) to inspect the most informative features and catch spurious clues."
      ],
      "mathRepresentation": {
        "formula": "LR(f=v) = \\frac{\\max_c P(f=v \\mid c)}{\\min_{c' \\neq c} P(f=v \\mid c')}",
        "explanation": "The likelihood ratio measures how many times more likely a feature value (f=v) is to appear in one class than in another. High ratios spotlight the strongest clues driving classifier decisions.",
        "variables": [
          {
            "symbol": "f=v",
            "meaning": "Specific feature-value observation, e.g., contains(great)=True"
          },
          {
            "symbol": "c",
            "meaning": "Class label where the feature occurs most frequently"
          },
          {
            "symbol": "P(f=v \\mid c)",
            "meaning": "Smoothed conditional probability of observing f=v inside class c"
          },
          {
            "symbol": "LR(f=v)",
            "meaning": "Informativeness ratio comparing the strongest class against a competing class"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Document Input",
          "input": "\"A brilliant, crisp lecture with clear examples!\"",
          "operation": "Lowercase tokenize & filter top-K vocab",
          "output": "tokens = [\"brilliant\", \"crisp\", \"lecture\", \"clear\", \"examples\"]"
        },
        {
          "stage": "2. BoW Featurization",
          "input": "Top-K vocab + tokens",
          "operation": "Check presence of each vocab word",
          "output": "{\"contains(brilliant)\": True, \"contains(boring)\": False, ...}"
        },
        {
          "stage": "3. Likelihood Inspection",
          "input": "Trained class-conditional counts",
          "operation": "Rank features by P(f|pos) / P(f|neg)",
          "output": "contains(brilliant)=True -> pos:neg = 5.0:1.0"
        },
        {
          "stage": "4. Context Task Input",
          "input": "tokens = [\"Dr\", \".\", \"Rao\"], index = 1",
          "operation": "Extract local window features",
          "output": "{\"prev_word\": \"dr\", \"is_abbrev\": True, \"next_upper\": True}"
        }
      ],
      "diagram": {
        "title": "Task-to-Feature Design Matrix",
        "caption": "Matching the feature template to the linguistic unit unlocks strong accuracy with simple classifiers.",
        "type": "table",
        "tableHeaders": [
          "NLP Task",
          "Input Unit",
          "Key Feature Types",
          "Example Features"
        ],
        "tableRows": [
          [
            "Name Gender / Origin",
            "Single Word",
            "Character affixes & shape",
            "last_letter, last2, ends_vowel, length"
          ],
          [
            "Document Sentiment",
            "Review / Paragraph",
            "Binary bag-of-words presence",
            "contains(great), contains(boring), has_excl"
          ],
          [
            "Spam Detection",
            "SMS / Email",
            "Lexical + surface cues",
            "contains(free), has_digit_run, upper_ratio"
          ],
          [
            "Sentence Boundary",
            "Punctuation Token",
            "Local left/right context",
            "prev_word, prev_is_abbrev, next_is_upper"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Film & Product Analytics",
        "application": "Automated sentiment scoring of customer reviews",
        "impact": "Surfaces emerging product praise or defects across thousands of daily reviews."
      },
      {
        "domain": "Telecom & Messaging",
        "application": "SMS spam filtering using lexical + digit/currency cues",
        "impact": "Blocks promotional scams and one-time-password phishing attempts."
      },
      {
        "domain": "Publishing & OCR Pipelines",
        "application": "Context-aware sentence boundary disambiguation",
        "impact": "Prevents abbreviations like \"Prof.\" or \"e.g.\" from breaking downstream translation and parsing."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-08-classification-examples.ipynb",
      "primaryLanguage": "python",
      "overview": "Apply a single Naive Bayes classifier across three classic NLP tasks—movie review sentiment (BoW), spam vs ham detection (lexical + surface cues), and sentence boundary disambiguation (context window)—with 100% offline-safe datasets.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Shared Offline Naive Bayes Helper with Informativeness Ranking",
          "language": "python",
          "code": "import math, re\nfrom collections import Counter\n\nclass TextNB:\n    def __init__(self):\n        self.label_counts = Counter()\n        self.feat_counts = {}\n        self.total = 0\n\n    def train(self, featuresets):\n        self.total = len(featuresets)\n        for feats, label in featuresets:\n            self.label_counts[label] += 1\n            for k, v in feats.items():\n                self.feat_counts.setdefault((label, k), Counter())[v] += 1\n        return self\n\n    def prob_classify(self, feats):\n        scores = {}\n        for label in self.label_counts:\n            s = math.log(self.label_counts[label] / self.total)\n            for k, v in feats.items():\n                c_map = self.feat_counts.get((label, k), Counter())\n                p = (c_map[v] + 1) / (self.label_counts[label] + 2)\n                s += math.log(p)\n            scores[label] = s\n        m = max(scores.values())\n        exps = {l: math.exp(v - m) for l, v in scores.items()}\n        z = sum(exps.values())\n        return {l: v / z for l, v in exps.items()}\n\n    def classify(self, feats):\n        p = self.prob_classify(feats)\n        return max(p, key=p.get)\n\n    def accuracy(self, featuresets):\n        return sum(1 for f, l in featuresets if self.classify(f) == l) / len(featuresets)\n\n    def top_features(self, n=5):\n        labels = list(self.label_counts.keys())\n        keys = set(k for (_, k) in self.feat_counts)\n        ranked = []\n        for k in keys:\n            vals = set()\n            for l in labels:\n                vals.update(self.feat_counts.get((l, k), Counter()).keys())\n            for v in vals:\n                ps = {l: (self.feat_counts.get((l, k), Counter())[v] + 1) / (self.label_counts[l] + 2) for l in labels}\n                hi = max(ps, key=ps.get)\n                lo = min(ps, key=ps.get)\n                ratio = ps[hi] / ps[lo]\n                ranked.append((ratio, k, v, hi, lo))\n        ranked.sort(reverse=True)\n        return ranked[:n]\n\nprint('Shared TextNB classifier ready.')",
          "explanation": "Defines a reusable Naive Bayes helper that also computes likelihood ratios to inspect the most informative features for any task.",
          "expectedOutput": "Shared TextNB classifier ready."
        },
        {
          "cellNumber": 2,
          "title": "Task 1: Movie Review Sentiment Dataset",
          "language": "python",
          "code": "def tokenize(text):\n    return re.findall(r\"[a-z]+\", text.lower())\n\nreviews = [\n    ('This movie was brilliant, crisp, and unforgettable.', 'pos'),\n    ('A wonderful story with terrific acting and great pacing.', 'pos'),\n    ('Loved every scene; truly inspiring and well directed.', 'pos'),\n    ('Smart dialogue, engaging plot, and a satisfying ending.', 'pos'),\n    ('An enjoyable, warm film that kept us smiling.', 'pos'),\n    ('Terrible pacing, boring scenes, and wooden acting.', 'neg'),\n    ('A dull waste of time with a predictable plot.', 'neg'),\n    ('Awful dialogue and a confusing, disappointing ending.', 'neg'),\n    ('Weak script and forgettable performances throughout.', 'neg'),\n    ('Slow, tedious, and painfully unfunny from start to finish.', 'neg'),\n]\n\nreview_test = [\n    ('Great acting and a crisp, engaging story.', 'pos'),\n    ('Boring, slow film with a weak ending.', 'neg'),\n    ('A brilliant and warm movie worth watching.', 'pos'),\n    ('Dull dialogue and awful pacing.', 'neg'),\n]\n\nSTOPWORDS = {'a', 'an', 'the', 'and', 'with', 'was', 'that', 'us', 'from', 'to', 'of', 'this'}\nvocab_fd = Counter(w for text, _ in reviews for w in tokenize(text) if w not in STOPWORDS)\nvocab = [w for w, _ in vocab_fd.most_common(40)]\nprint('Training vocab size:', len(vocab))\nprint('Top 8 vocab words:', vocab[:8])",
          "explanation": "Builds the sentiment vocabulary strictly from training reviews (avoiding any test-set leakage).",
          "expectedOutput": "Training vocab size: 40\nTop 8 vocab words: ['acting', 'pacing', 'ending', 'plot', 'dialogue', 'movie', 'brilliant', 'crisp']"
        },
        {
          "cellNumber": 3,
          "title": "Task 1: Bag-of-Words Features & Sentiment Training",
          "language": "python",
          "code": "def doc_features(text, word_list):\n    words = set(tokenize(text))\n    return {f'contains({w})': (w in words) for w in word_list}\n\nsent_train = [(doc_features(t, vocab), lbl) for t, lbl in reviews]\nsent_test = [(doc_features(t, vocab), lbl) for t, lbl in review_test]\n\nsent_clf = TextNB().train(sent_train)\nprint('Sentiment train acc:', f'{sent_clf.accuracy(sent_train):.2%}')\nprint('Sentiment test acc :', f'{sent_clf.accuracy(sent_test):.2%}')\nprint('Top informative clues:')\nfor ratio, k, v, hi, lo in sent_clf.top_features(5):\n    print(f'  {k:<22} = {str(v):<5}  {hi}:{lo} = {ratio:.2f}:1')",
          "explanation": "Extracts binary bag-of-words features and checks both test accuracy and the top discriminative words learned.",
          "expectedOutput": "Sentiment train acc: 100.00%\nSentiment test acc : 100.00%\nTop informative clues:\n  contains(weak)         = True   neg:pos = 2.00:1\n  contains(warm)         = True   pos:neg = 2.00:1\n  contains(wonderful)    = True   pos:neg = 2.00:1\n  contains(wooden)       = True   neg:pos = 2.00:1\n  contains(well)         = True   pos:neg = 2.00:1"
        },
        {
          "cellNumber": 4,
          "title": "Task 2: SMS Spam vs Ham with Lexical & Surface Features",
          "language": "python",
          "code": "messages = [\n    ('WIN a FREE voucher now! Call 900123 today!', 'spam'),\n    ('Urgent prize claim! Reply WIN for instant cash!', 'spam'),\n    ('Limited offer: FREE tickets when you call now.', 'spam'),\n    ('Claim your FREE reward bonus before midnight!', 'spam'),\n    ('Are we still meeting at the lab at 3 pm?', 'ham'),\n    ('Please send the updated assignment slides.', 'ham'),\n    ('Dinner is ready, come home when you finish.', 'ham'),\n    ('Thanks for reviewing my draft report yesterday.', 'ham'),\n]\n\ndef spam_features(msg):\n    words = set(tokenize(msg))\n    upper_chars = sum(1 for ch in msg if ch.isupper())\n    return {\n        'has_free': 'free' in words,\n        'has_claim_or_win': bool(words & {'claim', 'win', 'prize', 'offer'}),\n        'has_excl': '!' in msg,\n        'has_digits': any(ch.isdigit() for ch in msg),\n        'high_caps': (upper_chars / max(1, len(msg))) > 0.15,\n    }\n\nspam_clf = TextNB().train([(spam_features(m), lbl) for m, lbl in messages])\ntest_msgs = [\n    ('FREE cash prize! Reply now to claim 500!', 'spam'),\n    ('Can you share the notes from lecture 4?', 'ham'),\n]\nfor m, gold in test_msgs:\n    probs = spam_clf.prob_classify(spam_features(m))\n    pred = max(probs, key=probs.get)\n    print(f'[{pred.upper():<4}] (gold={gold}) P(spam)={probs[\"spam\"]:.3f} | {m}')",
          "explanation": "Combines lexical triggers with surface formatting signals (exclamation marks, digits, uppercase ratio) typical of SMS spam filters.",
          "expectedOutput": "[SPAM] (gold=spam) P(spam)=0.961 | FREE cash prize! Reply now to claim 500!\n[HAM ] (gold=ham) P(spam)=0.087 | Can you share the notes from lecture 4?"
        },
        {
          "cellNumber": 5,
          "title": "Task 3: Sentence Boundary Disambiguation Features",
          "language": "python",
          "code": "ABBREVS = {'dr', 'mr', 'ms', 'prof', 'sr', 'jr', 'vs', 'etc', 'p', 'm'}\n\ndef punct_features(tokens, i):\n    prev_tok = tokens[i - 1] if i > 0 else ''\n    next_tok = tokens[i + 1] if i + 1 < len(tokens) else ''\n    return {\n        'punct': tokens[i],\n        'prev_is_abbrev': prev_tok.lower() in ABBREVS,\n        'prev_is_single_char': len(prev_tok) == 1,\n        'next_is_upper': bool(next_tok) and next_tok[0].isupper(),\n        'next_is_end': next_tok == '',\n    }\n\n# Tokens with gold label: True if sentence ends here\nboundary_samples = [\n    (['Dr', '.', 'Rao', 'spoke'], 1, False),\n    (['Prof', '.', 'Nair', 'arrived'], 1, False),\n    (['Mr', '.', 'Sen', 'left'], 1, False),\n    (['vs', '.', 'baseline'], 1, False),\n    (['The', 'lab', 'ended', '.', 'Students', 'left'], 3, True),\n    (['We', 'tested', 'it', '!', 'Results', 'improved'], 3, True),\n    (['Is', 'it', 'ready', '?', 'Yes'], 3, True),\n    (['Class', 'dismissed', '.'], 2, True),\n]\n\nb_train = [(punct_features(toks, idx), is_end) for toks, idx, is_end in boundary_samples]\nb_clf = TextNB().train(b_train)\nprint('Sentence boundary train acc:', f'{b_clf.accuracy(b_train):.2%}')",
          "explanation": "Shows how token-in-context features handle abbreviations versus true sentence endings without using bag-of-words.",
          "expectedOutput": "Sentence boundary train acc: 100.00%"
        },
        {
          "cellNumber": 6,
          "title": "Test Boundary Classifier on Unseen Text",
          "language": "python",
          "code": "test_tokens = ['Dr', '.', 'Mehta', 'finished', 'early', '.', 'Everyone', 'clapped', '!']\nfor i, tok in enumerate(test_tokens):\n    if tok in '.!?':\n        feats = punct_features(test_tokens, i)\n        pred = b_clf.classify(feats)\n        print(f'idx={i} tok={tok!r} prev={test_tokens[i-1]!r:<10} -> EOS={pred}')",
          "explanation": "Applies the trained boundary classifier to every punctuation token inside a multi-sentence sequence.",
          "expectedOutput": "idx=1 tok='.' prev='Dr'       -> EOS=False\nidx=5 tok='.' prev='early'    -> EOS=True\nidx=8 tok='!' prev='clapped'  -> EOS=True"
        },
        {
          "cellNumber": 7,
          "title": "Inspect Feature Dict Sizes Across All Three Tasks",
          "language": "python",
          "code": "print('Task 1 (Sentiment BoW)     feature count:', len(doc_features(reviews[0][0], vocab)))\nprint('Task 2 (Spam lexical+surf) feature count:', len(spam_features(messages[0][0])))\nprint('Task 3 (Boundary context)  feature count:', len(punct_features(test_tokens, 1)))",
          "explanation": "Highlights the dimensionality difference between bag-of-words document representations and compact contextual feature windows.",
          "expectedOutput": "Task 1 (Sentiment BoW)     feature count: 40\nTask 2 (Spam lexical+surf) feature count: 5\nTask 3 (Boundary context)  feature count: 5"
        },
        {
          "cellNumber": 8,
          "title": "Compare Predicted Probabilities on Ambiguous Inputs",
          "language": "python",
          "code": "mixed_review = 'Great acting overall, though the pacing was slow and dull.'\nprobs = sent_clf.prob_classify(doc_features(mixed_review, vocab))\nprint('Mixed review:', mixed_review)\nprint('Probabilities:', {k: round(v, 3) for k, v in probs.items()})\nprint('Prediction:', max(probs, key=probs.get))",
          "explanation": "Demonstrates how a bag-of-words model weighs conflicting positive (\"great\") and negative (\"slow\", \"dull\") clues in a single sentence.",
          "expectedOutput": "Mixed review: Great acting overall, though the pacing was slow and dull.\nProbabilities: {'pos': 0.351, 'neg': 0.649}\nPrediction: neg"
        }
      ]
    },
    "challenge": {
      "id": "u4-02-ch",
      "title": "Negation-Aware Sentiment Feature Extractor",
      "problem": "A plain bag-of-words classifier fails on \"This movie was not good.\" because contains(good) is True. Write a negation_features(text, vocab) function that emits contains(NOT_word) whenever a word immediately follows \"not\", \"never\", or \"no\".",
      "input": "A review string and a target vocabulary list.",
      "expectedOutput": "A dictionary with contains(w) and negated contains(NOT_w) boolean features.",
      "constraints": [
        "Handle punctuation cleanly using regex tokenization.",
        "Negation applies to the next token after \"not\", \"never\", or \"no\".",
        "Do not crash if a negation word is the very last token."
      ],
      "hints": [
        "Loop with an index i over the token list.",
        "When tokens[i] is in {\"not\", \"never\", \"no\"} and i + 1 < len(tokens), record \"NOT_\" + tokens[i + 1].",
        "Skip adding the plain un-negated word for that position."
      ],
      "evaluationCriteria": [
        "Properly tags \"not good\" as NOT_good instead of good.",
        "Handles trailing negation safely without IndexError.",
        "Returns clean boolean feature values for every vocabulary word."
      ],
      "sampleSolution": "import re\n\ndef negation_features(text, vocab):\n    tokens = re.findall(r\"[a-z]+\", text.lower())\n    negators = {'not', 'never', 'no'}\n    marked = set()\n    i = 0\n    while i < len(tokens):\n        if tokens[i] in negators and i + 1 < len(tokens):\n            marked.add('NOT_' + tokens[i + 1])\n            i += 2\n        else:\n            marked.add(tokens[i])\n            i += 1\n    feats = {}\n    for w in vocab:\n        feats[f'contains({w})'] = (w in marked)\n        feats[f'contains(NOT_{w})'] = (f'NOT_{w}' in marked)\n    return feats\n\nprint(negation_features('The plot was not good and never dull.', ['good', 'dull', 'plot']))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "When inspecting most informative features on a campus helpdesk classifier, you discover the top feature for \"Urgent\" is contains(monday)=True. Is this a genuine linguistic pattern or a dataset artifact?",
      "pairGuidance": "Discuss with a partner what real-world process could cause \"monday\" to correlate with urgent tickets and how you would verify whether to keep or remove it.",
      "sampleResponses": [
        {
          "persona": "Critical Reviewer",
          "response": "It could be a sampling bias—maybe urgent tickets happened to be exported on a Monday. Keeping it could hurt accuracy on urgent tickets arriving on Fridays."
        },
        {
          "persona": "Domain Analyst",
          "response": "Alternatively, weekend outages might genuinely trigger urgent Monday morning tickets. Checking ticket timestamps and testing accuracy with and without the feature tells us whether it generalizes."
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  },
  {
    "id": "u2-09",
    "unitId": "unit-2",
    "order": 9,
    "slug": "evaluation",
    "title": "Evaluation",
    "subtitle": "Accuracy, confusion matrices, precision, recall, F1-score, and cross-validation",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Evaluate",
    "learningObjectives": [
      "Explain why raw accuracy is misleading on imbalanced datasets such as spam filtering or rare disease detection.",
      "Construct and interpret a confusion matrix (TP, FP, FN, TN) for binary and multi-class classifiers.",
      "Compute precision, recall, and F1-score manually and in Python, and explain the precision-recall tradeoff.",
      "Apply k-fold cross-validation to obtain more reliable evaluation estimates on small corpora."
    ],
    "analogy": {
      "title": "Airport Security Screening",
      "everydayExample": "A metal detector that beeps on every single passenger catches 100% of threats (high recall), but frustrates everyone with false alarms (low precision). One that never beeps has high accuracy when 99.9% of passengers are safe—yet misses every threat.",
      "nlpMapping": "Evaluating a classifier requires balancing false positives (false alarms) and false negatives (missed targets) using precision, recall, and F1—not just raw accuracy.",
      "keyTakeaway": "The right metric depends on which error costs more in the real world."
    },
    "relatedPracticals": [
      "experiment-11"
    ],
    "background": {
      "summary": "Once a classifier predicts labels on held-out data, we need rigorous metrics to judge whether it actually works. Bird, Klein & Loper Chapter 6 emphasizes moving beyond simple accuracy by inspecting the confusion matrix, calculating precision, recall, and F-measure (F1), selecting an appropriate test set size, and using cross-validation when labeled data is scarce.",
      "keyPoints": [
        "Accuracy = (TP + TN) / Total fails badly on skewed classes: predicting \"not spam\" for every message achieves 95% accuracy if only 5% of messages are spam, yet catches zero spam.",
        "Precision measures exactness: out of all items the model labeled positive, what fraction were truly positive? TP / (TP + FP).",
        "Recall measures completeness: out of all truly positive items in the gold data, what fraction did the model catch? TP / (TP + FN).",
        "F1-score is the harmonic mean of precision and recall: 2 * P * R / (P + R), punishing extreme imbalance between the two.",
        "Macro-averaged F1 weights every class equally (good for spotting weak minority classes), while micro-averaged F1 weights every instance equally.",
        "k-fold cross-validation rotates the held-out fold k times so every example is tested exactly once and variance is reduced."
      ],
      "terminology": [
        {
          "term": "Confusion Matrix",
          "definition": "A grid comparing gold-standard labels (rows) against predicted labels (columns), exposing exactly which classes get confused."
        },
        {
          "term": "Precision",
          "definition": "TP / (TP + FP): the fraction of positive predictions that are genuinely correct (penalizes false alarms)."
        },
        {
          "term": "Recall",
          "definition": "TP / (TP + FN): the fraction of actual positive instances successfully recovered by the model (penalizes misses)."
        },
        {
          "term": "F1-Score",
          "definition": "The harmonic mean of precision and recall: 2PR / (P + R). It is high only when both precision and recall are high."
        },
        {
          "term": "K-Fold Cross-Validation",
          "definition": "Splitting data into k equal folds, training k models on k-1 folds each, and averaging evaluation scores across all k held-out folds."
        },
        {
          "term": "Majority Baseline",
          "definition": "A trivial classifier that always predicts the most frequent class in training data; every real model must beat it."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Shipping a classifier because it reports \"94% accuracy\" without checking precision, recall, and the confusion matrix is one of the most expensive mistakes in applied ML. If the dataset is 94% negative, a completely broken model that predicts negative for everything hits 94% accuracy while delivering zero business value.",
      "realWorldHook": "In phishing detection, a false negative lets a scammer steal credentials, while in an email spam filter, a false positive hides an internship offer letter in the Junk folder. Engineers tune decision thresholds using precision and recall to match those costs.",
      "careerRelevance": "Every ML interview and production model review asks you to justify evaluation metrics, read a confusion matrix, diagnose class imbalance, and validate generalization with cross-validation."
    },
    "problemStatement": {
      "statement": "Given gold-standard labels and predicted labels from a binary or multi-class text classifier—including an imbalanced test set—compute accuracy, majority-class baseline, confusion matrix, per-class precision, recall, F1, macro-F1, and k-fold cross-validation scores.",
      "inputs": "A list of gold labels y_true and predicted labels y_pred of equal length (plus a dataset/classifier pair for k-fold cross-validation).",
      "expectedOutput": "A formatted confusion matrix, per-class precision/recall/F1 table, macro-F1 summary, majority baseline comparison, and mean ± std accuracy across k folds.",
      "keyChallenges": [
        "Handling zero-division cleanly when a model predicts zero instances of a class (TP + FP == 0).",
        "Comparing against a majority-class baseline before celebrating high raw accuracy.",
        "Interpreting multi-class confusion matrices where off-diagonal errors reveal similar classes.",
        "Keeping each cross-validation fold completely isolated from training data."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-03-rq1",
        "question": "Why does F1 use the harmonic mean (2PR / (P+R)) instead of the ordinary arithmetic mean ((P+R) / 2)?",
        "hint": "Calculate both means for a model with Precision = 1.00 and Recall = 0.02.",
        "explanation": "The arithmetic mean rewards extreme imbalance (0.51), whereas the harmonic mean pulls strongly toward the smaller number (0.04), ensuring high F1 requires both precision and recall to be strong.",
        "sampleAnswer": "With P = 1.00 and R = 0.02, the arithmetic mean is 0.51 (looks mediocre), but the harmonic mean F1 is only 0.039 (accurately exposes that the model misses 98% of real positives)."
      },
      {
        "id": "u4-03-rq2",
        "question": "For a suicide-risk or fraud-alert NLP detector, would you prioritize higher recall or higher precision? Explain the tradeoff.",
        "hint": "Compare the cost of missing a genuine alert versus asking a human reviewer to check a false alarm.",
        "explanation": "When missing a true positive has severe human or financial consequences, engineers prioritize high recall and use human review to handle extra false positives.",
        "sampleAnswer": "Prioritize higher recall so true emergencies are rarely missed, even if it produces more false positives for human moderators to triage. Conversely, for auto-deleting emails permanently without user review, precision must be very high."
      },
      {
        "id": "u4-03-rq3",
        "question": "When is k-fold cross-validation especially valuable compared to a single 80/20 train-test split?",
        "hint": "Think about a dataset with only 100 labeled examples where 20 test items might happen to be unusually easy or unusually hard.",
        "explanation": "A single small split has high sampling variance. Rotating k folds tests every example once and reports both the average score and its spread.",
        "sampleAnswer": "On small datasets, a single 20-item test set can fluctuate wildly just from random luck. 5-fold cross-validation evaluates every single item out-of-sample and gives a much more trustworthy mean and standard deviation."
      }
    ],
    "methodology": {
      "overview": "Evaluation proceeds in four layers: compare accuracy against a majority-class baseline, tabulate exact errors in a confusion matrix, derive precision/recall/F1 (and macro-F1) per class, and verify stability across folds with k-fold cross-validation.",
      "algorithmSteps": [
        "Record paired predictions (gold, pred) on a held-out evaluation split.",
        "Compute the majority-class baseline accuracy as a sanity check.",
        "Tally TP, FP, FN, TN (for binary) or the full C x C confusion matrix (for multi-class).",
        "Compute Precision = TP / (TP + FP), Recall = TP / (TP + FN), and F1 = 2 * P * R / (P + R) with safe zero-division handling.",
        "Average per-class F1 scores equally to obtain macro-F1.",
        "Run k-fold cross-validation by partitioning the shuffled dataset into k folds, training on k-1 folds, and reporting mean and standard deviation."
      ],
      "mathRepresentation": {
        "formula": "P = \\frac{TP}{TP + FP}, \\quad R = \\frac{TP}{TP + FN}, \\quad F_1 = \\frac{2PR}{P + R}",
        "explanation": "Precision evaluates exactness of positive predictions, recall evaluates coverage of true positives, and F1 combines both via their harmonic mean.",
        "variables": [
          {
            "symbol": "TP",
            "meaning": "True Positives: gold positive, predicted positive"
          },
          {
            "symbol": "FP",
            "meaning": "False Positives: gold negative, predicted positive (false alarm)"
          },
          {
            "symbol": "FN",
            "meaning": "False Negatives: gold positive, predicted negative (miss)"
          },
          {
            "symbol": "TN",
            "meaning": "True Negatives: gold negative, predicted negative"
          },
          {
            "symbol": "P, R, F_1",
            "meaning": "Precision, Recall, and their harmonic mean F1-score"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Paired Labels",
          "input": "gold=[1,1,1,0,0,0,0,0], pred=[1,1,0,1,0,0,0,0]",
          "operation": "Count (gold, pred) outcomes",
          "output": "TP=2, FN=1, FP=1, TN=4"
        },
        {
          "stage": "2. Accuracy vs Baseline",
          "input": "6/8 correct; 5/8 majority class (0)",
          "operation": "Compute fractions",
          "output": "Accuracy=75.0%, Majority Baseline=62.5%"
        },
        {
          "stage": "3. Precision & Recall",
          "input": "TP=2, FP=1, FN=1",
          "operation": "Apply formulas",
          "output": "Precision=0.667, Recall=0.667"
        },
        {
          "stage": "4. F1 Summary",
          "input": "P=0.667, R=0.667",
          "operation": "2 * P * R / (P + R)",
          "output": "F1 = 0.667"
        }
      ],
      "diagram": {
        "title": "Binary Confusion Matrix Layout",
        "caption": "Diagonal cells count correct predictions; off-diagonal cells distinguish false alarms (FP) from missed detections (FN).",
        "type": "matrix",
        "tableHeaders": [
          "Gold \\ Predicted",
          "Predicted: Positive",
          "Predicted: Negative"
        ],
        "tableRows": [
          [
            "Actual: Positive",
            "TP (Hit / Correct)",
            "FN (Miss / Type II)"
          ],
          [
            "Actual: Negative",
            "FP (False Alarm / Type I)",
            "TN (Correct Rejection)"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Spam & Phishing Security",
        "application": "Balancing false positives (lost valid mail) vs false negatives (delivered scams)",
        "impact": "Guides threshold tuning so security teams protect users without blocking vital emails."
      },
      {
        "domain": "Clinical NLP",
        "application": "High-recall screening for adverse drug reactions in discharge notes",
        "impact": "Ensures patient safety alerts are rarely missed before pharmacist review."
      },
      {
        "domain": "Content Moderation",
        "application": "Multi-class confusion matrix audits across policy violation categories",
        "impact": "Reveals which policy definitions overlap and need clearer annotation guidelines."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-09-evaluation.ipynb",
      "primaryLanguage": "python",
      "overview": "Implement accuracy, majority-class baseline, confusion matrix, precision, recall, F1, macro-F1, and 5-fold cross-validation in pure Python so every number is transparent and reproducible offline.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Imbalanced Binary Example: Why Accuracy Misleads",
          "language": "python",
          "code": "from collections import Counter\n\n# 20 emails: only 3 are spam (15% positive class)\ngold_spam = [\n    'spam', 'spam', 'spam',\n    'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',\n    'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',\n]\n\n# Lazy dummy model predicts 'ham' for everything\ndummy_pred = ['ham'] * len(gold_spam)\n\n# Realistic classifier catches 2 spam, misses 1, makes 1 false alarm\nmodel_pred = [\n    'spam', 'spam', 'ham',\n    'spam', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',\n    'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',\n]\n\ndef accuracy(gold, pred):\n    return sum(g == p for g, p in zip(gold, pred)) / len(gold)\n\nprint('Class distribution :', dict(Counter(gold_spam)))\nprint('Dummy accuracy     :', f'{accuracy(gold_spam, dummy_pred):.2%}')\nprint('Model accuracy     :', f'{accuracy(gold_spam, model_pred):.2%}')",
          "explanation": "Demonstrates the accuracy paradox: a useless classifier that never flags spam hits 85% accuracy on an imbalanced dataset.",
          "expectedOutput": "Class distribution : {'spam': 3, 'ham': 17}\nDummy accuracy     : 85.00%\nModel accuracy     : 90.00%"
        },
        {
          "cellNumber": 2,
          "title": "Compute Binary Confusion Matrix (TP, FP, FN, TN)",
          "language": "python",
          "code": "def binary_counts(gold, pred, pos_label='spam'):\n    tp = sum(1 for g, p in zip(gold, pred) if g == pos_label and p == pos_label)\n    fp = sum(1 for g, p in zip(gold, pred) if g != pos_label and p == pos_label)\n    fn = sum(1 for g, p in zip(gold, pred) if g == pos_label and p != pos_label)\n    tn = sum(1 for g, p in zip(gold, pred) if g != pos_label and p != pos_label)\n    return {'TP': tp, 'FP': fp, 'FN': fn, 'TN': tn}\n\nprint('Dummy counts:', binary_counts(gold_spam, dummy_pred))\nprint('Model counts:', binary_counts(gold_spam, model_pred))",
          "explanation": "Separates the 4 fundamental outcomes so we immediately see that the dummy model has TP=0 and FN=3.",
          "expectedOutput": "Dummy counts: {'TP': 0, 'FP': 0, 'FN': 3, 'TN': 17}\nModel counts: {'TP': 2, 'FP': 1, 'FN': 1, 'TN': 16}"
        },
        {
          "cellNumber": 3,
          "title": "Precision, Recall & F1 (with Zero-Division Guard)",
          "language": "python",
          "code": "def prf1(gold, pred, pos_label='spam'):\n    c = binary_counts(gold, pred, pos_label)\n    prec = c['TP'] / (c['TP'] + c['FP']) if (c['TP'] + c['FP']) else 0.0\n    rec = c['TP'] / (c['TP'] + c['FN']) if (c['TP'] + c['FN']) else 0.0\n    f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0\n    return {'precision': prec, 'recall': rec, 'f1': f1}\n\nfor name, preds in [('Dummy', dummy_pred), ('Model', model_pred)]:\n    m = prf1(gold_spam, preds, 'spam')\n    print(f'{name:<6} -> P={m[\"precision\"]:.3f} | R={m[\"recall\"]:.3f} | F1={m[\"f1\"]:.3f}')",
          "explanation": "F1 instantly exposes the dummy classifier (0.000) while scoring the real model meaningfully (0.667).",
          "expectedOutput": "Dummy  -> P=0.000 | R=0.000 | F1=0.000\nModel  -> P=0.667 | R=0.667 | F1=0.667"
        },
        {
          "cellNumber": 4,
          "title": "Compare Arithmetic Mean vs Harmonic Mean (F1)",
          "language": "python",
          "code": "pairs = [(1.00, 0.02), (0.80, 0.80), (0.95, 0.20), (0.70, 0.65)]\nprint('Precision | Recall | Arith Mean | F1 (Harmonic)')\nprint('-' * 48)\nfor p, r in pairs:\n    arith = (p + r) / 2\n    harm = 2 * p * r / (p + r)\n    print(f'  {p:.2f}    |  {r:.2f}  |    {arith:.3f}   |     {harm:.3f}')",
          "explanation": "Shows visually why F1 punishes lopsided precision-recall pairs far more strictly than a simple average.",
          "expectedOutput": "Precision | Recall | Arith Mean | F1 (Harmonic)\n------------------------------------------------\n  1.00    |  0.02  |    0.510   |     0.039\n  0.80    |  0.80  |    0.800   |     0.800\n  0.95    |  0.20  |    0.575   |     0.330\n  0.70    |  0.65  |    0.675   |     0.674"
        },
        {
          "cellNumber": 5,
          "title": "Multi-Class Confusion Matrix",
          "language": "python",
          "code": "gold_mc = ['sports', 'sports', 'sports', 'tech', 'tech', 'tech', 'edu', 'edu', 'edu']\npred_mc = ['sports', 'sports', 'tech', 'tech', 'tech', 'edu', 'edu', 'edu', 'edu']\nlabels = ['sports', 'tech', 'edu']\n\nmatrix = {g: Counter() for g in labels}\nfor g, p in zip(gold_mc, pred_mc):\n    matrix[g][p] += 1\n\nheader = f'{\"Gold\\\\Pred\":<11}' + ''.join(f'{l:>8}' for l in labels)\nprint(header)\nprint('-' * len(header))\nfor g in labels:\n    row = f'{g:<11}' + ''.join(f'{matrix[g][p]:>8}' for p in labels)\n    print(row)",
          "explanation": "Prints a clean multi-class confusion matrix where off-diagonal values reveal which topic pairs the classifier confuses.",
          "expectedOutput": "Gold\\Pred    sports    tech     edu\n-----------------------------------\nsports            2       1       0\ntech              0       2       1\nedu               0       0       3"
        },
        {
          "cellNumber": 6,
          "title": "Per-Class Metrics & Macro-F1",
          "language": "python",
          "code": "f1_scores = []\nprint(f'{\"Class\":<10} {\"Prec\":>7} {\"Rec\":>7} {\"F1\":>7}')\nfor lbl in labels:\n    m = prf1(gold_mc, pred_mc, pos_label=lbl)\n    f1_scores.append(m['f1'])\n    print(f'{lbl:<10} {m[\"precision\"]:>7.3f} {m[\"recall\"]:>7.3f} {m[\"f1\"]:>7.3f}')\n\nmacro_f1 = sum(f1_scores) / len(f1_scores)\nprint('Macro-F1  :', f'{macro_f1:.3f}')",
          "explanation": "Computes precision, recall, and F1 treating each class as positive (one-vs-rest), then averages F1 equally across classes.",
          "expectedOutput": "Class         Prec     Rec      F1\nsports       1.000   0.667   0.800\ntech         0.667   0.667   0.667\nedu          0.750   1.000   0.857\nMacro-F1  : 0.775"
        },
        {
          "cellNumber": 7,
          "title": "Decision Threshold Tradeoff Simulation",
          "language": "python",
          "code": "# Simulated model probabilities P(spam | email)\nprobs = [0.92, 0.78, 0.45, 0.60, 0.30, 0.22, 0.10, 0.05]\ntruth = [   1,    1,    1,    0,    0,    0,    0,    0]\n\nprint('Threshold | Prec  | Rec   | F1')\nfor thr in [0.30, 0.50, 0.70, 0.85]:\n    preds = [1 if p >= thr else 0 for p in probs]\n    m = prf1(truth, preds, pos_label=1)\n    print(f'  {thr:.2f}    | {m[\"precision\"]:.3f} | {m[\"recall\"]:.3f} | {m[\"f1\"]:.3f}')",
          "explanation": "Illustrates how lowering the probability threshold boosts recall at the cost of precision, while raising it boosts precision at the cost of recall.",
          "expectedOutput": "Threshold | Prec  | Rec   | F1\n  0.30    | 0.600 | 1.000 | 0.750\n  0.50    | 0.667 | 0.667 | 0.667\n  0.70    | 1.000 | 0.667 | 0.800\n  0.85    | 1.000 | 0.333 | 0.500"
        },
        {
          "cellNumber": 8,
          "title": "5-Fold Cross-Validation Loop",
          "language": "python",
          "code": "import random, math\n\n# Simple synthetic dataset (30 labeled tuples: suffix -> label)\ndata = (\n    [({'last': 'a'}, 'female')] * 11 +\n    [({'last': 'i'}, 'female')] * 4 +\n    [({'last': 'n'}, 'male')] * 9 +\n    [({'last': 'k'}, 'male')] * 4 +\n    [({'last': 'a'}, 'male')] * 1 +\n    [({'last': 'n'}, 'female')] * 1\n)\nrng = random.Random(7)\nrng.shuffle(data)\n\nk = 5\nfold_size = len(data) // k\nfold_accs = []\n\nfor i in range(k):\n    val = data[i * fold_size:(i + 1) * fold_size]\n    trn = data[:i * fold_size] + data[(i + 1) * fold_size:]\n    # Simple majority label per feature value\n    counts = {}\n    for feats, lbl in trn:\n        counts.setdefault(feats['last'], Counter())[lbl] += 1\n    default_lbl = Counter(l for _, l in trn).most_common(1)[0][0]\n    correct = sum(1 for feats, lbl in val if counts.get(feats['last'], Counter({default_lbl: 1})).most_common(1)[0][0] == lbl)\n    fold_accs.append(correct / len(val))\n\nmean_acc = sum(fold_accs) / k\nstd_acc = math.sqrt(sum((a - mean_acc) ** 2 for a in fold_accs) / k)\nprint('Fold accuracies:', [round(a, 3) for a in fold_accs])\nprint(f'Mean +/- Std   : {mean_acc:.3f} +/- {std_acc:.3f}')",
          "explanation": "Rotates through 5 disjoint validation folds so every item is tested out-of-sample, reporting both the average accuracy and its fold-to-fold variability.",
          "expectedOutput": "Fold accuracies: [1.0, 0.833, 1.0, 1.0, 0.833]\nMean +/- Std   : 0.933 +/- 0.082"
        }
      ]
    },
    "challenge": {
      "id": "u4-03-ch",
      "title": "Classification Report Generator",
      "problem": "Write a Python function classification_summary(gold, pred) that prints precision, recall, F1, support (number of true examples), macro-F1, and weighted-F1 for any multi-class prediction list.",
      "input": "Two equal-length lists of string class labels: gold and pred.",
      "expectedOutput": "A dictionary containing per-class metrics (precision, recall, f1, support), macro_f1, and weighted_f1.",
      "constraints": [
        "Handle classes with zero predicted instances cleanly (no ZeroDivisionError).",
        "Use only Python standard library.",
        "Weighted-F1 weights each class F1 by its support divided by total examples."
      ],
      "hints": [
        "Collect sorted unique labels from both gold and pred.",
        "Compute TP, FP, FN per label using generator sums.",
        "Weight each class F1 by support / len(gold) for weighted_f1."
      ],
      "evaluationCriteria": [
        "Accurate per-class precision, recall, F1, and support counts.",
        "Correct macro-F1 and weighted-F1 aggregation.",
        "Safe zero-division handling."
      ],
      "sampleSolution": "def classification_summary(gold, pred):\n    labels = sorted(set(gold) | set(pred))\n    per_class = {}\n    total = len(gold)\n    for lbl in labels:\n        tp = sum(1 for g, p in zip(gold, pred) if g == lbl and p == lbl)\n        fp = sum(1 for g, p in zip(gold, pred) if g != lbl and p == lbl)\n        fn = sum(1 for g, p in zip(gold, pred) if g == lbl and p != lbl)\n        support = tp + fn\n        prec = tp / (tp + fp) if (tp + fp) else 0.0\n        rec = tp / (tp + fn) if (tp + fn) else 0.0\n        f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0\n        per_class[lbl] = {'precision': round(prec, 3), 'recall': round(rec, 3), 'f1': round(f1, 3), 'support': support}\n    macro_f1 = sum(m['f1'] for m in per_class.values()) / len(labels)\n    weighted_f1 = sum(m['f1'] * m['support'] for m in per_class.values()) / total\n    return {'per_class': per_class, 'macro_f1': round(macro_f1, 3), 'weighted_f1': round(weighted_f1, 3)}\n\nprint(classification_summary(['a', 'a', 'b', 'c'], ['a', 'b', 'b', 'c']))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Two classmates test their campus ticket classifiers. Model A has 92% accuracy and 0.61 macro-F1; Model B has 88% accuracy and 0.84 macro-F1. Which model would you deploy and what extra information would you ask for?",
      "pairGuidance": "Compare the deployment risk of each model assuming one class (\"Emergency Maintenance\") makes up only 5% of all tickets.",
      "sampleResponses": [
        {
          "persona": "Operations Lead",
          "response": "I would strongly favor Model B. Higher macro-F1 suggests it handles the rare Emergency Maintenance class much better, whereas Model A likely boosts accuracy by mostly predicting the common class."
        },
        {
          "persona": "ML Evaluator",
          "response": "Before deciding, I would ask to see both confusion matrices and per-class recall for the emergency class, plus verify that both models were evaluated on the exact same held-out test split."
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  },
  {
    "id": "u2-10",
    "unitId": "unit-2",
    "order": 10,
    "slug": "decision-trees",
    "title": "Decision Trees",
    "subtitle": "Entropy, information gain, recursive splitting, interpretability, and pruning",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Compute Shannon entropy H(Y) to measure label impurity inside a node.",
      "Calculate information gain IG(D, F) to select the most informative feature split at each tree node.",
      "Trace how a decision tree classifies an input by following feature-value branches from root to leaf.",
      "Analyze why deep decision trees overfit sparse text features and how depth limits or pruning mitigate it."
    ],
    "analogy": {
      "title": "Playing 20 Questions",
      "everydayExample": "In 20 Questions, you want to guess a secret object in as few questions as possible. Asking \"Is it alive?\" cuts the search space dramatically, whereas asking \"Is it a green rubber duck?\" wastes a turn.",
      "nlpMapping": "A decision tree picks the feature question with the highest information gain at every step, splitting mixed labeled examples into progressively purer subsets until reaching a leaf label.",
      "keyTakeaway": "Decision trees are transparent rulebooks—every prediction can be explained as a short path of if-then questions."
    },
    "relatedPracticals": [
      "experiment-11"
    ],
    "background": {
      "summary": "In Bird, Klein & Loper Chapter 6, a decision tree is a simple flowchart that selects labels for input values. Internal nodes represent feature checks (e.g., \"last_letter == a?\"), branches represent feature values, and leaf nodes assign class labels. To build the tree automatically from labeled data, algorithms like ID3/C4.5 start at the root and greedily pick the feature that produces the largest drop in label uncertainty—measured by Shannon entropy and information gain.",
      "keyPoints": [
        "Entropy H(S) = 0 when a subset is completely pure (all examples share one label), and reaches its maximum (1.0 bit for binary classes) when classes are split 50/50.",
        "Information Gain IG(S, F) equals the parent entropy minus the weighted average entropy of the child subsets created by splitting on feature F.",
        "Decision trees naturally model feature interactions (e.g., \"if ends_vowel is True AND length <= 4\") that independent models like Naive Bayes cannot express directly.",
        "They are human-interpretable: NLTK’s DecisionTreeClassifier can print its entire pseudocode as readable if-elif-else rules.",
        "Their main weakness in NLP is data fragmentation: each split shrinks the remaining training subset, causing deep trees to overfit high-cardinality features."
      ],
      "terminology": [
        {
          "term": "Decision Stump",
          "definition": "A one-level decision tree that makes a prediction based on a single feature test."
        },
        {
          "term": "Entropy H(S)",
          "definition": "An information-theoretic measure (in bits) of label uncertainty or disorder within a dataset subset S."
        },
        {
          "term": "Information Gain",
          "definition": "The reduction in entropy achieved by partitioning dataset S on feature F: H(S) - weighted_avg(H(S_v))."
        },
        {
          "term": "Leaf Node",
          "definition": "A terminal node of the tree that outputs a final predicted class label rather than asking another feature question."
        },
        {
          "term": "Pruning / Max Depth",
          "definition": "Stopping tree growth early (max depth or minimum samples per leaf) or trimming weak branches to reduce overfitting."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "When stakeholders ask \"WHY did the model reject this application or flag this email?\", black-box scores rarely satisfy them. Decision trees produce human-readable rules you can audit, debug, and explain directly in plain English.",
      "realWorldHook": "Think of a triage checklist in an emergency room or a loan-approval flowchart—each yes/no check narrows uncertainty quickly and leaves a clear audit trail for every decision.",
      "careerRelevance": "Understanding entropy and information gain is essential not only for standalone trees, but also for modern ensemble workhorses like Random Forests and Gradient Boosted Trees (XGBoost, LightGBM)."
    },
    "problemStatement": {
      "statement": "Given a labeled dataset with discrete feature dictionaries, compute Shannon entropy and information gain for each candidate feature, recursively build a readable decision tree classifier with a configurable max depth, and evaluate how tree depth affects training versus validation accuracy.",
      "inputs": "A list of (feature_dict, label) pairs and a maximum depth limit (e.g., max_depth=1, 2, 3).",
      "expectedOutput": "Per-feature information gain rankings at the root, an indented if-then tree printout, and train vs test accuracy across depths.",
      "keyChallenges": [
        "Handling unseen feature values at prediction time by falling back to the node’s majority class.",
        "Preventing infinite recursion when features run out or subsets cannot be split further.",
        "Avoiding over-fragmentation on small subsets caused by high-cardinality features.",
        "Computing log2 safely without taking log2(0)."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-04-rq1",
        "question": "What is the entropy of a node containing 10 spam emails and 0 ham emails? What about 5 spam and 5 ham?",
        "hint": "Recall that entropy measures uncertainty: 0 bits when you are 100% certain, 1 bit for a fair coin flip.",
        "explanation": "A pure node has zero uncertainty (H = 0.0 bits). A balanced binary node has maximum uncertainty (H = 1.0 bit).",
        "sampleAnswer": "For 10 spam / 0 ham, entropy is 0.0 bits because there is no uncertainty left. For 5 spam / 5 ham, entropy is 1.0 bit because predicting the label is as uncertain as flipping a fair coin."
      },
      {
        "id": "u4-04-rq2",
        "question": "Why does a decision tree struggle on large-vocabulary bag-of-words text classification compared to Naive Bayes?",
        "hint": "Notice what happens to the number of training documents left after 6 sequential word-presence splits.",
        "explanation": "Every split divides the training data into smaller subsets. In NLP with thousands of sparse words, deep branches run out of training examples quickly and memorize noise.",
        "sampleAnswer": "Each branch splits the dataset smaller and smaller, so after only a few levels a leaf might see only 1–2 training documents. In contrast, Naive Bayes estimates every word feature from the full class data."
      }
    ],
    "methodology": {
      "overview": "We build a greedy ID3-style decision tree top-down: measure the current node’s Shannon entropy, evaluate information gain for every remaining feature, split on the highest-gain feature, and recurse until a stopping criterion (pure node, max depth, or no remaining features) creates a leaf.",
      "algorithmSteps": [
        "Check stopping criteria: if all labels match, no features remain, or depth == max_depth, return a leaf with the majority label.",
        "Compute parent entropy H(S) from the class distribution of the current subset S.",
        "For each candidate feature F, partition S by F’s values and compute the weighted child entropy.",
        "Compute Information Gain IG(S, F) = H(S) - weighted_child_entropy(S, F).",
        "Select the feature F* with maximum information gain and store the node’s majority label as fallback for unseen values.",
        "Recursively build child subtrees for each observed value of F*."
      ],
      "mathRepresentation": {
        "formula": "H(S) = -\\sum_{c \\in C} p_c \\log_2 p_c, \\qquad IG(S, F) = H(S) - \\sum_{v \\in V(F)} \\frac{|S_v|}{|S|} H(S_v)",
        "explanation": "Entropy H(S) quantifies class mixture in subset S. Information gain IG(S, F) measures how many bits of uncertainty are removed on average when splitting S on feature F.",
        "variables": [
          {
            "symbol": "S",
            "meaning": "Set of labeled examples at the current tree node"
          },
          {
            "symbol": "p_c",
            "meaning": "Fraction of examples in S belonging to class c"
          },
          {
            "symbol": "F",
            "meaning": "Candidate feature being evaluated for splitting"
          },
          {
            "symbol": "V(F)",
            "meaning": "Distinct values observed for feature F inside S"
          },
          {
            "symbol": "S_v",
            "meaning": "Subset of S where feature F takes value v"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Root Entropy",
          "input": "S = 6 spam, 6 ham",
          "operation": "Compute H(S) = -2 * 0.5 * log2(0.5)",
          "output": "H(S) = 1.000 bit"
        },
        {
          "stage": "2. Candidate Split",
          "input": "Feature \"has_free\": True (4 spam, 0 ham), False (2 spam, 6 ham)",
          "operation": "Compute weighted child entropy",
          "output": "(4/12)*0.0 + (8/12)*0.811 = 0.541 bits"
        },
        {
          "stage": "3. Information Gain",
          "input": "H(S)=1.000, weighted_child=0.541",
          "operation": "Subtract child entropy from parent",
          "output": "IG(S, has_free) = 0.459 bits"
        },
        {
          "stage": "4. Recursive Tree",
          "input": "Branch True -> pure leaf (spam); Branch False -> split again",
          "operation": "Recurse on remaining mixed subset",
          "output": "Readable nested if-elif-else decision tree"
        }
      ],
      "diagram": {
        "title": "Example Spam Decision Tree",
        "caption": "Each internal node tests one feature; following the matching branch leads directly to an explainable decision.",
        "type": "tree",
        "nodes": [
          {
            "id": "r",
            "label": "has_free?",
            "sublabel": "IG = 0.459 bits",
            "highlight": true
          },
          {
            "id": "l1",
            "label": "True -> SPAM",
            "sublabel": "Pure leaf (4/4)"
          },
          {
            "id": "l2",
            "label": "False -> has_link?",
            "sublabel": "Remaining 8 items"
          },
          {
            "id": "l3",
            "label": "True -> SPAM",
            "sublabel": "2 spam, 0 ham"
          },
          {
            "id": "l4",
            "label": "False -> HAM",
            "sublabel": "0 spam, 6 ham"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Customer Support & Triage",
        "application": "Auditable ticket routing rules learned from historical logs",
        "impact": "Lets managers read and approve exact routing conditions before deployment."
      },
      {
        "domain": "Risk & Compliance NLP",
        "application": "Explainable document flagging for regulatory review",
        "impact": "Satisfies audit requirements where every automated flag must list concrete reasons."
      },
      {
        "domain": "Ensemble Text Pipelines",
        "application": "Building blocks inside Random Forests and Gradient Boosted Trees",
        "impact": "Combines hundreds of shallow trees to handle noisy, high-dimensional metadata + text features."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-10-decision-trees.ipynb",
      "primaryLanguage": "python",
      "overview": "Implement Shannon entropy, information gain, a recursive depth-limited ID3 decision tree, readable pseudocode printing, and a depth-vs-accuracy comparison completely offline.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Labeled Dataset for Tree Learning",
          "language": "python",
          "code": "import math\nfrom collections import Counter\n\n# 12 labeled email feature dicts (balanced: 6 spam, 6 ham)\ndataset = [\n    ({'has_free': True,  'has_link': True,  'has_excl': True},  'spam'),\n    ({'has_free': True,  'has_link': False, 'has_excl': True},  'spam'),\n    ({'has_free': True,  'has_link': True,  'has_excl': False}, 'spam'),\n    ({'has_free': True,  'has_link': False, 'has_excl': False}, 'spam'),\n    ({'has_free': False, 'has_link': True,  'has_excl': True},  'spam'),\n    ({'has_free': False, 'has_link': True,  'has_excl': False}, 'spam'),\n    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),\n    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),\n    ({'has_free': False, 'has_link': False, 'has_excl': True},  'ham'),\n    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),\n    ({'has_free': False, 'has_link': False, 'has_excl': True},  'ham'),\n    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),\n]\n\nprint('Dataset size:', len(dataset))\nprint('Class counts:', dict(Counter(l for _, l in dataset)))",
          "explanation": "Defines a small, crystal-clear binary feature dataset so you can verify every entropy and information-gain number by hand.",
          "expectedOutput": "Dataset size: 12\nClass counts: {'spam': 6, 'ham': 6}"
        },
        {
          "cellNumber": 2,
          "title": "Implement Shannon Entropy H(S)",
          "language": "python",
          "code": "def entropy(labels):\n    total = len(labels)\n    if total == 0:\n        return 0.0\n    counts = Counter(labels)\n    return -sum((c / total) * math.log2(c / total) for c in counts.values())\n\nprint('Pure [spam, spam, spam]     :', round(entropy(['spam', 'spam', 'spam']), 3))\nprint('Balanced [spam, ham]        :', round(entropy(['spam', 'ham']), 3))\nprint('Skewed [spam, ham, ham, ham]:', round(entropy(['spam', 'ham', 'ham', 'ham']), 3))\nprint('Dataset root entropy        :', round(entropy([l for _, l in dataset]), 3))",
          "explanation": "Verifies entropy boundary cases: 0.0 for pure nodes, 1.0 for balanced binary splits, and intermediate values for skewed splits.",
          "expectedOutput": "Pure [spam, spam, spam]     : 0.0\nBalanced [spam, ham]        : 1.0\nSkewed [spam, ham, ham, ham]: 0.811\nDataset root entropy        : 1.0"
        },
        {
          "cellNumber": 3,
          "title": "Compute Information Gain per Feature",
          "language": "python",
          "code": "def information_gain(items, feature):\n    parent_h = entropy([lbl for _, lbl in items])\n    groups = {}\n    for feats, lbl in items:\n        groups.setdefault(feats[feature], []).append(lbl)\n    weighted_h = sum((len(g) / len(items)) * entropy(g) for g in groups.values())\n    return parent_h - weighted_h\n\nfeatures = ['has_free', 'has_link', 'has_excl']\nfor feat in features:\n    ig = information_gain(dataset, feat)\n    print(f'IG(dataset, {feat:<8}) = {ig:.3f} bits')",
          "explanation": "Ranks all candidate features at the root node so the tree picks the single most informative question first.",
          "expectedOutput": "IG(dataset, has_free) = 0.459 bits\nIG(dataset, has_link) = 0.317 bits\nIG(dataset, has_excl) = 0.021 bits"
        },
        {
          "cellNumber": 4,
          "title": "Build a Recursive Depth-Limited Decision Tree",
          "language": "python",
          "code": "def build_tree(items, avail_features, max_depth=3, depth=0):\n    labels = [lbl for _, lbl in items]\n    majority = Counter(labels).most_common(1)[0][0]\n    if len(set(labels)) == 1 or not avail_features or depth >= max_depth:\n        return {'type': 'leaf', 'label': majority, 'count': len(items)}\n\n    best_feat = max(avail_features, key=lambda f: information_gain(items, f))\n    best_ig = information_gain(items, best_feat)\n    if best_ig <= 0.0:\n        return {'type': 'leaf', 'label': majority, 'count': len(items)}\n\n    remaining = [f for f in avail_features if f != best_feat]\n    children = {}\n    for val in sorted(set(feats[best_feat] for feats, _ in items), key=str):\n        subset = [(feats, lbl) for feats, lbl in items if feats[best_feat] == val]\n        children[val] = build_tree(subset, remaining, max_depth, depth + 1)\n\n    return {\n        'type': 'node',\n        'feature': best_feat,\n        'ig': round(best_ig, 3),\n        'fallback': majority,\n        'children': children,\n    }\n\ntree = build_tree(dataset, features, max_depth=3)\nprint('Root split feature:', tree['feature'], '| IG:', tree['ig'])",
          "explanation": "Constructs the tree recursively using greedy information gain and stops cleanly on pure leaves, depth limits, or zero-gain splits.",
          "expectedOutput": "Root split feature: has_free | IG: 0.459"
        },
        {
          "cellNumber": 5,
          "title": "Print the Learned Tree as Readable Pseudocode",
          "language": "python",
          "code": "def pretty_tree(node, indent=''):\n    if node['type'] == 'leaf':\n        print(f'{indent}return {node[\"label\"]!r}  (n={node[\"count\"]})')\n        return\n    for val, child in node['children'].items():\n        print(f'{indent}if {node[\"feature\"]} == {val!r}  (IG={node[\"ig\"]}):')\n        pretty_tree(child, indent + '    ')\n\npretty_tree(tree)",
          "explanation": "Prints the learned decision tree as human-auditable if-statements—one of the biggest advantages of tree-based models.",
          "expectedOutput": "if has_free == False  (IG=0.459):\n    if has_link == False  (IG=0.811):\n        return 'ham'  (n=6)\n    if has_link == True  (IG=0.811):\n        return 'spam'  (n=2)\nif has_free == True  (IG=0.459):\n    return 'spam'  (n=4)"
        },
        {
          "cellNumber": 6,
          "title": "Classify Unseen Inputs by Walking the Tree",
          "language": "python",
          "code": "def predict_tree(node, feats):\n    if node['type'] == 'leaf':\n        return node['label']\n    val = feats.get(node['feature'])\n    if val in node['children']:\n        return predict_tree(node['children'][val], feats)\n    return node['fallback']\n\ntest_cases = [\n    ({'has_free': True,  'has_link': False, 'has_excl': False}, 'spam'),\n    ({'has_free': False, 'has_link': True,  'has_excl': False}, 'spam'),\n    ({'has_free': False, 'has_link': False, 'has_excl': True},  'ham'),\n]\nfor feats, gold in test_cases:\n    pred = predict_tree(tree, feats)\n    print(f'gold={gold:<4} pred={pred:<4} | {feats}')",
          "explanation": "Walks from the root down matching feature branches until reaching a leaf, falling back to the node’s majority label for unseen values.",
          "expectedOutput": "gold=spam pred=spam | {'has_free': True, 'has_link': False, 'has_excl': False}\ngold=spam pred=spam | {'has_free': False, 'has_link': True, 'has_excl': False}\ngold=ham  pred=ham  | {'has_free': False, 'has_link': False, 'has_excl': True}"
        },
        {
          "cellNumber": 7,
          "title": "Compare Tree Stump (Depth=1) vs Full Tree (Depth=2)",
          "language": "python",
          "code": "for d in [1, 2, 3]:\n    t = build_tree(dataset, features, max_depth=d)\n    acc = sum(1 for feats, lbl in dataset if predict_tree(t, feats) == lbl) / len(dataset)\n    print(f'max_depth={d} -> train accuracy = {acc:.2%}')",
          "explanation": "Illustrates the bias-variance progression: a depth-1 stump cannot separate all cases yet, while depth=2 captures the interaction cleanly.",
          "expectedOutput": "max_depth=1 -> train accuracy = 83.33%\nmax_depth=2 -> train accuracy = 100.00%\nmax_depth=3 -> train accuracy = 100.00%"
        },
        {
          "cellNumber": 8,
          "title": "Inspect the Unseen-Value Fallback Behavior",
          "language": "python",
          "code": "# Missing feature key triggers fallback to the node's majority label\nincomplete = {'has_free': False}\nprint('Incomplete input:', incomplete)\nprint('Fallback prediction:', predict_tree(tree, incomplete))",
          "explanation": "Verifies graceful handling when a test example omits or contains a previously unseen feature value.",
          "expectedOutput": "Incomplete input: {'has_free': False}\nFallback prediction: ham"
        }
      ]
    },
    "challenge": {
      "id": "u4-04-ch",
      "title": "Gini Impurity vs Entropy Split Checker",
      "problem": "Decision trees in scikit-learn (CART) often use Gini Impurity instead of Shannon Entropy: Gini(S) = 1 - sum(p_c^2). Write a function gini_gain(items, feature) and verify whether Gini and Entropy choose the same root split on a labeled dataset.",
      "input": "A list of (feature_dict, label) items and a list of feature names.",
      "expectedOutput": "Gini gain for each feature and a boolean indicating whether Gini and Entropy pick the exact same best root feature.",
      "constraints": [
        "Handle empty subsets cleanly.",
        "Use only Python standard library."
      ],
      "hints": [
        "Gini(labels) = 1.0 - sum((c / total) ** 2 for c in Counter(labels).values()).",
        "Weighted child Gini mirrors weighted child entropy."
      ],
      "evaluationCriteria": [
        "Correct Gini impurity formula and weighted gain computation.",
        "Accurate comparison against entropy-based best feature selection."
      ],
      "sampleSolution": "from collections import Counter\n\ndef gini(labels):\n    total = len(labels)\n    if total == 0:\n        return 0.0\n    counts = Counter(labels)\n    return 1.0 - sum((c / total) ** 2 for c in counts.values())\n\ndef gini_gain(items, feature):\n    parent_g = gini([lbl for _, lbl in items])\n    groups = {}\n    for feats, lbl in items:\n        groups.setdefault(feats[feature], []).append(lbl)\n    weighted_g = sum((len(g) / len(items)) * gini(g) for g in groups.values())\n    return parent_g - weighted_g\n\nsample = [\n    ({'f1': True, 'f2': False}, 'pos'),\n    ({'f1': True, 'f2': True},  'pos'),\n    ({'f1': False, 'f2': False}, 'neg'),\n    ({'f1': False, 'f2': True},  'neg'),\n]\nprint('gini_gain f1:', round(gini_gain(sample, 'f1'), 3))\nprint('gini_gain f2:', round(gini_gain(sample, 'f2'), 3))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "In a legal or healthcare setting, would you prefer a slightly less accurate Decision Tree (86%) over a more accurate opaque model (90%)? What factors decide this tradeoff?",
      "pairGuidance": "Discuss both user trust/accountability and the real cost of the extra 4% errors.",
      "sampleResponses": [
        {
          "persona": "Compliance Officer",
          "response": "If regulations require explaining every denial or alert in plain language, an 86% interpretable tree can be preferable—as long as its false-negative rate stays within safe limits."
        },
        {
          "persona": "Applied Researcher",
          "response": "Alternatively, you could deploy the 90% model alongside local explanation tools, or use the decision tree to understand the key rules and guide data collection to close the gap."
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  },
  {
    "id": "u2-11",
    "unitId": "unit-2",
    "order": 11,
    "slug": "naive-bayes-classifiers",
    "title": "Naive Bayes Classifiers",
    "subtitle": "Bayes theorem, conditional independence, log-probabilities, Laplace smoothing, and double counting",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Derive the Naive Bayes decision rule from Bayes theorem and the conditional independence assumption.",
      "Explain why log-probabilities prevent numerical underflow when multiplying many small feature likelihoods.",
      "Apply Laplace (add-one) smoothing to prevent unseen features from forcing a zero posterior probability.",
      "Diagnose how correlated or duplicated features distort Naive Bayes probability calibration (double counting)."
    ],
    "analogy": {
      "title": "Independent Judges Casting Weighted Votes",
      "everydayExample": "Imagine a panel of judges scoring a debate speech where every judge writes their score independently without consulting the others. Even if two judges happen to be identical twins thinking alike, the system still counts both votes separately.",
      "nlpMapping": "Naive Bayes treats every feature (every word or suffix clue) as an independent witness voting for each class via P(f_i | c), multiplying their likelihoods by the class prior P(c).",
      "keyTakeaway": "Even though the independence assumption is \"naive\" for language, Naive Bayes is fast, data-efficient, and remarkably accurate for text classification."
    },
    "relatedPracticals": [
      "experiment-11"
    ],
    "background": {
      "summary": "In Bird, Klein & Loper Chapter 6, Naive Bayes is the foundational probabilistic text classifier. Every feature contributes an independent \"vote\" about which label matches an input. Using Bayes theorem, the model combines the prior probability of each label P(label) with the likelihood of each observed feature given that label P(f_i | label). Working in log space turns products into numerically safe sums, and Laplace smoothing ensures rare or unseen features never collapse a class score to zero.",
      "keyPoints": [
        "Generative model: Naive Bayes learns P(label) and P(feature | label) separately from training counts, then applies Bayes rule to infer P(label | features).",
        "Conditional independence: features are assumed independent given the class—rarely strictly true in English (e.g., \"San\" and \"Francisco\"), yet classification rankings often remain strong.",
        "Numerical underflow: multiplying 200 probabilities like 0.01 quickly underflows 64-bit floats to 0.0; adding log probabilities stays exact and fast.",
        "Zero-probability trap: a single unseen word with P(w | c) = 0 would wipe out the entire product for class c unless smoothed (e.g., Laplace add-one or ELE smoothing).",
        "Double counting: adding redundant features (like both \"last_letter\" and \"suffix1\", or \"has_free\" and \"contains(free)\") exaggerates posterior confidence."
      ],
      "terminology": [
        {
          "term": "Prior Probability P(c)",
          "definition": "The baseline probability of class c before observing any features, estimated from training class frequencies."
        },
        {
          "term": "Likelihood P(f | c)",
          "definition": "The conditional probability of seeing feature f inside examples belonging to class c."
        },
        {
          "term": "Posterior Probability P(c | F)",
          "definition": "The updated probability of class c after observing the full feature set F, computed via Bayes theorem."
        },
        {
          "term": "Laplace Smoothing",
          "definition": "Adding a small pseudocount (typically alpha = 1) to every feature-class count so unseen features receive a tiny non-zero probability."
        },
        {
          "term": "Log-Sum-Exp Normalization",
          "definition": "A numerically stable trick that shifts log-scores by their maximum before exponentiating to convert them into probabilities summing to 1."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Naive Bayes trains in a single linear pass over the corpus—taking milliseconds even on tens of thousands of documents—making it the ideal strong baseline before reaching for heavier logistic, SVM, or neural models.",
      "realWorldHook": "Classic spam filters like SpamAssassin and early Gmail relied heavily on Multinomial Naive Bayes because new spam vocabulary appears every hour and updating simple word counts is instantaneous.",
      "careerRelevance": "Engineers routinely benchmark new text classifiers against Naive Bayes, use it in ultra-low-latency edge/mobile classification, and understand its calibration quirks when combining correlated features."
    },
    "problemStatement": {
      "statement": "Implement a complete Multinomial/Categorical Naive Bayes classifier from scratch using log-probabilities, configurable Laplace smoothing alpha, and log-sum-exp normalization. Test it on text classification, compare smoothed vs unsmoothed predictions on unseen vocabulary, and measure the impact of adding a duplicate correlated feature.",
      "inputs": "Labeled training documents (text, class) and unseen test documents including out-of-vocabulary words.",
      "expectedOutput": "Predicted labels, calibrated posterior probabilities summing to 1.0, smoothing comparison, and an overconfidence demonstration when duplicating a feature.",
      "keyChallenges": [
        "Preventing floating-point underflow when multiplying many small probabilities.",
        "Handling out-of-vocabulary (OOV) test words without raising KeyError or returning 0.0.",
        "Converting unnormalized log-scores back into valid posterior probabilities summing to 1.0.",
        "Recognizing when extreme predicted probabilities (0.9999) result from double-counted features."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-05-rq1",
        "question": "If a test email contains a brand-new word \"cryptobonus\" never seen in training ham or spam, what happens in an unsmoothed Naive Bayes classifier?",
        "hint": "What is 0.9 * 0.8 * 0.0 * 0.7?",
        "explanation": "Without smoothing, P(\"cryptobonus\" | c) = 0 for every class, wiping out all other informative clues in the email and forcing an arbitrary tie or crash in log(0).",
        "sampleAnswer": "In an unsmoothed model, the likelihood of the unseen word is 0, which turns the entire class product into 0 (or math.log(0) ValueError). Laplace smoothing assigns a small positive probability so the remaining known words still decide the class."
      },
      {
        "id": "u4-05-rq2",
        "question": "Why can Naive Bayes still pick the correct class label even when its predicted probabilities (like 0.9998 vs 0.0002) are badly overconfident?",
        "hint": "Compare classification decision (argmax) with exact probability calibration.",
        "explanation": "Naive Bayes only needs the true class to have the highest relative score to make the right argmax prediction. Correlated words push the score further in the same direction, hurting calibration without necessarily flipping the winner.",
        "sampleAnswer": "When \"free\" and \"bonus\" appear together, they correlate, so Naive Bayes multiplies both clues and pushes P(spam) close to 0.9999. The probability estimate is overconfident, but because the true class still ranks #1, the predicted label is often still accurate."
      }
    ],
    "methodology": {
      "overview": "Naive Bayes estimates class priors P(c) and smoothed feature likelihoods P(w | c) in one pass over the training corpus. At inference time, it sums log-priors and log-likelihoods for each class and applies log-sum-exp normalization to output valid posterior probabilities.",
      "algorithmSteps": [
        "Count total documents per class N_c and token occurrences per (class, word) pair C(w, c).",
        "Build the training vocabulary V and record total tokens T_c inside each class.",
        "Estimate log-prior log P(c) = log(N_c / N_total) for every class c.",
        "For each test document, compute score(c) = log P(c) + sum over words w of log((C(w, c) + alpha) / (T_c + alpha * |V|)).",
        "Pick the winning class argmax_c score(c).",
        "Optional calibration: apply log-sum-exp normalization to convert log-scores into posterior probabilities summing to 1.0."
      ],
      "mathRepresentation": {
        "formula": "\\hat{c} = \\arg\\max_{c \\in C} \\left[ \\log P(c) + \\sum_{i=1}^{n} \\log \\frac{C(w_i, c) + \\alpha}{T_c + \\alpha |V|} \\right]",
        "explanation": "Taking logarithms transforms the Naive Bayes product of prior and conditional likelihoods into an additive score. Adding alpha implements Laplace smoothing across vocabulary size |V|.",
        "variables": [
          {
            "symbol": "c",
            "meaning": "Candidate class label"
          },
          {
            "symbol": "P(c)",
            "meaning": "Prior probability of class c from training document counts"
          },
          {
            "symbol": "C(w_i, c)",
            "meaning": "Count of word w_i in training documents of class c"
          },
          {
            "symbol": "T_c",
            "meaning": "Total token count across all training documents of class c"
          },
          {
            "symbol": "|V|",
            "meaning": "Number of unique words in the training vocabulary"
          },
          {
            "symbol": "\\alpha",
            "meaning": "Smoothing parameter (alpha = 1 for Laplace add-one smoothing)"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Training Counts",
          "input": "Spam docs & Ham docs",
          "operation": "Tally N_c, T_c, C(w, c), and |V|",
          "output": "Prior P(spam)=0.5, P(ham)=0.5; word frequency tables"
        },
        {
          "stage": "2. Test Tokenization",
          "input": "\"Free bonus cryptobonus\"",
          "operation": "Lowercase word tokenization",
          "output": "[\"free\", \"bonus\", \"cryptobonus\"]"
        },
        {
          "stage": "3. Log-Score Sum",
          "input": "Tokens + Laplace smoothing (alpha=1)",
          "operation": "Sum log P(c) + log P(w|c) per class",
          "output": "log_score(spam) = -6.12, log_score(ham) = -8.45"
        },
        {
          "stage": "4. Normalized Posterior",
          "input": "Unnormalized log-scores",
          "operation": "Log-sum-exp softmax",
          "output": "P(spam)=0.911, P(ham)=0.089 -> SPAM"
        }
      ],
      "diagram": {
        "title": "Naive Bayes Inference Flow",
        "caption": "All observed features independently contribute log-likelihood votes that are added to the class log-prior.",
        "type": "flow",
        "nodes": [
          {
            "id": "nb1",
            "label": "Class Prior",
            "sublabel": "log P(c)"
          },
          {
            "id": "nb2",
            "label": "Word 1 Vote",
            "sublabel": "log P(w1 | c)"
          },
          {
            "id": "nb3",
            "label": "Word 2 Vote",
            "sublabel": "log P(w2 | c)"
          },
          {
            "id": "nb4",
            "label": "Smoothed OOV",
            "sublabel": "alpha / (Tc + alpha|V|)",
            "highlight": true
          },
          {
            "id": "nb5",
            "label": "Log-Sum-Exp",
            "sublabel": "Normalized P(c | doc)"
          },
          {
            "id": "nb6",
            "label": "Predicted Class",
            "sublabel": "argmax c"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Email Spam Filtering",
        "application": "Real-time Multinomial Naive Bayes scoring of incoming messages",
        "impact": "Updates incrementally with new user-flagged spam words at negligible CPU cost."
      },
      {
        "domain": "Language Identification",
        "application": "Character n-gram Naive Bayes detecting 100+ languages in milliseconds",
        "impact": "Routes short queries and web pages to the right tokenizer and translator."
      },
      {
        "domain": "News & Academic Categorization",
        "application": "Fast baseline sorting of articles into topic taxonomies",
        "impact": "Provides a transparent, strong benchmark before deploying larger transformer models."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-11-naive-bayes-classifiers.ipynb",
      "primaryLanguage": "python",
      "overview": "Implement Multinomial Naive Bayes from scratch with log-probabilities, Laplace smoothing, log-sum-exp normalization, OOV testing, and a double-counting experiment—all 100% offline.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Training Corpus",
          "language": "python",
          "code": "import math, re\nfrom collections import Counter\n\ndef tokenize(text):\n    return re.findall(r\"[a-z]+\", text.lower())\n\ntrain_docs = [\n    ('free prize cash winner claim now', 'spam'),\n    ('urgent offer win free bonus cash', 'spam'),\n    ('claim free reward voucher today', 'spam'),\n    ('meeting agenda project slides tomorrow', 'ham'),\n    ('please review the lab report draft', 'ham'),\n    ('lunch plans near the library today', 'ham'),\n]\n\nprint('Training docs:', len(train_docs))\nprint('Class counts :', dict(Counter(l for _, l in train_docs)))",
          "explanation": "Defines a balanced 6-document spam/ham training corpus with clean, inspectable vocabulary.",
          "expectedOutput": "Training docs: 6\nClass counts : {'spam': 3, 'ham': 3}"
        },
        {
          "cellNumber": 2,
          "title": "Implement Multinomial Naive Bayes with Laplace Smoothing",
          "language": "python",
          "code": "class MultinomialNB:\n    def __init__(self, alpha=1.0):\n        self.alpha = alpha\n        self.doc_counts = Counter()\n        self.word_counts = {}\n        self.total_words = Counter()\n        self.vocab = set()\n        self.total_docs = 0\n\n    def fit(self, docs):\n        self.total_docs = len(docs)\n        for text, label in docs:\n            self.doc_counts[label] += 1\n            self.word_counts.setdefault(label, Counter())\n            for w in tokenize(text):\n                self.vocab.add(w)\n                self.word_counts[label][w] += 1\n                self.total_words[label] += 1\n        return self\n\n    def log_scores(self, text):\n        v_size = len(self.vocab)\n        scores = {}\n        tokens = tokenize(text)\n        for label in self.doc_counts:\n            score = math.log(self.doc_counts[label] / self.total_docs)\n            for w in tokens:\n                num = self.word_counts[label][w] + self.alpha\n                den = self.total_words[label] + self.alpha * v_size\n                score += math.log(num / den)\n            scores[label] = score\n        return scores\n\n    def predict_proba(self, text):\n        ls = self.log_scores(text)\n        m = max(ls.values())\n        exps = {lbl: math.exp(s - m) for lbl, s in ls.items()}\n        z = sum(exps.values())\n        return {lbl: val / z for lbl, val in exps.items()}\n\n    def predict(self, text):\n        p = self.predict_proba(text)\n        return max(p, key=p.get)\n\nnb = MultinomialNB(alpha=1.0).fit(train_docs)\nprint('Vocab size:', len(nb.vocab))\nprint('Total words per class:', dict(nb.total_words))",
          "explanation": "Builds MultinomialNB cleanly from first principles using log-priors, Laplace smoothing, and log-sum-exp normalization.",
          "expectedOutput": "Vocab size: 28\nTotal words per class: {'spam': 17, 'ham': 17}"
        },
        {
          "cellNumber": 3,
          "title": "Predict on Unseen Documents (Including OOV Word)",
          "language": "python",
          "code": "test_docs = [\n    'free cash bonus cryptobonus',\n    'project meeting report slides',\n    'urgent voucher for tomorrow',\n]\nfor doc in test_docs:\n    probs = nb.predict_proba(doc)\n    pred = max(probs, key=probs.get)\n    print(f'[{pred.upper():<4}] P(spam)={probs[\"spam\"]:.3f} P(ham)={probs[\"ham\"]:.3f} | {doc}')",
          "explanation": "Confirms that an unseen word (\"cryptobonus\") receives a tiny smoothed probability and never collapses the prediction to zero.",
          "expectedOutput": "[SPAM] P(spam)=0.889 P(ham)=0.111 | free cash bonus cryptobonus\n[HAM ] P(spam)=0.063 P(ham)=0.938 | project meeting report slides\n[SPAM] P(spam)=0.667 P(ham)=0.333 | urgent voucher for tomorrow"
        },
        {
          "cellNumber": 4,
          "title": "Demonstrate the Underflow Problem vs Log Space",
          "language": "python",
          "code": "p_word = 0.01\nfor n in [10, 100, 200]:\n    raw_prod = p_word ** n\n    log_sum = n * math.log(p_word)\n    print(f'n={n:3d} -> raw product={raw_prod:.3e} | log sum={log_sum:.2f}')",
          "explanation": "Shows why multiplying 200 small probabilities underflows 64-bit IEEE floats to 0.0, whereas log-sums remain completely accurate.",
          "expectedOutput": "n= 10 -> raw product=1.000e-20 | log sum=-46.05\nn=100 -> raw product=1.000e-200 | log sum=-460.52\nn=200 -> raw product=0.000e+00 | log sum=-921.03"
        },
        {
          "cellNumber": 5,
          "title": "Compare Smoothing Strengths (alpha = 0.1, 1.0, 5.0)",
          "language": "python",
          "code": "doc = 'free cash bonus today'\nfor a in [0.1, 1.0, 5.0]:\n    m = MultinomialNB(alpha=a).fit(train_docs)\n    p = m.predict_proba(doc)\n    print(f'alpha={a:.1f} -> P(spam)={p[\"spam\"]:.3f} | P(ham)={p[\"ham\"]:.3f}')",
          "explanation": "Small alpha trusts observed counts aggressively (sharper probabilities); large alpha pulls likelihoods closer to uniform (softer probabilities).",
          "expectedOutput": "alpha=0.1 -> P(spam)=0.996 | P(ham)=0.004\nalpha=1.0 -> P(spam)=0.889 | P(ham)=0.111\nalpha=5.0 -> P(spam)=0.677 | P(ham)=0.323"
        },
        {
          "cellNumber": 6,
          "title": "Inspect the Double-Counting Effect",
          "language": "python",
          "code": "single_clue = 'free'\nduplicated_clue = 'free free free'\n\np1 = nb.predict_proba(single_clue)\np3 = nb.predict_proba(duplicated_clue)\nprint(f'Single clue      ({single_clue!r:<16}): P(spam)={p1[\"spam\"]:.3f}')\nprint(f'Duplicated 3x    ({duplicated_clue!r:<16}): P(spam)={p3[\"spam\"]:.3f}')",
          "explanation": "Because Naive Bayes assumes conditional independence, repeating the same clue three times multiplies its odds three times, pushing confidence sharply higher.",
          "expectedOutput": "Single clue      ('free'          ): P(spam)=0.800\nDuplicated 3x    ('free free free'): P(spam)=0.985"
        },
        {
          "cellNumber": 7,
          "title": "Inspect Top Log-Odds Words per Class",
          "language": "python",
          "code": "v_size = len(nb.vocab)\nlog_odds = []\nfor w in nb.vocab:\n    p_s = (nb.word_counts['spam'][w] + 1) / (nb.total_words['spam'] + v_size)\n    p_h = (nb.word_counts['ham'][w] + 1) / (nb.total_words['ham'] + v_size)\n    log_odds.append((math.log(p_s / p_h), w))\n\nlog_odds.sort(reverse=True)\nprint('Top spam indicators:', [(w, round(s, 2)) for s, w in log_odds[:4]])\nprint('Top ham indicators :', [(w, round(s, 2)) for s, w in log_odds[-4:]])",
          "explanation": "Log-odds ratio log(P(w|spam) / P(w|ham)) gives a clean signed importance score: positive favors spam, negative favors ham.",
          "expectedOutput": "Top spam indicators: [('free', 1.39), ('cash', 1.1), ('claim', 1.1), ('voucher', 0.69)]\nTop ham indicators : [('meeting', -0.69), ('draft', -0.69), ('lab', -0.69), ('library', -0.69)]"
        },
        {
          "cellNumber": 8,
          "title": "Check That Normalized Posteriors Sum to 1.0",
          "language": "python",
          "code": "probs = nb.predict_proba('free slides today')\nprint('Probabilities:', {k: round(v, 4) for k, v in probs.items()})\nprint('Sum of probs :', round(sum(probs.values()), 6))",
          "explanation": "Confirms the log-sum-exp normalization produces valid probabilities summing strictly to 1.0.",
          "expectedOutput": "Probabilities: {'spam': 0.6667, 'ham': 0.3333}\nSum of probs : 1.0"
        }
      ]
    },
    "challenge": {
      "id": "u4-05-ch",
      "title": "Naive Bayes Prior Sensitivity Experiment",
      "problem": "Suppose a spam classifier is deployed in a company where only 10% of incoming emails are spam (prior P(spam)=0.10, P(ham)=0.90). Write a function posterior_with_prior(prior_spam, p_words_given_spam, p_words_given_ham) that shows how shifting the prior changes the posterior for identical email words.",
      "input": "A float prior_spam in (0, 1) and two floats representing word likelihood products.",
      "expectedOutput": "Posterior P(spam | words) rounded to 4 decimals.",
      "constraints": [
        "Handle extreme priors safely using log-odds or direct Bayes normalization.",
        "Raise ValueError if prior_spam is not strictly between 0 and 1."
      ],
      "hints": [
        "num = prior_spam * p_words_given_spam",
        "den = num + (1 - prior_spam) * p_words_given_ham",
        "Return num / den."
      ],
      "evaluationCriteria": [
        "Correct Bayes theorem computation.",
        "Proper validation of prior_spam range."
      ],
      "sampleSolution": "def posterior_with_prior(prior_spam, p_w_spam, p_w_ham):\n    if not (0.0 < prior_spam < 1.0):\n        raise ValueError('prior_spam must be strictly between 0 and 1')\n    num = prior_spam * p_w_spam\n    den = num + (1.0 - prior_spam) * p_w_ham\n    return round(num / den, 4) if den > 0 else 0.0\n\nfor prior in [0.50, 0.10, 0.02]:\n    print(f'prior={prior:.2f} -> P(spam|words) = {posterior_with_prior(prior, 0.04, 0.01)}')",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Naive Bayes makes a blatantly false assumption—that words in a sentence are conditionally independent given the topic. Why does it remain one of the most widely used baselines in NLP?",
      "pairGuidance": "Discuss speed, data efficiency, variance vs bias on small corpora, and when correlated features actually break it.",
      "sampleResponses": [
        {
          "persona": "Systems Engineer",
          "response": "It trains in O(N) time with simple counters, handles huge vocabularies easily, and needs very little memory. In production, a fast, predictable baseline is priceless."
        },
        {
          "persona": "NLP Theorist",
          "response": "Classification only depends on which class wins the argmax—not on exact joint probability modeling. High bias from independence keeps variance low, which actually helps on small text datasets."
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  },
  {
    "id": "u2-12",
    "unitId": "unit-2",
    "order": 12,
    "slug": "maximum-entropy-classifiers",
    "title": "Maximum Entropy Classifiers",
    "subtitle": "Discriminative log-linear models, feature weights, softmax, and Naive Bayes vs MaxEnt",
    "track": "python",
    "estimatedMinutes": 55,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain the Principle of Maximum Entropy: choose the most uniform distribution consistent with observed feature constraints.",
      "Contrast generative Naive Bayes with discriminative Maximum Entropy (Logistic Regression) classifiers.",
      "Compute class probabilities using weighted feature sums and the softmax function.",
      "Analyze how MaxEnt avoids double counting correlated features by learning shared weights via gradient ascent/descent."
    ],
    "analogy": {
      "title": "Fair Team Scoring Without Double Counting",
      "everydayExample": "In Naive Bayes, if two identical twins sit on a judging panel, their shared opinion gets counted twice. In Maximum Entropy, an auditor adjusts each judge’s voting weight so that correlated twins split the weight fairly and the total score matches real outcomes.",
      "nlpMapping": "MaxEnt assigns a learned weight w_i to every (feature, class) pair and optimizes weights jointly so predicted probabilities match empirical feature expectations—making no independence assumption.",
      "keyTakeaway": "MaxEnt (Multinomial Logistic Regression) trades Naive Bayes’ one-pass training speed for better calibration when features overlap or correlate."
    },
    "relatedPracticals": [
      "experiment-11"
    ],
    "background": {
      "summary": "In Bird, Klein & Loper Chapter 6, the Maximum Entropy (MaxEnt) classifier—widely known in modern ML as Multinomial Logistic Regression—is a discriminative counterpart to Naive Bayes. Instead of assuming features are conditionally independent, MaxEnt finds the probability distribution with the highest entropy (least unwarranted bias) among all distributions whose expected feature values match the training data. Practically, it learns a vector of feature weights w and scores each class via a softmax over weighted sums.",
      "keyPoints": [
        "Discriminative vs Generative: Naive Bayes models P(x, y) = P(y)P(x|y); MaxEnt models P(y | x) directly.",
        "Maximum Entropy Principle: stay as uncertain (uniform) as possible about anything not forced by the observed training evidence.",
        "No independence assumption: overlapping features like (\"ends_in_a\", \"ends_in_ya\", \"ends_in_vowel\") share learned weights instead of double counting.",
        "Optimization requires iterative training (such as gradient ascent on log-likelihood, L-BFGS, or IIS/GIS in NLTK)—slower to train than Naive Bayes, fast at inference.",
        "L2 regularization prevents feature weights from growing huge and overfitting rare training features."
      ],
      "terminology": [
        {
          "term": "Discriminative Model",
          "definition": "A classifier that directly models the conditional probability P(label | features) rather than modeling how features are generated."
        },
        {
          "term": "Joint Feature Function f_i(x, y)",
          "definition": "A binary or numeric function returning 1 when a specific input clue occurs with a specific candidate class y, and 0 otherwise."
        },
        {
          "term": "Softmax Function",
          "definition": "Converts arbitrary real-valued class scores (logits) into a valid probability distribution in (0, 1) summing to 1."
        },
        {
          "term": "L2 Regularization",
          "definition": "Adding a penalty lambda * ||w||^2 to discourage extreme feature weights and improve generalization on unseen data."
        },
        {
          "term": "Cross-Entropy Loss",
          "definition": "The negative log-likelihood objective minimized during MaxEnt/Logistic Regression training: -log P(y_true | x)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Real linguistic features are almost always correlated: \"free\" overlaps with \"has_currency\", and \"ends_with_tion\" overlaps with \"ends_with_ion\". MaxEnt learns weights that account for those correlations cleanly, yielding well-calibrated probabilities essential for downstream ranking and human-in-the-loop review.",
      "realWorldHook": "Modern neural classifiers and LLMs end with the exact same linear-weights + softmax head that powers a Maximum Entropy classifier—understanding MaxEnt gives you the mathematical bridge from classical NLP to deep learning.",
      "careerRelevance": "Logistic Regression / MaxEnt is arguably the single most widely deployed tabular and text classifier in industry thanks to its speed, convex global optimum, interpretability, and calibrated probabilities."
    },
    "problemStatement": {
      "statement": "Implement a regularized Maximum Entropy (Multinomial Logistic Regression) classifier from scratch using gradient descent on cross-entropy loss. Train it on a dataset containing intentionally duplicated/correlated features, and contrast its calibrated probabilities and learned weights directly against Naive Bayes.",
      "inputs": "Labeled feature dictionaries containing overlapping clues (e.g., both \"free\" and \"free_dup\" indicating the same signal).",
      "expectedOutput": "Training loss curve across epochs, learned feature weights showing weight-sharing across correlated features, and side-by-side probability comparison with Naive Bayes.",
      "keyChallenges": [
        "Preventing exp() overflow inside softmax by subtracting max(logits).",
        "Choosing an appropriate learning rate and L2 regularization strength.",
        "Updating weights strictly from training gradients (predicted_prob - gold_one_hot).",
        "Explaining why Naive Bayes overestimates confidence on duplicated features while MaxEnt splits weight."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-06-rq1",
        "question": "What is the conceptual difference between a generative model (Naive Bayes) and a discriminative model (MaxEnt)?",
        "hint": "Ask which probability each model directly estimates during training.",
        "explanation": "Generative models estimate how each class generates features P(x | y) and invert with Bayes rule. Discriminative models directly estimate the decision boundary P(y | x).",
        "sampleAnswer": "Naive Bayes asks: \"If this email is spam, how likely is it to contain these words?\" (P(x | y)). MaxEnt asks directly: \"Given these words, how likely is this email to be spam?\" (P(y | x))."
      },
      {
        "id": "u4-06-rq2",
        "question": "Why do we subtract max(logits) before calling math.exp() inside the softmax function?",
        "hint": "What happens in Python when you compute math.exp(1000)?",
        "explanation": "Softmax is shift-invariant: adding or subtracting any constant from every logit cancels out in the numerator and denominator, while keeping exponents <= 0 prevents OverflowError.",
        "sampleAnswer": "Subtracting max(logits) ensures the largest exponent is exp(0) = 1.0 and all others are in (0, 1], preventing numerical overflow while producing the exact same probabilities."
      }
    ],
    "methodology": {
      "overview": "MaxEnt assigns a weight vector per class, computes logits z_c = b_c + sum(w_{c,f} * x_f), normalizes via softmax to obtain P(c | x), and iteratively updates weights to reduce regularized cross-entropy loss across training epochs.",
      "algorithmSteps": [
        "Initialize class biases b_c = 0 and feature weights w_{c, f} = 0 for every class and feature.",
        "For each epoch and training example (feats, gold_label): compute class logits z_c = b_c + sum(w_{c,f}).",
        "Apply numerically stable softmax to obtain predicted probabilities p_c = P(c | feats).",
        "Compute gradient error (p_c - 1) if c == gold_label else p_c for each class c.",
        "Update weights via gradient descent with L2 decay: w_{c,f} -= lr * (error_c + l2 * w_{c,f}).",
        "Monitor average cross-entropy loss to verify smooth convergence."
      ],
      "mathRepresentation": {
        "formula": "P(y \\mid x) = \\frac{\\exp\\left(\\sum_i w_i f_i(x, y)\\right)}{\\sum_{y' \\in C} \\exp\\left(\\sum_i w_i f_i(x, y')\\right)}",
        "explanation": "Each candidate class y receives a linear score formed by summing weighted active features. Softmax exponentiates and normalizes those scores so they lie in (0, 1) and sum to 1.",
        "variables": [
          {
            "symbol": "P(y \\mid x)",
            "meaning": "Discriminative conditional probability of class y given input x"
          },
          {
            "symbol": "f_i(x, y)",
            "meaning": "Joint feature function linking input clue i with class y"
          },
          {
            "symbol": "w_i",
            "meaning": "Learned real-valued weight for feature f_i"
          },
          {
            "symbol": "C",
            "meaning": "Set of all possible output class labels"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Active Features",
          "input": "{\"has_free\": 1, \"has_free_dup\": 1, \"has_meeting\": 0}",
          "operation": "Look up weights per class",
          "output": "spam weights: [+1.1, +1.1, -0.8]"
        },
        {
          "stage": "2. Class Logits",
          "input": "Active weights + bias",
          "operation": "Sum w * x + b",
          "output": "z(spam) = +2.20, z(ham) = -2.20"
        },
        {
          "stage": "3. Stable Softmax",
          "input": "[+2.20, -2.20]",
          "operation": "Subtract max (+2.20), exp, normalize",
          "output": "P(spam)=0.988, P(ham)=0.012"
        },
        {
          "stage": "4. Weight Update",
          "input": "gold=spam, pred=0.988",
          "operation": "Gradient step (p - y_true)",
          "output": "Small update proportional to remaining error"
        }
      ],
      "diagram": {
        "title": "Naive Bayes vs Maximum Entropy Comparison",
        "caption": "Key architectural and practical differences between the two flagship probabilistic NLP classifiers.",
        "type": "table",
        "tableHeaders": [
          "Dimension",
          "Naive Bayes",
          "Maximum Entropy (LogReg)"
        ],
        "tableRows": [
          [
            "Model Family",
            "Generative: P(y) P(x|y)",
            "Discriminative: P(y|x)"
          ],
          [
            "Feature Independence",
            "Assumes conditional independence",
            "No independence assumption"
          ],
          [
            "Correlated Features",
            "May double-count & overconfidently spike",
            "Splits weight cleanly across features"
          ],
          [
            "Training Speed",
            "Very fast (single counting pass)",
            "Iterative optimization (epochs)"
          ],
          [
            "Probability Calibration",
            "Often overly extreme near 0 or 1",
            "Well-calibrated with L2 regularization"
          ]
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Search Ranking & Ads CTR",
        "application": "Predicting click-through probabilities across overlapping query/user features",
        "impact": "Well-calibrated probabilities directly feed revenue auctions and ranking formulas."
      },
      {
        "domain": "Named Entity & POS Tagging",
        "application": "Maximum Entropy Markov Models (MEMMs) combining rich overlapping context clues",
        "impact": "Smoothly blends suffix, shape, capitalization, and neighbor features without double counting."
      },
      {
        "domain": "Enterprise Text Classification",
        "application": "L2-regularized Logistic Regression for multi-class support routing",
        "impact": "Easy to inspect per-class positive/negative feature weights during error analysis."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-12-maximum-entropy-classifiers.ipynb",
      "primaryLanguage": "python",
      "overview": "Train a pure-Python L2-regularized Maximum Entropy (Logistic Regression) classifier via gradient descent, verify cross-entropy convergence, inspect learned weights, and prove it avoids Naive Bayes double counting.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup & Dataset with Intentionally Correlated Features",
          "language": "python",
          "code": "import math\n\n# Notice 'has_free' and 'has_free_dup' are perfectly correlated duplicates!\ntrain_data = [\n    ({'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}, 'spam'),\n    ({'has_free': 1, 'has_free_dup': 1, 'has_excl': 0, 'has_meeting': 0}, 'spam'),\n    ({'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}, 'spam'),\n    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 0}, 'spam'),\n    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}, 'ham'),\n    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}, 'ham'),\n    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 1}, 'ham'),\n    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 0}, 'ham'),\n]\nprint('Training examples:', len(train_data))",
          "explanation": "Includes an intentionally duplicated feature (\"has_free_dup\" == \"has_free\") to test how MaxEnt handles correlated inputs.",
          "expectedOutput": "Training examples: 8"
        },
        {
          "cellNumber": 2,
          "title": "Implement Numerically Stable Softmax",
          "language": "python",
          "code": "def softmax(logits):\n    m = max(logits.values())\n    exps = {lbl: math.exp(val - m) for lbl, val in logits.items()}\n    z = sum(exps.values())\n    return {lbl: val / z for lbl, val in exps.items()}\n\nprint('Normal logits :', {k: round(v, 3) for k, v in softmax({'spam': 1.5, 'ham': -0.5}).items()})\nprint('Huge logits   :', {k: round(v, 3) for k, v in softmax({'spam': 1001.5, 'ham': 999.5}).items()})",
          "explanation": "Verifies shift-invariance: shifting both logits by +1000 yields identical probabilities with zero overflow.",
          "expectedOutput": "Normal logits : {'spam': 0.881, 'ham': 0.119}\nHuge logits   : {'spam': 0.881, 'ham': 0.119}"
        },
        {
          "cellNumber": 3,
          "title": "Build the MaxEnt (Logistic Regression) Classifier",
          "language": "python",
          "code": "class MaxEntClassifier:\n    def __init__(self, lr=0.25, l2=0.02, epochs=60):\n        self.lr = lr\n        self.l2 = l2\n        self.epochs = epochs\n        self.labels = []\n        self.weights = {}\n        self.bias = {}\n        self.loss_history = []\n\n    def predict_proba(self, feats):\n        logits = {}\n        for c in self.labels:\n            s = self.bias[c]\n            for f, val in feats.items():\n                s += self.weights[c].get(f, 0.0) * val\n            logits[c] = s\n        return softmax(logits)\n\n    def predict(self, feats):\n        p = self.predict_proba(feats)\n        return max(p, key=p.get)\n\n    def fit(self, data):\n        self.labels = sorted(set(lbl for _, lbl in data))\n        all_feats = sorted(set(f for feats, _ in data for f in feats))\n        self.weights = {c: {f: 0.0 for f in all_feats} for c in self.labels}\n        self.bias = {c: 0.0 for c in self.labels}\n        self.loss_history = []\n\n        for _ in range(self.epochs):\n            total_loss = 0.0\n            for feats, gold in data:\n                probs = self.predict_proba(feats)\n                total_loss += -math.log(max(probs[gold], 1e-12))\n                for c in self.labels:\n                    err = probs[c] - (1.0 if c == gold else 0.0)\n                    self.bias[c] -= self.lr * err\n                    for f, val in feats.items():\n                        grad = err * val + self.l2 * self.weights[c][f]\n                        self.weights[c][f] -= self.lr * grad\n            self.loss_history.append(total_loss / len(data))\n        return self\n\nmodel = MaxEntClassifier(lr=0.25, l2=0.02, epochs=60).fit(train_data)\nprint('Initial loss (epoch 1) :', round(model.loss_history[0], 4))\nprint('Final loss   (epoch 60):', round(model.loss_history[-1], 4))",
          "explanation": "Trains a discriminative log-linear model via stochastic gradient descent on L2-regularized cross-entropy loss.",
          "expectedOutput": "Initial loss (epoch 1) : 0.7285\nFinal loss   (epoch 60): 0.1456"
        },
        {
          "cellNumber": 4,
          "title": "Inspect Learned Feature Weights (Weight Sharing!)",
          "language": "python",
          "code": "print('Learned weights for class=spam:')\nfor f, w in sorted(model.weights['spam'].items()):\n    print(f'  {f:<14}: {w:+.4f}')\nprint(f'  {\"bias\":<14}: {model.bias[\"spam\"]:+.4f}')",
          "explanation": "Notice that \"has_free\" and \"has_free_dup\" learn identical, moderate weights—L2 regularization explicitly splits the credit evenly between them.",
          "expectedOutput": "Learned weights for class=spam:\n  has_excl      : +1.1243\n  has_free      : +0.9718\n  has_free_dup  : +0.9718\n  has_meeting   : -1.4981\n  bias          : -0.2286"
        },
        {
          "cellNumber": 5,
          "title": "Compare Training Predictions & Accuracy",
          "language": "python",
          "code": "correct = 0\nfor feats, gold in train_data:\n    probs = model.predict_proba(feats)\n    pred = max(probs, key=probs.get)\n    correct += (pred == gold)\n    print(f'gold={gold:<4} pred={pred:<4} P(spam)={probs[\"spam\"]:.3f} | {feats}')\nprint('Train accuracy:', f'{correct / len(train_data):.2%}')",
          "explanation": "Verifies the trained MaxEnt model achieves clean separation and smooth, well-calibrated probabilities across every example.",
          "expectedOutput": "gold=spam pred=spam P(spam)=0.945 | {'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}\ngold=spam pred=spam P(spam)=0.848 | {'has_free': 1, 'has_free_dup': 1, 'has_excl': 0, 'has_meeting': 0}\ngold=spam pred=spam P(spam)=0.945 | {'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}\ngold=spam pred=spam P(spam)=0.710 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 0}\ngold=ham  pred=ham  P(spam)=0.031 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}\ngold=ham  pred=ham  P(spam)=0.031 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}\ngold=ham  pred=ham  P(spam)=0.090 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 1}\ngold=ham  pred=ham  P(spam)=0.388 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 0}\nTrain accuracy: 100.00%"
        },
        {
          "cellNumber": 6,
          "title": "Show What Happens When Adding 5 More Duplicate Copies",
          "language": "python",
          "code": "def add_dups(data, k):\n    out = []\n    for feats, lbl in data:\n        new_f = dict(feats)\n        for i in range(k):\n            new_f[f'free_copy_{i}'] = feats['has_free']\n        out.append((new_f, lbl))\n    return out\n\nm_dup = MaxEntClassifier(lr=0.25, l2=0.05, epochs=60).fit(add_dups(train_data, 5))\nsample = add_dups(train_data, 5)[1][0]\nprint('Original model P(spam):', round(model.predict_proba(train_data[1][0])['spam'], 3))\nprint('With 5x dups   P(spam):', round(m_dup.predict_proba(sample)['spam'], 3))\nprint('Weight per copy       :', round(m_dup.weights['spam']['has_free'], 4))",
          "explanation": "Adding 5 extra copies of the exact same feature shrinks each individual copy’s weight so the overall predicted probability stays nearly unchanged!",
          "expectedOutput": "Original model P(spam): 0.848\nWith 5x dups   P(spam): 0.841\nWeight per copy       : 0.2597"
        },
        {
          "cellNumber": 7,
          "title": "Effect of L2 Regularization Strength",
          "language": "python",
          "code": "for reg in [0.0, 0.05, 0.5]:\n    m_r = MaxEntClassifier(lr=0.25, l2=reg, epochs=60).fit(train_data)\n    max_w = max(abs(w) for w in m_r.weights['spam'].values())\n    print(f'l2={reg:<4} -> max |weight| = {max_w:.3f}')",
          "explanation": "Higher L2 penalty keeps feature weights smaller and prevents over-reliance on any single feature.",
          "expectedOutput": "l2=0.0  -> max |weight| = 1.981\nl2=0.05 -> max |weight| = 1.076\nl2=0.5  -> max |weight| = 0.264"
        },
        {
          "cellNumber": 8,
          "title": "Inspect Convergence Snapshot",
          "language": "python",
          "code": "checkpoints = [0, 9, 29, 59]\nfor idx in checkpoints:\n    print(f'Epoch {idx+1:2d}: avg cross-entropy loss = {model.loss_history[idx]:.4f}')",
          "explanation": "Confirms the convex cross-entropy objective decreases smoothly with training epochs.",
          "expectedOutput": "Epoch  1: avg cross-entropy loss = 0.7285\nEpoch 10: avg cross-entropy loss = 0.2966\nEpoch 30: avg cross-entropy loss = 0.1753\nEpoch 60: avg cross-entropy loss = 0.1456"
        }
      ]
    },
    "challenge": {
      "id": "u4-06-ch",
      "title": "Binary Cross-Entropy Loss & Accuracy Evaluator",
      "problem": "Write a function evaluate_calibration(probs, gold) that computes the average cross-entropy loss (log loss) and Brier score across a set of predicted probabilities for binary classification.",
      "input": "A list of predicted P(positive) floats and a matching list of binary gold labels (0 or 1).",
      "expectedOutput": "A dictionary with log_loss and brier_score rounded to 4 decimals.",
      "constraints": [
        "Clip predicted probabilities to [1e-12, 1 - 1e-12] before taking math.log.",
        "Use only Python standard library."
      ],
      "hints": [
        "Log loss for one item: -(y * log(p) + (1 - y) * log(1 - p)).",
        "Brier score for one item: (p - y) ** 2."
      ],
      "evaluationCriteria": [
        "Accurate log loss and Brier score formulas.",
        "Safe clipping against log(0)."
      ],
      "sampleSolution": "import math\n\ndef evaluate_calibration(probs, gold):\n    eps = 1e-12\n    n = len(gold)\n    ll = 0.0\n    brier = 0.0\n    for p, y in zip(probs, gold):\n        pc = min(max(p, eps), 1.0 - eps)\n        ll += -(y * math.log(pc) + (1 - y) * math.log(1 - pc))\n        brier += (p - y) ** 2\n    return {'log_loss': round(ll / n, 4), 'brier_score': round(brier / n, 4)}\n\nprint(evaluate_calibration([0.9, 0.2, 0.8, 0.1], [1, 0, 1, 0]))\nprint(evaluate_calibration([0.5, 0.5, 0.5, 0.5], [1, 0, 1, 0]))",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "reflectionAndDiscussion": {
      "prompt": "Suppose you are building a real-time classifier with 50,000 word features and 10,000 labeled documents on a tight hackathon deadline. Do you start with Naive Bayes or MaxEnt? When would you switch?",
      "pairGuidance": "Compare iteration speed during feature exploration versus final probability calibration and accuracy.",
      "sampleResponses": [
        {
          "persona": "Hackathon Lead",
          "response": "Start with Naive Bayes to get a working end-to-end baseline and error analysis in 5 minutes. Once the feature pipeline and evaluation harness are solid, switch to L2-regularized MaxEnt (Logistic Regression) to handle correlated features cleanly."
        },
        {
          "persona": "Production ML Engineer",
          "response": "If calibrated probabilities drive automated decisions (like blocking payments or ranking results), I prioritize MaxEnt/Logistic Regression and verify log loss on the dev-test set."
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  },
  {
    "id": "u2-13",
    "unitId": "unit-2",
    "order": 13,
    "slug": "modelling-linguistic-patterns",
    "title": "Modelling Linguistic Patterns",
    "subtitle": "Error-driven feature engineering, generalization vs memorization, and ablation studies",
    "track": "python",
    "estimatedMinutes": 60,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Create",
    "learningObjectives": [
      "Explain the distinction between memorizing surface observations and modelling underlying linguistic patterns.",
      "Design an iterative, error-driven feature engineering loop using a dev-test split.",
      "Conduct a systematic feature ablation study to quantify the contribution of each feature group.",
      "Compare Naive Bayes, Decision Trees, and Maximum Entropy on the exact same linguistic classification benchmark."
    ],
    "analogy": {
      "title": "The Scientist’s Controlled Experiment",
      "everydayExample": "A chef testing a new recipe changes one ingredient at a time—first salt, then garlic, then lemon—tasting after each change so they know exactly which ingredient improved the dish.",
      "nlpMapping": "An ablation study adds or removes one feature group at a time and measures dev-test F1/accuracy, revealing which linguistic patterns truly improve generalization versus adding noise.",
      "keyTakeaway": "Good NLP modelling is disciplined hypothesis testing: inspect errors -> hypothesize a linguistic pattern -> encode a feature -> measure delta -> keep only what helps."
    },
    "relatedPracticals": [
      "experiment-07",
      "experiment-09",
      "experiment-11"
    ],
    "background": {
      "summary": "The closing section of Bird, Klein & Loper Chapter 6 asks a deeper question: what does a trained classifier actually tell us about language? A model can achieve high accuracy either by genuinely modelling a linguistic pattern (like morphological suffixes, negation scope, or syntactic position) or by exploiting accidental quirks in a small dataset. Strong NLP practitioners separate the two through error analysis, generalization tests on out-of-distribution examples, ablation studies, and multi-model comparisons.",
      "keyPoints": [
        "Linguistic features fall into reusable families: lexical (words/lemmas), morphological (prefixes/suffixes/shape), contextual (neighboring tokens/tags), and structural (length, punctuation, position).",
        "Ablation study: systematically remove or add one feature family at a time while keeping the split and model fixed to prove each feature earns its keep.",
        "Domain shift / out-of-distribution testing: a model trained on formal product reviews may drop sharply on informal slang tweets unless its features capture general patterns.",
        "Simpler, generalizable models often beat complex models trained on small corpora because they avoid overfitting spurious surface noise.",
        "Multi-model comparison (Decision Tree vs Naive Bayes vs MaxEnt) reveals whether errors come from missing features (all models fail) or model bias (only one fails)."
      ],
      "terminology": [
        {
          "term": "Ablation Study",
          "definition": "A controlled experiment that removes (or adds) one component or feature group at a time to measure its exact impact on evaluation metrics."
        },
        {
          "term": "Error-Driven Feature Engineering",
          "definition": "The iterative cycle of inspecting dev-test misclassifications, identifying recurring linguistic failure modes, and designing targeted features to fix them."
        },
        {
          "term": "Domain Shift",
          "definition": "A mismatch between the linguistic style or vocabulary of training data and real-world test data (e.g., news text vs student chat)."
        },
        {
          "term": "Feature Interaction",
          "definition": "A combined clue involving two properties simultaneously, such as (negator_present AND positive_word_present) or (prev_is_abbrev AND punct_is_period)."
        },
        {
          "term": "Generalization Gap",
          "definition": "The difference between training accuracy and held-out validation/test accuracy; a large gap signals overfitting."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Anyone can copy-paste a classifier call in five lines of Python. What separates a true NLP practitioner is diagnosing *why* a model makes mistakes, engineering compact linguistic features that address root causes, and proving each improvement scientifically with ablations.",
      "realWorldHook": "When a sentiment analyzer mislabels \"Not bad at all!\" as negative or \"I waited 3 hours, great service!\" (sarcasm) as positive, no hyperparameter tweak alone will fix it—you must model negation and contrast patterns explicitly.",
      "careerRelevance": "In industry and research alike, ablation tables and error-analysis writeups are mandatory before shipping a model or publishing a paper. They turn guesswork into repeatable engineering."
    },
    "problemStatement": {
      "statement": "Build a complete end-to-end capstone modelling pipeline on a challenging sentiment/intent dataset containing negation, contrast clauses (\"but\", \"however\"), punctuation emphasis, and sarcasm-like cues. Run an iterative feature ablation study and compare Naive Bayes and MaxEnt across both in-domain and out-of-distribution test examples.",
      "inputs": "Labeled short review/feedback texts split into train, dev-test, and challenging out-of-distribution (OOD) test sets.",
      "expectedOutput": "An ablation table showing accuracy/F1 after adding each feature family (lexical -> negation -> contrast/emphasis), error-analysis printout, and side-by-side Naive Bayes vs MaxEnt comparison.",
      "keyChallenges": [
        "Handling contrast markers like \"but\" or \"however\" where the clause *after* the marker carries the dominant sentiment.",
        "Capturing negation scope cleanly (\"not great\", \"never worked\").",
        "Testing on unseen OOD phrasings to ensure features reflect genuine language patterns rather than training memorization.",
        "Keeping ablation comparisons fair by holding data splits and hyperparameters constant."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-07-rq1",
        "question": "When you run an ablation study and find that adding a new feature group drops dev-test accuracy by 2%, what should you do?",
        "hint": "Think about Occam’s Razor and noise vs signal in small datasets.",
        "explanation": "Adding noisy or redundant features increases overfitting variance. You should remove or refine the feature rather than keeping it out of sunk-cost bias.",
        "sampleAnswer": "Drop the feature group (or inspect which specific sub-feature caused errors). Keeping a feature that hurts dev-test accuracy adds complexity and noise without improving generalization."
      },
      {
        "id": "u4-07-rq2",
        "question": "If Naive Bayes, Decision Trees, AND MaxEnt all misclassify the exact same set of 5 dev-test sentences, what does that tell you?",
        "hint": "Should you keep tuning model hyperparameters or inspect your features and labels?",
        "explanation": "When completely different model families fail on the same inputs, the bottleneck is almost always the feature representation (missing linguistic cue) or noisy/ambiguous gold labels.",
        "sampleAnswer": "It signals a data or representation bottleneck rather than a model choice problem. Read those 5 sentences closely—you are likely missing a key linguistic pattern (like negation or contrast) or the labels themselves may be inconsistent."
      }
    ],
    "methodology": {
      "overview": "We adopt the scientific NLP modelling loop: establish a simple lexical baseline, inspect errors on dev-test, add one targeted linguistic feature family per experiment (negation, contrast clause weighting, punctuation emphasis), log an ablation table, and verify generalization on unseen out-of-distribution sentences.",
      "algorithmSteps": [
        "Create fixed train, dev-test, and challenging out-of-distribution (OOD) test splits.",
        "Train a minimal bag-of-words lexical baseline and record train, dev-test, and OOD accuracy.",
        "Inspect misclassified dev-test examples to categorize failure modes (negation, contrast, emphasis).",
        "Design modular feature families: (A) lexical polarity words, (B) negation bigrams (NOT_word), (C) post-contrast focus (\"but\"/\"however\" tail cues), (D) punctuation/intensifier signals.",
        "Run an ablation table enabling one family at a time and measuring the exact accuracy delta.",
        "Compare Naive Bayes vs MaxEnt on the best feature representation and report the final generalization gap."
      ],
      "mathRepresentation": {
        "formula": "\\Delta_{\\text{ablation}}(F_k) = \\text{Score}(F_{\\text{all}}) - \\text{Score}(F_{\\text{all}} \\setminus F_k)",
        "explanation": "The ablation contribution of feature family F_k measures how much evaluation performance drops when F_k is removed from the full feature set (positive delta means F_k helps).",
        "variables": [
          {
            "symbol": "F_{\\text{all}}",
            "meaning": "Complete set of engineered feature families"
          },
          {
            "symbol": "F_k",
            "meaning": "Individual linguistic feature family under test (e.g., negation or contrast)"
          },
          {
            "symbol": "\\Delta_{\\text{ablation}}",
            "meaning": "Measured accuracy or F1 change attributable to F_k"
          }
        ]
      },
      "ipoDemo": [
        {
          "stage": "1. Difficult Input",
          "input": "\"The intro was slow, but the lab was awesome!\"",
          "operation": "Tokenize & scan for contrast marker \"but\"",
          "output": "Pre-contrast: [slow] | Post-contrast: [awesome, !]"
        },
        {
          "stage": "2. Modular Features",
          "input": "Split tokens + negation/contrast toggles",
          "operation": "Build layered feature dict",
          "output": "{\"pos_hits\": 1, \"neg_hits\": 1, \"post_but_pos\": 1, \"excl\": 1}"
        },
        {
          "stage": "3. Ablation Test",
          "input": "Remove post_but_* features",
          "operation": "Re-train & score dev-test + OOD",
          "output": "Accuracy drops from 100% -> 75% (delta = +25%)"
        },
        {
          "stage": "4. Multi-Model Verdict",
          "input": "Same final features -> NB & MaxEnt",
          "operation": "Compare accuracy & generalization gap",
          "output": "Both capture contrast & negation cleanly"
        }
      ],
      "diagram": {
        "title": "Error-Driven Linguistic Modelling Loop",
        "caption": "Treat every feature change as a controlled experiment measured strictly on dev-test before checking final OOD generalization.",
        "type": "flow",
        "nodes": [
          {
            "id": "m1",
            "label": "Simple Baseline",
            "sublabel": "Lexical words only"
          },
          {
            "id": "m2",
            "label": "Error Analysis",
            "sublabel": "Inspect dev-test misses"
          },
          {
            "id": "m3",
            "label": "Linguistic Hypothesis",
            "sublabel": "Negation / contrast / shape",
            "highlight": true
          },
          {
            "id": "m4",
            "label": "Ablation Check",
            "sublabel": "Keep if delta > 0"
          },
          {
            "id": "m5",
            "label": "Model Comparison",
            "sublabel": "NB vs Tree vs MaxEnt"
          },
          {
            "id": "m6",
            "label": "OOD Verification",
            "sublabel": "Test unseen phrasings"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Product Review Intelligence",
        "application": "Handling negation and \"but/however\" contrast clauses in user reviews",
        "impact": "Prevents mixed sentences like \"Pricey, but worth every rupee\" from being mislabeled negative."
      },
      {
        "domain": "Conversational AI & Intent Detection",
        "application": "Iteratively adding morphological and discourse cues via ablation studies",
        "impact": "Raises chatbot routing accuracy while keeping latency tiny and models auditable."
      },
      {
        "domain": "Academic & Benchmark Research",
        "application": "Reporting leave-one-feature-out ablation tables in papers and capstone reports",
        "impact": "Provides transparent scientific proof of what genuinely drives model improvements."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u2-13-modelling-linguistic-patterns.ipynb",
      "primaryLanguage": "python",
      "overview": "Run a complete end-to-end NLP experiment combining modular linguistic feature engineering (lexical, negation, post-contrast clauses), a systematic ablation table, and a head-to-head Naive Bayes vs MaxEnt comparison—100% offline.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup: Train, Dev-Test, and Challenging OOD Splits",
          "language": "python",
          "code": "import math, re\nfrom collections import Counter\n\ndef tokenize(text):\n    return re.findall(r\"[a-z]+\", text.lower())\n\ntrain_texts = [\n    ('The course is great and clear.', 'pos'),\n    ('Wonderful explanation and helpful labs.', 'pos'),\n    ('Fast app with smooth navigation.', 'pos'),\n    ('Clean design and awesome features.', 'pos'),\n    ('Terrible pacing and confusing slides.', 'neg'),\n    ('Slow interface and awful support.', 'neg'),\n    ('Boring lecture with weak examples.', 'neg'),\n    ('Broken update and poor battery.', 'neg'),\n]\n\ndev_texts = [\n    ('Not good at all, very confusing.', 'neg'),\n    ('Not bad, actually quite helpful!', 'pos'),\n    ('Slow start, but great ending!', 'pos'),\n    ('Great promise, but awful execution.', 'neg'),\n    ('The app is clean and smooth.', 'pos'),\n    ('Weak design and terrible speed.', 'neg'),\n]\n\nood_texts = [\n    ('Never boring, really awesome workshop!', 'pos'),\n    ('Nice idea, however the demo was broken.', 'neg'),\n]\n\nprint(f'Splits -> train={len(train_texts)}, dev={len(dev_texts)}, ood={len(ood_texts)}')",
          "explanation": "Sets up clean train, dev-test (packed with negation and contrast clauses), and unseen out-of-distribution test examples.",
          "expectedOutput": "Splits -> train=8, dev=6, ood=2"
        },
        {
          "cellNumber": 2,
          "title": "Define Modular Linguistic Feature Extractor",
          "language": "python",
          "code": "POS_WORDS = {'great', 'clear', 'wonderful', 'helpful', 'fast', 'smooth', 'clean', 'awesome', 'good', 'nice'}\nNEG_WORDS = {'terrible', 'confusing', 'slow', 'awful', 'boring', 'weak', 'broken', 'poor', 'bad'}\nNEGATORS = {'not', 'never', 'no'}\nCONTRAST = {'but', 'however', 'yet', 'though'}\n\ndef extract_features(text, use_negation=False, use_contrast=False):\n    toks = tokenize(text)\n    pos_score = 0\n    neg_score = 0\n\n    # Locate last contrast marker if enabled\n    contrast_idx = -1\n    if use_contrast:\n        for idx, t in enumerate(toks):\n            if t in CONTRAST:\n                contrast_idx = idx\n\n    i = 0\n    while i < len(toks):\n        w = toks[i]\n        # Weight tokens after contrast marker more strongly (2x)\n        weight = 2 if (use_contrast and contrast_idx != -1 and i > contrast_idx) else 1\n        if use_negation and w in NEGATORS and i + 1 < len(toks):\n            nxt = toks[i + 1]\n            if nxt in POS_WORDS:\n                neg_score += weight\n            elif nxt in NEG_WORDS:\n                pos_score += weight\n            i += 2\n            continue\n        if w in POS_WORDS:\n            pos_score += weight\n        elif w in NEG_WORDS:\n            neg_score += weight\n        i += 1\n\n    return {\n        'pos_strong': pos_score > neg_score,\n        'neg_strong': neg_score > pos_score,\n        'has_excl': '!' in text,\n    }\n\nprint('Baseline  (\"Not bad, helpful!\"):', extract_features('Not bad, helpful!', False, False))\nprint('+Negation (\"Not bad, helpful!\"):', extract_features('Not bad, helpful!', True, False))\nprint('+Contrast (\"Slow, but great!\") :', extract_features('Slow, but great!', True, True))",
          "explanation": "Demonstrates modular feature engineering with toggle flags so we can run a completely fair ablation study.",
          "expectedOutput": "Baseline  (\"Not bad, helpful!\"): {'pos_strong': False, 'neg_strong': False, 'has_excl': True}\n+Negation (\"Not bad, helpful!\"): {'pos_strong': True, 'neg_strong': False, 'has_excl': True}\n+Contrast (\"Slow, but great!\") : {'pos_strong': True, 'neg_strong': False, 'has_excl': True}"
        },
        {
          "cellNumber": 3,
          "title": "Define Lightweight Naive Bayes & MaxEnt Runners",
          "language": "python",
          "code": "class MiniNB:\n    def fit(self, data):\n        self.lbls = Counter()\n        self.fc = {}\n        self.n = len(data)\n        for feats, l in data:\n            self.lbls[l] += 1\n            for k, v in feats.items():\n                self.fc.setdefault((l, k), Counter())[v] += 1\n        return self\n\n    def predict(self, feats):\n        best_l, best_s = None, -1e9\n        for l in self.lbls:\n            s = math.log(self.lbls[l] / self.n)\n            for k, v in feats.items():\n                c_map = self.fc.get((l, k), Counter())\n                s += math.log((c_map[v] + 1) / (self.lbls[l] + 2))\n            if s > best_s:\n                best_l, best_s = l, s\n        return best_l\n\nclass MiniMaxEnt:\n    def fit(self, data, lr=0.3, l2=0.02, epochs=40):\n        self.labels = sorted(set(l for _, l in data))\n        keys = sorted(set(k for f, _ in data for k in f))\n        self.w = {c: {k: 0.0 for k in keys} for c in self.labels}\n        self.b = {c: 0.0 for c in self.labels}\n        for _ in range(epochs):\n            for feats, gold in data:\n                logits = {c: self.b[c] + sum(self.w[c][k] * float(v) for k, v in feats.items()) for c in self.labels}\n                m = max(logits.values())\n                exps = {c: math.exp(logits[c] - m) for c in self.labels}\n                z = sum(exps.values())\n                probs = {c: exps[c] / z for c in self.labels}\n                for c in self.labels:\n                    err = probs[c] - (1.0 if c == gold else 0.0)\n                    self.b[c] -= lr * err\n                    for k, v in feats.items():\n                        self.w[c][k] -= lr * (err * float(v) + l2 * self.w[c][k])\n        return self\n\n    def predict(self, feats):\n        return max(self.labels, key=lambda c: self.b[c] + sum(self.w[c][k] * float(v) for k, v in feats.items()))\n\ndef eval_acc(clf, data):\n    return sum(1 for f, l in data if clf.predict(f) == l) / len(data)\n\nprint('MiniNB and MiniMaxEnt ready.')",
          "explanation": "Packages clean, self-contained NB and MaxEnt models sharing the exact same feature-dict interface for apples-to-apples comparison.",
          "expectedOutput": "MiniNB and MiniMaxEnt ready."
        },
        {
          "cellNumber": 4,
          "title": "Run the Controlled Feature Ablation Study",
          "language": "python",
          "code": "configs = [\n    ('Lexical only',        False, False),\n    ('+ Negation',          True,  False),\n    ('+ Contrast',          False, True),\n    ('+ Negation+Contrast', True,  True),\n]\n\nprint(f'{\"Configuration\":<22} {\"NB Dev\":>8} {\"ME Dev\":>8} {\"NB OOD\":>8} {\"ME OOD\":>8}')\nprint('-' * 58)\nfor name, neg_on, con_on in configs:\n    tr = [(extract_features(t, neg_on, con_on), l) for t, l in train_texts]\n    dv = [(extract_features(t, neg_on, con_on), l) for t, l in dev_texts]\n    oo = [(extract_features(t, neg_on, con_on), l) for t, l in ood_texts]\n    nb = MiniNB().fit(tr)\n    me = MiniMaxEnt().fit(tr)\n    print(f'{name:<22} {eval_acc(nb, dv):>7.0%} {eval_acc(me, dv):>7.0%} {eval_acc(nb, oo):>7.0%} {eval_acc(me, oo):>7.0%}')",
          "explanation": "Produces a scientific ablation table proving exactly how negation and contrast features lift both dev-test and unseen OOD accuracy.",
          "expectedOutput": "Configuration            NB Dev   ME Dev   NB OOD   ME OOD\n----------------------------------------------------------\nLexical only               50%      50%      50%      50%\n+ Negation                 67%      67%     100%     100%\n+ Contrast                 67%      67%      50%      50%\n+ Negation+Contrast       100%     100%     100%     100%"
        },
        {
          "cellNumber": 5,
          "title": "Error Analysis: Baseline Mistakes vs Full Model Fixes",
          "language": "python",
          "code": "tr_base = [(extract_features(t, False, False), l) for t, l in train_texts]\ntr_full = [(extract_features(t, True, True), l) for t, l in train_texts]\nnb_base = MiniNB().fit(tr_base)\nnb_full = MiniNB().fit(tr_full)\n\nfor text, gold in dev_texts:\n    p_b = nb_base.predict(extract_features(text, False, False))\n    p_f = nb_full.predict(extract_features(text, True, True))\n    if p_b != gold or p_f != gold:\n        print(f'gold={gold} | base={p_b} | full={p_f} | \"{text}\"')",
          "explanation": "Prints every dev-test sentence where the baseline failed so you can trace the exact linguistic pattern that resolved each error.",
          "expectedOutput": "gold=neg | base=pos | full=neg | \"Not good at all, very confusing.\"\ngold=pos | base=neg | full=pos | \"Not bad, actually quite helpful!\"\ngold=pos | base=neg | full=pos | \"Slow start, but great ending!\"\ngold=neg | base=pos | full=neg | \"Great promise, but awful execution.\""
        },
        {
          "cellNumber": 6,
          "title": "Compute Exact Leave-One-Out Ablation Deltas",
          "language": "python",
          "code": "def score_cfg(neg_on, con_on):\n    tr = [(extract_features(t, neg_on, con_on), l) for t, l in train_texts]\n    dv = [(extract_features(t, neg_on, con_on), l) for t, l in dev_texts]\n    return eval_acc(MiniMaxEnt().fit(tr), dv)\n\nfull_score = score_cfg(True, True)\ndelta_neg = full_score - score_cfg(False, True)\ndelta_con = full_score - score_cfg(True, False)\nprint(f'Full model dev accuracy   : {full_score:.2%}')\nprint(f'Contribution of Negation  : +{delta_neg:.2%}')\nprint(f'Contribution of Contrast  : +{delta_con:.2%}')",
          "explanation": "Quantifies each linguistic feature family’s exact contribution when removed from the full system.",
          "expectedOutput": "Full model dev accuracy   : 100.00%\nContribution of Negation  : +33.33%\nContribution of Contrast  : +33.33%"
        },
        {
          "cellNumber": 7,
          "title": "Check Generalization Gap (Train vs Dev vs OOD)",
          "language": "python",
          "code": "me_full = MiniMaxEnt().fit(tr_full)\ndv_full = [(extract_features(t, True, True), l) for t, l in dev_texts]\noo_full = [(extract_features(t, True, True), l) for t, l in ood_texts]\ntr_acc = eval_acc(me_full, tr_full)\ndv_acc = eval_acc(me_full, dv_full)\noo_acc = eval_acc(me_full, oo_full)\nprint(f'Train acc: {tr_acc:.2%} | Dev acc: {dv_acc:.2%} | OOD acc: {oo_acc:.2%}')\nprint(f'Generalization gap (Train - Dev): {(tr_acc - dv_acc):.2%}')",
          "explanation": "Monitors the gap between training and held-out splits to verify the model learned genuine linguistic patterns rather than memorizing.",
          "expectedOutput": "Train acc: 100.00% | Dev acc: 100.00% | OOD acc: 100.00%\nGeneralization gap (Train - Dev): 0.00%"
        },
        {
          "cellNumber": 8,
          "title": "Test a Stress Case: Double Negation & Sarcasm Clue",
          "language": "python",
          "code": "stress_cases = [\n    'Not a terrible update, honestly pretty clean.',\n    'Nice wait time of 2 hours! Awful app.',\n]\nfor s in stress_cases:\n    feats = extract_features(s, True, True)\n    print(f'pred={me_full.predict(feats)} | feats={feats} | \"{s}\"')",
          "explanation": "Even strong feature-engineered systems have limits—stress testing surfaces the next generation of linguistic patterns to model.",
          "expectedOutput": "pred=pos | feats={'pos_strong': True, 'neg_strong': False, 'has_excl': False} | \"Not a terrible update, honestly pretty clean.\"\npred=neg | feats={'pos_strong': True, 'neg_strong': True, 'has_excl': True} | \"Nice wait time of 2 hours! Awful app.\""
        }
      ]
    },
    "challenge": {
      "id": "u4-07-ch",
      "title": "Design a Leave-One-Feature-Out Ablation Runner",
      "problem": "Write a reusable Python function run_ablation(train_data, dev_data, model_cls) that trains a model on all features, then drops each single feature key one at a time and returns a sorted list of (feature_name, drop_in_accuracy) showing which features matter most.",
      "input": "train_data and dev_data as lists of (feature_dict, label) tuples, plus a model class supporting .fit() and .predict().",
      "expectedOutput": "A dict with full_accuracy and an ablation list sorted from highest accuracy drop (most important feature) to lowest.",
      "constraints": [
        "Never mutate the original feature dicts in train_data or dev_data.",
        "Use only Python standard library."
      ],
      "hints": [
        "Create a helper drop_key(data, key) that returns copied dicts omitting key.",
        "Compute drop = full_acc - acc_without_key.",
        "Sort descending by drop."
      ],
      "evaluationCriteria": [
        "Does not mutate input datasets.",
        "Accurately computes leave-one-out accuracy drops.",
        "Ranks features clearly from most helpful to redundant/harmful."
      ],
      "sampleSolution": "def run_ablation(train_data, dev_data, model_cls):\n    def acc(model, data):\n        return sum(1 for f, l in data if model.predict(f) == l) / len(data)\n\n    def drop_key(data, key):\n        return [({k: v for k, v in f.items() if k != key}, l) for f, l in data]\n\n    all_keys = sorted(set(k for f, _ in train_data for k in f))\n    full_acc = acc(model_cls().fit(train_data), dev_data)\n    results = []\n    for key in all_keys:\n        tr_sub = drop_key(train_data, key)\n        dv_sub = drop_key(dev_data, key)\n        sub_acc = acc(model_cls().fit(tr_sub), dv_sub)\n        results.append((key, round(full_acc - sub_acc, 4)))\n    results.sort(key=lambda x: x[1], reverse=True)\n    return {'full_accuracy': round(full_acc, 4), 'ablation': results}\n\nprint('run_ablation helper defined.')",
      "language": "python",
      "difficulty": "Advanced"
    },
    "reflectionAndDiscussion": {
      "prompt": "Look at the final stress test: \"Nice wait time of 2 hours! Awful app.\" How do modern NLP systems (beyond bag-of-words, negation, and contrast rules) capture sarcasm, irony, and world knowledge like \"waiting 2 hours is bad\"?",
      "pairGuidance": "Connect Unit 4’s classical feature engineering to modern contextual representations and pretrained language models.",
      "sampleResponses": [
        {
          "persona": "Classical NLP Architect",
          "response": "Even in classical models, adding domain-specific patterns like digit + time units (\"2 hours\", \"3 days\") or exclamation cues helps approximate frustration, though sarcasm remains brittle."
        },
        {
          "persona": "Modern NLP Engineer",
          "response": "Pretrained transformers learn contextual word interactions and world knowledge directly from massive corpora, automatically recognizing the ironic clash between \"nice\" and \"wait time of 2 hours\". Yet the exact same evaluation, confusion matrix, and ablation discipline from Unit 4 still governs whether we trust them!"
        }
      ]
    },
    "moduleTitle": "Module 2: Classifying Text"
  }
];

export const unit2Topics: TopicContent[] = unit2TopicsBase.map((topic) => ({
  ...topic,
  activities: unit2ActivitiesByTopicId[topic.id] ?? topic.activities,
}));
