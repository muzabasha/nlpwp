import type { TopicContent } from "@/types/nlp";
import { unit4ActivitiesByTopicId } from "./unit-4-activities";

const unit4TopicsBase: TopicContent[] = [
  {
    id: "u4-01",
    unitId: "unit-4",
    moduleTitle: "Module 1: Semantic Analysis",
    order: 1,
    slug: "semantic-analysis",
    title: "Semantic Analysis",
    subtitle: "Word meaning, sentence meaning, lexical semantics, and context-based interpretation",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO5", "CO6"],
    bloomLevel: "Understand",
    learningObjectives: [
      "Distinguish lexical semantics (word-level meaning) from compositional semantics (sentence-level meaning).",
      "Identify key semantic relationships: synonymy, antonymy, hyponymy, meronymy, polysemy, and homonymy.",
      "Explain why syntax alone cannot resolve meaning without context.",
    ],
    analogy: {
      title: "Sheet Music vs. the Emotion of a Song",
      everydayExample:
        "Knowing every musical note on a page (syntax) is not the same as understanding what the lyrics mean or how the phrasing changes the mood (semantics).",
      nlpMapping:
        "Syntactic parsing checks whether 'Colorless green ideas sleep furiously' is grammatical; semantic analysis checks whether it actually makes sense.",
      keyTakeaway:
        "Syntax governs form; semantics governs meaning.",
    },
    relatedPracticals: ["experiment-06", "experiment-08"],
    background: {
      summary:
        "Semantic Analysis is the process of extracting literal and contextual meaning from words, phrases, and full sentences. At the lexical level, it studies how words relate to one another (synonyms, antonyms, class hierarchies). At the sentence level, compositional semantics combines word meanings and syntactic roles (who did what to whom) to interpret propositions.",
      keyPoints: [
        "Synonymy: similar meaning ('car' / 'automobile'); Antonymy: opposite meaning ('hot' / 'cold').",
        "Hyponymy / Hypernymy: IS-A hierarchy ('dog' is a hyponym of 'animal').",
        "Meronymy: PART-OF relationship ('wheel' is a meronym of 'car').",
        "Polysemy: one word with related senses ('head' of a person vs 'head' of a department).",
        "Homonymy: identical spelling with unrelated senses ('river bank' vs 'commercial bank').",
      ],
      terminology: [
        { term: "Lexical Semantics", definition: "Study of individual word meanings and semantic networks between words." },
        { term: "Compositional Semantics", definition: "Deriving sentence meaning from the meanings of its parts and syntactic combination." },
        { term: "Polysemy", definition: "A single word having multiple related meanings." },
      ],
    },
    motivation: {
      whyItMatters:
        "Search engines, chatbots, and machine translators fail catastrophically if they treat words as meaningless strings.",
      realWorldHook:
        "Understanding that 'Apple launched a new chip' refers to a technology company rather than fruit requires semantic analysis.",
      careerRelevance:
        "Semantic search, knowledge graphs, and NLU engines all depend on semantic modelling.",
    },
    problemStatement: {
      statement:
        "Given pairs of sentences with identical syntax or overlapping words, distinguish literal meaning differences driven by lexical relations and context.",
      inputs: "Ambiguous and semantically related sentence pairs.",
      expectedOutput: "Structured classification of semantic relations and context clues.",
      keyChallenges: ["Figurative language, idioms, and context shifts."],
    },
    reflexiveQuestions: [
      {
        id: "u4-01-rq1",
        question: "Why is 'The trophy didn't fit in the suitcase because it was too big' easy for humans but hard for syntax-only parsers?",
        hint: "What does 'it' refer to?",
        explanation: "Syntax allows 'it' to refer to either trophy or suitcase; real-world size semantics resolves it to trophy.",
        sampleAnswer: "Resolving pronouns (Winograd schemas) requires world knowledge and semantic reasoning, not just grammar.",
      },
      {
        id: "u4-01-rq2",
        question: "How do polysemy and homonymy differ?",
        hint: "Compare 'mouth of a river' vs 'financial bank / river bank'.",
        explanation: "Polysemous senses share a conceptual root; homonyms are unrelated.",
        sampleAnswer: "Polysemy involves related senses of one word, while homonymy involves unrelated meanings sharing a spelling.",
      },
    ],
    methodology: {
      overview:
        "Map lexical items to semantic relations, disambiguate polysemous words using surrounding context, and link entities and predicates.",
      algorithmSteps: [
        "Tokenize and POS-tag the sentence.",
        "Identify lexical relations (synonyms, hypernyms) via WordNet.",
        "Disambiguate ambiguous words using context overlap.",
        "Extract entities and semantic roles (Agent, Action, Patient).",
      ],
      ipoDemo: [
        { stage: "Input", input: "'The chef sliced the ripe mango'", operation: "Lexical + Role analysis", output: "Agent=chef, Action=sliced, Patient=mango" },
        { stage: "Process", input: "mango", operation: "Hypernym lookup", output: "mango -> edible_fruit -> food" },
        { stage: "Output", input: "Semantic frame", operation: "Format meaning", output: "Structured semantic graph" },
      ],
      diagram: {
        title: "Levels of Semantic Analysis",
        caption: "Connecting word-level lexical relations to sentence-level meaning.",
        type: "flow",
        nodes: [
          { id: "lex", label: "Lexical Semantics", sublabel: "Synonyms, Hyponyms" },
          { id: "wsd", label: "Context Disambiguation", sublabel: "Resolve polysemy", highlight: true },
          { id: "ner", label: "Entity Recognition", sublabel: "Who, Where, When" },
          { id: "comp", label: "Sentence Meaning", sublabel: "Predicate-Argument", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Knowledge Graphs", application: "Linking text mentions to structured entities in Wikidata/Google Knowledge Graph.", impact: "Answers factual queries directly." },
      { domain: "Voice Assistants", application: "Mapping spoken commands into structured intents and slots.", impact: "Powers Alexa, Siri, and Google Assistant." },
    ],
    colabImplementation: {
      notebookFilename: "u4-01-semantic-analysis.ipynb",
      primaryLanguage: "python",
      overview: "Explore lexical semantic relations, polysemy, and compositional roles in Python.",
      cells: [
        { cellNumber: 1, title: "Lexical Relation Knowledge Base", language: "python", code: "relations = {\n    'car': {'synonyms': ['automobile', 'vehicle'], 'hypernym': 'conveyance', 'meronyms': ['wheel', 'engine', 'door']},\n    'dog': {'synonyms': ['canine', 'hound'], 'hypernym': 'mammal', 'meronyms': ['tail', 'paw']}\n}\nprint('Car hypernym:', relations['car']['hypernym'])\nprint('Car parts (meronyms):', relations['car']['meronyms'])", explanation: "Represent synonymy, hypernymy, and meronymy in a Python dictionary.", expectedOutput: "Car hypernym and meronyms" },
        { cellNumber: 2, title: "Polysemy vs Homonymy Examples", language: "python", code: "examples = [\n    ('bank', 'She deposited cash at the bank.', 'Financial institution (Homonym)'),\n    ('bank', 'They walked along the river bank.', 'Sloping land beside water (Homonym)'),\n    ('head', 'He injured his head.', 'Body part (Polysemy)'),\n    ('head', 'She is the head of the NLP lab.', 'Leader / chief (Polysemy)')\n]\nfor w, s, label in examples:\n    print(f'[{w}] -> {label} | {s}')", explanation: "Contrast homonymous and polysemous contexts.", expectedOutput: "4 labeled sense examples" },
        { cellNumber: 3, title: "Simple Context-Cue Disambiguator", language: "python", code: "def quick_sense(sentence):\n    s = sentence.lower()\n    if any(k in s for k in ['cash', 'loan', 'deposit', 'account']): return 'finance_bank'\n    if any(k in s for k in ['river', 'water', 'stream', 'shore']): return 'river_bank'\n    return 'unknown'\nprint(quick_sense('Deposit money in the bank'))\nprint(quick_sense('Sit by the river bank'))", explanation: "Demonstrate how surrounding context keywords select the right sense.", expectedOutput: "finance_bank and river_bank" },
        { cellNumber: 4, title: "Compositional Role Flipping", language: "python", code: "s1 = 'The dog chased the cat.'\ns2 = 'The cat chased the dog.'\nprint('Same bag of words?', set(s1.split()) == set(s2.split()))\nprint('Different meaning because Agent and Patient swapped!')", explanation: "Show why word order / syntactic roles drive sentence semantics.", expectedOutput: "Same bag of words: True" },
        { cellNumber: 5, title: "NLTK WordNet Check (Offline-Safe)", language: "python", code: "import nltk\ntry:\n    nltk.data.find('corpora/wordnet')\nexcept LookupError:\n    nltk.download('wordnet', quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('Synsets for vehicle:', wn.synsets('vehicle')[:3])", explanation: "Load WordNet safely in Colab or local Python.", expectedOutput: "Synsets for vehicle" },
        { cellNumber: 6, title: "Synonyms via WordNet", language: "python", code: "syns = {l.name() for s in wn.synsets('happy') for l in s.lemmas()}\nprint('Happy synonyms:', sorted(syns)[:8])", explanation: "Extract lexical synonyms from WordNet.", expectedOutput: "List of synonyms" },
        { cellNumber: 7, title: "Antonyms via WordNet", language: "python", code: "ants = {a.name() for s in wn.synsets('happy') for l in s.lemmas() for a in l.antonyms()}\nprint('Happy antonyms:', sorted(ants))", explanation: "Extract antonyms linked to lemma entries.", expectedOutput: "['unhappy']" },
        { cellNumber: 8, title: "Semantic Analysis Summary", language: "python", code: "print('Semantic analysis basics verified!')", explanation: "Confirmation.", expectedOutput: "Verification message" },
      ],
    },
    challenge: {
      id: "u4-01-ch",
      title: "Antonym Pair Extractor",
      problem: "Write a Python function get_antonyms(word) using WordNet and test it on ['good', 'fast', 'bright'].",
      input: "['good', 'fast', 'bright']",
      expectedOutput: "Set of antonyms for each word.",
      constraints: ["Use nltk.corpus.wordnet."],
      hints: ["Iterate over wn.synsets(word) -> s.lemmas() -> l.antonyms()."],
      evaluationCriteria: ["Accurate antonym extraction"],
      sampleSolution: "def get_antonyms(w):\n    return sorted({a.name() for s in wn.synsets(w) for l in s.lemmas() for a in l.antonyms()})\nfor w in ['good', 'fast', 'bright']: print(w, '->', get_antonyms(w))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why is 'Colorless green ideas sleep furiously' grammatically valid yet semantically nonsensical?",
      pairGuidance: "Discuss Chomsky's famous sentence in terms of syntax vs selectional preferences.",
      sampleResponses: [
        { persona: "Linguistics Student", response: "Every POS slot fits English grammar (Adj Adj Noun Verb Adv), but 'ideas' cannot be 'green' or 'sleep'." },
      ],
    },
  },
  {
    id: "u4-02",
    unitId: "unit-4",
    moduleTitle: "Module 1: Semantic Analysis",
    order: 2,
    slug: "exploring-wordnet",
    title: "Exploring WordNet",
    subtitle: "Synsets, hypernyms, hyponyms, semantic similarity, and lexical hierarchies",
    track: "python",
    estimatedMinutes: 35,
    coMapping: ["CO5"],
    bloomLevel: "Apply",
    learningObjectives: [
      "Navigate WordNet synsets, definitions, and usage examples.",
      "Traverse hypernym (parent) and hyponym (child) trees up to root concepts.",
      "Compute WordNet path_similarity and Wu-Palmer (wup_similarity) between synsets.",
    ],
    analogy: {
      title: "A Family Tree for Every Concept in English",
      everydayExample:
        "In biology, a 'Golden Retriever' is a 'Dog', which is a 'Canine', which is a 'Mammal', which is an 'Animal'.",
      nlpMapping:
        "WordNet organizes English nouns, verbs, adjectives, and adverbs into synsets (synonym sets) linked by hypernym/hyponym edges.",
      keyTakeaway:
        "WordNet turns a dictionary into a navigable semantic graph.",
    },
    relatedPracticals: ["experiment-04", "experiment-06"],
    background: {
      summary:
        "WordNet, developed at Princeton University, is the most famous lexical database for English. Instead of grouping alphabetically, WordNet groups words into synsets (sets of cognitive synonyms) and connects them via semantic pointers: hypernyms (more general), hyponyms (more specific), meronyms (part-of), and holonyms (whole-of). Path distance in this hierarchy gives a classical measure of semantic similarity.",
      keyPoints: [
        "A synset ID like 'dog.n.01' encodes lemma, POS (n/v/a/r), and sense number.",
        "Hypernyms move UP toward abstract concepts ('entity'); hyponyms move DOWN toward specific instances.",
        "Lowest Common Hypernym (LCH) finds the nearest shared ancestor of two concepts.",
        "path_similarity and wup_similarity score concept closeness between 0 and 1.",
      ],
      terminology: [
        { term: "Synset", definition: "A set of synonymous words expressing one distinct concept." },
        { term: "Hypernym", definition: "A superordinate (more general) concept, e.g., 'vehicle' for 'car'." },
        { term: "Hyponym", definition: "A subordinate (more specific) concept, e.g., 'sedan' for 'car'." },
      ],
    },
    motivation: {
      whyItMatters:
        "WordNet powers lemmatization (Experiment 4), Lesk WSD (Experiment 6), and interpretable semantic similarity.",
      realWorldHook:
        "Classical question-answering systems use WordNet hypernyms to verify that 'Bengaluru' is a 'city' or 'salmon' is a 'fish'.",
      careerRelevance:
        "Lexical knowledge bases complement modern LLMs when strict taxonomy reasoning is needed.",
    },
    problemStatement: {
      statement:
        "Explore all synsets of 'motorcar' and 'dog', trace hypernym paths to 'entity', and compare semantic similarity between ('dog', 'cat') vs ('dog', 'rocket').",
      inputs: "Nouns 'dog', 'cat', 'rocket'.",
      expectedOutput: "Synset definitions, hypernym path, and path/Wu-Palmer similarity scores.",
      keyChallenges: ["Selecting the intended synset before computing similarity."],
    },
    reflexiveQuestions: [
      {
        id: "u4-02-rq1",
        question: "Why is 'dog.n.01' closer to 'cat.n.01' than to 'rocket.n.01' in WordNet?",
        hint: "Look at their Lowest Common Hypernym.",
        explanation: "Dog and cat share 'carnivore' -> 'placental' -> 'mammal', whereas dog and rocket only meet near 'physical_entity'.",
        sampleAnswer: "Dog and cat share a deep biological ancestor ('carnivore'), yielding a short path in the WordNet tree.",
      },
      {
        id: "u4-02-rq2",
        question: "What does the '.n.01' suffix in 'bank.n.01' mean?",
        hint: "POS tag + sense rank.",
        explanation: "'n' means noun, and '01' means the first (most frequent) recorded sense.",
        sampleAnswer: "'n' indicates Noun and '01' indicates the first sense of 'bank'.",
      },
    ],
    methodology: {
      overview:
        "Query wn.synsets(), inspect .definition(), .lemmas(), .hypernyms(), .hyponyms(), and compute .path_similarity() and .wup_similarity().",
      algorithmSteps: [
        "Load WordNet corpus in NLTK.",
        "Retrieve synsets for target words.",
        "Walk hypernym_paths() to the root 'entity.n.01'.",
        "Compute lowest_common_hypernyms() and similarity scores.",
      ],
      ipoDemo: [
        { stage: "Input", input: "'dog.n.01', 'cat.n.01'", operation: "LCH & path_similarity", output: "carnivore.n.01, sim=0.20" },
        { stage: "Process", input: "'dog.n.01', 'rocket.n.01'", operation: "LCH & path_similarity", output: "physical_entity.n.01, sim=0.07" },
        { stage: "Output", input: "Similarity ranking", operation: "Compare", output: "Dog closer to Cat" },
      ],
      diagram: {
        title: "WordNet Hypernym Hierarchy Example",
        caption: "Dog and Cat converge at Carnivore; Rocket diverges early at Physical Entity.",
        type: "flow",
        nodes: [
          { id: "ent", label: "entity.n.01", sublabel: "Root concept" },
          { id: "carn", label: "carnivore.n.01", sublabel: "LCH(dog, cat)", highlight: true },
          { id: "dog", label: "dog.n.01", sublabel: "Hyponym" },
          { id: "cat", label: "cat.n.01", sublabel: "Hyponym" },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Query Expansion", application: "Adding WordNet synonyms/hyponyms to broaden enterprise search.", impact: "Finds relevant documents with alternate phrasing." },
      { domain: "Educational Tools", application: "Vocabulary builders and interactive thesaurus graphs.", impact: "Helps learners explore word families." },
    ],
    colabImplementation: {
      notebookFilename: "u4-02-exploring-wordnet.ipynb",
      primaryLanguage: "python",
      overview: "Navigate WordNet synsets, hypernym paths, and semantic similarity in NLTK.",
      cells: [
        { cellNumber: 1, title: "Load WordNet Safely", language: "python", code: "import nltk\ntry:\n    nltk.data.find('corpora/wordnet')\nexcept LookupError:\n    nltk.download('wordnet', quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')", explanation: "Ensure WordNet is downloaded and imported.", expectedOutput: "WordNet ready!" },
        { cellNumber: 2, title: "Inspect Synsets & Definitions", language: "python", code: "for s in wn.synsets('motorcar'):\n    print(s.name(), '->', s.definition())\n    print('  Lemmas:', s.lemma_names())", explanation: "View synset IDs, definitions, and synonym lemmas.", expectedOutput: "car.n.01 definition and lemmas" },
        { cellNumber: 3, title: "Hypernyms & Hyponyms", language: "python", code: "car = wn.synset('car.n.01')\nprint('Hypernyms:', car.hypernyms())\nprint('Sample Hyponyms:', car.hyponyms()[:5])", explanation: "Move one step up (general) and down (specific).", expectedOutput: "motor_vehicle and specific car types" },
        { cellNumber: 4, title: "Full Hypernym Path to Root", language: "python", code: "path = car.hypernym_paths()[0]\nprint(' -> '.join(s.name().split('.')[0] for s in path))", explanation: "Trace the complete IS-A chain from entity to car.", expectedOutput: "entity -> ... -> motor_vehicle -> car" },
        { cellNumber: 5, title: "Lowest Common Hypernym (LCH)", language: "python", code: "dog = wn.synset('dog.n.01')\ncat = wn.synset('cat.n.01')\nrocket = wn.synset('rocket.n.01')\nprint('LCH(dog, cat):', dog.lowest_common_hypernyms(cat))\nprint('LCH(dog, rocket):', dog.lowest_common_hypernyms(rocket))", explanation: "Find nearest shared semantic ancestor.", expectedOutput: "carnivore vs physical_entity" },
        { cellNumber: 6, title: "Path & Wu-Palmer Similarity", language: "python", code: "print('path_sim(dog, cat):', round(dog.path_similarity(cat), 3))\nprint('path_sim(dog, rocket):', round(dog.path_similarity(rocket), 3))\nprint('wup_sim(dog, cat):', round(dog.wup_similarity(cat), 3))", explanation: "Quantify semantic closeness using tree distance.", expectedOutput: "Higher similarity for (dog, cat)" },
        { cellNumber: 7, title: "Meronyms (Part-Of)", language: "python", code: "tree = wn.synset('tree.n.01')\nprint('Tree parts:', tree.part_meronyms())", explanation: "Explore PART-OF relationships.", expectedOutput: "bough, limb, stump, trunk, etc." },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('WordNet exploration complete!')", explanation: "Confirmation.", expectedOutput: "Completion message" },
      ],
    },
    challenge: {
      id: "u4-02-ch",
      title: "Concept Similarity Leaderboard",
      problem: "Given target 'python.n.01' (snake) and candidates ['cobra.n.01', 'lizard.n.01', 'computer.n.01'], rank them by wup_similarity.",
      input: "WordNet noun synsets.",
      expectedOutput: "cobra > lizard > computer.",
      constraints: ["Use wn.synset(...).wup_similarity."],
      hints: ["Sort descending by similarity."],
      evaluationCriteria: ["Correct ranking order"],
      sampleSolution: "p = wn.synset('python.n.01')\ncands = ['cobra.n.01', 'lizard.n.01', 'computer.n.01']\nprint(sorted(((c, round(p.wup_similarity(wn.synset(c)), 3)) for c in cands), key=lambda x: -x[1]))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why does WordNet not have 'python' linked to 'programming language' in its classic 2006 release?",
      pairGuidance: "Discuss static curated dictionaries vs living corpora and modern embeddings.",
      sampleResponses: [
        { persona: "NLP Mentor", response: "Hand-curated ontologies lag behind fast-moving technical slang and proper nouns." },
      ],
    },
  },
  {
    id: "u4-03",
    unitId: "unit-4",
    moduleTitle: "Module 1: Semantic Analysis",
    order: 3,
    slug: "word-sense-disambiguation",
    title: "Word Sense Disambiguation",
    subtitle: "Resolving ambiguous words (bank, bat, crane, mouse) using the Lesk algorithm",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO5", "CO6"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Explain why lexical ambiguity makes WSD essential for translation and QA.",
      "Trace the dictionary-based Lesk algorithm step by step.",
      "Implement and evaluate NLTK's Lesk WSD on 'bank', 'bat', 'crane', and 'mouse', and identify its limitations.",
    ],
    analogy: {
      title: "Choosing the Right Dictionary Entry Using Clues in the Sentence",
      everydayExample:
        "If you read 'The cricketer swung the bat', words like 'cricketer' and 'swung' match the sports-equipment definition in your dictionary, not the flying-mammal definition.",
      nlpMapping:
        "The Lesk algorithm counts word overlap between the target sentence's context and each WordNet synset's gloss (definition + examples), picking the highest overlap.",
      keyTakeaway:
        "Context overlap turns dictionary definitions into a zero-training disambiguator.",
    },
    relatedPracticals: ["experiment-06"],
    background: {
      summary:
        "Many common English words are ambiguous: 'bank' (financial vs river), 'bat' (animal vs sports club), 'crane' (bird vs construction machine), and 'mouse' (rodent vs computer device). Word Sense Disambiguation (WSD) automatically determines which sense of a word is active in a given sentence. Michael Lesk (1986) introduced a classic dictionary-based algorithm that compares the surrounding sentence words against each candidate sense's dictionary gloss.",
      keyPoints: [
        "Lesk requires no labeled training data—only a lexical dictionary like WordNet.",
        "Simplified Lesk computes overlap between context_tokens and gloss_tokens(sense).",
        "Providing the word's POS tag (e.g., pos='n') improves Lesk accuracy by narrowing candidate synsets.",
        "Limitations: short dictionary glosses may share zero exact words with the sentence (vocabulary mismatch).",
      ],
      terminology: [
        { term: "Word Sense Disambiguation (WSD)", definition: "Task of identifying which sense of a polysemous/homonymous word is used in context." },
        { term: "Lesk Algorithm", definition: "Dictionary-based WSD method maximizing overlap between sentence context and sense glosses." },
        { term: "Gloss", definition: "Dictionary definition and example sentences associated with a WordNet synset." },
      ],
    },
    motivation: {
      whyItMatters:
        "In English-to-Hindi translation, 'mouse' translates to 'चूहा' (rodent) or 'माउस' (computer device) depending entirely on WSD.",
      realWorldHook:
        "Voice assistants must know whether 'Play a bat sound' refers to wildlife or baseball.",
      careerRelevance:
        "WSD concepts underpin contextual embeddings and entity linking.",
    },
    problemStatement: {
      statement:
        "Disambiguate 'bank', 'bat', 'crane', and 'mouse' in contrasting sentence pairs using NLTK's Lesk algorithm and analyze any failure cases.",
      inputs: "8 sentences featuring 4 ambiguous words in 2 senses each.",
      expectedOutput: "Predicted WordNet synset and definition for each sentence.",
      keyChallenges: ["Short glosses causing ties or zero-overlap fallbacks."],
    },
    reflexiveQuestions: [
      {
        id: "u4-03-rq1",
        question: "Why does Lesk sometimes pick the wrong sense even when the context seems obvious to humans?",
        hint: "What if the sentence says 'deposit money' and the gloss says 'financial institution'?",
        explanation: "Exact word overlap fails when the sentence and gloss use synonyms ('money' vs 'currency') instead of identical words.",
        sampleAnswer: "If the context and dictionary gloss use different synonyms without exact word overlap, Lesk cannot match them.",
      },
      {
        id: "u4-03-rq2",
        question: "How does passing pos='n' to nltk.wsd.lesk help?",
        hint: "Consider 'bat' as a noun vs verb.",
        explanation: "Restricting to noun synsets eliminates irrelevant verb/adjective senses.",
        sampleAnswer: "Filtering by POS reduces candidate synsets and prevents verb senses from winning on noun occurrences.",
      },
    ],
    methodology: {
      overview:
        "Tokenize the context sentence, call nltk.wsd.lesk(tokens, target_word, pos='n'), and inspect the chosen synset's definition and overlap.",
      algorithmSteps: [
        "Tokenize the input sentence and lowercase tokens.",
        "Fetch candidate synsets for the target word (optionally filtered by POS).",
        "For each synset, extract tokens from its definition + examples (gloss).",
        "Select the synset with maximum token overlap with the sentence context.",
      ],
      mathRepresentation: {
        formula: "\\hat{s} = \\arg\\max_{s \\in \\text{Senses}(w)} |\\text{Context}(w) \\cap \\text{Gloss}(s)|",
        explanation: "Simplified Lesk objective selecting the sense with largest word overlap.",
        variables: [
          { symbol: "\\text{Context}(w)", meaning: "Set of content words in the sentence around w" },
          { symbol: "\\text{Gloss}(s)", meaning: "Set of content words in synset s's definition and examples" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "'Click the computer mouse'", operation: "Lesk(tokens, 'mouse', 'n')", output: "Compare rodent vs device gloss" },
        { stage: "Process", input: "Overlap('computer', gloss)", operation: "Count matches", output: "mouse.n.04 wins" },
        { stage: "Output", input: "Chosen synset", operation: "Print definition", output: "hand-operated electronic device" },
      ],
      diagram: {
        title: "Lesk Word Sense Disambiguation Flow",
        caption: "Matching sentence context against candidate WordNet glosses.",
        type: "flow",
        nodes: [
          { id: "sent", label: "Context Sentence", sublabel: "e.g., 'Click the mouse'" },
          { id: "syns", label: "WordNet Senses", sublabel: "Rodent vs Device" },
          { id: "ov", label: "Gloss Overlap", sublabel: "|Context ∩ Gloss|", highlight: true },
          { id: "win", label: "Best Synset", sublabel: "Highest overlap", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Machine Translation", application: "Selecting the correct target-language word for polysemous source words.", impact: "Prevents embarrassing mistranslations." },
      { domain: "Information Retrieval", application: "Filtering search results to the intended sense of 'jaguar' (animal vs car).", impact: "Improves search precision." },
    ],
    colabImplementation: {
      notebookFilename: "u4-03-word-sense-disambiguation.ipynb",
      primaryLanguage: "python",
      overview: "Implement and evaluate NLTK Lesk WSD on bank, bat, crane, and mouse.",
      cells: [
        { cellNumber: 1, title: "Setup NLTK WordNet & Lesk", language: "python", code: "import nltk\nfor pkg in ['wordnet', 'punkt', 'punkt_tab']:\n    try:\n        nltk.data.find(f'corpora/{pkg}' if pkg=='wordnet' else f'tokenizers/{pkg}')\n    except LookupError:\n        nltk.download(pkg, quiet=True)\nfrom nltk.wsd import lesk\nfrom nltk.corpus import wordnet as wn\nprint('Lesk WSD ready!')", explanation: "Ensure WordNet and tokenizer resources are available.", expectedOutput: "Lesk WSD ready!" },
        { cellNumber: 2, title: "Disambiguate 'bank'", language: "python", code: "s1 = 'I deposited cash at the bank branch today.'\ns2 = 'We sat on the grassy river bank watching boats.'\nfor s in [s1, s2]:\n    res = lesk(s.lower().split(), 'bank', pos='n')\n    print(s)\n    print(' ->', res.name(), ':', res.definition())", explanation: "Test Lesk on financial vs river bank.", expectedOutput: "Distinct synsets for finance vs river" },
        { cellNumber: 3, title: "Disambiguate 'bat'", language: "python", code: "b1 = 'The baseball player swung the wooden bat.'\nb2 = 'A nocturnal bat flew out of the dark cave.'\nfor s in [b1, b2]:\n    res = lesk(s.lower().split(), 'bat', pos='n')\n    print(s, '->', res.name(), ':', res.definition())", explanation: "Test Lesk on sports equipment vs nocturnal mammal.", expectedOutput: "Appropriate synsets" },
        { cellNumber: 4, title: "Disambiguate 'crane'", language: "python", code: "c1 = 'The tall crane lifted heavy steel beams at the construction site.'\nc2 = 'A white crane waded in the wetland marsh.'\nfor s in [c1, c2]:\n    res = lesk(s.lower().split(), 'crane', pos='n')\n    print(s, '->', res.name(), ':', res.definition())", explanation: "Test Lesk on construction machine vs bird.", expectedOutput: "Machine vs bird synsets" },
        { cellNumber: 5, title: "Disambiguate 'mouse'", language: "python", code: "m1 = 'Click the left button on the computer mouse.'\nm2 = 'The cat chased a tiny mouse across the kitchen floor.'\nfor s in [m1, m2]:\n    res = lesk(s.lower().split(), 'mouse', pos='n')\n    print(s, '->', res.name(), ':', res.definition())", explanation: "Test Lesk on computer device vs rodent.", expectedOutput: "Device vs animal synsets" },
        { cellNumber: 6, title: "Inspect All Candidate Glosses", language: "python", code: "for syn in wn.synsets('mouse', pos='n'):\n    print(syn.name(), '->', syn.definition())", explanation: "Understand why certain words appear in the glosses.", expectedOutput: "All noun synsets of mouse" },
        { cellNumber: 7, title: "Custom Simplified Lesk with Extended Glosses", language: "python", code: "def extended_lesk(context_words, word):\n    ctx = set(w.strip('.,!?').lower() for w in context_words)\n    best, best_score = None, -1\n    for syn in wn.synsets(word, pos='n'):\n        gloss = syn.definition() + ' ' + ' '.join(h.definition() for h in syn.hypernyms())\n        g_words = set(gloss.lower().split())\n        score = len(ctx & g_words)\n        if score > best_score:\n            best, best_score = syn, score\n    return best, best_score\nprint(extended_lesk('the mouse ate cheese in the trap'.split(), 'mouse'))", explanation: "Extend Lesk by including hypernym definitions to reduce vocabulary mismatch.", expectedOutput: "Best synset with overlap count" },
        { cellNumber: 8, title: "Limitation Note", language: "python", code: "print('Lesk is fast and unsupervised, but modern contextual transformers (BERT) achieve much higher WSD accuracy.')", explanation: "Summarize strengths and limitations.", expectedOutput: "Limitation note" },
      ],
    },
    challenge: {
      id: "u4-03-ch",
      title: "Stopword-Filtered Lesk",
      problem: "Remove common stopwords ('the', 'a', 'in', 'on', 'of') from both context and gloss before counting overlap, and check if predictions become cleaner.",
      input: "Sentence 'The crane is on the river bank.'",
      expectedOutput: "Cleaner overlap driven only by content words.",
      constraints: ["Filter stopwords before set intersection."],
      hints: ["Subtract {'the','a','is','on','in','of'} from both sets."],
      evaluationCriteria: ["Stopword subtraction applied", "Returns accurate synset"],
      sampleSolution: "sw = {'the','a','is','on','in','of','at','to'}\n# Subtract sw from ctx and g_words before len(ctx & g_words)",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why does adding hypernym definitions to Extended Lesk help when a sentence uses a broad clue word?",
      pairGuidance: "Think about 'cheetah' vs 'cat' vs 'animal'.",
      sampleResponses: [
        { persona: "NLP Student", response: "Hypernym glosses bring in broader category words that may appear in the context sentence." },
      ],
    },
  },
  {
    id: "u4-04",
    unitId: "unit-4",
    moduleTitle: "Module 1: Semantic Analysis",
    order: 4,
    slug: "named-entity-recognition",
    title: "Named Entity Recognition",
    subtitle: "Extracting Person, Organization, Location, Date, Time, and Monetary entities",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO5", "CO6"],
    bloomLevel: "Apply",
    learningObjectives: [
      "Define Named Entity Recognition (NER) and its standard entity types (PERSON, ORG, GPE/LOC, DATE, TIME, MONEY).",
      "Implement rule-based NER using regular expressions and gazetteers.",
      "Run NLTK's POS-tagger + ne_chunk pipeline and compare rule-based vs statistical NER.",
    ],
    analogy: {
      title: "Color-Coding a Newspaper with Six Highlighters",
      everydayExample:
        "You read a business article with 6 highlighters: yellow for People, blue for Companies, green for Cities, pink for Dates, orange for Times, and purple for Money.",
      nlpMapping:
        "NER scans raw text and labels spans with typed entity tags (PERSON, ORGANIZATION, LOCATION, DATE, TIME, MONEY).",
      keyTakeaway:
        "NER turns unstructured sentences into queryable entity databases.",
    },
    relatedPracticals: ["experiment-08"],
    background: {
      summary:
        "Named Entity Recognition (NER) locates and classifies rigid designators in text into predefined semantic categories: Person, Organization, Location/Geo-Political Entity (GPE), Date, Time, and Monetary values. Approaches range from fast rule-based regex + gazetteer lists (great for structured formats like dates, times, and currency) to statistical/neural sequence taggers like NLTK's ne_chunk, spaCy, and BiLSTM-CRF/Transformers.",
      keyPoints: [
        "Standard entity categories: PERSON, ORGANIZATION, LOCATION/GPE, DATE, TIME, MONEY.",
        "Rule-based NER excels at rigid patterns (e.g., $1,200, ₹50,000, 10:30 AM, 15 August 2026).",
        "Statistical NER (NLTK ne_chunk) uses POS tags and capitalization/context features.",
        "Rule-based NER struggles with unseen names or ambiguous capitalized words ('Apple' fruit vs 'Apple' company).",
      ],
      terminology: [
        { term: "Named Entity Recognition (NER)", definition: "Sequence-tagging task identifying and typing real-world entity mentions." },
        { term: "Gazetteer", definition: "A curated dictionary/list of known entity names (cities, companies, titles)." },
        { term: "IOB Tagging", definition: "Inside-Outside-Beginning scheme for marking multi-token entity spans." },
      ],
    },
    motivation: {
      whyItMatters:
        "Financial analysts track company mentions, hospitals redact patient names, and newsrooms auto-link people and places.",
      realWorldHook:
        "When Gmail underlines 'tomorrow at 3:00 PM' to create a calendar invite, temporal NER is running.",
      careerRelevance:
        "NER is essential for compliance redaction (PII), knowledge graphs, and RAG metadata filtering.",
    },
    problemStatement: {
      statement:
        "Extract PERSON, ORGANIZATION, LOCATION, DATE, TIME, and MONEY entities from a news snippet using both rule-based regex/gazetteers and NLTK's ne_chunk.",
      inputs: "A multi-sentence business/tech announcement.",
      expectedOutput: "Structured entity dictionary from both rule-based and NLTK pipelines.",
      keyChallenges: ["Ambiguity at sentence-initial capitalized words."],
    },
    reflexiveQuestions: [
      {
        id: "u4-04-rq1",
        question: "Why is 'Apple' harder for a pure capitalization rule than '$4.5 million'?",
        hint: "Can 'Apple' appear at the start of a sentence about fruit?",
        explanation: "Capitalization alone cannot distinguish 'Apple' the company from 'Apple' at the start of a sentence.",
        sampleAnswer: "Context is needed to distinguish proper organizations from capitalized common nouns, whereas currency symbols are unambiguous.",
      },
      {
        id: "u4-04-rq2",
        question: "Why do production NER systems often combine regex rules with ML models?",
        hint: "Think about dates/phones vs person names.",
        explanation: "Regex handles exact dates, times, and money with 99%+ precision, while ML handles open-ended person/org names.",
        sampleAnswer: "Rules capture structured patterns (MONEY, DATE, TIME) reliably while ML generalizes to unseen PERSON and ORG names.",
      },
    ],
    methodology: {
      overview:
        "Run a hybrid pipeline: regex patterns for DATE, TIME, MONEY + gazetteer/title rules for PERSON/LOC, alongside NLTK's word_tokenize -> pos_tag -> ne_chunk.",
      algorithmSteps: [
        "Define regex patterns for MONEY, DATE, and TIME.",
        "Define title-anchored regex (Dr./Mr./Ms. + Capitalized Name) and city gazetteers.",
        "Run NLTK pos_tag and ne_chunk to extract tree-labeled entities.",
        "Compare extracted entities and note edge cases.",
      ],
      ipoDemo: [
        { stage: "Input", input: "News snippet", operation: "Regex + NLTK ne_chunk", output: "Tagged spans" },
        { stage: "Process", input: "Tagged spans", operation: "Group by type", output: "PERSON, ORG, LOC, DATE, TIME, MONEY" },
        { stage: "Output", input: "Entity dict", operation: "Display", output: "Structured JSON" },
      ],
      diagram: {
        title: "Hybrid Rule-Based + NLTK NER Pipeline",
        caption: "Combining deterministic regex extractors with statistical chunking.",
        type: "flow",
        nodes: [
          { id: "txt", label: "Raw Text", sublabel: "Unstructured prose" },
          { id: "rx", label: "Regex Extractors", sublabel: "DATE, TIME, MONEY", highlight: true },
          { id: "pos", label: "POS + ne_chunk", sublabel: "PERSON, ORG, GPE", highlight: true },
          { id: "out", label: "Entity Record", sublabel: "Structured output" },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Healthcare & Privacy", application: "De-identifying patient names, dates, and hospitals before research sharing.", impact: "Ensures HIPAA/privacy compliance." },
      { domain: "Finance", application: "Extracting company names and monetary figures from earnings calls.", impact: "Automates market intelligence." },
    ],
    colabImplementation: {
      notebookFilename: "u4-04-named-entity-recognition.ipynb",
      primaryLanguage: "python",
      overview: "Rule-based and NLTK ne_chunk Named Entity Recognition across 6 entity types.",
      cells: [
        { cellNumber: 1, title: "Sample Text with 6 Entity Types", language: "python", code: "text = (\n    'On 15 August 2026 at 10:30 AM, Dr. Ananya Rao from Infosys '\n    'announced a $2.5 million AI research grant in Bengaluru.'\n)\nprint(text)", explanation: "Define a sentence containing DATE, TIME, PERSON, ORG, MONEY, and LOCATION.", expectedOutput: "Sample text printed" },
        { cellNumber: 2, title: "Rule-Based DATE, TIME, MONEY", language: "python", code: "import re\ndates = re.findall(r'\\b\\d{1,2}\\s+[A-Z][a-z]+\\s+\\d{4}\\b', text)\ntimes = re.findall(r'\\b\\d{1,2}:\\d{2}\\s*(?:AM|PM)\\b', text)\nmoney = re.findall(r'\\$\\d+(?:\\.\\d+)?\\s*(?:million|billion)?', text)\nprint('DATE:', dates, 'TIME:', times, 'MONEY:', money)", explanation: "Extract structured temporal and monetary entities with regex.", expectedOutput: "15 August 2026, 10:30 AM, $2.5 million" },
        { cellNumber: 3, title: "Rule-Based PERSON & LOCATION", language: "python", code: "persons = re.findall(r'\\b(?:Dr|Mr|Ms|Prof)\\.\\s+[A-Z][a-z]+\\s+[A-Z][a-z]+', text)\nlocs = [c for c in ['Bengaluru', 'Mumbai', 'Delhi', 'London'] if c in text]\nprint('PERSON:', persons, 'LOCATION:', locs)", explanation: "Use title-anchored regex and a city gazetteer.", expectedOutput: "Dr. Ananya Rao, Bengaluru" },
        { cellNumber: 4, title: "Setup NLTK NER Resources", language: "python", code: "import nltk\nfor res in ['punkt', 'punkt_tab', 'averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng', 'maxent_ne_chunker', 'maxent_ne_chunker_tab', 'words']:\n    try:\n        nltk.download(res, quiet=True)\n    except Exception:\n        pass\nprint('NLTK NER resources ready!')", explanation: "Download required NLTK tagger and chunker models safely.", expectedOutput: "NLTK NER resources ready!" },
        { cellNumber: 5, title: "Run NLTK ne_chunk", language: "python", code: "tokens = nltk.word_tokenize(text)\ntagged = nltk.pos_tag(tokens)\ntree = nltk.ne_chunk(tagged)\nfor subtree in tree:\n    if hasattr(subtree, 'label'):\n        entity = ' '.join(w for w, _ in subtree.leaves())\n        print(f'{subtree.label():12s} -> {entity}')", explanation: "Extract named entities using NLTK's statistical chunker.", expectedOutput: "PERSON, ORGANIZATION, GPE entities" },
        { cellNumber: 6, title: "Merge Rule-Based & NLTK Entities", language: "python", code: "merged = {'DATE': dates, 'TIME': times, 'MONEY': money, 'PERSON': persons, 'LOCATION': locs}\nprint('Merged record:', merged)", explanation: "Combine strengths of both approaches.", expectedOutput: "Complete entity dictionary" },
        { cellNumber: 7, title: "Demonstrate Rule-Based Limitation", language: "python", code: "tricky = 'Apple fell from the tree while Apple released a phone.'\nprint('Naive capitalized words:', re.findall(r'\\b[A-Z][a-z]+\\b', tricky))", explanation: "Show how naive capitalization mislabels fruit 'Apple' as an entity.", expectedOutput: "['Apple', 'Apple']" },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('NER demonstration complete!')", explanation: "Confirmation.", expectedOutput: "Completion message" },
      ],
    },
    challenge: {
      id: "u4-04-ch",
      title: "Indian Currency & Organization Extractor",
      problem: "Extend the regex rules to also capture Indian Rupee amounts (e.g., 'Rs. 50,000' or '₹12 lakh') and 'University' / 'Technologies' organizations.",
      input: "'REVA University invested Rs. 50,000 in Bengaluru.'",
      expectedOutput: "ORG: REVA University, MONEY: Rs. 50,000.",
      constraints: ["Use Python re."],
      hints: ["Match r'Rs\\.\\s*[\\d,]+' and r'[A-Z][A-Za-z]+\\s+(?:University|Technologies)'."],
      evaluationCriteria: ["Extracts both ORG and MONEY"],
      sampleSolution: "s = 'REVA University invested Rs. 50,000 in Bengaluru.'\nprint(re.findall(r'[A-Z][A-Za-z]+\\s+(?:University|Technologies)', s))\nprint(re.findall(r'Rs\\.\\s*[\\d,]+', s))",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "Why do NER models trained on 1990s news text degrade on 2026 social media posts?",
      pairGuidance: "Think about lowercase typing, slang, and brand names.",
      sampleResponses: [
        { persona: "NLP Engineer", response: "Social media drops capitalization ('going to bengaluru'), breaking features learned from formal news." },
      ],
    },
  },
  {
    id: "u4-05",
    unitId: "unit-4",
    moduleTitle: "Module 1: Semantic Analysis",
    order: 5,
    slug: "analysing-semantic-representation",
    title: "Analysing Semantic Representation",
    subtitle: "Predicate-argument logic, semantic role labelling, and knowledge graphs",
    track: "python",
    estimatedMinutes: 40,
    coMapping: ["CO5", "CO6"],
    bloomLevel: "Analyze",
    learningObjectives: [
      "Represent natural language sentences using First-Order Predicate Logic (FOL) and Semantic Frames.",
      "Identify Semantic Roles: Agent, Action (Predicate), Patient/Theme, Instrument, and Location.",
      "Compare symbolic semantic representations (FOL/AMR) with distributional vector representations.",
    ],
    analogy: {
      title: "An Architect's Blueprint vs. a Photograph",
      everydayExample:
        "A photograph shows what a building looks like, while a blueprint explicitly labels Load-Bearing Wall, Doorway, and Room Dimensions so an engineer can reason about it.",
      nlpMapping:
        "Semantic representations turn messy English sentences into explicit blueprints—like loves(Alice, NLP) or {Agent: 'Rohan', Action: 'wrote', Theme: 'code'}—so computers can query and reason.",
      keyTakeaway:
        "Semantic representation makes implicit meaning explicit and computable.",
    },
    relatedPracticals: ["experiment-09", "experiment-12"],
    background: {
      summary:
        "Once we know individual word senses and named entities, how do we represent the meaning of an entire sentence computationally? Linguists and AI researchers use three complementary representations: (1) Predicate-Argument / First-Order Logic (e.g., teaches(Prof_A, NLP)), (2) Semantic Role Frames (Agent, Action, Patient, Location), and (3) Semantic Networks / Knowledge Graphs.",
      keyPoints: [
        "First-Order Logic (FOL) captures predicates, arguments, quantifiers (∀, ∃), and logical connectives.",
        "Semantic Role Labelling (SRL) answers 'Who did what to whom, where, and when?' regardless of active/passive voice.",
        "Active ('The student solved the bug') and passive ('The bug was solved by the student') map to the SAME semantic representation.",
        "Knowledge graphs store facts as (Subject, Predicate, Object) RDF triples.",
      ],
      terminology: [
        { term: "Predicate-Argument Structure", definition: "Logical representation where a relation (predicate) links entity arguments." },
        { term: "Semantic Role Labelling (SRL)", definition: "Assigning roles like Agent, Patient, Instrument, and Location to sentence constituents." },
        { term: "Knowledge Graph Triple", definition: "A directed fact edge (Subject, Relation, Object)." },
      ],
    },
    motivation: {
      whyItMatters:
        "Question Answering and database querying (NL-to-SQL) require mapping varied English phrasing to one canonical meaning.",
      realWorldHook:
        "Active and passive questions ('Who wrote Hamlet?' / 'Hamlet was written by whom?') must trigger the exact same database query.",
      careerRelevance:
        "Semantic parsing and Knowledge Graph engineering power enterprise QA and neuro-symbolic AI.",
    },
    problemStatement: {
      statement:
        "Convert active and passive English sentences into canonical Semantic Role frames and (Subject, Relation, Object) knowledge triples in Python.",
      inputs: "Active and passive sentence pairs.",
      expectedOutput: "Identical semantic frames for both active and passive voice.",
      keyChallenges: ["Mapping surface syntax (subject/object) to deep semantic roles (Agent/Patient)."],
    },
    reflexiveQuestions: [
      {
        id: "u4-05-rq1",
        question: "In 'The key opened the door', is 'The key' the Agent or the Instrument?",
        hint: "Can a key act on its own?",
        explanation: "Grammatically 'The key' is the syntactic subject, but semantically it is the Instrument!",
        sampleAnswer: "Semantically 'The key' is the Instrument, proving syntactic subject does not always equal Agent.",
      },
      {
        id: "u4-05-rq2",
        question: "Why should 'Alice bought a book' and 'A book was bought by Alice' produce the same semantic representation?",
        hint: "Did the real-world event change?",
        explanation: "Voice changes surface syntax, not the underlying event.",
        sampleAnswer: "Both describe the exact same transaction with Agent=Alice and Theme=book.",
      },
    ],
    methodology: {
      overview:
        "Parse sentence structure (POS/CFG or regex chunks), distinguish active vs passive voice, map constituents to Agent/Action/Theme roles, and emit FOL/triple representations.",
      algorithmSteps: [
        "Tokenize and POS-tag the input sentence.",
        "Detect passive auxiliary pattern ('was/were <VBN> by').",
        "Map syntactic Subject/Object to Semantic Agent/Theme accordingly.",
        "Emit canonical Predicate(Agent, Theme) and RDF triple.",
      ],
      mathRepresentation: {
        formula: "\\exists e \\; [\\text{Buying}(e) \\land \\text{Agent}(e, \\text{Alice}) \\land \\text{Theme}(e, \\text{Book})]",
        explanation: "Neo-Davidsonian event semantics representing an action e and its participant roles.",
        variables: [
          { symbol: "e", meaning: "Event variable" },
          { symbol: "\\text{Agent}, \\text{Theme}", meaning: "Semantic role predicates" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "'A book was bought by Alice'", operation: "Voice + Role mapping", output: "Agent=Alice, Theme=Book" },
        { stage: "Process", input: "Roles", operation: "Build FOL & Triple", output: "bought(Alice, Book)" },
        { stage: "Output", input: "Canonical frame", operation: "Compare with active", output: "Exact match!" },
      ],
      diagram: {
        title: "From Surface Syntax to Canonical Semantic Frame",
        caption: "Active and passive sentences converge to one meaning representation.",
        type: "flow",
        nodes: [
          { id: "act", label: "Active Voice", sublabel: "Alice bought a book" },
          { id: "pas", label: "Passive Voice", sublabel: "Book was bought by Alice" },
          { id: "srl", label: "Semantic Role Mapper", sublabel: "Agent / Action / Theme", highlight: true },
          { id: "fol", label: "bought(Alice, Book)", sublabel: "Canonical Triple", highlight: true },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Natural Language to SQL", application: "Translating user questions into structured database queries.", impact: "Empowers non-technical analysts." },
      { domain: "Robotics & Agents", application: "Converting commands ('Put the red mug on the table') into action-object-location frames.", impact: "Enables grounded execution." },
    ],
    colabImplementation: {
      notebookFilename: "u4-05-analysing-semantic-representation.ipynb",
      primaryLanguage: "python",
      overview: "Map active/passive sentences to canonical Semantic Role frames and FOL triples.",
      cells: [
        { cellNumber: 1, title: "Canonical Semantic Frame Extractor", language: "python", code: "import re\n\ndef extract_semantic_frame(sentence):\n    s = sentence.strip().rstrip('.')\n    pas = re.match(r'^(.+?)\\s+(?:was|were)\\s+(\\w+)\\s+by\\s+(.+)$', s, re.I)\n    if pas:\n        theme, action, agent = pas.groups()\n        return {'Agent': agent, 'Action': action.lower(), 'Theme': theme}\n    act = re.match(r'^(.+?)\\s+(\\w+ed|\\w+s)\\s+(.+)$', s, re.I)\n    if act:\n        agent, action, theme = act.groups()\n        return {'Agent': agent, 'Action': action.lower(), 'Theme': theme}\n    return {'raw': s}\n\nprint('Active :', extract_semantic_frame('Alice bought a book.'))\nprint('Passive:', extract_semantic_frame('A book was bought by Alice.'))", explanation: "Demonstrate voice-invariant semantic role extraction.", expectedOutput: "Identical Agent, Action, Theme dictionaries" },
        { cellNumber: 2, title: "Convert Frame to First-Order Logic String", language: "python", code: "def to_fol(frame):\n    return f\"{frame['Action']}({frame['Agent'].replace(' ', '_')}, {frame['Theme'].replace(' ', '_')})\"\nf1 = extract_semantic_frame('Alice bought a book.')\nf2 = extract_semantic_frame('A book was bought by Alice.')\nprint('FOL 1:', to_fol(f1))\nprint('FOL 2:', to_fol(f2))\nprint('Semantically equivalent?', to_fol(f1) == to_fol(f2))", explanation: "Verify both voices yield the exact same FOL expression.", expectedOutput: "Semantically equivalent? True" },
        { cellNumber: 3, title: "Build a Mini Knowledge Graph (Triples)", language: "python", code: "sentences = [\n    'Guido created Python.',\n    'Python powers NLTK.',\n    'Bengaluru hosts REVA University.'\n]\ntriples = []\nfor sent in sentences:\n    fr = extract_semantic_frame(sent)\n    triples.append((fr['Agent'], fr['Action'], fr['Theme']))\nfor t in triples:\n    print('Triple:', t)", explanation: "Store extracted facts as (Subject, Relation, Object) triples.", expectedOutput: "3 RDF-style triples" },
        { cellNumber: 4, title: "Query the Knowledge Graph", language: "python", code: "def who_did(action, target):\n    return [subj for subj, act, obj in triples if act == action and target.lower() in obj.lower()]\nprint('Who created Python?', who_did('created', 'Python'))", explanation: "Answer a simple 'Who' question over the semantic triples.", expectedOutput: "['Guido']" },
        { cellNumber: 5, title: "NLTK Logic Expression Parser", language: "python", code: "from nltk.sem import Expression\nread_expr = Expression.fromstring\ne1 = read_expr('created(Guido, Python)')\ne2 = read_expr('all x.(student(x) -> learns(x, NLP))')\nprint('Parsed FOL:', e1, '|', e2)", explanation: "Parse formal logic expressions using NLTK's nltk.sem module.", expectedOutput: "Parsed FOL expressions" },
        { cellNumber: 6, title: "Quantifier & Variable Binding Check", language: "python", code: "print('Free variables in e1:', e1.free())\nprint('Free variables in e2:', e2.free())", explanation: "Inspect free vs bound variables in NLTK logic expressions.", expectedOutput: "Free variable sets" },
        { cellNumber: 7, title: "Semantic Network Adjacency", language: "python", code: "graph = {}\nfor s, r, o in triples:\n    graph.setdefault(s, []).append((r, o))\nprint('Graph:', graph)", explanation: "Represent triples as a traversable semantic network.", expectedOutput: "Adjacency dictionary" },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('Semantic representation verified!')", explanation: "Confirmation.", expectedOutput: "Verification message" },
      ],
    },
    challenge: {
      id: "u4-05-ch",
      title: "Two-Hop Knowledge Graph Query",
      problem: "Using the triples list, write a query answering 'What does Guido's creation power?' (Guido -> created -> Python -> powers -> NLTK).",
      input: "Triples list.",
      expectedOutput: "'NLTK'",
      constraints: ["Traverse 2 edges in Python."],
      hints: ["Find x where (Guido, created, x), then find y where (x, powers, y)."],
      evaluationCriteria: ["Multi-hop traversal returns 'NLTK'"],
      sampleSolution: "mid = [o for s, r, o in triples if s=='Guido' and r=='created']\nans = [o for s, r, o in triples if s in mid and r=='powers']\nprint(ans)",
      language: "python",
      difficulty: "Intermediate",
    },
    reflectionAndDiscussion: {
      prompt: "Why are modern RAG systems combining vector embeddings with structured Knowledge Graphs (GraphRAG)?",
      pairGuidance: "Compare fuzzy semantic similarity vs exact multi-hop factual reasoning.",
      sampleResponses: [
        { persona: "AI Architect", response: "Vectors find relevant passages, while Knowledge Graphs guarantee accurate multi-hop relational reasoning." },
      ],
    },
  },
  {
    id: "u4-06",
    unitId: "unit-4",
    moduleTitle: "Module 2: Sentiment Analysis",
    order: 6,
    slug: "sentiment-analysis",
    title: "Sentiment Analysis",
    subtitle: "Opinion mining, lexicon-based VADER vs machine learning classifiers, and real-world evaluation",
    track: "python",
    estimatedMinutes: 45,
    coMapping: ["CO4", "CO5", "CO6"],
    bloomLevel: "Evaluate",
    learningObjectives: [
      "Classify opinions into Positive, Negative, and Neutral sentiment.",
      "Compare lexicon-based sentiment analysis (VADER) with supervised ML (TF-IDF + Logistic Regression/Naive Bayes).",
      "Interpret VADER compound scores and apply sentiment analysis to movie reviews, student feedback, and product reviews.",
    ],
    analogy: {
      title: "A Mood Thermometer vs. a Trained Film Critic",
      everydayExample:
        "A dictionary of happy/sad words with intensity multipliers ('VERY good!!') acts like a quick mood thermometer (VADER), while a critic who has read 10,000 labeled reviews learns subtle domain cues like 'predictable plot' (ML classifier).",
      nlpMapping:
        "Lexicon-based VADER needs zero training data and handles punctuation/negation; ML classifiers learn domain-specific sentiment from labeled reviews.",
      keyTakeaway:
        "Use VADER for fast general-purpose polarity; train ML models when domain nuance matters.",
    },
    relatedPracticals: ["experiment-11"],
    background: {
      summary:
        "Sentiment Analysis (or Opinion Mining) automatically determines the emotional polarity—Positive, Negative, or Neutral—expressed in text. Two main paradigms exist: (1) Lexicon-based methods like NLTK's VADER (Valence Aware Dictionary and sEntiment Reasoner), which scores words from a curated sentiment lexicon and adjusts for negation ('not good'), boosters ('extremely'), and punctuation ('!!!'); and (2) Machine-Learning methods that train classifiers on labeled review datasets.",
      keyPoints: [
        "VADER returns four scores: neg, neu, pos, and compound (normalized between -1 and +1).",
        "Standard VADER thresholds: compound >= 0.05 (Positive), <= -0.05 (Negative), else Neutral.",
        "Lexicon methods struggle with sarcasm ('Great, another flat tire!') and domain-specific idioms ('long battery life' vs 'long wait time').",
        "Supervised ML (TF-IDF + Naive Bayes / Logistic Regression) adapts to domain phrasing when labeled data is available.",
      ],
      terminology: [
        { term: "Opinion Mining", definition: "Extracting subjective attitudes, emotions, and evaluations from user-generated text." },
        { term: "VADER", definition: "Rule-and-lexicon sentiment analyzer tuned for social media, reviews, and short text." },
        { term: "Compound Score", definition: "Normalized aggregate VADER polarity score ranging from -1.0 (most negative) to +1.0 (most positive)." },
      ],
    },
    motivation: {
      whyItMatters:
        "Businesses, universities, and movie studios process millions of reviews and survey responses that cannot be read manually.",
      realWorldHook:
        "E-commerce sites summarize 5,000 product reviews into '86% Positive' and university IQAC teams analyze end-semester student feedback.",
      careerRelevance:
        "Sentiment analysis is one of the most widely deployed NLP applications in industry.",
    },
    problemStatement: {
      statement:
        "Analyze movie reviews, student feedback, and product reviews using both NLTK VADER and a scikit-learn ML classifier, and evaluate accuracy and edge cases.",
      inputs: "Mixed reviews across 3 domains (movies, student feedback, products) including negation and sarcasm.",
      expectedOutput: "VADER compound scores, sentiment labels, and ML classifier comparison.",
      keyChallenges: ["Negation, intensifiers, and sarcasm detection."],
    },
    reflexiveQuestions: [
      {
        id: "u4-06-rq1",
        question: "Why does 'The movie was not bad at all!' confuse a naive positive-word counter?",
        hint: "Look at 'not' + 'bad'.",
        explanation: "A naive counter sees 'bad' and scores it negative; VADER detects the negation 'not' and flips polarity.",
        sampleAnswer: "Negation reverses the polarity of 'bad', so a system must model negation scope rather than isolated words.",
      },
      {
        id: "u4-06-rq2",
        question: "Why is 'long' positive in 'long battery life' (product review) but negative in 'long queue' (restaurant review)?",
        hint: "Think about domain context.",
        explanation: "Word polarity depends on the aspect/noun it modifies.",
        sampleAnswer: "Domain-specific ML or aspect-based sentiment models learn which noun+adjective pairs are desirable.",
      },
    ],
    methodology: {
      overview:
        "Run NLTK's SentimentIntensityAnalyzer on multi-domain reviews, threshold compound scores, and compare against a TF-IDF + MultinomialNB classifier.",
      algorithmSteps: [
        "Download vader_lexicon and initialize SentimentIntensityAnalyzer().",
        "Compute polarity_scores(text) and classify via compound thresholds (±0.05).",
        "Test negation ('not good') and intensifiers ('AMAZING!!!').",
        "Train a TF-IDF + MultinomialNB classifier on labeled reviews and compare predictions.",
      ],
      mathRepresentation: {
        formula: "\\text{compound} = \\frac{x}{\\sqrt{x^2 + \\alpha}}, \\quad \\alpha = 15",
        explanation: "VADER normalizes the raw summed valence x into [-1, +1].",
        variables: [
          { symbol: "x", meaning: "Sum of valence scores of sentiment words adjusted by rules" },
          { symbol: "\\alpha", meaning: "Normalization constant (default 15)" },
        ],
      },
      ipoDemo: [
        { stage: "Input", input: "Movie / Student / Product reviews", operation: "VADER polarity_scores", output: "neg, neu, pos, compound" },
        { stage: "Process", input: "compound >= 0.05 / <= -0.05", operation: "Thresholding", output: "Positive / Negative / Neutral" },
        { stage: "Output", input: "Labeled reviews", operation: "Compare with ML", output: "Accuracy & error analysis" },
      ],
      diagram: {
        title: "Dual Sentiment Analysis Approaches",
        caption: "Lexicon-based VADER vs Supervised Machine Learning.",
        type: "flow",
        nodes: [
          { id: "rev", label: "Review Text", sublabel: "Movies / Feedback / Products" },
          { id: "vad", label: "VADER Lexicon", sublabel: "Zero-shot + Rules", highlight: true },
          { id: "ml", label: "TF-IDF + NB/LogReg", sublabel: "Trained on domain", highlight: true },
          { id: "out", label: "Polarity + Score", sublabel: "Pos / Neu / Neg" },
        ],
      },
    },
    realWorldApplications: [
      { domain: "Cinema & Streaming", application: "Tracking audience reception of movie trailers and reviews.", impact: "Guides marketing and recommendations." },
      { domain: "Higher Education", application: "Analyzing end-of-semester student course feedback.", impact: "Highlights teaching strengths and gaps." },
      { domain: "E-Commerce", application: "Flagging sudden spikes in negative product reviews.", impact: "Alerts quality assurance teams early." },
    ],
    colabImplementation: {
      notebookFilename: "u4-06-sentiment-analysis.ipynb",
      primaryLanguage: "python",
      overview: "VADER sentiment analysis across movie reviews, student feedback, and product reviews, plus ML comparison.",
      cells: [
        { cellNumber: 1, title: "Setup VADER Sentiment Analyzer", language: "python", code: "import nltk\ntry:\n    nltk.data.find('sentiment/vader_lexicon.zip')\nexcept LookupError:\n    nltk.download('vader_lexicon', quiet=True)\nfrom nltk.sentiment.vader import SentimentIntensityAnalyzer\nsia = SentimentIntensityAnalyzer()\nprint('VADER ready!')", explanation: "Load NLTK's VADER lexicon safely.", expectedOutput: "VADER ready!" },
        { cellNumber: 2, title: "Classify Helper Function", language: "python", code: "def vader_label(text):\n    scores = sia.polarity_scores(text)\n    c = scores['compound']\n    label = 'Positive' if c >= 0.05 else ('Negative' if c <= -0.05 else 'Neutral')\n    return label, c, scores\nprint(vader_label('The lecture was super clear and engaging!'))", explanation: "Apply standard ±0.05 compound thresholds.", expectedOutput: "('Positive', ...)" },
        { cellNumber: 3, title: "Multi-Domain Reviews (Movies, Student Feedback, Products)", language: "python", code: "samples = [\n    ('Movie', 'An extraordinary film with brilliant acting and a moving story!'),\n    ('Movie', 'Boring plot, terrible pacing, and wasted potential.'),\n    ('Student Feedback', 'The lab notebooks were helpful and the instructor explained concepts well.'),\n    ('Student Feedback', 'The syllabus was covered too fast without enough practice.'),\n    ('Product', 'Battery life is solid, though the screen is average.'),\n    ('Product', 'The package arrived on Tuesday.')\n]\nfor domain, txt in samples:\n    lbl, comp, _ = vader_label(txt)\n    print(f'[{domain:16s}] {lbl:8s} ({comp:+.3f}) | {txt}')", explanation: "Evaluate VADER across 3 real-world domains.", expectedOutput: "Polarity and compound scores for all 6 reviews" },
        { cellNumber: 4, title: "Negation & Booster Sensitivity", language: "python", code: "tests = [\n    'The lab is good',\n    'The lab is not good',\n    'The lab is VERY good!!!',\n    'The lab is not bad at all'\n]\nfor t in tests:\n    print(f'{t:30s} ->', vader_label(t)[:2])", explanation: "Verify VADER handles negation, capitalization, and exclamation marks.", expectedOutput: "Compound scores reflecting rules" },
        { cellNumber: 5, title: "Sarcasm Limitation Demo", language: "python", code: "sarcasm = 'Oh great, my laptop crashed right before submitting the exam!'\nprint('Sarcasm test:', vader_label(sarcasm)[:2])", explanation: "Observe how 'great' can trick lexicon models on sarcastic text.", expectedOutput: "Compound score analysis" },
        { cellNumber: 6, title: "Train Supervised ML Sentiment Classifier", language: "python", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\ntrain_texts = [\n    'loved this movie amazing acting', 'brilliant story and great music', 'wonderful helpful course',\n    'terrible boring waste of time', 'awful pacing and poor script', 'confusing slides and bad audio'\n]\ntrain_y = ['Positive']*3 + ['Negative']*3\nvec = TfidfVectorizer()\nX_tr = vec.fit_transform(train_texts)\nclf = MultinomialNB().fit(X_tr, train_y)\nprint('ML trained on', len(train_texts), 'reviews')", explanation: "Train a supervised Multinomial Naive Bayes sentiment model.", expectedOutput: "ML trained on 6 reviews" },
        { cellNumber: 7, title: "Compare VADER vs ML on Test Reviews", language: "python", code: "test_revs = ['amazing acting and wonderful story', 'boring and terrible script']\nfor r in test_revs:\n    ml_pred = clf.predict(vec.transform([r]))[0]\n    v_pred, v_comp, _ = vader_label(r)\n    print(f'{r} -> ML: {ml_pred} | VADER: {v_pred} ({v_comp:+.2f})')", explanation: "Compare lexicon and ML predictions side by side.", expectedOutput: "Matching Positive/Negative predictions" },
        { cellNumber: 8, title: "Summary", language: "python", code: "print('Sentiment analysis module complete!')", explanation: "Confirmation.", expectedOutput: "Completion message" },
      ],
    },
    challenge: {
      id: "u4-06-ch",
      title: "Course Feedback Dashboard Aggregator",
      problem: "Given a list of 6 student feedback comments, compute the percentage of Positive, Neutral, and Negative comments and flag the single lowest-scoring comment for faculty review.",
      input: "6 student feedback strings.",
      expectedOutput: "Sentiment distribution (%) and lowest-compound comment.",
      constraints: ["Use SentimentIntensityAnalyzer."],
      hints: ["Track counts in a dictionary and use min(comments, key=lambda c: sia.polarity_scores(c)['compound'])."],
      evaluationCriteria: ["Accurate percentage breakdown", "Flags most negative comment"],
      sampleSolution: "fb = ['Great course!', 'Too fast.', 'Okay overall.', 'Loved the labs!', 'Needs more examples.', 'Clear explanations.']\nworst = min(fb, key=lambda x: sia.polarity_scores(x)['compound'])\nprint('Needs attention:', worst)",
      language: "python",
      difficulty: "Beginner",
    },
    reflectionAndDiscussion: {
      prompt: "When analyzing student feedback with VADER, what ethical safeguards should an institution follow?",
      pairGuidance: "Think about anonymization, small sample sizes, and never automating high-stakes faculty evaluations blindly.",
      sampleResponses: [
        { persona: "Academic Dean", response: "Use sentiment aggregation only to spot broad themes, while human reviewers read actual comments in context." },
      ],
    },
  },
];

export const unit4Topics: TopicContent[] = unit4TopicsBase.map((topic) => ({
  ...topic,
  activities: unit4ActivitiesByTopicId[topic.id] ?? topic.activities,
}));
