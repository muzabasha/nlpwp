import type { QuizQuestion } from '@/types/nlp';

export const quizQuestions: QuizQuestion[] = [
  {
    "id": "u1-q01",
    "type": "mcq",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Remember",
    "prompt": "In the sentence \"the cat chased the mouse\", how many word tokens and distinct word types are present (assuming lowercase whitespace tokenization)?",
    "options": [
      "4 tokens and 5 types",
      "5 tokens and 4 types",
      "5 tokens and 5 types",
      "4 tokens and 4 types"
    ],
    "correctOptionIndex": 1,
    "explanation": "A token is each running occurrence of a word in text (5 occurrences: the, cat, chased, the, mouse). A type is a unique vocabulary item (4 unique items: the, cat, chased, mouse).",
    "hint": "Count every word slot for tokens, and count each unique spelling only once for types."
  },
  {
    "id": "u1-q02",
    "type": "mcq",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Understand",
    "prompt": "In WordNet, the synset \"vehicle.n.01\" is a broader, more general category that encompasses \"car.n.01\". What semantic relation does \"vehicle.n.01\" hold to \"car.n.01\"?",
    "options": [
      "Hyponym",
      "Meronym",
      "Hypernym",
      "Antonym"
    ],
    "correctOptionIndex": 2,
    "explanation": "A hypernym is a superordinate (more general) concept: \"vehicle\" is a hypernym of \"car\", while \"car\" is a hyponym of \"vehicle\". Meronyms denote part-of relations (e.g., wheel of a car), and antonyms denote opposites.",
    "hint": "Remember \"hyper-\" means above/broader in a taxonomy tree, and \"hypo-\" means below/more specific."
  },
  {
    "id": "u1-q03",
    "type": "mcq",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Remember",
    "prompt": "Which NLTK corpus reader method returns the entire text of a corpus file as a single unprocessed Python string (including spaces and newline characters)?",
    "options": [
      "raw()",
      "words()",
      "sents()",
      "paras()"
    ],
    "correctOptionIndex": 0,
    "explanation": "In NLTK corpus readers (such as nltk.corpus.gutenberg), raw() returns the raw character string, words() returns a list of word tokens, sents() returns a list of tokenized sentences, and paras() returns paragraphs as lists of sentences.",
    "hint": "Think about the method name that indicates untouched character data before tokenization."
  },
  {
    "id": "u1-q05",
    "type": "true-false",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Understand",
    "prompt": "In NLTK, calling fdist.hapaxes() on a FreqDist object returns all words that appear at least twice in the corpus.",
    "correctBoolean": false,
    "explanation": "False. A hapax legomenon is a word that occurs exactly once (frequency == 1) in a given text or corpus. fdist.hapaxes() returns those single-occurrence words, which often include rare terms, proper nouns, or typos.",
    "hint": "Hapax legomenon comes from Greek meaning \"said only once.\""
  },
  {
    "id": "u1-q06",
    "type": "true-false",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Understand",
    "prompt": "In WordNet, two lemmas placed inside the same synset are considered near-synonyms expressing the same underlying concept in at least one sense.",
    "correctBoolean": true,
    "explanation": "True. A synset (\"synonym set\") groups together synonymous lemmas that share a specific word sense (for example, car.n.01 includes lemmas such as car, auto, automobile, machine, and motorcar).",
    "hint": "Expand the abbreviation \"synset\" to check what it groups together."
  },
  {
    "id": "u1-q08",
    "type": "fill-blank",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Apply",
    "prompt": "Given a non-empty list of tokens text in Python, the expression len(set(text)) / len(text) calculates a measure known as ______.",
    "acceptableAnswers": [
      "lexical diversity",
      "type-token ratio",
      "type token ratio",
      "TTR",
      "vocabulary richness"
    ],
    "explanation": "len(set(text)) / len(text) computes lexical diversity (also called the type-token ratio, TTR): the ratio of unique word types to total running tokens. Higher values indicate greater vocabulary variety for comparable text lengths.",
    "hint": "It compares unique word types to total word tokens as a single ratio."
  },
  {
    "id": "u1-q09",
    "type": "match",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Understand",
    "prompt": "Match each lexical analysis or NLTK term with its accurate definition.",
    "matchPairs": [
      {
        "left": "Synset",
        "right": "A set of cognitive synonyms representing one distinct word sense in WordNet"
      },
      {
        "left": "Hypernym",
        "right": "A broader, more general category that contains a more specific concept"
      },
      {
        "left": "Collocation",
        "right": "A sequence of words that co-occur unusually often (e.g., \"red wine\")"
      },
      {
        "left": "Hapax legomenon",
        "right": "A word type that occurs exactly once in a corpus"
      }
    ],
    "explanation": "Synsets model word senses, hypernyms climb WordNet's is-a hierarchy toward general concepts, collocations capture statistically sticky multi-word expressions, and hapax legomena identify single-occurrence tokens.",
    "hint": "Link \"collocation\" to words appearing together, and \"synset\" to a group of synonyms."
  },
  {
    "id": "u1-q10",
    "type": "predict-output",
    "unitId": "unit-1",
    "co": "CO2",
    "bloomLevel": "Apply",
    "prompt": "What is the exact output printed by the following Python snippet?",
    "codeSnippet": "tokens = [\"NLP\", \"is\", \"fun\", \"nlp\", \"is\", \"powerful\"]\ntypes_raw = len(set(tokens))\ntypes_lower = len(set(w.lower() for w in tokens))\nprint(len(tokens), types_raw, types_lower)",
    "options": [
      "6 4 4",
      "5 5 4",
      "6 5 4",
      "6 5 5"
    ],
    "correctOptionIndex": 2,
    "explanation": "tokens contains 6 elements. Because Python strings are case-sensitive, set(tokens) keeps both \"NLP\" and \"nlp\", producing 5 unique types: {\"NLP\", \"is\", \"fun\", \"nlp\", \"powerful\"}. After lowercasing with w.lower(), \"NLP\" and \"nlp\" merge into a single type, reducing the count to 4.",
    "hint": "Check whether \"NLP\" and \"nlp\" are equal before and after calling .lower()."
  },
  {
    "id": "u1-q11",
    "type": "short-answer",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Understand",
    "prompt": "Differentiate between a word token, a word type, and a hapax legomenon using a brief example sentence of your own.",
    "sampleAnswer": "In the sentence \"data drives better data decisions\", there are 5 tokens (every running occurrence: data, drives, better, data, decisions) and 4 types (unique words: data, drives, better, decisions). The hapax legomena are the words occurring exactly once: \"drives\", \"better\", and \"decisions\" (whereas \"data\" appears twice, so it is not a hapax).",
    "keywords": [
      "token",
      "type",
      "occurrence",
      "unique",
      "once",
      "hapax"
    ],
    "explanation": "Strong answers clearly separate total running counts (tokens), distinct vocabulary entries (types), and frequency-1 entries (hapax legomena), illustrating all three on one concrete sentence.",
    "hint": "Include a sentence where at least one word repeats so the three sets visibly differ."
  },
  {
    "id": "u1-q12",
    "type": "conceptual",
    "unitId": "unit-1",
    "co": "CO1",
    "bloomLevel": "Evaluate",
    "prompt": "Why is automatic natural language understanding (NLU) substantially harder than computing word frequencies or concordances? Discuss at least three linguistic challenges with concrete examples.",
    "sampleAnswer": "Frequency counts treat words as isolated symbols, ignoring meaning and structure. Automatic NLU must solve: (1) Lexical and word sense ambiguity (e.g., \"bank\" as a financial institution vs. a river edge); (2) Syntactic/structural ambiguity (e.g., \"I saw the man with a telescope\" — who holds the telescope?); (3) Anaphora and coreference resolution (e.g., \"The trophy did not fit in the suitcase because it was too big\" — what does \"it\" refer to?); and (4) Pragmatics, sarcasm, and world knowledge not explicit in token counts.",
    "keywords": [
      "ambiguity",
      "sense",
      "context",
      "syntax",
      "anaphora",
      "coreference",
      "world knowledge",
      "sarcasm"
    ],
    "explanation": "Counting tokens measures surface distributions, whereas genuine understanding requires resolving word senses, syntactic attachment, cross-sentence references, and pragmatic/world context.",
    "hint": "Give one concrete ambiguous sentence where identical word counts lead to different meanings."
  },
  {
    "id": "u1-q13",
    "type": "mcq",
    "unitId": "unit-1",
    "co": "CO2",
    "bloomLevel": "Apply",
    "prompt": "Which Python regular expression pattern matches whole lowercase words ending in \"ing\" (such as \"reading\") while rejecting substrings inside words like \"kingdom\" or \"ringer\"?",
    "options": [
      "r'\\b[a-z]+ing\\b'",
      "r'[a-z]*ing'",
      "r'^ing$'",
      "r'[a-z]+ing+'"
    ],
    "correctOptionIndex": 0,
    "explanation": "The word boundary anchors \\b ensure the match begins and ends at word edges, and [a-z]+ requires at least one lowercase letter before 'ing'. Without \\b, r'[a-z]*ing' matches 'king' inside 'kingdom' and 'ring' inside 'ringer'. r'^ing$' only matches the entire string 'ing', and 'ing+' matches 'inggg'.",
    "hint": "Look for the regex anchor that marks the boundary between a word character and a non-word character."
  },
  {
    "id": "u1-q15",
    "type": "mcq",
    "unitId": "unit-1",
    "co": "CO3",
    "bloomLevel": "Understand",
    "prompt": "In Java 9 and later, why are private methods allowed inside an interface?",
    "options": [
      "To define constructors that initialize interface fields whenever a subclass is instantiated.",
      "To share reusable helper logic between default or static methods in the same interface without exposing that helper as part of the public API.",
      "To allow implementing classes to override internal helper methods with protected visibility.",
      "To declare mutable instance state unique to each implementing object."
    ],
    "correctOptionIndex": 1,
    "explanation": "Java interfaces cannot have constructors or mutable instance fields. Since Java 8 introduced default and static methods in interfaces, Java 9 added private (and private static) interface methods so multiple default/static methods can factor out common helper logic without polluting the public contract.",
    "hint": "Think about code duplication when an interface has two or three default methods sharing the same validation step."
  },
  {
    "id": "u1-q16",
    "type": "mcq",
    "unitId": "unit-1",
    "co": "CO3",
    "bloomLevel": "Analyze",
    "prompt": "In Java, which statement accurately distinguishes a lambda expression, a method reference, and an anonymous inner class?",
    "options": [
      "A lambda expression can implement an interface with three abstract methods, whereas an anonymous class can only implement one.",
      "A method reference creates a brand-new subclass file on disk at compile time, while a lambda cannot capture effectively final variables.",
      "Inside a lambda expression, the keyword \"this\" refers to the generated lambda object itself rather than the enclosing class instance.",
      "A lambda or method reference can target only a functional interface (one abstract method), and inside a lambda \"this\" refers to the enclosing instance; an anonymous class can override multiple methods and defines its own \"this\" scope."
    ],
    "correctOptionIndex": 3,
    "explanation": "Lambdas and method references require a functional interface (SAM type) as their target and keep \"this\" bound to the enclosing instance. Anonymous classes create a new named-less subtype scope with its own \"this\", can hold instance fields, and can implement interfaces with multiple abstract methods or extend concrete/abstract classes.",
    "hint": "Check what \"this\" points to and how many abstract methods each construct can satisfy."
  },
  {
    "id": "u1-q17",
    "type": "true-false",
    "unitId": "unit-1",
    "co": "CO2",
    "bloomLevel": "Understand",
    "prompt": "In Python, calling re.findall(r'\\d+', 'NLP 2026 Lab 10') returns ['2', '0', '2', '6', '1', '0'] because each digit is matched separately.",
    "correctBoolean": false,
    "explanation": "False. The + quantifier means 'one or more consecutive occurrences' and is greedy, so r'\\d+' returns ['2026', '10']. Returning individual digit characters would require r'\\d' without the + quantifier.",
    "hint": "Recall what the + quantifier does to the \\d digit class."
  },
  {
    "id": "u1-q18",
    "type": "true-false",
    "unitId": "unit-1",
    "co": "CO3",
    "bloomLevel": "Understand",
    "prompt": "In Java, a static method inside a class cannot directly read a non-static instance field without first having an object reference.",
    "correctBoolean": true,
    "explanation": "True. Static members belong to the class itself rather than any individual object, so a static method executes with no implicit \"this\" reference. To read an instance field, it must receive or construct an object reference.",
    "hint": "Ask yourself: if zero objects of the class have been created yet, whose instance field would exist?"
  },
  {
    "id": "u2-q01",
    "type": "mcq",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Remember",
    "prompt": "What is the primary goal of Part-of-Speech (POS) tagging in an NLP pipeline?",
    "options": [
      "Translating every token into its corresponding dictionary definition in English.",
      "Removing all vowels and inflectional endings to compress corpus storage.",
      "Assigning each token its grammatical/syntactic category (such as noun, verb, or adjective) based on both the word and its context.",
      "Splitting a multi-page PDF document into evenly sized paragraph chunks."
    ],
    "correctOptionIndex": 2,
    "explanation": "POS tagging assigns labels like NN (noun), VB (verb), or JJ (adjective) to every token in context, disambiguating words like \"book\" (noun in \"a good book\" vs. verb in \"book a flight\").",
    "hint": "Think about why the word \"race\" gets different labels in \"win the race\" and \"race to the gate.\""
  },
  {
    "id": "u2-q02",
    "type": "mcq",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "In NLTK, why is a BigramTagger typically configured with a backoff tagger chain such as UnigramTagger followed by DefaultTagger?",
    "options": [
      "Because a standalone BigramTagger assigns None whenever it encounters an unseen (previous_tag, current_word) context, reducing coverage on test text.",
      "Because BigramTagger can only tag punctuation symbols and ignores all alphabetic words.",
      "Because backoff taggers automatically reduce the number of sentences in the training corpus.",
      "Because Python dictionaries do not allow tuple keys to be stored inside BigramTagger."
    ],
    "correctOptionIndex": 0,
    "explanation": "N-gram taggers suffer from data sparsity: any test word or tag-word context absent from training cannot be tagged by the BigramTagger alone, so it returns None. Backoff passes those unresolved tokens down to simpler, higher-coverage taggers (Unigram -> Regexp -> Default).",
    "hint": "Consider what happens when a word appears after a tag it never followed in the training set."
  },
  {
    "id": "u2-q04",
    "type": "mcq",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Apply",
    "prompt": "When using Python's collections.defaultdict(int) to build a word-to-frequency dictionary, what happens if you access a word key that has not been added yet?",
    "options": [
      "Python raises a KeyError and terminates execution.",
      "The dictionary automatically inserts the missing key with value 0 and returns 0.",
      "The dictionary returns None without modifying the dictionary.",
      "The dictionary removes the most frequent existing entry to free memory."
    ],
    "correctOptionIndex": 1,
    "explanation": "defaultdict(int) invokes the factory function int() — which returns 0 — whenever a missing key is accessed, avoiding boilerplate \"if word not in counts\" checks when building lexical mappings.",
    "hint": "What does calling int() with no arguments return in Python?"
  },
  {
    "id": "u2-q05",
    "type": "true-false",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "A UnigramTagger assigns each known word its most frequent tag from the training corpus, ignoring the tags of neighboring words.",
    "correctBoolean": true,
    "explanation": "True. UnigramTagger builds a single-word lookup table mapping each word to the single POS tag it appeared with most often in training, so it cannot use left/right context to disambiguate homographs like \"present\" (noun vs. verb).",
    "hint": "\"Uni-\" means one: only the single target token itself is inspected."
  },
  {
    "id": "u2-q06",
    "type": "true-false",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Analyze",
    "prompt": "Increasing n in an N-gram POS tagger (for example, from bigram to 4-gram) is guaranteed to improve test-set accuracy on any fixed-size training corpus.",
    "correctBoolean": false,
    "explanation": "False. As n grows, the number of possible context histories grows exponentially, causing severe data sparsity: fewer contexts appear in training, so accuracy on unseen test sentences drops or falls back frequently unless backed off or supported by vastly larger corpora.",
    "hint": "Think about the accuracy-versus-sparsity trade-off when context windows grow longer."
  },
  {
    "id": "u2-q07",
    "type": "fill-blank",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Remember",
    "prompt": "In NLTK, the keyword argument passed to BigramTagger(train_sents, ______=unigram_tagger) so it delegates unseen contexts to a simpler tagger is ______.",
    "acceptableAnswers": [
      "backoff"
    ],
    "explanation": "NLTK sequential taggers accept backoff=<another_tagger>, forming a fallback chain (e.g., Trigram -> Bigram -> Unigram -> Regexp -> Default) so coverage stays near 100%.",
    "hint": "It is the exact term for falling back to a simpler model when a specific context is missing."
  },
  {
    "id": "u2-q09",
    "type": "match",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "Match each NLTK automatic tagger with its tagging strategy.",
    "matchPairs": [
      {
        "left": "DefaultTagger",
        "right": "Assigns one fixed tag (often the most common class, e.g., NN) to every token"
      },
      {
        "left": "RegexpTagger",
        "right": "Matches ordered regular expressions against word shapes and suffixes (e.g., -ing, -ed)"
      },
      {
        "left": "UnigramTagger",
        "right": "Assigns each known token its most frequent POS tag observed in training"
      },
      {
        "left": "BigramTagger",
        "right": "Selects a tag using both the current word and the immediately preceding assigned tag"
      }
    ],
    "explanation": "Each tagger trades coverage for contextual precision: DefaultTagger gives 100% coverage with low accuracy, RegexpTagger exploits morphology, UnigramTagger memorizes single words, and BigramTagger incorporates 1-word left tag context.",
    "hint": "Notice which tagger relies on morphological endings versus previous-tag context."
  },
  {
    "id": "u2-q10",
    "type": "predict-output",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Apply",
    "prompt": "What does this Python lookup-plus-default tagging simulation print?",
    "codeSnippet": "lexicon = {\"the\": \"DT\", \"cat\": \"NN\", \"sat\": \"VBD\"}\ntokens = [\"the\", \"lazy\", \"cat\", \"slept\"]\ndefault_tag = \"NN\"\ntagged = [(w, lexicon.get(w, default_tag)) for w in tokens]\nfallback_count = sum(1 for w in tokens if w not in lexicon)\nprint(tagged[1], tagged[2], fallback_count)",
    "options": [
      "('lazy', 'NN') ('cat', 'NN') 2",
      "('the', 'DT') ('lazy', 'NN') 2",
      "('lazy', 'JJ') ('cat', 'NN') 1",
      "('lazy', 'NN') ('cat', 'NN') 3"
    ],
    "correctOptionIndex": 0,
    "explanation": "Python list indexing starts at 0: tagged[0] is (\"the\", \"DT\"), tagged[1] is (\"lazy\", \"NN\") via fallback, tagged[2] is (\"cat\", \"NN\") from lexicon, and tagged[3] is (\"slept\", \"NN\") via fallback. Two tokens (\"lazy\" and \"slept\") were absent from lexicon, so fallback_count is 2.",
    "hint": "Remember 0-based indexing: tagged[1] is the second word, not the first, and count how many tokens miss the lexicon."
  },
  {
    "id": "u2-q11",
    "type": "short-answer",
    "unitId": "unit-2",
    "co": "CO4",
    "bloomLevel": "Apply",
    "prompt": "Explain how Python dictionaries (or defaultdict) support word-to-property mappings in POS tagging, and state one reason the Universal Tagset is often chosen over the Penn Treebank tagset in introductory or multilingual projects.",
    "sampleAnswer": "Dictionaries map word keys (or (tag, word) tuples) in O(1) average lookup time to tags, lemmas, or nested tag-frequency counts, and defaultdict simplifies accumulating counts without KeyError checks. The Universal Tagset collapses fine-grained tags into 12 coarse categories (e.g., NOUN, VERB, ADJ), making it simpler to read, easier to compare across languages, and less sensitive to sparse training data than the ~45-tag Penn Treebank set.",
    "keywords": [
      "dictionary",
      "lookup",
      "defaultdict",
      "key",
      "Universal",
      "Penn Treebank",
      "12",
      "multilingual",
      "coarse"
    ],
    "explanation": "Fast hash-based lookup underpins lexical taggers, while coarser tagsets simplify cross-lingual comparison and reduce sparsity at the cost of fine-grained distinctions (such as verb tense).",
    "hint": "Compare ~12 coarse tags against ~45 fine-grained Penn Treebank tags."
  },
  {
    "id": "u2-q12",
    "type": "conceptual",
    "unitId": "unit-2",
    "co": "CO6",
    "bloomLevel": "Evaluate",
    "prompt": "You must design a POS tagging pipeline for noisy social media posts containing hashtags, slang, and frequent out-of-vocabulary (OOV) tokens. Propose a multi-stage backoff architecture, justify the order of stages, and analyze the accuracy-versus-coverage trade-off.",
    "sampleAnswer": "Order the pipeline from highest specificity (lower coverage) to highest coverage (lower specificity): (1) BigramTagger to exploit local tag-word context for frequent phrases; (2) UnigramTagger to tag known words regardless of context; (3) RegexpTagger tailored for informal/morphological patterns (hashtags ^#\\w+, mentions ^@\\w+, URLs, numbers, and suffixes like -ing/-ed/-ly); (4) DefaultTagger(\"NN\") as the guaranteed safety net for unknown nouns/slang. Optionally apply Brill transformation rules on top to fix recurring errors (like noun-verb confusions after \"to\"). Placing Bigram before Unigram preserves context-sensitive accuracy, while Regexp before Default dramatically improves OOV accuracy without sacrificing 100% coverage.",
    "keywords": [
      "BigramTagger",
      "UnigramTagger",
      "RegexpTagger",
      "DefaultTagger",
      "Brill",
      "backoff",
      "OOV",
      "accuracy",
      "coverage",
      "order"
    ],
    "explanation": "A disciplined backoff chain puts high-precision contextual taggers first and broad morphological/default fallbacks last, achieving both strong context handling and complete token coverage.",
    "hint": "Start from the most specific contextual tagger and end at the guaranteed 100%-coverage fallback."
  },
  {
    "id": "u2-q13",
    "type": "mcq",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Remember",
    "prompt": "In a supervised text classification workflow, why do practitioners keep a separate dev-test (validation) set in addition to the final test set?",
    "options": [
      "To combine dev-test examples into training during every error-analysis iteration.",
      "To bypass the need for labeled ground-truth data when computing precision and recall.",
      "To artificially inflate the reported accuracy by selecting whichever split has the fewest errors.",
      "To perform error analysis, feature engineering, and model tuning without leaking or overfitting decisions to the untouched final test set."
    ],
    "correctOptionIndex": 3,
    "explanation": "Repeatedly inspecting mistakes on the final test set causes implicit overfitting of features and hyperparameters. Using a dev-test split for iterative diagnosis keeps the final test set an honest, unbiased estimate of generalization performance.",
    "hint": "Think about what happens if you peek at the final exam questions while designing your study sheet."
  },
  {
    "id": "u2-q14",
    "type": "mcq",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "What is the key \"naive\" simplifying assumption made by a Naive Bayes text classifier?",
    "options": [
      "Every class label must appear with an exact equal prior probability of 0.5.",
      "All extracted features are conditionally independent of each other given the class label.",
      "Documents can contain at most one informative word feature per sentence.",
      "Training accuracy is always guaranteed to be lower than test accuracy."
    ],
    "correctOptionIndex": 1,
    "explanation": "Naive Bayes applies Bayes' theorem by multiplying P(feature_i | label) across features, assuming each feature is conditionally independent of the others given the label. Even though natural language violates this assumption (e.g., \"San\" and \"Francisco\" co-occur), the classifier often performs remarkably well in practice.",
    "hint": "Think about how it simplifies the joint probability P(x1, x2, ..., xn | y) into a product of single-feature terms."
  },
  {
    "id": "u2-q16",
    "type": "mcq",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Evaluate",
    "prompt": "A fraud-detection model achieves 99% accuracy on a corpus where only 1% of messages are fraudulent, simply by predicting \"legitimate\" for every message. Why is accuracy misleading here, and which evaluation tools expose the flaw?",
    "options": [
      "Accuracy is biased upward by balanced datasets; only raw training loss should be reported.",
      "Accuracy ignores false positives only; checking the total number of tokens resolves the issue.",
      "Severe class imbalance lets a trivial majority-class model score 99% accuracy; the confusion matrix, recall, precision, and F1-score reveal 0% recall on the fraudulent class.",
      "Accuracy is always exact under class imbalance, so the 99% model should be deployed immediately."
    ],
    "correctOptionIndex": 2,
    "explanation": "With 99% legitimate and 1% fraudulent messages, predicting the majority class catches zero fraud (TP = 0, FN = 1%), yielding 0% recall and undefined/0% F1. Precision, recall, F1, and a confusion matrix directly expose performance on the minority positive class.",
    "hint": "Calculate how many actual fraud messages that 99%-accurate model successfully caught."
  },
  {
    "id": "u2-q17",
    "type": "true-false",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "In a Decision Tree classifier, splitting a node on the feature with the highest information gain produces child subsets that have lower entropy (greater label purity).",
    "correctBoolean": true,
    "explanation": "True. Information gain equals parent entropy minus the weighted average entropy of the child partitions. Maximizing information gain selects the feature split that reduces class uncertainty the most.",
    "hint": "Remember: entropy measures disorder/impurity, and information gain measures how much entropy drops after a split."
  },
  {
    "id": "u2-q18",
    "type": "true-false",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "In a spam detector where \"spam\" is the positive class, mistakenly routing a legitimate (ham) email into the spam folder is counted as a False Negative (FN).",
    "correctBoolean": false,
    "explanation": "False. Predicting positive (\"spam\") when the true label is negative (\"ham\") is a False Positive (FP) — a false alarm. Missing an actual spam message and letting it reach the inbox as \"ham\" would be a False Negative (FN).",
    "hint": "The second word (Positive/Negative) names what the classifier predicted; the first word (True/False) says whether that prediction was right."
  },
  {
    "id": "u2-q19",
    "type": "fill-blank",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Apply",
    "prompt": "A binary classifier produces TP = 40, FP = 10, and FN = 20. Its precision expressed as a decimal (TP / (TP + FP)) is ______.",
    "acceptableAnswers": [
      "0.8",
      "0.80",
      "80%",
      "4/5",
      ".8"
    ],
    "explanation": "Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0.8 (80%). By contrast, recall would be TP / (TP + FN) = 40 / 60 ≈ 0.67.",
    "hint": "Divide true positives (40) by all predicted positives (40 + 10)."
  },
  {
    "id": "u2-q20",
    "type": "fill-blank",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Remember",
    "prompt": "The additive smoothing method that adds 1 (or a small constant) to feature counts in Naive Bayes so a single unseen word does not drive the entire probability product to zero is called ______ smoothing.",
    "acceptableAnswers": [
      "Laplace",
      "Laplace smoothing",
      "add-one",
      "add-1",
      "add-one smoothing",
      "additive"
    ],
    "explanation": "Laplace (add-one) smoothing prevents zero-frequency probabilities when multiplying likelihoods for words that were absent from a class in the training set.",
    "hint": "It is named after the French mathematician Pierre-Simon ______ (or called \"add-one\")."
  },
  {
    "id": "u2-q22",
    "type": "predict-output",
    "unitId": "unit-2",
    "co": "CO5",
    "bloomLevel": "Apply",
    "prompt": "What does the following Python evaluation snippet print (where \"spam\" is the positive class)?",
    "codeSnippet": "gold = [\"spam\", \"ham\", \"spam\", \"spam\", \"ham\", \"spam\"]\npred = [\"spam\", \"spam\", \"spam\", \"ham\", \"ham\", \"ham\"]\ntp = sum(g == \"spam\" and p == \"spam\" for g, p in zip(gold, pred))\nfp = sum(g == \"ham\" and p == \"spam\" for g, p in zip(gold, pred))\nfn = sum(g == \"spam\" and p == \"ham\" for g, p in zip(gold, pred))\nprint(tp, fp, fn, round(tp / (tp + fn), 2))",
    "options": [
      "2 1 2 0.67",
      "2 2 1 0.5",
      "2 1 2 0.5",
      "3 1 1 0.75"
    ],
    "correctOptionIndex": 2,
    "explanation": "Comparing pairs index by index: (spam,spam)=TP, (ham,spam)=FP, (spam,spam)=TP, (spam,ham)=FN, (ham,ham)=TN, (spam,ham)=FN. So tp=2, fp=1, fn=2. The expression tp / (tp + fn) computes recall = 2 / (2 + 2) = 0.5 (note that precision would be 2 / 3 ≈ 0.67).",
    "hint": "Pair gold and pred element by element, and double-check whether tp / (tp + fn) is precision or recall."
  },
  {
    "id": "u2-q24",
    "type": "conceptual",
    "unitId": "unit-2",
    "co": "CO6",
    "bloomLevel": "Create",
    "prompt": "Design a responsible sentiment-analysis or ticket-triage classifier for a university student helpdesk. Specify: (1) feature representation, (2) model choice and justification, (3) train/dev-test/test workflow and primary evaluation metric, and (4) at least two ethical safeguards.",
    "sampleAnswer": "(1) Features: lowercase, tokenized unigrams and bigrams (capturing negation like \"not resolved\"), punctuation/urgency cues, and stopword-aware TF-IDF or binary presence dicts. (2) Model: start with Naive Bayes as a fast baseline, then compare against Maximum Entropy (which better handles overlapping unigram/bigram features like \"not\" and \"not working\"). (3) Split & Metric: stratified train / dev-test / test split (e.g., 70/15/15) so rare urgent complaints remain represented; prioritize recall on the \"urgent/negative\" class (plus macro-F1 and confusion matrix) so distressed students are not silently ignored. (4) Ethical safeguards: anonymize PII (names, roll numbers) before storing training logs; audit performance across departments, dialects, or non-native English writing styles for bias; provide a human-in-the-loop escalation path for low-confidence predictions; and clearly inform students that automated triage assists—rather than replaces—human staff.",
    "keywords": [
      "bigram",
      "negation",
      "baseline",
      "Naive Bayes",
      "MaxEnt",
      "stratified",
      "dev-test",
      "recall",
      "F1",
      "privacy",
      "anonymize",
      "bias",
      "human-in-the-loop"
    ],
    "explanation": "A production-ready educational NLP design pairs sound classical modeling and rigorous evaluation with concrete fairness, privacy, transparency, and human-oversight safeguards.",
    "hint": "Make sure your metric choice reflects the cost of missing an urgent student ticket, and include concrete bias and privacy measures."
  },
  {
    "id": "u3-q01",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "Which statement accurately distinguishes extractive summarization from abstractive summarization?",
    "options": [
      "Extractive summarization selects existing sentences verbatim; abstractive summarization generates newly phrased sentences.",
      "Extractive summarization requires neural transformers; abstractive summarization only uses word counts.",
      "Extractive summarization always invents new facts; abstractive never paraphrases.",
      "There is no difference between the two approaches."
    ],
    "correctOptionIndex": 0,
    "explanation": "Extractive summarizers rank and copy source sentences verbatim, whereas abstractive models paraphrase and synthesize new sentences."
  },
  {
    "id": "u3-q02",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Apply",
    "prompt": "In a Document-Term Matrix X of shape (100, 5000), what do the rows and columns represent?",
    "options": [
      "100 vocabulary terms and 5000 documents",
      "100 documents and 5000 vocabulary terms",
      "100 latent topics and 5000 sentences",
      "100 clusters and 5000 bigrams"
    ],
    "correctOptionIndex": 1,
    "explanation": "In a Document-Term Matrix, rows correspond to documents (100) and columns correspond to vocabulary terms (5000)."
  },
  {
    "id": "u3-q03",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Analyze",
    "prompt": "In Singular Value Decomposition A = U Σ V^T applied to a TF-IDF matrix (Latent Semantic Analysis), what does Truncated SVD achieve?",
    "options": [
      "It increases matrix sparsity to 100%.",
      "It projects documents and terms into a compact k-dimensional latent concept space.",
      "It converts Python lists into HTML strings.",
      "It sorts documents alphabetically."
    ],
    "correctOptionIndex": 1,
    "explanation": "Keeping the top k singular values in Truncated SVD reduces dimensionality and captures latent semantic concepts."
  },
  {
    "id": "u3-q04",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "Why does scikit-learn's LatentDirichletAllocation (LDA) expect CountVectorizer counts instead of TF-IDF floats?",
    "options": [
      "LDA is a probabilistic generative model over multinomial word counts.",
      "CountVectorizer supports Unicode while TF-IDF does not.",
      "TF-IDF matrices cannot be stored in memory.",
      "LDA only accepts binary 0/1 values."
    ],
    "correctOptionIndex": 0,
    "explanation": "LDA models documents as mixtures of topics generating discrete word counts."
  },
  {
    "id": "u3-q05",
    "type": "true-false",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "True or False: Cosine similarity between two proportional vectors A = [1, 2, 0] and B = [3, 6, 0] is 1.0 even though their Euclidean distance is non-zero.",
    "correctBoolean": true,
    "explanation": "Cosine similarity depends only on the angle between vectors (0 degrees here, so cos = 1.0), whereas Euclidean distance depends on magnitude."
  },
  {
    "id": "u3-q06",
    "type": "true-false",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Remember",
    "prompt": "True or False: In K-Means document clustering, Inertia always increases as the number of clusters K increases.",
    "correctBoolean": false,
    "explanation": "Inertia (within-cluster sum of squares) monotonically DECREASES as K increases, reaching 0 when K equals the number of documents."
  },
  {
    "id": "u3-q07",
    "type": "fill-blank",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Remember",
    "prompt": "In Information Retrieval, the data structure that maps each vocabulary term to the list of document IDs containing it is called an ________ index.",
    "acceptableAnswers": [
      "inverted",
      "inverted index"
    ],
    "explanation": "An inverted index maps terms to postings lists of document IDs for fast search lookup."
  },
  {
    "id": "u3-q08",
    "type": "match",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "Match each Unit 3 technique with its primary purpose:",
    "matchPairs": [
      {
        "left": "TF-IDF",
        "right": "Down-weight common words and boost discriminative terms"
      },
      {
        "left": "SVD / LSA",
        "right": "Low-rank matrix factorization into latent concepts"
      },
      {
        "left": "LDA",
        "right": "Discover soft document-topic and topic-word mixtures"
      },
      {
        "left": "K-Means",
        "right": "Partition documents into K non-overlapping clusters"
      }
    ],
    "explanation": "Each algorithm plays a distinct role in representation, dimensionality reduction, topic discovery, and clustering."
  },
  {
    "id": "u3-q09",
    "type": "predict-output",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Apply",
    "prompt": "What does the following Python snippet print?",
    "codeSnippet": "a = set('nlp with python'.split())\nb = set('nlp in python'.split())\nprint(round(len(a & b) / len(a | b), 2))",
    "acceptableAnswers": [
      "0.5",
      "0.50"
    ],
    "explanation": "Intersection = {'nlp', 'python'} (size 2); Union = {'nlp', 'with', 'in', 'python'} (size 4). Jaccard = 2/4 = 0.5."
  },
  {
    "id": "u3-q11",
    "type": "conceptual",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Evaluate",
    "prompt": "Why is sublinear_tf=True (1 + log(tf)) often helpful in TF-IDF feature engineering for long documents?",
    "sampleAnswer": "It dampens extreme word repetitions so a term appearing 50 times does not overpower a term appearing 5 times by 10x.",
    "keywords": [
      "dampen",
      "log",
      "frequency",
      "repetition",
      "scale"
    ],
    "explanation": "Sublinear TF scaling prevents bursty term repetitions from dominating similarity or classification."
  },
  {
    "id": "u3-q12",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Apply",
    "prompt": "Which metric evaluates clustering cohesion and separation in the range [-1, +1] without requiring ground-truth labels?",
    "options": [
      "ROUGE-1",
      "Silhouette Score",
      "Bleu Score",
      "Perplexity"
    ],
    "correctOptionIndex": 1,
    "explanation": "Silhouette Score compares average intra-cluster distance to nearest-cluster distance, ranging from -1 to +1."
  },
  {
    "id": "u4-q01",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "What is the key idea behind the Lesk algorithm for Word Sense Disambiguation?",
    "options": [
      "Training a deep neural network on 10 million tweets",
      "Selecting the WordNet synset whose gloss (definition + examples) has maximum word overlap with the sentence context",
      "Choosing the shortest word in the sentence",
      "Translating the sentence into Hindi first"
    ],
    "correctOptionIndex": 1,
    "explanation": "Lesk compares the surrounding context words against each candidate synset's dictionary gloss and picks the highest overlap."
  },
  {
    "id": "u4-q02",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO6",
    "bloomLevel": "Apply",
    "prompt": "In NLTK's VADER SentimentIntensityAnalyzer, what compound score range classifies a review as Positive?",
    "options": [
      "compound <= -0.05",
      "compound == 0.0",
      "compound >= 0.05",
      "compound > 1.5"
    ],
    "correctOptionIndex": 2,
    "explanation": "Standard VADER thresholds are: Positive (>= 0.05), Negative (<= -0.05), and Neutral (-0.05 < compound < 0.05)."
  },
  {
    "id": "u4-q03",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Remember",
    "prompt": "In WordNet, what is a 'synset'?",
    "options": [
      "A syntax parse tree",
      "A set of cognitive synonyms expressing a distinct concept",
      "A Python set of stopwords",
      "A sentiment score dictionary"
    ],
    "correctOptionIndex": 1,
    "explanation": "A synset (synonym set) groups synonymous lemmas sharing one specific meaning."
  },
  {
    "id": "u4-q04",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Analyze",
    "prompt": "Why do 'Alice wrote the code' (active) and 'The code was written by Alice' (passive) map to the same Semantic Role representation?",
    "options": [
      "Because both describe the same event with Agent=Alice and Theme=code.",
      "Because passive voice removes all nouns.",
      "Because POS tags are identical in both sentences.",
      "Because VADER scores both as Neutral."
    ],
    "correctOptionIndex": 0,
    "explanation": "Semantic roles (Agent, Action, Theme) capture underlying meaning invariance across active/passive syntactic transformations."
  },
  {
    "id": "u4-q05",
    "type": "true-false",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "True or False: Homonyms like 'river bank' and 'commercial bank' share the exact same spelling but have unrelated meanings.",
    "correctBoolean": true,
    "explanation": "Homonyms share spelling/pronunciation with unrelated meanings, whereas polysemy involves related senses."
  },
  {
    "id": "u4-q06",
    "type": "true-false",
    "unitId": "unit-4",
    "co": "CO6",
    "bloomLevel": "Analyze",
    "prompt": "True or False: Lexicon-based sentiment analyzers like VADER effortlessly detect subtle sarcasm without any context.",
    "correctBoolean": false,
    "explanation": "Sarcasm ('Oh great, my laptop crashed!') often uses positive lexicon words in negative contexts, fooling lexicon-based scorers."
  },
  {
    "id": "u4-q07",
    "type": "fill-blank",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Remember",
    "prompt": "In Named Entity Recognition (NER), a curated list of known city, country, or organization names is called a ________.",
    "acceptableAnswers": [
      "gazetteer",
      "gazetteers"
    ],
    "explanation": "A gazetteer is a dictionary of known entity names used in rule-based and hybrid NER."
  },
  {
    "id": "u4-q08",
    "type": "match",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "Match each semantic/NER concept with its example:",
    "matchPairs": [
      {
        "left": "Hypernym of 'dog'",
        "right": "canine / animal"
      },
      {
        "left": "Meronym of 'car'",
        "right": "wheel / engine"
      },
      {
        "left": "NER MONEY entity",
        "right": "$2.5 million"
      },
      {
        "left": "NER GPE/LOCATION entity",
        "right": "Bengaluru"
      }
    ],
    "explanation": "Hypernyms are IS-A parents, meronyms are PART-OF components, and NER types categorize real-world mentions."
  },
  {
    "id": "u4-q09",
    "type": "predict-output",
    "unitId": "unit-4",
    "co": "CO6",
    "bloomLevel": "Apply",
    "prompt": "What sentiment label does VADER assign if sia.polarity_scores(text)['compound'] returns -0.62?",
    "acceptableAnswers": [
      "Negative",
      "negative"
    ],
    "explanation": "Since -0.62 <= -0.05, the standard VADER classification is Negative."
  },
  {
    "id": "u4-q10",
    "type": "short-answer",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Analyze",
    "prompt": "Explain one key limitation of the basic Lesk WSD algorithm and how Extended Lesk addresses it.",
    "sampleAnswer": "WordNet glosses are short, causing zero word overlap when context uses synonyms. Extended Lesk includes definitions of hypernyms/hyponyms and examples to enrich overlap.",
    "keywords": [
      "gloss",
      "short",
      "overlap",
      "hypernym",
      "synonym"
    ],
    "explanation": "Expanding glosses with related synset definitions reduces vocabulary mismatch."
  },
  {
    "id": "u4-q11",
    "type": "conceptual",
    "unitId": "unit-4",
    "co": "CO6",
    "bloomLevel": "Evaluate",
    "prompt": "Compare when you would deploy VADER versus a supervised TF-IDF + Naive Bayes classifier for sentiment analysis.",
    "sampleAnswer": "Use VADER for fast zero-shot sentiment on general reviews/social media; train supervised ML when labeled domain data exists and domain-specific phrasing ('long battery life' vs 'long queue') matters.",
    "keywords": [
      "zero-shot",
      "labeled",
      "domain",
      "training",
      "lexicon"
    ],
    "explanation": "Lexicon models need no labels; supervised ML adapts to domain-specific polarity."
  },
  {
    "id": "u4-q12",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Apply",
    "prompt": "In NLTK WordNet, which method returns the nearest shared ancestor of two synsets (e.g., dog.n.01 and cat.n.01)?",
    "options": [
      "lowest_common_hypernyms()",
      "part_meronyms()",
      "antonyms()",
      "lesk()"
    ],
    "correctOptionIndex": 0,
    "explanation": "lowest_common_hypernyms() finds the deepest shared hypernym in the WordNet taxonomy."
  },
  {
    "id": "u3-new-01",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "Which matrix factorization technique underlies Latent Semantic Indexing (LSI) to uncover hidden concepts in a TF-IDF matrix?",
    "options": [
      "QR Decomposition",
      "Truncated Singular Value Decomposition (SVD)",
      "Cholesky Factorization",
      "LU Decomposition"
    ],
    "correctOptionIndex": 1,
    "explanation": "LSI applies truncated SVD (A ≈ U_k Σ_k V_k^T) to project sparse term-document counts into a compact k-dimensional latent concept space."
  },
  {
    "id": "u3-new-02",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Apply",
    "prompt": "In Gensim's Latent Dirichlet Allocation (LDA) workflow, what must be passed to `LdaModel` as the `corpus` argument?",
    "options": [
      "Raw string sentences",
      "Bag-of-Words vectors created with `doc2bow`",
      "One-hot encoded characters",
      "POS-tagged parse trees"
    ],
    "correctOptionIndex": 1,
    "explanation": "Gensim LDA operates on integer count tuples generated via `dictionary.doc2bow(tokens)` for each preprocessed document."
  },
  {
    "id": "u3-new-03",
    "type": "mcq",
    "unitId": "unit-3",
    "co": "CO5",
    "bloomLevel": "Analyze",
    "prompt": "In TextRank extractive summarization, why is the diagonal of the sentence cosine similarity matrix set to 0?",
    "options": [
      "To reduce memory usage",
      "To prevent sentences from voting for themselves (self-loops)",
      "To delete short sentences",
      "To invert document frequency"
    ],
    "correctOptionIndex": 1,
    "explanation": "Self-loops artificially inflate every sentence's score regardless of its relevance to other sentences."
  },
  {
    "id": "u3-new-04",
    "type": "true-false",
    "unitId": "unit-3",
    "co": "CO4",
    "bloomLevel": "Understand",
    "prompt": "Ward's agglomerative hierarchical clustering merges the pair of clusters that minimizes the increase in total within-cluster variance.",
    "correctBoolean": true,
    "explanation": "True. Ward's linkage minimizes ΔESS (added Error Sum of Squares) at each bottom-up merge step."
  },
  {
    "id": "u4-new-01",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "Which lexical relationship represents a PART-OF link, such as 'wheel' relating to 'car'?",
    "options": [
      "Hyponym",
      "Hypernym",
      "Meronym",
      "Homograph"
    ],
    "correctOptionIndex": 2,
    "explanation": "A meronym denotes a part/component of a whole; the whole ('car') is the holonym."
  },
  {
    "id": "u4-new-02",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO5",
    "bloomLevel": "Understand",
    "prompt": "Words like 'lead' (metal /lɛd/) and 'lead' (to guide /liːd/) that share identical spelling but differ in pronunciation and meaning are called:",
    "options": [
      "Synonyms",
      "Antonyms",
      "Homographs",
      "Holonyms"
    ],
    "correctOptionIndex": 2,
    "explanation": "Homographs share spelling regardless of pronunciation, whereas homonyms share both spelling and pronunciation with unrelated meanings."
  },
  {
    "id": "u4-new-03",
    "type": "mcq",
    "unitId": "unit-4",
    "co": "CO6",
    "bloomLevel": "Evaluate",
    "prompt": "Under standard NLTK VADER thresholds for IMDb movie reviews, a review with compound score = −0.42 is classified as:",
    "options": [
      "Positive",
      "Neutral",
      "Negative",
      "Ambiguous"
    ],
    "correctOptionIndex": 2,
    "explanation": "Standard VADER rules assign Positive for compound ≥ +0.05, Negative for compound ≤ −0.05, and Neutral in between."
  }
];
