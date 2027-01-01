import type { TopicContent } from "@/types/nlp";

export const unit4Topics: TopicContent[] = [
  {
    "id": "u4-01",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 1,
    "slug": "semantic-analysis",
    "title": "Semantic Analysis",
    "subtitle": "Word meaning, sentence meaning, lexical semantics, and context-based interpretation",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Distinguish lexical semantics (word-level meaning) from compositional semantics (sentence-level meaning).",
      "Identify key semantic relationships: synonymy, antonymy, hyponymy, meronymy, polysemy, and homonymy.",
      "Explain why syntax alone cannot resolve meaning without context."
    ],
    "analogy": {
      "title": "Sheet Music vs. the Emotion of a Song",
      "everydayExample": "Knowing every musical note on a page (syntax) is not the same as understanding what the lyrics mean or how the phrasing changes the mood (semantics).",
      "nlpMapping": "Syntactic parsing checks whether 'Colorless green ideas sleep furiously' is grammatical; semantic analysis checks whether it actually makes sense.",
      "keyTakeaway": "Syntax governs form; semantics governs meaning."
    },
    "relatedPracticals": [
      "experiment-04",
      "experiment-06"
    ],
    "background": {
      "summary": "Semantic Analysis is the process of extracting literal and contextual meaning from words, phrases, and full sentences. At the lexical level, it studies how words relate to one another (synonyms, antonyms, class hierarchies). At the sentence level, compositional semantics combines word meanings and syntactic roles (who did what to whom) to interpret propositions.",
      "keyPoints": [
        "Synonymy: similar meaning ('car' / 'automobile'); Antonymy: opposite meaning ('hot' / 'cold').",
        "Hyponymy / Hypernymy: IS-A hierarchy ('dog' is a hyponym of 'animal').",
        "Meronymy: PART-OF relationship ('wheel' is a meronym of 'car').",
        "Polysemy: one word with related senses ('head' of a person vs 'head' of a department).",
        "Homonymy: identical spelling with unrelated senses ('river bank' vs 'commercial bank')."
      ],
      "terminology": [
        {
          "term": "Lexical Semantics",
          "definition": "Study of individual word meanings and semantic networks between words."
        },
        {
          "term": "Compositional Semantics",
          "definition": "Deriving sentence meaning from the meanings of its parts and syntactic combination."
        },
        {
          "term": "Polysemy",
          "definition": "A single word having multiple related meanings."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Search engines, chatbots, and machine translators fail catastrophically if they treat words as meaningless strings.",
      "realWorldHook": "Understanding that 'Apple launched a new chip' refers to a technology company rather than fruit requires semantic analysis.",
      "careerRelevance": "Semantic search, knowledge graphs, and NLU engines all depend on semantic modelling."
    },
    "problemStatement": {
      "statement": "Given pairs of sentences with identical syntax or overlapping words, distinguish literal meaning differences driven by lexical relations and context.",
      "inputs": "Ambiguous and semantically related sentence pairs.",
      "expectedOutput": "Structured classification of semantic relations and context clues.",
      "keyChallenges": [
        "Figurative language, idioms, and context shifts."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-01-rq1",
        "question": "Why is 'The trophy didn't fit in the suitcase because it was too big' easy for humans but hard for syntax-only parsers?",
        "hint": "What does 'it' refer to?",
        "explanation": "Syntax allows 'it' to refer to either trophy or suitcase; real-world size semantics resolves it to trophy.",
        "sampleAnswer": "Resolving pronouns (Winograd schemas) requires world knowledge and semantic reasoning, not just grammar."
      },
      {
        "id": "u4-01-rq2",
        "question": "How do polysemy and homonymy differ?",
        "hint": "Compare 'mouth of a river' vs 'financial bank / river bank'.",
        "explanation": "Polysemous senses share a conceptual root; homonyms are unrelated.",
        "sampleAnswer": "Polysemy involves related senses of one word, while homonymy involves unrelated meanings sharing a spelling."
      }
    ],
    "methodology": {
      "overview": "Map lexical items to semantic relations, disambiguate polysemous words using surrounding context, and link entities and predicates.",
      "algorithmSteps": [
        "Tokenize and POS-tag the sentence.",
        "Identify lexical relations (synonyms, hypernyms) via WordNet.",
        "Disambiguate ambiguous words using context overlap.",
        "Extract entities and semantic roles (Agent, Action, Patient)."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "'The chef sliced the ripe mango'",
          "operation": "Lexical + Role analysis",
          "output": "Agent=chef, Action=sliced, Patient=mango"
        },
        {
          "stage": "Process",
          "input": "mango",
          "operation": "Hypernym lookup",
          "output": "mango -> edible_fruit -> food"
        },
        {
          "stage": "Output",
          "input": "Semantic frame",
          "operation": "Format meaning",
          "output": "Structured semantic graph"
        }
      ],
      "diagram": {
        "title": "Levels of Semantic Analysis",
        "caption": "Connecting word-level lexical relations to sentence-level meaning.",
        "type": "flow",
        "nodes": [
          {
            "id": "lex",
            "label": "Lexical Semantics",
            "sublabel": "Synonyms, Hyponyms"
          },
          {
            "id": "wsd",
            "label": "Context Disambiguation",
            "sublabel": "Resolve polysemy",
            "highlight": true
          },
          {
            "id": "ner",
            "label": "Entity Recognition",
            "sublabel": "Who, Where, When"
          },
          {
            "id": "comp",
            "label": "Sentence Meaning",
            "sublabel": "Predicate-Argument",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\mathcal{M}(S) = \\big\\langle \\{s_i^*\\}_{i=1}^{n},\\; \\{(e_k, \\tau_k)\\},\\; \\mathcal{R}_{\\text{sem}} \\big\\rangle",
        "explanation": "Semantic analysis maps a sentence S to a structured meaning representation comprising disambiguated word senses s_i*, typed named entities (e_k, tau_k), and semantic relations R_sem.",
        "variables": [
          {
            "symbol": "S",
            "meaning": "Input sentence or text span."
          },
          {
            "symbol": "s_i^*",
            "meaning": "Resolved WordNet/lexical sense for token i."
          },
          {
            "symbol": "(e_k, \\tau_k)",
            "meaning": "k-th named entity span e_k with semantic type tau_k (PER, ORG, LOC)."
          },
          {
            "symbol": "\\mathcal{R}_{\\text{sem}}",
            "meaning": "Set of semantic relations (e.g., hypernymy, predicate-argument)."
          },
          {
            "symbol": "\\mathcal{M}(S)",
            "meaning": "Structured meaning representation of S."
          }
        ],
        "illustration": "Semantic analysis upgrades flat words into a knowledge-ready record: ambiguous words get exact sense IDs, proper nouns get entity types, and relationships are linked.",
        "example": "For S = 'Apple hired Alice in Paris': s* resolves 'Apple' -> company_sense, entities = [('Apple','ORG'), ('Alice','PER'), ('Paris','GPE')], and R_sem = {hire(Apple, Alice)}."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Knowledge Graphs",
        "application": "Linking text mentions to structured entities in Wikidata/Google Knowledge Graph.",
        "impact": "Answers factual queries directly."
      },
      {
        "domain": "Voice Assistants",
        "application": "Mapping spoken commands into structured intents and slots.",
        "impact": "Powers Alexa, Siri, and Google Assistant."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-01-semantic-analysis.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore lexical semantic relations, polysemy, and compositional roles in Python.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Lexical Relation Knowledge Base",
          "language": "python",
          "code": "relations = {\n    'car': {'synonyms': ['automobile', 'vehicle'], 'hypernym': 'conveyance', 'meronyms': ['wheel', 'engine', 'door']},\n    'dog': {'synonyms': ['canine', 'hound'], 'hypernym': 'mammal', 'meronyms': ['tail', 'paw']}\n}\nprint('Car hypernym:', relations['car']['hypernym'])\nprint('Car parts (meronyms):', relations['car']['meronyms'])",
          "explanation": "Represent synonymy, hypernymy, and meronymy in a Python dictionary.",
          "expectedOutput": "Car hypernym and meronyms"
        },
        {
          "cellNumber": 2,
          "title": "Polysemy vs Homonymy Examples",
          "language": "python",
          "code": "examples = [\n    ('bank', 'She deposited cash at the bank.', 'Financial institution (Homonym)'),\n    ('bank', 'They walked along the river bank.', 'Sloping land beside water (Homonym)'),\n    ('head', 'He injured his head.', 'Body part (Polysemy)'),\n    ('head', 'She is the head of the NLP lab.', 'Leader / chief (Polysemy)')\n]\nfor w, s, label in examples:\n    print(f'[{w}] -> {label} | {s}')",
          "explanation": "Contrast homonymous and polysemous contexts.",
          "expectedOutput": "4 labeled sense examples"
        },
        {
          "cellNumber": 3,
          "title": "Simple Context-Cue Disambiguator",
          "language": "python",
          "code": "def quick_sense(sentence):\n    s = sentence.lower()\n    if any(k in s for k in ['cash', 'loan', 'deposit', 'account']): return 'finance_bank'\n    if any(k in s for k in ['river', 'water', 'stream', 'shore']): return 'river_bank'\n    return 'unknown'\nprint(quick_sense('Deposit money in the bank'))\nprint(quick_sense('Sit by the river bank'))",
          "explanation": "Demonstrate how surrounding context keywords select the right sense.",
          "expectedOutput": "finance_bank and river_bank"
        },
        {
          "cellNumber": 4,
          "title": "Compositional Role Flipping",
          "language": "python",
          "code": "s1 = 'The dog chased the cat.'\ns2 = 'The cat chased the dog.'\nprint('Same bag of words?', set(s1.split()) == set(s2.split()))\nprint('Different meaning because Agent and Patient swapped!')",
          "explanation": "Show why word order / syntactic roles drive sentence semantics.",
          "expectedOutput": "Same bag of words: True"
        },
        {
          "cellNumber": 5,
          "title": "NLTK WordNet Check (Offline-Safe)",
          "language": "python",
          "code": "import nltk\ntry:\n    nltk.data.find('corpora/wordnet')\nexcept LookupError:\n    nltk.download('wordnet', quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('Synsets for vehicle:', wn.synsets('vehicle')[:3])",
          "explanation": "Load WordNet safely in Colab or local Python.",
          "expectedOutput": "Synsets for vehicle"
        },
        {
          "cellNumber": 6,
          "title": "Synonyms via WordNet",
          "language": "python",
          "code": "syns = {l.name() for s in wn.synsets('happy') for l in s.lemmas()}\nprint('Happy synonyms:', sorted(syns)[:8])",
          "explanation": "Extract lexical synonyms from WordNet.",
          "expectedOutput": "List of synonyms"
        },
        {
          "cellNumber": 7,
          "title": "Antonyms via WordNet",
          "language": "python",
          "code": "ants = {a.name() for s in wn.synsets('happy') for l in s.lemmas() for a in l.antonyms()}\nprint('Happy antonyms:', sorted(ants))",
          "explanation": "Extract antonyms linked to lemma entries.",
          "expectedOutput": "['unhappy']"
        },
        {
          "cellNumber": 8,
          "title": "Semantic Analysis Summary",
          "language": "python",
          "code": "print('Semantic analysis basics verified!')",
          "explanation": "Confirmation.",
          "expectedOutput": "Verification message"
        }
      ]
    },
    "challenge": {
      "id": "u4-01-ch1",
      "title": "Antonym Pair Extractor",
      "problem": "Write a Python function get_antonyms(word) using WordNet and test it on ['good', 'fast', 'bright'].",
      "input": "['good', 'fast', 'bright']",
      "expectedOutput": "Set of antonyms for each word.",
      "constraints": [
        "Use nltk.corpus.wordnet."
      ],
      "hints": [
        "Iterate over wn.synsets(word) -> s.lemmas() -> l.antonyms()."
      ],
      "evaluationCriteria": [
        "Accurate antonym extraction"
      ],
      "sampleSolution": "def get_antonyms(w):\n    return sorted({a.name() for s in wn.synsets(w) for l in s.lemmas() for a in l.antonyms()})\nfor w in ['good', 'fast', 'bright']: print(w, '->', get_antonyms(w))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why is 'Colorless green ideas sleep furiously' grammatically valid yet semantically nonsensical?",
      "pairGuidance": "Discuss Chomsky's famous sentence in terms of syntax vs selectional preferences.",
      "sampleResponses": [
        {
          "persona": "Linguistics Student",
          "response": "Every POS slot fits English grammar (Adj Adj Noun Verb Adv), but 'ideas' cannot be 'green' or 'sleep'."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Compositional vs. Non-Compositional Semantics & Semantic Roles Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts literal compositionality against idioms (`'kick the bucket'`) and demonstrates Predicate-Argument / Thematic Roles (`Agent`, `Theme`, `Recipient`).",
        "points": [
          "Explain Frege's Principle of Compositionality: sentence meaning = function of word meanings + syntax.",
          "Show where compositionality breaks: idioms like `'kick the bucket'` or `'piece of cake'`.",
          "Compare `'John gave Mary a book'` vs `'Mary gave John a book'`—identical bag-of-words, opposite `Agent` and `Recipient`!",
          "Write the canonical frame `give(Agent=John, Recipient=Mary, Theme=book)`."
        ],
        "communicationPrompt": "Tell your neighbor why `'Mary was paid by John'` has `Mary` as syntactic subject yet `John` as semantic `Agent`.",
        "solution": {
          "summary": "Semantic analysis maps surface syntax into Predicate-Argument roles while handling non-compositional idioms via MWE lexicons.",
          "technicalSteps": [
            "Detect idioms/MWEs before literal parsing.",
            "Assign `Agent`, `Theme`, and `Recipient` roles."
          ],
          "codeOrWorkedExample": "idioms = {\"kick the bucket\": \"die\", \"piece of cake\": \"easy\"}\nsent = \"The exam was a piece of cake.\"\nfor phrase, meaning in idioms.items():\n    if phrase in sent.lower():\n        print(f\"Idiom '{phrase}' -> '{meaning}'\")",
          "language": "python",
          "expectedOutput": "Idiom 'piece of cake' -> 'easy'",
          "keyTakeaway": "Semantic roles capture who-did-what-to-whom, which bag-of-words loses."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Active/Passive Semantic Frame Normalizer",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class normalize active and passive sentences into identical `(Predicate, Agent, Theme)` tuples; pairs test new verbs.",
        "points": [
          "Parse active: `'Alice solved the bug'` -> `('solve', Agent='Alice', Theme='the bug')`.",
          "Parse passive: `'The bug was solved by Alice'` -> `('solve', Agent='Alice', Theme='the bug')`.",
          "Pairs add 2 more active/passive pairs and verify canonical output matches.",
          "Discuss how canonical frames improve Q&A and search matching."
        ],
        "communicationPrompt": "Explain to your partner why normalizing active and passive voice into one semantic frame boosts QA recall.",
        "solution": {
          "summary": "Mapping passive `NP1 was V-ed by NP2` to `(V, Agent=NP2, Theme=NP1)` unifies paraphrased sentences.",
          "technicalSteps": [
            "Detect `was <verb> by` passive pattern and swap `Agent`/`Theme`."
          ],
          "codeOrWorkedExample": "import re\ndef to_frame(sent):\n    m_pass = re.match(r\"^(.+?) was (\\w+ed) by (.+?)\\.?$\", sent)\n    if m_pass:\n        return {\"pred\": m_pass.group(2), \"Agent\": m_pass.group(3), \"Theme\": m_pass.group(1)}\n    m_act = re.match(r\"^(\\w+) (\\w+ed) (.+?)\\.?$\", sent)\n    if m_act:\n        return {\"pred\": m_act.group(2), \"Agent\": m_act.group(1), \"Theme\": m_act.group(3)}\n\nprint(to_frame(\"Alice solved the bug.\"))\nprint(to_frame(\"The bug was solved by Alice.\"))",
          "language": "python",
          "expectedOutput": "{'pred': 'solved', 'Agent': 'Alice', 'Theme': 'the bug'}\n{'pred': 'solved', 'Agent': 'Alice', 'Theme': 'the bug'}",
          "keyTakeaway": "Shallow semantic role patterns unify active and passive paraphrases."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Lexical Relations Audit (Synonymy, Antonymy, Polysemy, Homonymy)",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs classify word pairs into Synonymy, Antonymy, Polysemy (related senses), and Homonymy (unrelated senses) and debate edge cases.",
        "points": [
          "Classify: (1) `car/automobile`, (2) `hot/cold`, (3) `head` (body part vs department head), (4) `bat` (animal vs cricket gear).",
          "Distinguish **Polysemy** (senses share a metaphorical/historical root) from **Homonymy** (accidental spelling/sound collision).",
          "Add 1 example of your own for each category.",
          "Present your classification to another pair."
        ],
        "communicationPrompt": "Explain to peers the difference between Polysemy (`head`) and Homonymy (`bat`) in one crisp sentence.",
        "solution": {
          "summary": "Polysemy links related senses of one word; homonymy involves unrelated meanings sharing the same surface form.",
          "technicalSteps": [
            "Check whether senses share etymological/metaphorical origin."
          ],
          "codeOrWorkedExample": "relations = {\n    \"car / automobile\": \"Synonymy\",\n    \"hot / cold\": \"Antonymy\",\n    \"head (body vs dept)\": \"Polysemy (related senses)\",\n    \"bat (animal vs gear)\": \"Homonymy (unrelated senses)\"\n}\nfor k, v in relations.items():\n    print(f\"{k:<24} -> {v}\")",
          "language": "python",
          "expectedOutput": "car / automobile         -> Synonymy\nhot / cold               -> Antonymy\nhead (body vs dept)      -> Polysemy (related senses)\nbat (animal vs gear)     -> Homonymy (unrelated senses)",
          "keyTakeaway": "Clear lexical-semantic distinctions guide dictionary and WSD design."
        }
      },
      {
        "level": 4,
        "title": "Idiom & Literal-vs-Figurative Field Log",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students collect 4 idioms (including 1 from their native language translated to English) and explain why word-by-word translation fails.",
        "points": [
          "List 4 idioms and their literal vs actual figurative meanings.",
          "Show how a naive word-for-word machine translator fails on 1 of them.",
          "Write a 2-sentence explanation of how MWE lexicons fix it.",
          "Share with a classmate."
        ],
        "communicationPrompt": "Explain 'non-compositional meaning' to a friend using one favorite idiom.",
        "solution": {
          "summary": "Idioms carry holistic meaning that cannot be derived by summing individual word meanings.",
          "technicalSteps": [
            "Store MWEs as atomic entries before compositional parsing."
          ],
          "codeOrWorkedExample": "mwe = {\"break a leg\": \"good luck\", \"under the weather\": \"feeling ill\"}\nfor k, v in mwe.items():\n    print(f\"'{k}' != literal -> '{v}'\")",
          "language": "python",
          "expectedOutput": "'break a leg' != literal -> 'good luck'\n'under the weather' != literal -> 'feeling ill'",
          "keyTakeaway": "MWE detection must precede literal semantic composition."
        }
      }
    ]
  },
  {
    "id": "u4-02",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 2,
    "slug": "exploring-wordnet",
    "title": "Exploring WordNet",
    "subtitle": "Synsets, hypernyms, hyponyms, semantic similarity, and lexical hierarchies",
    "track": "python",
    "estimatedMinutes": 35,
    "coMapping": [
      "CO5"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Navigate WordNet synsets, definitions, and usage examples.",
      "Traverse hypernym (parent) and hyponym (child) trees up to root concepts.",
      "Compute WordNet path_similarity and Wu-Palmer (wup_similarity) between synsets."
    ],
    "analogy": {
      "title": "A Family Tree for Every Concept in English",
      "everydayExample": "In biology, a 'Golden Retriever' is a 'Dog', which is a 'Canine', which is a 'Mammal', which is an 'Animal'.",
      "nlpMapping": "WordNet organizes English nouns, verbs, adjectives, and adverbs into synsets (synonym sets) linked by hypernym/hyponym edges.",
      "keyTakeaway": "WordNet turns a dictionary into a navigable semantic graph."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "WordNet, developed at Princeton University, is the most famous lexical database for English. Instead of grouping alphabetically, WordNet groups words into synsets (sets of cognitive synonyms) and connects them via semantic pointers: hypernyms (more general), hyponyms (more specific), meronyms (part-of), and holonyms (whole-of). Path distance in this hierarchy gives a classical measure of semantic similarity.",
      "keyPoints": [
        "A synset ID like 'dog.n.01' encodes lemma, POS (n/v/a/r), and sense number.",
        "Hypernyms move UP toward abstract concepts ('entity'); hyponyms move DOWN toward specific instances.",
        "Lowest Common Hypernym (LCH) finds the nearest shared ancestor of two concepts.",
        "path_similarity and wup_similarity score concept closeness between 0 and 1."
      ],
      "terminology": [
        {
          "term": "Synset",
          "definition": "A set of synonymous words expressing one distinct concept."
        },
        {
          "term": "Hypernym",
          "definition": "A superordinate (more general) concept, e.g., 'vehicle' for 'car'."
        },
        {
          "term": "Hyponym",
          "definition": "A subordinate (more specific) concept, e.g., 'sedan' for 'car'."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "WordNet powers lemmatization (Experiment 4), Lesk WSD (Experiment 6), and interpretable semantic similarity.",
      "realWorldHook": "Classical question-answering systems use WordNet hypernyms to verify that 'Bengaluru' is a 'city' or 'salmon' is a 'fish'.",
      "careerRelevance": "Lexical knowledge bases complement modern LLMs when strict taxonomy reasoning is needed."
    },
    "problemStatement": {
      "statement": "Explore all synsets of 'motorcar' and 'dog', trace hypernym paths to 'entity', and compare semantic similarity between ('dog', 'cat') vs ('dog', 'rocket').",
      "inputs": "Nouns 'dog', 'cat', 'rocket'.",
      "expectedOutput": "Synset definitions, hypernym path, and path/Wu-Palmer similarity scores.",
      "keyChallenges": [
        "Selecting the intended synset before computing similarity."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-02-rq1",
        "question": "Why is 'dog.n.01' closer to 'cat.n.01' than to 'rocket.n.01' in WordNet?",
        "hint": "Look at their Lowest Common Hypernym.",
        "explanation": "Dog and cat share 'carnivore' -> 'placental' -> 'mammal', whereas dog and rocket only meet near 'physical_entity'.",
        "sampleAnswer": "Dog and cat share a deep biological ancestor ('carnivore'), yielding a short path in the WordNet tree."
      },
      {
        "id": "u4-02-rq2",
        "question": "What does the '.n.01' suffix in 'bank.n.01' mean?",
        "hint": "POS tag + sense rank.",
        "explanation": "'n' means noun, and '01' means the first (most frequent) recorded sense.",
        "sampleAnswer": "'n' indicates Noun and '01' indicates the first sense of 'bank'."
      }
    ],
    "methodology": {
      "overview": "Query wn.synsets(), inspect .definition(), .lemmas(), .hypernyms(), .hyponyms(), and compute .path_similarity() and .wup_similarity().",
      "algorithmSteps": [
        "Load WordNet corpus in NLTK.",
        "Retrieve synsets for target words.",
        "Walk hypernym_paths() to the root 'entity.n.01'.",
        "Compute lowest_common_hypernyms() and similarity scores."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "'dog.n.01', 'cat.n.01'",
          "operation": "LCH & path_similarity",
          "output": "carnivore.n.01, sim=0.20"
        },
        {
          "stage": "Process",
          "input": "'dog.n.01', 'rocket.n.01'",
          "operation": "LCH & path_similarity",
          "output": "physical_entity.n.01, sim=0.07"
        },
        {
          "stage": "Output",
          "input": "Similarity ranking",
          "operation": "Compare",
          "output": "Dog closer to Cat"
        }
      ],
      "diagram": {
        "title": "WordNet Hypernym Hierarchy Example",
        "caption": "Dog and Cat converge at Carnivore; Rocket diverges early at Physical Entity.",
        "type": "flow",
        "nodes": [
          {
            "id": "ent",
            "label": "entity.n.01",
            "sublabel": "Root concept"
          },
          {
            "id": "carn",
            "label": "carnivore.n.01",
            "sublabel": "LCH(dog, cat)",
            "highlight": true
          },
          {
            "id": "dog",
            "label": "dog.n.01",
            "sublabel": "Hyponym"
          },
          {
            "id": "cat",
            "label": "cat.n.01",
            "sublabel": "Hyponym"
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\text{Synsets}(w, p) = \\{ s \\in \\mathcal{W} \\mid w \\in \\text{lemmas}(s) \\land \\text{pos}(s) = p \\}",
        "explanation": "Exploring WordNet queries the lexical database W for all synonym sets (synsets) s whose lemma list contains word w with part-of-speech tag p.",
        "variables": [
          {
            "symbol": "w",
            "meaning": "Target lemma (e.g., 'bank')."
          },
          {
            "symbol": "p",
            "meaning": "Part-of-speech filter (n, v, a, r)."
          },
          {
            "symbol": "\\mathcal{W}",
            "meaning": "WordNet lexical database."
          },
          {
            "symbol": "\\text{lemmas}(s)",
            "meaning": "Set of synonymous words belonging to synset s."
          },
          {
            "symbol": "\\text{Synsets}(w, p)",
            "meaning": "List of matching synsets for (w, p)."
          }
        ],
        "illustration": "Think of WordNet as a multi-drawer dictionary: filtering by both word w and POS tag p opens only the drawers matching that grammatical category.",
        "example": "Querying Synsets('bank', 'n') returns 10 noun synsets (e.g., bank.n.01 'sloping land', bank.n.02 'financial institution'), while Synsets('bank', 'v') returns verb senses."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Query Expansion",
        "application": "Adding WordNet synonyms/hyponyms to broaden enterprise search.",
        "impact": "Finds relevant documents with alternate phrasing."
      },
      {
        "domain": "Educational Tools",
        "application": "Vocabulary builders and interactive thesaurus graphs.",
        "impact": "Helps learners explore word families."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-02-exploring-wordnet.ipynb",
      "primaryLanguage": "python",
      "overview": "Navigate WordNet synsets, hypernym paths, and semantic similarity in NLTK.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Load WordNet Safely",
          "language": "python",
          "code": "import nltk\ntry:\n    nltk.data.find('corpora/wordnet')\nexcept LookupError:\n    nltk.download('wordnet', quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet is downloaded and imported.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Inspect Synsets & Definitions",
          "language": "python",
          "code": "for s in wn.synsets('motorcar'):\n    print(s.name(), '->', s.definition())\n    print('  Lemmas:', s.lemma_names())",
          "explanation": "View synset IDs, definitions, and synonym lemmas.",
          "expectedOutput": "car.n.01 definition and lemmas"
        },
        {
          "cellNumber": 3,
          "title": "Hypernyms & Hyponyms",
          "language": "python",
          "code": "car = wn.synset('car.n.01')\nprint('Hypernyms:', car.hypernyms())\nprint('Sample Hyponyms:', car.hyponyms()[:5])",
          "explanation": "Move one step up (general) and down (specific).",
          "expectedOutput": "motor_vehicle and specific car types"
        },
        {
          "cellNumber": 4,
          "title": "Full Hypernym Path to Root",
          "language": "python",
          "code": "path = car.hypernym_paths()[0]\nprint(' -> '.join(s.name().split('.')[0] for s in path))",
          "explanation": "Trace the complete IS-A chain from entity to car.",
          "expectedOutput": "entity -> ... -> motor_vehicle -> car"
        },
        {
          "cellNumber": 5,
          "title": "Lowest Common Hypernym (LCH)",
          "language": "python",
          "code": "dog = wn.synset('dog.n.01')\ncat = wn.synset('cat.n.01')\nrocket = wn.synset('rocket.n.01')\nprint('LCH(dog, cat):', dog.lowest_common_hypernyms(cat))\nprint('LCH(dog, rocket):', dog.lowest_common_hypernyms(rocket))",
          "explanation": "Find nearest shared semantic ancestor.",
          "expectedOutput": "carnivore vs physical_entity"
        },
        {
          "cellNumber": 6,
          "title": "Path & Wu-Palmer Similarity",
          "language": "python",
          "code": "print('path_sim(dog, cat):', round(dog.path_similarity(cat), 3))\nprint('path_sim(dog, rocket):', round(dog.path_similarity(rocket), 3))\nprint('wup_sim(dog, cat):', round(dog.wup_similarity(cat), 3))",
          "explanation": "Quantify semantic closeness using tree distance.",
          "expectedOutput": "Higher similarity for (dog, cat)"
        },
        {
          "cellNumber": 7,
          "title": "Meronyms (Part-Of)",
          "language": "python",
          "code": "tree = wn.synset('tree.n.01')\nprint('Tree parts:', tree.part_meronyms())",
          "explanation": "Explore PART-OF relationships.",
          "expectedOutput": "bough, limb, stump, trunk, etc."
        },
        {
          "cellNumber": 8,
          "title": "Summary",
          "language": "python",
          "code": "print('WordNet exploration complete!')",
          "explanation": "Confirmation.",
          "expectedOutput": "Completion message"
        }
      ]
    },
    "challenge": {
      "id": "u4-02-ch1",
      "title": "Concept Similarity Leaderboard",
      "problem": "Given target 'python.n.01' (snake) and candidates ['cobra.n.01', 'lizard.n.01', 'computer.n.01'], rank them by wup_similarity.",
      "input": "WordNet noun synsets.",
      "expectedOutput": "cobra > lizard > computer.",
      "constraints": [
        "Use wn.synset(...).wup_similarity."
      ],
      "hints": [
        "Sort descending by similarity."
      ],
      "evaluationCriteria": [
        "Correct ranking order"
      ],
      "sampleSolution": "p = wn.synset('python.n.01')\ncands = ['cobra.n.01', 'lizard.n.01', 'computer.n.01']\nprint(sorted(((c, round(p.wup_similarity(wn.synset(c)), 3)) for c in cands), key=lambda x: -x[1]))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why does WordNet not have 'python' linked to 'programming language' in its classic 2006 release?",
      "pairGuidance": "Discuss static curated dictionaries vs living corpora and modern embeddings.",
      "sampleResponses": [
        {
          "persona": "NLP Mentor",
          "response": "Hand-curated ontologies lag behind fast-moving technical slang and proper nouns."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Exploring WordNet: Synsets, Lemmas, Hypernyms & Meronyms Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher navigates WordNet's concept graph, contrasting Path Similarity vs Wu-Palmer Similarity ($\\frac{2 \\cdot \\text{depth}(\\text{LCH})}{\\text{depth}(s_1)+\\text{depth}(s_2)}$).",
        "points": [
          "Inspect `dog.n.01` -> definition, examples, hypernyms (`canine.n.02`), hyponyms (`poodle.n.01`), and meronyms (`flag` / `tail`? `wheel` -> `car`).",
          "Contrast `path_similarity = 1 / (d + 1)` vs `wup_similarity = 2*depth(LCH)/(depth(s1)+depth(s2))`.",
          "Show why Wu-Palmer rewards deep shared ancestors (`dog` & `wolf` at depth 5 with LCH depth 4 -> `0.80`).",
          "Warn about 0-indexed vs 1-indexed root depth in Wu-Palmer."
        ],
        "communicationPrompt": "Tell your neighbor why Wu-Palmer similarity distinguishes deep specific pairs (`dog–wolf`) better than shallow generic pairs.",
        "solution": {
          "summary": "Wu-Palmer normalizes Lowest Common Hypernym depth by node depths, rewarding deep taxonomic specificity.",
          "technicalSteps": [
            "Find LCH depth and both node depths.",
            "Compute `2 * d_lch / (d_1 + d_2)`."
          ],
          "codeOrWorkedExample": "d_dog, d_wolf, d_lch = 5, 5, 4\nd_edge = (d_dog - d_lch) + (d_wolf - d_lch)\nprint(f\"Path sim = {1/(d_edge+1):.3f} | Wu-Palmer = {(2*d_lch)/(d_dog+d_wolf):.3f}\")",
          "language": "python",
          "expectedOutput": "Path sim = 0.333 | Wu-Palmer = 0.800",
          "keyTakeaway": "Wu-Palmer scales similarity by hierarchical depth."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Building a Mini WordNet Graph Explorer",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write an offline hypernym/hyponym/meronym explorer and compute Wu-Palmer similarity together.",
        "points": [
          "Define a 6-node taxonomy dictionary with depths.",
          "Compute `wup(s1, s2)` for `(dog, wolf)` and `(dog, car)`.",
          "Pairs verify `(dog, wolf) > (dog, car)`.",
          "Add a `meronyms` lookup (`car -> ['wheel', 'engine']`) and contrast IS-A vs PART-OF."
        ],
        "communicationPrompt": "Explain to your partner why `'wheel'` is a meronym of `'car'` while `'sedan'` is a hyponym of `'car'`.",
        "solution": {
          "summary": "Hyponyms represent IS-A subtypes (`sedan IS-A car`), whereas meronyms represent PART-OF components (`wheel PART-OF car`).",
          "technicalSteps": [
            "Traverse hypernym chains to find LCH and compute Wu-Palmer."
          ],
          "codeOrWorkedExample": "depth = {\"entity\": 1, \"animal\": 2, \"canine\": 3, \"dog\": 4, \"wolf\": 4, \"vehicle\": 2, \"car\": 3}\nparent = {\"dog\": \"canine\", \"wolf\": \"canine\", \"canine\": \"animal\", \"animal\": \"entity\", \"car\": \"vehicle\", \"vehicle\": \"entity\"}\ndef anc(x):\n    res = [x]\n    while x in parent: x = parent[x]; res.append(x)\n    return res\ndef wup(a, b):\n    la, lb = anc(a), anc(b)\n    lch = next(n for n in la if n in lb)\n    return (2 * depth[lch]) / (depth[a] + depth[b])\nprint(\"wup(dog, wolf):\", round(wup(\"dog\", \"wolf\"), 2))\nprint(\"wup(dog, car) :\", round(wup(\"dog\", \"car\"), 2))",
          "language": "python",
          "expectedOutput": "wup(dog, wolf): 0.75\nwup(dog, car) : 0.29",
          "keyTakeaway": "Taxonomic graphs support both qualitative (IS-A / PART-OF) and quantitative similarity queries."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Lemma Antonym & Pertainym Hunt",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs explore why WordNet stores `antonyms()` on *lemmas* rather than *synsets* and discuss lexical vs conceptual relations.",
        "points": [
          "Note: `good` vs `evil` (or `bad`), `wet` vs `dry` are lexical opposites.",
          "Explain why `antonyms()` lives on `Lemma` objects in WordNet (e.g., `wet` is the antonym of `dry`, not `arid` directly).",
          "Pairs list 3 adjective antonym pairs and 3 verb antonym pairs (`buy/sell`, `rise/fall`).",
          "Discuss with another pair how antonym links protect sentiment analyzers."
        ],
        "communicationPrompt": "Explain to peers why `hypernym/hyponym` links concepts (synsets) whereas `antonym` links specific word forms (lemmas).",
        "solution": {
          "summary": "Synsets group equivalent concepts; antonyms are lexicalized word-to-word oppositions stored on lemmas.",
          "technicalSteps": [
            "Query `synset.lemmas()[0].antonyms()` in NLTK WordNet."
          ],
          "codeOrWorkedExample": "ant_map = {\"good\": \"bad\", \"wet\": \"dry\", \"rise\": \"fall\"}\nfor w, a in ant_map.items():\n    print(f\"lemma '{w}' <-> antonym '{a}'\")",
          "language": "python",
          "expectedOutput": "lemma 'good' <-> antonym 'bad'\nlemma 'wet' <-> antonym 'dry'\nlemma 'rise' <-> antonym 'fall'",
          "keyTakeaway": "WordNet separates conceptual relations (synset-level) from lexical relations (lemma-level)."
        }
      },
      {
        "level": 4,
        "title": "Domain Ontology Extension Exercise",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students design a 6-node mini-WordNet subtree for a modern tech domain (`Cloud Computing` or `AI Models`) with definitions and meronyms.",
        "points": [
          "Pick 6 terms (e.g., `model -> transformer -> llm`, `tokenizer`, `attention_head`).",
          "Specify IS-A (`hypernym`) and PART-OF (`meronym`) links for each.",
          "Compute `wup` between 2 terms in your mini-ontology.",
          "Share your mini-ontology with a peer."
        ],
        "communicationPrompt": "Present your 6-node ontology tree cleanly in 30 seconds.",
        "solution": {
          "summary": "Extending WordNet-style ontologies to modern domains makes technical concepts searchable and structured.",
          "technicalSteps": [
            "Define `hypernym` and `meronym` dicts for the domain."
          ],
          "codeOrWorkedExample": "tech_tree = {\"llm\": \"transformer\", \"transformer\": \"neural_net\"}\nmeronyms = {\"transformer\": [\"attention_head\", \"feed_forward\"]}\nprint(\"IS-A:\", tech_tree, \"| PART-OF:\", meronyms)",
          "language": "python",
          "expectedOutput": "IS-A: {'llm': 'transformer', 'transformer': 'neural_net'} | PART-OF: {'transformer': ['attention_head', 'feed_forward']}",
          "keyTakeaway": "IS-A and PART-OF hierarchies organize any technical domain cleanly."
        }
      }
    ]
  },
  {
    "id": "u4-03",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 3,
    "slug": "understanding-synsets",
    "title": "Understanding Synsets",
    "subtitle": "WordNet synonym sets as machine-readable concept nodes",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Explain Understanding Synsets with clear linguistic examples.",
      "Implement and inspect Understanding Synsets programmatically in Python/NLTK.",
      "Apply Understanding Synsets to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "Concept Cards in the Library Index",
      "everydayExample": "Instead of filing 'book', 'volume', and 'tome' in three separate boxes, the librarian links them to one shared concept card.",
      "nlpMapping": "Each WordNet synset (like `book.n.01`) bundles synonymous lemmas, a definition (gloss), and usage examples.",
      "keyTakeaway": "A synset represents a single unique meaning, not just a spelling."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "A synset (synonym set) is the fundamental building block of WordNet. Each synset groups interchangeable lemmas that share one exact sense, tagged as `word.pos.number` (e.g., `book.n.01` vs `book.v.01`).",
      "keyPoints": [
        "Naming format: `lemma.pos.sense_index` (n=noun, v=verb, a=adj, r=adv).",
        "Every synset carries a human-written gloss (definition) and optional examples.",
        "One spelling can belong to many synsets (polysemy/homonymy)."
      ],
      "terminology": [
        {
          "term": "Synset",
          "definition": "A set of synonymous words expressing one distinct concept."
        },
        {
          "term": "Lemma",
          "definition": "A specific word form inside a synset."
        },
        {
          "term": "Gloss",
          "definition": "Short dictionary definition attached to a synset."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Understanding Synsets enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Query WordNet to inspect all synsets, POS tags, definitions, and example sentences for campus library terms.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-03-rq1",
        "question": "How does Understanding Synsets help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-03-rq2",
        "question": "What mistake can happen if Understanding Synsets is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Understanding Synsets systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Understanding Synsets.",
        "Validate the returned relation against the sentence meaning."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Understanding Synsets",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Understanding Synsets",
        "caption": "Semantic workflow for Understanding Synsets.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Understanding Synsets",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "s = \\big\\langle \\text{id}(s),\\; L(s),\\; \\text{gloss}(s),\\; E(s) \\big\\rangle",
        "explanation": "A WordNet synset s is a 4-tuple pairing a unique sense identifier with its synonym lemma set L(s), dictionary definition gloss(s), and usage examples E(s).",
        "variables": [
          {
            "symbol": "\\text{id}(s)",
            "meaning": "Canonical identifier (e.g., 'car.n.01')."
          },
          {
            "symbol": "L(s)",
            "meaning": "Set of synonymous lemmas sharing this concept."
          },
          {
            "symbol": "\\text{gloss}(s)",
            "meaning": "Natural-language definition of the concept."
          },
          {
            "symbol": "E(s)",
            "meaning": "Example sentences illustrating usage."
          }
        ],
        "illustration": "A synset groups interchangeable words ('car', 'auto', 'automobile') under one shared concept card with its definition and example sentences.",
        "example": "For id = 'car.n.01': L(s) = {'car', 'auto', 'automobile', 'machine', 'motorcar'}, gloss = 'a motor vehicle with four wheels', and E(s) = ['he needs a car to get to work']."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-03-understanding-synsets.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Understanding Synsets interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "List Synsets for 'book'",
          "language": "python",
          "code": "for s in wn.synsets('book')[:5]:\n    print(s.name(), '|', s.definition())",
          "explanation": "Inspect distinct noun and verb senses of 'book'.",
          "expectedOutput": "5 synset names and definitions"
        },
        {
          "cellNumber": 3,
          "title": "Filter by Part of Speech",
          "language": "python",
          "code": "noun_s = wn.synsets('book', pos=wn.NOUN)\nverb_s = wn.synsets('book', pos=wn.VERB)\nprint('Noun senses:', len(noun_s), '| Verb senses:', len(verb_s))",
          "explanation": "Separate noun senses from verb senses.",
          "expectedOutput": "Noun and verb sense counts"
        },
        {
          "cellNumber": 4,
          "title": "Inspect Lemmas in a Synset",
          "language": "python",
          "code": "s = wn.synset('book.n.01')\nprint('Lemmas:', [l.name() for l in s.lemmas()])",
          "explanation": "See synonymous words bundled inside book.n.01.",
          "expectedOutput": "['book']"
        },
        {
          "cellNumber": 5,
          "title": "View Usage Examples",
          "language": "python",
          "code": "for s in wn.synsets('bank', pos=wn.NOUN)[:4]:\n    print(s.name(), '->', s.examples())",
          "explanation": "Examples clarify how a synset is used in context.",
          "expectedOutput": "Usage examples per sense"
        },
        {
          "cellNumber": 6,
          "title": "Inspect Library Query Terms",
          "language": "python",
          "code": "for w in ['find', 'book', 'language', 'intelligence']:\n    print(w, 'has', len(wn.synsets(w)), 'synsets')",
          "explanation": "Check sense ambiguity across our story sentence.",
          "expectedOutput": "Synset counts per word"
        },
        {
          "cellNumber": 7,
          "title": "Direct Synset Lookup",
          "language": "python",
          "code": "comp = wn.synset('computer.n.01')\nprint(comp.name(), '| POS:', comp.pos(), '| Def:', comp.definition())",
          "explanation": "Fetch a specific known synset directly.",
          "expectedOutput": "computer.n.01 definition"
        },
        {
          "cellNumber": 8,
          "title": "Compare Sense Counts",
          "language": "python",
          "code": "most_ambig = max(['find', 'book', 'algorithm', 'library'], key=lambda w: len(wn.synsets(w)))\nprint('Most ambiguous term:', most_ambig)",
          "explanation": "Spot which word requires the most disambiguation.",
          "expectedOutput": "Most ambiguous term printed"
        }
      ]
    },
    "challenge": {
      "id": "u4-03-ch1",
      "title": "Synset Explorer Function",
      "problem": "Write a function `describe_word(word, pos=None)` that prints the count of synsets and the first 3 definitions.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "def describe_word(word, pos=None):\n    syns = wn.synsets(word, pos=pos)\n    print(f'{word}: {len(syns)} synsets')\n    for s in syns[:3]:\n        print(' -', s.name(), ':', s.definition())\ndescribe_word('library', wn.NOUN)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why does WordNet assign `run.v.01` vs `run.n.01` instead of merging all meanings of 'run' into one entry?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Understanding Synsets",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Understanding Synsets with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Understanding Synsets to a classmate in two sentences.",
        "solution": {
          "summary": "Understanding Synsets captures WordNet synonym sets as machine-readable concept nodes to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its WordNet synonym sets as machine-readable concept nodes.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "A synset represents a single unique meaning, not just a spelling."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Understanding Synsets",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying WordNet synonym sets as machine-readable concept nodes programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "for s in wn.synsets('book')[:5]:\n    print(s.name(), '|', s.definition())",
          "language": "python",
          "expectedOutput": "5 synset names and definitions",
          "keyTakeaway": "A synset represents a single unique meaning, not just a spelling."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Understanding Synsets",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Understanding Synsets",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Understanding Synsets for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed WordNet synonym sets as machine-readable concept nodes features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "A synset represents a single unique meaning, not just a spelling."
        }
      }
    ]
  },
  {
    "id": "u4-04",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 4,
    "slug": "alsr",
    "title": "ALSR",
    "subtitle": "Retained verbatim per official syllabus — flagged for academic confirmation",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Explain ALSR with clear linguistic examples.",
      "Implement and inspect ALSR programmatically in Python/NLTK.",
      "Apply ALSR to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "An Unlabelled Box in the Library Archive",
      "everydayExample": "When an archive box arrives marked only with an acronym 'ALSR', a careful archivist records the exact label on the catalog card and asks the department head to confirm its full title before filing it permanently.",
      "nlpMapping": "Per strict academic safeguard rules, the term 'ALSR' is preserved verbatim from Unit 4 of the updated official syllabus without silently reinterpreting it.",
      "keyTakeaway": "Always preserve ambiguous official syllabus wording and flag it transparently for academic verification."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "⚠️ Academic Verification Notice: The official updated B24EA0602 Unit 4 syllabus lists the standalone topic term 'ALSR' immediately after 'Understanding Synsets' and before 'Homonyms and Homographs'. Because the source document does not expand this acronym, we retain the exact wording 'ALSR' here and avoid asserting a speculative expansion. Pending confirmation from the Board of Studies / course coordinator, learners should note how lexical/semantic representations bridge WordNet synsets with downstream lexical relationships.",
      "keyPoints": [
        "Preserved verbatim from official syllabus Unit 4 item 4: `ALSR`.",
        "Do NOT silently replace with another algorithm or acronym without faculty confirmation.",
        "Contextually placed between `Understanding Synsets` and `Homonyms and Homographs` in Unit 4.",
        "Possible discussion points for academic verification: whether 'ALSR' refers to a specific lexical/semantic representation framework or an acronym typo in the source document."
      ],
      "terminology": [
        {
          "term": "ALSR",
          "definition": "Exact syllabus term retained pending official expansion/confirmation from the course committee."
        },
        {
          "term": "Academic Safeguard",
          "definition": "Practice of flagging ambiguous source terms rather than inventing unverified definitions."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding ALSR enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Document and verify the syllabus position of 'ALSR' between WordNet synsets and lexical relations, preparing a structured clarification note for faculty.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-04-rq1",
        "question": "How does ALSR help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-04-rq2",
        "question": "What mistake can happen if ALSR is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect ALSR systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for ALSR.",
        "Validate the returned relation against the sentence meaning."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "ALSR",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "ALSR",
        "caption": "Semantic workflow for ALSR.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "ALSR",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\text{ALSR}(w_1, w_2) \\equiv \\{ r \\in \\mathcal{R}_{\\text{lex}} \\mid (w_1, w_2) \\in r \\}",
        "explanation": "Following the official syllabus label ALSR (flagged for academic clarification), lexical-semantic analysis checks which formal relations r in R_lex hold between terms w_1 and w_2.",
        "variables": [
          {
            "symbol": "w_1, w_2",
            "meaning": "Pair of lexical items or synsets."
          },
          {
            "symbol": "\\mathcal{R}_{\\text{lex}}",
            "meaning": "Set of lexical-semantic relations (synonymy, antonymy, hyponymy, meronymy)."
          },
          {
            "symbol": "\\text{ALSR}(w_1, w_2)",
            "meaning": "Set of applicable lexical-semantic relations linking w_1 and w_2."
          }
        ],
        "illustration": "Given any pair of words, we test which edges in the lexical-semantic graph connect them—same-level (synonym/antonym), vertical (is-a), or part-whole (has-a).",
        "example": "For (w_1='dog', w_2='animal'): hypernymy holds ('dog' is-a 'animal'); for ('hot', 'cold'): antonymy holds."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-04-alsr.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore ALSR interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Syllabus Verification Record",
          "language": "python",
          "code": "status = {\n    'course': 'B24EA0602',\n    'unit': 'Unit 4 - Semantic and Sentiment Analysis',\n    'topic_order': 4,\n    'exact_term': 'ALSR',\n    'verification_status': 'Pending Academic Confirmation'\n}\nfor k, v in status.items():\n    print(f'{k}: {v}')",
          "explanation": "Record the exact syllabus metadata transparently.",
          "expectedOutput": "Structured verification record"
        },
        {
          "cellNumber": 3,
          "title": "Bridge: Synset-to-Relation Preview",
          "language": "python",
          "code": "s = wn.synset('book.n.01')\nprint('Synset:', s.name())\nprint('Lemmas:', [l.name() for l in s.lemmas()])\nprint('Hypernyms:', [h.name() for h in s.hypernyms()])",
          "explanation": "Inspect how WordNet links synsets to the lexical relations covered next in Unit 4.",
          "expectedOutput": "Synset, lemmas, and hypernyms"
        },
        {
          "cellNumber": 4,
          "title": "Check Context Neighbors",
          "language": "python",
          "code": "neighbors = ['3. Understanding Synsets', '4. ALSR (Flagged)', '5. Homonyms and Homographs']\nprint('Unit 4 Sequence:', ' -> '.join(neighbors))",
          "explanation": "Show where ALSR sits inside the Unit 4 sequence.",
          "expectedOutput": "Unit 4 neighbor sequence"
        },
        {
          "cellNumber": 5,
          "title": "Inspect Definition Overlap Placeholder",
          "language": "python",
          "code": "s1 = wn.synset('ai.n.01') if wn.synsets('ai') else wn.synset('artificial_intelligence.n.01')\nprint('Topic concept:', s1.name(), '|', s1.definition())",
          "explanation": "Illustrate checking canonical concept representations for our library query.",
          "expectedOutput": "Definition of AI synset"
        },
        {
          "cellNumber": 6,
          "title": "Checklist for Faculty Review",
          "language": "python",
          "code": "questions = [\n    '1. Confirm full expansion of ALSR.',\n    '2. Confirm prescribed textbook chapter and pages.',\n    '3. Confirm associated CO and Bloom level.'\n]\nprint('\\n'.join(questions))",
          "explanation": "Generate a ready-to-share clarification checklist.",
          "expectedOutput": "3 review questions"
        },
        {
          "cellNumber": 7,
          "title": "Note Preserved Without Alteration",
          "language": "python",
          "code": "assert status['exact_term'] == 'ALSR', 'Must preserve official wording!'\nprint('Audit safeguard passed.')",
          "explanation": "Verify the exact syllabus term is preserved.",
          "expectedOutput": "Audit safeguard passed."
        },
        {
          "cellNumber": 8,
          "title": "Next Approved Topics",
          "language": "python",
          "code": "print('Proceed to Topic 5: Homonyms and Homographs')",
          "explanation": "Continue seamlessly through Unit 4.",
          "expectedOutput": "Navigation note"
        }
      ]
    },
    "challenge": {
      "id": "u4-04-ch1",
      "title": "Draft Academic Clarification Note",
      "problem": "Write a short Python dictionary summarizing the clarification request for both Unit 4 'ALSR' and Lab B24EA0604 'Course Type'.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "clarifications = [\n    {'item': 'ALSR', 'location': 'Theory Unit 4 Topic 4', 'issue': 'Unexpanded acronym'},\n    {'item': 'Course Type: Theory', 'location': 'Lab B24EA0604 Header', 'issue': 'Practical lab labelled Theory'}\n]\nprint(clarifications)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why is documenting syllabus ambiguity better than guessing what an acronym stands for?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: ALSR",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define ALSR with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach ALSR to a classmate in two sentences.",
        "solution": {
          "summary": "ALSR captures Retained verbatim per official syllabus — flagged for academic confirmation to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its Retained verbatim per official syllabus — flagged for academic confirmation.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "Always preserve ambiguous official syllabus wording and flag it transparently for academic verification."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: ALSR",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying Retained verbatim per official syllabus — flagged for academic confirmation programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "status = {\n    'course': 'B24EA0602',\n    'unit': 'Unit 4 - Semantic and Sentiment Analysis',\n    'topic_order': 4,\n    'exact_term': 'ALSR',\n    'verification_status': 'Pending Academic Confirmation'\n}\nfor k, v in status.items():\n    print(f'{k}: {v}')",
          "language": "python",
          "expectedOutput": "Structured verification record",
          "keyTakeaway": "Always preserve ambiguous official syllabus wording and flag it transparently for academic verification."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: ALSR",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: ALSR",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using ALSR for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed Retained verbatim per official syllabus — flagged for academic confirmation features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "Always preserve ambiguous official syllabus wording and flag it transparently for academic verification."
        }
      }
    ]
  },
  {
    "id": "u4-05",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 5,
    "slug": "homonyms-and-homographs",
    "title": "Homonyms and Homographs",
    "subtitle": "Same spelling or sound, completely different unrelated meanings",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Understand",
    "learningObjectives": [
      "Explain Homonyms and Homographs with clear linguistic examples.",
      "Implement and inspect Homonyms and Homographs programmatically in Python/NLTK.",
      "Apply Homonyms and Homographs to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "Two Different Books With Identical Covers",
      "everydayExample": "'River bank' and 'money bank' share the exact spelling, just like 'lead' (metal) and 'lead' (to guide) share spelling but differ in pronunciation.",
      "nlpMapping": "When our library assistant reads 'book' or 'bat', it must check surrounding context words to avoid recommending baseball gear to a zoology student.",
      "keyTakeaway": "Homonyms share spelling and sound with unrelated meanings; homographs share spelling (pronunciation may differ)."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "Homonyms and homographs create classic lexical ambiguity in NLP because identical character strings map to unrelated concepts.",
      "keyPoints": [
        "Homonyms: same spelling & pronunciation, unrelated meanings (e.g., `bank` financial vs river; `bat` animal vs sports).",
        "Homographs: same spelling, possibly different pronunciation & meaning (e.g., `lead` /liːd/ guide vs /lɛd/ metal; `tear` cry vs rip).",
        "Distinct from polysemy, where senses share a common conceptual root (e.g., `head` of body vs `head` of department)."
      ],
      "terminology": [
        {
          "term": "Homonym",
          "definition": "Words sharing spelling and pronunciation with unrelated meanings."
        },
        {
          "term": "Homograph",
          "definition": "Words sharing identical spelling regardless of pronunciation."
        },
        {
          "term": "Polysemy",
          "definition": "Single word with multiple historically/conceptually related senses."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Homonyms and Homographs enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Identify unrelated WordNet senses of homonymous and homographic words and demonstrate context-based disambiguation.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-05-rq1",
        "question": "How does Homonyms and Homographs help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-05-rq2",
        "question": "What mistake can happen if Homonyms and Homographs is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Homonyms and Homographs systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Homonyms and Homographs.",
        "Validate the returned relation against the sentence meaning."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Homonyms and Homographs",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Homonyms and Homographs",
        "caption": "Semantic workflow for Homonyms and Homographs.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Homonyms and Homographs",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\text{Homonym}(w_1, w_2) \\iff \\text{form}(w_1) = \\text{form}(w_2) \\land \\text{sense}(w_1) \\neq \\text{sense}(w_2)",
        "explanation": "Homonyms share the exact same written/spoken surface form while carrying unrelated dictionary senses; homographs share spelling even if pronunciation differs.",
        "variables": [
          {
            "symbol": "w_1, w_2",
            "meaning": "Two distinct lexical entries."
          },
          {
            "symbol": "\\text{form}(w)",
            "meaning": "Written orthographic string (and optionally pronunciation)."
          },
          {
            "symbol": "\\text{sense}(w)",
            "meaning": "Underlying semantic concept / synset."
          }
        ],
        "illustration": "One spelling acts as a disguise for two completely separate concepts—only surrounding sentence context reveals which concept is active.",
        "example": "form('bat') = 'bat' for both bat.n.01 (nocturnal flying mammal) and bat.n.02 (wooden club in cricket/baseball), with disjoint senses."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-05-homonyms-and-homographs.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Homonyms and Homographs interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Homonym Example: 'bank'",
          "language": "python",
          "code": "for s in [wn.synset('bank.n.01'), wn.synset('depository_financial_institution.n.01')]:\n    print(s.name(), '|', s.definition())",
          "explanation": "Compare river bank vs financial bank.",
          "expectedOutput": "Two unrelated definitions"
        },
        {
          "cellNumber": 3,
          "title": "Homonym Example: 'bat'",
          "language": "python",
          "code": "for s in [wn.synset('bat.n.01'), wn.synset('bat.n.05')]:\n    print(s.name(), '|', s.definition())",
          "explanation": "Compare mammal bat vs cricket/baseball bat.",
          "expectedOutput": "Two unrelated definitions"
        },
        {
          "cellNumber": 4,
          "title": "Homograph Example: 'lead'",
          "language": "python",
          "code": "print('Noun:', wn.synset('lead.n.02').definition())\nprint('Verb:', wn.synset('lead.v.01').definition())",
          "explanation": "Lead (metal) vs lead (to guide) share spelling with different sounds.",
          "expectedOutput": "Metal vs guide definitions"
        },
        {
          "cellNumber": 5,
          "title": "Homograph Example: 'tear'",
          "language": "python",
          "code": "print('Tear (cry):', wn.synset('tear.n.01').definition())\nprint('Tear (rip):', wn.synset('tear.v.01').definition())",
          "explanation": "Different pronunciation, same spelling.",
          "expectedOutput": "Eye drop vs rip apart"
        },
        {
          "cellNumber": 6,
          "title": "Count All Senses",
          "language": "python",
          "code": "for w in ['bank', 'bat', 'lead', 'tear', 'bow']:\n    print(f'{w:6s} -> {len(wn.synsets(w))} synsets')",
          "explanation": "Show high sense multiplicity of homographs.",
          "expectedOutput": "Sense counts"
        },
        {
          "cellNumber": 7,
          "title": "Context Disambiguation Check",
          "language": "python",
          "code": "def classify_bank(sent):\n    s = sent.lower()\n    return 'river_bank' if any(k in s for k in ['river','water','shore']) else 'finance_bank'\nprint(classify_bank('She walked by the river bank.'))\nprint(classify_bank('She deposited cash in the bank.'))",
          "explanation": "Simple context cues separate unrelated senses.",
          "expectedOutput": "river_bank, finance_bank"
        },
        {
          "cellNumber": 8,
          "title": "Summary Table",
          "language": "python",
          "code": "print('Homonym  : same spelling, same sound, unrelated meaning (bank)')\nprint('Homograph: same spelling, maybe diff sound, diff meaning (lead, tear)')",
          "explanation": "Recap the clean textbook distinction.",
          "expectedOutput": "2-line summary"
        }
      ]
    },
    "challenge": {
      "id": "u4-05-ch1",
      "title": "Classify Ambiguous Word Pairs",
      "problem": "Inspect `bow.n.01` vs `bow.v.01` in WordNet and explain why 'bow' is a homograph.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "print(wn.synset('bow.n.01').definition())\nprint(wn.synset('bow.v.01').definition())\nprint('Same spelling, different pronunciation and meaning -> homograph.')",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do text-to-speech (TTS) systems struggle specifically with homographs like 'read', 'lead', and 'tear'?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Homonyms and Homographs",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Homonyms and Homographs with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Homonyms and Homographs to a classmate in two sentences.",
        "solution": {
          "summary": "Homonyms and Homographs captures Same spelling or sound, completely different unrelated meanings to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its Same spelling or sound, completely different unrelated meanings.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "Homonyms share spelling and sound with unrelated meanings; homographs share spelling (pronunciation may differ)."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Homonyms and Homographs",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying Same spelling or sound, completely different unrelated meanings programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "for s in [wn.synset('bank.n.01'), wn.synset('depository_financial_institution.n.01')]:\n    print(s.name(), '|', s.definition())",
          "language": "python",
          "expectedOutput": "Two unrelated definitions",
          "keyTakeaway": "Homonyms share spelling and sound with unrelated meanings; homographs share spelling (pronunciation may differ)."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Homonyms and Homographs",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Homonyms and Homographs",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Homonyms and Homographs for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed Same spelling or sound, completely different unrelated meanings features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "Homonyms share spelling and sound with unrelated meanings; homographs share spelling (pronunciation may differ)."
        }
      }
    ]
  },
  {
    "id": "u4-06",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 6,
    "slug": "synonyms-and-antonyms",
    "title": "Synonyms and Antonyms",
    "subtitle": "Words with similar meanings vs words expressing direct opposition",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain Synonyms and Antonyms with clear linguistic examples.",
      "Implement and inspect Synonyms and Antonyms programmatically in Python/NLTK.",
      "Apply Synonyms and Antonyms to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "Best Friends vs Opposites on the Shelf",
      "everydayExample": "On a thesaurus page, 'fast' sits next to 'quick' (synonyms) and across from 'slow' (antonym).",
      "nlpMapping": "Synonyms help our library assistant match 'book' with 'volume', while antonyms keep it from conflating 'helpful' reviews with 'unhelpful' ones.",
      "keyTakeaway": "In WordNet, synonymy connects lemmas inside a synset; antonymy links individual lemma pairs."
    },
    "relatedPracticals": [
      "experiment-04",
      "experiment-10"
    ],
    "background": {
      "summary": "Synonyms express identical or closely related meanings in context, enabling query expansion. Antonyms express opposite meanings and are crucial for sentiment analysis and contradiction detection.",
      "keyPoints": [
        "Synonymy is a synset-level relation (lemmas sharing the same synset).",
        "Antonymy is a lemma-level relation accessed via `lemma.antonyms()`.",
        "True 100% interchangeable synonyms are rare—context always matters."
      ],
      "terminology": [
        {
          "term": "Synonymy",
          "definition": "Words sharing similar or identical meaning in a given sense."
        },
        {
          "term": "Antonymy",
          "definition": "Words expressing opposing meanings (e.g., happy / unhappy)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Synonyms and Antonyms enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Extract synonyms and antonyms programmatically from WordNet for sentiment and search keywords.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-06-rq1",
        "question": "How does Synonyms and Antonyms help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-06-rq2",
        "question": "What mistake can happen if Synonyms and Antonyms is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Synonyms and Antonyms systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Synonyms and Antonyms.",
        "Validate the returned relation against the sentence meaning."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Synonyms and Antonyms",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Synonyms and Antonyms",
        "caption": "Semantic workflow for Synonyms and Antonyms.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Synonyms and Antonyms",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "w_1 \\sim_{\\text{syn}} w_2 \\iff \\exists s:\\, \\{w_1, w_2\\} \\subseteq L(s), \\qquad w_1 \\perp_{\\text{ant}} w_2 \\iff (w_1, w_2) \\in \\mathcal{A}",
        "explanation": "Synonyms belong to the same synset lemma set L(s) (interchangeable in context), whereas antonyms are linked by a symmetric opposition relation A at the lemma level.",
        "variables": [
          {
            "symbol": "w_1, w_2",
            "meaning": "Word lemmas being compared."
          },
          {
            "symbol": "L(s)",
            "meaning": "Lemma set of synset s."
          },
          {
            "symbol": "\\sim_{\\text{syn}}",
            "meaning": "Synonymy relation (shared synset)."
          },
          {
            "symbol": "\\perp_{\\text{ant}}",
            "meaning": "Antonymy relation (semantic opposition)."
          },
          {
            "symbol": "\\mathcal{A}",
            "meaning": "WordNet lemma-level antonym relation set."
          }
        ],
        "illustration": "Synonymy lives at the synset level (same concept box), while antonymy connects opposite lemmas across two contrasting concept boxes.",
        "example": "'good' and 'beneficial' share synsets (synonymy), whereas lemma 'good.a.01.good' links to 'bad.a.01.bad' in A (antonymy)."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-06-synonyms-and-antonyms.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Synonyms and Antonyms interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Extract Synonyms",
          "language": "python",
          "code": "def get_synonyms(word):\n    return sorted({l.name().replace('_', ' ') for s in wn.synsets(word) for l in s.lemmas()})\nprint('book:', get_synonyms('book')[:8])",
          "explanation": "Collect all lemmas sharing any synset with the target word.",
          "expectedOutput": "List of synonyms"
        },
        {
          "cellNumber": 3,
          "title": "Extract Antonyms",
          "language": "python",
          "code": "def get_antonyms(word):\n    return sorted({a.name().replace('_', ' ') for s in wn.synsets(word) for l in s.lemmas() for a in l.antonyms()})\nprint('good:', get_antonyms('good'))\nprint('happy:', get_antonyms('happy'))",
          "explanation": "Antonyms live on lemma objects in WordNet.",
          "expectedOutput": "Antonyms of good and happy"
        },
        {
          "cellNumber": 4,
          "title": "Compare Word Pairs",
          "language": "python",
          "code": "for w in ['fast', 'hot', 'begin', 'find']:\n    print(f'{w:6s} | syns={get_synonyms(w)[:3]} | ants={get_antonyms(w)[:3]}')",
          "explanation": "Inspect synonym and antonym sets side by side.",
          "expectedOutput": "4 formatted rows"
        },
        {
          "cellNumber": 5,
          "title": "Sentiment Flip Test",
          "language": "python",
          "code": "review_word = 'good'\nprint('Original:', review_word, '| Opposite:', get_antonyms(review_word)[:2])",
          "explanation": "Show how antonyms invert review polarity.",
          "expectedOutput": "good -> bad/evil"
        },
        {
          "cellNumber": 6,
          "title": "Query Expansion Demo",
          "language": "python",
          "code": "expanded = get_synonyms('find')[:5]\nprint('Query term find expands to:', expanded)",
          "explanation": "Expand search terms in our library assistant.",
          "expectedOutput": "Expanded synonym list"
        },
        {
          "cellNumber": 7,
          "title": "Check Context Safety",
          "language": "python",
          "code": "print('Careful: find.v.01 vs find.v.03 have different synonyms!')\nfor s in wn.synsets('find', pos=wn.VERB)[:2]:\n    print(s.name(), [l.name() for l in s.lemmas()])",
          "explanation": "Avoid blind query expansion across wrong senses.",
          "expectedOutput": "Two distinct synonym lists"
        },
        {
          "cellNumber": 8,
          "title": "Verify Antonym Symmetry",
          "language": "python",
          "code": "print('Antonym of bad includes good?', 'good' in get_antonyms('bad'))",
          "explanation": "Verify bidirectional antonymy.",
          "expectedOutput": "True"
        }
      ]
    },
    "challenge": {
      "id": "u4-06-ch1",
      "title": "Build a Polarity Opposites Lookup",
      "problem": "Given `['love', 'great', 'easy', 'clear']`, print each word with its WordNet antonyms.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "for w in ['love', 'great', 'easy', 'clear']:\n    ants = sorted({a.name() for s in wn.synsets(w) for l in s.lemmas() for a in l.antonyms()})\n    print(w, '->', ants)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do distributional embeddings (Word2Vec) sometimes place antonyms like 'hot' and 'cold' very close together?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Synonyms and Antonyms",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Synonyms and Antonyms with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Synonyms and Antonyms to a classmate in two sentences.",
        "solution": {
          "summary": "Synonyms and Antonyms captures Words with similar meanings vs words expressing direct opposition to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its Words with similar meanings vs words expressing direct opposition.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "In WordNet, synonymy connects lemmas inside a synset; antonymy links individual lemma pairs."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Synonyms and Antonyms",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying Words with similar meanings vs words expressing direct opposition programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "def get_synonyms(word):\n    return sorted({l.name().replace('_', ' ') for s in wn.synsets(word) for l in s.lemmas()})\nprint('book:', get_synonyms('book')[:8])",
          "language": "python",
          "expectedOutput": "List of synonyms",
          "keyTakeaway": "In WordNet, synonymy connects lemmas inside a synset; antonymy links individual lemma pairs."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Synonyms and Antonyms",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Synonyms and Antonyms",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Synonyms and Antonyms for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed Words with similar meanings vs words expressing direct opposition features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "In WordNet, synonymy connects lemmas inside a synset; antonymy links individual lemma pairs."
        }
      }
    ]
  },
  {
    "id": "u4-07",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 7,
    "slug": "hyponyms-and-hypernyms",
    "title": "Hyponyms and Hypernyms",
    "subtitle": "IS-A taxonomic hierarchies connecting specific words to broader categories",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain Hyponyms and Hypernyms with clear linguistic examples.",
      "Implement and inspect Hyponyms and Hypernyms programmatically in Python/NLTK.",
      "Apply Hyponyms and Hypernyms to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "Library Wing → Shelf → Book Title",
      "everydayExample": "A 'textbook' IS-A 'book', which IS-A 'publication', which IS-A 'work'. Going up gives hypernyms; going down gives hyponyms.",
      "nlpMapping": "When a student asks for 'books about AI', hypernym/hyponym links let the assistant recognize 'machine learning' and 'neural network' manuals as valid sub-types.",
      "keyTakeaway": "Hypernym = more general parent (superordinate); Hyponym = more specific child (subordinate)."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "Hyponymy and hypernymy organize concepts into a tree/DAG of IS-A inheritance relationships inside WordNet. They power semantic similarity metrics and taxonomy navigation.",
      "keyPoints": [
        "Hypernym (`hypernyms()`): parent / broader category (e.g., `dog` → `canine` → `mammal` → `animal`).",
        "Hyponym (`hyponyms()`): child / more specific type (e.g., `book` → `textbook`, `novel`, `manual`).",
        "Root hypernym paths allow computing Lowest Common Subsumer (LCS) between two concepts."
      ],
      "terminology": [
        {
          "term": "Hypernym",
          "definition": "A broader, more general category encompassing a concept (IS-A parent)."
        },
        {
          "term": "Hyponym",
          "definition": "A narrower, more specific subtype under a category (IS-A child)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Hyponyms and Hypernyms enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Traverse WordNet's IS-A hierarchy upward (hypernyms) and downward (hyponyms) for campus library concepts.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-07-rq1",
        "question": "How does Hyponyms and Hypernyms help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-07-rq2",
        "question": "What mistake can happen if Hyponyms and Hypernyms is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Hyponyms and Hypernyms systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Hyponyms and Hypernyms.",
        "Validate the returned relation against the sentence meaning."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Hyponyms and Hypernyms",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Hyponyms and Hypernyms",
        "caption": "Semantic workflow for Hyponyms and Hypernyms.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Hyponyms and Hypernyms",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "s_1 \\prec_{\\text{hyp}} s_2 \\iff s_2 \\in \\text{hypernyms}(s_1) \\iff s_1 \\in \\text{hyponyms}(s_2)",
        "explanation": "Hyponymy (more specific) and hypernymy (more general) form inverse 'is-a' edges in WordNet's taxonomic hierarchy.",
        "variables": [
          {
            "symbol": "s_1",
            "meaning": "Specific subordinate synset (hyponym)."
          },
          {
            "symbol": "s_2",
            "meaning": "General superordinate synset (hypernym)."
          },
          {
            "symbol": "\\prec_{\\text{hyp}}",
            "meaning": "Strict 'is-a-kind-of' taxonomic relation."
          }
        ],
        "illustration": "Moving up a hypernym arrow zooms out to a broader category; moving down a hyponym arrow zooms in to a narrower subtype.",
        "example": "Since 'poodle.n.01' is a kind of 'dog.n.01', 'dog.n.01' is a hypernym of 'poodle.n.01' and 'poodle.n.01' is a hyponym of 'dog.n.01'."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-07-hyponyms-and-hypernyms.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Hyponyms and Hypernyms interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Find Hypernyms (More General)",
          "language": "python",
          "code": "book = wn.synset('book.n.01')\nprint('Direct hypernyms:', [h.name() for h in book.hypernyms()])",
          "explanation": "Climb one level up the IS-A taxonomy.",
          "expectedOutput": "['publication.n.01']"
        },
        {
          "cellNumber": 3,
          "title": "Find Hyponyms (More Specific)",
          "language": "python",
          "code": "hypos = sorted(h.name() for h in book.hyponyms())\nprint('Sample hyponyms:', hypos[:8])",
          "explanation": "Inspect specific subtypes of 'book'.",
          "expectedOutput": "List of book subtypes"
        },
        {
          "cellNumber": 4,
          "title": "Full Hypernym Path to Root",
          "language": "python",
          "code": "path = book.hypernym_paths()[0]\nprint(' -> '.join(s.name().split('.')[0] for s in path))",
          "explanation": "Trace 'book' all the way up to 'entity'.",
          "expectedOutput": "entity -> ... -> publication -> book"
        },
        {
          "cellNumber": 5,
          "title": "Compare Two Concepts",
          "language": "python",
          "code": "dog = wn.synset('dog.n.01')\ncat = wn.synset('cat.n.01')\nprint('Lowest common hypernym:', dog.lowest_common_hypernyms(cat))",
          "explanation": "Shared ancestor reveals conceptual relatedness.",
          "expectedOutput": "[Synset('carnivore.n.01')]"
        },
        {
          "cellNumber": 6,
          "title": "Library Category Example",
          "language": "python",
          "code": "sci = wn.synset('science.n.01')\nprint('Subfields:', [h.name().split('.')[0] for h in sci.hyponyms()[:8]])",
          "explanation": "Discover academic disciplines below 'science'.",
          "expectedOutput": "Subfields of science"
        },
        {
          "cellNumber": 7,
          "title": "Depth in Taxonomy",
          "language": "python",
          "code": "print('entity depth:', wn.synset('entity.n.01').min_depth())\nprint('book depth:', book.min_depth())\nprint('textbook depth:', wn.synset('textbook.n.01').min_depth())",
          "explanation": "More specific terms sit deeper in the WordNet tree.",
          "expectedOutput": "Increasing depth numbers"
        },
        {
          "cellNumber": 8,
          "title": "Quick Mnemonic",
          "language": "python",
          "code": "print('HYPER = above / broader (vehicle). HYPO = below / specific (car).')",
          "explanation": "Simple memory anchor for exams.",
          "expectedOutput": "Mnemonic string"
        }
      ]
    },
    "challenge": {
      "id": "u4-07-ch1",
      "title": "Find Shared Ancestor",
      "problem": "Find the lowest common hypernym of `novel.n.01` and `textbook.n.01`.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "print(wn.synset('novel.n.01').lowest_common_hypernyms(wn.synset('textbook.n.01')))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why is WordNet's hypernym hierarchy a graph (DAG) rather than a strict single-parent tree?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Hyponyms and Hypernyms",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Hyponyms and Hypernyms with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Hyponyms and Hypernyms to a classmate in two sentences.",
        "solution": {
          "summary": "Hyponyms and Hypernyms captures IS-A taxonomic hierarchies connecting specific words to broader categories to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its IS-A taxonomic hierarchies connecting specific words to broader categories.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "Hypernym = more general parent (superordinate); Hyponym = more specific child (subordinate)."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Hyponyms and Hypernyms",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying IS-A taxonomic hierarchies connecting specific words to broader categories programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "book = wn.synset('book.n.01')\nprint('Direct hypernyms:', [h.name() for h in book.hypernyms()])",
          "language": "python",
          "expectedOutput": "['publication.n.01']",
          "keyTakeaway": "Hypernym = more general parent (superordinate); Hyponym = more specific child (subordinate)."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Hyponyms and Hypernyms",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Hyponyms and Hypernyms",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Hyponyms and Hypernyms for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed IS-A taxonomic hierarchies connecting specific words to broader categories features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "Hypernym = more general parent (superordinate); Hyponym = more specific child (subordinate)."
        }
      }
    ]
  },
  {
    "id": "u4-08",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 8,
    "slug": "holonyms-and-meronyms",
    "title": "Holonyms and Meronyms",
    "subtitle": "PART-OF and HAS-A structural relationships between wholes and their components",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Explain Holonyms and Meronyms with clear linguistic examples.",
      "Implement and inspect Holonyms and Meronyms programmatically in Python/NLTK.",
      "Apply Holonyms and Meronyms to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "A Book and Its Chapters, Pages & Cover",
      "everydayExample": "A 'book' (holonym) contains 'chapters' and 'pages' (meronyms). It is NOT an IS-A relation: a page is not a type of book—it is a part of a book.",
      "nlpMapping": "Understanding part-whole structure helps our library assistant answer queries like 'Which book contains a chapter on TextRank?'.",
      "keyTakeaway": "Holonym = the whole; Meronym = a component part (PART-OF / HAS-A)."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "Holonymy and meronymy capture compositional part-whole relationships, distinct from taxonomic IS-A relations (hypernym/hyponym).",
      "keyPoints": [
        "Meronym (`part_meronyms()`): component part of a whole (e.g., `wheel` of `car`, `page` of `book`).",
        "Holonym (`part_holonyms()`): the whole containing the part (e.g., `car` of `wheel`, `tree` of `branch`).",
        "Also includes substance meronyms (`wood` in `paper`) and member meronyms (`player` in `team`)."
      ],
      "terminology": [
        {
          "term": "Meronym",
          "definition": "A part/component belonging to a larger whole (PART-OF)."
        },
        {
          "term": "Holonym",
          "definition": "A whole entity that contains specified parts (HAS-A)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Holonyms and Meronyms enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Extract part/member/substance meronyms and holonyms in WordNet and contrast them with hypernyms/hyponyms.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-08-rq1",
        "question": "How does Holonyms and Meronyms help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-08-rq2",
        "question": "What mistake can happen if Holonyms and Meronyms is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Holonyms and Meronyms systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Holonyms and Meronyms.",
        "Validate the returned relation against the sentence meaning."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Holonyms and Meronyms",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Holonyms and Meronyms",
        "caption": "Semantic workflow for Holonyms and Meronyms.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Holonyms and Meronyms",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      },
      "mathRepresentation": {
        "formula": "s_{\\text{part}} \\sqsubseteq_{\\text{mer}} s_{\\text{whole}} \\iff s_{\\text{part}} \\in \\text{meronyms}(s_{\\text{whole}}) \\iff s_{\\text{whole}} \\in \\text{holonyms}(s_{\\text{part}})",
        "explanation": "Meronymy ('is-part-of') and holonymy ('has-part' / 'is-whole-of') capture structural part–whole relationships rather than 'is-a' inheritance.",
        "variables": [
          {
            "symbol": "s_{\\text{part}}",
            "meaning": "Component synset (meronym)."
          },
          {
            "symbol": "s_{\\text{whole}}",
            "meaning": "Composite whole synset (holonym)."
          },
          {
            "symbol": "\\sqsubseteq_{\\text{mer}}",
            "meaning": "Part-to-whole structural relation."
          }
        ],
        "illustration": "Unlike hypernyms (a wheel is NOT a kind of car), meronyms express physical or member composition (a wheel IS a part of a car).",
        "example": "For s_whole = 'tree.n.01': part_meronyms include 'trunk.n.01', 'branch.n.02', and 'leaf.n.01'; conversely, 'tree.n.01' is a part_holonym of 'leaf.n.01'."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-08-holonyms-and-meronyms.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Holonyms and Meronyms interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Part Meronyms of 'car'",
          "language": "python",
          "code": "car = wn.synset('car.n.01')\nprint('Car parts (meronyms):', [m.name().split('.')[0] for m in car.part_meronyms()[:10]])",
          "explanation": "List physical components of a car.",
          "expectedOutput": "List containing wheel, engine, etc."
        },
        {
          "cellNumber": 3,
          "title": "Part Holonyms of 'wheel'",
          "language": "python",
          "code": "wheel = wn.synset('wheel.n.01')\nprint('Wheel belongs to (holonyms):', [h.name().split('.')[0] for h in wheel.part_holonyms()])",
          "explanation": "Find wholes containing a wheel.",
          "expectedOutput": "List of holonyms"
        },
        {
          "cellNumber": 4,
          "title": "Library Example: 'tree'",
          "language": "python",
          "code": "tree = wn.synset('tree.n.01')\nprint('Parts:', [m.name().split('.')[0] for m in tree.part_meronyms()])\nprint('Member of:', [h.name().split('.')[0] for h in tree.member_holonyms()])",
          "explanation": "Compare part_meronyms (branch, root) with member_holonyms (forest).",
          "expectedOutput": "Parts and forest"
        },
        {
          "cellNumber": 5,
          "title": "Substance Meronyms",
          "language": "python",
          "code": "paper = wn.synset('paper.n.01')\nprint('Paper made of:', [m.name().split('.')[0] for m in paper.substance_meronyms()])",
          "explanation": "Material composition relation.",
          "expectedOutput": "Substance list"
        },
        {
          "cellNumber": 6,
          "title": "Contrast IS-A vs PART-OF",
          "language": "python",
          "code": "print('IS-A (Hypernym of car):', [h.name() for h in car.hypernyms()])\nprint('PART-OF (Meronym of car):', [m.name() for m in car.part_meronyms()[:3]])",
          "explanation": "Never confuse hyponyms/hypernyms with meronyms/holonyms.",
          "expectedOutput": "Clear contrast"
        },
        {
          "cellNumber": 7,
          "title": "Check Book Parts",
          "language": "python",
          "code": "book = wn.synset('book.n.01')\nprint('Book part meronyms:', [m.name() for m in book.part_meronyms()])",
          "explanation": "Inspect recorded components of a book in WordNet.",
          "expectedOutput": "Book parts if listed"
        },
        {
          "cellNumber": 8,
          "title": "Quick Exam Check",
          "language": "python",
          "code": "print('Keyboard -> Computer = Meronym (PART-OF)')\nprint('Computer -> Keyboard = Holonym (HAS-A)')",
          "explanation": "Easy mental check.",
          "expectedOutput": "2-line reminder"
        }
      ]
    },
    "challenge": {
      "id": "u4-08-ch1",
      "title": "Part-Whole Checker",
      "problem": "Inspect `part_meronyms()` of `computer.n.01` and `part_holonyms()` of `cpu.n.01`.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "print('Computer parts:', [m.name() for m in wn.synset('computer.n.01').part_meronyms()])\nprint('CPU holonyms:', [h.name() for h in wn.synset('central_processing_unit.n.01').part_holonyms()])",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Give one example where confusing a hyponym with a meronym would break a question-answering system.",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Holonyms and Meronyms",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Holonyms and Meronyms with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Holonyms and Meronyms to a classmate in two sentences.",
        "solution": {
          "summary": "Holonyms and Meronyms captures PART-OF and HAS-A structural relationships between wholes and their components to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its PART-OF and HAS-A structural relationships between wholes and their components.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "Holonym = the whole; Meronym = a component part (PART-OF / HAS-A)."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Holonyms and Meronyms",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying PART-OF and HAS-A structural relationships between wholes and their components programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "car = wn.synset('car.n.01')\nprint('Car parts (meronyms):', [m.name().split('.')[0] for m in car.part_meronyms()[:10]])",
          "language": "python",
          "expectedOutput": "List containing wheel, engine, etc.",
          "keyTakeaway": "Holonym = the whole; Meronym = a component part (PART-OF / HAS-A)."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Holonyms and Meronyms",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Holonyms and Meronyms",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Holonyms and Meronyms for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed PART-OF and HAS-A structural relationships between wholes and their components features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "Holonym = the whole; Meronym = a component part (PART-OF / HAS-A)."
        }
      }
    ]
  },
  {
    "id": "u4-09",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 9,
    "slug": "semantic-relationships-and-similarity",
    "title": "Semantic Relationships and Similarity",
    "subtitle": "Quantifying conceptual closeness across the WordNet graph using path and Wu-Palmer similarity",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain Semantic Relationships and Similarity with clear linguistic examples.",
      "Implement and inspect Semantic Relationships and Similarity programmatically in Python/NLTK.",
      "Apply Semantic Relationships and Similarity to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "Walking Between Aisles in the Library",
      "everydayExample": "'AI textbook' and 'NLP handbook' sit two shelves apart; 'AI textbook' and 'cooking recipe' sit in different buildings.",
      "nlpMapping": "Our library assistant scores how close two synsets are in the WordNet graph to rank related recommendations.",
      "keyTakeaway": "Semantic similarity measures closeness along the WordNet IS-A taxonomy."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "Semantic similarity quantifies how closely related two concepts are based on their positions in a taxonomy. Common WordNet metrics include Path Similarity (inverse shortest path length) and Wu-Palmer Similarity (relative depth of the Lowest Common Subsumer).",
      "keyPoints": [
        "Path Similarity: `1 / (shortest_path_length + 1)`, ranging in `(0, 1]`.",
        "Wu-Palmer Similarity (`wup_similarity`): considers both depth of LCS and depths of the two synsets.",
        "Synthesizes all lexical relations covered in Topics 5–8."
      ],
      "terminology": [
        {
          "term": "Path Similarity",
          "definition": "Inverse shortest-edge distance between two synsets in WordNet."
        },
        {
          "term": "Wu-Palmer Similarity",
          "definition": "Depth-weighted similarity using the Lowest Common Subsumer (LCS)."
        },
        {
          "term": "LCS",
          "definition": "Deepest shared ancestor synset of two concepts."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Semantic Relationships and Similarity enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Compare pairs of concepts using Path and Wu-Palmer similarity and interpret why closely related pairs score higher.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-09-rq1",
        "question": "How does Semantic Relationships and Similarity help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-09-rq2",
        "question": "What mistake can happen if Semantic Relationships and Similarity is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Semantic Relationships and Similarity systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Semantic Relationships and Similarity.",
        "Validate the returned relation against the sentence meaning."
      ],
      "mathRepresentation": {
        "formula": "\\text{WuP}(c_1, c_2) = \\frac{2 \\cdot \\text{depth}(\\text{LCS}(c_1, c_2))}{\\text{depth}(c_1) + \\text{depth}(c_2)}",
        "explanation": "Wu-Palmer scales the shared ancestor's depth relative to the combined depths of both concepts.",
        "variables": [
          {
            "symbol": "c_1, c_2",
            "meaning": "Two WordNet synsets being compared"
          },
          {
            "symbol": "\\text{LCS}(c_1, c_2)",
            "meaning": "Lowest Common Subsumer (deepest shared hypernym)"
          }
        ],
        "illustration": "Wu-Palmer (wup) similarity compares how deep two synsets sit below the root relative to the depth of their Lowest Common Subsumer (LCS)—deeper shared ancestors yield scores closer to 1.",
        "example": "If LCS('dog','cat') = 'carnivore' has depth 8, depth('dog') = 10, depth('cat') = 10: wup_sim = (2 * 8) / (10 + 10) = 16 / 20 = 0.80."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Semantic Relationships and Similarity",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Semantic Relationships and Similarity",
        "caption": "Semantic workflow for Semantic Relationships and Similarity.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Semantic Relationships and Similarity",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-09-semantic-relationships-and-similarity.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Semantic Relationships and Similarity interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet",
          "language": "python",
          "code": "import nltk\nfor res in ['wordnet', 'omw-1.4']:\n    try:\n        nltk.data.find(f'corpora/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.corpus import wordnet as wn\nprint('WordNet ready!')",
          "explanation": "Ensure WordNet resources are available in Google Colab or locally.",
          "expectedOutput": "WordNet ready!"
        },
        {
          "cellNumber": 2,
          "title": "Select Concept Pairs",
          "language": "python",
          "code": "pairs = [\n    ('car.n.01', 'automobile.n.01'),\n    ('car.n.01', 'bicycle.n.01'),\n    ('dog.n.01', 'cat.n.01'),\n    ('car.n.01', 'banana.n.01')\n]\nprint('Defined', len(pairs), 'pairs')",
          "explanation": "Include synonyms, siblings, related animals, and unrelated concepts.",
          "expectedOutput": "Defined 4 pairs"
        },
        {
          "cellNumber": 3,
          "title": "Compute Path Similarity",
          "language": "python",
          "code": "for a, b in pairs:\n    s1, s2 = wn.synset(a), wn.synset(b)\n    print(f'{a:18s} vs {b:18s} -> path={s1.path_similarity(s2):.3f}')",
          "explanation": "Shorter taxonomy distance yields higher path similarity.",
          "expectedOutput": "1.0 for car/automobile; very low for car/banana"
        },
        {
          "cellNumber": 4,
          "title": "Compute Wu-Palmer Similarity",
          "language": "python",
          "code": "for a, b in pairs:\n    s1, s2 = wn.synset(a), wn.synset(b)\n    print(f'{a:18s} vs {b:18s} -> wup={s1.wup_similarity(s2):.3f}')",
          "explanation": "Wu-Palmer rewards deep shared ancestors.",
          "expectedOutput": "Depth-weighted similarity scores"
        },
        {
          "cellNumber": 5,
          "title": "Inspect Shortest Path Distance",
          "language": "python",
          "code": "print('dog-cat dist:', wn.synset('dog.n.01').shortest_path_distance(wn.synset('cat.n.01')))\nprint('car-banana dist:', wn.synset('car.n.01').shortest_path_distance(wn.synset('banana.n.01')))",
          "explanation": "Verify the raw hop count driving path_similarity.",
          "expectedOutput": "Small vs large hop counts"
        },
        {
          "cellNumber": 6,
          "title": "Library Query Pair",
          "language": "python",
          "code": "s_book = wn.synset('book.n.01')\ns_novel = wn.synset('novel.n.01')\ns_pizza = wn.synset('pizza.n.01')\nprint('book-novel wup:', round(s_book.wup_similarity(s_novel), 3))\nprint('book-pizza wup:', round(s_book.wup_similarity(s_pizza), 3))",
          "explanation": "Connect back to our campus library assistant.",
          "expectedOutput": "High vs low similarity"
        },
        {
          "cellNumber": 7,
          "title": "Relation Summary Table",
          "language": "python",
          "code": "summary = [\n    ('Synonym', 'Same meaning', 'car / auto'),\n    ('Antonym', 'Opposite meaning', 'hot / cold'),\n    ('Hyponym', 'IS-A child', 'dog -> animal'),\n    ('Hypernym', 'IS-A parent', 'animal <- dog'),\n    ('Meronym', 'PART-OF', 'wheel -> car'),\n    ('Holonym', 'Whole HAS-A', 'car -> wheel')\n]\nfor r in summary:\n    print(f'{r[0]:10s} | {r[1]:18s} | {r[2]}')",
          "explanation": "Consolidate all Unit 4 lexical relationships in one clear table.",
          "expectedOutput": "6-row comparison table"
        },
        {
          "cellNumber": 8,
          "title": "Rank Most Similar Term",
          "language": "python",
          "code": "target = wn.synset('book.n.01')\ncands = ['textbook.n.01', 'dictionary.n.01', 'apple.n.01']\nranked = sorted(cands, key=lambda c: target.wup_similarity(wn.synset(c)), reverse=True)\nprint('Ranked closest to book:', ranked)",
          "explanation": "Use semantic similarity for smart catalog ranking.",
          "expectedOutput": "textbook/dictionary before apple"
        }
      ]
    },
    "challenge": {
      "id": "u4-09-ch1",
      "title": "Compare Path vs Wu-Palmer",
      "problem": "Compute both path_similarity and wup_similarity for `('book.n.01', 'magazine.n.01')` and `('book.n.01', 'journal.n.01')`.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "b = wn.synset('book.n.01')\nfor x in ['magazine.n.01', 'journal.n.01']:\n    s = wn.synset(x)\n    print(x, 'path=', round(b.path_similarity(s),3), 'wup=', round(b.wup_similarity(s),3))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why does Wu-Palmer similarity score two sibling animals higher than two top-level abstract nouns even if both are 2 hops apart?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Semantic Relationships and Similarity",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Semantic Relationships and Similarity with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Semantic Relationships and Similarity to a classmate in two sentences.",
        "solution": {
          "summary": "Semantic Relationships and Similarity captures Quantifying conceptual closeness across the WordNet graph using path and Wu-Palmer similarity to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its Quantifying conceptual closeness across the WordNet graph using path and Wu-Palmer similarity.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "Semantic similarity measures closeness along the WordNet IS-A taxonomy."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Semantic Relationships and Similarity",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying Quantifying conceptual closeness across the WordNet graph using path and Wu-Palmer similarity programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "pairs = [\n    ('car.n.01', 'automobile.n.01'),\n    ('car.n.01', 'bicycle.n.01'),\n    ('dog.n.01', 'cat.n.01'),\n    ('car.n.01', 'banana.n.01')\n]\nprint('Defined', len(pairs), 'pairs')",
          "language": "python",
          "expectedOutput": "Defined 4 pairs",
          "keyTakeaway": "Semantic similarity measures closeness along the WordNet IS-A taxonomy."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Semantic Relationships and Similarity",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Semantic Relationships and Similarity",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Semantic Relationships and Similarity for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed Quantifying conceptual closeness across the WordNet graph using path and Wu-Palmer similarity features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "Semantic similarity measures closeness along the WordNet IS-A taxonomy."
        }
      }
    ]
  },
  {
    "id": "u4-10",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 10,
    "slug": "word-sense-disambiguation",
    "title": "Word Sense Disambiguation",
    "subtitle": "Resolving ambiguous words (bank, bat, crane, mouse) using the Lesk algorithm",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "learningObjectives": [
      "Explain why lexical ambiguity makes WSD essential for translation and QA.",
      "Trace the dictionary-based Lesk algorithm step by step.",
      "Implement and evaluate NLTK's Lesk WSD on 'bank', 'bat', 'crane', and 'mouse', and identify its limitations."
    ],
    "analogy": {
      "title": "Choosing the Right Dictionary Entry Using Clues in the Sentence",
      "everydayExample": "If you read 'The cricketer swung the bat', words like 'cricketer' and 'swung' match the sports-equipment definition in your dictionary, not the flying-mammal definition.",
      "nlpMapping": "The Lesk algorithm counts word overlap between the target sentence's context and each WordNet synset's gloss (definition + examples), picking the highest overlap.",
      "keyTakeaway": "Context overlap turns dictionary definitions into a zero-training disambiguator."
    },
    "relatedPracticals": [
      "experiment-04"
    ],
    "background": {
      "summary": "Many common English words are ambiguous: 'bank' (financial vs river), 'bat' (animal vs sports club), 'crane' (bird vs construction machine), and 'mouse' (rodent vs computer device). Word Sense Disambiguation (WSD) automatically determines which sense of a word is active in a given sentence. Michael Lesk (1986) introduced a classic dictionary-based algorithm that compares the surrounding sentence words against each candidate sense's dictionary gloss.",
      "keyPoints": [
        "Lesk requires no labeled training data—only a lexical dictionary like WordNet.",
        "Simplified Lesk computes overlap between context_tokens and gloss_tokens(sense).",
        "Providing the word's POS tag (e.g., pos='n') improves Lesk accuracy by narrowing candidate synsets.",
        "Limitations: short dictionary glosses may share zero exact words with the sentence (vocabulary mismatch)."
      ],
      "terminology": [
        {
          "term": "Word Sense Disambiguation (WSD)",
          "definition": "Task of identifying which sense of a polysemous/homonymous word is used in context."
        },
        {
          "term": "Lesk Algorithm",
          "definition": "Dictionary-based WSD method maximizing overlap between sentence context and sense glosses."
        },
        {
          "term": "Gloss",
          "definition": "Dictionary definition and example sentences associated with a WordNet synset."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "In English-to-Hindi translation, 'mouse' translates to 'चूहा' (rodent) or 'माउस' (computer device) depending entirely on WSD.",
      "realWorldHook": "Voice assistants must know whether 'Play a bat sound' refers to wildlife or baseball.",
      "careerRelevance": "WSD concepts underpin contextual embeddings and entity linking."
    },
    "problemStatement": {
      "statement": "Disambiguate 'bank', 'bat', 'crane', and 'mouse' in contrasting sentence pairs using NLTK's Lesk algorithm and analyze any failure cases.",
      "inputs": "8 sentences featuring 4 ambiguous words in 2 senses each.",
      "expectedOutput": "Predicted WordNet synset and definition for each sentence.",
      "keyChallenges": [
        "Short glosses causing ties or zero-overlap fallbacks."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-10-rq1",
        "question": "Why does Lesk sometimes pick the wrong sense even when the context seems obvious to humans?",
        "hint": "What if the sentence says 'deposit money' and the gloss says 'financial institution'?",
        "explanation": "Exact word overlap fails when the sentence and gloss use synonyms ('money' vs 'currency') instead of identical words.",
        "sampleAnswer": "If the context and dictionary gloss use different synonyms without exact word overlap, Lesk cannot match them."
      },
      {
        "id": "u4-10-rq2",
        "question": "How does passing pos='n' to nltk.wsd.lesk help?",
        "hint": "Consider 'bat' as a noun vs verb.",
        "explanation": "Restricting to noun synsets eliminates irrelevant verb/adjective senses.",
        "sampleAnswer": "Filtering by POS reduces candidate synsets and prevents verb senses from winning on noun occurrences."
      }
    ],
    "methodology": {
      "overview": "Tokenize the context sentence, call nltk.wsd.lesk(tokens, target_word, pos='n'), and inspect the chosen synset's definition and overlap.",
      "algorithmSteps": [
        "Tokenize the input sentence and lowercase tokens.",
        "Fetch candidate synsets for the target word (optionally filtered by POS).",
        "For each synset, extract tokens from its definition + examples (gloss).",
        "Select the synset with maximum token overlap with the sentence context."
      ],
      "mathRepresentation": {
        "formula": "\\hat{s} = \\arg\\max_{s \\in \\text{Senses}(w)} |\\text{Context}(w) \\cap \\text{Gloss}(s)|",
        "explanation": "Simplified Lesk objective selecting the sense with largest word overlap.",
        "variables": [
          {
            "symbol": "\\text{Context}(w)",
            "meaning": "Set of content words in the sentence around w"
          },
          {
            "symbol": "\\text{Gloss}(s)",
            "meaning": "Set of content words in synset s's definition and examples"
          }
        ],
        "illustration": "Simplified Lesk disambiguates a target word by counting how many content words overlap between each candidate synset's gloss/examples and the surrounding sentence context.",
        "example": "For 'I deposited cash at the bank': Context = {'deposited','cash'}; Gloss('bank.n.02') = 'financial institution accepting deposits' shares 'deposit', beating 'bank.n.01' ('sloping land', 0 overlap)."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "'Click the computer mouse'",
          "operation": "Lesk(tokens, 'mouse', 'n')",
          "output": "Compare rodent vs device gloss"
        },
        {
          "stage": "Process",
          "input": "Overlap('computer', gloss)",
          "operation": "Count matches",
          "output": "mouse.n.04 wins"
        },
        {
          "stage": "Output",
          "input": "Chosen synset",
          "operation": "Print definition",
          "output": "hand-operated electronic device"
        }
      ],
      "diagram": {
        "title": "Lesk Word Sense Disambiguation Flow",
        "caption": "Matching sentence context against candidate WordNet glosses.",
        "type": "flow",
        "nodes": [
          {
            "id": "sent",
            "label": "Context Sentence",
            "sublabel": "e.g., 'Click the mouse'"
          },
          {
            "id": "syns",
            "label": "WordNet Senses",
            "sublabel": "Rodent vs Device"
          },
          {
            "id": "ov",
            "label": "Gloss Overlap",
            "sublabel": "|Context ∩ Gloss|",
            "highlight": true
          },
          {
            "id": "win",
            "label": "Best Synset",
            "sublabel": "Highest overlap",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Machine Translation",
        "application": "Selecting the correct target-language word for polysemous source words.",
        "impact": "Prevents embarrassing mistranslations."
      },
      {
        "domain": "Information Retrieval",
        "application": "Filtering search results to the intended sense of 'jaguar' (animal vs car).",
        "impact": "Improves search precision."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-10-word-sense-disambiguation.ipynb",
      "primaryLanguage": "python",
      "overview": "Implement and evaluate NLTK Lesk WSD on bank, bat, crane, and mouse.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup NLTK WordNet & Lesk",
          "language": "python",
          "code": "import nltk\nfor pkg in ['wordnet', 'punkt', 'punkt_tab']:\n    try:\n        nltk.data.find(f'corpora/{pkg}' if pkg=='wordnet' else f'tokenizers/{pkg}')\n    except LookupError:\n        nltk.download(pkg, quiet=True)\nfrom nltk.wsd import lesk\nfrom nltk.corpus import wordnet as wn\nprint('Lesk WSD ready!')",
          "explanation": "Ensure WordNet and tokenizer resources are available.",
          "expectedOutput": "Lesk WSD ready!"
        },
        {
          "cellNumber": 2,
          "title": "Disambiguate 'bank'",
          "language": "python",
          "code": "s1 = 'I deposited cash at the bank branch today.'\ns2 = 'We sat on the grassy river bank watching boats.'\nfor s in [s1, s2]:\n    res = lesk(s.lower().split(), 'bank', pos='n')\n    print(s)\n    print(' ->', res.name(), ':', res.definition())",
          "explanation": "Test Lesk on financial vs river bank.",
          "expectedOutput": "Distinct synsets for finance vs river"
        },
        {
          "cellNumber": 3,
          "title": "Disambiguate 'bat'",
          "language": "python",
          "code": "b1 = 'The baseball player swung the wooden bat.'\nb2 = 'A nocturnal bat flew out of the dark cave.'\nfor s in [b1, b2]:\n    res = lesk(s.lower().split(), 'bat', pos='n')\n    print(s, '->', res.name(), ':', res.definition())",
          "explanation": "Test Lesk on sports equipment vs nocturnal mammal.",
          "expectedOutput": "Appropriate synsets"
        },
        {
          "cellNumber": 4,
          "title": "Disambiguate 'crane'",
          "language": "python",
          "code": "c1 = 'The tall crane lifted heavy steel beams at the construction site.'\nc2 = 'A white crane waded in the wetland marsh.'\nfor s in [c1, c2]:\n    res = lesk(s.lower().split(), 'crane', pos='n')\n    print(s, '->', res.name(), ':', res.definition())",
          "explanation": "Test Lesk on construction machine vs bird.",
          "expectedOutput": "Machine vs bird synsets"
        },
        {
          "cellNumber": 5,
          "title": "Disambiguate 'mouse'",
          "language": "python",
          "code": "m1 = 'Click the left button on the computer mouse.'\nm2 = 'The cat chased a tiny mouse across the kitchen floor.'\nfor s in [m1, m2]:\n    res = lesk(s.lower().split(), 'mouse', pos='n')\n    print(s, '->', res.name(), ':', res.definition())",
          "explanation": "Test Lesk on computer device vs rodent.",
          "expectedOutput": "Device vs animal synsets"
        },
        {
          "cellNumber": 6,
          "title": "Inspect All Candidate Glosses",
          "language": "python",
          "code": "for syn in wn.synsets('mouse', pos='n'):\n    print(syn.name(), '->', syn.definition())",
          "explanation": "Understand why certain words appear in the glosses.",
          "expectedOutput": "All noun synsets of mouse"
        },
        {
          "cellNumber": 7,
          "title": "Custom Simplified Lesk with Extended Glosses",
          "language": "python",
          "code": "def extended_lesk(context_words, word):\n    ctx = set(w.strip('.,!?').lower() for w in context_words)\n    best, best_score = None, -1\n    for syn in wn.synsets(word, pos='n'):\n        gloss = syn.definition() + ' ' + ' '.join(h.definition() for h in syn.hypernyms())\n        g_words = set(gloss.lower().split())\n        score = len(ctx & g_words)\n        if score > best_score:\n            best, best_score = syn, score\n    return best, best_score\nprint(extended_lesk('the mouse ate cheese in the trap'.split(), 'mouse'))",
          "explanation": "Extend Lesk by including hypernym definitions to reduce vocabulary mismatch.",
          "expectedOutput": "Best synset with overlap count"
        },
        {
          "cellNumber": 8,
          "title": "Limitation Note",
          "language": "python",
          "code": "print('Lesk is fast and unsupervised, but modern contextual transformers (BERT) achieve much higher WSD accuracy.')",
          "explanation": "Summarize strengths and limitations.",
          "expectedOutput": "Limitation note"
        }
      ]
    },
    "challenge": {
      "id": "u4-10-ch1",
      "title": "Stopword-Filtered Lesk",
      "problem": "Remove common stopwords ('the', 'a', 'in', 'on', 'of') from both context and gloss before counting overlap, and check if predictions become cleaner.",
      "input": "Sentence 'The crane is on the river bank.'",
      "expectedOutput": "Cleaner overlap driven only by content words.",
      "constraints": [
        "Filter stopwords before set intersection."
      ],
      "hints": [
        "Subtract {'the','a','is','on','in','of'} from both sets."
      ],
      "evaluationCriteria": [
        "Stopword subtraction applied",
        "Returns accurate synset"
      ],
      "sampleSolution": "sw = {'the','a','is','on','in','of','at','to'}\n# Subtract sw from ctx and g_words before len(ctx & g_words)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why does adding hypernym definitions to Extended Lesk help when a sentence uses a broad clue word?",
      "pairGuidance": "Think about 'cheetah' vs 'cat' vs 'animal'.",
      "sampleResponses": [
        {
          "persona": "NLP Student",
          "response": "Hypernym glosses bring in broader category words that may appear in the context sentence."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Word Sense Disambiguation: Extended Lesk & Supervised WSD Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher contrasts Knowledge-Based WSD (Simplified & Extended Lesk) with Supervised WSD (word-expert classifiers) and MFS fallback.",
        "points": [
          "Show Simplified Lesk failing when context `'He sat on the bank'` has 0 exact overlap with `'sloping land beside water'`.",
          "Demonstrate **Extended Lesk**: include glosses of hypernyms, hyponyms, and example sentences!",
          "Explain **Supervised WSD**: train a classifier per ambiguous word using collocation (`prev_word`, `next_word`) + context window (`±5` words).",
          "Highlight the **knowledge-acquisition bottleneck**: supervised WSD needs labeled examples for *every* ambiguous word."
        ],
        "communicationPrompt": "Tell your neighbor why Supervised WSD trained on `'interest'` cannot disambiguate `'plant'`.",
        "solution": {
          "summary": "Extended Lesk + MFS gives broad zero-shot coverage via WordNet; Supervised WSD gives higher accuracy where labeled data exists.",
          "technicalSteps": [
            "Expand sense signature with gloss + examples + hypernym gloss.",
            "Fall back to `synsets[0]` (MFS) on 0-overlap ties."
          ],
          "codeOrWorkedExample": "senses = [\n    (\"bank.n.01 (river)\", set(\"sloping land beside body of water river shore sat\".split())),\n    (\"bank.n.02 (finance)\", set(\"financial institution money deposit cash loan\".split()))\n]\nctx = set(\"he sat on the bank\".split())\nbest = max(senses, key=lambda s: len(ctx & s[1]))\nprint(\"Extended Lesk winner:\", best[0])",
          "language": "python",
          "expectedOutput": "Extended Lesk winner: bank.n.01 (river)",
          "keyTakeaway": "Adding example sentences and hypernym glosses dramatically reduces Lesk zero-overlap failures."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Stopword-Filtered Lesk Scorer",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class fix a common Lesk bug where stopwords (`the`, `of`, `a`) cause fake overlap ties; pairs verify the fix.",
        "points": [
          "Show `'a financial institution of the city'` matching `'the'` and `'of'` in `'the bank of the river'`!",
          "Remove stopwords (`STOP = {'the', 'a', 'of', 'on', 'in', 'to', 'and'}`) from BOTH context and glosses.",
          "Pairs test `'I deposited money at the bank'` before and after stopword removal.",
          "Verify `deposit/money` cleanly selects `finance`."
        ],
        "communicationPrompt": "Explain to your partner why removing stopwords is mandatory before computing Lesk gloss overlap.",
        "solution": {
          "summary": "Without stopword filtering, function words (`the`, `of`, `a`) dominate overlap counts and cause random sense errors.",
          "technicalSteps": [
            "Subtract `STOP` from both context set and gloss set."
          ],
          "codeOrWorkedExample": "STOP = {\"the\", \"a\", \"of\", \"on\", \"in\", \"at\", \"i\"}\nctx = set(\"i deposited cash at the bank\".split()) - STOP\ng_fin = set(\"institution of cash and money\".split()) - STOP\ng_riv = set(\"land on the side of a river\".split()) - STOP\nprint(\"Finance overlap:\", ctx & g_fin, \"| River overlap:\", ctx & g_riv)",
          "language": "python",
          "expectedOutput": "Finance overlap: {'cash'} | River overlap: set()",
          "keyTakeaway": "Filter stopwords from both context and glosses in Lesk WSD."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Designing a Hybrid WSD Router",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs design a 3-tier WSD router (`Supervised -> Extended Lesk -> MFS`) and trace 3 test words through it.",
        "points": [
          "Tier 1: Word has labeled training model (`'interest'`) -> Supervised WSD.",
          "Tier 2: Word has no training data (`'plant'`) -> Extended Lesk.",
          "Tier 3: Overlap is 0 or tied -> Most Frequent Sense (`synsets[0]`).",
          "Trace `'interest'`, `'plant'`, and `'bat'` (with 0-overlap context) and present to another pair."
        ],
        "communicationPrompt": "Explain to peers why Most-Frequent-Sense (MFS) is a surprisingly strong baseline in WSD.",
        "solution": {
          "summary": "A 3-tier hybrid router combines supervised accuracy on common words with WordNet + MFS fallback everywhere else.",
          "technicalSteps": [
            "Check `supervised_models`, else `extended_lesk`, else `mfs`."
          ],
          "codeOrWorkedExample": "def wsd_route(word, has_sup, lesk_score):\n    if has_sup: return \"Tier 1: Supervised WSD\"\n    if lesk_score > 0: return \"Tier 2: Extended Lesk\"\n    return \"Tier 3: MFS Fallback\"\n\nprint(wsd_route(\"interest\", True, 0))\nprint(wsd_route(\"plant\", False, 2))\nprint(wsd_route(\"bat\", False, 0))",
          "language": "python",
          "expectedOutput": "Tier 1: Supervised WSD\nTier 2: Extended Lesk\nTier 3: MFS Fallback",
          "keyTakeaway": "Hybrid WSD guarantees 100% coverage without sacrificing supervised precision."
        }
      },
      {
        "level": 4,
        "title": "Collocation vs. Bag-of-Words WSD Features",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students compare local collocation features (`prev_word`, `next_word`) vs topical BoW features on `'interest'` and `'bass'`.",
        "points": [
          "Write 2 sentences for `'bass'` (music vs fish) and `'interest'` (finance vs curiosity).",
          "Identify the 1-word collocation (`'bass guitar'`, `'interest rate'`) vs broad topical words (`'lake'`, `'loan'`).",
          "Write 2 sentences explaining why both feature types are included in Supervised WSD.",
          "Share with a classmate."
        ],
        "communicationPrompt": "Explain the difference between a local collocation feature and a topical co-occurrence feature.",
        "solution": {
          "summary": "Collocations capture immediate syntactic companions (`interest rate`); topical BoW captures document-wide context (`bank`, `loan`).",
          "technicalSteps": [
            "Extract `word_{i-1}`, `word_{i+1}`, and `±5` bag-of-words."
          ],
          "codeOrWorkedExample": "feats = {\"prev\": \"interest\", \"next\": \"rate\", \"topic_window\": [\"bank\", \"loan\"]}\nprint(\"WSD features:\", feats)",
          "language": "python",
          "expectedOutput": "WSD features: {'prev': 'interest', 'next': 'rate', 'topic_window': ['bank', 'loan']}",
          "keyTakeaway": "Combining local collocations with topical context maximizes WSD accuracy."
        }
      }
    ]
  },
  {
    "id": "u4-11",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 11,
    "slug": "named-entity-recognition",
    "title": "Named Entity Recognition",
    "subtitle": "Extracting Person, Organization, Location, Date, Time, and Monetary entities",
    "track": "python",
    "estimatedMinutes": 40,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Apply",
    "learningObjectives": [
      "Define Named Entity Recognition (NER) and its standard entity types (PERSON, ORG, GPE/LOC, DATE, TIME, MONEY).",
      "Implement rule-based NER using regular expressions and gazetteers.",
      "Run NLTK's POS-tagger + ne_chunk pipeline and compare rule-based vs statistical NER."
    ],
    "analogy": {
      "title": "Color-Coding a Newspaper with Six Highlighters",
      "everydayExample": "You read a business article with 6 highlighters: yellow for People, blue for Companies, green for Cities, pink for Dates, orange for Times, and purple for Money.",
      "nlpMapping": "NER scans raw text and labels spans with typed entity tags (PERSON, ORGANIZATION, LOCATION, DATE, TIME, MONEY).",
      "keyTakeaway": "NER turns unstructured sentences into queryable entity databases."
    },
    "relatedPracticals": [
      "experiment-06"
    ],
    "background": {
      "summary": "Named Entity Recognition (NER) locates and classifies rigid designators in text into predefined semantic categories: Person, Organization, Location/Geo-Political Entity (GPE), Date, Time, and Monetary values. Approaches range from fast rule-based regex + gazetteer lists (great for structured formats like dates, times, and currency) to statistical/neural sequence taggers like NLTK's ne_chunk, spaCy, and BiLSTM-CRF/Transformers.",
      "keyPoints": [
        "Standard entity categories: PERSON, ORGANIZATION, LOCATION/GPE, DATE, TIME, MONEY.",
        "Rule-based NER excels at rigid patterns (e.g., $1,200, ₹50,000, 10:30 AM, 15 August 2026).",
        "Statistical NER (NLTK ne_chunk) uses POS tags and capitalization/context features.",
        "Rule-based NER struggles with unseen names or ambiguous capitalized words ('Apple' fruit vs 'Apple' company)."
      ],
      "terminology": [
        {
          "term": "Named Entity Recognition (NER)",
          "definition": "Sequence-tagging task identifying and typing real-world entity mentions."
        },
        {
          "term": "Gazetteer",
          "definition": "A curated dictionary/list of known entity names (cities, companies, titles)."
        },
        {
          "term": "IOB Tagging",
          "definition": "Inside-Outside-Beginning scheme for marking multi-token entity spans."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Financial analysts track company mentions, hospitals redact patient names, and newsrooms auto-link people and places.",
      "realWorldHook": "When Gmail underlines 'tomorrow at 3:00 PM' to create a calendar invite, temporal NER is running.",
      "careerRelevance": "NER is essential for compliance redaction (PII), knowledge graphs, and RAG metadata filtering."
    },
    "problemStatement": {
      "statement": "Extract PERSON, ORGANIZATION, LOCATION, DATE, TIME, and MONEY entities from a news snippet using both rule-based regex/gazetteers and NLTK's ne_chunk.",
      "inputs": "A multi-sentence business/tech announcement.",
      "expectedOutput": "Structured entity dictionary from both rule-based and NLTK pipelines.",
      "keyChallenges": [
        "Ambiguity at sentence-initial capitalized words."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-11-rq1",
        "question": "Why is 'Apple' harder for a pure capitalization rule than '$4.5 million'?",
        "hint": "Can 'Apple' appear at the start of a sentence about fruit?",
        "explanation": "Capitalization alone cannot distinguish 'Apple' the company from 'Apple' at the start of a sentence.",
        "sampleAnswer": "Context is needed to distinguish proper organizations from capitalized common nouns, whereas currency symbols are unambiguous."
      },
      {
        "id": "u4-11-rq2",
        "question": "Why do production NER systems often combine regex rules with ML models?",
        "hint": "Think about dates/phones vs person names.",
        "explanation": "Regex handles exact dates, times, and money with 99%+ precision, while ML handles open-ended person/org names.",
        "sampleAnswer": "Rules capture structured patterns (MONEY, DATE, TIME) reliably while ML generalizes to unseen PERSON and ORG names."
      }
    ],
    "methodology": {
      "overview": "Run a hybrid pipeline: regex patterns for DATE, TIME, MONEY + gazetteer/title rules for PERSON/LOC, alongside NLTK's word_tokenize -> pos_tag -> ne_chunk.",
      "algorithmSteps": [
        "Define regex patterns for MONEY, DATE, and TIME.",
        "Define title-anchored regex (Dr./Mr./Ms. + Capitalized Name) and city gazetteers.",
        "Run NLTK pos_tag and ne_chunk to extract tree-labeled entities.",
        "Compare extracted entities and note edge cases."
      ],
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "News snippet",
          "operation": "Regex + NLTK ne_chunk",
          "output": "Tagged spans"
        },
        {
          "stage": "Process",
          "input": "Tagged spans",
          "operation": "Group by type",
          "output": "PERSON, ORG, LOC, DATE, TIME, MONEY"
        },
        {
          "stage": "Output",
          "input": "Entity dict",
          "operation": "Display",
          "output": "Structured JSON"
        }
      ],
      "diagram": {
        "title": "Hybrid Rule-Based + NLTK NER Pipeline",
        "caption": "Combining deterministic regex extractors with statistical chunking.",
        "type": "flow",
        "nodes": [
          {
            "id": "txt",
            "label": "Raw Text",
            "sublabel": "Unstructured prose"
          },
          {
            "id": "rx",
            "label": "Regex Extractors",
            "sublabel": "DATE, TIME, MONEY",
            "highlight": true
          },
          {
            "id": "pos",
            "label": "POS + ne_chunk",
            "sublabel": "PERSON, ORG, GPE",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Entity Record",
            "sublabel": "Structured output"
          }
        ]
      },
      "mathRepresentation": {
        "formula": "\\hat{y}_{1:n} = \\arg\\max_{y_{1:n} \\in \\mathcal{T}_{\\text{BIO}}^n} P(y_{1:n} \\mid w_{1:n})",
        "explanation": "Named Entity Recognition assigns each token w_i a BIO boundary-and-type tag (e.g., B-PER, I-PER, B-ORG, O) to extract multi-word entity spans.",
        "variables": [
          {
            "symbol": "w_{1:n}",
            "meaning": "Input token sequence of length n."
          },
          {
            "symbol": "y_{1:n}",
            "meaning": "Predicted BIO tag sequence."
          },
          {
            "symbol": "\\mathcal{T}_{\\text{BIO}}",
            "meaning": "BIO entity tagset (B-PER, I-PER, B-ORG, B-LOC, O)."
          }
        ],
        "illustration": "BIO tagging marks the Beginning of an entity with B-TYPE, Inside continuation tokens with I-TYPE, and Outside non-entities with O.",
        "example": "For ['Dr.', 'Abdul', 'Kalam', 'visited', 'Delhi']: BIO tags ['O', 'B-PER', 'I-PER', 'O', 'B-LOC'] group ('Abdul Kalam', PER) and ('Delhi', LOC)."
      }
    },
    "realWorldApplications": [
      {
        "domain": "Healthcare & Privacy",
        "application": "De-identifying patient names, dates, and hospitals before research sharing.",
        "impact": "Ensures HIPAA/privacy compliance."
      },
      {
        "domain": "Finance",
        "application": "Extracting company names and monetary figures from earnings calls.",
        "impact": "Automates market intelligence."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-11-named-entity-recognition.ipynb",
      "primaryLanguage": "python",
      "overview": "Rule-based and NLTK ne_chunk Named Entity Recognition across 6 entity types.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Sample Text with 6 Entity Types",
          "language": "python",
          "code": "text = (\n    'On 15 August 2026 at 10:30 AM, Dr. Ananya Rao from Infosys '\n    'announced a $2.5 million AI research grant in Bengaluru.'\n)\nprint(text)",
          "explanation": "Define a sentence containing DATE, TIME, PERSON, ORG, MONEY, and LOCATION.",
          "expectedOutput": "Sample text printed"
        },
        {
          "cellNumber": 2,
          "title": "Rule-Based DATE, TIME, MONEY",
          "language": "python",
          "code": "import re\ndates = re.findall(r'\\b\\d{1,2}\\s+[A-Z][a-z]+\\s+\\d{4}\\b', text)\ntimes = re.findall(r'\\b\\d{1,2}:\\d{2}\\s*(?:AM|PM)\\b', text)\nmoney = re.findall(r'\\$\\d+(?:\\.\\d+)?\\s*(?:million|billion)?', text)\nprint('DATE:', dates, 'TIME:', times, 'MONEY:', money)",
          "explanation": "Extract structured temporal and monetary entities with regex.",
          "expectedOutput": "15 August 2026, 10:30 AM, $2.5 million"
        },
        {
          "cellNumber": 3,
          "title": "Rule-Based PERSON & LOCATION",
          "language": "python",
          "code": "persons = re.findall(r'\\b(?:Dr|Mr|Ms|Prof)\\.\\s+[A-Z][a-z]+\\s+[A-Z][a-z]+', text)\nlocs = [c for c in ['Bengaluru', 'Mumbai', 'Delhi', 'London'] if c in text]\nprint('PERSON:', persons, 'LOCATION:', locs)",
          "explanation": "Use title-anchored regex and a city gazetteer.",
          "expectedOutput": "Dr. Ananya Rao, Bengaluru"
        },
        {
          "cellNumber": 4,
          "title": "Setup NLTK NER Resources",
          "language": "python",
          "code": "import nltk\nfor res in ['punkt', 'punkt_tab', 'averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng', 'maxent_ne_chunker', 'maxent_ne_chunker_tab', 'words']:\n    try:\n        nltk.download(res, quiet=True)\n    except Exception:\n        pass\nprint('NLTK NER resources ready!')",
          "explanation": "Download required NLTK tagger and chunker models safely.",
          "expectedOutput": "NLTK NER resources ready!"
        },
        {
          "cellNumber": 5,
          "title": "Run NLTK ne_chunk",
          "language": "python",
          "code": "tokens = nltk.word_tokenize(text)\ntagged = nltk.pos_tag(tokens)\ntree = nltk.ne_chunk(tagged)\nfor subtree in tree:\n    if hasattr(subtree, 'label'):\n        entity = ' '.join(w for w, _ in subtree.leaves())\n        print(f'{subtree.label():12s} -> {entity}')",
          "explanation": "Extract named entities using NLTK's statistical chunker.",
          "expectedOutput": "PERSON, ORGANIZATION, GPE entities"
        },
        {
          "cellNumber": 6,
          "title": "Merge Rule-Based & NLTK Entities",
          "language": "python",
          "code": "merged = {'DATE': dates, 'TIME': times, 'MONEY': money, 'PERSON': persons, 'LOCATION': locs}\nprint('Merged record:', merged)",
          "explanation": "Combine strengths of both approaches.",
          "expectedOutput": "Complete entity dictionary"
        },
        {
          "cellNumber": 7,
          "title": "Demonstrate Rule-Based Limitation",
          "language": "python",
          "code": "tricky = 'Apple fell from the tree while Apple released a phone.'\nprint('Naive capitalized words:', re.findall(r'\\b[A-Z][a-z]+\\b', tricky))",
          "explanation": "Show how naive capitalization mislabels fruit 'Apple' as an entity.",
          "expectedOutput": "['Apple', 'Apple']"
        },
        {
          "cellNumber": 8,
          "title": "Summary",
          "language": "python",
          "code": "print('NER demonstration complete!')",
          "explanation": "Confirmation.",
          "expectedOutput": "Completion message"
        }
      ]
    },
    "challenge": {
      "id": "u4-11-ch1",
      "title": "Indian Currency & Organization Extractor",
      "problem": "Extend the regex rules to also capture Indian Rupee amounts (e.g., 'Rs. 50,000' or '₹12 lakh') and 'University' / 'Technologies' organizations.",
      "input": "'REVA University invested Rs. 50,000 in Bengaluru.'",
      "expectedOutput": "ORG: REVA University, MONEY: Rs. 50,000.",
      "constraints": [
        "Use Python re."
      ],
      "hints": [
        "Match r'Rs\\.\\s*[\\d,]+' and r'[A-Z][A-Za-z]+\\s+(?:University|Technologies)'."
      ],
      "evaluationCriteria": [
        "Extracts both ORG and MONEY"
      ],
      "sampleSolution": "s = 'REVA University invested Rs. 50,000 in Bengaluru.'\nprint(re.findall(r'[A-Z][A-Za-z]+\\s+(?:University|Technologies)', s))\nprint(re.findall(r'Rs\\.\\s*[\\d,]+', s))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why do NER models trained on 1990s news text degrade on 2026 social media posts?",
      "pairGuidance": "Think about lowercase typing, slang, and brand names.",
      "sampleResponses": [
        {
          "persona": "NLP Engineer",
          "response": "Social media drops capitalization ('going to bengaluru'), breaking features learned from formal news."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "NER BIO Tagging, Transition Rules & Strict Span F1 Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates BIO encoding (`B-ORG`, `I-ORG`, `O`), illegal transitions (`O -> I-ORG`), and why strict Span-F1 beats token accuracy.",
        "points": [
          "Tag `'Apple Inc. acquired Beats in Los Angeles'` -> `[B-ORG, I-ORG, O, B-ORG, O, B-LOC, I-LOC]`.",
          "Show why token accuracy on `'O'`-heavy text (~85% `O`s) exaggerates model quality.",
          "Demonstrate strict Span-F1: predicting `Apple` (only `B-ORG`) instead of `Apple Inc.` is BOTH 1 FP and 1 FN!",
          "State BIO constraints: `O -> I-X` and `B-X -> I-Y` ($X \\ne Y$) are illegal."
        ],
        "communicationPrompt": "Tell your neighbor why partial entity match (`'Apple'` vs `'Apple Inc.'`) counts as 0 TP, 1 FP, and 1 FN in strict CoNLL NER.",
        "solution": {
          "summary": "Strict Span-F1 evaluates exact `(start, end, type)` entity spans, while BIO constraints prevent impossible tag sequences.",
          "technicalSteps": [
            "Convert BIO tags to `(start, end, type)` span sets.",
            "Compute Precision, Recall, and F1 on span sets."
          ],
          "codeOrWorkedExample": "gold = {(0, 2, \"ORG\"), (3, 4, \"ORG\"), (5, 7, \"LOC\")}\npred = {(0, 1, \"ORG\"), (3, 4, \"ORG\"), (5, 7, \"LOC\")}\ntp = len(gold & pred)\nfp = len(pred - gold)\nfn = len(gold - pred)\np, r = tp/(tp+fp), tp/(tp+fn)\nprint(f\"TP={tp} FP={fp} FN={fn} -> Span F1 = {2*p*r/(p+r):.3f}\")",
          "language": "python",
          "expectedOutput": "TP=2 FP=1 FN=1 -> Span F1 = 0.667",
          "keyTakeaway": "Always evaluate NER with strict Span-F1, never raw token accuracy."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: BIO-to-Spans Extractor & Validator",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class write a `bio_to_spans(tokens, tags)` parser and a BIO-transition validator; pairs test edge cases.",
        "points": [
          "Implement `bio_to_spans` handling `B-`, `I-`, and `O`, including an entity ending at the last token!",
          "Pairs test `['Apple', 'Inc.']` with `['B-ORG', 'I-ORG']` (entity at end of sentence—don't forget to flush!).",
          "Add a transition check flagging `O -> I-X` or `B-X -> I-Y`.",
          "Verify on 2 test sequences."
        ],
        "communicationPrompt": "Verify with your partner: What bug happens if you forget to flush `current_entity` after the loop finishes?",
        "solution": {
          "summary": "Flushing any open entity span after the token loop prevents losing sentence-final entities like `'Los Angeles'`.",
          "technicalSteps": [
            "Track `(start, ent_type)` while scanning `B-`/`I-`/`O`.",
            "Flush open span on `O`, new `B-`, or end of list."
          ],
          "codeOrWorkedExample": "def bio_to_spans(tags):\n    spans, start, etype = [], None, None\n    for i, t in enumerate(tags):\n        if t.startswith(\"B-\"):\n            if etype: spans.append((start, i, etype))\n            start, etype = i, t[2:]\n        elif t.startswith(\"I-\") and etype == t[2:]:\n            continue\n        else:\n            if etype: spans.append((start, i, etype))\n            start, etype = None, None\n    if etype: spans.append((start, len(tags), etype))\n    return spans\n\nprint(bio_to_spans([\"B-ORG\", \"I-ORG\", \"O\", \"B-LOC\", \"I-LOC\"]))",
          "language": "python",
          "expectedOutput": "[(0, 2, 'ORG'), (3, 5, 'LOC')]",
          "keyTakeaway": "Always flush open BIO spans at the end of the sequence."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Contextual vs. Gazetteer NER Disambiguation",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs analyze ambiguous entities (`'Jordan'`, `'Apple'`, `'Washington'`) and design contextual features to distinguish `PER` vs `LOC` vs `ORG`.",
        "points": [
          "Compare `'Michael Jordan'` (`PER`), `'Jordan River'` (`LOC`), `'Apple Inc.'` (`ORG`), `'apple pie'` (`O`).",
          "List 3 contextual features (`next_word == 'Inc.'`, `prev_word == 'in'`, `is_title`) that resolve ambiguity without relying solely on a fixed name list.",
          "Explain why gazetteer-only NER fails on unseen regional names (`'Indiranagar'`, `'Ananya'`).",
          "Present your contextual rules to another pair."
        ],
        "communicationPrompt": "Explain to peers why contextual cues generalize better than memorized name gazetteers.",
        "solution": {
          "summary": "Contextual patterns (`in <LOC>`, `<ORG> Inc.`, `Ms. <PER>`) generalize to unseen regional and emerging entities.",
          "technicalSteps": [
            "Combine capitalization shape with left/right trigger words."
          ],
          "codeOrWorkedExample": "rules = [\n    (\"in Bengaluru\", \"prev='in' + Title -> LOC\"),\n    (\"Ananya Rao\", \"Title + Title -> PER\"),\n    (\"Zeta Corp\", \"next='Corp' -> ORG\")\n]\nfor ex, clue in rules:\n    print(f\"{ex:<14} -> {clue}\")",
          "language": "python",
          "expectedOutput": "in Bengaluru   -> prev='in' + Title -> LOC\nAnanya Rao     -> Title + Title -> PER\nZeta Corp      -> next='Corp' -> ORG",
          "keyTakeaway": "Context features prevent geographic/cultural blind spots in NER."
        }
      },
      {
        "level": 4,
        "title": "Regional Entity Fairness Audit",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students test a rule/gazetteer NER on 5 Indian/regional names & cities and propose how to expand coverage.",
        "points": [
          "Write 5 sentences containing Indian names, organizations, and cities (`ISRO`, `Bengaluru`, `Kaveri`, `Rohan`).",
          "Tag them with BIO labels manually (gold) and run a simple baseline.",
          "Log which entities were missed (`FN`) and why.",
          "Share your audit with a classmate."
        ],
        "communicationPrompt": "Write 2 sentences explaining how diverse training data + context features reduce regional NER bias.",
        "solution": {
          "summary": "Evaluating NER on diverse regional entities exposes gazetteer gaps early.",
          "technicalSteps": [
            "Compare predicted spans against regional gold spans."
          ],
          "codeOrWorkedExample": "regional = [(\"ISRO\", \"B-ORG\"), (\"launched\", \"O\"), (\"from\", \"O\"), (\"Sriharikota\", \"B-LOC\")]\nprint(\"Regional gold BIO:\", regional)",
          "language": "python",
          "expectedOutput": "Regional gold BIO: [('ISRO', 'B-ORG'), ('launched', 'O'), ('from', 'O'), ('Sriharikota', 'B-LOC')]",
          "keyTakeaway": "Always include regional and domain entities in NER test suites."
        }
      }
    ]
  },
  {
    "id": "u4-12",
    "unitId": "unit-4",
    "moduleTitle": "Module 2: Sentiment Analysis",
    "order": 12,
    "slug": "sentiment-analysis",
    "title": "Sentiment Analysis",
    "subtitle": "Opinion mining, lexicon-based VADER vs machine learning classifiers, and real-world evaluation",
    "track": "python",
    "estimatedMinutes": 45,
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Evaluate",
    "learningObjectives": [
      "Classify opinions into Positive, Negative, and Neutral sentiment.",
      "Compare lexicon-based sentiment analysis (VADER) with supervised ML (TF-IDF + Logistic Regression/Naive Bayes).",
      "Interpret VADER compound scores and apply sentiment analysis to movie reviews, student feedback, and product reviews."
    ],
    "analogy": {
      "title": "A Mood Thermometer vs. a Trained Film Critic",
      "everydayExample": "A dictionary of happy/sad words with intensity multipliers ('VERY good!!') acts like a quick mood thermometer (VADER), while a critic who has read 10,000 labeled reviews learns subtle domain cues like 'predictable plot' (ML classifier).",
      "nlpMapping": "Lexicon-based VADER needs zero training data and handles punctuation/negation; ML classifiers learn domain-specific sentiment from labeled reviews.",
      "keyTakeaway": "Use VADER for fast general-purpose polarity; train ML models when domain nuance matters."
    },
    "relatedPracticals": [
      "experiment-10"
    ],
    "background": {
      "summary": "Sentiment Analysis (or Opinion Mining) automatically determines the emotional polarity—Positive, Negative, or Neutral—expressed in text. Two main paradigms exist: (1) Lexicon-based methods like NLTK's VADER (Valence Aware Dictionary and sEntiment Reasoner), which scores words from a curated sentiment lexicon and adjusts for negation ('not good'), boosters ('extremely'), and punctuation ('!!!'); and (2) Machine-Learning methods that train classifiers on labeled review datasets.",
      "keyPoints": [
        "VADER returns four scores: neg, neu, pos, and compound (normalized between -1 and +1).",
        "Standard VADER thresholds: compound >= 0.05 (Positive), <= -0.05 (Negative), else Neutral.",
        "Lexicon methods struggle with sarcasm ('Great, another flat tire!') and domain-specific idioms ('long battery life' vs 'long wait time').",
        "Supervised ML (TF-IDF + Naive Bayes / Logistic Regression) adapts to domain phrasing when labeled data is available."
      ],
      "terminology": [
        {
          "term": "Opinion Mining",
          "definition": "Extracting subjective attitudes, emotions, and evaluations from user-generated text."
        },
        {
          "term": "VADER",
          "definition": "Rule-and-lexicon sentiment analyzer tuned for social media, reviews, and short text."
        },
        {
          "term": "Compound Score",
          "definition": "Normalized aggregate VADER polarity score ranging from -1.0 (most negative) to +1.0 (most positive)."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Businesses, universities, and movie studios process millions of reviews and survey responses that cannot be read manually.",
      "realWorldHook": "E-commerce sites summarize 5,000 product reviews into '86% Positive' and university IQAC teams analyze end-semester student feedback.",
      "careerRelevance": "Sentiment analysis is one of the most widely deployed NLP applications in industry."
    },
    "problemStatement": {
      "statement": "Analyze movie reviews, student feedback, and product reviews using both NLTK VADER and a scikit-learn ML classifier, and evaluate accuracy and edge cases.",
      "inputs": "Mixed reviews across 3 domains (movies, student feedback, products) including negation and sarcasm.",
      "expectedOutput": "VADER compound scores, sentiment labels, and ML classifier comparison.",
      "keyChallenges": [
        "Negation, intensifiers, and sarcasm detection."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-12-rq1",
        "question": "Why does 'The movie was not bad at all!' confuse a naive positive-word counter?",
        "hint": "Look at 'not' + 'bad'.",
        "explanation": "A naive counter sees 'bad' and scores it negative; VADER detects the negation 'not' and flips polarity.",
        "sampleAnswer": "Negation reverses the polarity of 'bad', so a system must model negation scope rather than isolated words."
      },
      {
        "id": "u4-12-rq2",
        "question": "Why is 'long' positive in 'long battery life' (product review) but negative in 'long queue' (restaurant review)?",
        "hint": "Think about domain context.",
        "explanation": "Word polarity depends on the aspect/noun it modifies.",
        "sampleAnswer": "Domain-specific ML or aspect-based sentiment models learn which noun+adjective pairs are desirable."
      }
    ],
    "methodology": {
      "overview": "Run NLTK's SentimentIntensityAnalyzer on multi-domain reviews, threshold compound scores, and compare against a TF-IDF + MultinomialNB classifier.",
      "algorithmSteps": [
        "Download vader_lexicon and initialize SentimentIntensityAnalyzer().",
        "Compute polarity_scores(text) and classify via compound thresholds (±0.05).",
        "Test negation ('not good') and intensifiers ('AMAZING!!!').",
        "Train a TF-IDF + MultinomialNB classifier on labeled reviews and compare predictions."
      ],
      "mathRepresentation": {
        "formula": "\\text{compound} = \\frac{x}{\\sqrt{x^2 + \\alpha}}, \\quad \\alpha = 15",
        "explanation": "VADER normalizes the raw summed valence x into [-1, +1].",
        "variables": [
          {
            "symbol": "x",
            "meaning": "Sum of valence scores of sentiment words adjusted by rules"
          },
          {
            "symbol": "\\alpha",
            "meaning": "Normalization constant (default 15)"
          }
        ],
        "illustration": "VADER sums valence scores of sentiment-bearing words (adjusted for negation, intensifiers, and punctuation) and squashes the total with a normalization constant alpha = 15 into [-1, +1].",
        "example": "If raw summed valence x = 3.2 (e.g., 'great'=+3.1, '!'=+0.1): compound = 3.2 / sqrt(3.2^2 + 15) = 3.2 / 5.02 = +0.637 (>= 0.05 -> Positive)."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Movie / Student / Product reviews",
          "operation": "VADER polarity_scores",
          "output": "neg, neu, pos, compound"
        },
        {
          "stage": "Process",
          "input": "compound >= 0.05 / <= -0.05",
          "operation": "Thresholding",
          "output": "Positive / Negative / Neutral"
        },
        {
          "stage": "Output",
          "input": "Labeled reviews",
          "operation": "Compare with ML",
          "output": "Accuracy & error analysis"
        }
      ],
      "diagram": {
        "title": "Dual Sentiment Analysis Approaches",
        "caption": "Lexicon-based VADER vs Supervised Machine Learning.",
        "type": "flow",
        "nodes": [
          {
            "id": "rev",
            "label": "Review Text",
            "sublabel": "Movies / Feedback / Products"
          },
          {
            "id": "vad",
            "label": "VADER Lexicon",
            "sublabel": "Zero-shot + Rules",
            "highlight": true
          },
          {
            "id": "ml",
            "label": "TF-IDF + NB/LogReg",
            "sublabel": "Trained on domain",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Polarity + Score",
            "sublabel": "Pos / Neu / Neg"
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Cinema & Streaming",
        "application": "Tracking audience reception of movie trailers and reviews.",
        "impact": "Guides marketing and recommendations."
      },
      {
        "domain": "Higher Education",
        "application": "Analyzing end-of-semester student course feedback.",
        "impact": "Highlights teaching strengths and gaps."
      },
      {
        "domain": "E-Commerce",
        "application": "Flagging sudden spikes in negative product reviews.",
        "impact": "Alerts quality assurance teams early."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-12-sentiment-analysis.ipynb",
      "primaryLanguage": "python",
      "overview": "VADER sentiment analysis across movie reviews, student feedback, and product reviews, plus ML comparison.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup VADER Sentiment Analyzer",
          "language": "python",
          "code": "import nltk\ntry:\n    nltk.data.find('sentiment/vader_lexicon.zip')\nexcept LookupError:\n    nltk.download('vader_lexicon', quiet=True)\nfrom nltk.sentiment.vader import SentimentIntensityAnalyzer\nsia = SentimentIntensityAnalyzer()\nprint('VADER ready!')",
          "explanation": "Load NLTK's VADER lexicon safely.",
          "expectedOutput": "VADER ready!"
        },
        {
          "cellNumber": 2,
          "title": "Classify Helper Function",
          "language": "python",
          "code": "def vader_label(text):\n    scores = sia.polarity_scores(text)\n    c = scores['compound']\n    label = 'Positive' if c >= 0.05 else ('Negative' if c <= -0.05 else 'Neutral')\n    return label, c, scores\nprint(vader_label('The lecture was super clear and engaging!'))",
          "explanation": "Apply standard ±0.05 compound thresholds.",
          "expectedOutput": "('Positive', ...)"
        },
        {
          "cellNumber": 3,
          "title": "Multi-Domain Reviews (Movies, Student Feedback, Products)",
          "language": "python",
          "code": "samples = [\n    ('Movie', 'An extraordinary film with brilliant acting and a moving story!'),\n    ('Movie', 'Boring plot, terrible pacing, and wasted potential.'),\n    ('Student Feedback', 'The lab notebooks were helpful and the instructor explained concepts well.'),\n    ('Student Feedback', 'The syllabus was covered too fast without enough practice.'),\n    ('Product', 'Battery life is solid, though the screen is average.'),\n    ('Product', 'The package arrived on Tuesday.')\n]\nfor domain, txt in samples:\n    lbl, comp, _ = vader_label(txt)\n    print(f'[{domain:16s}] {lbl:8s} ({comp:+.3f}) | {txt}')",
          "explanation": "Evaluate VADER across 3 real-world domains.",
          "expectedOutput": "Polarity and compound scores for all 6 reviews"
        },
        {
          "cellNumber": 4,
          "title": "Negation & Booster Sensitivity",
          "language": "python",
          "code": "tests = [\n    'The lab is good',\n    'The lab is not good',\n    'The lab is VERY good!!!',\n    'The lab is not bad at all'\n]\nfor t in tests:\n    print(f'{t:30s} ->', vader_label(t)[:2])",
          "explanation": "Verify VADER handles negation, capitalization, and exclamation marks.",
          "expectedOutput": "Compound scores reflecting rules"
        },
        {
          "cellNumber": 5,
          "title": "Sarcasm Limitation Demo",
          "language": "python",
          "code": "sarcasm = 'Oh great, my laptop crashed right before submitting the exam!'\nprint('Sarcasm test:', vader_label(sarcasm)[:2])",
          "explanation": "Observe how 'great' can trick lexicon models on sarcastic text.",
          "expectedOutput": "Compound score analysis"
        },
        {
          "cellNumber": 6,
          "title": "Train Supervised ML Sentiment Classifier",
          "language": "python",
          "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\ntrain_texts = [\n    'loved this movie amazing acting', 'brilliant story and great music', 'wonderful helpful course',\n    'terrible boring waste of time', 'awful pacing and poor script', 'confusing slides and bad audio'\n]\ntrain_y = ['Positive']*3 + ['Negative']*3\nvec = TfidfVectorizer()\nX_tr = vec.fit_transform(train_texts)\nclf = MultinomialNB().fit(X_tr, train_y)\nprint('ML trained on', len(train_texts), 'reviews')",
          "explanation": "Train a supervised Multinomial Naive Bayes sentiment model.",
          "expectedOutput": "ML trained on 6 reviews"
        },
        {
          "cellNumber": 7,
          "title": "Compare VADER vs ML on Test Reviews",
          "language": "python",
          "code": "test_revs = ['amazing acting and wonderful story', 'boring and terrible script']\nfor r in test_revs:\n    ml_pred = clf.predict(vec.transform([r]))[0]\n    v_pred, v_comp, _ = vader_label(r)\n    print(f'{r} -> ML: {ml_pred} | VADER: {v_pred} ({v_comp:+.2f})')",
          "explanation": "Compare lexicon and ML predictions side by side.",
          "expectedOutput": "Matching Positive/Negative predictions"
        },
        {
          "cellNumber": 8,
          "title": "Summary",
          "language": "python",
          "code": "print('Sentiment analysis module complete!')",
          "explanation": "Confirmation.",
          "expectedOutput": "Completion message"
        }
      ]
    },
    "challenge": {
      "id": "u4-12-ch1",
      "title": "Course Feedback Dashboard Aggregator",
      "problem": "Given a list of 6 student feedback comments, compute the percentage of Positive, Neutral, and Negative comments and flag the single lowest-scoring comment for faculty review.",
      "input": "6 student feedback strings.",
      "expectedOutput": "Sentiment distribution (%) and lowest-compound comment.",
      "constraints": [
        "Use SentimentIntensityAnalyzer."
      ],
      "hints": [
        "Track counts in a dictionary and use min(comments, key=lambda c: sia.polarity_scores(c)['compound'])."
      ],
      "evaluationCriteria": [
        "Accurate percentage breakdown",
        "Flags most negative comment"
      ],
      "sampleSolution": "fb = ['Great course!', 'Too fast.', 'Okay overall.', 'Loved the labs!', 'Needs more examples.', 'Clear explanations.']\nworst = min(fb, key=lambda x: sia.polarity_scores(x)['compound'])\nprint('Needs attention:', worst)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "When analyzing student feedback with VADER, what ethical safeguards should an institution follow?",
      "pairGuidance": "Think about anonymization, small sample sizes, and never automating high-stakes faculty evaluations blindly.",
      "sampleResponses": [
        {
          "persona": "Academic Dean",
          "response": "Use sentiment aggregation only to spot broad themes, while human reviewers read actual comments in context."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Sentiment Analysis: Negation, 'but'-Contrast & Sarcasm Demo",
        "modeLabel": "Level 1 • Teacher Demo & Discussion",
        "durationMinutes": 15,
        "pedagogyFocus": "Teacher demonstrates why additive lexicon scoring fails on `'not bad'`, `'great battery, but terrible screen'`, and sarcastic praise.",
        "points": [
          "Score `'The camera is not bad'` with naive sum (`bad = -2.0` -> Negative!) vs negation-shifted (`+1.0` -> Mildly Positive).",
          "Show `'Great battery, but terrible screen'`: naive average = `0.0` Neutral, whereas `'but'`-clause weighting (`0.5 * pre + 1.5 * post`) captures the negative verdict!",
          "Show sarcasm: `'Oh great, another 2-hour crash!'` (positive `'great'` + negative `'crash'`!).",
          "Introduce **Aspect-Based Sentiment Analysis (ABSA)** returning `{battery: +POS, screen: -NEG}`."
        ],
        "communicationPrompt": "Tell your neighbor why `'not great'` should be mildly negative rather than `-1 * (+3.0) = -3.0` (extremely negative).",
        "solution": {
          "summary": "Scope-aware sentiment combines negation damping, `but`-clause weighting, and incongruity checks—or decomposes into ABSA aspect scores.",
          "technicalSteps": [
            "Apply negation scalar `-0.5`..`-0.74` instead of `-1.0`.",
            "Weight post-`but` clause `1.5x` and pre-`but` clause `0.5x`."
          ],
          "codeOrWorkedExample": "pre = 2.0   # \"great battery\"\npost = -2.5 # \"terrible screen\"\nnaive = pre + post\nweighted = 0.5 * pre + 1.5 * post\nprint(f\"Naive={naive:.2f} | But-weighted={weighted:.2f}\")",
          "language": "python",
          "expectedOutput": "Naive=-0.50 | But-weighted=-2.75",
          "keyTakeaway": "Discourse connectives (`but`, `however`) shift sentiment emphasis onto the final clause."
        }
      },
      {
        "level": 2,
        "title": "Class Co-Lab: Negation-Scope & Intensifier Scorer",
        "modeLabel": "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
        "durationMinutes": 20,
        "pedagogyFocus": "Teacher and class implement a clause-aware sentiment scorer handling `'not'`, `'very'`, and punctuation resets; pairs test edge cases.",
        "points": [
          "Build a tiny polarity lexicon: `{'good': 2.0, 'great': 3.0, 'bad': -2.0, 'terrible': -3.0}`.",
          "Track `neg_active` until punctuation (`.,!?`) and `boost = 1.5` after `'very'`/`'extremely'`.",
          "Pairs test `'The phone is not very good.'` vs `'Not bad, actually good!'`.",
          "Verify punctuation resets `neg_active = False` so `'not'` doesn't leak into the next sentence!"
        ],
        "communicationPrompt": "Explain to your partner why negation scope must reset at commas/periods.",
        "solution": {
          "summary": "Resetting negation state at punctuation prevents negation from leaking across independent clauses.",
          "technicalSteps": [
            "Toggle `neg = True` on `'not'`/`'never'`, reset on `[.,!?]`."
          ],
          "codeOrWorkedExample": "LEX = {\"good\": 2.0, \"bad\": -2.0}\ndef score_sent(text):\n    total, neg = 0.0, False\n    for w in text.lower().split():\n        clean = w.strip(\".,!?\")\n        if clean in {\"not\", \"never\"}: neg = True\n        elif clean in LEX:\n            val = LEX[clean]\n            total += (-0.6 * val) if neg else val\n        if w[-1] in \".,!?\": neg = False\n    return round(total, 2)\n\nprint(\"not bad, good! ->\", score_sent(\"not bad, good!\"))",
          "language": "python",
          "expectedOutput": "not bad, good! -> 3.2",
          "keyTakeaway": "Clause-bounded negation scope fixes both `'not bad'` and multi-clause sentences."
        }
      },
      {
        "level": 3,
        "title": "Peer Lab: Aspect-Based Sentiment (ABSA) Extractor",
        "modeLabel": "Level 3 • Students Only (Classroom Peer Discussion)",
        "durationMinutes": 15,
        "pedagogyFocus": "Student pairs extract `(aspect, polarity)` pairs from mixed product reviews without cross-clause opinion leakage.",
        "points": [
          "Review: `'Amazing OLED display, though the chip heats up.'`",
          "Split on `'though'` / `'but'` into clauses.",
          "Match aspects (`display`, `chip`) and opinion words within each clause independently.",
          "Present your `(aspect, sentiment)` output to another pair."
        ],
        "communicationPrompt": "Explain to peers why splitting on `'though'`/`'but'` stops `'amazing'` from attaching to `'chip'`.",
        "solution": {
          "summary": "Clause splitting isolates each aspect with its local opinion modifier.",
          "technicalSteps": [
            "Split review on `\\b(but|though|however)\\b`.",
            "Score each clause and assign polarity to aspects mentioned inside it."
          ],
          "codeOrWorkedExample": "import re\nrev = \"Amazing display, though the chip heats_up\"\nclauses = re.split(r\"\\b(?:but|though)\\b\", rev.lower())\naspects = [\"display\", \"chip\"]\npol = {\"amazing\": 1, \"heats_up\": -1}\nfor c in clauses:\n    sc = sum(v for k, v in pol.items() if k in c)\n    found = [a for a in aspects if a in c]\n    print(f\"Clause '{c.strip()}' -> aspects={found}, score={sc}\")",
          "language": "python",
          "expectedOutput": "Clause 'amazing display,' -> aspects=['display'], score=1\nClause 'the chip heats_up' -> aspects=['chip'], score=-1",
          "keyTakeaway": "ABSA turns mixed reviews into actionable component-level insights."
        }
      },
      {
        "level": 4,
        "title": "Ethical Sentiment Dashboard & Sarcasm Audit",
        "modeLabel": "Level 4 • Homework (Beyond-Classroom Practice)",
        "durationMinutes": 20,
        "pedagogyFocus": "Students audit 5 course/app feedback comments for sarcasm and write an ethical deployment note.",
        "points": [
          "Collect 5 feedback comments (including 1 sarcastic comment and 1 mixed `but` comment).",
          "Run your clause-aware scorer and flag any discrepancy between raw score and true human intent.",
          "Write 2 sentences on ethical safeguards (e.g., never auto-penalize instructors/employees from raw sentiment scores without human review).",
          "Share with a peer."
        ],
        "communicationPrompt": "Explain to a classmate why automated sentiment dashboards should surface *representative comments* alongside aggregate percentages.",
        "solution": {
          "summary": "Human-in-the-loop review and sarcasm awareness prevent misinterpreting noisy aggregate sentiment scores.",
          "technicalSteps": [
            "Compute distribution + surface lowest-scoring comments for human inspection."
          ],
          "codeOrWorkedExample": "comments = [(\"Great labs!\", 0.8), (\"Yeah right, 2-hour wait!\", 0.5), (\"Too fast, but clear.\", -0.2)]\nprint(\"Flagged for human review:\", [c for c, s in comments if s < 0 or \"wait\" in c])",
          "language": "python",
          "expectedOutput": "Flagged for human review: ['Yeah right, 2-hour wait!', 'Too fast, but clear.']",
          "keyTakeaway": "Pair automated sentiment analytics with human review on edge cases and high-stakes decisions."
        }
      }
    ]
  },
  {
    "id": "u4-13",
    "unitId": "unit-4",
    "moduleTitle": "Module 1: Semantic Analysis",
    "order": 13,
    "slug": "sentiment-analysis-imdb-movie-reviews",
    "title": "Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
    "subtitle": "End-to-end opinion mining on IMDb movie reviews using VADER polarity and compound scoring",
    "track": "python",
    "estimatedMinutes": 30,
    "coMapping": [
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Evaluate",
    "learningObjectives": [
      "Explain Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews with clear linguistic examples.",
      "Implement and inspect Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews programmatically in Python/NLTK.",
      "Apply Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews to improve search, disambiguation, or meaning representation."
    ],
    "analogy": {
      "title": "The Campus Film Club Rating Meter",
      "everydayExample": "After screening a sci-fi movie about AI librarians, students leave comments ranging from 'Masterpiece!!' to 'Boring waste of time'. A rating meter converts tone into a score from −1 to +1.",
      "nlpMapping": "VADER scores every review with `neg`, `neu`, `pos`, and `compound` values, handling punctuation, capitalization, intensifiers, and negation.",
      "keyTakeaway": "IMDb sentiment classification maps compound scores: ≥ +0.05 Positive, ≤ −0.05 Negative, otherwise Neutral."
    },
    "relatedPracticals": [
      "experiment-10"
    ],
    "background": {
      "summary": "IMDb movie reviews are the canonical benchmark dataset for binary and ternary sentiment analysis. Using NLTK's VADER (Valence Aware Dictionary and sEntiment Reasoner), we evaluate informal reviews complete with slang, exclamation marks, negation, and mixed praise/criticism.",
      "keyPoints": [
        "Standard VADER thresholds: compound ≥ 0.05 → Positive; ≤ −0.05 → Negative; between → Neutral.",
        "Handles boosters ('very good'), ALL CAPS ('AMAZING'), exclamation marks ('great!'), and negation ('not bad').",
        "Always report both illustrative sample reviews and evaluation metrics (accuracy / confusion matrix) when labeled IMDb data is loaded."
      ],
      "terminology": [
        {
          "term": "Compound Score",
          "definition": "Normalized composite valence score ranging from −1 (most negative) to +1 (most positive)."
        },
        {
          "term": "VADER",
          "definition": "Rule- and lexicon-based sentiment analyzer tuned for short informal reviews and social text."
        },
        {
          "term": "IMDb Reviews",
          "definition": "Standard movie review corpus with binary positive/negative human ratings."
        }
      ]
    },
    "motivation": {
      "whyItMatters": "Understanding Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews enables systems to move beyond brittle keyword matching toward real semantic comprehension.",
      "realWorldHook": "Modern search engines, voice assistants, and knowledge graphs rely directly on lexical semantics.",
      "careerRelevance": "Semantic reasoning is foundational to search relevance, ontology design, and NLU pipelines."
    },
    "problemStatement": {
      "statement": "Score and classify a batch of IMDb-style movie reviews into Positive, Negative, or Neutral using NLTK VADER and interpret edge cases like sarcasm and negation.",
      "inputs": "Target words, sentences, or WordNet synsets.",
      "expectedOutput": "Structured semantic labels, relations, or scores.",
      "keyChallenges": [
        "Ambiguity across multiple senses and domains.",
        "Context-dependent shifts in meaning."
      ]
    },
    "reflexiveQuestions": [
      {
        "id": "u4-13-rq1",
        "question": "How does Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews help the Intelligent Campus Library Assistant understand a student query better?",
        "hint": "Think about recall vs precision when matching 'books' or 'AI'.",
        "explanation": "Semantic relations connect user phrasing with catalog concepts.",
        "sampleAnswer": "It lets the assistant reason about meaning relationships inside \"Find me books about AI and NLP, please!\" instead of only matching raw characters."
      },
      {
        "id": "u4-13-rq2",
        "question": "What mistake can happen if Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews is applied without checking part-of-speech (POS)?",
        "hint": "Consider words that act as both noun and verb.",
        "explanation": "A single spelling often has completely different semantic relations depending on POS.",
        "sampleAnswer": "Mixing noun and verb senses conflates unrelated meanings (e.g., 'book' the volume vs 'book' a ticket)."
      }
    ],
    "methodology": {
      "overview": "Inspect Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews systematically using dictionary definitions, context cues, and WordNet APIs.",
      "algorithmSteps": [
        "Identify the target word(s) and surrounding context.",
        "Determine the appropriate part-of-speech tag.",
        "Query WordNet or semantic rules for Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews.",
        "Validate the returned relation against the sentence meaning."
      ],
      "mathRepresentation": {
        "formula": "\\text{compound} = \\frac{x}{\\sqrt{x^2 + \\alpha}}, \\quad \\alpha = 15",
        "explanation": "VADER normalizes the raw summed lexicon valence x into the bounded interval [−1, +1].",
        "variables": [
          {
            "symbol": "x",
            "meaning": "Sum of adjusted word valence scores in the review"
          },
          {
            "symbol": "\\alpha",
            "meaning": "Normalization constant (default 15 in VADER)"
          }
        ],
        "illustration": "IMDb review classification computes VADER compound polarity (or a supervised TF-IDF + Logistic Regression score) and thresholds at +/-0.05 to predict Positive, Negative, or Neutral.",
        "example": "For review 'Brilliant acting and gripping plot!': VADER compound = +0.790 >= 0.05 -> Positive; for 'Boring, predictable, waste of time': compound = -0.680 <= -0.05 -> Negative."
      },
      "ipoDemo": [
        {
          "stage": "Input",
          "input": "Target word in context",
          "operation": "POS & sense lookup",
          "output": "Candidate synsets"
        },
        {
          "stage": "Analyze",
          "input": "Candidate synsets",
          "operation": "Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
          "output": "Semantic relation map"
        },
        {
          "stage": "Output",
          "input": "Structured result",
          "operation": "Format & verify",
          "output": "Interpretable meaning output"
        }
      ],
      "diagram": {
        "title": "Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
        "caption": "Semantic workflow for Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews.",
        "type": "flow",
        "nodes": [
          {
            "id": "in",
            "label": "Word + Context",
            "sublabel": "Library query"
          },
          {
            "id": "wn",
            "label": "WordNet / Rules",
            "sublabel": "POS filter"
          },
          {
            "id": "rel",
            "label": "Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
            "sublabel": "Core relation",
            "highlight": true
          },
          {
            "id": "out",
            "label": "Meaning Output",
            "sublabel": "Search / WSD",
            "highlight": true
          }
        ]
      }
    },
    "realWorldApplications": [
      {
        "domain": "Semantic Search",
        "application": "Query expansion and ontology matching for catalogs.",
        "impact": "Improves retrieval recall."
      },
      {
        "domain": "Knowledge Graphs",
        "application": "Linking concepts into structured machine-readable graphs.",
        "impact": "Powers factual Q&A systems."
      }
    ],
    "colabImplementation": {
      "notebookFilename": "u4-13-sentiment-analysis-imdb-movie-reviews.ipynb",
      "primaryLanguage": "python",
      "overview": "Explore Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews interactively with NLTK WordNet in Google Colab.",
      "cells": [
        {
          "cellNumber": 1,
          "title": "Setup VADER Lexicon",
          "language": "python",
          "code": "import nltk\ntry:\n    nltk.data.find('sentiment/vader_lexicon.zip')\nexcept LookupError:\n    nltk.download('vader_lexicon', quiet=True)\nfrom nltk.sentiment import SentimentIntensityAnalyzer\nsia = SentimentIntensityAnalyzer()\nprint('VADER ready!')",
          "explanation": "Download and initialize NLTK's VADER analyzer safely.",
          "expectedOutput": "VADER ready!"
        },
        {
          "cellNumber": 2,
          "title": "Illustrative IMDb-Style Reviews",
          "language": "python",
          "code": "reviews = [\n    ('What an AMAZING film! Brilliant acting and unforgettable story.', 'Positive'),\n    ('Boring plot, terrible pacing, total waste of time.', 'Negative'),\n    ('The movie runs for two hours and was released in 2024.', 'Neutral'),\n    ('Not bad at all, actually quite enjoyable!', 'Positive'),\n    ('Oh great, another predictable sequel that puts you to sleep.', 'Negative')\n]\nprint('Loaded', len(reviews), 'illustrative reviews')",
          "explanation": "Include clear, neutral, negated, and sarcastic examples.",
          "expectedOutput": "Loaded 5 illustrative reviews"
        },
        {
          "cellNumber": 3,
          "title": "Classification Helper",
          "language": "python",
          "code": "def classify_vader(text):\n    scores = sia.polarity_scores(text)\n    c = scores['compound']\n    label = 'Positive' if c >= 0.05 else 'Negative' if c <= -0.05 else 'Neutral'\n    return label, scores",
          "explanation": "Apply standard VADER decision thresholds.",
          "expectedOutput": "Function defined"
        },
        {
          "cellNumber": 4,
          "title": "Score & Classify All Reviews",
          "language": "python",
          "code": "correct = 0\nfor text, gold in reviews:\n    pred, sc = classify_vader(text)\n    correct += (pred == gold)\n    print(f'Gold={gold:8s} Pred={pred:8s} comp={sc[\"compound\"]:+.3f} | {text[:45]}...')\nprint(f'Illustrative accuracy: {correct}/{len(reviews)}')",
          "explanation": "Compare VADER predictions with ground-truth labels.",
          "expectedOutput": "Scores and accuracy printed"
        },
        {
          "cellNumber": 5,
          "title": "Inspect Booster & Caps Sensitivity",
          "language": "python",
          "code": "for s in ['good movie', 'very good movie', 'VERY GOOD movie!!!']:\n    print(f'{s:22s} ->', sia.polarity_scores(s)['compound'])",
          "explanation": "Show how VADER amplifies intensifiers, caps, and punctuation.",
          "expectedOutput": "Monotonically rising compound score"
        },
        {
          "cellNumber": 6,
          "title": "Inspect Sarcasm Failure Case",
          "language": "python",
          "code": "sarc = 'Oh great, another predictable sequel that puts you to sleep.'\nprint(sia.polarity_scores(sarc))",
          "explanation": "Lexicon tools often get fooled by positive surface words inside sarcasm.",
          "expectedOutput": "Score dictionary showing limitation"
        },
        {
          "cellNumber": 7,
          "title": "Summarize Distribution",
          "language": "python",
          "code": "from collections import Counter\ncounts = Counter(classify_vader(t)[0] for t, _ in reviews)\nprint('Sentiment distribution:', dict(counts))",
          "explanation": "Aggregate predictions across the review batch.",
          "expectedOutput": "Counts per class"
        },
        {
          "cellNumber": 8,
          "title": "Note: Loading Full IMDb Dataset",
          "language": "python",
          "code": "print('To scale to the full 50,000 IMDb dataset in Colab:')\nprint('!pip install -q datasets')\nprint('from datasets import load_dataset; ds = load_dataset(\"imdb\")')",
          "explanation": "Provide a clean reproducible path for large-scale IMDb experiments.",
          "expectedOutput": "Colab dataset loading hint"
        }
      ]
    },
    "challenge": {
      "id": "u4-13-ch1",
      "title": "Mixed-Review Threshold Tuning",
      "problem": "Score `'The cinematography was stunning, but the plot was painfully slow.'` and discuss whether threshold 0.05 or 0.15 better handles mixed reviews.",
      "input": "Selected English words from the campus library domain.",
      "expectedOutput": "Printed semantic analysis summary.",
      "constraints": [
        "Use NLTK WordNet or standard Python."
      ],
      "hints": [
        "Filter synsets by POS where helpful."
      ],
      "evaluationCriteria": [
        "Accurate semantic output",
        "Clear interpretation"
      ],
      "sampleSolution": "r = 'The cinematography was stunning, but the plot was painfully slow.'\nprint(sia.polarity_scores(r))\nprint('Mixed reviews hover near 0; wider neutral bands reduce false positives.')",
      "language": "python",
      "difficulty": "Beginner"
    },
    "reflectionAndDiscussion": {
      "prompt": "Why should students evaluate IMDb sentiment models on both clear reviews AND sarcastic/mixed reviews?",
      "pairGuidance": "Use concrete contrasting examples from everyday student life.",
      "sampleResponses": [
        {
          "persona": "Computational Linguist",
          "response": "Explicit lexical relations keep NLP systems interpretable even alongside neural embeddings."
        }
      ]
    },
    "activities": [
      {
        "level": 1,
        "title": "Concept Recall: Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
        "modeLabel": "Individual Warm-Up",
        "durationMinutes": 5,
        "pedagogyFocus": "Remember & Understand",
        "points": [
          "Define Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews with one everyday example.",
          "Explain how it helps our library assistant interpret \"Find me books about AI and NLP, please!\".",
          "Distinguish it from a closely related semantic concept."
        ],
        "communicationPrompt": "Teach Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews to a classmate in two sentences.",
        "solution": {
          "summary": "Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews captures End-to-end opinion mining on IMDb movie reviews using VADER polarity and compound scoring to move NLP beyond raw string matching.",
          "technicalSteps": [
            "Identify the target word or phrase in context.",
            "Lookup or classify its End-to-end opinion mining on IMDb movie reviews using VADER polarity and compound scoring.",
            "Use the resolved meaning in downstream search or sentiment."
          ],
          "keyTakeaway": "IMDb sentiment classification maps compound scores: ≥ +0.05 Positive, ≤ −0.05 Negative, otherwise Neutral."
        }
      },
      {
        "level": 2,
        "title": "Guided Lab Sketch: Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
        "modeLabel": "Pair Practice",
        "durationMinutes": 10,
        "pedagogyFocus": "Apply",
        "points": [
          "Trace the Python snippet below line by line.",
          "Predict the output before checking.",
          "Swap in one new word from the campus domain."
        ],
        "communicationPrompt": "Share one surprising result returned by WordNet or VADER.",
        "solution": {
          "summary": "Applying End-to-end opinion mining on IMDb movie reviews using VADER polarity and compound scoring programmatically turns linguistic intuition into structured data.",
          "technicalSteps": [
            "Load the required NLTK corpus or lexicon.",
            "Query the target lexical items.",
            "Verify the semantic output against dictionary definitions."
          ],
          "codeOrWorkedExample": "reviews = [\n    ('What an AMAZING film! Brilliant acting and unforgettable story.', 'Positive'),\n    ('Boring plot, terrible pacing, total waste of time.', 'Negative'),\n    ('The movie runs for two hours and was released in 2024.', 'Neutral'),\n    ('Not bad at all, actually quite enjoyable!', 'Positive'),\n    ('Oh great, another predictable sequel that puts you to sleep.', 'Negative')\n]\nprint('Loaded', len(reviews), 'illustrative reviews')",
          "language": "python",
          "expectedOutput": "Loaded 5 illustrative reviews",
          "keyTakeaway": "IMDb sentiment classification maps compound scores: ≥ +0.05 Positive, ≤ −0.05 Negative, otherwise Neutral."
        }
      },
      {
        "level": 3,
        "title": "Error & Ambiguity Check: Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
        "modeLabel": "Small Group",
        "durationMinutes": 12,
        "pedagogyFocus": "Analyze",
        "points": [
          "Find one word or sentence where naive lookup breaks.",
          "Explain whether POS tagging or context resolves the ambiguity.",
          "Compare two possible semantic interpretations."
        ],
        "communicationPrompt": "Argue which meaning fits best inside a university library context.",
        "solution": {
          "summary": "Context and POS tags sharply reduce lexical ambiguity.",
          "technicalSteps": [
            "List candidate meanings or relations.",
            "Filter by part-of-speech and surrounding words.",
            "Select the most coherent interpretation."
          ],
          "keyTakeaway": "Meaning depends on context, never just isolated spelling."
        }
      },
      {
        "level": 4,
        "title": "Application Design: Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews",
        "modeLabel": "Mini Challenge",
        "durationMinutes": 15,
        "pedagogyFocus": "Evaluate & Create",
        "points": [
          "Design a smart feature using Sentiment Analysis of Internet Movie Database (IMDb) Movie Reviews for search, Q&A, or review analytics.",
          "Describe one failure mode to guard against.",
          "Define a simple test set to verify accuracy."
        ],
        "communicationPrompt": "Summarize your feature in a 3-bullet spec.",
        "solution": {
          "summary": "Well-designed End-to-end opinion mining on IMDb movie reviews using VADER polarity and compound scoring features improve recall while explaining why results matched.",
          "technicalSteps": [
            "Pair automated lookup with confidence checks.",
            "Evaluate on ambiguous and domain-specific examples.",
            "Iterate with human-in-the-loop feedback."
          ],
          "keyTakeaway": "IMDb sentiment classification maps compound scores: ≥ +0.05 Positive, ≤ −0.05 Negative, otherwise Neutral."
        }
      }
    ]
  }
];
