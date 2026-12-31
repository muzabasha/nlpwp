import type { TopicActivity } from '@/types/nlp';

export const unit4ActivitiesByTopicId: Record<string, TopicActivity[]> = {
  "u4-01": [
    {
      level: 1,
      title: "Compositional vs. Non-Compositional Semantics & Semantic Roles Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts literal compositionality against idioms (`'kick the bucket'`) and demonstrates Predicate-Argument / Thematic Roles (`Agent`, `Theme`, `Recipient`).",
      points: [
        "Explain Frege's Principle of Compositionality: sentence meaning = function of word meanings + syntax.",
        "Show where compositionality breaks: idioms like `'kick the bucket'` or `'piece of cake'`.",
        "Compare `'John gave Mary a book'` vs `'Mary gave John a book'`—identical bag-of-words, opposite `Agent` and `Recipient`!",
        "Write the canonical frame `give(Agent=John, Recipient=Mary, Theme=book)`."
      ],
      communicationPrompt: "Tell your neighbor why `'Mary was paid by John'` has `Mary` as syntactic subject yet `John` as semantic `Agent`.",
      solution: {
        summary: "Semantic analysis maps surface syntax into Predicate-Argument roles while handling non-compositional idioms via MWE lexicons.",
        technicalSteps: [
          "Detect idioms/MWEs before literal parsing.",
          "Assign `Agent`, `Theme`, and `Recipient` roles."
        ],
        codeOrWorkedExample: `idioms = {"kick the bucket": "die", "piece of cake": "easy"}
sent = "The exam was a piece of cake."
for phrase, meaning in idioms.items():
    if phrase in sent.lower():
        print(f"Idiom '{phrase}' -> '{meaning}'")`,
        language: "python",
        expectedOutput: `Idiom 'piece of cake' -> 'easy'`,
        keyTakeaway: "Semantic roles capture who-did-what-to-whom, which bag-of-words loses."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Active/Passive Semantic Frame Normalizer",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class normalize active and passive sentences into identical `(Predicate, Agent, Theme)` tuples; pairs test new verbs.",
      points: [
        "Parse active: `'Alice solved the bug'` -> `('solve', Agent='Alice', Theme='the bug')`.",
        "Parse passive: `'The bug was solved by Alice'` -> `('solve', Agent='Alice', Theme='the bug')`.",
        "Pairs add 2 more active/passive pairs and verify canonical output matches.",
        "Discuss how canonical frames improve Q&A and search matching."
      ],
      communicationPrompt: "Explain to your partner why normalizing active and passive voice into one semantic frame boosts QA recall.",
      solution: {
        summary: "Mapping passive `NP1 was V-ed by NP2` to `(V, Agent=NP2, Theme=NP1)` unifies paraphrased sentences.",
        technicalSteps: [
          "Detect `was <verb> by` passive pattern and swap `Agent`/`Theme`."
        ],
        codeOrWorkedExample: `import re
def to_frame(sent):
    m_pass = re.match(r"^(.+?) was (\\w+ed) by (.+?)\\.?$", sent)
    if m_pass:
        return {"pred": m_pass.group(2), "Agent": m_pass.group(3), "Theme": m_pass.group(1)}
    m_act = re.match(r"^(\\w+) (\\w+ed) (.+?)\\.?$", sent)
    if m_act:
        return {"pred": m_act.group(2), "Agent": m_act.group(1), "Theme": m_act.group(3)}

print(to_frame("Alice solved the bug."))
print(to_frame("The bug was solved by Alice."))`,
        language: "python",
        expectedOutput: `{'pred': 'solved', 'Agent': 'Alice', 'Theme': 'the bug'}
{'pred': 'solved', 'Agent': 'Alice', 'Theme': 'the bug'}`,
        keyTakeaway: "Shallow semantic role patterns unify active and passive paraphrases."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Lexical Relations Audit (Synonymy, Antonymy, Polysemy, Homonymy)",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs classify word pairs into Synonymy, Antonymy, Polysemy (related senses), and Homonymy (unrelated senses) and debate edge cases.",
      points: [
        "Classify: (1) `car/automobile`, (2) `hot/cold`, (3) `head` (body part vs department head), (4) `bat` (animal vs cricket gear).",
        "Distinguish **Polysemy** (senses share a metaphorical/historical root) from **Homonymy** (accidental spelling/sound collision).",
        "Add 1 example of your own for each category.",
        "Present your classification to another pair."
      ],
      communicationPrompt: "Explain to peers the difference between Polysemy (`head`) and Homonymy (`bat`) in one crisp sentence.",
      solution: {
        summary: "Polysemy links related senses of one word; homonymy involves unrelated meanings sharing the same surface form.",
        technicalSteps: [
          "Check whether senses share etymological/metaphorical origin."
        ],
        codeOrWorkedExample: `relations = {
    "car / automobile": "Synonymy",
    "hot / cold": "Antonymy",
    "head (body vs dept)": "Polysemy (related senses)",
    "bat (animal vs gear)": "Homonymy (unrelated senses)"
}
for k, v in relations.items():
    print(f"{k:<24} -> {v}")`,
        language: "python",
        expectedOutput: `car / automobile         -> Synonymy
hot / cold               -> Antonymy
head (body vs dept)      -> Polysemy (related senses)
bat (animal vs gear)     -> Homonymy (unrelated senses)`,
        keyTakeaway: "Clear lexical-semantic distinctions guide dictionary and WSD design."
      }
    },
    {
      level: 4,
      title: "Idiom & Literal-vs-Figurative Field Log",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students collect 4 idioms (including 1 from their native language translated to English) and explain why word-by-word translation fails.",
      points: [
        "List 4 idioms and their literal vs actual figurative meanings.",
        "Show how a naive word-for-word machine translator fails on 1 of them.",
        "Write a 2-sentence explanation of how MWE lexicons fix it.",
        "Share with a classmate."
      ],
      communicationPrompt: "Explain 'non-compositional meaning' to a friend using one favorite idiom.",
      solution: {
        summary: "Idioms carry holistic meaning that cannot be derived by summing individual word meanings.",
        technicalSteps: [
          "Store MWEs as atomic entries before compositional parsing."
        ],
        codeOrWorkedExample: `mwe = {"break a leg": "good luck", "under the weather": "feeling ill"}
for k, v in mwe.items():
    print(f"'{k}' != literal -> '{v}'")`,
        language: "python",
        expectedOutput: `'break a leg' != literal -> 'good luck'
'under the weather' != literal -> 'feeling ill'`,
        keyTakeaway: "MWE detection must precede literal semantic composition."
      }
    }
  ],
  "u4-02": [
    {
      level: 1,
      title: "Exploring WordNet: Synsets, Lemmas, Hypernyms & Meronyms Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher navigates WordNet's concept graph, contrasting Path Similarity vs Wu-Palmer Similarity ($\\frac{2 \\cdot \\text{depth}(\\text{LCH})}{\\text{depth}(s_1)+\\text{depth}(s_2)}$).",
      points: [
        "Inspect `dog.n.01` -> definition, examples, hypernyms (`canine.n.02`), hyponyms (`poodle.n.01`), and meronyms (`flag` / `tail`? `wheel` -> `car`).",
        "Contrast `path_similarity = 1 / (d + 1)` vs `wup_similarity = 2*depth(LCH)/(depth(s1)+depth(s2))`.",
        "Show why Wu-Palmer rewards deep shared ancestors (`dog` & `wolf` at depth 5 with LCH depth 4 -> `0.80`).",
        "Warn about 0-indexed vs 1-indexed root depth in Wu-Palmer."
      ],
      communicationPrompt: "Tell your neighbor why Wu-Palmer similarity distinguishes deep specific pairs (`dog–wolf`) better than shallow generic pairs.",
      solution: {
        summary: "Wu-Palmer normalizes Lowest Common Hypernym depth by node depths, rewarding deep taxonomic specificity.",
        technicalSteps: [
          "Find LCH depth and both node depths.",
          "Compute `2 * d_lch / (d_1 + d_2)`."
        ],
        codeOrWorkedExample: `d_dog, d_wolf, d_lch = 5, 5, 4
d_edge = (d_dog - d_lch) + (d_wolf - d_lch)
print(f"Path sim = {1/(d_edge+1):.3f} | Wu-Palmer = {(2*d_lch)/(d_dog+d_wolf):.3f}")`,
        language: "python",
        expectedOutput: `Path sim = 0.333 | Wu-Palmer = 0.800`,
        keyTakeaway: "Wu-Palmer scales similarity by hierarchical depth."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Building a Mini WordNet Graph Explorer",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write an offline hypernym/hyponym/meronym explorer and compute Wu-Palmer similarity together.",
      points: [
        "Define a 6-node taxonomy dictionary with depths.",
        "Compute `wup(s1, s2)` for `(dog, wolf)` and `(dog, car)`.",
        "Pairs verify `(dog, wolf) > (dog, car)`.",
        "Add a `meronyms` lookup (`car -> ['wheel', 'engine']`) and contrast IS-A vs PART-OF."
      ],
      communicationPrompt: "Explain to your partner why `'wheel'` is a meronym of `'car'` while `'sedan'` is a hyponym of `'car'`.",
      solution: {
        summary: "Hyponyms represent IS-A subtypes (`sedan IS-A car`), whereas meronyms represent PART-OF components (`wheel PART-OF car`).",
        technicalSteps: [
          "Traverse hypernym chains to find LCH and compute Wu-Palmer."
        ],
        codeOrWorkedExample: `depth = {"entity": 1, "animal": 2, "canine": 3, "dog": 4, "wolf": 4, "vehicle": 2, "car": 3}
parent = {"dog": "canine", "wolf": "canine", "canine": "animal", "animal": "entity", "car": "vehicle", "vehicle": "entity"}
def anc(x):
    res = [x]
    while x in parent: x = parent[x]; res.append(x)
    return res
def wup(a, b):
    la, lb = anc(a), anc(b)
    lch = next(n for n in la if n in lb)
    return (2 * depth[lch]) / (depth[a] + depth[b])
print("wup(dog, wolf):", round(wup("dog", "wolf"), 2))
print("wup(dog, car) :", round(wup("dog", "car"), 2))`,
        language: "python",
        expectedOutput: `wup(dog, wolf): 0.75
wup(dog, car) : 0.29`,
        keyTakeaway: "Taxonomic graphs support both qualitative (IS-A / PART-OF) and quantitative similarity queries."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Lemma Antonym & Pertainym Hunt",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs explore why WordNet stores `antonyms()` on *lemmas* rather than *synsets* and discuss lexical vs conceptual relations.",
      points: [
        "Note: `good` vs `evil` (or `bad`), `wet` vs `dry` are lexical opposites.",
        "Explain why `antonyms()` lives on `Lemma` objects in WordNet (e.g., `wet` is the antonym of `dry`, not `arid` directly).",
        "Pairs list 3 adjective antonym pairs and 3 verb antonym pairs (`buy/sell`, `rise/fall`).",
        "Discuss with another pair how antonym links protect sentiment analyzers."
      ],
      communicationPrompt: "Explain to peers why `hypernym/hyponym` links concepts (synsets) whereas `antonym` links specific word forms (lemmas).",
      solution: {
        summary: "Synsets group equivalent concepts; antonyms are lexicalized word-to-word oppositions stored on lemmas.",
        technicalSteps: [
          "Query `synset.lemmas()[0].antonyms()` in NLTK WordNet."
        ],
        codeOrWorkedExample: `ant_map = {"good": "bad", "wet": "dry", "rise": "fall"}
for w, a in ant_map.items():
    print(f"lemma '{w}' <-> antonym '{a}'")`,
        language: "python",
        expectedOutput: `lemma 'good' <-> antonym 'bad'
lemma 'wet' <-> antonym 'dry'
lemma 'rise' <-> antonym 'fall'`,
        keyTakeaway: "WordNet separates conceptual relations (synset-level) from lexical relations (lemma-level)."
      }
    },
    {
      level: 4,
      title: "Domain Ontology Extension Exercise",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students design a 6-node mini-WordNet subtree for a modern tech domain (`Cloud Computing` or `AI Models`) with definitions and meronyms.",
      points: [
        "Pick 6 terms (e.g., `model -> transformer -> llm`, `tokenizer`, `attention_head`).",
        "Specify IS-A (`hypernym`) and PART-OF (`meronym`) links for each.",
        "Compute `wup` between 2 terms in your mini-ontology.",
        "Share your mini-ontology with a peer."
      ],
      communicationPrompt: "Present your 6-node ontology tree cleanly in 30 seconds.",
      solution: {
        summary: "Extending WordNet-style ontologies to modern domains makes technical concepts searchable and structured.",
        technicalSteps: [
          "Define `hypernym` and `meronym` dicts for the domain."
        ],
        codeOrWorkedExample: `tech_tree = {"llm": "transformer", "transformer": "neural_net"}
meronyms = {"transformer": ["attention_head", "feed_forward"]}
print("IS-A:", tech_tree, "| PART-OF:", meronyms)`,
        language: "python",
        expectedOutput: `IS-A: {'llm': 'transformer', 'transformer': 'neural_net'} | PART-OF: {'transformer': ['attention_head', 'feed_forward']}`,
        keyTakeaway: "IS-A and PART-OF hierarchies organize any technical domain cleanly."
      }
    }
  ],
  "u4-03": [
    {
      level: 1,
      title: "Word Sense Disambiguation: Extended Lesk & Supervised WSD Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts Knowledge-Based WSD (Simplified & Extended Lesk) with Supervised WSD (word-expert classifiers) and MFS fallback.",
      points: [
        "Show Simplified Lesk failing when context `'He sat on the bank'` has 0 exact overlap with `'sloping land beside water'`.",
        "Demonstrate **Extended Lesk**: include glosses of hypernyms, hyponyms, and example sentences!",
        "Explain **Supervised WSD**: train a classifier per ambiguous word using collocation (`prev_word`, `next_word`) + context window (`±5` words).",
        "Highlight the **knowledge-acquisition bottleneck**: supervised WSD needs labeled examples for *every* ambiguous word."
      ],
      communicationPrompt: "Tell your neighbor why Supervised WSD trained on `'interest'` cannot disambiguate `'plant'`.",
      solution: {
        summary: "Extended Lesk + MFS gives broad zero-shot coverage via WordNet; Supervised WSD gives higher accuracy where labeled data exists.",
        technicalSteps: [
          "Expand sense signature with gloss + examples + hypernym gloss.",
          "Fall back to `synsets[0]` (MFS) on 0-overlap ties."
        ],
        codeOrWorkedExample: `senses = [
    ("bank.n.01 (river)", set("sloping land beside body of water river shore sat".split())),
    ("bank.n.02 (finance)", set("financial institution money deposit cash loan".split()))
]
ctx = set("he sat on the bank".split())
best = max(senses, key=lambda s: len(ctx & s[1]))
print("Extended Lesk winner:", best[0])`,
        language: "python",
        expectedOutput: `Extended Lesk winner: bank.n.01 (river)`,
        keyTakeaway: "Adding example sentences and hypernym glosses dramatically reduces Lesk zero-overlap failures."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Stopword-Filtered Lesk Scorer",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class fix a common Lesk bug where stopwords (`the`, `of`, `a`) cause fake overlap ties; pairs verify the fix.",
      points: [
        "Show `'a financial institution of the city'` matching `'the'` and `'of'` in `'the bank of the river'`!",
        "Remove stopwords (`STOP = {'the', 'a', 'of', 'on', 'in', 'to', 'and'}`) from BOTH context and glosses.",
        "Pairs test `'I deposited money at the bank'` before and after stopword removal.",
        "Verify `deposit/money` cleanly selects `finance`."
      ],
      communicationPrompt: "Explain to your partner why removing stopwords is mandatory before computing Lesk gloss overlap.",
      solution: {
        summary: "Without stopword filtering, function words (`the`, `of`, `a`) dominate overlap counts and cause random sense errors.",
        technicalSteps: [
          "Subtract `STOP` from both context set and gloss set."
        ],
        codeOrWorkedExample: `STOP = {"the", "a", "of", "on", "in", "at", "i"}
ctx = set("i deposited cash at the bank".split()) - STOP
g_fin = set("institution of cash and money".split()) - STOP
g_riv = set("land on the side of a river".split()) - STOP
print("Finance overlap:", ctx & g_fin, "| River overlap:", ctx & g_riv)`,
        language: "python",
        expectedOutput: `Finance overlap: {'cash'} | River overlap: set()`,
        keyTakeaway: "Filter stopwords from both context and glosses in Lesk WSD."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Designing a Hybrid WSD Router",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs design a 3-tier WSD router (`Supervised -> Extended Lesk -> MFS`) and trace 3 test words through it.",
      points: [
        "Tier 1: Word has labeled training model (`'interest'`) -> Supervised WSD.",
        "Tier 2: Word has no training data (`'plant'`) -> Extended Lesk.",
        "Tier 3: Overlap is 0 or tied -> Most Frequent Sense (`synsets[0]`).",
        "Trace `'interest'`, `'plant'`, and `'bat'` (with 0-overlap context) and present to another pair."
      ],
      communicationPrompt: "Explain to peers why Most-Frequent-Sense (MFS) is a surprisingly strong baseline in WSD.",
      solution: {
        summary: "A 3-tier hybrid router combines supervised accuracy on common words with WordNet + MFS fallback everywhere else.",
        technicalSteps: [
          "Check `supervised_models`, else `extended_lesk`, else `mfs`."
        ],
        codeOrWorkedExample: `def wsd_route(word, has_sup, lesk_score):
    if has_sup: return "Tier 1: Supervised WSD"
    if lesk_score > 0: return "Tier 2: Extended Lesk"
    return "Tier 3: MFS Fallback"

print(wsd_route("interest", True, 0))
print(wsd_route("plant", False, 2))
print(wsd_route("bat", False, 0))`,
        language: "python",
        expectedOutput: `Tier 1: Supervised WSD
Tier 2: Extended Lesk
Tier 3: MFS Fallback`,
        keyTakeaway: "Hybrid WSD guarantees 100% coverage without sacrificing supervised precision."
      }
    },
    {
      level: 4,
      title: "Collocation vs. Bag-of-Words WSD Features",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students compare local collocation features (`prev_word`, `next_word`) vs topical BoW features on `'interest'` and `'bass'`.",
      points: [
        "Write 2 sentences for `'bass'` (music vs fish) and `'interest'` (finance vs curiosity).",
        "Identify the 1-word collocation (`'bass guitar'`, `'interest rate'`) vs broad topical words (`'lake'`, `'loan'`).",
        "Write 2 sentences explaining why both feature types are included in Supervised WSD.",
        "Share with a classmate."
      ],
      communicationPrompt: "Explain the difference between a local collocation feature and a topical co-occurrence feature.",
      solution: {
        summary: "Collocations capture immediate syntactic companions (`interest rate`); topical BoW captures document-wide context (`bank`, `loan`).",
        technicalSteps: [
          "Extract `word_{i-1}`, `word_{i+1}`, and `±5` bag-of-words."
        ],
        codeOrWorkedExample: `feats = {"prev": "interest", "next": "rate", "topic_window": ["bank", "loan"]}
print("WSD features:", feats)`,
        language: "python",
        expectedOutput: `WSD features: {'prev': 'interest', 'next': 'rate', 'topic_window': ['bank', 'loan']}`,
        keyTakeaway: "Combining local collocations with topical context maximizes WSD accuracy."
      }
    }
  ],
  "u4-04": [
    {
      level: 1,
      title: "NER BIO Tagging, Transition Rules & Strict Span F1 Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates BIO encoding (`B-ORG`, `I-ORG`, `O`), illegal transitions (`O -> I-ORG`), and why strict Span-F1 beats token accuracy.",
      points: [
        "Tag `'Apple Inc. acquired Beats in Los Angeles'` -> `[B-ORG, I-ORG, O, B-ORG, O, B-LOC, I-LOC]`.",
        "Show why token accuracy on `'O'`-heavy text (~85% `O`s) exaggerates model quality.",
        "Demonstrate strict Span-F1: predicting `Apple` (only `B-ORG`) instead of `Apple Inc.` is BOTH 1 FP and 1 FN!",
        "State BIO constraints: `O -> I-X` and `B-X -> I-Y` ($X \\ne Y$) are illegal."
      ],
      communicationPrompt: "Tell your neighbor why partial entity match (`'Apple'` vs `'Apple Inc.'`) counts as 0 TP, 1 FP, and 1 FN in strict CoNLL NER.",
      solution: {
        summary: "Strict Span-F1 evaluates exact `(start, end, type)` entity spans, while BIO constraints prevent impossible tag sequences.",
        technicalSteps: [
          "Convert BIO tags to `(start, end, type)` span sets.",
          "Compute Precision, Recall, and F1 on span sets."
        ],
        codeOrWorkedExample: `gold = {(0, 2, "ORG"), (3, 4, "ORG"), (5, 7, "LOC")}
pred = {(0, 1, "ORG"), (3, 4, "ORG"), (5, 7, "LOC")}
tp = len(gold & pred)
fp = len(pred - gold)
fn = len(gold - pred)
p, r = tp/(tp+fp), tp/(tp+fn)
print(f"TP={tp} FP={fp} FN={fn} -> Span F1 = {2*p*r/(p+r):.3f}")`,
        language: "python",
        expectedOutput: `TP=2 FP=1 FN=1 -> Span F1 = 0.667`,
        keyTakeaway: "Always evaluate NER with strict Span-F1, never raw token accuracy."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: BIO-to-Spans Extractor & Validator",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a `bio_to_spans(tokens, tags)` parser and a BIO-transition validator; pairs test edge cases.",
      points: [
        "Implement `bio_to_spans` handling `B-`, `I-`, and `O`, including an entity ending at the last token!",
        "Pairs test `['Apple', 'Inc.']` with `['B-ORG', 'I-ORG']` (entity at end of sentence—don't forget to flush!).",
        "Add a transition check flagging `O -> I-X` or `B-X -> I-Y`.",
        "Verify on 2 test sequences."
      ],
      communicationPrompt: "Verify with your partner: What bug happens if you forget to flush `current_entity` after the loop finishes?",
      solution: {
        summary: "Flushing any open entity span after the token loop prevents losing sentence-final entities like `'Los Angeles'`.",
        technicalSteps: [
          "Track `(start, ent_type)` while scanning `B-`/`I-`/`O`.",
          "Flush open span on `O`, new `B-`, or end of list."
        ],
        codeOrWorkedExample: `def bio_to_spans(tags):
    spans, start, etype = [], None, None
    for i, t in enumerate(tags):
        if t.startswith("B-"):
            if etype: spans.append((start, i, etype))
            start, etype = i, t[2:]
        elif t.startswith("I-") and etype == t[2:]:
            continue
        else:
            if etype: spans.append((start, i, etype))
            start, etype = None, None
    if etype: spans.append((start, len(tags), etype))
    return spans

print(bio_to_spans(["B-ORG", "I-ORG", "O", "B-LOC", "I-LOC"]))`,
        language: "python",
        expectedOutput: `[(0, 2, 'ORG'), (3, 5, 'LOC')]`,
        keyTakeaway: "Always flush open BIO spans at the end of the sequence."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Contextual vs. Gazetteer NER Disambiguation",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs analyze ambiguous entities (`'Jordan'`, `'Apple'`, `'Washington'`) and design contextual features to distinguish `PER` vs `LOC` vs `ORG`.",
      points: [
        "Compare `'Michael Jordan'` (`PER`), `'Jordan River'` (`LOC`), `'Apple Inc.'` (`ORG`), `'apple pie'` (`O`).",
        "List 3 contextual features (`next_word == 'Inc.'`, `prev_word == 'in'`, `is_title`) that resolve ambiguity without relying solely on a fixed name list.",
        "Explain why gazetteer-only NER fails on unseen regional names (`'Indiranagar'`, `'Ananya'`).",
        "Present your contextual rules to another pair."
      ],
      communicationPrompt: "Explain to peers why contextual cues generalize better than memorized name gazetteers.",
      solution: {
        summary: "Contextual patterns (`in <LOC>`, `<ORG> Inc.`, `Ms. <PER>`) generalize to unseen regional and emerging entities.",
        technicalSteps: [
          "Combine capitalization shape with left/right trigger words."
        ],
        codeOrWorkedExample: `rules = [
    ("in Bengaluru", "prev='in' + Title -> LOC"),
    ("Ananya Rao", "Title + Title -> PER"),
    ("Zeta Corp", "next='Corp' -> ORG")
]
for ex, clue in rules:
    print(f"{ex:<14} -> {clue}")`,
        language: "python",
        expectedOutput: `in Bengaluru   -> prev='in' + Title -> LOC
Ananya Rao     -> Title + Title -> PER
Zeta Corp      -> next='Corp' -> ORG`,
        keyTakeaway: "Context features prevent geographic/cultural blind spots in NER."
      }
    },
    {
      level: 4,
      title: "Regional Entity Fairness Audit",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students test a rule/gazetteer NER on 5 Indian/regional names & cities and propose how to expand coverage.",
      points: [
        "Write 5 sentences containing Indian names, organizations, and cities (`ISRO`, `Bengaluru`, `Kaveri`, `Rohan`).",
        "Tag them with BIO labels manually (gold) and run a simple baseline.",
        "Log which entities were missed (`FN`) and why.",
        "Share your audit with a classmate."
      ],
      communicationPrompt: "Write 2 sentences explaining how diverse training data + context features reduce regional NER bias.",
      solution: {
        summary: "Evaluating NER on diverse regional entities exposes gazetteer gaps early.",
        technicalSteps: [
          "Compare predicted spans against regional gold spans."
        ],
        codeOrWorkedExample: `regional = [("ISRO", "B-ORG"), ("launched", "O"), ("from", "O"), ("Sriharikota", "B-LOC")]
print("Regional gold BIO:", regional)`,
        language: "python",
        expectedOutput: `Regional gold BIO: [('ISRO', 'B-ORG'), ('launched', 'O'), ('from', 'O'), ('Sriharikota', 'B-LOC')]`,
        keyTakeaway: "Always include regional and domain entities in NER test suites."
      }
    }
  ],
  "u4-05": [
    {
      level: 1,
      title: "Sparse One-Hot vs. Dense Distributed Embeddings Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts orthogonal $|V|$-dim sparse vectors against low-dimensional dense embeddings and demonstrates vector analogies.",
      points: [
        "Show two one-hot vectors (`laptop = [1,0,0]`, `notebook = [0,1,0]`): dot product is `0` (no similarity!).",
        "Contrast with 300-dim dense embeddings learned from context: `cos(laptop, notebook) ≈ 0.85`.",
        "Demonstrate relational offset arithmetic: `v(king) - v(man) + v(woman) ≈ v(queen)`.",
        "Note the static-embedding caveat: Word2Vec gives `'bank'` one vector, whereas contextual models (BERT) compute a vector *per sentence*."
      ],
      communicationPrompt: "Tell your neighbor why one-hot vectors are always orthogonal (`dot == 0`) for distinct words.",
      solution: {
        summary: "Dense distributed embeddings encode semantic similarity in vector geometry, overcoming the orthogonality of sparse localist vectors.",
        technicalSteps: [
          "Compute cosine similarity on dense vectors.",
          "Demonstrate vector offset analogy."
        ],
        codeOrWorkedExample: `import math
# Toy 3D semantic space: [royalty, male, female]
king  = [0.9, 0.9, 0.0]
man   = [0.0, 0.9, 0.0]
woman = [0.0, 0.0, 0.9]
queen = [0.9, 0.0, 0.9]
pred = [k - m + w for k, m, w in zip(king, man, woman)]
print("king - man + woman =", pred, "== queen?", pred == queen)`,
        language: "python",
        expectedOutput: `king - man + woman = [0.9, 0.0, 0.9] == queen? True`,
        keyTakeaway: "Distributed embeddings encode semantic attributes as linear directions in vector space."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Cosine Search in Dense Embedding Space",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class run nearest-neighbor cosine search on toy 4D embeddings and verify semantic clustering.",
      points: [
        "Define 4D toy vectors for `cat`, `dog`, `car`, `truck`.",
        "Write `cosine(u, v)` and query nearest neighbor of `cat`.",
        "Pairs verify `dog` ranks #1 for `cat` while `car` ranks far away.",
        "Discuss how averaging word vectors gives a quick sentence embedding (and where averaging loses word order/negation!)."
      ],
      communicationPrompt: "Explain to your partner one weakness of averaging static word vectors to represent a sentence (`'not good'` vs `'good'`).",
      solution: {
        summary: "Cosine nearest-neighbor search in dense space retrieves semantically related words, though naive vector averaging ignores word order.",
        technicalSteps: [
          "Compute cosine similarity between query vector and all vocabulary vectors."
        ],
        codeOrWorkedExample: `import math
vecs = {"cat": [0.9, 0.8, 0.1, 0.0], "dog": [0.85, 0.9, 0.1, 0.0], "car": [0.1, 0.0, 0.9, 0.8]}
def cos(a, b):
    return sum(x*y for x,y in zip(a,b)) / (math.sqrt(sum(x*x for x in a))*math.sqrt(sum(x*x for x in b)))
for w in ["dog", "car"]:
    print(f"cos(cat, {w}) = {cos(vecs['cat'], vecs[w]):.3f}")`,
        language: "python",
        expectedOutput: `cos(cat, dog) = 0.996
cos(cat, car) = 0.123`,
        keyTakeaway: "Dense embeddings capture graded semantic similarity naturally."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Static vs. Contextual Embedding Debate",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs analyze polysemous sentences (`'river bank'` vs `'bank loan'`) and explain why static embeddings blend both meanings.",
      points: [
        "Observe that Word2Vec assigns `'bank'` a single fixed vector averaged over all contexts.",
        "Compare `'Sat by the river bank'` vs `'Applied for a bank loan'`.",
        "Discuss in pairs how Transformer self-attention produces *context-dependent* vectors for `'bank'`.",
        "Present your explanation to another pair."
      ],
      communicationPrompt: "Explain in 20 seconds why static embeddings struggle with polysemy compared to contextual embeddings.",
      solution: {
        summary: "Static embeddings collapse all senses of a word into one point; contextual embeddings shift the vector based on surrounding words.",
        technicalSteps: [
          "Contrast 1-vector-per-type (Word2Vec) vs 1-vector-per-token-in-context (BERT)."
        ],
        codeOrWorkedExample: `print("Static (Word2Vec): bank -> single averaged vector")
print("Contextual (BERT) : 'river bank' != 'bank loan' (distinct vectors)")`,
        language: "python",
        expectedOutput: `Static (Word2Vec): bank -> single averaged vector
Contextual (BERT) : 'river bank' != 'bank loan' (distinct vectors)`,
        keyTakeaway: "Contextual representations resolve polysemy dynamically per sentence."
      }
    },
    {
      level: 4,
      title: "Semantic Representation Comparison Matrix",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students build a 4-row comparison table across One-Hot, TF-IDF, Static Embeddings, and Contextual Embeddings.",
      points: [
        "Compare all 4 representations on: Dimension, Sparsity, Synonym Capture, Polysemy Handling, and Compute Cost.",
        "Give 1 ideal use case for each (e.g., BM25/TF-IDF for exact legal search; Dense for paraphrase FAQ).",
        "Share your matrix with a classmate."
      ],
      communicationPrompt: "Explain when sparse TF-IDF/BM25 is STILL preferred over dense embeddings (exact IDs, rare codes, low compute).",
      solution: {
        summary: "Each representation has a sweet spot; hybrid sparse+dense retrieval combines exact keyword precision with semantic recall.",
        technicalSteps: [
          "Tabulate Dimension, Sparsity, Synonymy, and Polysemy."
        ],
        codeOrWorkedExample: `reps = [
    ("One-Hot", "|V|", "Sparse", "No", "No"),
    ("TF-IDF", "|V|", "Sparse", "No", "No"),
    ("Word2Vec", "100-300", "Dense", "Yes", "No"),
    ("Contextual", "768+", "Dense", "Yes", "Yes")
]
for r in reps:
    print(f"{r[0]:<11} dim={r[1]:<8} {r[2]:<7} syn={r[3]:<4} poly={r[4]}")`,
        language: "python",
        expectedOutput: `One-Hot     dim=|V|      Sparse  syn=No   poly=No
TF-IDF      dim=|V|      Sparse  syn=No   poly=No
Word2Vec    dim=100-300  Dense   syn=Yes  poly=No
Contextual  dim=768+     Dense   syn=Yes  poly=Yes`,
        keyTakeaway: "Choose representation complexity to match task requirements and compute budget."
      }
    }
  ],
  "u4-06": [
    {
      level: 1,
      title: "Sentiment Analysis: Negation, 'but'-Contrast & Sarcasm Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates why additive lexicon scoring fails on `'not bad'`, `'great battery, but terrible screen'`, and sarcastic praise.",
      points: [
        "Score `'The camera is not bad'` with naive sum (`bad = -2.0` -> Negative!) vs negation-shifted (`+1.0` -> Mildly Positive).",
        "Show `'Great battery, but terrible screen'`: naive average = `0.0` Neutral, whereas `'but'`-clause weighting (`0.5 * pre + 1.5 * post`) captures the negative verdict!",
        "Show sarcasm: `'Oh great, another 2-hour crash!'` (positive `'great'` + negative `'crash'`!).",
        "Introduce **Aspect-Based Sentiment Analysis (ABSA)** returning `{battery: +POS, screen: -NEG}`."
      ],
      communicationPrompt: "Tell your neighbor why `'not great'` should be mildly negative rather than `-1 * (+3.0) = -3.0` (extremely negative).",
      solution: {
        summary: "Scope-aware sentiment combines negation damping, `but`-clause weighting, and incongruity checks—or decomposes into ABSA aspect scores.",
        technicalSteps: [
          "Apply negation scalar `-0.5`..`-0.74` instead of `-1.0`.",
          "Weight post-`but` clause `1.5x` and pre-`but` clause `0.5x`."
        ],
        codeOrWorkedExample: `pre = 2.0   # "great battery"
post = -2.5 # "terrible screen"
naive = pre + post
weighted = 0.5 * pre + 1.5 * post
print(f"Naive={naive:.2f} | But-weighted={weighted:.2f}")`,
        language: "python",
        expectedOutput: `Naive=-0.50 | But-weighted=-2.75`,
        keyTakeaway: "Discourse connectives (`but`, `however`) shift sentiment emphasis onto the final clause."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Negation-Scope & Intensifier Scorer",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class implement a clause-aware sentiment scorer handling `'not'`, `'very'`, and punctuation resets; pairs test edge cases.",
      points: [
        "Build a tiny polarity lexicon: `{'good': 2.0, 'great': 3.0, 'bad': -2.0, 'terrible': -3.0}`.",
        "Track `neg_active` until punctuation (`.,!?`) and `boost = 1.5` after `'very'`/`'extremely'`.",
        "Pairs test `'The phone is not very good.'` vs `'Not bad, actually good!'`.",
        "Verify punctuation resets `neg_active = False` so `'not'` doesn't leak into the next sentence!"
      ],
      communicationPrompt: "Explain to your partner why negation scope must reset at commas/periods.",
      solution: {
        summary: "Resetting negation state at punctuation prevents negation from leaking across independent clauses.",
        technicalSteps: [
          "Toggle `neg = True` on `'not'`/`'never'`, reset on `[.,!?]`."
        ],
        codeOrWorkedExample: `LEX = {"good": 2.0, "bad": -2.0}
def score_sent(text):
    total, neg = 0.0, False
    for w in text.lower().split():
        clean = w.strip(".,!?")
        if clean in {"not", "never"}: neg = True
        elif clean in LEX:
            val = LEX[clean]
            total += (-0.6 * val) if neg else val
        if w[-1] in ".,!?": neg = False
    return round(total, 2)

print("not bad, good! ->", score_sent("not bad, good!"))`,
        language: "python",
        expectedOutput: `not bad, good! -> 3.2`,
        keyTakeaway: "Clause-bounded negation scope fixes both `'not bad'` and multi-clause sentences."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Aspect-Based Sentiment (ABSA) Extractor",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs extract `(aspect, polarity)` pairs from mixed product reviews without cross-clause opinion leakage.",
      points: [
        "Review: `'Amazing OLED display, though the chip heats up.'`",
        "Split on `'though'` / `'but'` into clauses.",
        "Match aspects (`display`, `chip`) and opinion words within each clause independently.",
        "Present your `(aspect, sentiment)` output to another pair."
      ],
      communicationPrompt: "Explain to peers why splitting on `'though'`/`'but'` stops `'amazing'` from attaching to `'chip'`.",
      solution: {
        summary: "Clause splitting isolates each aspect with its local opinion modifier.",
        technicalSteps: [
          "Split review on `\\b(but|though|however)\\b`.",
          "Score each clause and assign polarity to aspects mentioned inside it."
        ],
        codeOrWorkedExample: `import re
rev = "Amazing display, though the chip heats_up"
clauses = re.split(r"\\b(?:but|though)\\b", rev.lower())
aspects = ["display", "chip"]
pol = {"amazing": 1, "heats_up": -1}
for c in clauses:
    sc = sum(v for k, v in pol.items() if k in c)
    found = [a for a in aspects if a in c]
    print(f"Clause '{c.strip()}' -> aspects={found}, score={sc}")`,
        language: "python",
        expectedOutput: `Clause 'amazing display,' -> aspects=['display'], score=1
Clause 'the chip heats_up' -> aspects=['chip'], score=-1`,
        keyTakeaway: "ABSA turns mixed reviews into actionable component-level insights."
      }
    },
    {
      level: 4,
      title: "Ethical Sentiment Dashboard & Sarcasm Audit",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students audit 5 course/app feedback comments for sarcasm and write an ethical deployment note.",
      points: [
        "Collect 5 feedback comments (including 1 sarcastic comment and 1 mixed `but` comment).",
        "Run your clause-aware scorer and flag any discrepancy between raw score and true human intent.",
        "Write 2 sentences on ethical safeguards (e.g., never auto-penalize instructors/employees from raw sentiment scores without human review).",
        "Share with a peer."
      ],
      communicationPrompt: "Explain to a classmate why automated sentiment dashboards should surface *representative comments* alongside aggregate percentages.",
      solution: {
        summary: "Human-in-the-loop review and sarcasm awareness prevent misinterpreting noisy aggregate sentiment scores.",
        technicalSteps: [
          "Compute distribution + surface lowest-scoring comments for human inspection."
        ],
        codeOrWorkedExample: `comments = [("Great labs!", 0.8), ("Yeah right, 2-hour wait!", 0.5), ("Too fast, but clear.", -0.2)]
print("Flagged for human review:", [c for c, s in comments if s < 0 or "wait" in c])`,
        language: "python",
        expectedOutput: `Flagged for human review: ['Yeah right, 2-hour wait!', 'Too fast, but clear.']`,
        keyTakeaway: "Pair automated sentiment analytics with human review on edge cases and high-stakes decisions."
      }
    }
  ]
};
