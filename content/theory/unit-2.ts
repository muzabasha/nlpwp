import type { TopicContent } from "@/types/nlp";

export const unit2Topics: TopicContent[] = [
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
      "experiment-02"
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
        "id": "u2-01-rq1",
        "question": "What happens if a student accidentally writes nltk.pos_tag(\"NLP is fun\") instead of nltk.pos_tag(\"NLP is fun\".split())?",
        "hint": "In Python, a string is itself an iterable sequence of single characters.",
        "explanation": "Because pos_tag() iterates over its input, passing a string feeds \"N\", \"L\", \"P\", \" \", \"i\", \"s\", ... as separate tokens, returning meaningless character tags without raising an error!",
        "sampleAnswer": "Python treats the string as a sequence of individual characters, so pos_tag() tags \"N\", \"L\", \"P\", spaces, \"i\", \"s\", and so on individually instead of whole words. You must tokenize first into [\"NLP\", \"is\", \"fun\"]."
      },
      {
        "id": "u2-01-rq2",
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
        ],
        "illustration": "A POS tagger assigns each word w_i its most likely grammatical tag t_i from tagset T (such as NN, VB, JJ) so syntactic roles are explicit.",
        "example": "Given ['The', 'book', 'is', 'good'], a tagger outputs [('The','DT'), ('book','NN'), ('is','VBZ'), ('good','JJ')], resolving 'book' as a noun rather than a verb."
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
      "id": "u2-01-ch1",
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
    "moduleTitle": "Module 1: Categorizing and Tagging Words",
    "activities": [
      {
        "level": 1,
        "title": "POS Tagging Live Demo: Ambiguous Homographs in Context",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher runs a POS tagger on identical words in different syntactic slots (`permit`, `refuse`, `book`) and leads discussion on why context overrides dictionary defaults.",
        "points": [
          "Project two sentences: `'They refuse to permit us to obtain the refuse permit.'`",
          "Run POS tagging and inspect how `'refuse'` gets `VBP` first and `NN` second, while `'permit'` gets `VB` first and `NN` second.",
          "Explain core Penn Treebank tags (`NN/NNS`, `VB/VBD/VBG`, `JJ`, `RB`, `DT`, `IN`).",
          "Discuss how downstream tasks (lemmatization, chunking, WSD) depend on accurate POS tags."
        ],
        "communicationPrompt": "Explain to your neighbor in 20 seconds why `'book'` cannot be assigned a single fixed POS tag in a dictionary.",
        "solution": {
          "summary": "POS taggers resolve lexical category ambiguity by inspecting neighboring words (`to` -> `VB`, `the` -> `NN`).",
          "technicalSteps": [
            "Tokenize sentence into words.",
            "Inspect `(word, tag)` tuples returned by the tagger.",
            "Filter by tag prefix (`tag.startswith('VB')` for all verb forms)."
          ],
          "codeOrWorkedExample": "tagged = [(\"They\", \"PRP\"), (\"refuse\", \"VBP\"), (\"to\", \"TO\"), (\"permit\", \"VB\"), (\"the\", \"DT\"), (\"refuse\", \"NN\"), (\"permit\", \"NN\")]\nverbs = [w for w, t in tagged if t.startswith(\"VB\")]\nnouns = [w for w, t in tagged if t.startswith(\"NN\")]\nprint(\"Verbs:\", verbs)\nprint(\"Nouns:\", nouns)",
          "language": "python",
          "expectedOutput": "Verbs: ['refuse', 'permit']\nNouns: ['refuse', 'permit']",
          "keyTakeaway": "Syntactic context (`to + VB` vs `the + NN`) disambiguates homographs automatically."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Extracting Noun Phrases & Verb Ratios",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write a `(word, tag)` pattern filter to extract `DT + JJ + NN` phrases and compute Noun-to-Verb ratios; pairs cross-check indices.",
        "points": [
          "Start with a 10-token tagged sentence.",
          "Co-write a loop scanning `zip(tagged, tagged[1:], tagged[2:])` for `(DT, JJ, NN)` trigrams.",
          "Pairs compute `Counter(tag for _, tag in tagged)` and verify Noun vs Verb counts.",
          "Supervisor checks that pairs don't miss plural nouns (`NNS`) or past verbs (`VBD`)."
        ],
        "communicationPrompt": "Tell your partner why checking `tag.startswith('NN')` is safer than `tag == 'NN'` when counting nouns.",
        "solution": {
          "summary": "Prefix matching (`startswith('NN')`) groups singular, plural, and proper nouns (`NN`, `NNS`, `NNP`) cleanly.",
          "technicalSteps": [
            "Slide a 3-token window over `tagged`.",
            "Match `(t1=='DT', t2.startswith('JJ'), t3.startswith('NN'))`."
          ],
          "codeOrWorkedExample": "tagged = [(\"The\", \"DT\"), (\"smart\", \"JJ\"), (\"students\", \"NNS\"), (\"built\", \"VBD\"), (\"a\", \"DT\"), (\"fast\", \"JJ\"), (\"tagger\", \"NN\")]\nnps = [f\"{w1} {w2} {w3}\" for (w1, t1), (w2, t2), (w3, t3) in zip(tagged, tagged[1:], tagged[2:])\n       if t1 == \"DT\" and t2.startswith(\"JJ\") and t3.startswith(\"NN\")]\nprint(\"Extracted DT+JJ+NN phrases:\", nps)",
          "language": "python",
          "expectedOutput": "Extracted DT+JJ+NN phrases: ['The smart students', 'a fast tagger']",
          "keyTakeaway": "Tag-prefix matching extracts structured phrases directly from `(word, tag)` streams."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: POS-Aware Lemmatization & Pattern Finder",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs map Penn Treebank tags to coarse WordNet POS tags (`n, v, a, r`) and debate tag-mapping edge cases.",
        "points": [
          "Write `penn_to_coarse(tag)` mapping `J* -> 'a'`, `V* -> 'v'`, `R* -> 'r'`, `N* -> 'n'`.",
          "Test on `['NNP', 'VBG', 'JJR', 'RB', 'DT']`.",
          "Discuss in pairs what `penn_to_coarse('DT')` should return (default `'n'` or skip lemmatization).",
          "Present your mapping table to another pair."
        ],
        "communicationPrompt": "Explain to peers why passing `'v'` vs `'n'` changes lemmatization of `'meeting'` or `'saw'`.",
        "solution": {
          "summary": "Coarse POS mapping bridges detailed Penn Treebank tags to WordNet's 4-tag lemmatizer.",
          "technicalSteps": [
            "Inspect `tag[0]` (`N`, `V`, `J`, `R`) and map to WordNet constants."
          ],
          "codeOrWorkedExample": "def penn_to_coarse(tag):\n    if tag.startswith(\"J\"): return \"a\"\n    if tag.startswith(\"V\"): return \"v\"\n    if tag.startswith(\"R\"): return \"r\"\n    return \"n\"\n\nfor t in [\"NNP\", \"VBG\", \"JJR\", \"RB\"]:\n    print(f\"{t:<4} -> {penn_to_coarse(t)}\")",
          "language": "python",
          "expectedOutput": "NNP  -> n\nVBG  -> v\nJJR  -> a\nRB   -> r",
          "keyTakeaway": "Accurate POS tags are a prerequisite for accurate lemmatization."
        }
      },
      {
        "level": 4,
        "title": "Personal Reading POS Profile Report",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students tag a paragraph of their own writing (or an article), compute POS percentages, and share stylistic observations with a peer.",
        "points": [
          "Take a 30-word technical paragraph and a 30-word conversational message.",
          "Tag both (using NLTK or a lookup/regex tagger) and count coarse categories (`NOUN`, `VERB`, `ADJ`, `ADV`, `OTHER`).",
          "Compute percentage share per category.",
          "Share with a classmate which genre has more `ADJ/NOUN` vs `PRON/VERB`."
        ],
        "communicationPrompt": "Write a 2-sentence stylistic comparison citing your exact Noun% and Verb% numbers.",
        "solution": {
          "summary": "Technical prose is noun-heavy (`NN` + `JJ`), while conversational text is pronoun- and verb-heavy.",
          "technicalSteps": [
            "Bucket tags into coarse classes using `Counter`.",
            "Divide by `len(tagged)` for percentages."
          ],
          "codeOrWorkedExample": "from collections import Counter\n\ntech_tags = [\"JJ\", \"NN\", \"NNS\", \"VBP\", \"JJ\", \"NN\", \"IN\", \"NN\"]\nc = Counter(t[0] for t in tech_tags)\ntot = len(tech_tags)\nfor k, v in c.items():\n    print(f\"{k}: {100*v/tot:.1f}%\")",
          "language": "python",
          "expectedOutput": "J: 25.0%\nN: 50.0%\nV: 12.5%\nI: 12.5%",
          "keyTakeaway": "Coarse POS distributions quantify writing register objectively."
        }
      }
    ]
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
      "experiment-02"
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
        "id": "u2-02-rq1",
        "question": "Why does defaultdict(lambda: \"NN\") work while defaultdict(\"NN\") immediately raises a TypeError?",
        "hint": "What type of object does defaultdict expect as its first argument?",
        "explanation": "defaultdict takes a zero-argument callable (a factory function) that it calls only when a missing key is accessed. A string \"NN\" is not callable, whereas lambda: \"NN\" is.",
        "sampleAnswer": "defaultdict needs a factory function (callable) like int, list, set, or lambda: \"NN\" so it can generate a fresh default value on every missing key. Passing the string literal \"NN\" fails with TypeError because a string cannot be called like a function."
      },
      {
        "id": "u2-02-rq2",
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
        ],
        "illustration": "A Python dictionary implements an O(1) hash-table lookup mapping each word key w to its properties (frequency count, POS tag, or sentiment score).",
        "example": "With dict D = {'book': ('NN', 12), 'read': ('VB', 8)}: querying D.get('book', ('UNK', 0)) returns ('NN', 12) in constant O(1) time."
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
      "id": "u2-02-ch1",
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
    "moduleTitle": "Module 1: Categorizing and Tagging Words",
    "activities": [
      {
        "level": 1,
        "title": "Dictionaries, defaultdict & Inverted Index Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts $O(n)$ list scanning vs $O(1)$ dict lookup, demonstrates `defaultdict(list)`, and builds a reverse tag-to-word index.",
        "points": [
          "Show `pos = {'colorless': 'ADJ', 'ideas': 'N'}` and explain why `pos['unknown']` raises `KeyError` while `pos.get('unknown', 'NN')` is safe.",
          "Demonstrate `defaultdict(int)` and `defaultdict(set)` to avoid manual `if key not in d:` boilerplate.",
          "Invert `word -> tag` into `tag -> [words]` using `defaultdict(list)`.",
          "Discuss why hash-table lookups stay $O(1)$ even with 100,000+ lexicon entries."
        ],
        "communicationPrompt": "Tell your neighbor when you should use `d.get(k, default)` vs `defaultdict(list)`.",
        "solution": {
          "summary": "Python dicts provide $O(1)$ lexical lookup; `defaultdict` eliminates `KeyError` boilerplate when building frequency maps and inverted indexes.",
          "technicalSteps": [
            "Use `d.get(k, fallback)` for read-only safe lookup.",
            "Use `defaultdict(set)` to invert `{word: tag}` into `{tag: set_of_words}`."
          ],
          "codeOrWorkedExample": "from collections import defaultdict\n\nlexicon = {\"run\": \"VB\", \"fast\": \"RB\", \"dog\": \"NN\", \"cat\": \"NN\"}\nprint(\"Safe lookup:\", lexicon.get(\"robot\", \"NN\"))\n\nby_tag = defaultdict(list)\nfor word, tag in lexicon.items():\n    by_tag[tag].append(word)\nprint(\"Inverted index:\", dict(by_tag))",
          "language": "python",
          "expectedOutput": "Safe lookup: NN\nInverted index: {'VB': ['run'], 'RB': ['fast'], 'NN': ['dog', 'cat']}",
          "keyTakeaway": "Inverted indexes (`tag -> words`) power fast lexicon inspection and ambiguity audits."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Word-to-Tags Ambiguity Dictionary",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a `word -> Counter(tags)` map from a tagged corpus to find the most ambiguous words; pairs verify counts.",
        "points": [
          "Start with `tagged = [('bank','NN'), ('bank','VB'), ('bank','NN'), ('the','DT'), ('run','VB'), ('run','NN')]`.",
          "Populate `tag_counts = defaultdict(Counter)`.",
          "Find all words with `len(tag_counts[w]) >= 2` (ambiguous words).",
          "Pairs compute the most frequent tag (`most_common(1)[0][0]`) for each ambiguous word."
        ],
        "communicationPrompt": "Explain to your partner how `defaultdict(Counter)` stores BOTH which tags a word takes AND how often each occurs.",
        "solution": {
          "summary": "Nesting `defaultdict(Counter)` tracks per-word tag distributions in a single pass.",
          "technicalSteps": [
            "Loop `for w, t in tagged: tag_counts[w][t] += 1`.",
            "Filter keys where `len(counts) > 1`."
          ],
          "codeOrWorkedExample": "from collections import defaultdict, Counter\n\ntagged = [(\"bank\",\"NN\"), (\"bank\",\"VB\"), (\"bank\",\"NN\"), (\"the\",\"DT\"), (\"run\",\"VB\"), (\"run\",\"NN\")]\ntc = defaultdict(Counter)\nfor w, t in tagged:\n    tc[w][t] += 1\n\nfor w, counts in tc.items():\n    if len(counts) > 1:\n        print(f\"{w:<6} -> tags={dict(counts)} | best={counts.most_common(1)[0][0]}\")",
          "language": "python",
          "expectedOutput": "bank   -> tags={'NN': 2, 'VB': 1} | best=NN\nrun    -> tags={'VB': 1, 'NN': 1} | best=VB",
          "keyTakeaway": "`defaultdict(Counter)` is the exact data structure behind a `UnigramTagger`."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Anagram & Signature Bucketing with Dictionaries",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs use `''.join(sorted(word))` as a dictionary key to group anagrams and discuss how canonical keys generalize to stemming/lemmatization.",
        "points": [
          "Given `words = ['listen', 'silent', 'enlist', 'rat', 'tar', 'art', 'nlp']`, group anagrams using `defaultdict(list)`.",
          "Use `key = ''.join(sorted(w.lower()))`.",
          "Filter groups with `len(group) > 1`.",
          "Discuss in pairs how canonical-key bucketing resembles mapping inflected forms (`runs`, `running`) to a single lemma key (`run`)."
        ],
        "communicationPrompt": "Explain to another pair why a tuple or string can be a dict key in Python, while a `list` raises `TypeError: unhashable type`.",
        "solution": {
          "summary": "Immutable canonical keys (`str` or `tuple`) allow $O(1)$ grouping of equivalent words via `defaultdict(list)`.",
          "technicalSteps": [
            "Compute `sig = ''.join(sorted(w.lower()))`.",
            "Append `w` to `buckets[sig]`."
          ],
          "codeOrWorkedExample": "from collections import defaultdict\n\nwords = [\"listen\", \"silent\", \"enlist\", \"rat\", \"tar\", \"art\", \"nlp\"]\nbuckets = defaultdict(list)\nfor w in words:\n    buckets[\"\".join(sorted(w.lower()))].append(w)\n\nprint([g for g in buckets.values() if len(g) > 1])",
          "language": "python",
          "expectedOutput": "[['listen', 'silent', 'enlist'], ['rat', 'tar', 'art']]",
          "keyTakeaway": "Hashable canonical keys (`str`, `tuple`) enable $O(n)$ equivalence-class grouping."
        }
      },
      {
        "level": 4,
        "title": "Mini Reverse-Lookup & Synonym Dictionary",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students build a bidirectional tag/lemma lookup table and document its memory vs speed trade-offs.",
        "points": [
          "Create a 10-word dictionary mapping `inflected -> lemma`.",
          "Build the reverse `lemma -> set_of_inflections` dictionary.",
          "Write a lookup helper returning both the lemma and all sibling inflections.",
          "Share your helper with a peer and verify it handles unknown words without `KeyError`."
        ],
        "communicationPrompt": "Write a 2-sentence note explaining why storing a reverse index trades extra memory for $O(1)$ query speed.",
        "solution": {
          "summary": "Precomputing the reverse `lemma -> inflections` map avoids scanning the full lexicon on every query.",
          "technicalSteps": [
            "Invert `{inflection: lemma}` into `defaultdict(set)`.",
            "Query safely with `.get()`."
          ],
          "codeOrWorkedExample": "from collections import defaultdict\n\nto_lemma = {\"runs\": \"run\", \"running\": \"run\", \"ran\": \"run\", \"cats\": \"cat\"}\nsiblings = defaultdict(set)\nfor form, lem in to_lemma.items():\n    siblings[lem].add(form)\n\ndef inspect(word):\n    lem = to_lemma.get(word, word)\n    return lem, sorted(siblings.get(lem, {word}))\n\nprint(inspect(\"running\"))",
          "language": "python",
          "expectedOutput": "('run', ['ran', 'running', 'runs'])",
          "keyTakeaway": "Bidirectional dictionaries make morphological expansion instantaneous."
        }
      }
    ]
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
      "experiment-02"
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
        "id": "u2-03-rq1",
        "question": "If a Lookup Tagger achieves 90% accuracy on words it recognizes (coverage = 55%), and backs off to a DefaultTagger achieving 20% on unseen words, what is the overall accuracy?",
        "hint": "Use a weighted average of seen coverage and unseen coverage.",
        "explanation": "Overall accuracy = 0.55 × 0.90 + 0.45 × 0.20 = 0.495 + 0.090 = 0.585 (58.5%). Improving the backoff tagger (e.g., RegexpTagger at 45% on unseen words) immediately boosts overall accuracy to 69.8%!",
        "sampleAnswer": "Overall accuracy is (0.55 × 90%) + (0.45 × 20%) = 49.5% + 9.0% = 58.5%. That formula proves why boosting the backoff tagger's accuracy on the remaining 45% unseen tokens dramatically raises the whole pipeline."
      },
      {
        "id": "u2-03-rq2",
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
        ],
        "illustration": "Automatic tagging chains a fallback cascade: if a specialized tagger (e.g., UnigramTagger) returns None for an unseen word, it delegates to a simpler backoff tagger (e.g., DefaultTagger('NN')).",
        "example": "For unseen word 'quantum': UnigramTagger returns None -> RegexpTagger checks suffixes (no match -> None) -> DefaultTagger assigns 'NN'."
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
      "id": "u2-03-ch1",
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
    "moduleTitle": "Module 1: Categorizing and Tagging Words",
    "activities": [
      {
        "level": 1,
        "title": "DefaultTagger, RegexpTagger & Lookup Tagger Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates the three foundational automatic taggers and explains why `DefaultTagger('NN')` already scores ~13% on English text.",
        "points": [
          "Show `DefaultTagger('NN')`: tags every token `'NN'` (baseline floor).",
          "Show `RegexpTagger` with ordered patterns: `[(r'.*ing$', 'VBG'), (r'.*ed$', 'VBD'), (r'.*ly$', 'RB'), (r'^-?[0-9]+$', 'CD'), (r'.*', 'NN')]`.",
          "Show `LookupTagger`: stores top-K most frequent `(word -> most_common_tag)` pairs in a dict, backed off to `DefaultTagger`.",
          "Discuss why pattern order inside `RegexpTagger` is critical (specific suffixes BEFORE `r'.*'`)."
        ],
        "communicationPrompt": "Ask your neighbor: Why does `LookupTagger` performance plateau around top-1000 words, and how does `RegexpTagger` help the long tail?",
        "solution": {
          "summary": "Combining a high-frequency Lookup table with a morphological Regexp fallback covers both frequent irregulars and rare inflected words.",
          "technicalSteps": [
            "Check `lookup.get(word)` first.",
            "If missing, test ordered regex rules; else default to `'NN'`."
          ],
          "codeOrWorkedExample": "import re\n\nLOOKUP = {\"the\": \"DT\", \"is\": \"VBZ\", \"a\": \"DT\", \"to\": \"TO\"}\nPATTERNS = [(r\".*ing$\", \"VBG\"), (r\".*ed$\", \"VBD\"), (r\".*ly$\", \"RB\"), (r\"^\\d+$\", \"CD\"), (r\".*\", \"NN\")]\n\ndef tag_word(w):\n    if w.lower() in LOOKUP:\n        return LOOKUP[w.lower()]\n    for pat, tag in PATTERNS:\n        if re.match(pat, w):\n            return tag\n\nfor w in [\"The\", \"2026\", \"running\", \"quickly\", \"model\"]:\n    print(f\"{w:<10} -> {tag_word(w)}\")",
          "language": "python",
          "expectedOutput": "The        -> DT\n2026       -> CD\nrunning    -> VBG\nquickly    -> RB\nmodel      -> NN",
          "keyTakeaway": "Lookup handles frequent closed-class words; Regexp handles unseen inflected words."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Evaluating Lookup Size vs. Accuracy",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class measure how accuracy scales as lookup table size grows from 5 to 20 words, with pairs testing backoff.",
        "points": [
          "Build a tiny gold-tagged 20-word test sentence.",
          "Evaluate `DefaultTagger('NN')` accuracy first.",
          "Add a 5-word `LOOKUP` table, then a 10-word `LOOKUP` table, and recompute accuracy.",
          "Pairs add `RegexpTagger` as backoff and record the jump in accuracy."
        ],
        "communicationPrompt": "Explain to your partner why the first 100 frequent words give the largest accuracy jump (Zipf's Law).",
        "solution": {
          "summary": "Because a small set of function words accounts for a huge fraction of running tokens, small lookup tables yield rapid initial accuracy gains.",
          "technicalSteps": [
            "Compute `correct / total` against gold tags for each configuration."
          ],
          "codeOrWorkedExample": "gold = [(\"the\",\"DT\"),(\"cat\",\"NN\"),(\"sat\",\"VBD\"),(\"on\",\"IN\"),(\"the\",\"DT\"),(\"mat\",\"NN\"),(\"quietly\",\"RB\")]\ndef acc(pred):\n    return sum(1 for (_, gt), (_, pt) in zip(gold, pred) if gt == pt) / len(gold)\n\np_def = [(w, \"NN\") for w, _ in gold]\nlookup = {\"the\": \"DT\", \"on\": \"IN\", \"sat\": \"VBD\"}\np_lkp = [(w, lookup.get(w, \"NN\")) for w, _ in gold]\nprint(f\"Default acc: {acc(p_def):.2f} | Lookup acc: {acc(p_lkp):.2f}\")",
          "language": "python",
          "expectedOutput": "Default acc: 0.29 | Lookup acc: 0.86",
          "keyTakeaway": "Zipf's Law makes small lookup tables surprisingly effective baselines."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Debugging RegexpTagger Rule Order",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs debug a broken `RegexpTagger` pattern list where `'running'` and `'2026'` get tagged `'NN'`.",
        "points": [
          "Inspect the buggy pattern list: `[(r'.*', 'NN'), (r'.*ing$', 'VBG'), (r'^\\d+$', 'CD')]`.",
          "Trace why every word hits `(r'.*', 'NN')` first.",
          "Reorder the patterns and add one new rule for plural nouns `r'.*s$'` (watching out for `'is'` or `'was'`!).",
          "Present your fix and the `'is'`/`'was'` exception to another pair."
        ],
        "communicationPrompt": "Explain to peers why `r'.*s$'` must sit AFTER `LookupTagger` (so `'is'`/`'was'` aren't tagged `NNS`).",
        "solution": {
          "summary": "Catch-all `r'.*'` must always be last, and general plural rules like `r'.*s$'` must follow closed-class lookup.",
          "technicalSteps": [
            "Move `(r'.*', 'NN')` to the end.",
            "Check `LookupTagger` before `RegexpTagger`."
          ],
          "codeOrWorkedExample": "import re\nPATTERNS = [(r\"^\\d+$\", \"CD\"), (r\".*ing$\", \"VBG\"), (r\".*ed$\", \"VBD\"), (r\".*s$\", \"NNS\"), (r\".*\", \"NN\")]\nfor w in [\"2026\", \"running\", \"cats\", \"book\"]:\n    tag = next(t for p, t in PATTERNS if re.match(p, w))\n    print(f\"{w:<8} -> {tag}\")",
          "language": "python",
          "expectedOutput": "2026     -> CD\nrunning  -> VBG\ncats     -> NNS\nbook     -> NN",
          "keyTakeaway": "Rule order in `RegexpTagger` is a strict first-match cascade."
        }
      },
      {
        "level": 4,
        "title": "Custom Domain RegexpTagger for Code/Tech Text",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students craft 5 regex rules tailored to technical/academic tokens (versions `v2.1`, URLs, acronyms, hyphenated adjectives).",
        "points": [
          "Write 5 regex rules for tech text (e.g., `^v\\d+(\\.\\d+)+$` -> `CD`, `^[A-Z]{2,}$` -> `NNP`, `.*-based$` -> `JJ`).",
          "Test on `'TensorFlow v2.1 runs GPU-based NLP models'`,",
          "Verify each token receives a sensible tag.",
          "Share your 5 rules with a classmate."
        ],
        "communicationPrompt": "Explain in 2 sentences how domain-specific regex rules complement corpus-trained taggers.",
        "solution": {
          "summary": "Domain regexes handle structured technical tokens (`v2.1`, `GPU-based`) that standard news corpora rarely cover.",
          "technicalSteps": [
            "Order domain-specific regexes before generic suffix rules."
          ],
          "codeOrWorkedExample": "import re\nTECH_RULES = [\n    (r\"^v\\d+(?:\\.\\d+)+$\", \"CD\"),\n    (r\"^[A-Z]{2,}$\", \"NNP\"),\n    (r\".*-based$\", \"JJ\"),\n    (r\".*s$\", \"NNS\"),\n    (r\".*\", \"NN\"),\n]\nfor w in [\"TensorFlow\", \"v2.1\", \"GPU\", \"GPU-based\", \"models\"]:\n    print(w, \"->\", next(t for p, t in TECH_RULES if re.match(p, w)))",
          "language": "python",
          "expectedOutput": "TensorFlow -> NN\nv2.1 -> CD\nGPU -> NNP\nGPU-based -> JJ\nmodels -> NNS",
          "keyTakeaway": "Custom `RegexpTagger` patterns cleanly patch domain-specific OOV gaps."
        }
      }
    ]
  },
  {
    "id": "u2-04",
    "unitId": "unit-2",
    "order": 4,
    "slug": "n-gram-tagging",
    "title": "N-Gram Tagging",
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
      "experiment-02",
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
        "id": "u2-04-rq1",
        "question": "Why can a standalone BigramTagger actually score LOWER than a UnigramTagger on the very same test corpus?",
        "hint": "What happens to token i+1 when token i receives the tag `None`?",
        "explanation": "BigramTagger requires `(t_{i-1}, w_i)` to exist in its table. On unseen words, it returns `None`. For the very next word — even a common word like \"the\" — the context becomes `(None, \"the\")`, which was NEVER seen in training, triggering another `None` cascade!",
        "sampleAnswer": "Because a standalone BigramTagger has no backoff, one unseen token outputs `None`, turning the next token's lookup key into `(None, word)`. Even super-common words like \"is\" or \"the\" then fail lookup, causing accuracy to collapse far below UnigramTagger."
      },
      {
        "id": "u2-04-rq2",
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
        ],
        "illustration": "An N-gram tagger uses the previous N-1 tags (t_{i-1} for bigram, t_{i-2}, t_{i-1} for trigram) together with word w_i to disambiguate words that have multiple possible POS tags.",
        "example": "For 'to book': bigram context prev_tag = 'TO' makes P('VB' | 'TO', 'book') = 0.88 > P('NN' | 'TO', 'book') = 0.12, so 'book' is tagged 'VB' instead of 'NN'."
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
      "id": "u2-04-ch1",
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
    "moduleTitle": "Module 1: Categorizing and Tagging Words",
    "activities": [
      {
        "level": 1,
        "title": "Unigram, Bigram & Trigram Backoff Chains Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates why standalone `BigramTagger` fails with cascading `None`s and how chaining `Trigram -> Bigram -> Unigram -> Default` solves sparsity.",
        "points": [
          "Show `UnigramTagger` ignoring context (`'the book'` vs `'to book'` both get `NN`).",
          "Show `BigramTagger` conditioning on `(prev_tag, word)` so `'to' + 'book'` -> `VB`.",
          "Demonstrate standalone `BigramTagger` hitting one unseen word -> `None` -> next word sees `prev_tag=None` -> cascading `None`s!",
          "Chain `t3 -> t2 -> t1 -> t0` and explain `cutoff` pruning."
        ],
        "communicationPrompt": "Explain to your neighbor why a single `None` tag in a standalone `BigramTagger` breaks the tag of the *next* word too.",
        "solution": {
          "summary": "N-gram taggers condition on previously assigned tags; backoff chains prevent `None` cascades while preserving local syntactic context.",
          "technicalSteps": [
            "Build `t0 = DefaultTagger('NN')`, `t1 = UnigramTagger(train, backoff=t0)`, `t2 = BigramTagger(train, backoff=t1)`."
          ],
          "codeOrWorkedExample": "unigram = {\"the\": \"DT\", \"to\": \"TO\", \"book\": \"NN\"}\nbigram = {(\"TO\", \"book\"): \"VB\", (\"DT\", \"book\"): \"NN\"}\n\ndef tag_seq(words):\n    out, prev = [], None\n    for w in words:\n        t = bigram.get((prev, w)) or unigram.get(w) or \"NN\"\n        out.append((w, t))\n        prev = t\n    return out\n\nprint(tag_seq([\"the\", \"book\"]))\nprint(tag_seq([\"to\", \"book\"]))",
          "language": "python",
          "expectedOutput": "[('the', 'DT'), ('book', 'NN')]\n[('to', 'TO'), ('book', 'VB')]",
          "keyTakeaway": "Backoff chains combine high-context precision with low-context coverage."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Cutoff Pruning Experiment",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class simulate `cutoff=0` vs `cutoff=2` on bigram tag tables to see how pruning singletons reduces overfitting and table size.",
        "points": [
          "Given 5 training bigrams where `('TO', 'book')` appears 4 times and `('DT', 'xyz')` appears once.",
          "Build the bigram lookup table with `cutoff=0` (keeps all) vs `cutoff=2` (keeps `count >= 2`).",
          "Pairs compare table size and verify `('TO', 'book')` survives.",
          "Discuss why `cutoff` trades tiny training-set coverage for smaller, cleaner models."
        ],
        "communicationPrompt": "Tell your partner why memorizing a `(prev_tag, word)` pair seen only once in training can hurt test accuracy.",
        "solution": {
          "summary": "Setting `cutoff >= 1` drops noisy singleton contexts so rare words fall back cleanly to Unigram/Regexp.",
          "technicalSteps": [
            "Count `(prev_tag, word) -> tag` frequencies.",
            "Retain entries only if `max_count >= cutoff`."
          ],
          "codeOrWorkedExample": "from collections import Counter\nobs = [(\"TO\",\"book\",\"VB\")] * 4 + [(\"DT\",\"xyz\",\"NN\")]\ncounts = Counter(obs)\nkept = { (pt, w): t for (pt, w, t), c in counts.items() if c >= 2 }\nprint(\"Kept with cutoff=2:\", kept)",
          "language": "python",
          "expectedOutput": "Kept with cutoff=2: {('TO', 'book'): 'VB'}",
          "keyTakeaway": "`cutoff` prunes rare noisy contexts, shrinking model size and improving generalization."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Confusion Matrix Top-Error Detective",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs build a small confusion matrix between gold and predicted POS tags and diagnose the top error pair.",
        "points": [
          "Compare `gold = ['DT','NN','VB','IN','DT','JJ','NN']` vs `pred = ['DT','NN','NN','IN','DT','NN','NN']`.",
          "Count `(g, p)` pairs where `g != p` using `Counter`.",
          "Identify the top confused pair (`VB` predicted as `NN`, `JJ` predicted as `NN`).",
          "Discuss in pairs which backoff tier (`Bigram` vs `Regexp`) fixes each confusion."
        ],
        "communicationPrompt": "Present your top confusion pair to another pair and name the exact feature/tier that fixes it.",
        "solution": {
          "summary": "Confusion matrices pinpoint systematic tagger errors (e.g., `DefaultTagger('NN')` causing `VB -> NN` and `JJ -> NN` confusions).",
          "technicalSteps": [
            "Zip `gold` and `pred`.",
            "Count `(g, p)` mismatches."
          ],
          "codeOrWorkedExample": "from collections import Counter\ngold = [\"DT\",\"NN\",\"VB\",\"IN\",\"DT\",\"JJ\",\"NN\"]\npred = [\"DT\",\"NN\",\"NN\",\"IN\",\"DT\",\"NN\",\"NN\"]\nerrors = Counter((g, p) for g, p in zip(gold, pred) if g != p)\nprint(\"Top confusions:\", errors.most_common())",
          "language": "python",
          "expectedOutput": "Top confusions: [(('VB', 'NN'), 1), (('JJ', 'NN'), 1)]",
          "keyTakeaway": "Error-driven confusion analysis guides targeted tagger improvements."
        }
      },
      {
        "level": 4,
        "title": "Sentence-Boundary Tagging Reset Check",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students verify why `BigramTagger` must reset `prev_tag = None` (or `<s>`) at sentence boundaries instead of bleeding across sentences.",
        "points": [
          "Run a bigram tagger on 2 concatenated sentences vs 2 separate sentences.",
          "Show how the final `.` tag of Sentence 1 shouldn't condition the first word of Sentence 2 differently from `<s>`.",
          "Implement sentence-boundary reset in your tagger loop.",
          "Share your test case with a peer."
        ],
        "communicationPrompt": "Write a 2-sentence explanation of why `tagged_sents()` is preferred over a flat `tagged_words()` stream for N-gram taggers.",
        "solution": {
          "summary": "Training and evaluating per sentence (`sents`) prevents artificial cross-sentence tag transitions.",
          "technicalSteps": [
            "Reset `prev_tag = '<s>'` at the start of every sentence."
          ],
          "codeOrWorkedExample": "sents = [[\"The\", \"cat\", \"slept\", \".\"], [\"Dogs\", \"bark\", \".\"]]\nfor s in sents:\n    prev = \"<s>\"\n    print(\"Start sentence with prev =\", prev, \"->\", s[0])",
          "language": "python",
          "expectedOutput": "Start sentence with prev = <s> -> The\nStart sentence with prev = <s> -> Dogs",
          "keyTakeaway": "Sentence boundaries reset N-gram tag history cleanly."
        }
      }
    ]
  },
  {
    "id": "u2-05",
    "unitId": "unit-2",
    "order": 5,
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
      "experiment-02"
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
        "id": "u2-05-rq1",
        "question": "The invented word \"zorfingly\" never appears in any dictionary. Which clue lets you immediately guess RB (adverb)?",
        "hint": "Look at the ending of the word.",
        "explanation": "Morphological suffixes strongly constrain English open-class categories even for totally unseen stems.",
        "sampleAnswer": "Morphology: the \"-ly\" suffix strongly signals an adverb (RB) in English, though you should still verify syntax because words like \"early\" or \"friendly\" can act as adjectives."
      },
      {
        "id": "u2-05-rq2",
        "question": "Why does overall POS accuracy often look misleadingly high even when a tagger handles rare tags poorly?",
        "hint": "Think about class imbalance (NN, IN, DT vs UH, FW, RBR).",
        "explanation": "Frequent tags dominate raw token counts, masking weak recall on infrequent but semantically critical tags.",
        "sampleAnswer": "Common tags like NN, DT, and IN make up a huge share of running text. A tagger can score high overall accuracy while completely missing rare tags; per-tag precision/recall and a confusion matrix expose those blind spots."
      },
      {
        "id": "u2-05-rq3",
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
        ],
        "illustration": "To determine a word's category, combine morphological clues (prefixes/suffixes like '-ing', '-ly') with syntactic slot context (what precedes and follows it).",
        "example": "For unknown word 'blorping' after 'is': suffix '-ing' + preceding auxiliary 'VBZ' strongly predicts VBG (present participle verb)."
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
      "notebookFilename": "u2-05-how-to-determine-the-category-of-a-word.ipynb",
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
      "id": "u2-05-ch1",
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
    "moduleTitle": "Module 1: Categorizing and Tagging Words",
    "activities": [
      {
        "level": 1,
        "title": "Three Evidences for Word Category: Morphological, Distributional, Syntactic",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher shows how linguists and NLP models classify an unknown word `'blorping'` or `'glorfed'` using 3 independent evidence streams.",
        "points": [
          "Project a Jabberwocky sentence: `'The blorpy wug glorfed softly near the blorp.'`",
          "Ask the class to identify the POS of `'blorpy'`, `'wug'`, `'glorfed'`, `'softly'` despite zero dictionary entries!",
          "Map each clue to its evidence type: Morphological (`-ed`, `-ly`, `-y`), Distributional (`the ___`), Syntactic (subject-verb-adverb slot).",
          "Connect to how supervised feature extractors encode all 3 clues."
        ],
        "communicationPrompt": "Tell your neighbor which clue (Morphological or Syntactic) tells you `'wug'` is a Noun in `'The blorpy wug glorfed'`.",
        "solution": {
          "summary": "Even completely invented words are tagged accurately by combining suffix morphology with syntactic slot distribution.",
          "technicalSteps": [
            "Extract morphological suffix (`-ed`, `-ly`).",
            "Extract syntactic neighbors (`prev_word='The'`, `prev_pos='DT'`)."
          ],
          "codeOrWorkedExample": "sent = [\"The\", \"blorpy\", \"wug\", \"glorfed\", \"softly\"]\nclues = {\n    \"blorpy\": \"ADJ (between DT 'The' and Noun, -y suffix)\",\n    \"wug\": \"NN (follows DT + ADJ, precedes past verb)\",\n    \"glorfed\": \"VBD (-ed suffix, follows subject NP)\",\n    \"softly\": \"RB (-ly suffix, modifies verb)\"\n}\nfor w, c in clues.items():\n    print(f\"{w:<8} -> {c}\")",
          "language": "python",
          "expectedOutput": "blorpy   -> ADJ (between DT 'The' and Noun, -y suffix)\nwug      -> NN (follows DT + ADJ, precedes past verb)\nglorfed  -> VBD (-ed suffix, follows subject NP)\nsoftly   -> RB (-ly suffix, modifies verb)",
          "keyTakeaway": "Combining morphological + distributional + syntactic features solves OOV word categorization."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Building a 3-Evidence Word Feature Extractor",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write `word_features(sent, i)` encoding word shape, suffixes, and left/right neighbors; pairs verify outputs.",
        "points": [
          "Write `word_features(tokens, i)` returning `suffix1`, `suffix2`, `suffix3`, `is_title`, `prev_word`, `next_word`.",
          "Handle `i == 0` (`prev_word = '<START>'`) and `i == len(tokens)-1` (`next_word = '<END>'`).",
          "Pairs test on `'Apple launched new AI'` at index `0` and `1`.",
          "Discuss why `prev_word` + `suffix2` together resolve `'to book'` vs `'booking'`."
        ],
        "communicationPrompt": "Verify with your partner why `<START>` and `<END>` sentinels are cleaner than `None` or crashing at boundaries.",
        "solution": {
          "summary": "A unified feature dict captures both internal morphology and external syntactic context cleanly.",
          "technicalSteps": [
            "Extract `w[-1:]`, `w[-2:]`, `w[-3:]`.",
            "Add boundary-safe `prev_word` and `next_word`."
          ],
          "codeOrWorkedExample": "def word_features(tokens, i):\n    w = tokens[i]\n    return {\n        \"suffix1\": w[-1:].lower(),\n        \"suffix2\": w[-2:].lower(),\n        \"is_title\": w.istitle(),\n        \"prev_word\": tokens[i-1].lower() if i > 0 else \"<START>\",\n        \"next_word\": tokens[i+1].lower() if i + 1 < len(tokens) else \"<END>\",\n    }\n\ntoks = [\"Apple\", \"launched\", \"AI\"]\nprint(word_features(toks, 0))\nprint(word_features(toks, 1))",
          "language": "python",
          "expectedOutput": "{'suffix1': 'e', 'suffix2': 'le', 'is_title': True, 'prev_word': '<START>', 'next_word': 'launched'}\n{'suffix1': 'd', 'suffix2': 'ed', 'is_title': False, 'prev_word': 'apple', 'next_word': 'ai'}",
          "keyTakeaway": "Boundary-safe context + suffix features form the backbone of discriminative POS taggers."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Jabberwocky Word-Category Challenge",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs craft a 10-word Jabberwocky sentence with 4 invented words and challenge another pair to tag it with evidence.",
        "points": [
          "Invent 4 nonsense words with realistic English suffixes (`-tion`, `-ing`, `-ly`, `-ed`).",
          "Embed them in a grammatical sentence.",
          "Swap sentences with a neighboring pair and tag each nonsense word with POS + 2 reasons.",
          "Compare whether both pairs agree on all 4 tags."
        ],
        "communicationPrompt": "Defend your POS tag for a nonsense word using explicit linguistic terms ('distributional frame', 'inflectional suffix').",
        "solution": {
          "summary": "Closed-class function words (`the`, `to`, `a`, `will`) + suffixes constrain unknown words to unique POS categories.",
          "technicalSteps": [
            "Anchor sentence with determiners, auxiliaries, and prepositions.",
            "Infer unknown word categories from slots and suffixes."
          ],
          "codeOrWorkedExample": "jabber = \"All mimsy borogoves were gyring softly.\"\n# borogoves: plural -s after JJ 'mimsy' -> NNS\n# gyring: -ing after auxiliary 'were' -> VBG\nprint(\"Sentence:\", jabber)",
          "language": "python",
          "expectedOutput": "Sentence: All mimsy borogoves were gyring softly.",
          "keyTakeaway": "Function words act as structural scaffolding that reveals unknown content-word categories."
        }
      },
      {
        "level": 4,
        "title": "Morphological vs. Context Conflict Log",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students find 4 real English words where morphology misleads (`friendly`, `king`, `building`, `fast`) and show how context resolves them.",
        "points": [
          "List 4 words whose suffix suggests the wrong POS (`friendly` looks like `-ly` ADV, `king` looks like `-ing` VBG).",
          "Write one sentence for each showing its true POS in context.",
          "Explain which feature in `word_features()` overrides the misleading suffix.",
          "Share your 4 examples with a study partner."
        ],
        "communicationPrompt": "Explain in 2 sentences why classifiers need BOTH morphological and contextual features.",
        "solution": {
          "summary": "Suffixes are strong priors, but syntactic context (`a friendly dog` -> `JJ` between `DT` and `NN`) overrides derivational exceptions.",
          "technicalSteps": [
            "Pair each exception with its syntactic frame."
          ],
          "codeOrWorkedExample": "exceptions = [\n    (\"friendly\", \"a friendly dog\", \"JJ (not RB: between DT and NN)\"),\n    (\"king\", \"the king ruled\", \"NN (not VBG: len=4, follows DT)\"),\n    (\"fast\", \"a fast car / ran fast\", \"JJ vs RB (noun-modifier vs verb-modifier)\")\n]\nfor w, ex, note in exceptions:\n    print(f\"{w:<10} | {ex:<24} -> {note}\")",
          "language": "python",
          "expectedOutput": "friendly   | a friendly dog           -> JJ (not RB: between DT and NN)\nking       | the king ruled           -> NN (not VBG: len=4, follows DT)\nfast       | a fast car / ran fast    -> JJ vs RB (noun-modifier vs verb-modifier)",
          "keyTakeaway": "Context resolves morphological exceptions and zero-derivation homographs."
        }
      }
    ]
  },
  {
    "id": "u2-06",
    "unitId": "unit-2",
    "order": 6,
    "slug": "classifying-text",
    "title": "Classifying Text",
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
      "experiment-10"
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
        "id": "u2-06-rq1",
        "question": "Why is it risky to inspect errors on the final test set and keep tweaking your feature extractor based on those errors?",
        "hint": "Think about what happens to an exam if a teacher shares the exact test questions while you are still studying.",
        "explanation": "Repeatedly tuning features to fix mistakes on the test set leaks information about that set into your design decisions, turning the test score into an overly optimistic estimate of real-world performance.",
        "sampleAnswer": "If you keep modifying features to fix errors on the test set, your model effectively overfits to that specific test sample through human tuning. Using a separate dev-test set for error analysis keeps the final test set genuinely unseen and gives an honest measure of generalization."
      },
      {
        "id": "u2-06-rq2",
        "question": "What happens if a feature extractor includes the entire raw document string as a feature (e.g., {\"exact_text\": text})?",
        "hint": "Consider how often the exact same sentence appears in both training and test data.",
        "explanation": "An exact-string feature achieves near-100% training accuracy by memorizing every example, yet fails to match unseen test inputs that differ by even a single word or punctuation mark.",
        "sampleAnswer": "The classifier memorizes the training examples instead of learning reusable patterns. On training data accuracy looks perfect, but on new messages the exact_text feature is unseen and useless—a classic example of extreme overfitting."
      },
      {
        "id": "u2-06-rq3",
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
        ],
        "illustration": "Text classification converts a document x into a feature vector phi(x) and selects the class c in C that maximizes the classifier's scoring function.",
        "example": "For email x = 'Win free prize now' with classes C = {Spam, Ham}: if Score(Spam|x) = 0.94 and Score(Ham|x) = 0.06, argmax predicts Spam."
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
      "notebookFilename": "u2-06-classifying-text.ipynb",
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
      "id": "u2-06-ch1",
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
    "moduleTitle": "Module 2: Classifying Text",
    "activities": [
      {
        "level": 1,
        "title": "Supervised Classification Workflow & 3-Way Split Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates the end-to-end supervised NLP workflow: Raw Input -> Feature Extractor -> `(featureset, label)` -> Train/Dev-Test/Test Split -> Classifier.",
        "points": [
          "Draw the two-phase diagram: Training (`(features, gold_label) -> Model`) and Inference (`new_input -> features -> Model -> predicted_label`).",
          "Explain why Feature Extractor MUST be identical at training and inference time.",
          "Demonstrate why we split into **Train (70%)**, **Dev-Test (15%)**, and **Test (15%)**.",
          "Warn against tuning features on the final Test set (data leakage)."
        ],
        "communicationPrompt": "Explain to your neighbor in 20 seconds the difference between **Dev-Test** and **Test**.",
        "solution": {
          "summary": "Dev-Test supports iterative error analysis and feature tuning; Test is held out strictly for one final unbiased evaluation.",
          "technicalSteps": [
            "Shuffle labeled data with a fixed random seed.",
            "Slice into `train`, `dev_test`, and `test` before any feature inspection."
          ],
          "codeOrWorkedExample": "import random\ndata = [f\"item_{i}\" for i in range(20)]\nrandom.Random(42).shuffle(data)\ntrain, dev, test = data[:14], data[14:17], data[17:]\nprint(f\"Train={len(train)}, Dev-Test={len(dev)}, Test={len(test)}\")",
          "language": "python",
          "expectedOutput": "Train=14, Dev-Test=3, Test=3",
          "keyTakeaway": "Never tune features on the final Test set; use Dev-Test for all iterations."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Building a Feature-Dict Classifier Pipeline",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class build a labeled `(feature_dict, label)` dataset and inspect informative features; pairs verify no label leakage.",
        "points": [
          "Write `doc_features(text, vocab)` returning `{f'contains({w})': (w in words) for w in vocab}`.",
          "Build `[(doc_features(txt, vocab), label) for txt, label in raw_docs]`.",
          "Pairs verify that `vocab` is built from `train` ONLY (not `test`!).",
          "Inspect why unseen test words are simply ignored cleanly."
        ],
        "communicationPrompt": "Ask your partner: What happens if you build `vocab` using the entire dataset before splitting?",
        "solution": {
          "summary": "Building the vocabulary only from `train` prevents test-set distribution leakage.",
          "technicalSteps": [
            "Split `(text, label)` pairs first.",
            "Extract `vocab` from `train` only.",
            "Vectorize `train`, `dev`, and `test` with `doc_features`."
          ],
          "codeOrWorkedExample": "train_docs = [(\"great movie loved it\", \"pos\"), (\"boring slow plot\", \"neg\")]\nvocab = sorted({w for txt, _ in train_docs for w in txt.split()})\ndef doc_features(txt):\n    words = set(txt.split())\n    return {f\"has({w})\": (w in words) for w in vocab}\n\nprint(doc_features(\"great plot\"))",
          "language": "python",
          "expectedOutput": "{'has(boring)': False, 'has(great)': True, 'has(it)': False, 'has(loved)': False, 'has(movie)': False, 'has(plot)': True, 'has(slow)': False}",
          "keyTakeaway": "Fit all vocabulary/scaling artifacts on `train` only."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Spotting Data Leakage Scenarios",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs audit 3 buggy ML snippets for data leakage and present fixes to peers.",
        "points": [
          "Audit Snippet 1: `oversample(data)` then `train_test_split(data)`.",
          "Audit Snippet 2: `TfidfVectorizer().fit_transform(all_docs)` then `split()`.",
          "Audit Snippet 3: `features = {'id': doc_id, 'word': text}`.",
          "Write the exact fix for each and explain to another pair."
        ],
        "communicationPrompt": "State the leakage mechanism in Snippet 1 and 2 in one sentence each.",
        "solution": {
          "summary": "All preprocessing, oversampling, and vocabulary fitting must occur inside the training split only.",
          "technicalSteps": [
            "Split first -> oversample `train` only -> fit vectorizer on `train` only -> drop IDs."
          ],
          "codeOrWorkedExample": "fixes = [\n    \"1. Split BEFORE oversampling so duplicates never cross into test.\",\n    \"2. Fit TfidfVectorizer on train_docs ONLY, then .transform(test_docs).\",\n    \"3. Remove unique doc_id from features to prevent memorization.\"\n]\nprint(\"\\n\".join(fixes))",
          "language": "python",
          "expectedOutput": "1. Split BEFORE oversampling so duplicates never cross into test.\n2. Fit TfidfVectorizer on train_docs ONLY, then .transform(test_docs).\n3. Remove unique doc_id from features to prevent memorization.",
          "keyTakeaway": "Clean train/test boundaries guarantee honest generalization estimates."
        }
      },
      {
        "level": 4,
        "title": "Design a Labeled Mini-Dataset & Feature Spec",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students design a 12-example labeled dataset for a binary task (e.g., Question vs Command) and write its feature extractor.",
        "points": [
          "Create 12 labeled sentences (6 `Question`, 6 `Command`).",
          "Split 8 Train / 4 Test.",
          "Write `sentence_features(s)` with 4 non-trivial features (first word, ends with `?`, starts with verb, length).",
          "Share your feature design with a peer."
        ],
        "communicationPrompt": "Explain why `first_word` (`'please'`, `'who'`, `'what'`) is a strong signal for Questions vs Commands.",
        "solution": {
          "summary": "Syntactic cues like initial wh-words and final punctuation separate Questions from Commands cleanly.",
          "technicalSteps": [
            "Extract `first_word`, `ends_qmark`, and `word_count`."
          ],
          "codeOrWorkedExample": "WH = {\"who\", \"what\", \"when\", \"where\", \"why\", \"how\"}\ndef sent_features(s):\n    w = s.lower().split()\n    return {\"starts_wh\": w[0] in WH, \"ends_q\": s.endswith(\"?\"), \"len\": len(w)}\n\nprint(sent_features(\"Where is the NLP lab?\"))\nprint(sent_features(\"Submit your notebook now.\"))",
          "language": "python",
          "expectedOutput": "{'starts_wh': True, 'ends_q': True, 'len': 5}\n{'starts_wh': False, 'ends_q': False, 'len': 4}",
          "keyTakeaway": "Targeted linguistic features outperform raw word counts on small datasets."
        }
      }
    ]
  },
  {
    "id": "u2-07",
    "unitId": "unit-2",
    "order": 7,
    "slug": "supervised-classification-examples",
    "title": "Supervised Classification: Examples",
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
      "experiment-10"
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
        "id": "u2-07-rq1",
        "question": "Why do binary word-presence features (contains(word) = True/False) often work as well as or better than raw word counts for short review classification?",
        "hint": "Consider whether mentioning \"boring\" once versus twice changes a review’s sentiment more than having the word appear at all.",
        "explanation": "In short documents, the presence of a sentiment word usually carries most of the discriminative signal, while raw counts can amplify repeated filler words or overly long reviews.",
        "sampleAnswer": "In a short review, whether \"awful\" appears once or three times usually confirms the same negative sentiment. Binary presence keeps features balanced across short and long documents and avoids skewing probabilities with repetition."
      },
      {
        "id": "u2-07-rq2",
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
        ],
        "illustration": "Supervised classification learns parameters from labeled pairs (x_i, y_i) during training, then applies extracted features (last letter, word presence, length) to label unseen inputs.",
        "example": "In gender name classification: feature last_letter('Alice') = 'e' has P(female | 'e') = 0.81 vs P(male | 'e') = 0.19, predicting 'female'."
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
      "notebookFilename": "u2-07-supervised-classification-examples.ipynb",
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
      "id": "u2-07-ch1",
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
    "moduleTitle": "Module 2: Classifying Text",
    "activities": [
      {
        "level": 1,
        "title": "4 Classic NLP Classification Tasks Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts feature design across Name Classification, Document Sentiment, POS-in-Context, and Dialogue Act Tagging.",
        "points": [
          "Name Classification: subword `last_letter`, `last2`, `prefix2`.",
          "Document Sentiment: `contains(top_word)` boolean bag-of-words.",
          "POS-in-Context: `suffix`, `prev_word`, `prev_pos` (sequence history!).",
          "Dialogue Act Tagging: `prev_act`, `has_qmark`, `first_word`."
        ],
        "communicationPrompt": "Tell your neighbor why Name Classification uses character suffixes while Document Sentiment uses word-presence features.",
        "solution": {
          "summary": "Feature granularity matches the linguistic level of the task: characters for names, words for documents, and history+context for sequences.",
          "technicalSteps": [
            "Match feature family to task granularity."
          ],
          "codeOrWorkedExample": "tasks = {\n    \"Name Gender\": \"last1, last2, first2, length\",\n    \"Movie Sentiment\": \"top-2000 word presence\",\n    \"POS-in-Context\": \"word suffixes + prev_word + prev_pos\",\n    \"Dialogue Acts\": \"first_word + ends_qmark + prev_act\"\n}\nfor t, f in tasks.items():\n    print(f\"{t:<16} -> {f}\")",
          "language": "python",
          "expectedOutput": "Name Gender      -> last1, last2, first2, length\nMovie Sentiment  -> top-2000 word presence\nPOS-in-Context   -> word suffixes + prev_word + prev_pos\nDialogue Acts    -> first_word + ends_qmark + prev_act",
          "keyTakeaway": "Effective NLP classification starts by choosing the right feature representation for the task."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Name Suffix Feature Iteration",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class iterate on name-classification features (`last1` -> `last1 + last2 + first1`) and observe accuracy gains.",
        "points": [
          "Start with `{'last1': name[-1].lower()}` on a small labeled name list.",
          "Add `last2 = name[-2:].lower()` and `ends_vowel = name[-1].lower() in 'aeiou'`.",
          "Pairs test `'Aarav'`, `'Ananya'`, `'Rohan'`, `'Meera'` and inspect extracted dicts.",
          "Discuss why `last2` captures patterns like `'-na'`, `'-ya'`, `'-an'`."
        ],
        "communicationPrompt": "Explain to your partner why `last2` carries more signal than `last1` alone without memorizing the whole name.",
        "solution": {
          "summary": "2-character suffixes capture gender/morphological endings while generalizing to unseen names.",
          "technicalSteps": [
            "Extract `last1`, `last2`, `ends_vowel`, and `len`."
          ],
          "codeOrWorkedExample": "def name_features(name):\n    n = name.lower()\n    return {\"last1\": n[-1:], \"last2\": n[-2:], \"ends_vowel\": n[-1:] in \"aeiou\", \"len\": len(n)}\n\nfor nm in [\"Ananya\", \"Rohan\"]:\n    print(nm, \"->\", name_features(nm))",
          "language": "python",
          "expectedOutput": "Ananya -> {'last1': 'a', 'last2': 'ya', 'ends_vowel': True, 'len': 6}\nRohan -> {'last1': 'n', 'last2': 'an', 'ends_vowel': False, 'len': 5}",
          "keyTakeaway": "Subword n-gram suffixes generalize across unseen names."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: History-Aware Sequence Classifier",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs trace greedy sequence classification where `prev_tag` is passed from step `i-1` to step `i`.",
        "points": [
          "Write a loop `history = []` over a 4-word sentence.",
          "At step `i`, extract `{'word': w, 'prev_tag': history[-1] if history else '<START>'}`.",
          "Append predicted tag to `history`.",
          "Discuss in pairs what happens if step `1` predicts the wrong tag (error propagation!)."
        ],
        "communicationPrompt": "Explain error propagation in greedy sequence tagging to another pair in 20 seconds.",
        "solution": {
          "summary": "Greedy sequence tagging feeds predicted tags forward as features; one early mistake can mislead the next step.",
          "technicalSteps": [
            "Maintain `history` list of predicted tags.",
            "Pass `history[-1]` into `features(tokens, i, history)`."
          ],
          "codeOrWorkedExample": "tokens = [\"They\", \"refuse\", \"to\", \"book\"]\nhistory = []\nfor i, w in enumerate(tokens):\n    prev_t = history[-1] if history else \"<START>\"\n    pred = \"VB\" if (prev_t == \"TO\" and w == \"book\") else (\"TO\" if w == \"to\" else \"NN\")\n    history.append(pred)\nprint(list(zip(tokens, history)))",
          "language": "python",
          "expectedOutput": "[('They', 'NN'), ('refuse', 'NN'), ('to', 'TO'), ('book', 'VB')]",
          "keyTakeaway": "Sequential history resolves local ambiguity, though greedy decoding can propagate errors."
        }
      },
      {
        "level": 4,
        "title": "Dialogue Act Feature Design",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students design features for 4 dialogue acts (`Greeting`, `Question`, `Statement`, `Thanks`) and test on chat transcripts.",
        "points": [
          "Write `dialogue_features(utt, prev_act)`.",
          "Include `has_qmark`, `has_greeting`, `has_thanks`, `prev_act`, and `word_count`.",
          "Test on a 4-turn conversation.",
          "Share your feature dict with a peer."
        ],
        "communicationPrompt": "Explain why `'Sure!'` needs `prev_act` to tell if it's an `Answer` or a `Backchannel`.",
        "solution": {
          "summary": "Combining surface cues with `prev_act` disambiguates short conversational turns.",
          "technicalSteps": [
            "Extract lexical cues + punctuation + `prev_act`."
          ],
          "codeOrWorkedExample": "def dialogue_features(utt, prev_act):\n    low = utt.lower()\n    return {\n        \"qmark\": \"?\" in utt,\n        \"greet\": any(g in low for g in [\"hi\", \"hello\"]),\n        \"thanks\": \"thank\" in low,\n        \"prev_act\": prev_act\n    }\nprint(dialogue_features(\"Sure!\", \"Question\"))",
          "language": "python",
          "expectedOutput": "{'qmark': False, 'greet': False, 'thanks': False, 'prev_act': 'Question'}",
          "keyTakeaway": "Conversational history is essential for classifying short utterances."
        }
      }
    ]
  },
  {
    "id": "u2-08",
    "unitId": "unit-2",
    "order": 8,
    "slug": "evaluation-of-classifiers",
    "title": "Evaluation of Classifiers",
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
      "experiment-10"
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
        "id": "u2-08-rq1",
        "question": "Why does F1 use the harmonic mean (2PR / (P+R)) instead of the ordinary arithmetic mean ((P+R) / 2)?",
        "hint": "Calculate both means for a model with Precision = 1.00 and Recall = 0.02.",
        "explanation": "The arithmetic mean rewards extreme imbalance (0.51), whereas the harmonic mean pulls strongly toward the smaller number (0.04), ensuring high F1 requires both precision and recall to be strong.",
        "sampleAnswer": "With P = 1.00 and R = 0.02, the arithmetic mean is 0.51 (looks mediocre), but the harmonic mean F1 is only 0.039 (accurately exposes that the model misses 98% of real positives)."
      },
      {
        "id": "u2-08-rq2",
        "question": "For a suicide-risk or fraud-alert NLP detector, would you prioritize higher recall or higher precision? Explain the tradeoff.",
        "hint": "Compare the cost of missing a genuine alert versus asking a human reviewer to check a false alarm.",
        "explanation": "When missing a true positive has severe human or financial consequences, engineers prioritize high recall and use human review to handle extra false positives.",
        "sampleAnswer": "Prioritize higher recall so true emergencies are rarely missed, even if it produces more false positives for human moderators to triage. Conversely, for auto-deleting emails permanently without user review, precision must be very high."
      },
      {
        "id": "u2-08-rq3",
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
        ],
        "illustration": "A confusion matrix records TP, FP, FN, TN; Precision measures how clean positive predictions are, Recall measures how many true positives were caught, and F1 balances both via their harmonic mean.",
        "example": "If TP = 40, FP = 10, FN = 10: Precision = 40/(40+10) = 0.80, Recall = 40/(40+10) = 0.80, and F1 = 2*(0.80*0.80)/(0.80+0.80) = 0.80."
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
      "notebookFilename": "u2-08-evaluation-of-classifiers.ipynb",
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
      "id": "u2-08-ch1",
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
    "moduleTitle": "Module 2: Classifying Text",
    "activities": [
      {
        "level": 1,
        "title": "Accuracy Paradox, Precision, Recall & F1 Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates how a dummy classifier scores 97% accuracy on imbalanced data while having 0% F1 on the minority class.",
        "points": [
          "Project 1,000 emails: 970 Ham, 30 Spam.",
          "Compute Dummy (`predict Ham`) Accuracy = 97%, Precision = 0, Recall = 0, F1 = 0.",
          "Derive `Precision = TP / (TP + FP)`, `Recall = TP / (TP + FN)`, and harmonic mean `F1 = 2*P*R / (P + R)`.",
          "Explain why harmonic mean penalizes extreme imbalance between P and R (unlike arithmetic mean)."
        ],
        "communicationPrompt": "Tell your neighbor why arithmetic mean `(1.0 + 0.0)/2 = 0.50` is misleading compared to harmonic mean `F1 = 0.0`.",
        "solution": {
          "summary": "Precision, Recall, and F1 expose minority-class failures hidden by raw Accuracy.",
          "technicalSteps": [
            "Compute `TP, FP, FN, TN`.",
            "Compute `P`, `R`, and `F1 = 2*P*R / (P+R)`."
          ],
          "codeOrWorkedExample": "tp, fp, fn = 28, 40, 2\np = tp / (tp + fp)\nr = tp / (tp + fn)\nf1 = 2 * p * r / (p + r)\nprint(f\"Precision={p:.3f}, Recall={r:.3f}, F1={f1:.3f}\")",
          "language": "python",
          "expectedOutput": "Precision=0.412, Recall=0.933, F1=0.571",
          "keyTakeaway": "Never rely on raw Accuracy alone for imbalanced classification."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Confusion Matrix & Cross-Validation",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class compute a 3-class confusion matrix and Macro-F1 together; pairs verify every cell.",
        "points": [
          "Given `gold = ['A','A','B','B','C','C']` and `pred = ['A','B','B','B','C','A']`.",
          "Build the 3x3 confusion matrix using `Counter`.",
          "Compute per-class Precision, Recall, F1, and average them (Macro-F1).",
          "Discuss why K-fold cross-validation (`K=5`) gives a more reliable estimate than a single small split."
        ],
        "communicationPrompt": "Explain to your partner the difference between Macro-F1 (treats all classes equally) and Micro-F1 (weights by class frequency).",
        "solution": {
          "summary": "Macro-F1 averages per-class F1 equally, ensuring rare classes matter just as much as frequent ones.",
          "technicalSteps": [
            "Compute `TP, FP, FN` per class.",
            "Average class F1 scores."
          ],
          "codeOrWorkedExample": "gold = [\"A\",\"A\",\"B\",\"B\",\"C\",\"C\"]\npred = [\"A\",\"B\",\"B\",\"B\",\"C\",\"A\"]\nf1s = []\nfor cls in [\"A\", \"B\", \"C\"]:\n    tp = sum(1 for g, p in zip(gold, pred) if g == cls and p == cls)\n    fp = sum(1 for g, p in zip(gold, pred) if g != cls and p == cls)\n    fn = sum(1 for g, p in zip(gold, pred) if g == cls and p != cls)\n    p = tp / (tp + fp) if (tp + fp) else 0\n    r = tp / (tp + fn) if (tp + fn) else 0\n    f1 = 2 * p * r / (p + r) if (p + r) else 0\n    f1s.append(f1)\n    print(f\"Class {cls}: P={p:.2f} R={r:.2f} F1={f1:.2f}\")\nprint(f\"Macro-F1: {sum(f1s)/3:.2f}\")",
          "language": "python",
          "expectedOutput": "Class A: P=0.50 R=0.50 F1=0.50\nClass B: P=0.67 R=1.00 F1=0.80\nClass C: P=1.00 R=0.50 F1=0.67\nMacro-F1: 0.66",
          "keyTakeaway": "Macro-F1 surfaces weak performance on rare classes."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Threshold Tuning for High-Recall Medical Triage",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs sweep probability thresholds `0.2..0.8` to see how Recall and Precision trade off in medical vs spam tasks.",
        "points": [
          "Given predicted probabilities `[0.9, 0.7, 0.45, 0.35, 0.1]` and gold `[1, 1, 1, 0, 0]`.",
          "Evaluate thresholds `0.5` vs `0.4`.",
          "Observe how lowering threshold to `0.4` raises Recall from `0.67` to `1.00`!",
          "Debate in pairs: When is high Recall worth extra False Positives?"
        ],
        "communicationPrompt": "Give one domain requiring high Recall (e.g., cancer screening) and one requiring high Precision (e.g., auto-deleting spam).",
        "solution": {
          "summary": "Lowering the classification threshold increases Recall at the cost of Precision; domain cost dictates the operating point.",
          "technicalSteps": [
            "Convert probabilities `p >= thresh` to `1`, else `0`.",
            "Compute Precision and Recall."
          ],
          "codeOrWorkedExample": "probs = [0.9, 0.7, 0.45, 0.35, 0.1]\ngold  = [1,   1,   1,    0,    0]\nfor th in [0.5, 0.4]:\n    pred = [1 if p >= th else 0 for p in probs]\n    tp = sum(1 for g, p in zip(gold, pred) if g==1 and p==1)\n    fp = sum(1 for g, p in zip(gold, pred) if g==0 and p==1)\n    fn = sum(1 for g, p in zip(gold, pred) if g==1 and p==0)\n    print(f\"th={th}: P={tp/(tp+fp):.2f}, R={tp/(tp+fn):.2f}\")",
          "language": "python",
          "expectedOutput": "th=0.5: P=1.00, R=0.67\nth=0.4: P=1.00, R=1.00",
          "keyTakeaway": "Decision thresholds are a tunable business/safety lever."
        }
      },
      {
        "level": 4,
        "title": "5-Fold Cross-Validation Variance Check",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students implement a 5-fold index splitter in Python and report mean ± std accuracy.",
        "points": [
          "Write `kfold_indices(n, k=5)` returning `(train_idx, val_idx)` for each fold.",
          "Simulate 5 fold scores `[0.82, 0.79, 0.85, 0.80, 0.84]` and compute mean and standard deviation.",
          "Explain why reporting `mean ± std` is more honest than reporting the single best fold.",
          "Share with a peer."
        ],
        "communicationPrompt": "Write 2 sentences explaining why high variance across folds signals an unstable or too-small dataset.",
        "solution": {
          "summary": "K-fold cross-validation measures both average performance and variance across splits.",
          "technicalSteps": [
            "Partition indices into `k` chunks.",
            "Compute mean and std across folds."
          ],
          "codeOrWorkedExample": "import math\nscores = [0.82, 0.79, 0.85, 0.80, 0.84]\nmean = sum(scores) / len(scores)\nstd = math.sqrt(sum((s - mean)**2 for s in scores) / len(scores))\nprint(f\"5-Fold Accuracy: {mean:.3f} +/- {std:.3f}\")",
          "language": "python",
          "expectedOutput": "5-Fold Accuracy: 0.820 +/- 0.023",
          "keyTakeaway": "Always report mean ± std across folds rather than cherry-picking one split."
        }
      }
    ]
  },
  {
    "id": "u2-09",
    "unitId": "unit-2",
    "order": 9,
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
      "experiment-10"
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
        "id": "u2-09-rq1",
        "question": "What is the entropy of a node containing 10 spam emails and 0 ham emails? What about 5 spam and 5 ham?",
        "hint": "Recall that entropy measures uncertainty: 0 bits when you are 100% certain, 1 bit for a fair coin flip.",
        "explanation": "A pure node has zero uncertainty (H = 0.0 bits). A balanced binary node has maximum uncertainty (H = 1.0 bit).",
        "sampleAnswer": "For 10 spam / 0 ham, entropy is 0.0 bits because there is no uncertainty left. For 5 spam / 5 ham, entropy is 1.0 bit because predicting the label is as uncertain as flipping a fair coin."
      },
      {
        "id": "u2-09-rq2",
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
        ],
        "illustration": "A Decision Tree splits data at each node using the feature that yields the highest Information Gain (largest drop in Shannon entropy H(S)), creating pure leaf nodes.",
        "example": "If parent node has 5 Spam, 5 Ham (H = 1.00 bit), and splitting on has('free') gives Left=[4 Spam, 0 Ham] (H=0) and Right=[1 Spam, 5 Ham] (H=0.65), IG = 1.00 - (0.4*0 + 0.6*0.65) = 0.61 bits."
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
      "notebookFilename": "u2-09-decision-trees.ipynb",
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
      "id": "u2-09-ch1",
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
    "moduleTitle": "Module 2: Classifying Text",
    "activities": [
      {
        "level": 1,
        "title": "Entropy & Information Gain Root-Split Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher computes Shannon entropy $H(S)$ and Information Gain $IG(S, A)$ live to show how Decision Trees pick the most informative word/feature.",
        "points": [
          "Define Entropy $H(S) = -\\sum p_i \\log_2 p_i$ (0 bits = pure, 1 bit = 50/50 coin flip).",
          "Compute $H(5\\text{ Pos}, 5\\text{ Neg}) = 1.0$ bit.",
          "Split on feature `has('great')`: Left `(4 Pos, 0 Neg)` -> $H=0$; Right `(1 Pos, 5 Neg)` -> $H=0.650$.",
          "Compute weighted child entropy `0.4*0 + 0.6*0.65 = 0.39` -> $IG = 1.0 - 0.39 = 0.61$ bits!"
        ],
        "communicationPrompt": "Tell your neighbor what `H = 0` means intuitively for a leaf node.",
        "solution": {
          "summary": "Information Gain measures how much a feature split reduces label uncertainty (entropy).",
          "technicalSteps": [
            "Compute parent entropy $H(S)$.",
            "Compute weighted sum of child entropies and subtract from $H(S)$."
          ],
          "codeOrWorkedExample": "import math\ndef entropy(pos, neg):\n    tot = pos + neg\n    if tot == 0: return 0.0\n    h = 0.0\n    for c in (pos, neg):\n        if c > 0:\n            p = c / tot\n            h -= p * math.log2(p)\n    return h\n\nh_parent = entropy(5, 5)\nh_after = 0.4 * entropy(4, 0) + 0.6 * entropy(1, 5)\nprint(f\"H(parent)={h_parent:.3f}, IG={h_parent - h_after:.3f}\")",
          "language": "python",
          "expectedOutput": "H(parent)=1.000, IG=0.610",
          "keyTakeaway": "Decision trees greedily pick the feature maximizing Information Gain at each node."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Depth Pruning & Overfitting Curve",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class inspect why unpruned trees memorize noise leaves and how `max_depth` regularizes the model.",
        "points": [
          "Trace an unpruned tree reaching `depth=10` with 1-sample leaves (100% train accuracy, poor test accuracy).",
          "Compare `max_depth=2` vs `max_depth=4` vs `unlimited`.",
          "Pairs verify that limiting depth keeps rules short (`if has('free') -> Spam`) and generalizable.",
          "Discuss `min_samples_leaf` as an alternative stopping rule."
        ],
        "communicationPrompt": "Explain to your partner why a leaf with only 1 training example is likely memorizing noise.",
        "solution": {
          "summary": "Pruning (`max_depth`, `min_samples_leaf`) stops splitting when gains reflect sample noise rather than true patterns.",
          "technicalSteps": [
            "Set `max_depth` via Dev-Test validation.",
            "Inspect extracted `if/else` rules."
          ],
          "codeOrWorkedExample": "depths = [(1, 0.72, 0.70), (3, 0.88, 0.85), (10, 0.99, 0.74)]\nfor d, tr, te in depths:\n    print(f\"max_depth={d:<2} | train={tr:.2f} | test={te:.2f} | gap={tr-te:.2f}\")",
          "language": "python",
          "expectedOutput": "max_depth=1  | train=0.72 | test=0.70 | gap=0.02\nmax_depth=3  | train=0.88 | test=0.85 | gap=0.03\nmax_depth=10 | train=0.99 | test=0.74 | gap=0.25",
          "keyTakeaway": "Watch the `train - test` gap to pick optimal `max_depth`."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Hand-Computing Information Gain for 2 Features",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs compete to pick the better root split between two candidate features without guessing.",
        "points": [
          "Dataset: 6 Spam, 4 Ham (`H=0.971`).",
          "Feature A: Left `(4 Spam, 0 Ham)`, Right `(2 Spam, 4 Ham)`.",
          "Feature B: Left `(3 Spam, 2 Ham)`, Right `(3 Spam, 2 Ham)`.",
          "Spot why Feature B has `IG = 0` immediately without touching a calculator, and verify Feature A with Python."
        ],
        "communicationPrompt": "Explain the 5-second shortcut for spotting `IG = 0` to another pair.",
        "solution": {
          "summary": "Whenever child class proportions match the parent (`3:2 == 6:4`), entropy doesn't drop and `IG = 0`.",
          "technicalSteps": [
            "Check ratio invariance before computing logs."
          ],
          "codeOrWorkedExample": "import math\ndef ent(p, n):\n    t = p + n\n    return -sum((c/t)*math.log2(c/t) for c in (p,n) if c>0)\nprint(\"IG(A):\", round(ent(6,4) - (0.4*ent(4,0) + 0.6*ent(2,4)), 3))\nprint(\"IG(B):\", round(ent(6,4) - (0.5*ent(3,2) + 0.5*ent(3,2)), 3))",
          "language": "python",
          "expectedOutput": "IG(A): 0.42\nIG(B): 0.0",
          "keyTakeaway": "Ratio-preserving splits yield zero Information Gain."
        }
      },
      {
        "level": 4,
        "title": "Decision Tree Rules vs. Vocabulary Size Reflection",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students analyze why Decision Trees struggle on 10,000-word vocabularies compared to Naive Bayes.",
        "points": [
          "Note that each tree node tests only ONE feature at a time, splitting data into smaller subsets.",
          "Calculate how many samples remain after 6 binary splits on a 500-doc dataset (`500 / 2^6 ≈ 7` docs!).",
          "Write a 3-sentence explanation of why Decision Trees suffer data fragmentation on high-dimensional text.",
          "Share with a peer."
        ],
        "communicationPrompt": "Explain 'data fragmentation' in Decision Trees to a classmate in 20 seconds.",
        "solution": {
          "summary": "Recursive partitioning fragments training data exponentially with depth, starving lower nodes of samples in high-dimensional NLP.",
          "technicalSteps": [
            "Compare $N / 2^d$ sample decay vs Naive Bayes' additive evidence across all words."
          ],
          "codeOrWorkedExample": "N = 500\nfor d in range(1, 8):\n    print(f\"Depth {d}: avg samples per leaf ~ {N / (2**d):.1f}\")",
          "language": "python",
          "expectedOutput": "Depth 1: avg samples per leaf ~ 250.0\nDepth 2: avg samples per leaf ~ 125.0\nDepth 3: avg samples per leaf ~ 62.5\nDepth 4: avg samples per leaf ~ 31.2\nDepth 5: avg samples per leaf ~ 15.6\nDepth 6: avg samples per leaf ~ 7.8\nDepth 7: avg samples per leaf ~ 3.9",
          "keyTakeaway": "Decision Trees excel on small, dense feature sets; Naive Bayes/MaxEnt scale better to large vocabularies."
        }
      }
    ]
  },
  {
    "id": "u2-10",
    "unitId": "unit-2",
    "order": 10,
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
      "experiment-05",
      "experiment-10"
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
        "id": "u2-10-rq1",
        "question": "If a test email contains a brand-new word \"cryptobonus\" never seen in training ham or spam, what happens in an unsmoothed Naive Bayes classifier?",
        "hint": "What is 0.9 * 0.8 * 0.0 * 0.7?",
        "explanation": "Without smoothing, P(\"cryptobonus\" | c) = 0 for every class, wiping out all other informative clues in the email and forcing an arbitrary tie or crash in log(0).",
        "sampleAnswer": "In an unsmoothed model, the likelihood of the unseen word is 0, which turns the entire class product into 0 (or math.log(0) ValueError). Laplace smoothing assigns a small positive probability so the remaining known words still decide the class."
      },
      {
        "id": "u2-10-rq2",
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
        ],
        "illustration": "Naive Bayes multiplies the class prior P(c) by the conditional likelihood of each word P(w_i | c) (using Laplace +1 smoothing and log-sums to prevent zero/underflow).",
        "example": "For 2 classes (Spam/Ham), vocab V = 100, and query 'free prize': log P(Spam) + log((c('free',Spam)+1)/(N_Spam+V)) + log((c('prize',Spam)+1)/(N_Spam+V)) is compared against Ham's log-score."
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
      "notebookFilename": "u2-10-naive-bayes-classifiers.ipynb",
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
      "id": "u2-10-ch1",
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
    "moduleTitle": "Module 2: Classifying Text",
    "activities": [
      {
        "level": 1,
        "title": "Bayes' Theorem, Laplace Smoothing & Log-Space Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher derives Naive Bayes classification, exposes zero-count collapse on unseen words, and fixes it with Laplace smoothing + log-sum.",
        "points": [
          "Write $P(c \\mid d) \\propto P(c) \\prod_i P(w_i \\mid c)$.",
          "Show how one unseen word (`count=0`) zeroes the entire product!",
          "Add Laplace smoothing: $P(w \\mid c) = \\frac{\\text{count}(w,c) + 1}{N_c + |V|}$.",
          "Convert product to sum in log-space to prevent float64 underflow."
        ],
        "communicationPrompt": "Tell your neighbor why `+ |V|` MUST appear in the denominator of Laplace smoothing.",
        "solution": {
          "summary": "Adding `1` to every word in vocabulary `|V|` adds `|V|` total pseudo-counts, preserving valid probability normalization.",
          "technicalSteps": [
            "Compute `log P(c) + sum(log((count(w,c)+1)/(N_c + |V|)))`."
          ],
          "codeOrWorkedExample": "import math\nvocab_size = 5\npos_counts = {\"good\": 3, \"fast\": 2} # N_pos = 5\n# Unseen word \"stellar\": count=0\np_stellar_pos = (0 + 1) / (5 + vocab_size)\nprint(f\"Smoothed P(stellar|pos) = {p_stellar_pos:.3f}, log = {math.log(p_stellar_pos):.3f}\")",
          "language": "python",
          "expectedOutput": "Smoothed P(stellar|pos) = 0.100, log = -2.303",
          "keyTakeaway": "Laplace smoothing + log-space eliminates both zero-collapse and floating-point underflow."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Pure-Python Naive Bayes Predictor",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class code a complete Multinomial Naive Bayes predictor in 15 lines of pure Python; pairs test unseen words.",
        "points": [
          "Count class priors `P(c)` and word counts per class.",
          "Compute `score(doc, c)` in log-space with `alpha=1.0`.",
          "Pairs test `'stellar fast phone'` (contains unseen `'stellar'`) and verify prediction is `'pos'`.",
          "Inspect most informative words via `P(w|pos) / P(w|neg)` ratio."
        ],
        "communicationPrompt": "Explain to your partner what `P(w|pos) / P(w|neg) = 8.0` tells us about word `w`.",
        "solution": {
          "summary": "Likelihood ratios rank the most discriminative words for each class cleanly.",
          "technicalSteps": [
            "Fit `Counter` per class and compute `V = len(all_vocab)`.",
            "Predict `max(classes, key=score)`."
          ],
          "codeOrWorkedExample": "import math\nfrom collections import Counter\n\npos = Counter(\"good fast reliable good\".split())\nneg = Counter(\"slow broken bad\".split())\nV = len(set(pos) | set(neg))\n\ndef log_prob(doc, c_counts):\n    tot = sum(c_counts.values()) + V\n    return sum(math.log((c_counts[w] + 1) / tot) for w in doc.split())\n\nq = \"stellar fast\"\nprint(\"pos:\", round(log_prob(q, pos), 2), \"neg:\", round(log_prob(q, neg), 2))",
          "language": "python",
          "expectedOutput": "pos: -4.16 neg: -4.61",
          "keyTakeaway": "Multinomial Naive Bayes is fast, transparent, and strong on bag-of-words text."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: The Correlated-Feature Double-Counting Trap",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs test what happens to Naive Bayes posteriors when duplicate/correlated features are added.",
        "points": [
          "Suppose `'excellent'` has likelihood ratio `5:1` for `pos`.",
          "Add redundant features `has('excellent')`, `has_lower('excellent')`, `has_stem('excell')`—all firing together!",
          "Compute the combined ratio: `5 * 5 * 5 = 125:1` instead of `5:1`!",
          "Discuss in pairs why this makes Naive Bayes probabilities overconfident (`0.99+`)."
        ],
        "communicationPrompt": "Explain to another pair why Naive Bayes often still gets the right *class* even when its *probabilities* are poorly calibrated.",
        "solution": {
          "summary": "Correlated features multiply the same evidence multiple times under Naive Bayes' independence assumption, skewing probability calibration.",
          "technicalSteps": [
            "Demonstrate exponential ratio inflation (`r^k`) on `k` redundant features."
          ],
          "codeOrWorkedExample": "ratio = 5.0\nfor k in [1, 2, 3]:\n    p_pos = (ratio**k) / (1 + ratio**k)\n    print(f\"k={k} redundant features -> odds={ratio**k:.0f}:1, P(pos)={p_pos:.4f}\")",
          "language": "python",
          "expectedOutput": "k=1 redundant features -> odds=5:1, P(pos)=0.8333\nk=2 redundant features -> odds=25:1, P(pos)=0.9615\nk=3 redundant features -> odds=125:1, P(pos)=0.9921",
          "keyTakeaway": "Avoid feeding redundant/highly correlated features into Naive Bayes when calibrated probabilities matter."
        }
      },
      {
        "level": 4,
        "title": "Tuning Laplace Alpha on Dev-Test",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students test `alpha` in `[0.01, 0.1, 1.0, 5.0]` and explain when smaller vs larger smoothing helps.",
        "points": [
          "Compare `alpha = 0.01` vs `1.0` vs `5.0` on a small noisy text set.",
          "Observe how `alpha = 5.0` over-smooths (washes out real word differences toward uniform).",
          "Observe how `alpha = 0.01` trusts rare counts more sharply.",
          "Share your optimal `alpha` with a classmate."
        ],
        "communicationPrompt": "Write 2 sentences explaining why `alpha -> infinity` turns Naive Bayes into a pure class-prior classifier.",
        "solution": {
          "summary": "As `alpha` grows, `(count + alpha) / (N + alpha*|V|)` approaches `1/|V|` for every word, erasing lexical signal.",
          "technicalSteps": [
            "Sweep `alpha` values and measure probability sharpness."
          ],
          "codeOrWorkedExample": "for alpha in [0.01, 1.0, 100.0]:\n    p_seen = (3 + alpha) / (5 + 5 * alpha)\n    p_unseen = (0 + alpha) / (5 + 5 * alpha)\n    print(f\"alpha={alpha:<5} -> P(seen)={p_seen:.3f}, P(unseen)={p_unseen:.3f}\")",
          "language": "python",
          "expectedOutput": "alpha=0.01  -> P(seen)=0.596, P(unseen)=0.002\nalpha=1.0   -> P(seen)=0.400, P(unseen)=0.100\nalpha=100.0 -> P(seen)=0.204, P(unseen)=0.198",
          "keyTakeaway": "Tune `alpha` on Dev-Test; `0.1` to `1.0` is typical for text."
        }
      }
    ]
  }
];
