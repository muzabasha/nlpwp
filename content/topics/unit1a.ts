import type { TopicContent } from '@/types/nlp';

export const unit1ATopics: TopicContent[] = [
  {
    id: 'u1-01',
    unitId: 'unit-1',
    order: 1,
    slug: 'computing-with-language',
    title: 'Computing with Language',
    subtitle: 'Foundations of Natural Language Processing, human language levels, and the NLP workflow',
    track: 'python',
    estimatedMinutes: 30,
    coMapping: ['CO1'],
    bloomLevel: 'Remember',
    learningObjectives: [
      'Define Natural Language Processing (NLP) and distinguish natural languages from formal programming languages.',
      'Identify the core linguistic levels of language analysis: phonology, morphology, syntax, semantics, and pragmatics.',
      'Explain why human language is inherently ambiguous, context-dependent, and evolving.',
      'Set up an offline-safe Python workspace for inspecting raw text and executing basic linguistic operations.',
    ],
    analogy: {
      title: 'The Universal Translator at an Airport',
      everydayExample:
        'When a traveler speaks at an international airport counter, the clerk listens for sounds, splits them into words, understands the grammar, interprets the literal meaning, and reads the social intent—whether the traveler is asking for directions, complaining about a delay, or joking.',
      nlpMapping:
        'Computing with language mirrors those same layers in software. Raw characters become tokens, tokens carry morphological and syntactic roles, meaning is mapped to structured representations, and context resolves intent.',
      keyTakeaway:
        'Language is not just a string of characters; it is a layered system where computer science and linguistics meet.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'Human language is the primary medium through which people record knowledge, collaborate, ask questions, and express intent. Natural Language Processing (NLP) is the interdisciplinary field at the intersection of computer science, artificial intelligence, and linguistics that teaches computers to analyze, represent, understand, and generate human language. Unlike programming languages such as Python or Java—which are designed to be unambiguous and parsed by strict compilers—natural languages evolve organically, tolerate ambiguity, rely heavily on shared context, and contain idioms, sarcasm, and implicit meaning. Chapter 1 of Bird, Klein & Loper introduces this foundational mindset: before building sophisticated classifiers or large language models, we must first learn to treat text systematically as computable data.',
      keyPoints: [
        'NLP bridges linguistics (structure and meaning of language) and computer science (algorithms, data structures, and statistics).',
        'Formal languages (Python, SQL) have exact syntax and single interpretations; natural languages are ambiguous and context-sensitive.',
        'Linguistic analysis spans multiple levels: phonology/orthography, morphology, syntax, semantics, and pragmatics/discourse.',
        'Early NLP relied heavily on handcrafted grammar rules; modern NLP combines linguistic insight with statistical and neural models.',
        'Computing with language enables both Natural Language Understanding (NLU) and Natural Language Generation (NLG).',
      ],
      terminology: [
        {
          term: 'Natural Language Processing (NLP)',
          definition:
            'A subfield of AI and computational linguistics focused on enabling computers to read, interpret, manipulate, and produce human language.',
        },
        {
          term: 'Natural Language',
          definition:
            'A language spoken or written naturally by humans for everyday communication (e.g., English, Hindi, Tamil, Spanish), as opposed to artificial coding languages.',
        },
        {
          term: 'Computational Linguistics',
          definition:
            'The scientific study of language using computational models and algorithms to test linguistic theories and build language tools.',
        },
        {
          term: 'Ambiguity',
          definition:
            'The property of a word, phrase, or sentence having more than one valid interpretation (lexical, syntactic, semantic, or pragmatic).',
        },
        {
          term: 'NLU vs NLG',
          definition:
            'NLU (Understanding) maps unstructured text to structured meaning or intent; NLG (Generation) maps structured data or context back into fluent text.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Over 80% of real-world organizational data—emails, medical notes, legal contracts, customer reviews, chat transcripts, and research papers—exists as unstructured text. Without NLP, software can store and search those strings literally, but cannot reason about topics, urgency, sentiment, or entities.',
      realWorldHook:
        'Every time your phone autocorrects a typo, filters a spam email, translates a street sign, or summarizes a long meeting transcript, an NLP pipeline is computing with language in real time.',
      careerRelevance:
        'Foundational NLP concepts underpin roles in ML engineering, search and information retrieval, conversational AI, data science, and LLM application development. Even when calling modern foundation models, understanding linguistic levels helps you evaluate errors and design reliable pipelines.',
    },
    problemStatement: {
      statement:
        'Design a lightweight introductory Python inspection script that takes arbitrary natural language sentences, verifies the computing environment offline, and breaks raw text into observable character, word, and sentence units to illustrate how software begins analyzing human language.',
      inputs:
        'A small collection of English sentences representing different intents, punctuation patterns, and potential lexical ambiguities.',
      expectedOutput:
        'Environment verification output plus structured counts of characters, words, sentences, and detected ambiguity examples across the sample corpus.',
      keyChallenges: [
        'Handling variations in capitalization, punctuation, and whitespace without losing meaningful boundaries.',
        'Recognizing that word counts alone cannot capture tone, sarcasm, or multi-meaning words such as "bank" or "bat".',
        'Ensuring introductory scripts run reliably even when external NLP downloads or internet access are unavailable.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-01-rq1',
        question:
          'Why can a Python interpreter parse `x = 2 + 3` effortlessly, yet a computer struggles with the English sentence "I saw the man with the telescope"?',
        hint: 'Consider how many valid ways you can attach the phrase "with the telescope".',
        explanation:
          'Formal programming languages are deliberately engineered with unambiguous grammars. Natural language permits structural (syntactic) ambiguity: "with the telescope" can modify either "saw" (the speaker used a telescope) or "the man" (the man was holding a telescope).',
        sampleAnswer:
          'Python follows a strict context-free grammar where every valid expression has exactly one parse tree. In "I saw the man with the telescope," the prepositional phrase can attach to either the verb or the noun, requiring real-world context to choose the intended meaning.',
      },
      {
        id: 'u1-01-rq2',
        question:
          'At which linguistic level does the difference between "unhappy" and "happy" live versus the difference between "Can you pass the salt?" (a question vs. a polite request)?',
        hint: 'Think about word formation inside a single word versus social intent in context.',
        explanation:
          'Linguistics separates word-internal structure (morphology) from speaker intent in real-world conversation (pragmatics). Identifying the right layer helps engineers pick the right tool.',
        sampleAnswer:
          'Adding the prefix "un-" to change "happy" to "unhappy" is a morphological phenomenon. Recognizing that "Can you pass the salt?" is a polite request rather than a literal yes/no question about ability is a pragmatic phenomenon.',
      },
      {
        id: 'u1-01-rq3',
        question:
          'Give one example where a simple keyword counter would completely misunderstand a product review.',
        hint: 'Think about negation, contrast, or sarcasm.',
        explanation:
          'Word-level matching ignores syntax and discourse cues. Words like "not", "barely", or sarcastic praise invert the surface polarity of keywords.',
        sampleAnswer:
          'In the review "I expected this phone to be great, fast, and reliable, but it is not any of those things," a keyword counter sees three positive words ("great", "fast", "reliable") and wrongly classifies a negative review as positive.',
      },
    ],
    methodology: {
      overview:
        'Computing with language begins by treating text as an inspectable sequence of units and progressively lifting it through higher layers of abstraction. In this foundational workflow, we move from raw strings to normalized characters, sentences, word tokens, and qualitative linguistic annotations.',
      algorithmSteps: [
        'Accept raw natural language text as a Python string (Unicode UTF-8) from user input or a local file.',
        'Inspect raw surface properties such as character length, line breaks, and punctuation symbols.',
        'Segment the raw string into sentence-level units using boundary cues (periods, question marks, exclamation points).',
        'Split each sentence into word-like tokens and normalize case when performing case-insensitive inspection.',
        'Check tokens against a small dictionary of polysemous (multi-meaning) words or simple linguistic patterns.',
        'Report structured summary statistics alongside qualitative observations about ambiguity and context.',
      ],
      mathRepresentation: {
        formula: '\\text{Text} \\xrightarrow{f_{\\text{seg}}} \\{s_1, \\dots, s_m\\} \\xrightarrow{f_{\\text{tok}}} \\{w_1, \\dots, w_n\\}',
        explanation:
          'Every NLP pipeline begins by transforming an unstructured character string into discrete, countable mathematical objects—first sentences and then word tokens—so that algorithms can compute statistics or predict labels.',
        variables: [
          { symbol: '\\text{Text}', meaning: 'Raw input string composed of Unicode characters.' },
          { symbol: 'f_{\\text{seg}}', meaning: 'Sentence segmentation function that detects sentence boundaries.' },
          { symbol: 'f_{\\text{tok}}', meaning: 'Tokenization function that divides text into discrete tokens.' },
          { symbol: 'm, n', meaning: 'Total counts of sentences and tokens extracted from the text.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Raw Ingestion',
          input: '"NLP turns text into insight! Can machines read context?"',
          operation: 'Store as UTF-8 string; measure len(text)',
          output: '56 characters across 1 raw string',
        },
        {
          stage: '2. Sentence Segmentation',
          input: 'Raw string with terminal punctuation',
          operation: 'Split on sentence-ending markers (!, ?, .)',
          output: '2 sentences',
        },
        {
          stage: '3. Tokenization',
          input: 'Each segmented sentence',
          operation: 'Extract alphabetic/numeric word tokens',
          output: '9 word tokens (["NLP", "turns", ..., "context"])',
        },
        {
          stage: '4. Linguistic Inspection',
          input: 'Token list and sample ambiguity lexicon',
          operation: 'Count unique lowercased words & flag cues',
          output: '9 unique words; interrogative sentence detected',
        },
      ],
      diagram: {
        title: 'The Linguistic Stack in Natural Language Processing',
        caption:
          'NLP applications climb from raw signals (sounds or characters) up to real-world intent and conversation context.',
        type: 'architecture',
        nodes: [
          { id: 'l1', label: 'Phonology / Orthography', sublabel: 'Sounds, spelling, characters' },
          { id: 'l2', label: 'Morphology', sublabel: 'Roots, prefixes, suffixes' },
          { id: 'l3', label: 'Syntax', sublabel: 'Grammar & sentence structure' },
          { id: 'l4', label: 'Semantics', sublabel: 'Literal word & sentence meaning', highlight: true },
          { id: 'l5', label: 'Pragmatics & Discourse', sublabel: 'Context, intent, sarcasm', highlight: true },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Search & Information Retrieval',
        application:
          'Understanding user queries beyond exact substring matching to retrieve relevant web pages, documents, and code.',
        impact:
          'Returns accurate answers even when queries use synonyms, abbreviations, or conversational phrasing.',
      },
      {
        domain: 'Healthcare Documentation',
        application:
          'Extracting symptoms, dosages, and diagnoses from unstructured physician notes and discharge summaries.',
        impact:
          'Reduces manual charting overhead and helps clinicians surface critical patient history faster.',
      },
      {
        domain: 'Customer Support & Triage',
        application:
          'Classifying incoming tickets by urgency, product area, and sentiment before routing to specialists.',
        impact:
          'Cuts first-response time and ensures high-priority outages receive immediate human attention.',
      },
      {
        domain: 'Accessibility & Machine Translation',
        application:
          'Live captioning, screen readers, and cross-lingual translation across hundreds of spoken and written languages.',
        impact:
          'Breaks language and sensory barriers in education, travel, and digital workplaces.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-01-computing-with-language.ipynb',
      primaryLanguage: 'python',
      overview:
        'This offline-safe Colab notebook verifies your Python environment, demonstrates the difference between formal code strings and natural language text, inspects raw characters and sentences, checks linguistic levels, and highlights classic ambiguity examples.',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Check & Offline-Safe Imports',
          language: 'python',
          code: `import sys
import re
from collections import Counter

# Optional NLTK check (safe even when offline)
try:
    import nltk
    NLTK_VERSION = nltk.__version__
except ImportError:
    nltk = None
    NLTK_VERSION = "Not installed (using stdlib fallback)"

print("Python version :", sys.version.split()[0])
print("NLTK status    :", NLTK_VERSION)`,
          explanation:
            'Checks the Python runtime and detects whether NLTK is installed. All remaining cells use standard library tools so they run reliably in any offline lab or fresh Colab session.',
          expectedOutput: `Python version : 3.11.x
NLTK status    : 3.8.1`,
        },
        {
          cellNumber: 2,
          title: 'Define a Mini Natural Language Sample Corpus',
          language: 'python',
          code: `samples = [
    "Natural language processing helps computers read human text.",
    "I saw the man with the telescope near the river bank.",
    "Can you pass the salt? It is right beside your laptop.",
    "This movie was not bad at all; in fact, it was remarkably good!"
]

for idx, line in enumerate(samples, start=1):
    print(f"[{idx}] ({len(line):2d} chars) {line}")`,
          explanation:
            'Stores four short sentences that illustrate distinct linguistic properties: a declarative statement, syntactic/lexical ambiguity, a pragmatic polite request, and negation.',
          expectedOutput: `[1] (60 chars) Natural language processing helps computers read human text.
[2] (53 chars) I saw the man with the telescope near the river bank.
[3] (52 chars) Can you pass the salt? It is right beside your laptop.
[4] (64 chars) This movie was not bad at all; in fact, it was remarkably good!`,
        },
        {
          cellNumber: 3,
          title: 'Formal vs Natural Language Comparison',
          language: 'python',
          code: `code_snippet = "12 + 8 * 2"
natural_sentence = "Add twelve to the product of eight and two."

print("Formal expression :", code_snippet)
print("Evaluated value   :", eval(code_snippet))
print("Natural sentence  :", natural_sentence)
print("Direct eval works?: No — natural text requires NLP parsing first.")`,
          explanation:
            'Contrasts a strict programming expression that Python evaluates directly with its natural language paraphrase, illustrating why NLP needs dedicated parsing and understanding layers.',
          expectedOutput: `Formal expression : 12 + 8 * 2
Evaluated value   : 28
Natural sentence  : Add twelve to the product of eight and two.
Direct eval works?: No — natural text requires NLP parsing first.`,
        },
        {
          cellNumber: 4,
          title: 'Segment Raw Text into Sentences',
          language: 'python',
          code: `combined_text = " ".join(samples)

def split_sentences(text):
    return [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text) if s.strip()]

sentences = split_sentences(combined_text)
print(f"Total sentences detected: {len(sentences)}")
for i, s in enumerate(sentences, start=1):
    print(f"  S{i}: {s}")`,
          explanation:
            'Joins the sample corpus into a single paragraph and segments it into individual sentences using a simple regular expression lookbehind on sentence-ending punctuation.',
          expectedOutput: `Total sentences detected: 5
  S1: Natural language processing helps computers read human text.
  S2: I saw the man with the telescope near the river bank.
  S3: Can you pass the salt?
  S4: It is right beside your laptop.
  S5: This movie was not bad at all; in fact, it was remarkably good!`,
        },
        {
          cellNumber: 5,
          title: 'Tokenize Sentences into Words & Count Characters',
          language: 'python',
          code: `def tokenize_words(text):
    return re.findall(r"[A-Za-z]+", text)

all_tokens = tokenize_words(combined_text)
unique_lower = {w.lower() for w in all_tokens}

print("Total characters  :", len(combined_text))
print("Total word tokens :", len(all_tokens))
print("Unique words      :", len(unique_lower))
print("First 12 tokens   :", all_tokens[:12])`,
          explanation:
            'Extracts alphabetic word tokens from the combined text and compares raw character count, total token count, and lowercased vocabulary size.',
          expectedOutput: `Total characters  : 232
Total word tokens : 44
Unique words      : 37
First 12 tokens   : ['Natural', 'language', 'processing', 'helps', 'computers', 'read', 'human', 'text', 'I', 'saw', 'the', 'man']`,
        },
        {
          cellNumber: 6,
          title: 'Flag Surface Cues for Linguistic Ambiguity',
          language: 'python',
          code: `ambiguous_lexicon = {
    "bank": ["financial institution", "edge of a river"],
    "saw": ["past tense of see", "cutting tool"],
    "light": ["not heavy", "illumination"],
    "bat": ["flying mammal", "sports equipment"],
}

found = {}
for word in all_tokens:
    low = word.lower()
    if low in ambiguous_lexicon:
        found[low] = ambiguous_lexicon[low]

for term, senses in found.items():
    print(f"Ambiguous word '{term}': possible senses -> {senses}")`,
          explanation:
            'Demonstrates lexical ambiguity by flagging words in the text that carry multiple dictionary senses depending on context.',
          expectedOutput: `Ambiguous word 'saw': possible senses -> ['past tense of see', 'cutting tool']
Ambiguous word 'bank': possible senses -> ['financial institution', 'edge of a river']`,
        },
        {
          cellNumber: 7,
          title: 'Inspect Negation & Punctuation Signals',
          language: 'python',
          code: `negation_cues = {"not", "no", "never", "neither", "bad"}

for i, s in enumerate(sentences, start=1):
    words = [w.lower() for w in tokenize_words(s)]
    has_question = s.endswith("?")
    has_exclaim = s.endswith("!")
    neg_hits = [w for w in words if w in negation_cues]
    print(f"S{i}: words={len(words):2d} | question={str(has_question):5s} | exclaim={str(has_exclaim):5s} | cues={neg_hits}")`,
          explanation:
            'Highlights simple surface clues—question marks, exclamation points, and negation words—that foreshadow why later NLP units study syntax, sentiment, and pragmatics.',
          expectedOutput: `S1: words= 8 | question=False | exclaim=False | cues=[]
S2: words=11 | question=False | exclaim=False | cues=[]
S3: words= 5 | question=True  | exclaim=False | cues=[]
S4: words= 6 | question=False | exclaim=False | cues=[]
S5: words=14 | question=False | exclaim=True  | cues=['not', 'bad']`,
        },
        {
          cellNumber: 8,
          title: 'Generate a Compact Linguistic Summary Report',
          language: 'python',
          code: `freq = Counter(w.lower() for w in all_tokens)
avg_words_per_sent = len(all_tokens) / len(sentences)

print("=== Introductory NLP Text Profile ===")
print(f"Sentences            : {len(sentences)}")
print(f"Word tokens          : {len(all_tokens)}")
print(f"Vocabulary (unique)  : {len(freq)}")
print(f"Avg words / sentence : {avg_words_per_sent:.2f}")
print("Most common words    :", freq.most_common(5))`,
          explanation:
            'Combines the previous steps into a compact report—a miniature preview of corpus profiling that we will formalize throughout Unit 1.',
          expectedOutput: `=== Introductory NLP Text Profile ===
Sentences            : 5
Word tokens          : 44
Vocabulary (unique)  : 37
Avg words / sentence : 8.80
Most common words    : [('the', 3), ('it', 2), ('is', 2), ('was', 2), ('natural', 1)]`,
        },
      ],
    },
    challenge: {
      id: 'u1-01-challenge',
      title: 'Ambiguity & Sentence-Type Inspector',
      problem:
        'Write a Python function `inspect_text(text)` that splits a paragraph into sentences, classifies each sentence as Declarative (`.`), Interrogative (`?`), or Exclamatory (`!`), and flags any word belonging to a user-provided ambiguity lexicon.',
      input:
        'A multi-sentence string plus a dictionary mapping ambiguous lowercase words to their possible meanings.',
      expectedOutput:
        'A list of dictionaries, one per sentence, containing the sentence text, its punctuation type, word count, and any flagged ambiguous words.',
      constraints: [
        'Use only Python standard library modules (e.g., `re`).',
        'Handle mixed capitalization when matching words against the ambiguity lexicon.',
        'Ignore empty strings produced by trailing whitespace.',
      ],
      hints: [
        'Use `re.split(r"(?<=[.!?])\\s+", text.strip())` to preserve terminal punctuation at the end of each sentence.',
        'Inspect `sentence[-1]` after stripping whitespace to determine sentence type.',
        'Convert each extracted word to lowercase before checking membership in the lexicon.',
      ],
      evaluationCriteria: [
        'Correctly segments sentences without dropping terminal punctuation.',
        'Accurately classifies declarative, interrogative, and exclamatory sentences.',
        'Case-insensitively detects ambiguous words without duplicates inside a single sentence.',
      ],
      sampleSolution: `import re

def inspect_text(text, lexicon):
    sentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text.strip()) if s.strip()]
    results = []
    for sent in sentences:
        if sent.endswith("?"):
            kind = "Interrogative"
        elif sent.endswith("!"):
            kind = "Exclamatory"
        else:
            kind = "Declarative"
        words = [w.lower() for w in re.findall(r"[A-Za-z]+", sent)]
        flagged = sorted({w for w in words if w in lexicon})
        results.append({
            "sentence": sent,
            "type": kind,
            "word_count": len(words),
            "ambiguous_words": flagged,
        })
    return results

sample = "Did you see the bat? It flew near the river bank! That was a light breeze."
lex = {"bat": ["animal", "sports gear"], "bank": ["river edge", "finance"], "light": ["gentle", "bright"]}
for row in inspect_text(sample, lex):
    print(row)`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'What makes a sentence "easy" for a human to understand in milliseconds yet surprisingly difficult for a computer program to process reliably?',
      pairGuidance:
        'With a partner, each write one short everyday sentence containing slang, an idiom, or an ambiguous word. Swap sentences and list every piece of hidden real-world knowledge a program would need to interpret your partner’s sentence correctly.',
      sampleResponses: [
        {
          persona: 'Computer Science Student',
          response:
            'Humans constantly rely on shared background knowledge—like knowing that a river bank holds water while a commercial bank holds money—without noticing they are doing disambiguation.',
        },
        {
          persona: 'Linguistics Enthusiast',
          response:
            'Tone and pragmatics carry huge meaning. A flat "Sure, that is great" means something very different when spoken enthusiastically versus sighed after a software crash.',
        },
      ],
    },
  },
  {
    id: 'u1-02',
    unitId: 'unit-1',
    order: 2,
    slug: 'texts-and-words',
    title: 'Texts and Words',
    subtitle: 'Searching text with concordance, similar words, dispersion, tokens, types, and lexical diversity',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO1'],
    bloomLevel: 'Understand',
    learningObjectives: [
      'Explore text in context using concordance views, similar-context words, and common contexts.',
      'Differentiate between word tokens, word types, and punctuation tokens in a text.',
      'Compute vocabulary size, word percentages, and lexical diversity (Type-Token Ratio).',
      'Visualize where specific terms appear across a document using a lexical dispersion plot or offset chart.',
    ],
    analogy: {
      title: 'A Concordance as a Glass Window Around Every Keyword',
      everydayExample:
        'When you press Ctrl+F in a long PDF, jumping to one match at a time hides the bigger picture. Imagine instead seeing every occurrence stacked vertically in one table, with the keyword lined up down the center and its neighboring words on the left and right.',
      nlpMapping:
        'That stacked view is a concordance (Keyword-in-Context, or KWIC). Paired with counts of total tokens versus unique types, it lets you inspect both how a word is used and how rich a text’s vocabulary is.',
      keyTakeaway:
        'Seeing a word in its surrounding context reveals patterns that raw frequency counts alone never show.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'Once a text is loaded into Python (or wrapped inside NLTK’s `Text` object), the first task of a computational linguist is exploration. Bird, Klein & Loper Chapter 1.2–1.4 introduce classic corpus-inspection tools: `concordance()` shows every occurrence of a word in context; `similar()` identifies other words that appear in the same surrounding environments; `common_contexts()` reveals the exact frames shared by two words; and `dispersion_plot()` maps where keywords cluster across the timeline of a text. Alongside these qualitative views, quantitative basics—counting tokens, unique word types, vocabulary size, and lexical diversity—turn raw prose into measurable profiles.',
      keyPoints: [
        'A concordance (KWIC) aligns every occurrence of a target word with fixed left and right context windows.',
        'Distributional intuition: words that occur in similar surrounding contexts (e.g., "monstrous" and "contemptible") tend to share grammatical or stylistic roles.',
        'A token is every occurrence of a word or symbol in a text; a type is a distinct entry in the vocabulary (unique token).',
        'Lexical diversity measures vocabulary richness as `len(set(tokens)) / len(tokens)` (Type-Token Ratio, or TTR).',
        'Because `set(text)` is case-sensitive by default, lowercasing before counting types prevents "The" and "the" from being double-counted.',
      ],
      terminology: [
        {
          term: 'Concordance (KWIC)',
          definition:
            'A Keyword-in-Context display showing every occurrence of a word along with a window of surrounding words on both sides.',
        },
        {
          term: 'Token',
          definition:
            'An individual occurrence of a sequence of characters grouped together as a useful semantic unit (including repeats).',
        },
        {
          term: 'Type (Vocabulary Item)',
          definition:
            'A unique word form appearing in a text; multiple tokens of "the" count as a single type.',
        },
        {
          term: 'Lexical Diversity (TTR)',
          definition:
            'The ratio of unique word types to total word tokens in a text, indicating how varied the vocabulary is.',
        },
        {
          term: 'Lexical Dispersion',
          definition:
            'The positional distribution of selected words from the start (offset 0) to the end of a document or corpus.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Before labeling sentiment, classifying topics, or training embeddings, practitioners inspect real examples in context. A single word might shift meaning across chapters, or a document might look long simply because a boilerplate phrase repeats hundreds of times.',
      realWorldHook:
        'Digital humanities scholars trace how political speeches shift focus from "economy" to "security" across decades using dispersion plots, while legal reviewers rely on KWIC concordances to audit every clause mentioning "liability" or "indemnify."',
      careerRelevance:
        'Distributional exploration—learning meaning from surrounding context—is the conceptual ancestor of Word2Vec, GloVe, and modern Transformer embeddings. Mastering tokens vs. types also directly explains LLM token counts and context-window budgets.',
    },
    problemStatement: {
      statement:
        'Build an offline-safe Python text exploration module that replicates NLTK’s core inspection operations—concordance search, distributional similarity by surrounding frame, positional dispersion offsets, and token/type lexical diversity metrics—on a sample narrative text.',
      inputs:
        'A tokenized sample text (a literary excerpt or speech) plus a list of query keywords to inspect.',
      expectedOutput:
        'Aligned KWIC concordance lines, a ranked list of words sharing left/right contexts, token/type/diversity metrics, and positional offset maps for the queried keywords.',
      keyChallenges: [
        'Preserving original word order when computing left/right context windows and positional offsets.',
        'Normalizing case cleanly so capitalized sentence-initial words merge with their lowercase counterparts when computing types.',
        'Understanding that raw Type-Token Ratio decreases naturally as document length increases.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-02-rq1',
        question:
          'If a document has 100 tokens and 60 unique types, while a 10,000-token novel has 2,000 unique types, does the shorter document definitely have a "richer" vocabulary?',
        hint: 'Think about how often function words like "the", "and", and "of" repeat as a text gets longer.',
        explanation:
          'Raw Type-Token Ratio (TTR) is sensitive to text length. Short texts have artificially high TTR because words have fewer opportunities to repeat; long texts inevitably reuse function words heavily.',
        sampleAnswer:
          'Not necessarily. The 100-token snippet has a TTR of 0.60 and the novel has 0.20, largely because longer texts reuse common words far more often. Fair comparisons should sample equal-length chunks from each text.',
      },
      {
        id: 'u1-02-rq2',
        question:
          'How does looking at the word immediately before and after a blank (`the ___ river`) help you predict what words could fill it?',
        hint: 'Consider both grammar (part of speech) and meaning.',
        explanation:
          'Surrounding context constrains both syntactic category (usually an adjective before a noun) and semantic compatibility (words that describe rivers like "wide", "deep", or "calm").',
        sampleAnswer:
          'The frame "the ___ river" strongly expects an adjective describing a physical trait of water, such as "wide", "calm", or "winding". This same distributional principle powers NLTK’s similar() method and modern language models.',
      },
      {
        id: 'u1-02-rq3',
        question:
          'Why should we be careful whether punctuation marks like commas and periods are kept inside `text` when computing `len(set(text))`?',
        hint: 'Ask whether "." and "," should count as vocabulary words.',
        explanation:
          'NLTK tokenizers return punctuation as separate tokens. Counting them inflates both token count and vocabulary size, altering lexical diversity slightly.',
        sampleAnswer:
          'Punctuation tokens inflate both `len(text)` and `len(set(text))`. Filtering to alphabetic tokens with `w.isalpha()` ensures our vocabulary statistics describe actual words.',
      },
    ],
    methodology: {
      overview:
        'Exploratory text analysis combines qualitative context views (concordance, shared contexts) with quantitative summaries (tokens, types, percentage share, lexical diversity, and positional offsets). Each view operates on the ordered token sequence extracted from raw text.',
      algorithmSteps: [
        'Tokenize the input text into an ordered list of tokens while preserving positional indices.',
        'Build a normalized (lowercased, alphabetic) view of the tokens for fair vocabulary counting.',
        'For concordance(target, width), locate every index `i` where `tokens[i].lower() == target.lower()` and slice `[i-width : i]` and `[i+1 : i+1+width]`.',
        'For distributional similarity, record the `(prev_word, next_word)` context frames around each word and find other words appearing in those same frames.',
        'Compute token count `N`, type count `|V|`, lexical diversity `|V|/N`, and percentage share `100 * count(w) / N`.',
        'Collect every token index where each target word occurs to inspect its lexical dispersion from start to end.',
      ],
      mathRepresentation: {
        formula: '\\mathrm{LD} = \\frac{|V|}{N}, \\qquad P(w) = 100 \\times \\frac{\\mathrm{count}(w)}{N}',
        explanation:
          'Lexical diversity expresses the fraction of tokens that are unique types (bounded between 1/N and 1). Word percentage expresses how much of the entire document a single word accounts for.',
        variables: [
          { symbol: 'N', meaning: 'Total number of tokens in the text.' },
          { symbol: '|V|', meaning: 'Number of unique word types (size of the vocabulary set).' },
          { symbol: '\\mathrm{LD}', meaning: 'Lexical diversity (Type-Token Ratio).' },
          { symbol: 'P(w)', meaning: 'Percentage share of word w across all tokens in the text.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Tokenization',
          input: '"The calm river flowed past the wide river bank."',
          operation: 'Extract lowercase alphabetic words',
          output: '["the", "calm", "river", "flowed", "past", "the", "wide", "river", "bank"]',
        },
        {
          stage: '2. Concordance (KWIC)',
          input: 'Target = "river", window = 2',
          operation: 'Slice left/right context at indices 2 and 7',
          output: '"the calm | river | flowed past"; "the wide | river | bank"',
        },
        {
          stage: '3. Vocabulary Metrics',
          input: '9 tokens',
          operation: 'Compute set size, LD, and share of "river"',
          output: 'N=9, |V|=7, LD=0.78, "river"=22.2%',
        },
        {
          stage: '4. Dispersion',
          input: 'Target = "river"',
          operation: 'Record token positions matching "river"',
          output: 'Offsets: [2, 7]',
        },
      ],
      diagram: {
        title: 'Tokens vs Types vs Context Windows',
        caption:
          'Every word occurrence is a token with a position; deduplicating yields types; slicing around a position yields a KWIC concordance window.',
        type: 'table',
        tableHeaders: ['Concept', 'Python Expression', 'Includes Repeats?', 'Primary Insight'],
        tableRows: [
          ['Tokens', 'len(tokens)', 'Yes', 'Document length & reading volume'],
          ['Types (Vocabulary)', 'len(set(w.lower() for w in tokens))', 'No', 'Breadth of unique words used'],
          ['Lexical Diversity', 'len(types) / len(tokens)', 'Ratio', 'Repetition vs variety'],
          ['Concordance (KWIC)', 'tokens[i-k:i] + [w] + tokens[i+1:i+k+1]', 'Yes', 'Local grammatical & semantic usage'],
          ['Dispersion Offsets', '[i for i, w in enumerate(tokens) if w == target]', 'Yes', 'Where themes cluster over time'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Legal & Compliance Auditing',
        application:
          'Running KWIC concordances for clauses such as "terminate", "penalty", or "confidential" across thousands of contract pages.',
        impact:
          'Lets reviewers verify exact obligations in context without skimming unrelated sections.',
      },
      {
        domain: 'Digital Humanities & Literature',
        application:
          'Comparing lexical diversity and character-name dispersion across novels or historical speeches.',
        impact:
          'Reveals pacing, thematic shifts, and stylistic differences between authors and eras.',
      },
      {
        domain: 'Search Engine Snippets',
        application:
          'Generating short contextual excerpts centered around query terms on search-results pages.',
        impact:
          'Helps users quickly judge relevance before opening a full document.',
      },
      {
        domain: 'Education & Readability Tools',
        application:
          'Tracking vocabulary variety and repeated words in student essays to provide writing feedback.',
        impact:
          'Encourages clearer, less repetitive prose and supports second-language learners.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-02-texts-and-words.ipynb',
      primaryLanguage: 'python',
      overview:
        'Implements concordance (KWIC), distributional similar-context lookup, token/type/lexical diversity metrics, and an ASCII dispersion chart entirely offline using Python standard library tools.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Load Offline Sample Text',
          language: 'python',
          code: `import re
from collections import defaultdict, Counter

sample_text = """
The river ran calm through the valley, and the calm water reflected the silver sky.
Every morning the villagers crossed the old bridge above the river to reach the market.
By noon the market grew loud with voices, warm bread, bright fruit, and quiet laughter.
At dusk the villagers crossed the old bridge again and watched the river turn silver.
Freedom and peace rested gently over the valley, while the dark water carried stories to the sea.
"""

tokens = re.findall(r"[A-Za-z]+", sample_text)
lower_tokens = [w.lower() for w in tokens]
print("Sample loaded successfully.")
print("Total alphabetic tokens:", len(tokens))`,
          explanation:
            'Defines a self-contained narrative passage and extracts both original-case and lowercased alphabetic token lists.',
          expectedOutput: `Sample loaded successfully.
Total alphabetic tokens: 82`,
        },
        {
          cellNumber: 2,
          title: 'Implement Concordance (KWIC) View',
          language: 'python',
          code: `def concordance(toks, target, width=4):
    target_low = target.lower()
    matches = []
    for i, w in enumerate(toks):
        if w.lower() == target_low:
            left = " ".join(toks[max(0, i - width):i])
            right = " ".join(toks[i + 1:i + 1 + width])
            matches.append((i, left, w, right))
    print(f"Displaying {len(matches)} matches for '{target}':")
    for idx, left, word, right in matches:
        print(f"  [{idx:2d}] {left:>30s} [{word}] {right}")

concordance(tokens, "river", width=4)`,
          explanation:
            'Reproduces NLTK’s `concordance()` display by aligning every occurrence of the target word with fixed-width left and right context windows.',
          expectedOutput: `Displaying 3 matches for 'river':
  [ 1]                            The [river] ran calm through the
  [26]            old bridge above the [river] to reach the market
  [60]             and watched the [river] turn silver Freedom and`,
        },
        {
          cellNumber: 3,
          title: 'Compute Tokens, Types, and Lexical Diversity',
          language: 'python',
          code: `def lexical_diversity(toks):
    return len(set(toks)) / len(toks) if toks else 0.0

def percentage(count, total):
    return 100.0 * count / total if total else 0.0

total_n = len(lower_tokens)
vocab_size = len(set(lower_tokens))
print(f"Tokens (N)          : {total_n}")
print(f"Unique types (|V|)  : {vocab_size}")
print(f"Lexical diversity   : {lexical_diversity(lower_tokens):.3f}")
print(f"Case-sensitive types: {len(set(tokens))}")`,
          explanation:
            'Demonstrates the exact difference between tokens and types, shows how case folding reduces artificial vocabulary inflation, and calculates the Type-Token Ratio.',
          expectedOutput: `Tokens (N)          : 82
Unique types (|V|)  : 47
Lexical diversity   : 0.573
Case-sensitive types: 50`,
        },
        {
          cellNumber: 4,
          title: 'Word Counts & Percentage Share',
          language: 'python',
          code: `counts = Counter(lower_tokens)
targets = ["the", "river", "valley", "market", "water", "silver"]

print(f"{'Word':<10} {'Count':>5} {'Share (%)':>10}")
print("-" * 28)
for w in targets:
    c = counts[w]
    print(f"{w:<10} {c:>5} {percentage(c, total_n):>9.2f}%")`,
          explanation:
            'Measures exact word counts and the percentage of the text occupied by each word—mirroring NLTK’s `text.count(word)` and `100 * text.count(word) / len(text)`.',
          expectedOutput: `Word       Count  Share (%)
----------------------------
the           14     17.07%
river          3      3.66%
valley         2      2.44%
market         2      2.44%
water          2      2.44%
silver         2      2.44%`,
        },
        {
          cellNumber: 5,
          title: 'Find Similar Words via Shared Context Frames',
          language: 'python',
          code: `context_to_words = defaultdict(set)
word_to_contexts = defaultdict(set)

for i in range(1, len(lower_tokens) - 1):
    ctx = (lower_tokens[i - 1], lower_tokens[i + 1])
    w = lower_tokens[i]
    context_to_words[ctx].add(w)
    word_to_contexts[w].add(ctx)

def similar(word):
    w = word.lower()
    peers = Counter()
    for ctx in word_to_contexts[w]:
        for other in context_to_words[ctx]:
            if other != w:
                peers[other] += 1
    return peers.most_common()

print("Words sharing context with 'calm'   :", similar("calm"))
print("Words sharing context with 'silver' :", similar("silver"))
print("Words sharing context with 'valley' :", similar("valley"))`,
          explanation:
            'Implements the core distributional idea behind NLTK’s `similar()` method: two words are considered similar if they occupy the same `(left_word, right_word)` frame.',
          expectedOutput: `Words sharing context with 'calm'   : [('dark', 1)]
Words sharing context with 'silver' : []
Words sharing context with 'valley' : []`,
        },
        {
          cellNumber: 6,
          title: 'Display Common Contexts Between Two Words',
          language: 'python',
          code: `def common_contexts(w1, w2):
    shared = word_to_contexts[w1.lower()] & word_to_contexts[w2.lower()]
    return [f"{left}_{right}" for left, right in sorted(shared)]

print("Common contexts ('calm', 'dark') :", common_contexts("calm", "dark"))
print("Common contexts ('the', 'and')   :", common_contexts("the", "and"))`,
          explanation:
            'Set intersection over context tuples directly reveals the exact syntactic slot shared by two words (e.g., `the_water` fits both "calm" and "dark").',
          expectedOutput: `Common contexts ('calm', 'dark') : ['the_water']
Common contexts ('the', 'and')   : []`,
        },
        {
          cellNumber: 7,
          title: 'ASCII Lexical Dispersion Plot',
          language: 'python',
          code: `def ascii_dispersion(toks, keywords, bins=40):
    n = len(toks)
    print(f"{'Keyword':<10} | Position from start (0) to end ({n})")
    print("-" * 56)
    for kw in keywords:
        row = [" "] * bins
        for i, w in enumerate(toks):
            if w == kw.lower():
                pos = min(bins - 1, int(i / n * bins))
                row[pos] = "|"
        print(f"{kw:<10} | {''.join(row)}|")

ascii_dispersion(lower_tokens, ["river", "market", "bridge", "water", "silver"])`,
          explanation:
            'Produces an offline text-based version of NLTK’s `dispersion_plot()` so you can see where each keyword appears across the narrative without needing a display server.',
          expectedOutput: `Keyword    | Position from start (0) to end (82)
--------------------------------------------------------
river      | |           |                |         |
market     |              ||                        |
bridge     |           |              |             |
water      |     |                            |     |
silver     |       |                        |       |`,
        },
        {
          cellNumber: 8,
          title: 'Compare Lexical Diversity Across Slices',
          language: 'python',
          code: `half = len(lower_tokens) // 2
first_half = lower_tokens[:half]
second_half = lower_tokens[half:]

print(f"First half  (N={len(first_half)}): LD = {lexical_diversity(first_half):.3f}")
print(f"Second half (N={len(second_half)}): LD = {lexical_diversity(second_half):.3f}")
print(f"Full text   (N={len(lower_tokens)}): LD = {lexical_diversity(lower_tokens):.3f}")`,
          explanation:
            'Illustrates the length sensitivity of Type-Token Ratio: splitting the passage in half yields higher TTR on each shorter slice than on the combined text.',
          expectedOutput: `First half  (N=41): LD = 0.659
Second half (N=41): LD = 0.707
Full text   (N=82): LD = 0.573`,
        },
      ],
    },
    challenge: {
      id: 'u1-02-challenge',
      title: 'Equal-Window Lexical Diversity Comparator',
      problem:
        'Because raw Type-Token Ratio shrinks as document length grows, write a function `windowed_ttr(tokens, window_size)` that computes the average lexical diversity over non-overlapping windows of equal length.',
      input:
        'A list of lowercased word tokens and an integer `window_size` (e.g., 20).',
      expectedOutput:
        'A dictionary containing the number of full windows processed, the per-window TTR list, and the mean windowed TTR rounded to 3 decimals.',
      constraints: [
        'Ignore any leftover trailing slice shorter than `window_size`.',
        'Handle the edge case where `len(tokens) < window_size` gracefully.',
        'Do not modify the original input list.',
      ],
      hints: [
        'Iterate with `range(0, len(tokens) - window_size + 1, window_size)`.',
        'For each slice `chunk = tokens[start:start + window_size]`, compute `len(set(chunk)) / window_size`.',
        'Use `sum(scores) / len(scores)` to compute the mean.',
      ],
      evaluationCriteria: [
        'Correctly partitions tokens into non-overlapping full windows.',
        'Safely handles inputs shorter than `window_size`.',
        'Produces accurate per-window and mean TTR values.',
      ],
      sampleSolution: `def windowed_ttr(tokens, window_size=20):
    if window_size <= 0 or len(tokens) < window_size:
        return {"windows": 0, "scores": [], "mean_ttr": 0.0}
    scores = []
    for start in range(0, len(tokens) - window_size + 1, window_size):
        chunk = tokens[start:start + window_size]
        scores.append(round(len(set(chunk)) / window_size, 3))
    mean_ttr = round(sum(scores) / len(scores), 3)
    return {"windows": len(scores), "scores": scores, "mean_ttr": mean_ttr}

sample = "the cat sat on the mat and the cat saw a big blue bird fly over the tall tree near the lake".split()
print(windowed_ttr(sample, window_size=10))`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'If two news articles about the same event have very different lexical diversity scores, what stylistic or editorial reasons might explain the gap?',
      pairGuidance:
        'Discuss with a partner how vocabulary repetition differs across three writing styles: a breaking news alert, a scientific abstract, and a poem. Rank them from lowest to highest expected TTR.',
      sampleResponses: [
        {
          persona: 'Journalism Minor',
          response:
            'A breaking news brief repeats key names, places, and official titles for clarity, which lowers TTR compared to a feature essay that uses varied synonyms.',
        },
        {
          persona: 'Data Science Student',
          response:
            'We must also check whether the articles are roughly the same length—if one is 150 words and the other is 1,200 words, raw TTR alone is misleading.',
        },
      ],
    },
  },
  {
    id: 'u1-03',
    unitId: 'unit-1',
    order: 3,
    slug: 'texts-as-lists-of-words',
    title: 'Texts as Lists of Words',
    subtitle: 'Representing sentences and documents as Python lists: indexing, slicing, concatenation, and mutation',
    track: 'python',
    estimatedMinutes: 30,
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Represent sentences and documents as ordered Python lists of word tokens.',
      'Access words and sub-phrases accurately using zero-based indexing, negative indexing, and slicing.',
      'Combine and extend texts using list concatenation (`+`), `append()`, and `extend()`.',
      'Distinguish between immutable Python strings and mutable Python lists of words.',
    ],
    analogy: {
      title: 'A Sentence as a Train of Coupled Cars',
      everydayExample:
        'Think of a sentence as a freight train where each coupled car carries a single word. You can count the cars, inspect the first car (engine) or last car (caboose), uncouple cars 2 through 5 as a mini-train, or attach a new car to the back.',
      nlpMapping:
        'A Python `list` models that ordered train directly: each word sits at an integer index starting at `0`, negative indices count backward from the end, slices return contiguous sub-phrases, and methods like `append()` or `sort()` modify the train in place.',
      keyTakeaway:
        'Thinking of text as a list of words turns linguistic manipulations into clean Python sequence operations.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'In Python, the most natural representation of a tokenized sentence is a `list` of strings—for example, `["Colorless", "green", "ideas", "sleep", "furiously", "."]`. Bird, Klein & Loper Chapter 1.2 show how treating texts as lists immediately unlocks Python’s entire sequence toolkit: `len()` measures length, `list[i]` accesses the i-th word, `list[start:end]` extracts n-grams or sub-phrases, `+` joins two sentences, `.index()` locates the first occurrence of a token, and `.sort()` arranges words alphabetically. Mastering list behavior—especially zero-based indexing, half-open slicing, and mutability—is essential before writing NLP loops, comprehensions, or statistical counters.',
      keyPoints: [
        'Python lists preserve word order and allow duplicate tokens—matching the structure of natural language.',
        'Indexing is zero-based (`sent[0]` is the first word); negative indices count from the end (`sent[-1]` is the last token).',
        'Slicing `sent[start:end]` is half-open: it includes `start` and stops right before `end`.',
        'Concatenation (`+`) creates a new list; `append(item)` adds one element in place; `extend(seq)` appends every element of another list.',
        'Strings are immutable (`s[0] = "A"` raises `TypeError`), whereas lists are mutable (`sent[0] = "New"` succeeds in place).',
      ],
      terminology: [
        {
          term: 'List',
          definition:
            'An ordered, mutable Python sequence container capable of holding word tokens and allowing duplicates.',
        },
        {
          term: 'Zero-Based Indexing',
          definition:
            'A numbering scheme in which the first element is located at index 0 and the last element of an n-item list is at index n - 1.',
        },
        {
          term: 'Half-Open Slice',
          definition:
            'A range expression `[start:end]` that includes the element at `start` and excludes the element at `end`.',
        },
        {
          term: 'Mutability',
          definition:
            'Whether an object’s contents can be modified in place after creation (lists are mutable; strings and tuples are immutable).',
        },
        {
          term: 'Joining & Splitting',
          definition:
            'Converting between raw strings and word lists using `text.split()` (string → list) and `" ".join(words)` (list → string).',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Almost every classical NLP transformation—removing stop words, extracting sliding n-gram windows, masking named entities, or truncating sequences to fit an LLM token limit—operates on lists of tokens.',
      realWorldHook:
        'When a transformer model enforces a 512-token context limit, truncating the input is conceptually a slice: `tokens[:512]`. Sliding context windows for spell-checkers and concordances are slices too.',
      careerRelevance:
        'Clean mastery of Python sequences prevents classic off-by-one bugs, accidental aliasing/mutation errors, and slow string-concatenation loops in production data pipelines.',
    },
    problemStatement: {
      statement:
        'Given multiple tokenized sentences, perform a suite of sequence operations—indexing, slicing, concatenation, in-place masking/replacement, frequency-safe sorting, and round-trip string conversion—without triggering off-by-one or unintended mutation errors.',
      inputs:
        'Three short sentences stored as Python lists of word tokens.',
      expectedOutput:
        'Extracted phrases, merged document tokens, safely copied and sorted vocabularies, and a re-joined clean sentence string.',
      keyChallenges: [
        'Avoiding off-by-one mistakes when slicing `[start:end]` or generating n-grams of size `k`.',
        'Distinguishing `append(other_list)` (which nests a list inside a list) from `extend(other_list)` (which merges words flatly).',
        'Copying a list (`words.copy()` or `words[:]`) before mutating it in place with `.sort()` or index assignment.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-03-rq1',
        question:
          'If `sent = ["Natural", "language", "processing", "is", "fun"]`, why does `sent[1:3]` return 2 words instead of 3?',
        hint: 'Check which index is included and which index is excluded in Python slicing.',
        explanation:
          'Python uses half-open intervals `[start:end]`. The length of any slice inside bounds is simply `end - start`, which makes adjacent slices like `sent[:2]` and `sent[2:]` tile cleanly without duplicating or skipping index 2.',
        sampleAnswer:
          'Because Python slices exclude the stop index, `sent[1:3]` returns indices 1 and 2 (`["language", "processing"]`). The count is always `3 - 1 = 2`, which ensures `sent[:k] + sent[k:] == sent`.',
      },
      {
        id: 'u1-03-rq2',
        question:
          'What bug happens if you merge two sentences using `sent1.append(sent2)` instead of `sent1.extend(sent2)`?',
        hint: 'Check the type of `sent1[-1]` afterward.',
        explanation:
          '`append()` always adds its argument as a single element, creating a nested list `[[...]]`. Downstream NLP functions expecting strings will fail with `AttributeError` or `TypeError`.',
        sampleAnswer:
          '`sent1.append(sent2)` inserts the entire `sent2` list as one nested element at the end of `sent1`. To produce a flat list of words, use `sent1.extend(sent2)` or `sent1 + sent2`.',
      },
      {
        id: 'u1-03-rq3',
        question:
          'Why is `sorted(sent)` often safer than `sent.sort()` when analyzing a sentence?',
        hint: 'Ask what happens to the original word order of the sentence.',
        explanation:
          '`sent.sort()` rearranges the list in place and returns `None`, destroying the grammatical word order permanently. `sorted(sent)` leaves `sent` untouched and returns a new sorted list.',
        sampleAnswer:
          '`sent.sort()` destroys the sentence’s original word order permanently, which breaks syntax and n-gram analysis. `sorted(sent)` returns a new alphabetical list while preserving the original sentence.',
      },
    ],
    methodology: {
      overview:
        'Representing text as lists of words follows a straightforward lifecycle: split raw strings into lists, inspect and slice elements cleanly, combine or transform sequences intentionally (copying when mutating), and join lists back into readable text when outputting results.',
      algorithmSteps: [
        'Split raw sentence strings into ordered word lists using `.split()` or a tokenizer.',
        'Access single tokens with `sent[i]` (positive or negative index) and contiguous phrases with `sent[a:b]`.',
        'Combine multiple sentences using `+` (new list) or `.extend()` (in-place flat merge).',
        'Use `copy = list(sent)` before applying mutating methods like index replacement, `.append()`, or `.sort()`.',
        'Generate contiguous n-grams (e.g., bigrams) by sliding a slice `[i : i + n]` across the list.',
        'Reconstruct formatted text from modified word lists using `" ".join(words)`.',
      ],
      mathRepresentation: {
        formula: 'G_n(S) = \\bigl\\{\\, S[i : i + n] \\;\\big|\\; 0 \\le i \\le |S| - n \\,\\bigr\\}',
        explanation:
          'The number of contiguous n-grams in a list `S` of length `|S|` is `|S| - n + 1` (provided `|S| >= n`). For example, a 5-word sentence contains exactly 4 bigrams (`n = 2`).',
        variables: [
          { symbol: 'S', meaning: 'Ordered list of word tokens `[w_0, w_1, ..., w_{L-1}]`.' },
          { symbol: '|S|', meaning: 'Total number of tokens in the list (`len(S)`).' },
          { symbol: 'n', meaning: 'Window size for each slice (e.g., 2 for bigrams, 3 for trigrams).' },
          { symbol: 'G_n(S)', meaning: 'Sequence of contiguous n-gram slices extracted from `S`.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Split',
          input: '"Python makes text processing clear"',
          operation: 'text.split()',
          output: '["Python", "makes", "text", "processing", "clear"]',
        },
        {
          stage: '2. Index & Slice',
          input: '5-element list',
          operation: 'sent[0], sent[-1], sent[1:4]',
          output: '"Python", "clear", ["makes", "text", "processing"]',
        },
        {
          stage: '3. Mutate Copy',
          input: 'copy = sent.copy()',
          operation: 'copy[2] = "language"',
          output: '["Python", "makes", "language", "processing", "clear"]',
        },
        {
          stage: '4. Join',
          input: 'Modified word list',
          operation: '" ".join(copy)',
          output: '"Python makes language processing clear"',
        },
      ],
      diagram: {
        title: 'List Indexing & Half-Open Slicing Map',
        caption:
          'Positive indices count from 0 on the left; negative indices count from -1 on the right. Slice [1:4] selects indices 1, 2, and 3.',
        type: 'table',
        tableHeaders: ['Word Token', 'Python', 'makes', 'text', 'processing', 'clear'],
        tableRows: [
          ['Positive Index', '0', '1', '2', '3', '4'],
          ['Negative Index', '-5', '-4', '-3', '-2', '-1'],
          ['In sent[1:4]?', 'No', 'Yes', 'Yes', 'Yes', 'No'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Search Query Processing',
        application:
          'Tokenizing user queries into lists to drop filler words, reorder terms, or generate phrase bi-grams.',
        impact:
          'Improves search precision and supports exact-phrase matching inside inverted indexes.',
      },
      {
        domain: 'PII Redaction & Anonymization',
        application:
          'Replacing sensitive tokens (names, phone numbers, account IDs) inside a mutable token list with placeholders like `[REDACTED]`.',
        impact:
          'Protects privacy before storing logs or sending text to analytics models.',
      },
      {
        domain: 'LLM Context-Window Management',
        application:
          'Slicing tokenized chat histories (`tokens[-max_len:]`) to keep the most recent conversation turns inside model limits.',
        impact:
          'Prevents API overflow errors while preserving immediate conversational context.',
      },
      {
        domain: 'Spelling & Phrase Suggestion',
        application:
          'Scanning contiguous bigram and trigram slices to detect uncommon word pairings.',
        impact:
          'Flags subtle homophone errors such as "their going" vs "they are going".',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-03-texts-as-lists-of-words.ipynb',
      primaryLanguage: 'python',
      overview:
        'Hands-on walkthrough of representing sentences as Python lists: indexing, negative indexing, slicing, concatenation vs extend/append, mutation vs copying, n-gram slicing, and round-trip joining.',
      cells: [
        {
          cellNumber: 1,
          title: 'Create Token Lists for Sample Sentences',
          language: 'python',
          code: `sent1 = ["Call", "me", "Ishmael", "."]
sent2 = ["The", "quick", "brown", "fox", "jumps", "."]
sent3 = ["Natural", "language", "processing", "is", "fun", "!"]

print("sent1:", sent1, "| len =", len(sent1))
print("sent2:", sent2, "| len =", len(sent2))
print("sent3:", sent3, "| len =", len(sent3))`,
          explanation:
            'Defines three tokenized sentences as Python lists, matching the `sent1`, `sent2`, `sent3` convention from Bird, Klein & Loper Chapter 1.',
          expectedOutput: `sent1: ['Call', 'me', 'Ishmael', '.'] | len = 4
sent2: ['The', 'quick', 'brown', 'fox', 'jumps', '.'] | len = 6
sent3: ['Natural', 'language', 'processing', 'is', 'fun', '!'] | len = 6`,
        },
        {
          cellNumber: 2,
          title: 'Positive & Negative Indexing',
          language: 'python',
          code: `print("First token of sent2 :", sent2[0])
print("Third token of sent2 :", sent2[2])
print("Last token of sent2  :", sent2[-1])
print("Second-to-last token :", sent2[-2])
print("Index of 'fox'       :", sent2.index("fox"))`,
          explanation:
            'Demonstrates direct token lookup with zero-based indices, negative indices from the end, and `.index()` to locate a word’s first position.',
          expectedOutput: `First token of sent2 : The
Third token of sent2 : brown
Last token of sent2  : .
Second-to-last token : jumps
Index of 'fox'       : 3`,
        },
        {
          cellNumber: 3,
          title: 'Half-Open Slicing & Sub-Phrases',
          language: 'python',
          code: `print("sent2[1:4]  :", sent2[1:4])
print("sent2[:3]   :", sent2[:3])
print("sent2[3:]   :", sent2[3:])
print("Every 2nd   :", sent2[::2])
print("Reversed    :", sent2[::-1])`,
          explanation:
            'Shows how slices extract contiguous noun phrases, prefixes, suffixes, strided samples, and reversed token sequences without modifying `sent2`.',
          expectedOutput: `sent2[1:4]  : ['quick', 'brown', 'fox']
sent2[:3]   : ['The', 'quick', 'brown']
sent2[3:]   : ['fox', 'jumps', '.']
Every 2nd   : ['The', 'brown', 'jumps']
Reversed    : ['.', 'jumps', 'fox', 'brown', 'quick', 'The']`,
        },
        {
          cellNumber: 4,
          title: 'Concatenation (+) vs append() vs extend()',
          language: 'python',
          code: `merged = sent1 + sent3
print("Using + (len={}):".format(len(merged)), merged)

# Good: extend adds words flatly
flat = sent1.copy()
flat.extend(["Today", "."])
print("After extend() :", flat)

# Pitfall: append nests a list inside a list
nested = sent1.copy()
nested.append(["Today", "."])
print("After append() :", nested)`,
          explanation:
            'Contrasts flat merging (`+` and `extend`) with the common nesting pitfall of passing a list to `append()`.',
          expectedOutput: `Using + (len=10): ['Call', 'me', 'Ishmael', '.', 'Natural', 'language', 'processing', 'is', 'fun', '!']
After extend() : ['Call', 'me', 'Ishmael', '.', 'Today', '.']
After append() : ['Call', 'me', 'Ishmael', '.', ['Today', '.']]`,
        },
        {
          cellNumber: 5,
          title: 'Mutability: Lists vs Strings',
          language: 'python',
          code: `editable = sent2.copy()
editable[2] = "silver"
editable[3] = "wolf"
print("Original sent2 :", sent2)
print("Edited copy    :", editable)

raw = "hello"
try:
    raw[0] = "H"
except TypeError as exc:
    print("Strings are immutable:", exc)`,
          explanation:
            'Demonstrates that list elements can be reassigned in place (great for masking or normalization) while Python strings are immutable.',
          expectedOutput: `Original sent2 : ['The', 'quick', 'brown', 'fox', 'jumps', '.']
Edited copy    : ['The', 'quick', 'silver', 'wolf', 'jumps', '.']
Strings are immutable: 'str' object does not support item assignment`,
        },
        {
          cellNumber: 6,
          title: 'Safe Sorting: sorted() vs .sort()',
          language: 'python',
          code: `alpha_new = sorted(sent3)
print("sorted(sent3)   :", alpha_new)
print("Original intact :", sent3)

temp = sent3.copy()
temp.sort(key=str.lower)
print("Case-insensitive:", temp)`,
          explanation:
            'Highlights that `sorted()` preserves the original list, whereas `.sort()` mutates in place. Passing `key=str.lower` avoids uppercase words clustering before lowercase ones.',
          expectedOutput: `sorted(sent3)   : ['!', 'Natural', 'fun', 'is', 'language', 'processing']
Original intact : ['Natural', 'language', 'processing', 'is', 'fun', '!']
Case-insensitive: ['!', 'fun', 'is', 'language', 'Natural', 'processing']`,
        },
        {
          cellNumber: 7,
          title: 'Generate Sliding Bigrams Using List Slicing',
          language: 'python',
          code: `words_only = [w.lower() for w in sent2 if w.isalpha()]
bigrams = [tuple(words_only[i:i + 2]) for i in range(len(words_only) - 1)]

print("Words   :", words_only)
print("Bigrams :", bigrams)`,
          explanation:
            'Uses a sliding slice `[i:i+2]` to construct word bigrams—a foundational building block for language modeling and phrase extraction.',
          expectedOutput: `Words   : ['the', 'quick', 'brown', 'fox', 'jumps']
Bigrams : [('the', 'quick'), ('quick', 'brown'), ('brown', 'fox'), ('fox', 'jumps')]`,
        },
        {
          cellNumber: 8,
          title: 'Round-Trip Conversion: split() and join()',
          language: 'python',
          code: `raw_sentence = "Lists make word-level NLP clean and expressive"
toks = raw_sentence.split()
toks[0] = "Token lists"
rebuilt = " ".join(toks)

print("Original :", raw_sentence)
print("Tokens   :", toks)
print("Rebuilt  :", rebuilt)`,
          explanation:
            'Completes the round trip from string to token list, applies a targeted word replacement, and joins the list back into a clean sentence.',
          expectedOutput: `Original : Lists make word-level NLP clean and expressive
Tokens   : ['Token lists', 'make', 'word-level', 'NLP', 'clean', 'and', 'expressive']
Rebuilt  : Token lists make word-level NLP clean and expressive`,
        },
      ],
    },
    challenge: {
      id: 'u1-03-challenge',
      title: 'Sliding Context-Window Masker',
      problem:
        'Write a Python function `mask_words(sentence, targets, mask_token="[MASK]")` that converts a sentence into a word list, replaces every occurrence of any word in `targets` (case-insensitively) with `mask_token`, and returns both the masked sentence string and the list of replaced indices.',
      input:
        'A sentence string, a set/list of target words, and an optional replacement mask string.',
      expectedOutput:
        'A tuple `(masked_sentence, replaced_indices)` without mutating the caller’s target collection.',
      constraints: [
        'Match targets case-insensitively.',
        'Preserve original capitalization for all non-masked words.',
        'Return `replaced_indices` in ascending order.',
      ],
      hints: [
        'Split the sentence with `sentence.split()` into a fresh list.',
        'Use `enumerate(tokens)` to track both the index `i` and word `w`.',
        'Convert `targets` to a lowercase set once before looping for fast lookup.',
      ],
      evaluationCriteria: [
        'Correctly masks all matching tokens regardless of case.',
        'Leaves non-matching tokens untouched in original order and case.',
        'Returns accurate 0-based indices of replaced positions.',
      ],
      sampleSolution: `def mask_words(sentence, targets, mask_token="[MASK]"):
    target_set = {t.lower() for t in targets}
    tokens = sentence.split()
    replaced_indices = []
    for i, w in enumerate(tokens):
        if w.lower() in target_set:
            tokens[i] = mask_token
            replaced_indices.append(i)
    return " ".join(tokens), replaced_indices

text = "Alice called Bob before Alice visited the bank"
masked, idxs = mask_words(text, ["alice", "bob"], mask_token="[NAME]")
print("Masked  :", masked)
print("Indices :", idxs)`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Why do NLP pipelines keep switching between raw strings (`str`) and token lists (`list[str]`) instead of keeping everything as one giant string forever?',
      pairGuidance:
        'Compare how easy it is to extract the 3rd word, reverse word order, or count unique words using a raw string versus a list of word tokens. Share one task where a raw string is actually better.',
      sampleResponses: [
        {
          persona: 'Software Engineering Student',
          response:
            'Indexing a string gives you individual characters, not words. Wrapping text in a list makes word boundaries explicit so slicing and replacement are clean and bug-free.',
        },
        {
          persona: 'NLP Lab Partner',
          response:
            'Raw strings are still better for display, regex pattern matching across punctuation, and character-level checks like accents or URL detection.',
        },
      ],
    },
  },
  {
    id: 'u1-04',
    unitId: 'unit-1',
    order: 4,
    slug: 'python-for-text-processing',
    title: 'Python for Text Processing',
    subtitle: 'Conditionals, loops, string predicates, list comprehensions, and deduplication for clean NLP code',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Filter and test word tokens using string methods (`startswith`, `endswith`, `isalpha`, `istitle`, `isupper`, `islower`, `isdigit`).',
      'Write concise, readable list comprehensions that combine filtering conditions and transformations.',
      'Combine `for` loops, `if/elif/else` conditionals, and sets to categorize and deduplicate tokens.',
      'Recognize subtle pitfalls such as duplicate case variants before deduplicating with `set()`.',
    ],
    analogy: {
      title: 'A Quality-Control Conveyor Belt',
      everydayExample:
        'In a fruit-packing plant, apples ride past automated gates on a conveyor belt. One gate selects ripe red apples, another routes small apples to juice, and a final gate drops bruised fruit aside—all in one continuous pass.',
      nlpMapping:
        'A Python list comprehension works like that sorting belt: tokens enter from a list, pass through a conditional filter (`if`), optionally undergo a transformation (`w.lower()`), and emerge in a clean new list ready for analysis.',
      keyTakeaway:
        'Python’s conditionals and comprehensions let you express complex linguistic filters in a single readable line.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'Bird, Klein & Loper Chapter 1.4 ("Back to Python: Making Decisions and Taking Control") equips newcomers with the exact Python control structures used in nearly every NLP script. Real-world corpora are noisy: they mix capitalized words, punctuation, numbers, URLs, abbreviations, and suffixes like `-ing` or `-ed`. Using Python’s boolean string predicates (`w.startswith()`, `w.endswith()`, `w.isalpha()`, `w.istitle()`, `len(w) > k`), membership tests (`"ing" in w`), `if/elif/else` branching, and list comprehensions (`[f(w) for w in text if cond(w)]`), you can carve out clean, targeted word sets in just a few lines of idiomatic code.',
      keyPoints: [
        'String predicates return `True` or `False` for lexical properties: `isalpha()`, `isdigit()`, `islower()`, `isupper()`, `istitle()`.',
        'Prefix, suffix, and substring checks (`startswith`, `endswith`, `in`) capture morphological clues such as gerunds (`-ing`), past tense (`-ed`), or adverbs (`-ly`).',
        'List comprehensions combine iteration, transformation, and filtering in `[expr for w in words if condition]`.',
        'Order of operations matters: `[w.lower() for w in words]` followed by `set()` merges "The" and "the", whereas `len(set(words))` before lowercasing counts them separately.',
        'Nested blocks (`for` + `if/elif/else`) are preferred over cramped one-liners whenever a rule has multiple branches.',
      ],
      terminology: [
        {
          term: 'List Comprehension',
          definition:
            'A compact Python syntax `[expression for item in iterable if condition]` that builds a new list by transforming and filtering elements.',
        },
        {
          term: 'String Predicate',
          definition:
            'A boolean-returning string method (such as `isalpha()`, `istitle()`, or `endswith()`) used to test character or pattern properties of a token.',
        },
        {
          term: 'Case Folding / Normalization',
          definition:
            'Converting tokens to a uniform case (typically lowercase) so surface capitalization differences do not split identical words.',
        },
        {
          term: 'Boolean Operator',
          definition:
            'Logical combinators (`and`, `or`, `not`) used to join multiple word-filtering predicates into a single condition.',
        },
        {
          term: 'Deduplication',
          definition:
            'Removing repeated items from a token sequence, commonly via `set()` or `sorted(set(...))`.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Before any statistical model or neural network sees your text, you must clean and slice it: strip punctuation, isolate alphabetic words, spot proper-noun candidates, separate numbers, and remove noisy tokens.',
      realWorldHook:
        'Spam filters check patterns like all-caps shouting words (`w.isupper()`), excessive digits, and suspicious substrings, while résumé parsers look for title-cased entity candidates and hyphenated skill terms.',
      careerRelevance:
        'Writing clean, bug-free comprehensions and string filters is a daily fluency test in Python data-science interviews and production preprocessing scripts.',
    },
    problemStatement: {
      statement:
        'Build a Python token-filtering pipeline that cleans a noisy mixed-case passage containing numbers, punctuation, acronyms, title-cased proper-noun candidates, and inflected verbs, classifying tokens into clean lexical buckets.',
      inputs:
        'A noisy string containing mixed case, punctuation, digits, acronyms (e.g., "NLP", "API"), and inflected words (e.g., "running", "analyzed").',
      expectedOutput:
        'Filtered lists of clean alphabetic words, deduplicated lowercase vocabulary, acronyms, gerunds (`-ing`), numbers, and long content words.',
      keyChallenges: [
        'Avoiding naive substring false positives (e.g., matching "sing" or "king" as a gerund simply because it ends with "ing").',
        'Making sure punctuation attached to words is separated before calling `isalpha()` or `endswith()`.',
        'Knowing when to normalize case before deduplicating versus keeping original case to detect acronyms and title-cased names.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-04-rq1',
        question:
          'What is the difference in output size between `len(set(w.lower() for w in text))` and `len(set(text))` on a paragraph containing "The", "the", "THE"?',
        hint: 'Ask how Python’s `set()` treats strings with different capitalization.',
        explanation:
          'Python compares strings case-sensitively, so `"The"`, `"the"`, and `"THE"` are three distinct items in `set(text)`. Lowercasing first folds all three into a single entry `"the"`.',
        sampleAnswer:
          '`set(text)` counts `"The"`, `"the"`, and `"THE"` as 3 distinct types, whereas `set(w.lower() for w in text)` folds them into 1 type (`"the"`).',
      },
      {
        id: 'u1-04-rq2',
        question:
          'Why is `w.endswith("ing") and len(w) > 4` a better heuristic for finding English gerunds/participles than `w.endswith("ing")` alone?',
        hint: 'Think of short 3- or 4-letter English words ending in "ing".',
        explanation:
          'Short root words like "ring", "king", "sing", and "wing" happen to end in "ing" without containing the `-ing` suffix. Adding a minimum length filters out many trivial false positives.',
        sampleAnswer:
          'Words like "king", "ring", and "wing" end with "ing" only by spelling coincidence. Adding `len(w) > 4` skips short root words and focuses on genuine `-ing` forms like "running" or "processing" (though words like "bring" still remind us heuristics are imperfect).',
      },
      {
        id: 'u1-04-rq3',
        question:
          'When should you prefer a standard `for` loop over a list comprehension in NLP code?',
        hint: 'Think about readability and multi-branch logic.',
        explanation:
          'List comprehensions shine for simple map-and-filter operations. When each token triggers multiple branches, counters, logging, or error handling, a regular `for` loop is far clearer to read and debug.',
        sampleAnswer:
          'Use a comprehension for concise single-condition filters (`[w for w in toks if w.isalpha()]`). Use a regular `for` loop when routing tokens into multiple buckets with `if/elif/else` or updating multiple counters.',
      },
    ],
    methodology: {
      overview:
        'Effective Python text filtering separates token extraction from lexical classification. First, extract clean tokens from raw text; next, apply case-preserving predicates (for acronyms and title case) before case-folding for deduplication and morphological suffix checks.',
      algorithmSteps: [
        'Extract raw word-like tokens (including digits and acronyms) using a regex tokenizer.',
        'Inspect case-sensitive predicates (`isupper()`, `istitle()`, `isdigit()`) BEFORE lowercasing so casing clues are preserved.',
        'Isolate clean alphabetic words with `[w for w in tokens if w.isalpha()]`.',
        'Apply suffix/prefix/length filters using `startswith()`, `endswith()`, and boolean combinators (`and`, `or`, `not`).',
        'Normalize alphabetic words to lowercase and deduplicate with `sorted(set(...))`.',
        'Summarize bucket counts in a dictionary to audit how much noise was removed.',
      ],
      ipoDemo: [
        {
          stage: '1. Raw Tokens',
          input: '"NLP teams processed 420 emails in 2026!"',
          operation: 'Split into alphanumeric tokens & punctuation',
          output: '["NLP", "teams", "processed", "420", "emails", "in", "2026", "!"]',
        },
        {
          stage: '2. Case-Sensitive Predicates',
          input: 'Original-case token list',
          operation: 'Check isupper() & isdigit()',
          output: 'Acronyms: ["NLP"]; Numbers: ["420", "2026"]',
        },
        {
          stage: '3. Suffix Filtering',
          input: 'Alphabetic lowercase words',
          operation: '[w for w in alpha if w.endswith("ed")]',
          output: '["processed"]',
        },
        {
          stage: '4. Deduplication',
          input: 'Normalized alphabetic tokens',
          operation: 'sorted(set(alpha_lower))',
          output: 'Sorted unique lowercase word list',
        },
      ],
      diagram: {
        title: 'Essential Python String Predicates for Token Filtering',
        caption:
          'Choose the predicate matching the lexical clue you want to capture, keeping case sensitivity in mind.',
        type: 'table',
        tableHeaders: ['Predicate / Test', 'Example Match', 'Example Non-Match', 'Typical NLP Use'],
        tableRows: [
          ['w.isalpha()', '"language"', '"2026", "hello!"', 'Remove digits & punctuation'],
          ['w.isdigit()', '"2026"', '"v2", "ten"', 'Detect years, quantities, IDs'],
          ['w.isupper()', '"NLP", "API"', '"Nlp", "data"', 'Spot acronyms & shouting'],
          ['w.istitle()', '"Python", "Alice"', '"python", "NLP"', 'Proper-noun candidates'],
          ['w.endswith("ing")', '"tokenizing"', '"tokenize"', 'Surface gerund/participle cues'],
          ['w.startswith("un")', '"unhappy"', '"happy"', 'Negation prefix clues'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Dataset Preprocessing',
        application:
          'Filtering corrupted tokens, stray HTML symbols, numbers, and boilerplate tags before training NLP models.',
        impact:
          'Shrinks vocabulary size and improves downstream model generalization.',
      },
      {
        domain: 'Spam & Abuse Detection',
        application:
          'Measuring the fraction of ALL-CAPS words, digit-heavy tokens, and promotional suffixes in incoming messages.',
        impact:
          'Provides fast, interpretable heuristic features alongside statistical classifiers.',
      },
      {
        domain: 'Resume & Log Parsing',
        application:
          'Separating technical acronyms (`SQL`, `AWS`, `NLP`), years (`2025`), and action verbs (`built`, `deploying`).',
        impact:
          'Automates structured profile extraction from unstructured PDFs and system logs.',
      },
      {
        domain: 'Morphological Exploration',
        application:
          'Querying corpora for prefixes and suffixes (`-ness`, `-ment`, `re-`, `un-`) during linguistic research.',
        impact:
          'Quickly surfaces productive word-formation patterns across genres.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-04-python-for-text-processing.ipynb',
      primaryLanguage: 'python',
      overview:
        'Demonstrates idiomatic Python text-processing tools from Bird, Klein & Loper Chapter 1.4: string predicates, boolean combinators, list comprehensions, multi-branch classification loops, and case-safe deduplication.',
      cells: [
        {
          cellNumber: 1,
          title: 'Define a Noisy Real-World Passage',
          language: 'python',
          code: `import re

raw_text = (
    "In 2026, NLP engineers at OpenLab built an API for cleaning 4500 emails. "
    "They are testing, filtering, and analyzing messy text — removing URLs, "
    "flagging URGENT messages, and spotting unhappy customers before shipping!"
)

# Capture words/numbers and punctuation separately
tokens = re.findall(r"[A-Za-z]+|[0-9]+|[^\\w\\s]", raw_text)
print(f"Total tokens: {len(tokens)}")
print(tokens[:16])`,
          explanation:
            'Splits a realistic mixed-case sentence containing numbers, acronyms, title-cased words, suffixes, and punctuation into clean individual tokens.',
          expectedOutput: `Total tokens: 39
['In', '2026', ',', 'NLP', 'engineers', 'at', 'OpenLab', 'built', 'an', 'API', 'for', 'cleaning', '4500', 'emails', '.', 'They']`,
        },
        {
          cellNumber: 2,
          title: 'Test Basic String Predicates',
          language: 'python',
          code: `alpha_words = [w for w in tokens if w.isalpha()]
digits      = [w for w in tokens if w.isdigit()]
punct       = [w for w in tokens if not w.isalnum()]

print("Alphabetic count :", len(alpha_words))
print("Numbers          :", digits)
print("Punctuation      :", punct)`,
          explanation:
            'Separates the token stream into clean alphabetic words, numeric tokens, and punctuation symbols using three single-line list comprehensions.',
          expectedOutput: `Alphabetic count : 29
Numbers          : ['2026', '4500']
Punctuation      : [',', '.', ',', ',', '—', ',', '!']`,
        },
        {
          cellNumber: 3,
          title: 'Preserve Case to Detect Acronyms & Title Case',
          language: 'python',
          code: `acronyms   = [w for w in alpha_words if w.isupper() and len(w) > 1]
title_case = [w for w in alpha_words if w.istitle()]
all_lower  = [w for w in alpha_words if w.islower()]

print("Acronyms (UPPER) :", acronyms)
print("Title-cased      :", title_case)
print("Lowercase count  :", len(all_lower))`,
          explanation:
            'Runs case-sensitive predicates before lowercasing to surface acronyms (`NLP`, `API`, `URGENT`) and title-cased proper-noun candidates (`In`, `They`).',
          expectedOutput: `Acronyms (UPPER) : ['NLP', 'API', 'URGENT']
Title-cased      : ['In', 'They']
Lowercase count  : 23`,
        },
        {
          cellNumber: 4,
          title: 'Filter Morphological Suffixes & Prefixes',
          language: 'python',
          code: `lower_words = [w.lower() for w in alpha_words]

ing_words = sorted({w for w in lower_words if w.endswith("ing") and len(w) > 4})
un_words  = sorted({w for w in lower_words if w.startswith("un")})
long_words = sorted({w for w in lower_words if len(w) >= 8})

print("'-ing' words :", ing_words)
print("'un-' words  :", un_words)
print("Long (>=8)   :", long_words)`,
          explanation:
            'Combines lowercase normalization with set comprehensions to isolate gerund/participle candidates, negative `un-` prefixes, and long content words.',
          expectedOutput: `'-ing' words : ['analyzing', 'cleaning', 'filtering', 'flagging', 'removing', 'shipping', 'spotting', 'testing']
'un-' words  : ['unhappy']
Long (>=8)   : ['analyzing', 'cleaning', 'customers', 'engineers', 'filtering', 'flagging', 'messages', 'removing', 'shipping', 'spotting']`,
        },
        {
          cellNumber: 5,
          title: 'Compound Boolean Conditions',
          language: 'python',
          code: `matches = [
    w for w in lower_words
    if (w.startswith("a") or w.startswith("e")) and len(w) >= 6
]
non_vowel_start = [w for w in lower_words if w[0] not in "aeiou"]

print("Starts with a/e & len>=6 :", sorted(set(matches)))
print("Starts with consonant    :", len(non_vowel_start), "tokens")`,
          explanation:
            'Shows how parentheses, `and`, `or`, and `not in` combine multiple conditions cleanly inside a single list comprehension.',
          expectedOutput: `Starts with a/e & len>=6 : ['analyzing', 'emails', 'engineers']
Starts with consonant    : 20 tokens`,
        },
        {
          cellNumber: 6,
          title: 'Multi-Branch Token Classifier Loop',
          language: 'python',
          code: `buckets = {"acronym": [], "number": [], "gerund": [], "other_alpha": [], "punct": []}

for tok in tokens:
    if tok.isdigit():
        buckets["number"].append(tok)
    elif tok.isupper() and len(tok) > 1:
        buckets["acronym"].append(tok)
    elif tok.isalpha() and tok.lower().endswith("ing") and len(tok) > 4:
        buckets["gerund"].append(tok.lower())
    elif tok.isalpha():
        buckets["other_alpha"].append(tok.lower())
    else:
        buckets["punct"].append(tok)

for name, items in buckets.items():
    print(f"{name:<12} ({len(items):2d}): {items}")`,
          explanation:
            'Demonstrates when a clear `for` loop with `if/elif/else` is superior to cramming multiple rules into nested comprehensions.',
          expectedOutput: `acronym      ( 3): ['NLP', 'API', 'URGENT']
number       ( 2): ['2026', '4500']
gerund       ( 8): ['cleaning', 'testing', 'filtering', 'analyzing', 'removing', 'flagging', 'spotting', 'shipping']
other_alpha  (19): ['in', 'engineers', 'at', 'openlab', ...]
punct        ( 7): [',', '.', ',', ',', '—', ',', '!']`,
        },
        {
          cellNumber: 7,
          title: 'Case-Sensitivity Pitfall in Deduplication',
          language: 'python',
          code: `mixed_sample = ["The", "the", "THE", "Data", "data", "is", "ready"]
naive_types = set(mixed_sample)
clean_types = set(w.lower() for w in mixed_sample)

print("Naive set size :", len(naive_types), "->", sorted(naive_types))
print("Clean set size :", len(clean_types), "->", sorted(clean_types))`,
          explanation:
            'Quantifies how skipping `.lower()` before `set()` double- or triple-counts the exact same word across capitalization styles.',
          expectedOutput: `Naive set size : 7 -> ['THE', 'Data', 'The', 'data', 'is', 'ready', 'the']
Clean set size : 4 -> ['data', 'is', 'ready', 'the']`,
        },
        {
          cellNumber: 8,
          title: 'Verify Non-Word False Positives (Heuristic Check)',
          language: 'python',
          code: `edge_words = ["running", "sing", "king", "ring", "processing", "bring"]
strict_ing = [w for w in edge_words if w.endswith("ing") and len(w) > 4]
print("Input words        :", edge_words)
print("Matched len > 4    :", strict_ing)
print("Still needs caution: 'bring' is a base verb, not a gerund!")`,
          explanation:
            'Reminds students that rule-based string predicates are fast approximations—linguistically accurate morphological analysis requires lemmatizers or POS taggers (covered in Units 2 and 3).',
          expectedOutput: `Input words        : ['running', 'sing', 'king', 'ring', 'processing', 'bring']
Matched len > 4    : ['running', 'processing', 'bring']
Still needs caution: 'bring' is a base verb, not a gerund!`,
        },
      ],
    },
    challenge: {
      id: 'u1-04-challenge',
      title: 'Noise-Tolerant Token Auditor',
      problem:
        'Write a Python function `audit_tokens(tokens)` that inspects a list of mixed tokens and returns a summary dictionary with: `clean_vocab` (sorted unique lowercased alphabetic words with length >= 2), `acronyms` (sorted unique all-uppercase alphabetic tokens with length >= 2), `numbers` (list of numeric tokens), and `discarded_count` (punctuation or 1-char non-numeric tokens).',
      input:
        'A list of raw token strings containing punctuation, digits, acronyms, uppercase/lowercase words, and single letters.',
      expectedOutput:
        'A dictionary with the four keys `clean_vocab`, `acronyms`, `numbers`, and `discarded_count`.',
      constraints: [
        'Use Python standard library only.',
        'Do not lose acronyms that also appear in `clean_vocab`.',
        'Handle empty input lists gracefully.',
      ],
      hints: [
        'Use separate comprehensions for `clean_vocab`, `acronyms`, and `numbers`.',
        'Be careful not to double-count single-letter words like `"I"` or `"a"` as acronyms.',
        'Count discarded tokens as anything that is neither `isdigit()` nor `(isalpha() and len(t) >= 2)`.',
      ],
      evaluationCriteria: [
        'Accurately separates acronyms, digits, clean vocabulary, and discarded symbols.',
        'Applies case normalization properly for `clean_vocab`.',
        'Returns sorted unique lists where specified.',
      ],
      sampleSolution: `def audit_tokens(tokens):
    clean_vocab = sorted({t.lower() for t in tokens if t.isalpha() and len(t) >= 2})
    acronyms = sorted({t for t in tokens if t.isalpha() and t.isupper() and len(t) >= 2})
    numbers = [t for t in tokens if t.isdigit()]
    discarded_count = sum(
        1 for t in tokens if not t.isdigit() and not (t.isalpha() and len(t) >= 2)
    )
    return {
        "clean_vocab": clean_vocab,
        "acronyms": acronyms,
        "numbers": numbers,
        "discarded_count": discarded_count,
    }

sample = ["I", "built", "an", "NLP", "API", "in", "2026", ",", "and", "nlp", "rocked", "!"]
print(audit_tokens(sample))`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Suppose you lowercase an entire corporate email corpus before running any analysis. Which valuable signals disappear permanently, and which analyses become cleaner?',
      pairGuidance:
        'With a partner, make a two-column list: "Signals Lost by Lowercasing" (e.g., proper nouns, acronyms, shouting) vs. "Benefits Gained by Lowercasing" (e.g., accurate word counts). Decide which pipeline step order you would pick for a news classifier.',
      sampleResponses: [
        {
          persona: 'ML Engineer',
          response:
            'Lowercasing collapses "Apple" (the company) and "apple" (the fruit) into the same token, and erases acronyms like "US" vs "us". That is why we extract named entities or casing features before lowercasing.',
        },
        {
          persona: 'Search Analyst',
          response:
            'For basic keyword search and frequency statistics, lowercasing dramatically reduces vocabulary fragmentation so "Python" at the start of a sentence matches "python" in the middle.',
        },
      ],
    },
  },
  {
    id: 'u1-05',
    unitId: 'unit-1',
    order: 5,
    slug: 'simple-statistics',
    title: 'Simple Statistics',
    subtitle: 'Frequency distributions, hapax legomena, long words, collocations, and bigrams in Python',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Construct and query word frequency distributions (`FreqDist` / `Counter`) to find top-k terms and word counts.',
      'Compute cumulative frequency coverage and explain Zipf-like skew in natural language.',
      'Identify hapax legomena (words occurring once) and fine-grained selections of long, frequent words.',
      'Extract bigrams and identify meaningful collocations (words that appear together unusually often).',
    ],
    analogy: {
      title: 'A Supermarket Receipt Tallied by Item',
      everydayExample:
        'If you dump 1,000 grocery receipts into a pile, you cannot easily see what customers buy most. Tallying each item into a frequency table immediately reveals that a handful of staples (milk, bread, bananas) dominate total volume, while dozens of specialty spices appear only once.',
      nlpMapping:
        'A frequency distribution does the same for text: a tiny handful of function words ("the", "of", "and") account for a huge share of all tokens, while a long tail of rare words—hapax legomena—appear exactly once.',
      keyTakeaway:
        'Natural language is deeply skewed: counting frequencies quickly separates ubiquitous glue words from topic-bearing vocabulary.',
    },
    relatedPracticals: ['experiment-01', 'experiment-04'],
    background: {
      summary:
        'Counting how often words and word pairs appear is the foundation of statistical NLP. Bird, Klein & Loper Chapter 1.3 ("Computing with Language: Simple Statistics") introduces `FreqDist`—a specialized dictionary mapping each word type to its integer count. With a `FreqDist`, you can instantly extract the 50 most frequent tokens, measure cumulative coverage (how fast top words account for half the book), isolate `hapaxes()` (words occurring exactly once), and combine length with frequency (`len(w) > 7 and fdist[w] > 2`) to discover genuinely informative content words. Extending counts from single words to adjacent pairs gives bigrams and collocations—multi-word expressions such as "red wine" or "machine learning" whose meaning or pairing stands out beyond chance.',
      keyPoints: [
        'A frequency distribution (`FreqDist` or `collections.Counter`) maps each unique token to its occurrence count.',
        'Zipf’s Law observation: a very small fraction of word types (mostly function words) accounts for a disproportionately large share of all tokens.',
        'Hapax legomena are word types that occur exactly once in a corpus (`count == 1`).',
        'Combining frequency and word length (`len(w) >= 7 and freq[w] >= 2`) filters out both common short glue words and one-off typos.',
        'A collocation is a sequence of words (often a bigram) that co-occurs unusually often—far more than expected if words were chosen independently.',
      ],
      terminology: [
        {
          term: 'Frequency Distribution (FreqDist)',
          definition:
            'A mapping from each observed outcome (word type or length) to the total number of times it occurred in a sample.',
        },
        {
          term: 'Hapax Legomenon (pl. Hapax Legomena)',
          definition:
            'A word type that occurs exactly once in a given text or corpus.',
        },
        {
          term: 'Zipf’s Law',
          definition:
            'An empirical power-law pattern showing that a word’s frequency is roughly inversely proportional to its frequency rank.',
        },
        {
          term: 'Bigram',
          definition:
            'A contiguous sequence of two adjacent tokens `(w_i, w_{i+1})` in a text.',
        },
        {
          term: 'Collocation',
          definition:
            'A pair or sequence of words that co-occur unusually often compared to chance (e.g., "red wine", "climate change", "machine learning").',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Simple statistics turn an unreadable wall of text into actionable summaries in milliseconds. Before building neural models, data scientists routinely check word distributions, rare-word tails, and top bigrams to catch spam, data leaks, or domain keywords.',
      realWorldHook:
        'Keyword-cloud generators, trending-topic dashboards, and autocomplete suggestions all start with frequency distributions and bigram counts.',
      careerRelevance:
        'Understanding frequency skew, hapax tails, and collocations directly underpins TF-IDF weighting, Naive Bayes smoothing, subword tokenization (BPE), and evaluation of rare-word errors.',
    },
    problemStatement: {
      statement:
        'Given a multi-sentence corpus, compute its word-frequency distribution, cumulative top-k coverage, word-length distribution, hapax legomena, fine-grained long frequent words, and scored bigram collocations.',
      inputs:
        'A plain-text corpus (e.g., a collection of technology and environment paragraphs).',
      expectedOutput:
        'A ranked frequency table, cumulative percentage coverage curve (text-based), list of hapaxes, long frequent keywords, and top bigram collocations ranked by Pointwise Mutual Information (PMI) or association score.',
      keyChallenges: [
        'Recognizing that raw most-common bigrams are often dominated by pairs of stopwords like `("of", "the")` or `("in", "the")`.',
        'Applying a minimum frequency threshold before ranking collocations so two rare words that happened to sit next to each other once do not dominate PMI.',
        'Interpreting word-length frequency distributions separately from word-type frequency distributions.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-05-rq1',
        question:
          'If you ask for the 10 most frequent bigrams in an English novel without filtering stopwords, why will pairs like `("of", "the")` and `("in", "the")` top the list instead of meaningful phrases?',
        hint: 'Think about how often individual function words appear everywhere.',
        explanation:
          'Because "of", "in", and "the" are extraordinarily frequent, they collide adjacent to each other constantly by pure chance—even though they carry little topical meaning.',
        sampleAnswer:
          'Stopwords like "the", "of", and "in" occur so often that they pair up by sheer probability. To surface real collocations like "white whale" or "machine learning", we either filter stopwords or use an association score like PMI with a minimum count.',
      },
      {
        id: 'u1-05-rq2',
        question:
          'Why can a single huge document have almost half of its unique vocabulary be hapax legomena (words appearing only once)?',
        hint: 'Think about Zipf’s Law and its long tail of rare words.',
        explanation:
          'Real languages have a heavy long tail: proper nouns, specialized terms, rare inflections, compound words, and typos keep appearing as new text is added, producing many count-1 entries.',
        sampleAnswer:
          'Because natural language follows a Zipf-like distribution, a few words repeat heavily while thousands of specific nouns, names, and rare adjectives appear only once in the sample.',
      },
      {
        id: 'u1-05-rq3',
        question:
          'How does filtering for `len(w) > 6 and freq[w] >= 2` immediately improve keyword discovery compared to `freq.most_common(10)`?',
        hint: 'What types of words are typically short? What types are typically repeated and long?',
        explanation:
          'Short words are dominated by closed-class function words ("the", "is", "to", "and"). Requiring length filters them out, while requiring `freq >= 2` removes one-off typos or incidental mentions.',
        sampleAnswer:
          'Requiring longer words skips short glue words like "the" and "and", while requiring `freq >= 2` removes one-off rare words. The survivors are typically the recurring domain concepts of the document.',
      },
    ],
    methodology: {
      overview:
        'Statistical profiling aggregates token counts into a frequency table, inspects the head (top-k coverage) and tail (hapaxes), applies multi-criteria selection (`length + frequency`), and extends counting to pairs of adjacent words (bigrams) scored by association strength.',
      algorithmSteps: [
        'Tokenize and lowercase the corpus to build a clean list of alphabetic words.',
        'Build a word-frequency distribution `fdist = Counter(tokens)` (equivalent to `nltk.FreqDist(tokens)`).',
        'Compute cumulative token coverage across the top-k most frequent words to observe Zipf-like concentration.',
        'Extract hapax legomena (`[w for w, c in fdist.items() if c == 1]`) and long frequent words (`len(w) >= 7 and c >= 2`).',
        'Build a bigram frequency table over adjacent pairs `(tokens[i], tokens[i+1])`.',
        'Score candidate bigrams (with `bigram_count >= 2`) using Pointwise Mutual Information (PMI) to surface true collocations.',
      ],
      mathRepresentation: {
        formula: '\\mathrm{PMI}(x, y) = \\log_2 \\frac{P(x, y)}{P(x)\\,P(y)} = \\log_2 \\frac{c(x, y) \\cdot N}{c(x)\\,c(y)}',
        explanation:
          'Pointwise Mutual Information compares how often two words actually occur together (`P(x, y)`) against how often they would occur together if they were completely independent (`P(x)P(y)`). High positive PMI signals a strong collocation.',
        variables: [
          { symbol: 'c(x, y)', meaning: 'Observed count of the bigram `(x, y)` in the corpus.' },
          { symbol: 'c(x), c(y)', meaning: 'Individual unigram counts of words `x` and `y`.' },
          { symbol: 'N', meaning: 'Total number of tokens (or bigrams) in the corpus.' },
          { symbol: '\\mathrm{PMI}(x, y)', meaning: 'Association score in bits; > 0 means stronger than chance co-occurrence.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Unigram FreqDist',
          input: 'Clean lowercased token list',
          operation: 'Counter(tokens)',
          output: '{"the": 14, "language": 5, "models": 4, ...}',
        },
        {
          stage: '2. Head vs Tail',
          input: 'FreqDist object',
          operation: 'Top-5 cumulative share; count == 1',
          output: 'Top 5 cover ~30% of tokens; hapax list extracted',
        },
        {
          stage: '3. Fine-Grained Selection',
          input: 'FreqDist items',
          operation: '[w for w, c in fdist.items() if len(w) >= 7 and c >= 2]',
          output: 'Recurring domain keywords',
        },
        {
          stage: '4. Collocation Ranking',
          input: 'Bigram & unigram counts (min freq 2)',
          operation: 'Compute PMI(x, y) and sort descending',
          output: '[("machine", "learning"), ("natural", "language"), ...]',
        },
      ],
      diagram: {
        title: 'Statistical Views Built from a Single Token Sequence',
        caption:
          'All four core Chapter 1.3 statistics derive directly from the same ordered token list.',
        type: 'flow',
        nodes: [
          { id: 's1', label: 'Clean Tokens', sublabel: 'Lowercased alpha list' },
          { id: 's2', label: 'FreqDist (Unigrams)', sublabel: 'Counts & cumulative share' },
          { id: 's3', label: 'Hapaxes & Long Words', sublabel: 'Tail & topical selection', highlight: true },
          { id: 's4', label: 'Bigrams & PMI', sublabel: 'Collocation discovery', highlight: true },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Search & SEO Keyword Discovery',
        application:
          'Extracting frequent domain terms and multi-word collocations (like "cloud security" or "electric vehicle") from product descriptions.',
        impact:
          'Helps teams target real customer phrasing rather than guessing keywords.',
      },
      {
        domain: 'Medical & Scientific Mining',
        application:
          'Detecting recurring clinical bigrams such as "blood pressure" or "adverse event" across research abstracts.',
        impact:
          'Surfaces key multi-word concepts that single-word counts split apart.',
      },
      {
        domain: 'Trend & Social Monitoring',
        application:
          'Comparing today’s word frequency distribution against last week’s baseline to spot sudden spikes.',
        impact:
          'Detects breaking incidents, outages, and viral topics in near real time.',
      },
      {
        domain: 'Language Learning & Dictionaries',
        application:
          'Identifying high-frequency core vocabulary and natural word pairings for curriculum design.',
        impact:
          'Focuses learners on the top words covering the largest share of everyday reading.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-05-simple-statistics.ipynb',
      primaryLanguage: 'python',
      overview:
        'Builds an offline-safe `FreqDist` workflow using `collections.Counter` and `math.log2`: explores top-k cumulative coverage, hapax legomena, long frequent words, word-length distributions, bigrams, and PMI-ranked collocations.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Tokenize Sample Corpus',
          language: 'python',
          code: `import re
import math
from collections import Counter

corpus = """
Natural language processing combines machine learning and linguistics to analyze human text.
Modern natural language models learn statistical patterns from large text collections.
In machine learning, clean data and careful evaluation matter more than complex tricks.
Natural language tools help search engines, translation apps, and clinical note systems.
Teams building machine learning pipelines inspect word frequency, bigrams, and rare words first.
"""

tokens = [w.lower() for w in re.findall(r"[A-Za-z]+", corpus)]
print(f"Total tokens : {len(tokens)}")
print(f"Unique types : {len(set(tokens))}")`,
          explanation:
            'Loads a compact domain corpus focused on NLP and machine learning so recurring collocations and hapax words appear clearly.',
          expectedOutput: `Total tokens : 67
Unique types : 48`,
        },
        {
          cellNumber: 2,
          title: 'Build a Frequency Distribution (FreqDist Equivalent)',
          language: 'python',
          code: `fdist = Counter(tokens)

print("Top 10 most frequent words:")
for word, count in fdist.most_common(10):
    bar = "#" * (count * 3)
    print(f"  {word:<12} {count:2d} | {bar}")`,
          explanation:
            'Uses `collections.Counter` (which behaves just like `nltk.FreqDist` for counting and `most_common`) and prints an ASCII bar chart of the top 10 words.',
          expectedOutput: `Top 10 most frequent words:
  and           5 | ###############
  language      4 | ############
  natural       3 | #########
  machine       3 | #########
  learning      3 | #########
  ...`,
        },
        {
          cellNumber: 3,
          title: 'Cumulative Coverage of Top-K Words',
          language: 'python',
          code: `total = len(tokens)
running = 0
print(f"{'Rank':<5} {'Word':<12} {'Count':>5} {'Cum %':>8}")
print("-" * 34)
for rank, (word, count) in enumerate(fdist.most_common(10), start=1):
    running += count
    pct = 100.0 * running / total
    print(f"{rank:<5} {word:<12} {count:>5} {pct:>7.1f}%")`,
          explanation:
            'Tracks the cumulative percentage of all corpus tokens accounted for by the top-k most frequent word types—demonstrating Zipf-like concentration.',
          expectedOutput: `Rank  Word         Count    Cum %
----------------------------------
1     and              5     7.5%
2     language         4    13.4%
3     natural          3    17.9%
4     machine          3    22.4%
5     learning         3    26.9%
...`,
        },
        {
          cellNumber: 4,
          title: 'Identify Hapax Legomena (Count == 1)',
          language: 'python',
          code: `hapaxes = sorted(w for w, c in fdist.items() if c == 1)
print(f"Hapax legomena count: {len(hapaxes)} out of {len(fdist)} types ({100*len(hapaxes)/len(fdist):.1f}%)")
print("Sample hapaxes:", hapaxes[:12])`,
          explanation:
            'Finds words occurring exactly once in the corpus, showing how large the rare-word tail already is even in a short paragraph.',
          expectedOutput: `Hapax legomena count: 38 out of 48 types (79.2%)
Sample hapaxes: ['analyze', 'apps', 'building', 'careful', 'clean', 'collections', 'combines', 'complex', 'data', 'engines', 'evaluation', 'first']`,
        },
        {
          cellNumber: 5,
          title: 'Fine-Grained Selection: Long & Frequent Words',
          language: 'python',
          code: `topical_keywords = sorted(
    w for w, c in fdist.items()
    if len(w) >= 7 and c >= 2
)
print("Long & frequent words (len>=7, count>=2):")
for w in topical_keywords:
    print(f"  {w:<12} (len={len(w)}, count={fdist[w]})")`,
          explanation:
            'Directly mirrors the classic Bird, Klein & Loper selection rule combining length and frequency to isolate recurring content words.',
          expectedOutput: `Long & frequent words (len>=7, count>=2):
  language     (len=8, count=4)
  learning     (len=8, count=3)
  machine      (len=7, count=3)
  natural      (len=7, count=3)`,
        },
        {
          cellNumber: 6,
          title: 'Word-Length Frequency Distribution',
          language: 'python',
          code: `len_dist = Counter(len(w) for w in tokens)
print("Word-length distribution (length : count):")
for length in sorted(len_dist):
    count = len_dist[length]
    print(f"  len={length:2d} : {count:2d} | {'*' * count}")
print("Most common word length:", len_dist.most_common(1)[0])`,
          explanation:
            'Demonstrates that frequency distributions work on any measurable property of a text—here, token character lengths.',
          expectedOutput: `Word-length distribution (length : count):
  len= 2 :  3 | ***
  len= 3 :  8 | ********
  len= 4 : 11 | ***********
  ...`,
        },
        {
          cellNumber: 7,
          title: 'Extract Bigrams & Compare Raw Frequencies',
          language: 'python',
          code: `bigrams = list(zip(tokens, tokens[1:]))
bigram_dist = Counter(bigrams)

print(f"Total bigrams : {len(bigrams)}")
print("Top 6 raw bigrams:")
for pair, count in bigram_dist.most_common(6):
    print(f"  {str(pair):<28} -> {count}")`,
          explanation:
            'Uses `zip(tokens, tokens[1:])` to extract all adjacent word pairs cleanly and counts them with `Counter`.',
          expectedOutput: `Total bigrams : 66
Top 6 raw bigrams:
  ('natural', 'language')      -> 3
  ('machine', 'learning')      -> 3
  ('language', 'processing')   -> 1
  ...`,
        },
        {
          cellNumber: 8,
          title: 'Discover Collocations Using PMI',
          language: 'python',
          code: `def score_collocations(unigram_counts, bigram_counts, n_tokens, min_freq=2):
    scored = []
    for (w1, w2), c_pair in bigram_counts.items():
        if c_pair < min_freq:
            continue
        pmi = math.log2((c_pair * n_tokens) / (unigram_counts[w1] * unigram_counts[w2]))
        scored.append(((w1, w2), c_pair, round(pmi, 2)))
    return sorted(scored, key=lambda item: item[2], reverse=True)

collocations = score_collocations(fdist, bigram_dist, len(tokens), min_freq=2)
print("Top collocations (min_freq=2):")
for pair, freq, pmi in collocations:
    print(f"  {pair[0]} {pair[1]:<12} | count={freq} | PMI={pmi:.2f} bits")`,
          explanation:
            'Ranks recurring bigrams by Pointwise Mutual Information (PMI) to surface word pairs that strongly attract each other beyond chance.',
          expectedOutput: `Top collocations (min_freq=2):
  machine learning     | count=3 | PMI=4.48 bits
  natural language     | count=3 | PMI=4.07 bits`,
        },
      ],
    },
    challenge: {
      id: 'u1-05-challenge',
      title: 'Stopword-Aware Collocation Finder',
      problem:
        'Write a Python function `find_top_bigrams(tokens, stopwords, top_k=5)` that ignores any bigram containing a stopword, counts the remaining adjacent word pairs, and returns the top-k bigrams with their counts.',
      input:
        'A list of lowercased alphabetic tokens, a set of stopwords, and an integer `top_k`.',
      expectedOutput:
        'A list of up to `top_k` tuples of the form `((w1, w2), count)` sorted from highest to lowest count.',
      constraints: [
        'Use Python standard library (`collections.Counter`).',
        'A bigram `(w1, w2)` is excluded if either `w1` OR `w2` is in `stopwords`.',
        'Do not delete stopwords before forming bigrams (only filter bigrams formed from original adjacent words).',
      ],
      hints: [
        'Generate adjacent pairs from the original `tokens` using `zip(tokens, tokens[1:])`.',
        'Filter pairs with `if w1 not in stopwords and w2 not in stopwords`.',
        'Use `Counter(...).most_common(top_k)`.',
      ],
      evaluationCriteria: [
        'Forms bigrams from genuinely adjacent words before filtering.',
        'Correctly excludes bigrams containing any stopword.',
        'Returns accurate top-k counts in descending order.',
      ],
      sampleSolution: `from collections import Counter

def find_top_bigrams(tokens, stopwords, top_k=5):
    stops = {s.lower() for s in stopwords}
    pairs = [
        (w1, w2)
        for w1, w2 in zip(tokens, tokens[1:])
        if w1 not in stops and w2 not in stops
    ]
    return Counter(pairs).most_common(top_k)

sample = "the natural language model uses deep learning and natural language data for deep learning".split()
stops = {"the", "and", "for", "of", "in"}
print(find_top_bigrams(sample, stops, top_k=3))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Why is it risky to remove stopwords *before* forming bigrams if your goal is to discover accurate multi-word phrases?',
      pairGuidance:
        'Trace the sentence "Department of Computer Science" with a partner. Compare the bigrams produced if you remove "of" first versus filtering stopword bigrams afterward.',
      sampleResponses: [
        {
          persona: 'NLP Teaching Assistant',
          response:
            'If you delete "of" first, "Department" and "Computer" falsely become neighbors, creating a phantom bigram `("department", "computer")` that never appeared in the text.',
        },
        {
          persona: 'Applied ML Student',
          response:
            'Even worse, deleting negation stopwords like "not" turns "not good" into just "good", completely flipping sentiment in bigram features.',
        },
      ],
    },
  },
  {
    id: 'u1-06',
    unitId: 'unit-1',
    order: 6,
    slug: 'automatic-natural-language-understanding',
    title: 'Automatic Natural Language Understanding',
    subtitle: 'WSD, pronoun resolution, machine translation, spoken dialogue, and textual entailment',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO1'],
    bloomLevel: 'Understand',
    learningObjectives: [
      'Describe the five classic Natural Language Understanding (NLU) tasks highlighted in Bird, Klein & Loper Chapter 1.5.',
      'Explain why Word Sense Disambiguation (WSD) and Pronoun Resolution (anaphora/coreference) require context beyond single words.',
      'Differentiate textual entailment (RTE) from simple keyword overlap.',
      'Prototype a simple offline context-clue WSD and rule-based pronoun resolver in Python.',
    ],
    analogy: {
      title: 'A Detective Reading Between the Lines',
      everydayExample:
        'Suppose a detective reads the note: "The thieves stole the paintings because they were valuable." Even though the sentence never explicitly repeats the word "paintings", the detective instantly knows "they" refers to the paintings—not the thieves.',
      nlpMapping:
        'Automatic Natural Language Understanding (NLU) is that step from reading surface words to grasping who did what to whom, which meaning of a word applies, whether one statement logically implies another, and how to reply coherently in dialogue.',
      keyTakeaway:
        'True understanding requires world knowledge, discourse tracking, and context—not just dictionary lookup.',
    },
    relatedPracticals: ['experiment-05', 'experiment-09'],
    background: {
      summary:
        'After covering counting and Python filtering, Bird, Klein & Loper Chapter 1.5 ("Automatic Natural Language Understanding") steps back to ask the grand question of NLP: what does it actually take for a machine to *understand* language? Rather than defining understanding abstractly, the chapter showcases five concrete benchmark problems that have shaped decades of NLP research: (1) Word Sense Disambiguation (WSD), choosing the intended sense of a polysemous word from context; (2) Pronoun Resolution (anaphora/coreference), linking pronouns like "they" or "it" back to the right entity; (3) Generating Language Output & Machine Translation, producing fluent text in another language while preserving meaning; (4) Spoken Dialogue Systems, combining speech recognition, intent tracking, and natural responses; and (5) Recognizing Textual Entailment (RTE), deciding whether a hypothesis logically follows from a premise text.',
      keyPoints: [
        'Word Sense Disambiguation (WSD) selects the right dictionary sense of an ambiguous word (e.g., "serve" in tennis vs. restaurant vs. law).',
        'Pronoun Resolution (coreference/anaphora) links referring expressions ("he", "she", "it", "they") to their antecedents using syntax and world knowledge.',
        'The classic Winograd contrast—"The thieves stole the paintings because they were *sold* / *caught*"—proves pronoun resolution often needs commonsense reasoning.',
        'Machine Translation (MT) maps meaning across languages whose word orders, idioms, and grammatical genders differ dramatically.',
        'Textual Entailment (RTE) tests whether Text `T` logically implies Hypothesis `H` (entailment, contradiction, or neutral).',
      ],
      terminology: [
        {
          term: 'Word Sense Disambiguation (WSD)',
          definition:
            'The task of determining which specific meaning (sense) of an ambiguous word is intended in a given sentence or passage.',
        },
        {
          term: 'Anaphora / Coreference Resolution',
          definition:
            'Identifying when two expressions in a text—such as a noun phrase and a later pronoun—refer to the same real-world entity.',
        },
        {
          term: 'Antecedent',
          definition:
            'The earlier word or noun phrase to which a pronoun (like "it" or "they") refers.',
        },
        {
          term: 'Recognizing Textual Entailment (RTE)',
          definition:
            'Determining whether a human reading a premise text `T` would typically infer that a hypothesis `H` is most likely true.',
        },
        {
          term: 'Spoken Dialogue System',
          definition:
            'An interactive pipeline integrating speech recognition, language understanding, dialogue management, and speech/text generation.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Counting words tells you *what* was mentioned; NLU tells you *what it means*. Question answering, fact verification, intelligent assistants, and high-accuracy translation all fail when systems confuse word senses, misattach pronouns, or mistake contradiction for entailment.',
      realWorldHook:
        'When you ask a voice assistant, "Book a table for two at the place we visited last week—actually, make it three," the assistant must combine speech recognition, coreference ("it" = the table/reservation), and dialogue state tracking.',
      careerRelevance:
        'Even in the era of large language models, WSD, coreference, translation quality, and entailment (used heavily in RAG fact-checking and hallucination detection) remain core evaluation benchmarks for production AI systems.',
    },
    problemStatement: {
      statement:
        'Build a lightweight, offline-safe Python prototype demonstrating three core NLU tasks: context-clue Word Sense Disambiguation (Lesk-style overlap), simple rule-based pronoun antecedent selection, and lexical-overlap Textual Entailment checking (including basic negation detection).',
      inputs:
        'Short English sentences containing ambiguous words (`"bank"`, `"serve"`), pronouns (`"it"`, `"they"`), and `(premise, hypothesis)` pairs.',
      expectedOutput:
        'Predicted word sense with overlap evidence, candidate antecedent resolution with reasoning, and an entailment label (`ENTAILMENT`, `CONTRADICTION`, or `NEUTRAL`).',
      keyChallenges: [
        'Recognizing that dictionary-overlap WSD (Lesk) fails when context uses synonyms not explicitly listed in a gloss.',
        'Seeing where simple recency/agreement rules for pronoun resolution break on commonsense Winograd-style sentences.',
        'Handling negation and antonym cues so a hypothesis with high word overlap is not falsely labeled as entailed.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-06-rq1',
        question:
          'Compare these two sentences: (A) "The city council refused the demonstrators a permit because they feared violence." (B) "The city council refused the demonstrators a permit because they advocated violence." Who is "they" in each sentence?',
        hint: 'Notice both sentences have identical grammar; only one verb changes.',
        explanation:
          'This famous Winograd Schema example shows that syntactic rules alone cannot resolve pronouns. Choosing the right antecedent requires commonsense reasoning about how councils and demonstrators behave.',
        sampleAnswer:
          'In (A), "they" refers to the city council (who feared violence). In (B), "they" refers to the demonstrators (who advocated violence). Because only one word changed while the grammar stayed identical, resolving "they" requires world knowledge.',
      },
      {
        id: 'u1-06-rq2',
        question:
          'In the pair Premise: "The company did not acquire the startup." / Hypothesis: "The company acquired the startup.", why does simple word overlap fail catastrophically?',
        hint: 'Compute how many content words the two sentences share.',
        explanation:
          'Both sentences share nearly 100% of their content words ("company", "acquire/acquired", "startup"). The single negation word "not" completely reverses the truth value.',
        sampleAnswer:
          'Simple overlap sees almost identical vocabulary and wrongly predicts entailment, even though the word "not" makes the hypothesis a direct contradiction.',
      },
      {
        id: 'u1-06-rq3',
        question:
          'Why is translating an idiom literally word-for-word usually wrong in Machine Translation?',
        hint: 'Think of an English idiom like "break a leg" or "piece of cake".',
        explanation:
          'Idioms have non-compositional meanings: the meaning of the whole phrase cannot be assembled by looking up each individual word in a bilingual dictionary.',
        sampleAnswer:
          'Translating "piece of cake" literally produces a phrase about dessert instead of meaning "very easy." Good MT translates the intended sense and cultural equivalent, not word-by-word strings.',
      },
    ],
    methodology: {
      overview:
        'Classical NLU prototypes break understanding into interpretable sub-tasks. Here we implement a simplified Lesk-style word-sense disambiguator (overlapping sentence words against sense definitions), a number-aware pronoun resolver, and a negation-aware textual entailment baseline.',
      algorithmSteps: [
        'For WSD: tokenize the target sentence into content words and compare them against the gloss/clue words of each candidate dictionary sense.',
        'Select the sense with the maximum overlap score (falling back to the most frequent default sense on ties).',
        'For Pronoun Resolution: detect pronouns (`it`, `he`, `she`, `they`) and scan prior noun candidates matching basic singular/plural agreement.',
        'For Textual Entailment (RTE): tokenize Premise `T` and Hypothesis `H`, detect negation markers, and compute the fraction of hypothesis content words supported by `T`.',
        'Combine overlap ratio with negation parity (same polarity vs. flipped polarity) to output `ENTAILMENT`, `CONTRADICTION`, or `NEUTRAL`.',
      ],
      mathRepresentation: {
        formula: '\\hat{s} = \\arg\\max_{s \\in S(w)} \\bigl|\\, \\mathrm{context}(w) \\cap \\mathrm{gloss}(s) \\,\\bigr|',
        explanation:
          'The simplified Lesk algorithm picks the sense `s` from the candidate senses `S(w)` whose definition/example words share the largest intersection with the context words surrounding the target word `w`.',
        variables: [
          { symbol: 'S(w)', meaning: 'Set of candidate dictionary senses for ambiguous word `w`.' },
          { symbol: '\\mathrm{context}(w)', meaning: 'Set of normalized content words appearing in the sentence around `w`.' },
          { symbol: '\\mathrm{gloss}(s)', meaning: 'Set of normalized words in the definition or clue list for sense `s`.' },
          { symbol: '\\hat{s}', meaning: 'The selected best-matching word sense.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. WSD (Lesk)',
          input: '"She deposited cash at the river-front bank branch."',
          operation: 'Overlap context words with sense glosses',
          output: 'Overlap with finance ("deposited", "cash", "branch") > river',
        },
        {
          stage: '2. Pronoun Resolution',
          input: '"The servers restarted after they overheated."',
          operation: 'Check plural antecedent before "they"',
          output: '"they" -> "servers" (plural match)',
        },
        {
          stage: '3. Textual Entailment',
          input: 'T: "Riya did not cancel the flight." | H: "Riya canceled the flight."',
          operation: 'Check content overlap + negation parity',
          output: 'High overlap + flipped negation -> CONTRADICTION',
        },
      ],
      diagram: {
        title: 'Five Classic Challenges of Automatic NLU (Bird, Klein & Loper Ch. 1.5)',
        caption:
          'Moving from surface text counting to understanding requires solving interacting semantic and discourse problems.',
        type: 'table',
        tableHeaders: ['NLU Task', 'Core Question', 'Classic Example', 'Why It Is Hard'],
        tableRows: [
          ['Word Sense Disambiguation', 'Which meaning is intended?', '"bank" (river vs. money)', 'Polysemy & subtle context clues'],
          ['Pronoun Resolution', 'Who/what does a pronoun refer to?', '"they feared" vs "they advocated"', 'Requires commonsense reasoning'],
          ['Machine Translation', 'How to express the same meaning?', 'Idioms & word-order shifts', 'Non-literal phrasing & grammar gaps'],
          ['Spoken Dialogue', 'What does the user want next?', 'Multi-turn booking requests', 'ASR errors & changing user goals'],
          ['Textual Entailment (RTE)', 'Does T logically imply H?', 'Premise with negation vs H', 'Paraphrases & logical inference'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'RAG & Hallucination Checking',
        application:
          'Using Natural Language Inference (entailment vs. contradiction) to verify whether an LLM answer is truly grounded in retrieved documents.',
        impact:
          'Catches fabricated claims before displaying answers to users.',
      },
      {
        domain: 'Virtual Assistants & Customer Bots',
        application:
          'Combining spoken dialogue tracking, intent classification, and coreference ("reschedule it to Friday") across multi-turn chats.',
        impact:
          'Produces natural, context-aware conversations instead of repetitive scripted menus.',
      },
      {
        domain: 'Multilingual Communication',
        application:
          'Neural machine translation systems handling real-time documents, captions, and support tickets across language pairs.',
        impact:
          'Connects global teams and lowers translation turnaround time drastically.',
      },
      {
        domain: 'Information Extraction & Knowledge Graphs',
        application:
          'Resolving pronouns and disambiguating entities so facts spread across multiple sentences link to the correct database record.',
        impact:
          'Turns messy articles into clean, queryable facts about people, companies, and events.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-06-automatic-nlu.ipynb',
      primaryLanguage: 'python',
      overview:
        'Implements compact, offline-safe Python prototypes for the core Chapter 1.5 NLU tasks: simplified Lesk Word Sense Disambiguation, a basic pronoun resolver (highlighting Winograd limits), and a negation-aware textual entailment checker.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Shared Tokenization Helper',
          language: 'python',
          code: `import re

STOPWORDS = {
    "a", "an", "the", "is", "are", "was", "were", "in", "on", "at",
    "to", "of", "for", "and", "or", "with", "by", "from", "because"
}

def content_words(text):
    return {
        w.lower()
        for w in re.findall(r"[A-Za-z]+", text)
        if w.lower() not in STOPWORDS
    }

print("Helper ready. Sample:", sorted(content_words("The city council refused the permit.")))`,
          explanation:
            'Defines a minimal stopword-filtering helper used across our offline WSD and textual entailment prototypes.',
          expectedOutput: `Helper ready. Sample: ['city', 'council', 'permit', 'refused']`,
        },
        {
          cellNumber: 2,
          title: 'Define Mini Sense Inventory for WSD',
          language: 'python',
          code: `sense_lexicon = {
    "bank": {
        "finance": "money cash deposit loan account savings branch interest credit",
        "river": "water stream shore flood boat mud edge bridge valley",
    },
    "serve": {
        "tennis": "ball racket court match net ace game point",
        "food": "table dinner restaurant meal plate waiter chef menu",
        "law": "notice summons court legal document deliver party",
    },
}

print("Loaded ambiguous words:", list(sense_lexicon.keys()))`,
          explanation:
            'Stores small dictionary-like glosses representing competing senses of "bank" and "serve".',
          expectedOutput: `Loaded ambiguous words: ['bank', 'serve']`,
        },
        {
          cellNumber: 3,
          title: 'Simplified Lesk Word Sense Disambiguation',
          language: 'python',
          code: `def simple_lesk(sentence, target_word):
    ctx = content_words(sentence) - {target_word.lower()}
    candidates = sense_lexicon[target_word.lower()]
    best_sense, best_overlap = None, set()
    for sense_name, gloss in candidates.items():
        overlap = ctx & content_words(gloss)
        if len(overlap) > len(best_overlap):
            best_sense, best_overlap = sense_name, overlap
    return best_sense, sorted(best_overlap)

tests = [
    ("She deposited cash into her savings account at the bank.", "bank"),
    ("We sat on the grassy bank watching the boat on the water.", "bank"),
    ("The waiter will serve dinner at our table in the restaurant.", "serve"),
    ("She hit an ace on her very first serve in the match.", "serve"),
]

for sent, word in tests:
    sense, cues = simple_lesk(sent, word)
    print(f"[{word} -> {sense}] cues={cues} | {sent}")`,
          explanation:
            'Computes the set intersection between sentence context words and each candidate sense’s gloss to pick the most likely meaning.',
          expectedOutput: `[bank -> finance] cues=['account', 'cash', 'savings'] | She deposited cash into her savings account at the bank.
[bank -> river] cues=['boat', 'water'] | We sat on the grassy bank watching the boat on the water.
[serve -> food] cues=['dinner', 'restaurant', 'table', 'waiter'] | The waiter will serve dinner at our table in the restaurant.
[serve -> tennis] cues=['ace', 'match'] | She hit an ace on her very first serve in the match.`,
        },
        {
          cellNumber: 4,
          title: 'Rule-Based Pronoun Resolution Prototype',
          language: 'python',
          code: `def naive_resolve_they(sentence, candidates):
    # Naive heuristic: picks the most recent plural candidate mentioned before 'they'
    low = sentence.lower()
    pron_pos = low.find("they")
    best, best_pos = None, -1
    for cand in candidates:
        pos = low.find(cand.lower())
        if 0 <= pos < pron_pos and pos > best_pos:
            best, best_pos = cand, pos
    return best

s1 = "The servers restarted after they overheated."
print("S1:", s1, "-> they =", naive_resolve_they(s1, ["servers", "updates"]))

w1 = "The city council refused the demonstrators a permit because they feared violence."
w2 = "The city council refused the demonstrators a permit because they advocated violence."
print("Winograd A ->", naive_resolve_they(w1, ["city council", "demonstrators"]), "(human: city council)")
print("Winograd B ->", naive_resolve_they(w2, ["city council", "demonstrators"]), "(human: demonstrators)")`,
          explanation:
            'Shows how a simple recency rule handles easy sentences yet gets Winograd A wrong—demonstrating why true coreference needs semantic/commonsense understanding.',
          expectedOutput: `S1: The servers restarted after they overheated. -> they = servers
Winograd A -> demonstrators (human: city council)
Winograd B -> demonstrators (human: demonstrators)`,
        },
        {
          cellNumber: 5,
          title: 'Toy Phrase-Based Machine Translation Check',
          language: 'python',
          code: `gloss_en_es = {
    "good": "bueno", "morning": "mañana", "friend": "amigo",
    "water": "agua", "please": "por favor",
}

def word_by_word_translate(phrase):
    return " ".join(gloss_en_es.get(w.lower(), w) for w in phrase.split())

print("Simple phrase:", word_by_word_translate("good morning friend"))
print("Idiom hazard :", "Literal word-by-word fails on idioms like 'break a leg'!")`,
          explanation:
            'Illustrates the difference between naive dictionary substitution and meaning-preserving translation.',
          expectedOutput: `Simple phrase: bueno mañana amigo
Idiom hazard : Literal word-by-word fails on idioms like 'break a leg'!`,
        },
        {
          cellNumber: 6,
          title: 'Mini Spoken-Dialogue Intent Router',
          language: 'python',
          code: `def route_dialogue(utterance):
    low = utterance.lower()
    if any(k in low for k in ["book", "reserve", "table"]):
        return "INTENT_BOOK_TABLE -> Sure, for how many guests and what time?"
    if any(k in low for k in ["weather", "rain", "forecast"]):
        return "INTENT_WEATHER -> Let me check today's local forecast."
    if any(k in low for k in ["cancel", "stop"]):
        return "INTENT_CANCEL -> Your request has been cancelled."
    return "INTENT_FALLBACK -> Could you please rephrase that?"

for msg in ["Please book a table for three.", "Will it rain tomorrow?", "Cancel my booking."]:
    print(f"User: {msg}\\nBot : {route_dialogue(msg)}\\n")`,
          explanation:
            'Shows how a minimal dialogue manager maps user utterances to structured intents and generates appropriate follow-up responses.',
          expectedOutput: `User: Please book a table for three.
Bot : INTENT_BOOK_TABLE -> Sure, for how many guests and what time?

User: Will it rain tomorrow?
Bot : INTENT_WEATHER -> Let me check today's local forecast.

User: Cancel my booking.
Bot : INTENT_CANCEL -> Your request has been cancelled.`,
        },
        {
          cellNumber: 7,
          title: 'Negation-Aware Textual Entailment (RTE) Checker',
          language: 'python',
          code: `NEGATIONS = {"not", "never", "no", "none", "neither"}

def has_negation(text):
    return any(w.lower() in NEGATIONS for w in re.findall(r"[A-Za-z]+", text))

def check_entailment(premise, hypothesis):
    p_words = content_words(premise) - NEGATIONS
    h_words = content_words(hypothesis) - NEGATIONS
    if not h_words:
        return "NEUTRAL", 0.0
    overlap_ratio = len(p_words & h_words) / len(h_words)
    neg_mismatch = has_negation(premise) != has_negation(hypothesis)

    if overlap_ratio >= 0.75 and neg_mismatch:
        return "CONTRADICTION", round(overlap_ratio, 2)
    if overlap_ratio >= 0.75:
        return "ENTAILMENT", round(overlap_ratio, 2)
    return "NEUTRAL", round(overlap_ratio, 2)

pairs = [
    ("The company acquired the startup in 2025.", "The company acquired the startup."),
    ("The company did not acquire the startup.", "The company acquired the startup."),
    ("The library closes at 9 PM on Fridays.", "The museum opens early on Sundays."),
]

for t, h in pairs:
    label, score = check_entailment(t, h)
    print(f"[{label:<13} | overlap={score:.2f}] T='{t}' -> H='{h}'")`,
          explanation:
            'Combines content-word overlap with negation-parity checking to separate entailment from contradiction on simple benchmark pairs.',
          expectedOutput: `[ENTAILMENT    | overlap=1.00] T='The company acquired the startup in 2025.' -> H='The company acquired the startup.'
[CONTRADICTION | overlap=0.75] T='The company did not acquire the startup.' -> H='The company acquired the startup.'
[NEUTRAL       | overlap=0.00] T='The library closes at 9 PM on Fridays.' -> H='The museum opens early on Sundays.'`,
        },
        {
          cellNumber: 8,
          title: 'Reflection Output: Where Surface Heuristics Break',
          language: 'python',
          code: `paraphrase_t = "The startup was purchased by the tech giant."
paraphrase_h = "The company acquired the startup."
label, score = check_entailment(paraphrase_t, paraphrase_h)

print("Premise    :", paraphrase_t)
print("Hypothesis :", paraphrase_h)
print(f"Heuristic  : {label} (overlap={score:.2f})")
print("Why it missed: 'purchased' and 'acquired' are synonyms with zero exact string overlap!")`,
          explanation:
            'Demonstrates the fundamental limitation of surface overlap: understanding paraphrases requires lexical knowledge (WordNet, Unit 1) or semantic embeddings (Unit 3–4).',
          expectedOutput: `Premise    : The startup was purchased by the tech giant.
Hypothesis : The company acquired the startup.
Heuristic  : NEUTRAL (overlap=0.33)
Why it missed: 'purchased' and 'acquired' are synonyms with zero exact string overlap!`,
        },
      ],
    },
    challenge: {
      id: 'u1-06-challenge',
      title: 'Mini Lesk Disambiguator with Fallback & Scoring',
      problem:
        'Extend the simplified Lesk WSD function into `disambiguate_with_scores(sentence, target_word, lexicon)` so it returns a ranked list of `(sense_name, overlap_count, matched_words)` tuples and falls back to the first listed sense (marked `"default"`) when no gloss words overlap with the sentence.',
      input:
        'A sentence string, an ambiguous target word, and a lexicon dictionary mapping `target_word -> {sense_name: gloss}`.',
      expectedOutput:
        'A dictionary with keys `"predicted_sense"`, `"reason"` (`"overlap"` or `"default"`), and `"ranking"` sorted by descending overlap count.',
      constraints: [
        'Exclude stopwords and the target word itself from overlap matching.',
        'Match case-insensitively.',
        'Handle unknown target words by returning `predicted_sense: None`.',
      ],
      hints: [
        'Normalize both the sentence and each gloss into sets of lowercase content words.',
        'Sort the ranking using `key=lambda row: row[1], reverse=True`.',
        'Check whether the top score is `0` to decide between `"overlap"` and `"default"`.',
      ],
      evaluationCriteria: [
        'Returns accurate overlap counts and matched clue words per sense.',
        'Handles zero-overlap fallback cleanly without crashing.',
        'Returns `None` gracefully for words missing from the lexicon.',
      ],
      sampleSolution: `import re

STOPWORDS = {"a", "an", "the", "is", "are", "was", "in", "on", "at", "to", "of", "for", "and"}

def content_set(text):
    return {w.lower() for w in re.findall(r"[A-Za-z]+", text) if w.lower() not in STOPWORDS}

def disambiguate_with_scores(sentence, target_word, lexicon):
    key = target_word.lower()
    if key not in lexicon:
        return {"predicted_sense": None, "reason": "unknown_word", "ranking": []}
    ctx = content_set(sentence) - {key}
    ranking = []
    for sense, gloss in lexicon[key].items():
        matched = sorted(ctx & content_set(gloss))
        ranking.append((sense, len(matched), matched))
    ranking.sort(key=lambda row: row[1], reverse=True)
    best_sense, best_count, _ = ranking[0]
    reason = "overlap" if best_count > 0 else "default"
    return {"predicted_sense": best_sense, "reason": reason, "ranking": ranking}

lex = {
    "bank": {
        "finance": "money cash deposit loan savings account branch",
        "river": "water stream boat shore flood bridge",
    }
}
print(disambiguate_with_scores("He visited the bank yesterday.", "bank", lex))
print(disambiguate_with_scores("We rowed a boat past the bank.", "bank", lex))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Of the five classic NLU tasks—WSD, Pronoun Resolution, Machine Translation, Spoken Dialogue, and Textual Entailment—which one do you think breaks most silently in real-world AI products today, and why?',
      pairGuidance:
        'Pick one everyday product (a search engine, translation app, voice assistant, or chatbot). With a partner, design a single tricky test sentence designed to make it fail via ambiguity, coreference, or negation.',
      sampleResponses: [
        {
          persona: 'AI Safety Student',
          response:
            'Textual entailment breaks most silently. A summary or chatbot answer can look fluent and share almost every keyword with a source document while quietly flipping a negation or date.',
        },
        {
          persona: 'UX Researcher',
          response:
            'Pronoun resolution in voice assistants often frustrates users silently—for instance, saying "Play the next song, no turn *it* down" and having the assistant misinterpret what "it" refers to.',
        },
      ],
    },
  },
];
