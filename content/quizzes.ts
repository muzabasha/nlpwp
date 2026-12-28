import type { QuizQuestion } from '@/types/nlp';

export const quizQuestions: QuizQuestion[] = [
  // =========================================================================
  // UNIT 1 — Language Processing & Python, Text Corpora & Lexical Analysis
  // (12 questions: 4 mcq, 2 true-false, 2 fill-blank, 1 match,
  //  1 predict-output, 1 short-answer, 1 conceptual)
  // =========================================================================
  {
    id: 'u1-q01',
    type: 'mcq',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Remember',
    prompt:
      'In the sentence "the cat chased the mouse", how many word tokens and distinct word types are present (assuming lowercase whitespace tokenization)?',
    options: [
      '4 tokens and 5 types',
      '5 tokens and 4 types',
      '5 tokens and 5 types',
      '4 tokens and 4 types',
    ],
    correctOptionIndex: 1,
    explanation:
      'A token is each running occurrence of a word in text (5 occurrences: the, cat, chased, the, mouse). A type is a unique vocabulary item (4 unique items: the, cat, chased, mouse).',
    hint: 'Count every word slot for tokens, and count each unique spelling only once for types.',
  },
  {
    id: 'u1-q02',
    type: 'mcq',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Understand',
    prompt:
      'In WordNet, the synset "vehicle.n.01" is a broader, more general category that encompasses "car.n.01". What semantic relation does "vehicle.n.01" hold to "car.n.01"?',
    options: ['Hyponym', 'Meronym', 'Hypernym', 'Antonym'],
    correctOptionIndex: 2,
    explanation:
      'A hypernym is a superordinate (more general) concept: "vehicle" is a hypernym of "car", while "car" is a hyponym of "vehicle". Meronyms denote part-of relations (e.g., wheel of a car), and antonyms denote opposites.',
    hint: 'Remember "hyper-" means above/broader in a taxonomy tree, and "hypo-" means below/more specific.',
  },
  {
    id: 'u1-q03',
    type: 'mcq',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Remember',
    prompt:
      'Which NLTK corpus reader method returns the entire text of a corpus file as a single unprocessed Python string (including spaces and newline characters)?',
    options: ['raw()', 'words()', 'sents()', 'paras()'],
    correctOptionIndex: 0,
    explanation:
      'In NLTK corpus readers (such as nltk.corpus.gutenberg), raw() returns the raw character string, words() returns a list of word tokens, sents() returns a list of tokenized sentences, and paras() returns paragraphs as lists of sentences.',
    hint: 'Think about the method name that indicates untouched character data before tokenization.',
  },
  {
    id: 'u1-q04',
    type: 'mcq',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Understand',
    prompt:
      'Why is the Brown Corpus particularly useful for stylistic and comparative NLP studies?',
    options: [
      'It contains only modern social media posts annotated with emojis.',
      'It consists solely of parallel English-to-French sentence pairs.',
      'It replaces all vocabulary words with WordNet synset identifiers.',
      'It organizes texts into distinct genres (such as news, fiction, and government), enabling cross-genre linguistic comparisons.',
    ],
    correctOptionIndex: 3,
    explanation:
      'Compiled in 1961 at Brown University, the Brown Corpus is the first major million-word electronic corpus organized into balanced genre categories (e.g., news, editorial, romance, science_fiction), making it ideal for comparing word usage across registers with ConditionalFreqDist.',
    hint: 'Think about the argument you pass to brown.words(categories=...) in NLTK.',
  },
  {
    id: 'u1-q05',
    type: 'true-false',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Understand',
    prompt:
      'In NLTK, calling fdist.hapaxes() on a FreqDist object returns all words that appear at least twice in the corpus.',
    correctBoolean: false,
    explanation:
      'False. A hapax legomenon is a word that occurs exactly once (frequency == 1) in a given text or corpus. fdist.hapaxes() returns those single-occurrence words, which often include rare terms, proper nouns, or typos.',
    hint: 'Hapax legomenon comes from Greek meaning "said only once."',
  },
  {
    id: 'u1-q06',
    type: 'true-false',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Understand',
    prompt:
      'In WordNet, two lemmas placed inside the same synset are considered near-synonyms expressing the same underlying concept in at least one sense.',
    correctBoolean: true,
    explanation:
      'True. A synset ("synonym set") groups together synonymous lemmas that share a specific word sense (for example, car.n.01 includes lemmas such as car, auto, automobile, machine, and motorcar).',
    hint: 'Expand the abbreviation "synset" to check what it groups together.',
  },
  {
    id: 'u1-q07',
    type: 'fill-blank',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Remember',
    prompt:
      'Which NLTK class pairs each condition (such as a Brown Corpus genre or inaugural address year) with its own frequency distribution of events?',
    acceptableAnswers: [
      'ConditionalFreqDist',
      'nltk.ConditionalFreqDist',
      'CFD',
      'conditional frequency distribution',
    ],
    explanation:
      'nltk.ConditionalFreqDist (often abbreviated CFD) maps each condition key to a separate FreqDist object, allowing clean cross-genre or cross-time comparisons such as modal verb counts across Brown Corpus categories.',
    hint: 'It extends FreqDist by adding a condition dimension (e.g., (genre, word) pairs).',
  },
  {
    id: 'u1-q08',
    type: 'fill-blank',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Apply',
    prompt:
      'Given a non-empty list of tokens text in Python, the expression len(set(text)) / len(text) calculates a measure known as ______.',
    acceptableAnswers: [
      'lexical diversity',
      'type-token ratio',
      'type token ratio',
      'TTR',
      'vocabulary richness',
    ],
    explanation:
      'len(set(text)) / len(text) computes lexical diversity (also called the type-token ratio, TTR): the ratio of unique word types to total running tokens. Higher values indicate greater vocabulary variety for comparable text lengths.',
    hint: 'It compares unique word types to total word tokens as a single ratio.',
  },
  {
    id: 'u1-q09',
    type: 'match',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Understand',
    prompt:
      'Match each lexical analysis or NLTK term with its accurate definition.',
    matchPairs: [
      {
        left: 'Synset',
        right: 'A set of cognitive synonyms representing one distinct word sense in WordNet',
      },
      {
        left: 'Hypernym',
        right: 'A broader, more general category that contains a more specific concept',
      },
      {
        left: 'Collocation',
        right: 'A sequence of words that co-occur unusually often (e.g., "red wine")',
      },
      {
        left: 'Hapax legomenon',
        right: 'A word type that occurs exactly once in a corpus',
      },
    ],
    explanation:
      'Synsets model word senses, hypernyms climb WordNet\'s is-a hierarchy toward general concepts, collocations capture statistically sticky multi-word expressions, and hapax legomena identify single-occurrence tokens.',
    hint: 'Link "collocation" to words appearing together, and "synset" to a group of synonyms.',
  },
  {
    id: 'u1-q10',
    type: 'predict-output',
    unitId: 'unit-1',
    co: 'CO2',
    bloomLevel: 'Apply',
    prompt:
      'What is the exact output printed by the following Python snippet?',
    codeSnippet: `tokens = ["NLP", "is", "fun", "nlp", "is", "powerful"]
types_raw = len(set(tokens))
types_lower = len(set(w.lower() for w in tokens))
print(len(tokens), types_raw, types_lower)`,
    options: ['6 4 4', '5 5 4', '6 5 4', '6 5 5'],
    correctOptionIndex: 2,
    explanation:
      'tokens contains 6 elements. Because Python strings are case-sensitive, set(tokens) keeps both "NLP" and "nlp", producing 5 unique types: {"NLP", "is", "fun", "nlp", "powerful"}. After lowercasing with w.lower(), "NLP" and "nlp" merge into a single type, reducing the count to 4.',
    hint: 'Check whether "NLP" and "nlp" are equal before and after calling .lower().',
  },
  {
    id: 'u1-q11',
    type: 'short-answer',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Understand',
    prompt:
      'Differentiate between a word token, a word type, and a hapax legomenon using a brief example sentence of your own.',
    sampleAnswer:
      'In the sentence "data drives better data decisions", there are 5 tokens (every running occurrence: data, drives, better, data, decisions) and 4 types (unique words: data, drives, better, decisions). The hapax legomena are the words occurring exactly once: "drives", "better", and "decisions" (whereas "data" appears twice, so it is not a hapax).',
    keywords: ['token', 'type', 'occurrence', 'unique', 'once', 'hapax'],
    explanation:
      'Strong answers clearly separate total running counts (tokens), distinct vocabulary entries (types), and frequency-1 entries (hapax legomena), illustrating all three on one concrete sentence.',
    hint: 'Include a sentence where at least one word repeats so the three sets visibly differ.',
  },
  {
    id: 'u1-q12',
    type: 'conceptual',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    prompt:
      'Why is automatic natural language understanding (NLU) substantially harder than computing word frequencies or concordances? Discuss at least three linguistic challenges with concrete examples.',
    sampleAnswer:
      'Frequency counts treat words as isolated symbols, ignoring meaning and structure. Automatic NLU must solve: (1) Lexical and word sense ambiguity (e.g., "bank" as a financial institution vs. a river edge); (2) Syntactic/structural ambiguity (e.g., "I saw the man with a telescope" — who holds the telescope?); (3) Anaphora and coreference resolution (e.g., "The trophy did not fit in the suitcase because it was too big" — what does "it" refer to?); and (4) Pragmatics, sarcasm, and world knowledge not explicit in token counts.',
    keywords: [
      'ambiguity',
      'sense',
      'context',
      'syntax',
      'anaphora',
      'coreference',
      'world knowledge',
      'sarcasm',
    ],
    explanation:
      'Counting tokens measures surface distributions, whereas genuine understanding requires resolving word senses, syntactic attachment, cross-sentence references, and pragmatic/world context.',
    hint: 'Give one concrete ambiguous sentence where identical word counts lead to different meanings.',
  },

  // =========================================================================
  // UNIT 2 — Processing Raw Text & Object-Oriented Programming (Java Track)
  // (12 questions: 4 mcq, 2 true-false, 2 fill-blank, 1 match,
  //  1 predict-output, 1 short-answer, 1 conceptual)
  // Covers Python raw text/regex/Unicode AND Java OOP (constructors, static
  // members, interfaces, default/private interface methods, lambdas, method
  // references, anonymous classes).
  // =========================================================================
  {
    id: 'u2-q01',
    type: 'mcq',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Apply',
    prompt:
      'Which Python regular expression pattern matches whole lowercase words ending in "ing" (such as "reading") while rejecting substrings inside words like "kingdom" or "ringer"?',
    options: [
      "r'\\b[a-z]+ing\\b'",
      "r'[a-z]*ing'",
      "r'^ing$'",
      "r'[a-z]+ing+'",
    ],
    correctOptionIndex: 0,
    explanation:
      "The word boundary anchors \\b ensure the match begins and ends at word edges, and [a-z]+ requires at least one lowercase letter before 'ing'. Without \\b, r'[a-z]*ing' matches 'king' inside 'kingdom' and 'ring' inside 'ringer'. r'^ing$' only matches the entire string 'ing', and 'ing+' matches 'inggg'.",
    hint: 'Look for the regex anchor that marks the boundary between a word character and a non-word character.',
  },
  {
    id: 'u2-q02',
    type: 'mcq',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Understand',
    prompt:
      'Which statement accurately describes how Python 3 handles Unicode strings and UTF-8 bytes when reading text from disk or the web?',
    options: [
      'A Python 3 str object stores raw UTF-8 encoded bytes, and bytes stores abstract Unicode characters.',
      'UTF-8 uses a fixed 4 bytes for every character, including plain English ASCII letters.',
      'A Python 3 str represents abstract Unicode code points; .encode("utf-8") converts str to variable-length bytes (1–4 bytes per character), and .decode("utf-8") converts bytes back to str.',
      'ASCII and UTF-8 produce completely different byte sequences for basic English letters A–Z.',
    ],
    correctOptionIndex: 2,
    explanation:
      'In Python 3, str is a sequence of Unicode code points and bytes is raw binary data. UTF-8 encodes ASCII characters in 1 byte (backward compatible with ASCII) and other scripts/emojis in 2 to 4 bytes.',
    hint: 'Remember the rule: encode goes from text (str) to bytes; decode goes from bytes back to text (str).',
  },
  {
    id: 'u2-q03',
    type: 'mcq',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Understand',
    prompt:
      'In Java 9 and later, why are private methods allowed inside an interface?',
    options: [
      'To define constructors that initialize interface fields whenever a subclass is instantiated.',
      'To share reusable helper logic between default or static methods in the same interface without exposing that helper as part of the public API.',
      'To allow implementing classes to override internal helper methods with protected visibility.',
      'To declare mutable instance state unique to each implementing object.',
    ],
    correctOptionIndex: 1,
    explanation:
      'Java interfaces cannot have constructors or mutable instance fields. Since Java 8 introduced default and static methods in interfaces, Java 9 added private (and private static) interface methods so multiple default/static methods can factor out common helper logic without polluting the public contract.',
    hint: 'Think about code duplication when an interface has two or three default methods sharing the same validation step.',
  },
  {
    id: 'u2-q04',
    type: 'mcq',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Analyze',
    prompt:
      'In Java, which statement accurately distinguishes a lambda expression, a method reference, and an anonymous inner class?',
    options: [
      'A lambda expression can implement an interface with three abstract methods, whereas an anonymous class can only implement one.',
      'A method reference creates a brand-new subclass file on disk at compile time, while a lambda cannot capture effectively final variables.',
      'Inside a lambda expression, the keyword "this" refers to the generated lambda object itself rather than the enclosing class instance.',
      'A lambda or method reference can target only a functional interface (one abstract method), and inside a lambda "this" refers to the enclosing instance; an anonymous class can override multiple methods and defines its own "this" scope.',
    ],
    correctOptionIndex: 3,
    explanation:
      'Lambdas and method references require a functional interface (SAM type) as their target and keep "this" bound to the enclosing instance. Anonymous classes create a new named-less subtype scope with its own "this", can hold instance fields, and can implement interfaces with multiple abstract methods or extend concrete/abstract classes.',
    hint: 'Check what "this" points to and how many abstract methods each construct can satisfy.',
  },
  {
    id: 'u2-q05',
    type: 'true-false',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Understand',
    prompt:
      "In Python, calling re.findall(r'\\d+', 'NLP 2026 Lab 10') returns ['2', '0', '2', '6', '1', '0'] because each digit is matched separately.",
    correctBoolean: false,
    explanation:
      "False. The + quantifier means 'one or more consecutive occurrences' and is greedy, so r'\\d+' returns ['2026', '10']. Returning individual digit characters would require r'\\d' without the + quantifier.",
    hint: 'Recall what the + quantifier does to the \\d digit class.',
  },
  {
    id: 'u2-q06',
    type: 'true-false',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Understand',
    prompt:
      'In Java, a static method inside a class cannot directly read a non-static instance field without first having an object reference.',
    correctBoolean: true,
    explanation:
      'True. Static members belong to the class itself rather than any individual object, so a static method executes with no implicit "this" reference. To read an instance field, it must receive or construct an object reference.',
    hint: 'Ask yourself: if zero objects of the class have been created yet, whose instance field would exist?',
  },
  {
    id: 'u2-q07',
    type: 'fill-blank',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Remember',
    prompt:
      'The text normalization technique that uses vocabulary lookup and morphological analysis to reduce inflected words (such as "studies" and "studying") to a valid dictionary base form (like "study") is called ______.',
    acceptableAnswers: [
      'lemmatization',
      'lemmatisation',
      'lemma normalization',
    ],
    explanation:
      'Unlike stemming (which heuristically chops off suffixes and can produce non-words like "studi"), lemmatization uses a lexicon and morphological rules (often with POS context) to return a genuine dictionary lemma.',
    hint: 'It produces a dictionary "lemma", unlike Porter stemming which chops suffixes.',
  },
  {
    id: 'u2-q08',
    type: 'fill-blank',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Apply',
    prompt:
      'In Java 8 and later, the two-character operator used to write a method or constructor reference (such as String::trim or Token::new) is ______.',
    acceptableAnswers: [
      '::',
      'double colon',
      'double colon operator',
      'method reference operator',
    ],
    explanation:
      'Java uses the double colon operator (::) for static method references (Integer::parseInt), instance method references (String::toLowerCase), and constructor references (ArrayList::new).',
    hint: 'It sits directly between the class/object name and the method name or "new".',
  },
  {
    id: 'u2-q09',
    type: 'match',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Understand',
    prompt:
      'Match each Java OOP construct with the role it serves in modular software design.',
    matchPairs: [
      {
        left: 'Constructor',
        right: 'Initializes a new object instance via "new"; matches the class name with no return type',
      },
      {
        left: 'default interface method',
        right: 'Supplies an inheritable concrete method body in an interface without breaking existing implementers',
      },
      {
        left: 'Anonymous class',
        right: 'Declares and instantiates a one-off unnamed class inline, able to hold fields and override multiple methods',
      },
      {
        left: 'Lambda expression',
        right: 'Provides a concise inline body for a single-abstract-method functional interface',
      },
    ],
    explanation:
      'Constructors set up instance state upon allocation, default methods let interfaces evolve safely, anonymous classes enable one-off multi-method or stateful inline implementations, and lambdas concisely implement functional interfaces.',
    hint: 'Compare which construct requires a functional interface versus which one initializes objects with "new".',
  },
  {
    id: 'u2-q10',
    type: 'predict-output',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Apply',
    prompt:
      'What does the following Java program print to standard output when main() runs?',
    codeSnippet: `interface Cleaner {
    String clean(String s);
    private String strip(String s) { return s.trim(); }
    default String normalize(String s) { return clean(strip(s)); }
}
class Token {
    static int count = 0;
    String text;
    Token(String raw, Cleaner c) {
        this.text = c.normalize(raw);
        count++;
    }
}
// Inside main():
Cleaner lower = String::toLowerCase;
Token a = new Token("  NLP ", lower);
Token b = new Token(" Java ", s -> s.toUpperCase());
System.out.println(a.text + "|" + b.text + "|" + Token.count);`,
    options: ['NLP|JAVA|1', 'nlp|JAVA|2', '  nlp | JAVA |2', 'nlp|java|2'],
    correctOptionIndex: 1,
    explanation:
      'For Token a, normalize() calls the private helper strip("  NLP ") -> "NLP", then passes it to the method reference String::toLowerCase -> "nlp", incrementing static count to 1. For Token b, strip(" Java ") -> "Java", then the lambda s -> s.toUpperCase() returns "JAVA", incrementing count to 2. Thus output is nlp|JAVA|2.',
    hint: 'Trace normalize() step by step: private strip() runs trim() first, then clean() runs the supplied method reference or lambda.',
  },
  {
    id: 'u2-q11',
    type: 'short-answer',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Apply',
    prompt:
      'Compare stemming and lemmatization in text normalization, and briefly explain why Python\'s str.split() alone is insufficient for tokenizing real-world English sentences.',
    sampleAnswer:
      'Stemming applies heuristic suffix-stripping rules (e.g., Porter Stemmer) that are fast but may yield non-dictionary roots like "studi" from "studies". Lemmatization uses vocabulary and morphological rules (often with POS tags) to return valid dictionary lemmas like "study" or "be" from "was". Calling str.split() fails to separate attached punctuation ("hello,"), splits contractions poorly ("don\'t"), and breaks or mishandles URLs, decimals, and abbreviations like "Dr.".',
    keywords: [
      'stemming',
      'suffix',
      'lemmatization',
      'dictionary',
      'lemma',
      'punctuation',
      'contractions',
      'split',
    ],
    explanation:
      'Effective text normalization chooses between speed (stemming) and linguistic validity (lemmatization), while regex-based tokenizers (like nltk.regexp_tokenize) preserve meaningful units instead of blindly cutting on whitespace.',
    hint: 'Mention one concrete word where stemming creates a non-word and one punctuation edge case for str.split().',
  },
  {
    id: 'u2-q12',
    type: 'conceptual',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    prompt:
      'Why are accurate Unicode decoding and sentence segmentation critical prerequisites before downstream NLP stages like POS tagging or classification? Include a concrete Unicode failure mode and a tricky sentence-boundary example.',
    sampleAnswer:
      'If raw bytes are decoded with the wrong character encoding (e.g., Latin-1 instead of UTF-8), multi-byte scripts, accented characters, or emojis turn into garbled mojibake or trigger UnicodeDecodeError, corrupting vocabulary counts and breaking regex matches. Similarly, naive period-based sentence splitting breaks on abbreviations, initials, and decimals — for example, "Dr. Rao visited U.S.A. in 2025 for a 3.5-day summit." would be falsely split into fragments, destroying local context needed by N-gram POS taggers and document classifiers. Proper UTF-8 handling and statistical/rule-aware segmenters (like NLTK Punkt) preserve linguistic boundaries.',
    keywords: [
      'UTF-8',
      'encoding',
      'mojibake',
      'UnicodeDecodeError',
      'abbreviation',
      'decimal',
      'boundary',
      'Punkt',
      'context',
    ],
    explanation:
      'Errors introduced during raw-text ingestion propagate silently into every later NLP stage (tokenization, tagging, feature extraction, and evaluation).',
    hint: 'Think of a sentence with periods that do NOT end a sentence, and what happens when UTF-8 bytes are misread as ASCII/Latin-1.',
  },

  // =========================================================================
  // UNIT 3 — Categorizing and Tagging Words
  // (12 questions: 4 mcq, 2 true-false, 2 fill-blank, 1 match,
  //  1 predict-output, 1 short-answer, 1 conceptual)
  // =========================================================================
  {
    id: 'u3-q01',
    type: 'mcq',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Remember',
    prompt:
      'What is the primary goal of Part-of-Speech (POS) tagging in an NLP pipeline?',
    options: [
      'Translating every token into its corresponding dictionary definition in English.',
      'Removing all vowels and inflectional endings to compress corpus storage.',
      'Assigning each token its grammatical/syntactic category (such as noun, verb, or adjective) based on both the word and its context.',
      'Splitting a multi-page PDF document into evenly sized paragraph chunks.',
    ],
    correctOptionIndex: 2,
    explanation:
      'POS tagging assigns labels like NN (noun), VB (verb), or JJ (adjective) to every token in context, disambiguating words like "book" (noun in "a good book" vs. verb in "book a flight").',
    hint: 'Think about why the word "race" gets different labels in "win the race" and "race to the gate."',
  },
  {
    id: 'u3-q02',
    type: 'mcq',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Understand',
    prompt:
      'In NLTK, why is a BigramTagger typically configured with a backoff tagger chain such as UnigramTagger followed by DefaultTagger?',
    options: [
      'Because a standalone BigramTagger assigns None whenever it encounters an unseen (previous_tag, current_word) context, reducing coverage on test text.',
      'Because BigramTagger can only tag punctuation symbols and ignores all alphabetic words.',
      'Because backoff taggers automatically reduce the number of sentences in the training corpus.',
      'Because Python dictionaries do not allow tuple keys to be stored inside BigramTagger.',
    ],
    correctOptionIndex: 0,
    explanation:
      'N-gram taggers suffer from data sparsity: any test word or tag-word context absent from training cannot be tagged by the BigramTagger alone, so it returns None. Backoff passes those unresolved tokens down to simpler, higher-coverage taggers (Unigram -> Regexp -> Default).',
    hint: 'Consider what happens when a word appears after a tag it never followed in the training set.',
  },
  {
    id: 'u3-q03',
    type: 'mcq',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    prompt:
      'What key design principle distinguishes Brill (transformation-based) tagging from purely probabilistic N-gram tagging?',
    options: [
      'Brill tagging skips initial tagging completely and assigns random labels until convergence.',
      'Brill tagging relies exclusively on hand-written regular expressions and cannot learn from a corpus.',
      'Brill tagging removes every unknown word from the input sentence before evaluating accuracy.',
      'Brill tagging starts with an initial tag assignment and iteratively learns an ordered sequence of human-readable error-correction rules from training data.',
    ],
    correctOptionIndex: 3,
    explanation:
      'Transformation-based learning (TBL), popularized by Eric Brill, initializes tokens with a simple tagger (like UnigramTagger), compares predictions against gold tags, and greedily learns compact rules such as "change NN to VB if the previous tag is TO" to minimize remaining errors.',
    hint: 'Think of a proofreader applying ordered "replace tag X with tag Y when..." fixes.',
  },
  {
    id: 'u3-q04',
    type: 'mcq',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Apply',
    prompt:
      'When using Python\'s collections.defaultdict(int) to build a word-to-frequency dictionary, what happens if you access a word key that has not been added yet?',
    options: [
      'Python raises a KeyError and terminates execution.',
      'The dictionary automatically inserts the missing key with value 0 and returns 0.',
      'The dictionary returns None without modifying the dictionary.',
      'The dictionary removes the most frequent existing entry to free memory.',
    ],
    correctOptionIndex: 1,
    explanation:
      'defaultdict(int) invokes the factory function int() — which returns 0 — whenever a missing key is accessed, avoiding boilerplate "if word not in counts" checks when building lexical mappings.',
    hint: 'What does calling int() with no arguments return in Python?',
  },
  {
    id: 'u3-q05',
    type: 'true-false',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Understand',
    prompt:
      'A UnigramTagger assigns each known word its most frequent tag from the training corpus, ignoring the tags of neighboring words.',
    correctBoolean: true,
    explanation:
      'True. UnigramTagger builds a single-word lookup table mapping each word to the single POS tag it appeared with most often in training, so it cannot use left/right context to disambiguate homographs like "present" (noun vs. verb).',
    hint: '"Uni-" means one: only the single target token itself is inspected.',
  },
  {
    id: 'u3-q06',
    type: 'true-false',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Analyze',
    prompt:
      'Increasing n in an N-gram POS tagger (for example, from bigram to 4-gram) is guaranteed to improve test-set accuracy on any fixed-size training corpus.',
    correctBoolean: false,
    explanation:
      'False. As n grows, the number of possible context histories grows exponentially, causing severe data sparsity: fewer contexts appear in training, so accuracy on unseen test sentences drops or falls back frequently unless backed off or supported by vastly larger corpora.',
    hint: 'Think about the accuracy-versus-sparsity trade-off when context windows grow longer.',
  },
  {
    id: 'u3-q07',
    type: 'fill-blank',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Remember',
    prompt:
      'In NLTK, the keyword argument passed to BigramTagger(train_sents, ______=unigram_tagger) so it delegates unseen contexts to a simpler tagger is ______.',
    acceptableAnswers: ['backoff'],
    explanation:
      'NLTK sequential taggers accept backoff=<another_tagger>, forming a fallback chain (e.g., Trigram -> Bigram -> Unigram -> Regexp -> Default) so coverage stays near 100%.',
    hint: 'It is the exact term for falling back to a simpler model when a specific context is missing.',
  },
  {
    id: 'u3-q08',
    type: 'fill-blank',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Remember',
    prompt:
      'The classic transformation-based POS tagger introduced by Eric Brill, which learns ordered error-correction rules from annotated data, is commonly called the ______ tagger.',
    acceptableAnswers: [
      'Brill',
      'Brill tagger',
      'TBL',
      'transformation-based learning',
      'transformation-based',
    ],
    explanation:
      'The Brill tagger is the landmark implementation of Transformation-Based Learning (TBL) for POS tagging, producing compact, interpretable correction rules.',
    hint: 'It is named directly after its creator, Eric ____.',
  },
  {
    id: 'u3-q09',
    type: 'match',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Understand',
    prompt:
      'Match each NLTK automatic tagger with its tagging strategy.',
    matchPairs: [
      {
        left: 'DefaultTagger',
        right: 'Assigns one fixed tag (often the most common class, e.g., NN) to every token',
      },
      {
        left: 'RegexpTagger',
        right: 'Matches ordered regular expressions against word shapes and suffixes (e.g., -ing, -ed)',
      },
      {
        left: 'UnigramTagger',
        right: 'Assigns each known token its most frequent POS tag observed in training',
      },
      {
        left: 'BigramTagger',
        right: 'Selects a tag using both the current word and the immediately preceding assigned tag',
      },
    ],
    explanation:
      'Each tagger trades coverage for contextual precision: DefaultTagger gives 100% coverage with low accuracy, RegexpTagger exploits morphology, UnigramTagger memorizes single words, and BigramTagger incorporates 1-word left tag context.',
    hint: 'Notice which tagger relies on morphological endings versus previous-tag context.',
  },
  {
    id: 'u3-q10',
    type: 'predict-output',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Apply',
    prompt:
      'What does this Python lookup-plus-default tagging simulation print?',
    codeSnippet: `lexicon = {"the": "DT", "cat": "NN", "sat": "VBD"}
tokens = ["the", "lazy", "cat", "slept"]
default_tag = "NN"
tagged = [(w, lexicon.get(w, default_tag)) for w in tokens]
fallback_count = sum(1 for w in tokens if w not in lexicon)
print(tagged[1], tagged[2], fallback_count)`,
    options: [
      "('lazy', 'NN') ('cat', 'NN') 2",
      "('the', 'DT') ('lazy', 'NN') 2",
      "('lazy', 'JJ') ('cat', 'NN') 1",
      "('lazy', 'NN') ('cat', 'NN') 3",
    ],
    correctOptionIndex: 0,
    explanation:
      'Python list indexing starts at 0: tagged[0] is ("the", "DT"), tagged[1] is ("lazy", "NN") via fallback, tagged[2] is ("cat", "NN") from lexicon, and tagged[3] is ("slept", "NN") via fallback. Two tokens ("lazy" and "slept") were absent from lexicon, so fallback_count is 2.',
    hint: 'Remember 0-based indexing: tagged[1] is the second word, not the first, and count how many tokens miss the lexicon.',
  },
  {
    id: 'u3-q11',
    type: 'short-answer',
    unitId: 'unit-3',
    co: 'CO4',
    bloomLevel: 'Apply',
    prompt:
      'Explain how Python dictionaries (or defaultdict) support word-to-property mappings in POS tagging, and state one reason the Universal Tagset is often chosen over the Penn Treebank tagset in introductory or multilingual projects.',
    sampleAnswer:
      'Dictionaries map word keys (or (tag, word) tuples) in O(1) average lookup time to tags, lemmas, or nested tag-frequency counts, and defaultdict simplifies accumulating counts without KeyError checks. The Universal Tagset collapses fine-grained tags into 12 coarse categories (e.g., NOUN, VERB, ADJ), making it simpler to read, easier to compare across languages, and less sensitive to sparse training data than the ~45-tag Penn Treebank set.',
    keywords: [
      'dictionary',
      'lookup',
      'defaultdict',
      'key',
      'Universal',
      'Penn Treebank',
      '12',
      'multilingual',
      'coarse',
    ],
    explanation:
      'Fast hash-based lookup underpins lexical taggers, while coarser tagsets simplify cross-lingual comparison and reduce sparsity at the cost of fine-grained distinctions (such as verb tense).',
    hint: 'Compare ~12 coarse tags against ~45 fine-grained Penn Treebank tags.',
  },
  {
    id: 'u3-q12',
    type: 'conceptual',
    unitId: 'unit-3',
    co: 'CO6',
    bloomLevel: 'Evaluate',
    prompt:
      'You must design a POS tagging pipeline for noisy social media posts containing hashtags, slang, and frequent out-of-vocabulary (OOV) tokens. Propose a multi-stage backoff architecture, justify the order of stages, and analyze the accuracy-versus-coverage trade-off.',
    sampleAnswer:
      'Order the pipeline from highest specificity (lower coverage) to highest coverage (lower specificity): (1) BigramTagger to exploit local tag-word context for frequent phrases; (2) UnigramTagger to tag known words regardless of context; (3) RegexpTagger tailored for informal/morphological patterns (hashtags ^#\\w+, mentions ^@\\w+, URLs, numbers, and suffixes like -ing/-ed/-ly); (4) DefaultTagger("NN") as the guaranteed safety net for unknown nouns/slang. Optionally apply Brill transformation rules on top to fix recurring errors (like noun-verb confusions after "to"). Placing Bigram before Unigram preserves context-sensitive accuracy, while Regexp before Default dramatically improves OOV accuracy without sacrificing 100% coverage.',
    keywords: [
      'BigramTagger',
      'UnigramTagger',
      'RegexpTagger',
      'DefaultTagger',
      'Brill',
      'backoff',
      'OOV',
      'accuracy',
      'coverage',
      'order',
    ],
    explanation:
      'A disciplined backoff chain puts high-precision contextual taggers first and broad morphological/default fallbacks last, achieving both strong context handling and complete token coverage.',
    hint: 'Start from the most specific contextual tagger and end at the guaranteed 100%-coverage fallback.',
  },

  // =========================================================================
  // UNIT 4 — Classifying Text
  // (12 questions: 4 mcq, 2 true-false, 2 fill-blank, 1 match,
  //  1 predict-output, 1 short-answer, 1 conceptual)
  // =========================================================================
  {
    id: 'u4-q01',
    type: 'mcq',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Remember',
    prompt:
      'In a supervised text classification workflow, why do practitioners keep a separate dev-test (validation) set in addition to the final test set?',
    options: [
      'To combine dev-test examples into training during every error-analysis iteration.',
      'To bypass the need for labeled ground-truth data when computing precision and recall.',
      'To artificially inflate the reported accuracy by selecting whichever split has the fewest errors.',
      'To perform error analysis, feature engineering, and model tuning without leaking or overfitting decisions to the untouched final test set.',
    ],
    correctOptionIndex: 3,
    explanation:
      'Repeatedly inspecting mistakes on the final test set causes implicit overfitting of features and hyperparameters. Using a dev-test split for iterative diagnosis keeps the final test set an honest, unbiased estimate of generalization performance.',
    hint: 'Think about what happens if you peek at the final exam questions while designing your study sheet.',
  },
  {
    id: 'u4-q02',
    type: 'mcq',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Understand',
    prompt:
      'What is the key "naive" simplifying assumption made by a Naive Bayes text classifier?',
    options: [
      'Every class label must appear with an exact equal prior probability of 0.5.',
      'All extracted features are conditionally independent of each other given the class label.',
      'Documents can contain at most one informative word feature per sentence.',
      'Training accuracy is always guaranteed to be lower than test accuracy.',
    ],
    correctOptionIndex: 1,
    explanation:
      'Naive Bayes applies Bayes\' theorem by multiplying P(feature_i | label) across features, assuming each feature is conditionally independent of the others given the label. Even though natural language violates this assumption (e.g., "San" and "Francisco" co-occur), the classifier often performs remarkably well in practice.',
    hint: 'Think about how it simplifies the joint probability P(x1, x2, ..., xn | y) into a product of single-feature terms.',
  },
  {
    id: 'u4-q03',
    type: 'mcq',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Analyze',
    prompt:
      'Which statement accurately contrasts a Maximum Entropy (MaxEnt) classifier with a Naive Bayes classifier?',
    options: [
      'MaxEnt is a discriminative model that directly learns P(y | x) without assuming feature independence, whereas Naive Bayes is generative and models P(x, y) using conditional independence.',
      'MaxEnt cannot accept binary word-presence features, whereas Naive Bayes requires continuous floating-point embeddings.',
      'Naive Bayes is always slower to train than MaxEnt because Naive Bayes requires iterative numerical optimization.',
      'MaxEnt assumes every feature is strictly independent given the label, whereas Naive Bayes jointly models arbitrary feature correlations.',
    ],
    correctOptionIndex: 0,
    explanation:
      'Naive Bayes is generative (modeling P(y) and P(x | y) with closed-form counting, assuming conditional independence), making it very fast to train. MaxEnt (multinomial logistic regression) is discriminative (directly optimizing P(y | x) via iterative optimization under feature-expectation constraints), naturally handling correlated features such as overlapping n-grams.',
    hint: 'Recall the generative-versus-discriminative distinction and which model handles overlapping/correlated features better.',
  },
  {
    id: 'u4-q04',
    type: 'mcq',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    prompt:
      'A fraud-detection model achieves 99% accuracy on a corpus where only 1% of messages are fraudulent, simply by predicting "legitimate" for every message. Why is accuracy misleading here, and which evaluation tools expose the flaw?',
    options: [
      'Accuracy is biased upward by balanced datasets; only raw training loss should be reported.',
      'Accuracy ignores false positives only; checking the total number of tokens resolves the issue.',
      'Severe class imbalance lets a trivial majority-class model score 99% accuracy; the confusion matrix, recall, precision, and F1-score reveal 0% recall on the fraudulent class.',
      'Accuracy is always exact under class imbalance, so the 99% model should be deployed immediately.',
    ],
    correctOptionIndex: 2,
    explanation:
      'With 99% legitimate and 1% fraudulent messages, predicting the majority class catches zero fraud (TP = 0, FN = 1%), yielding 0% recall and undefined/0% F1. Precision, recall, F1, and a confusion matrix directly expose performance on the minority positive class.',
    hint: 'Calculate how many actual fraud messages that 99%-accurate model successfully caught.',
  },
  {
    id: 'u4-q05',
    type: 'true-false',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Understand',
    prompt:
      'In a Decision Tree classifier, splitting a node on the feature with the highest information gain produces child subsets that have lower entropy (greater label purity).',
    correctBoolean: true,
    explanation:
      'True. Information gain equals parent entropy minus the weighted average entropy of the child partitions. Maximizing information gain selects the feature split that reduces class uncertainty the most.',
    hint: 'Remember: entropy measures disorder/impurity, and information gain measures how much entropy drops after a split.',
  },
  {
    id: 'u4-q06',
    type: 'true-false',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Understand',
    prompt:
      'In a spam detector where "spam" is the positive class, mistakenly routing a legitimate (ham) email into the spam folder is counted as a False Negative (FN).',
    correctBoolean: false,
    explanation:
      'False. Predicting positive ("spam") when the true label is negative ("ham") is a False Positive (FP) — a false alarm. Missing an actual spam message and letting it reach the inbox as "ham" would be a False Negative (FN).',
    hint: 'The second word (Positive/Negative) names what the classifier predicted; the first word (True/False) says whether that prediction was right.',
  },
  {
    id: 'u4-q07',
    type: 'fill-blank',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Apply',
    prompt:
      'A binary classifier produces TP = 40, FP = 10, and FN = 20. Its precision expressed as a decimal (TP / (TP + FP)) is ______.',
    acceptableAnswers: ['0.8', '0.80', '80%', '4/5', '.8'],
    explanation:
      'Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0.8 (80%). By contrast, recall would be TP / (TP + FN) = 40 / 60 ≈ 0.67.',
    hint: 'Divide true positives (40) by all predicted positives (40 + 10).',
  },
  {
    id: 'u4-q08',
    type: 'fill-blank',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Remember',
    prompt:
      'The additive smoothing method that adds 1 (or a small constant) to feature counts in Naive Bayes so a single unseen word does not drive the entire probability product to zero is called ______ smoothing.',
    acceptableAnswers: [
      'Laplace',
      'Laplace smoothing',
      'add-one',
      'add-1',
      'add-one smoothing',
      'additive',
    ],
    explanation:
      'Laplace (add-one) smoothing prevents zero-frequency probabilities when multiplying likelihoods for words that were absent from a class in the training set.',
    hint: 'It is named after the French mathematician Pierre-Simon ______ (or called "add-one").',
  },
  {
    id: 'u4-q09',
    type: 'match',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Understand',
    prompt:
      'Match each text-classification concept with its accurate definition.',
    matchPairs: [
      {
        left: 'Precision',
        right: 'Fraction of predicted positive documents that are genuinely positive: TP / (TP + FP)',
      },
      {
        left: 'Recall',
        right: 'Fraction of genuinely positive documents that the classifier successfully finds: TP / (TP + FN)',
      },
      {
        left: 'Information Gain',
        right: 'Reduction in class entropy achieved by partitioning training data on a chosen feature',
      },
      {
        left: 'Maximum Entropy',
        right: 'Discriminative principle selecting the most uniform distribution matching observed feature expectations',
      },
    ],
    explanation:
      'Precision penalizes false alarms (FP), recall penalizes missed positives (FN), information gain guides Decision Tree splits, and Maximum Entropy avoids unwarranted independence assumptions.',
    hint: 'Distinguish denominator (TP + FP) for precision versus (TP + FN) for recall.',
  },
  {
    id: 'u4-q10',
    type: 'predict-output',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Apply',
    prompt:
      'What does the following Python evaluation snippet print (where "spam" is the positive class)?',
    codeSnippet: `gold = ["spam", "ham", "spam", "spam", "ham", "spam"]
pred = ["spam", "spam", "spam", "ham", "ham", "ham"]
tp = sum(g == "spam" and p == "spam" for g, p in zip(gold, pred))
fp = sum(g == "ham" and p == "spam" for g, p in zip(gold, pred))
fn = sum(g == "spam" and p == "ham" for g, p in zip(gold, pred))
print(tp, fp, fn, round(tp / (tp + fn), 2))`,
    options: ['2 1 2 0.67', '2 2 1 0.5', '2 1 2 0.5', '3 1 1 0.75'],
    correctOptionIndex: 2,
    explanation:
      'Comparing pairs index by index: (spam,spam)=TP, (ham,spam)=FP, (spam,spam)=TP, (spam,ham)=FN, (ham,ham)=TN, (spam,ham)=FN. So tp=2, fp=1, fn=2. The expression tp / (tp + fn) computes recall = 2 / (2 + 2) = 0.5 (note that precision would be 2 / 3 ≈ 0.67).',
    hint: 'Pair gold and pred element by element, and double-check whether tp / (tp + fn) is precision or recall.',
  },
  {
    id: 'u4-q11',
    type: 'short-answer',
    unitId: 'unit-4',
    co: 'CO5',
    bloomLevel: 'Evaluate',
    prompt:
      'Compare Decision Trees, Naive Bayes, and Maximum Entropy classifiers across (a) interpretability, (b) training speed, and (c) handling of correlated features.',
    sampleAnswer:
      '(a) Interpretability: Decision Trees are most intuitive (if-then rule paths), Naive Bayes is easy to inspect via informative feature likelihood ratios, and MaxEnt weights are interpretable per feature though harder to trace globally. (b) Training speed: Naive Bayes is fastest (single-pass counting); Decision Trees are moderate but slow with large vocabularies and can overfit without pruning; MaxEnt is slowest because it runs iterative numerical optimization. (c) Correlated features: Naive Bayes double-counts correlated evidence due to its independence assumption; MaxEnt handles correlated/overlapping features gracefully via joint feature weights; Decision Trees can split on one feature and ignore redundant ones, though deep trees fragment small datasets.',
    keywords: [
      'interpretability',
      'speed',
      'correlated',
      'independence',
      'overfitting',
      'iterative',
      'Decision Tree',
      'Naive Bayes',
      'MaxEnt',
    ],
    explanation:
      'No single classifier dominates every criterion: practitioners weigh training budget, data size, interpretability needs, and feature overlap when selecting among these three classical models.',
    hint: 'Address all three dimensions explicitly for each of the three classifiers.',
  },
  {
    id: 'u4-q12',
    type: 'conceptual',
    unitId: 'unit-4',
    co: 'CO6',
    bloomLevel: 'Create',
    prompt:
      'Design a responsible sentiment-analysis or ticket-triage classifier for a university student helpdesk. Specify: (1) feature representation, (2) model choice and justification, (3) train/dev-test/test workflow and primary evaluation metric, and (4) at least two ethical safeguards.',
    sampleAnswer:
      '(1) Features: lowercase, tokenized unigrams and bigrams (capturing negation like "not resolved"), punctuation/urgency cues, and stopword-aware TF-IDF or binary presence dicts. (2) Model: start with Naive Bayes as a fast baseline, then compare against Maximum Entropy (which better handles overlapping unigram/bigram features like "not" and "not working"). (3) Split & Metric: stratified train / dev-test / test split (e.g., 70/15/15) so rare urgent complaints remain represented; prioritize recall on the "urgent/negative" class (plus macro-F1 and confusion matrix) so distressed students are not silently ignored. (4) Ethical safeguards: anonymize PII (names, roll numbers) before storing training logs; audit performance across departments, dialects, or non-native English writing styles for bias; provide a human-in-the-loop escalation path for low-confidence predictions; and clearly inform students that automated triage assists—rather than replaces—human staff.',
    keywords: [
      'bigram',
      'negation',
      'baseline',
      'Naive Bayes',
      'MaxEnt',
      'stratified',
      'dev-test',
      'recall',
      'F1',
      'privacy',
      'anonymize',
      'bias',
      'human-in-the-loop',
    ],
    explanation:
      'A production-ready educational NLP design pairs sound classical modeling and rigorous evaluation with concrete fairness, privacy, transparency, and human-oversight safeguards.',
    hint: 'Make sure your metric choice reflects the cost of missing an urgent student ticket, and include concrete bias and privacy measures.',
  },
];
