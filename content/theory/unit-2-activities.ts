import type { TopicActivity } from '@/types/nlp';

export const unit2ActivitiesByTopicId: Record<string, TopicActivity[]> = {
  "u2-01": [
    {
      level: 1,
      title: "POS Tagging Live Demo: Ambiguous Homographs in Context",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher runs a POS tagger on identical words in different syntactic slots (`permit`, `refuse`, `book`) and leads discussion on why context overrides dictionary defaults.",
      points: [
        "Project two sentences: `'They refuse to permit us to obtain the refuse permit.'`",
        "Run POS tagging and inspect how `'refuse'` gets `VBP` first and `NN` second, while `'permit'` gets `VB` first and `NN` second.",
        "Explain core Penn Treebank tags (`NN/NNS`, `VB/VBD/VBG`, `JJ`, `RB`, `DT`, `IN`).",
        "Discuss how downstream tasks (lemmatization, chunking, WSD) depend on accurate POS tags."
      ],
      communicationPrompt: "Explain to your neighbor in 20 seconds why `'book'` cannot be assigned a single fixed POS tag in a dictionary.",
      solution: {
        summary: "POS taggers resolve lexical category ambiguity by inspecting neighboring words (`to` -> `VB`, `the` -> `NN`).",
        technicalSteps: [
          "Tokenize sentence into words.",
          "Inspect `(word, tag)` tuples returned by the tagger.",
          "Filter by tag prefix (`tag.startswith('VB')` for all verb forms)."
        ],
        codeOrWorkedExample: `tagged = [("They", "PRP"), ("refuse", "VBP"), ("to", "TO"), ("permit", "VB"), ("the", "DT"), ("refuse", "NN"), ("permit", "NN")]
verbs = [w for w, t in tagged if t.startswith("VB")]
nouns = [w for w, t in tagged if t.startswith("NN")]
print("Verbs:", verbs)
print("Nouns:", nouns)`,
        language: "python",
        expectedOutput: `Verbs: ['refuse', 'permit']
Nouns: ['refuse', 'permit']`,
        keyTakeaway: "Syntactic context (`to + VB` vs `the + NN`) disambiguates homographs automatically."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Extracting Noun Phrases & Verb Ratios",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a `(word, tag)` pattern filter to extract `DT + JJ + NN` phrases and compute Noun-to-Verb ratios; pairs cross-check indices.",
      points: [
        "Start with a 10-token tagged sentence.",
        "Co-write a loop scanning `zip(tagged, tagged[1:], tagged[2:])` for `(DT, JJ, NN)` trigrams.",
        "Pairs compute `Counter(tag for _, tag in tagged)` and verify Noun vs Verb counts.",
        "Supervisor checks that pairs don't miss plural nouns (`NNS`) or past verbs (`VBD`)."
      ],
      communicationPrompt: "Tell your partner why checking `tag.startswith('NN')` is safer than `tag == 'NN'` when counting nouns.",
      solution: {
        summary: "Prefix matching (`startswith('NN')`) groups singular, plural, and proper nouns (`NN`, `NNS`, `NNP`) cleanly.",
        technicalSteps: [
          "Slide a 3-token window over `tagged`.",
          "Match `(t1=='DT', t2.startswith('JJ'), t3.startswith('NN'))`."
        ],
        codeOrWorkedExample: `tagged = [("The", "DT"), ("smart", "JJ"), ("students", "NNS"), ("built", "VBD"), ("a", "DT"), ("fast", "JJ"), ("tagger", "NN")]
nps = [f"{w1} {w2} {w3}" for (w1, t1), (w2, t2), (w3, t3) in zip(tagged, tagged[1:], tagged[2:])
       if t1 == "DT" and t2.startswith("JJ") and t3.startswith("NN")]
print("Extracted DT+JJ+NN phrases:", nps)`,
        language: "python",
        expectedOutput: `Extracted DT+JJ+NN phrases: ['The smart students', 'a fast tagger']`,
        keyTakeaway: "Tag-prefix matching extracts structured phrases directly from `(word, tag)` streams."
      }
    },
    {
      level: 3,
      title: "Peer Lab: POS-Aware Lemmatization & Pattern Finder",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs map Penn Treebank tags to coarse WordNet POS tags (`n, v, a, r`) and debate tag-mapping edge cases.",
      points: [
        "Write `penn_to_coarse(tag)` mapping `J* -> 'a'`, `V* -> 'v'`, `R* -> 'r'`, `N* -> 'n'`.",
        "Test on `['NNP', 'VBG', 'JJR', 'RB', 'DT']`.",
        "Discuss in pairs what `penn_to_coarse('DT')` should return (default `'n'` or skip lemmatization).",
        "Present your mapping table to another pair."
      ],
      communicationPrompt: "Explain to peers why passing `'v'` vs `'n'` changes lemmatization of `'meeting'` or `'saw'`.",
      solution: {
        summary: "Coarse POS mapping bridges detailed Penn Treebank tags to WordNet's 4-tag lemmatizer.",
        technicalSteps: [
          "Inspect `tag[0]` (`N`, `V`, `J`, `R`) and map to WordNet constants."
        ],
        codeOrWorkedExample: `def penn_to_coarse(tag):
    if tag.startswith("J"): return "a"
    if tag.startswith("V"): return "v"
    if tag.startswith("R"): return "r"
    return "n"

for t in ["NNP", "VBG", "JJR", "RB"]:
    print(f"{t:<4} -> {penn_to_coarse(t)}")`,
        language: "python",
        expectedOutput: `NNP  -> n
VBG  -> v
JJR  -> a
RB   -> r`,
        keyTakeaway: "Accurate POS tags are a prerequisite for accurate lemmatization."
      }
    },
    {
      level: 4,
      title: "Personal Reading POS Profile Report",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students tag a paragraph of their own writing (or an article), compute POS percentages, and share stylistic observations with a peer.",
      points: [
        "Take a 30-word technical paragraph and a 30-word conversational message.",
        "Tag both (using NLTK or a lookup/regex tagger) and count coarse categories (`NOUN`, `VERB`, `ADJ`, `ADV`, `OTHER`).",
        "Compute percentage share per category.",
        "Share with a classmate which genre has more `ADJ/NOUN` vs `PRON/VERB`."
      ],
      communicationPrompt: "Write a 2-sentence stylistic comparison citing your exact Noun% and Verb% numbers.",
      solution: {
        summary: "Technical prose is noun-heavy (`NN` + `JJ`), while conversational text is pronoun- and verb-heavy.",
        technicalSteps: [
          "Bucket tags into coarse classes using `Counter`.",
          "Divide by `len(tagged)` for percentages."
        ],
        codeOrWorkedExample: `from collections import Counter

tech_tags = ["JJ", "NN", "NNS", "VBP", "JJ", "NN", "IN", "NN"]
c = Counter(t[0] for t in tech_tags)
tot = len(tech_tags)
for k, v in c.items():
    print(f"{k}: {100*v/tot:.1f}%")`,
        language: "python",
        expectedOutput: `J: 25.0%
N: 50.0%
V: 12.5%
I: 12.5%`,
        keyTakeaway: "Coarse POS distributions quantify writing register objectively."
      }
    }
  ],
  "u2-02": [
    {
      level: 1,
      title: "Dictionaries, defaultdict & Inverted Index Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts $O(n)$ list scanning vs $O(1)$ dict lookup, demonstrates `defaultdict(list)`, and builds a reverse tag-to-word index.",
      points: [
        "Show `pos = {'colorless': 'ADJ', 'ideas': 'N'}` and explain why `pos['unknown']` raises `KeyError` while `pos.get('unknown', 'NN')` is safe.",
        "Demonstrate `defaultdict(int)` and `defaultdict(set)` to avoid manual `if key not in d:` boilerplate.",
        "Invert `word -> tag` into `tag -> [words]` using `defaultdict(list)`.",
        "Discuss why hash-table lookups stay $O(1)$ even with 100,000+ lexicon entries."
      ],
      communicationPrompt: "Tell your neighbor when you should use `d.get(k, default)` vs `defaultdict(list)`.",
      solution: {
        summary: "Python dicts provide $O(1)$ lexical lookup; `defaultdict` eliminates `KeyError` boilerplate when building frequency maps and inverted indexes.",
        technicalSteps: [
          "Use `d.get(k, fallback)` for read-only safe lookup.",
          "Use `defaultdict(set)` to invert `{word: tag}` into `{tag: set_of_words}`."
        ],
        codeOrWorkedExample: `from collections import defaultdict

lexicon = {"run": "VB", "fast": "RB", "dog": "NN", "cat": "NN"}
print("Safe lookup:", lexicon.get("robot", "NN"))

by_tag = defaultdict(list)
for word, tag in lexicon.items():
    by_tag[tag].append(word)
print("Inverted index:", dict(by_tag))`,
        language: "python",
        expectedOutput: `Safe lookup: NN
Inverted index: {'VB': ['run'], 'RB': ['fast'], 'NN': ['dog', 'cat']}`,
        keyTakeaway: "Inverted indexes (`tag -> words`) power fast lexicon inspection and ambiguity audits."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Word-to-Tags Ambiguity Dictionary",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a `word -> Counter(tags)` map from a tagged corpus to find the most ambiguous words; pairs verify counts.",
      points: [
        "Start with `tagged = [('bank','NN'), ('bank','VB'), ('bank','NN'), ('the','DT'), ('run','VB'), ('run','NN')]`.",
        "Populate `tag_counts = defaultdict(Counter)`.",
        "Find all words with `len(tag_counts[w]) >= 2` (ambiguous words).",
        "Pairs compute the most frequent tag (`most_common(1)[0][0]`) for each ambiguous word."
      ],
      communicationPrompt: "Explain to your partner how `defaultdict(Counter)` stores BOTH which tags a word takes AND how often each occurs.",
      solution: {
        summary: "Nesting `defaultdict(Counter)` tracks per-word tag distributions in a single pass.",
        technicalSteps: [
          "Loop `for w, t in tagged: tag_counts[w][t] += 1`.",
          "Filter keys where `len(counts) > 1`."
        ],
        codeOrWorkedExample: `from collections import defaultdict, Counter

tagged = [("bank","NN"), ("bank","VB"), ("bank","NN"), ("the","DT"), ("run","VB"), ("run","NN")]
tc = defaultdict(Counter)
for w, t in tagged:
    tc[w][t] += 1

for w, counts in tc.items():
    if len(counts) > 1:
        print(f"{w:<6} -> tags={dict(counts)} | best={counts.most_common(1)[0][0]}")`,
        language: "python",
        expectedOutput: `bank   -> tags={'NN': 2, 'VB': 1} | best=NN
run    -> tags={'VB': 1, 'NN': 1} | best=VB`,
        keyTakeaway: "`defaultdict(Counter)` is the exact data structure behind a `UnigramTagger`."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Anagram & Signature Bucketing with Dictionaries",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs use `''.join(sorted(word))` as a dictionary key to group anagrams and discuss how canonical keys generalize to stemming/lemmatization.",
      points: [
        "Given `words = ['listen', 'silent', 'enlist', 'rat', 'tar', 'art', 'nlp']`, group anagrams using `defaultdict(list)`.",
        "Use `key = ''.join(sorted(w.lower()))`.",
        "Filter groups with `len(group) > 1`.",
        "Discuss in pairs how canonical-key bucketing resembles mapping inflected forms (`runs`, `running`) to a single lemma key (`run`)."
      ],
      communicationPrompt: "Explain to another pair why a tuple or string can be a dict key in Python, while a `list` raises `TypeError: unhashable type`.",
      solution: {
        summary: "Immutable canonical keys (`str` or `tuple`) allow $O(1)$ grouping of equivalent words via `defaultdict(list)`.",
        technicalSteps: [
          "Compute `sig = ''.join(sorted(w.lower()))`.",
          "Append `w` to `buckets[sig]`."
        ],
        codeOrWorkedExample: `from collections import defaultdict

words = ["listen", "silent", "enlist", "rat", "tar", "art", "nlp"]
buckets = defaultdict(list)
for w in words:
    buckets["".join(sorted(w.lower()))].append(w)

print([g for g in buckets.values() if len(g) > 1])`,
        language: "python",
        expectedOutput: `[['listen', 'silent', 'enlist'], ['rat', 'tar', 'art']]`,
        keyTakeaway: "Hashable canonical keys (`str`, `tuple`) enable $O(n)$ equivalence-class grouping."
      }
    },
    {
      level: 4,
      title: "Mini Reverse-Lookup & Synonym Dictionary",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students build a bidirectional tag/lemma lookup table and document its memory vs speed trade-offs.",
      points: [
        "Create a 10-word dictionary mapping `inflected -> lemma`.",
        "Build the reverse `lemma -> set_of_inflections` dictionary.",
        "Write a lookup helper returning both the lemma and all sibling inflections.",
        "Share your helper with a peer and verify it handles unknown words without `KeyError`."
      ],
      communicationPrompt: "Write a 2-sentence note explaining why storing a reverse index trades extra memory for $O(1)$ query speed.",
      solution: {
        summary: "Precomputing the reverse `lemma -> inflections` map avoids scanning the full lexicon on every query.",
        technicalSteps: [
          "Invert `{inflection: lemma}` into `defaultdict(set)`.",
          "Query safely with `.get()`."
        ],
        codeOrWorkedExample: `from collections import defaultdict

to_lemma = {"runs": "run", "running": "run", "ran": "run", "cats": "cat"}
siblings = defaultdict(set)
for form, lem in to_lemma.items():
    siblings[lem].add(form)

def inspect(word):
    lem = to_lemma.get(word, word)
    return lem, sorted(siblings.get(lem, {word}))

print(inspect("running"))`,
        language: "python",
        expectedOutput: `('run', ['ran', 'running', 'runs'])`,
        keyTakeaway: "Bidirectional dictionaries make morphological expansion instantaneous."
      }
    }
  ],
  "u2-03": [
    {
      level: 1,
      title: "DefaultTagger, RegexpTagger & Lookup Tagger Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates the three foundational automatic taggers and explains why `DefaultTagger('NN')` already scores ~13% on English text.",
      points: [
        "Show `DefaultTagger('NN')`: tags every token `'NN'` (baseline floor).",
        "Show `RegexpTagger` with ordered patterns: `[(r'.*ing$', 'VBG'), (r'.*ed$', 'VBD'), (r'.*ly$', 'RB'), (r'^-?[0-9]+$', 'CD'), (r'.*', 'NN')]`.",
        "Show `LookupTagger`: stores top-K most frequent `(word -> most_common_tag)` pairs in a dict, backed off to `DefaultTagger`.",
        "Discuss why pattern order inside `RegexpTagger` is critical (specific suffixes BEFORE `r'.*'`)."
      ],
      communicationPrompt: "Ask your neighbor: Why does `LookupTagger` performance plateau around top-1000 words, and how does `RegexpTagger` help the long tail?",
      solution: {
        summary: "Combining a high-frequency Lookup table with a morphological Regexp fallback covers both frequent irregulars and rare inflected words.",
        technicalSteps: [
          "Check `lookup.get(word)` first.",
          "If missing, test ordered regex rules; else default to `'NN'`."
        ],
        codeOrWorkedExample: `import re

LOOKUP = {"the": "DT", "is": "VBZ", "a": "DT", "to": "TO"}
PATTERNS = [(r".*ing$", "VBG"), (r".*ed$", "VBD"), (r".*ly$", "RB"), (r"^\\d+$", "CD"), (r".*", "NN")]

def tag_word(w):
    if w.lower() in LOOKUP:
        return LOOKUP[w.lower()]
    for pat, tag in PATTERNS:
        if re.match(pat, w):
            return tag

for w in ["The", "2026", "running", "quickly", "model"]:
    print(f"{w:<10} -> {tag_word(w)}")`,
        language: "python",
        expectedOutput: `The        -> DT
2026       -> CD
running    -> VBG
quickly    -> RB
model      -> NN`,
        keyTakeaway: "Lookup handles frequent closed-class words; Regexp handles unseen inflected words."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Evaluating Lookup Size vs. Accuracy",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class measure how accuracy scales as lookup table size grows from 5 to 20 words, with pairs testing backoff.",
      points: [
        "Build a tiny gold-tagged 20-word test sentence.",
        "Evaluate `DefaultTagger('NN')` accuracy first.",
        "Add a 5-word `LOOKUP` table, then a 10-word `LOOKUP` table, and recompute accuracy.",
        "Pairs add `RegexpTagger` as backoff and record the jump in accuracy."
      ],
      communicationPrompt: "Explain to your partner why the first 100 frequent words give the largest accuracy jump (Zipf's Law).",
      solution: {
        summary: "Because a small set of function words accounts for a huge fraction of running tokens, small lookup tables yield rapid initial accuracy gains.",
        technicalSteps: [
          "Compute `correct / total` against gold tags for each configuration."
        ],
        codeOrWorkedExample: `gold = [("the","DT"),("cat","NN"),("sat","VBD"),("on","IN"),("the","DT"),("mat","NN"),("quietly","RB")]
def acc(pred):
    return sum(1 for (_, gt), (_, pt) in zip(gold, pred) if gt == pt) / len(gold)

p_def = [(w, "NN") for w, _ in gold]
lookup = {"the": "DT", "on": "IN", "sat": "VBD"}
p_lkp = [(w, lookup.get(w, "NN")) for w, _ in gold]
print(f"Default acc: {acc(p_def):.2f} | Lookup acc: {acc(p_lkp):.2f}")`,
        language: "python",
        expectedOutput: `Default acc: 0.29 | Lookup acc: 0.86`,
        keyTakeaway: "Zipf's Law makes small lookup tables surprisingly effective baselines."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Debugging RegexpTagger Rule Order",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs debug a broken `RegexpTagger` pattern list where `'running'` and `'2026'` get tagged `'NN'`.",
      points: [
        "Inspect the buggy pattern list: `[(r'.*', 'NN'), (r'.*ing$', 'VBG'), (r'^\\d+$', 'CD')]`.",
        "Trace why every word hits `(r'.*', 'NN')` first.",
        "Reorder the patterns and add one new rule for plural nouns `r'.*s$'` (watching out for `'is'` or `'was'`!).",
        "Present your fix and the `'is'`/`'was'` exception to another pair."
      ],
      communicationPrompt: "Explain to peers why `r'.*s$'` must sit AFTER `LookupTagger` (so `'is'`/`'was'` aren't tagged `NNS`).",
      solution: {
        summary: "Catch-all `r'.*'` must always be last, and general plural rules like `r'.*s$'` must follow closed-class lookup.",
        technicalSteps: [
          "Move `(r'.*', 'NN')` to the end.",
          "Check `LookupTagger` before `RegexpTagger`."
        ],
        codeOrWorkedExample: `import re
PATTERNS = [(r"^\\d+$", "CD"), (r".*ing$", "VBG"), (r".*ed$", "VBD"), (r".*s$", "NNS"), (r".*", "NN")]
for w in ["2026", "running", "cats", "book"]:
    tag = next(t for p, t in PATTERNS if re.match(p, w))
    print(f"{w:<8} -> {tag}")`,
        language: "python",
        expectedOutput: `2026     -> CD
running  -> VBG
cats     -> NNS
book     -> NN`,
        keyTakeaway: "Rule order in `RegexpTagger` is a strict first-match cascade."
      }
    },
    {
      level: 4,
      title: "Custom Domain RegexpTagger for Code/Tech Text",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students craft 5 regex rules tailored to technical/academic tokens (versions `v2.1`, URLs, acronyms, hyphenated adjectives).",
      points: [
        "Write 5 regex rules for tech text (e.g., `^v\\d+(\\.\\d+)+$` -> `CD`, `^[A-Z]{2,}$` -> `NNP`, `.*-based$` -> `JJ`).",
        "Test on `'TensorFlow v2.1 runs GPU-based NLP models'`,",
        "Verify each token receives a sensible tag.",
        "Share your 5 rules with a classmate."
      ],
      communicationPrompt: "Explain in 2 sentences how domain-specific regex rules complement corpus-trained taggers.",
      solution: {
        summary: "Domain regexes handle structured technical tokens (`v2.1`, `GPU-based`) that standard news corpora rarely cover.",
        technicalSteps: [
          "Order domain-specific regexes before generic suffix rules."
        ],
        codeOrWorkedExample: `import re
TECH_RULES = [
    (r"^v\\d+(?:\\.\\d+)+$", "CD"),
    (r"^[A-Z]{2,}$", "NNP"),
    (r".*-based$", "JJ"),
    (r".*s$", "NNS"),
    (r".*", "NN"),
]
for w in ["TensorFlow", "v2.1", "GPU", "GPU-based", "models"]:
    print(w, "->", next(t for p, t in TECH_RULES if re.match(p, w)))`,
        language: "python",
        expectedOutput: `TensorFlow -> NN
v2.1 -> CD
GPU -> NNP
GPU-based -> JJ
models -> NNS`,
        keyTakeaway: "Custom `RegexpTagger` patterns cleanly patch domain-specific OOV gaps."
      }
    }
  ],
  "u2-04": [
    {
      level: 1,
      title: "Unigram, Bigram & Trigram Backoff Chains Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates why standalone `BigramTagger` fails with cascading `None`s and how chaining `Trigram -> Bigram -> Unigram -> Default` solves sparsity.",
      points: [
        "Show `UnigramTagger` ignoring context (`'the book'` vs `'to book'` both get `NN`).",
        "Show `BigramTagger` conditioning on `(prev_tag, word)` so `'to' + 'book'` -> `VB`.",
        "Demonstrate standalone `BigramTagger` hitting one unseen word -> `None` -> next word sees `prev_tag=None` -> cascading `None`s!",
        "Chain `t3 -> t2 -> t1 -> t0` and explain `cutoff` pruning."
      ],
      communicationPrompt: "Explain to your neighbor why a single `None` tag in a standalone `BigramTagger` breaks the tag of the *next* word too.",
      solution: {
        summary: "N-gram taggers condition on previously assigned tags; backoff chains prevent `None` cascades while preserving local syntactic context.",
        technicalSteps: [
          "Build `t0 = DefaultTagger('NN')`, `t1 = UnigramTagger(train, backoff=t0)`, `t2 = BigramTagger(train, backoff=t1)`."
        ],
        codeOrWorkedExample: `unigram = {"the": "DT", "to": "TO", "book": "NN"}
bigram = {("TO", "book"): "VB", ("DT", "book"): "NN"}

def tag_seq(words):
    out, prev = [], None
    for w in words:
        t = bigram.get((prev, w)) or unigram.get(w) or "NN"
        out.append((w, t))
        prev = t
    return out

print(tag_seq(["the", "book"]))
print(tag_seq(["to", "book"]))`,
        language: "python",
        expectedOutput: `[('the', 'DT'), ('book', 'NN')]
[('to', 'TO'), ('book', 'VB')]`,
        keyTakeaway: "Backoff chains combine high-context precision with low-context coverage."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Cutoff Pruning Experiment",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class simulate `cutoff=0` vs `cutoff=2` on bigram tag tables to see how pruning singletons reduces overfitting and table size.",
      points: [
        "Given 5 training bigrams where `('TO', 'book')` appears 4 times and `('DT', 'xyz')` appears once.",
        "Build the bigram lookup table with `cutoff=0` (keeps all) vs `cutoff=2` (keeps `count >= 2`).",
        "Pairs compare table size and verify `('TO', 'book')` survives.",
        "Discuss why `cutoff` trades tiny training-set coverage for smaller, cleaner models."
      ],
      communicationPrompt: "Tell your partner why memorizing a `(prev_tag, word)` pair seen only once in training can hurt test accuracy.",
      solution: {
        summary: "Setting `cutoff >= 1` drops noisy singleton contexts so rare words fall back cleanly to Unigram/Regexp.",
        technicalSteps: [
          "Count `(prev_tag, word) -> tag` frequencies.",
          "Retain entries only if `max_count >= cutoff`."
        ],
        codeOrWorkedExample: `from collections import Counter
obs = [("TO","book","VB")] * 4 + [("DT","xyz","NN")]
counts = Counter(obs)
kept = { (pt, w): t for (pt, w, t), c in counts.items() if c >= 2 }
print("Kept with cutoff=2:", kept)`,
        language: "python",
        expectedOutput: `Kept with cutoff=2: {('TO', 'book'): 'VB'}`,
        keyTakeaway: "`cutoff` prunes rare noisy contexts, shrinking model size and improving generalization."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Confusion Matrix Top-Error Detective",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs build a small confusion matrix between gold and predicted POS tags and diagnose the top error pair.",
      points: [
        "Compare `gold = ['DT','NN','VB','IN','DT','JJ','NN']` vs `pred = ['DT','NN','NN','IN','DT','NN','NN']`.",
        "Count `(g, p)` pairs where `g != p` using `Counter`.",
        "Identify the top confused pair (`VB` predicted as `NN`, `JJ` predicted as `NN`).",
        "Discuss in pairs which backoff tier (`Bigram` vs `Regexp`) fixes each confusion."
      ],
      communicationPrompt: "Present your top confusion pair to another pair and name the exact feature/tier that fixes it.",
      solution: {
        summary: "Confusion matrices pinpoint systematic tagger errors (e.g., `DefaultTagger('NN')` causing `VB -> NN` and `JJ -> NN` confusions).",
        technicalSteps: [
          "Zip `gold` and `pred`.",
          "Count `(g, p)` mismatches."
        ],
        codeOrWorkedExample: `from collections import Counter
gold = ["DT","NN","VB","IN","DT","JJ","NN"]
pred = ["DT","NN","NN","IN","DT","NN","NN"]
errors = Counter((g, p) for g, p in zip(gold, pred) if g != p)
print("Top confusions:", errors.most_common())`,
        language: "python",
        expectedOutput: `Top confusions: [(('VB', 'NN'), 1), (('JJ', 'NN'), 1)]`,
        keyTakeaway: "Error-driven confusion analysis guides targeted tagger improvements."
      }
    },
    {
      level: 4,
      title: "Sentence-Boundary Tagging Reset Check",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students verify why `BigramTagger` must reset `prev_tag = None` (or `<s>`) at sentence boundaries instead of bleeding across sentences.",
      points: [
        "Run a bigram tagger on 2 concatenated sentences vs 2 separate sentences.",
        "Show how the final `.` tag of Sentence 1 shouldn't condition the first word of Sentence 2 differently from `<s>`.",
        "Implement sentence-boundary reset in your tagger loop.",
        "Share your test case with a peer."
      ],
      communicationPrompt: "Write a 2-sentence explanation of why `tagged_sents()` is preferred over a flat `tagged_words()` stream for N-gram taggers.",
      solution: {
        summary: "Training and evaluating per sentence (`sents`) prevents artificial cross-sentence tag transitions.",
        technicalSteps: [
          "Reset `prev_tag = '<s>'` at the start of every sentence."
        ],
        codeOrWorkedExample: `sents = [["The", "cat", "slept", "."], ["Dogs", "bark", "."]]
for s in sents:
    prev = "<s>"
    print("Start sentence with prev =", prev, "->", s[0])`,
        language: "python",
        expectedOutput: `Start sentence with prev = <s> -> The
Start sentence with prev = <s> -> Dogs`,
        keyTakeaway: "Sentence boundaries reset N-gram tag history cleanly."
      }
    }
  ],
  "u2-05": [
    {
      level: 1,
      title: "Brill Transformation-Based Tagging (TBL) Live Trace",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher walks through Brill's iterative error-driven rule learner (`NN -> VB if prev_tag == TO`) and computes `Net_Gain = Fixed - Broken`.",
      points: [
        "Start with an initial Unigram tagger output: `'want/VBP to/TO book/NN a/DT flight/NN'`.",
        "Apply candidate rule `NN -> VB if prev_tag == TO`.",
        "Show `'book/NN'` becomes `'book/VB'` (+1 fixed), while checking if any `'to/TO <real_noun>'` was broken.",
        "Compare Brill TBL (compact, human-readable rules) vs N-gram tables."
      ],
      communicationPrompt: "Tell your neighbor why Brill TBL computes `Fixed - Broken` instead of just counting `Fixed`.",
      solution: {
        summary: "Brill TBL greedily selects transformation rules that maximize net error reduction (`Errors_Fixed - Errors_Introduced`).",
        technicalSteps: [
          "Apply initial tagger.",
          "Score candidate rules on `(current_tags, gold_tags)`.",
          "Apply winning rule and repeat until `net_gain < min_gain`."
        ],
        codeOrWorkedExample: `gold = [("to","TO"), ("book","VB"), ("to","TO"), ("school","NN")]
cur  = [("to","TO"), ("book","NN"), ("to","TO"), ("school","NN")]
fixed = sum(1 for i in range(1, len(cur)) if cur[i-1][1]=="TO" and cur[i][1]=="NN" and gold[i][1]=="VB")
broken = sum(1 for i in range(1, len(cur)) if cur[i-1][1]=="TO" and cur[i][1]=="NN" and gold[i][1]=="NN")
print(f"Rule (NN->VB if prev=TO): fixed={fixed}, broken={broken}, net={fixed-broken}")`,
        language: "python",
        expectedOutput: `Rule (NN->VB if prev=TO): fixed=1, broken=0, net=1`,
        keyTakeaway: "Net gain prevents overly broad rules that break more tags than they fix."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Scoring Competing Brill Patch Rules",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class score two candidate Brill rules on a mini corpus and pick the winner together; pairs verify the counts.",
      points: [
        "Evaluate Rule A (`NN -> VB if prev_tag == TO`) vs Rule B (`VBD -> VBN if prev_tag == VBD`).",
        "Compute `net_gain` for both rules on a 6-token sample.",
        "Pairs apply the winning rule and check remaining errors.",
        "Discuss why rule application order matters (Rule 2 sees tags updated by Rule 1!)."
      ],
      communicationPrompt: "Explain to your partner why Brill rules are applied sequentially in learned order at test time.",
      solution: {
        summary: "Later Brill rules depend on tags corrected by earlier rules, so test-time inference replays the exact learned sequence.",
        technicalSteps: [
          "Score all candidate rules, pick `max(net_gain)`, apply to corpus, repeat."
        ],
        codeOrWorkedExample: `tags = ["PRP", "VBD", "VBD"] # e.g., "He had walked(VBD->VBN)"
gold = ["PRP", "VBD", "VBN"]
# Rule B: VBD -> VBN if prev == VBD
new_tags = tags[:]
for i in range(1, len(new_tags)):
    if new_tags[i-1] == "VBD" and new_tags[i] == "VBD":
        new_tags[i] = "VBN"
print("After Rule B:", new_tags, "Matches gold:", new_tags == gold)`,
        language: "python",
        expectedOutput: `After Rule B: ['PRP', 'VBD', 'VBN'] Matches gold: True`,
        keyTakeaway: "Sequential rule replay lets later rules build on earlier corrections."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Designing Custom Brill Templates",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs invent 3 Brill templates (looking at `next_tag`, `prev_word`, or `suffix`) and pitch them to peers.",
      points: [
        "Look at 3 errors: `'the/DT fast/NN car/NN'`, `'will/MD run/NN'`, `'a/DT 2026/NN report/NN'`.",
        "Write a Brill template for each (e.g., `NN -> JJ if next_tag == NN and prev_tag == DT`).",
        "Test your templates mentally for potential false positives.",
        "Present your best template to another pair."
      ],
      communicationPrompt: "Justify to peers one case where your template could introduce an error (e.g., noun compounds like `'the/DT stone/NN wall/NN'`).",
      solution: {
        summary: "Templates combining `prev_tag` and `next_tag` (or `prev_word`) target specific syntactic confusions cleanly.",
        technicalSteps: [
          "Define template `(from_tag, to_tag, context_condition)`.",
          "Check compound-noun exceptions."
        ],
        codeOrWorkedExample: `templates = [
    "NN -> VB if prev_tag == MD",
    "NN -> CD if word.isdigit()",
    "NN -> JJ if prev_tag == DT and next_tag == NN"
]
for t in templates:
    print("Template:", t)`,
        language: "python",
        expectedOutput: `Template: NN -> VB if prev_tag == MD
Template: NN -> CD if word.isdigit()
Template: NN -> JJ if prev_tag == DT and next_tag == NN`,
        keyTakeaway: "Good Brill templates balance expressive context with low false-positive risk."
      }
    },
    {
      level: 4,
      title: "Brill vs. HMM Trade-Off Brief",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students compare rule-based Brill TBL vs statistical HMM/Bigram tagging and write a concise engineering memo.",
      points: [
        "Compare Brill TBL and Bigram/HMM taggers on: Interpretability, Training Speed, Inference Speed, and Model Size.",
        "Write 1 concrete scenario where Brill TBL is preferred (e.g., auditable medical/legal rules).",
        "Write 1 scenario where statistical tagging is preferred.",
        "Share your 4-row comparison table with a classmate."
      ],
      communicationPrompt: "Summarize in 25 words why human-readable patch rules are valuable in regulated domains.",
      solution: {
        summary: "Brill TBL offers compact, auditable rules and fast inference, whereas statistical models train faster on massive corpora.",
        technicalSteps: [
          "Compare along Interpretability, Training Time, Inference Speed, and Footprint."
        ],
        codeOrWorkedExample: `comparison = {
    "Interpretability": ("High (readable rules)", "Medium (probability tables)"),
    "Training Speed": ("Slow (greedy rule search)", "Fast (single count pass)"),
    "Model Size": ("Tiny (50-200 rules)", "Large (n-gram tables)")
}
for k, (brill, stat) in comparison.items():
    print(f"{k:<18} | Brill: {brill:<24} | Stat: {stat}")`,
        language: "python",
        expectedOutput: `Interpretability   | Brill: High (readable rules)    | Stat: Medium (probability tables)
Training Speed     | Brill: Slow (greedy rule search) | Stat: Fast (single count pass)
Model Size         | Brill: Tiny (50-200 rules)       | Stat: Large (n-gram tables)`,
        keyTakeaway: "Choose Brill TBL when auditability and tiny footprint matter."
      }
    }
  ],
  "u2-06": [
    {
      level: 1,
      title: "Three Evidences for Word Category: Morphological, Distributional, Syntactic",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher shows how linguists and NLP models classify an unknown word `'blorping'` or `'glorfed'` using 3 independent evidence streams.",
      points: [
        "Project a Jabberwocky sentence: `'The blorpy wug glorfed softly near the blorp.'`",
        "Ask the class to identify the POS of `'blorpy'`, `'wug'`, `'glorfed'`, `'softly'` despite zero dictionary entries!",
        "Map each clue to its evidence type: Morphological (`-ed`, `-ly`, `-y`), Distributional (`the ___`), Syntactic (subject-verb-adverb slot).",
        "Connect to how supervised feature extractors encode all 3 clues."
      ],
      communicationPrompt: "Tell your neighbor which clue (Morphological or Syntactic) tells you `'wug'` is a Noun in `'The blorpy wug glorfed'`.",
      solution: {
        summary: "Even completely invented words are tagged accurately by combining suffix morphology with syntactic slot distribution.",
        technicalSteps: [
          "Extract morphological suffix (`-ed`, `-ly`).",
          "Extract syntactic neighbors (`prev_word='The'`, `prev_pos='DT'`)."
        ],
        codeOrWorkedExample: `sent = ["The", "blorpy", "wug", "glorfed", "softly"]
clues = {
    "blorpy": "ADJ (between DT 'The' and Noun, -y suffix)",
    "wug": "NN (follows DT + ADJ, precedes past verb)",
    "glorfed": "VBD (-ed suffix, follows subject NP)",
    "softly": "RB (-ly suffix, modifies verb)"
}
for w, c in clues.items():
    print(f"{w:<8} -> {c}")`,
        language: "python",
        expectedOutput: `blorpy   -> ADJ (between DT 'The' and Noun, -y suffix)
wug      -> NN (follows DT + ADJ, precedes past verb)
glorfed  -> VBD (-ed suffix, follows subject NP)
softly   -> RB (-ly suffix, modifies verb)`,
        keyTakeaway: "Combining morphological + distributional + syntactic features solves OOV word categorization."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Building a 3-Evidence Word Feature Extractor",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write `word_features(sent, i)` encoding word shape, suffixes, and left/right neighbors; pairs verify outputs.",
      points: [
        "Write `word_features(tokens, i)` returning `suffix1`, `suffix2`, `suffix3`, `is_title`, `prev_word`, `next_word`.",
        "Handle `i == 0` (`prev_word = '<START>'`) and `i == len(tokens)-1` (`next_word = '<END>'`).",
        "Pairs test on `'Apple launched new AI'` at index `0` and `1`.",
        "Discuss why `prev_word` + `suffix2` together resolve `'to book'` vs `'booking'`."
      ],
      communicationPrompt: "Verify with your partner why `<START>` and `<END>` sentinels are cleaner than `None` or crashing at boundaries.",
      solution: {
        summary: "A unified feature dict captures both internal morphology and external syntactic context cleanly.",
        technicalSteps: [
          "Extract `w[-1:]`, `w[-2:]`, `w[-3:]`.",
          "Add boundary-safe `prev_word` and `next_word`."
        ],
        codeOrWorkedExample: `def word_features(tokens, i):
    w = tokens[i]
    return {
        "suffix1": w[-1:].lower(),
        "suffix2": w[-2:].lower(),
        "is_title": w.istitle(),
        "prev_word": tokens[i-1].lower() if i > 0 else "<START>",
        "next_word": tokens[i+1].lower() if i + 1 < len(tokens) else "<END>",
    }

toks = ["Apple", "launched", "AI"]
print(word_features(toks, 0))
print(word_features(toks, 1))`,
        language: "python",
        expectedOutput: `{'suffix1': 'e', 'suffix2': 'le', 'is_title': True, 'prev_word': '<START>', 'next_word': 'launched'}
{'suffix1': 'd', 'suffix2': 'ed', 'is_title': False, 'prev_word': 'apple', 'next_word': 'ai'}`,
        keyTakeaway: "Boundary-safe context + suffix features form the backbone of discriminative POS taggers."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Jabberwocky Word-Category Challenge",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs craft a 10-word Jabberwocky sentence with 4 invented words and challenge another pair to tag it with evidence.",
      points: [
        "Invent 4 nonsense words with realistic English suffixes (`-tion`, `-ing`, `-ly`, `-ed`).",
        "Embed them in a grammatical sentence.",
        "Swap sentences with a neighboring pair and tag each nonsense word with POS + 2 reasons.",
        "Compare whether both pairs agree on all 4 tags."
      ],
      communicationPrompt: "Defend your POS tag for a nonsense word using explicit linguistic terms ('distributional frame', 'inflectional suffix').",
      solution: {
        summary: "Closed-class function words (`the`, `to`, `a`, `will`) + suffixes constrain unknown words to unique POS categories.",
        technicalSteps: [
          "Anchor sentence with determiners, auxiliaries, and prepositions.",
          "Infer unknown word categories from slots and suffixes."
        ],
        codeOrWorkedExample: `jabber = "All mimsy borogoves were gyring softly."
# borogoves: plural -s after JJ 'mimsy' -> NNS
# gyring: -ing after auxiliary 'were' -> VBG
print("Sentence:", jabber)`,
        language: "python",
        expectedOutput: `Sentence: All mimsy borogoves were gyring softly.`,
        keyTakeaway: "Function words act as structural scaffolding that reveals unknown content-word categories."
      }
    },
    {
      level: 4,
      title: "Morphological vs. Context Conflict Log",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students find 4 real English words where morphology misleads (`friendly`, `king`, `building`, `fast`) and show how context resolves them.",
      points: [
        "List 4 words whose suffix suggests the wrong POS (`friendly` looks like `-ly` ADV, `king` looks like `-ing` VBG).",
        "Write one sentence for each showing its true POS in context.",
        "Explain which feature in `word_features()` overrides the misleading suffix.",
        "Share your 4 examples with a study partner."
      ],
      communicationPrompt: "Explain in 2 sentences why classifiers need BOTH morphological and contextual features.",
      solution: {
        summary: "Suffixes are strong priors, but syntactic context (`a friendly dog` -> `JJ` between `DT` and `NN`) overrides derivational exceptions.",
        technicalSteps: [
          "Pair each exception with its syntactic frame."
        ],
        codeOrWorkedExample: `exceptions = [
    ("friendly", "a friendly dog", "JJ (not RB: between DT and NN)"),
    ("king", "the king ruled", "NN (not VBG: len=4, follows DT)"),
    ("fast", "a fast car / ran fast", "JJ vs RB (noun-modifier vs verb-modifier)")
]
for w, ex, note in exceptions:
    print(f"{w:<10} | {ex:<24} -> {note}")`,
        language: "python",
        expectedOutput: `friendly   | a friendly dog           -> JJ (not RB: between DT and NN)
king       | the king ruled           -> NN (not VBG: len=4, follows DT)
fast       | a fast car / ran fast    -> JJ vs RB (noun-modifier vs verb-modifier)`,
        keyTakeaway: "Context resolves morphological exceptions and zero-derivation homographs."
      }
    }
  ],
  "u2-07": [
    {
      level: 1,
      title: "Supervised Classification Workflow & 3-Way Split Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates the end-to-end supervised NLP workflow: Raw Input -> Feature Extractor -> `(featureset, label)` -> Train/Dev-Test/Test Split -> Classifier.",
      points: [
        "Draw the two-phase diagram: Training (`(features, gold_label) -> Model`) and Inference (`new_input -> features -> Model -> predicted_label`).",
        "Explain why Feature Extractor MUST be identical at training and inference time.",
        "Demonstrate why we split into **Train (70%)**, **Dev-Test (15%)**, and **Test (15%)**.",
        "Warn against tuning features on the final Test set (data leakage)."
      ],
      communicationPrompt: "Explain to your neighbor in 20 seconds the difference between **Dev-Test** and **Test**.",
      solution: {
        summary: "Dev-Test supports iterative error analysis and feature tuning; Test is held out strictly for one final unbiased evaluation.",
        technicalSteps: [
          "Shuffle labeled data with a fixed random seed.",
          "Slice into `train`, `dev_test`, and `test` before any feature inspection."
        ],
        codeOrWorkedExample: `import random
data = [f"item_{i}" for i in range(20)]
random.Random(42).shuffle(data)
train, dev, test = data[:14], data[14:17], data[17:]
print(f"Train={len(train)}, Dev-Test={len(dev)}, Test={len(test)}")`,
        language: "python",
        expectedOutput: `Train=14, Dev-Test=3, Test=3`,
        keyTakeaway: "Never tune features on the final Test set; use Dev-Test for all iterations."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Building a Feature-Dict Classifier Pipeline",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a labeled `(feature_dict, label)` dataset and inspect informative features; pairs verify no label leakage.",
      points: [
        "Write `doc_features(text, vocab)` returning `{f'contains({w})': (w in words) for w in vocab}`.",
        "Build `[(doc_features(txt, vocab), label) for txt, label in raw_docs]`.",
        "Pairs verify that `vocab` is built from `train` ONLY (not `test`!).",
        "Inspect why unseen test words are simply ignored cleanly."
      ],
      communicationPrompt: "Ask your partner: What happens if you build `vocab` using the entire dataset before splitting?",
      solution: {
        summary: "Building the vocabulary only from `train` prevents test-set distribution leakage.",
        technicalSteps: [
          "Split `(text, label)` pairs first.",
          "Extract `vocab` from `train` only.",
          "Vectorize `train`, `dev`, and `test` with `doc_features`."
        ],
        codeOrWorkedExample: `train_docs = [("great movie loved it", "pos"), ("boring slow plot", "neg")]
vocab = sorted({w for txt, _ in train_docs for w in txt.split()})
def doc_features(txt):
    words = set(txt.split())
    return {f"has({w})": (w in words) for w in vocab}

print(doc_features("great plot"))`,
        language: "python",
        expectedOutput: `{'has(boring)': False, 'has(great)': True, 'has(it)': False, 'has(loved)': False, 'has(movie)': False, 'has(plot)': True, 'has(slow)': False}`,
        keyTakeaway: "Fit all vocabulary/scaling artifacts on `train` only."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Spotting Data Leakage Scenarios",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs audit 3 buggy ML snippets for data leakage and present fixes to peers.",
      points: [
        "Audit Snippet 1: `oversample(data)` then `train_test_split(data)`.",
        "Audit Snippet 2: `TfidfVectorizer().fit_transform(all_docs)` then `split()`.",
        "Audit Snippet 3: `features = {'id': doc_id, 'word': text}`.",
        "Write the exact fix for each and explain to another pair."
      ],
      communicationPrompt: "State the leakage mechanism in Snippet 1 and 2 in one sentence each.",
      solution: {
        summary: "All preprocessing, oversampling, and vocabulary fitting must occur inside the training split only.",
        technicalSteps: [
          "Split first -> oversample `train` only -> fit vectorizer on `train` only -> drop IDs."
        ],
        codeOrWorkedExample: `fixes = [
    "1. Split BEFORE oversampling so duplicates never cross into test.",
    "2. Fit TfidfVectorizer on train_docs ONLY, then .transform(test_docs).",
    "3. Remove unique doc_id from features to prevent memorization."
]
print("\\n".join(fixes))`,
        language: "python",
        expectedOutput: `1. Split BEFORE oversampling so duplicates never cross into test.
2. Fit TfidfVectorizer on train_docs ONLY, then .transform(test_docs).
3. Remove unique doc_id from features to prevent memorization.`,
        keyTakeaway: "Clean train/test boundaries guarantee honest generalization estimates."
      }
    },
    {
      level: 4,
      title: "Design a Labeled Mini-Dataset & Feature Spec",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students design a 12-example labeled dataset for a binary task (e.g., Question vs Command) and write its feature extractor.",
      points: [
        "Create 12 labeled sentences (6 `Question`, 6 `Command`).",
        "Split 8 Train / 4 Test.",
        "Write `sentence_features(s)` with 4 non-trivial features (first word, ends with `?`, starts with verb, length).",
        "Share your feature design with a peer."
      ],
      communicationPrompt: "Explain why `first_word` (`'please'`, `'who'`, `'what'`) is a strong signal for Questions vs Commands.",
      solution: {
        summary: "Syntactic cues like initial wh-words and final punctuation separate Questions from Commands cleanly.",
        technicalSteps: [
          "Extract `first_word`, `ends_qmark`, and `word_count`."
        ],
        codeOrWorkedExample: `WH = {"who", "what", "when", "where", "why", "how"}
def sent_features(s):
    w = s.lower().split()
    return {"starts_wh": w[0] in WH, "ends_q": s.endswith("?"), "len": len(w)}

print(sent_features("Where is the NLP lab?"))
print(sent_features("Submit your notebook now."))`,
        language: "python",
        expectedOutput: `{'starts_wh': True, 'ends_q': True, 'len': 5}
{'starts_wh': False, 'ends_q': False, 'len': 4}`,
        keyTakeaway: "Targeted linguistic features outperform raw word counts on small datasets."
      }
    }
  ],
  "u2-08": [
    {
      level: 1,
      title: "4 Classic NLP Classification Tasks Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts feature design across Name Classification, Document Sentiment, POS-in-Context, and Dialogue Act Tagging.",
      points: [
        "Name Classification: subword `last_letter`, `last2`, `prefix2`.",
        "Document Sentiment: `contains(top_word)` boolean bag-of-words.",
        "POS-in-Context: `suffix`, `prev_word`, `prev_pos` (sequence history!).",
        "Dialogue Act Tagging: `prev_act`, `has_qmark`, `first_word`."
      ],
      communicationPrompt: "Tell your neighbor why Name Classification uses character suffixes while Document Sentiment uses word-presence features.",
      solution: {
        summary: "Feature granularity matches the linguistic level of the task: characters for names, words for documents, and history+context for sequences.",
        technicalSteps: [
          "Match feature family to task granularity."
        ],
        codeOrWorkedExample: `tasks = {
    "Name Gender": "last1, last2, first2, length",
    "Movie Sentiment": "top-2000 word presence",
    "POS-in-Context": "word suffixes + prev_word + prev_pos",
    "Dialogue Acts": "first_word + ends_qmark + prev_act"
}
for t, f in tasks.items():
    print(f"{t:<16} -> {f}")`,
        language: "python",
        expectedOutput: `Name Gender      -> last1, last2, first2, length
Movie Sentiment  -> top-2000 word presence
POS-in-Context   -> word suffixes + prev_word + prev_pos
Dialogue Acts    -> first_word + ends_qmark + prev_act`,
        keyTakeaway: "Effective NLP classification starts by choosing the right feature representation for the task."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Name Suffix Feature Iteration",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class iterate on name-classification features (`last1` -> `last1 + last2 + first1`) and observe accuracy gains.",
      points: [
        "Start with `{'last1': name[-1].lower()}` on a small labeled name list.",
        "Add `last2 = name[-2:].lower()` and `ends_vowel = name[-1].lower() in 'aeiou'`.",
        "Pairs test `'Aarav'`, `'Ananya'`, `'Rohan'`, `'Meera'` and inspect extracted dicts.",
        "Discuss why `last2` captures patterns like `'-na'`, `'-ya'`, `'-an'`."
      ],
      communicationPrompt: "Explain to your partner why `last2` carries more signal than `last1` alone without memorizing the whole name.",
      solution: {
        summary: "2-character suffixes capture gender/morphological endings while generalizing to unseen names.",
        technicalSteps: [
          "Extract `last1`, `last2`, `ends_vowel`, and `len`."
        ],
        codeOrWorkedExample: `def name_features(name):
    n = name.lower()
    return {"last1": n[-1:], "last2": n[-2:], "ends_vowel": n[-1:] in "aeiou", "len": len(n)}

for nm in ["Ananya", "Rohan"]:
    print(nm, "->", name_features(nm))`,
        language: "python",
        expectedOutput: `Ananya -> {'last1': 'a', 'last2': 'ya', 'ends_vowel': True, 'len': 6}
Rohan -> {'last1': 'n', 'last2': 'an', 'ends_vowel': False, 'len': 5}`,
        keyTakeaway: "Subword n-gram suffixes generalize across unseen names."
      }
    },
    {
      level: 3,
      title: "Peer Lab: History-Aware Sequence Classifier",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs trace greedy sequence classification where `prev_tag` is passed from step `i-1` to step `i`.",
      points: [
        "Write a loop `history = []` over a 4-word sentence.",
        "At step `i`, extract `{'word': w, 'prev_tag': history[-1] if history else '<START>'}`.",
        "Append predicted tag to `history`.",
        "Discuss in pairs what happens if step `1` predicts the wrong tag (error propagation!)."
      ],
      communicationPrompt: "Explain error propagation in greedy sequence tagging to another pair in 20 seconds.",
      solution: {
        summary: "Greedy sequence tagging feeds predicted tags forward as features; one early mistake can mislead the next step.",
        technicalSteps: [
          "Maintain `history` list of predicted tags.",
          "Pass `history[-1]` into `features(tokens, i, history)`."
        ],
        codeOrWorkedExample: `tokens = ["They", "refuse", "to", "book"]
history = []
for i, w in enumerate(tokens):
    prev_t = history[-1] if history else "<START>"
    pred = "VB" if (prev_t == "TO" and w == "book") else ("TO" if w == "to" else "NN")
    history.append(pred)
print(list(zip(tokens, history)))`,
        language: "python",
        expectedOutput: `[('They', 'NN'), ('refuse', 'NN'), ('to', 'TO'), ('book', 'VB')]`,
        keyTakeaway: "Sequential history resolves local ambiguity, though greedy decoding can propagate errors."
      }
    },
    {
      level: 4,
      title: "Dialogue Act Feature Design",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students design features for 4 dialogue acts (`Greeting`, `Question`, `Statement`, `Thanks`) and test on chat transcripts.",
      points: [
        "Write `dialogue_features(utt, prev_act)`.",
        "Include `has_qmark`, `has_greeting`, `has_thanks`, `prev_act`, and `word_count`.",
        "Test on a 4-turn conversation.",
        "Share your feature dict with a peer."
      ],
      communicationPrompt: "Explain why `'Sure!'` needs `prev_act` to tell if it's an `Answer` or a `Backchannel`.",
      solution: {
        summary: "Combining surface cues with `prev_act` disambiguates short conversational turns.",
        technicalSteps: [
          "Extract lexical cues + punctuation + `prev_act`."
        ],
        codeOrWorkedExample: `def dialogue_features(utt, prev_act):
    low = utt.lower()
    return {
        "qmark": "?" in utt,
        "greet": any(g in low for g in ["hi", "hello"]),
        "thanks": "thank" in low,
        "prev_act": prev_act
    }
print(dialogue_features("Sure!", "Question"))`,
        language: "python",
        expectedOutput: `{'qmark': False, 'greet': False, 'thanks': False, 'prev_act': 'Question'}`,
        keyTakeaway: "Conversational history is essential for classifying short utterances."
      }
    }
  ],
  "u2-09": [
    {
      level: 1,
      title: "Accuracy Paradox, Precision, Recall & F1 Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates how a dummy classifier scores 97% accuracy on imbalanced data while having 0% F1 on the minority class.",
      points: [
        "Project 1,000 emails: 970 Ham, 30 Spam.",
        "Compute Dummy (`predict Ham`) Accuracy = 97%, Precision = 0, Recall = 0, F1 = 0.",
        "Derive `Precision = TP / (TP + FP)`, `Recall = TP / (TP + FN)`, and harmonic mean `F1 = 2*P*R / (P + R)`.",
        "Explain why harmonic mean penalizes extreme imbalance between P and R (unlike arithmetic mean)."
      ],
      communicationPrompt: "Tell your neighbor why arithmetic mean `(1.0 + 0.0)/2 = 0.50` is misleading compared to harmonic mean `F1 = 0.0`.",
      solution: {
        summary: "Precision, Recall, and F1 expose minority-class failures hidden by raw Accuracy.",
        technicalSteps: [
          "Compute `TP, FP, FN, TN`.",
          "Compute `P`, `R`, and `F1 = 2*P*R / (P+R)`."
        ],
        codeOrWorkedExample: `tp, fp, fn = 28, 40, 2
p = tp / (tp + fp)
r = tp / (tp + fn)
f1 = 2 * p * r / (p + r)
print(f"Precision={p:.3f}, Recall={r:.3f}, F1={f1:.3f}")`,
        language: "python",
        expectedOutput: `Precision=0.412, Recall=0.933, F1=0.571`,
        keyTakeaway: "Never rely on raw Accuracy alone for imbalanced classification."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Confusion Matrix & Cross-Validation",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compute a 3-class confusion matrix and Macro-F1 together; pairs verify every cell.",
      points: [
        "Given `gold = ['A','A','B','B','C','C']` and `pred = ['A','B','B','B','C','A']`.",
        "Build the 3x3 confusion matrix using `Counter`.",
        "Compute per-class Precision, Recall, F1, and average them (Macro-F1).",
        "Discuss why K-fold cross-validation (`K=5`) gives a more reliable estimate than a single small split."
      ],
      communicationPrompt: "Explain to your partner the difference between Macro-F1 (treats all classes equally) and Micro-F1 (weights by class frequency).",
      solution: {
        summary: "Macro-F1 averages per-class F1 equally, ensuring rare classes matter just as much as frequent ones.",
        technicalSteps: [
          "Compute `TP, FP, FN` per class.",
          "Average class F1 scores."
        ],
        codeOrWorkedExample: `gold = ["A","A","B","B","C","C"]
pred = ["A","B","B","B","C","A"]
f1s = []
for cls in ["A", "B", "C"]:
    tp = sum(1 for g, p in zip(gold, pred) if g == cls and p == cls)
    fp = sum(1 for g, p in zip(gold, pred) if g != cls and p == cls)
    fn = sum(1 for g, p in zip(gold, pred) if g == cls and p != cls)
    p = tp / (tp + fp) if (tp + fp) else 0
    r = tp / (tp + fn) if (tp + fn) else 0
    f1 = 2 * p * r / (p + r) if (p + r) else 0
    f1s.append(f1)
    print(f"Class {cls}: P={p:.2f} R={r:.2f} F1={f1:.2f}")
print(f"Macro-F1: {sum(f1s)/3:.2f}")`,
        language: "python",
        expectedOutput: `Class A: P=0.50 R=0.50 F1=0.50
Class B: P=0.67 R=1.00 F1=0.80
Class C: P=1.00 R=0.50 F1=0.67
Macro-F1: 0.66`,
        keyTakeaway: "Macro-F1 surfaces weak performance on rare classes."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Threshold Tuning for High-Recall Medical Triage",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs sweep probability thresholds `0.2..0.8` to see how Recall and Precision trade off in medical vs spam tasks.",
      points: [
        "Given predicted probabilities `[0.9, 0.7, 0.45, 0.35, 0.1]` and gold `[1, 1, 1, 0, 0]`.",
        "Evaluate thresholds `0.5` vs `0.4`.",
        "Observe how lowering threshold to `0.4` raises Recall from `0.67` to `1.00`!",
        "Debate in pairs: When is high Recall worth extra False Positives?"
      ],
      communicationPrompt: "Give one domain requiring high Recall (e.g., cancer screening) and one requiring high Precision (e.g., auto-deleting spam).",
      solution: {
        summary: "Lowering the classification threshold increases Recall at the cost of Precision; domain cost dictates the operating point.",
        technicalSteps: [
          "Convert probabilities `p >= thresh` to `1`, else `0`.",
          "Compute Precision and Recall."
        ],
        codeOrWorkedExample: `probs = [0.9, 0.7, 0.45, 0.35, 0.1]
gold  = [1,   1,   1,    0,    0]
for th in [0.5, 0.4]:
    pred = [1 if p >= th else 0 for p in probs]
    tp = sum(1 for g, p in zip(gold, pred) if g==1 and p==1)
    fp = sum(1 for g, p in zip(gold, pred) if g==0 and p==1)
    fn = sum(1 for g, p in zip(gold, pred) if g==1 and p==0)
    print(f"th={th}: P={tp/(tp+fp):.2f}, R={tp/(tp+fn):.2f}")`,
        language: "python",
        expectedOutput: `th=0.5: P=1.00, R=0.67
th=0.4: P=1.00, R=1.00`,
        keyTakeaway: "Decision thresholds are a tunable business/safety lever."
      }
    },
    {
      level: 4,
      title: "5-Fold Cross-Validation Variance Check",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students implement a 5-fold index splitter in Python and report mean ± std accuracy.",
      points: [
        "Write `kfold_indices(n, k=5)` returning `(train_idx, val_idx)` for each fold.",
        "Simulate 5 fold scores `[0.82, 0.79, 0.85, 0.80, 0.84]` and compute mean and standard deviation.",
        "Explain why reporting `mean ± std` is more honest than reporting the single best fold.",
        "Share with a peer."
      ],
      communicationPrompt: "Write 2 sentences explaining why high variance across folds signals an unstable or too-small dataset.",
      solution: {
        summary: "K-fold cross-validation measures both average performance and variance across splits.",
        technicalSteps: [
          "Partition indices into `k` chunks.",
          "Compute mean and std across folds."
        ],
        codeOrWorkedExample: `import math
scores = [0.82, 0.79, 0.85, 0.80, 0.84]
mean = sum(scores) / len(scores)
std = math.sqrt(sum((s - mean)**2 for s in scores) / len(scores))
print(f"5-Fold Accuracy: {mean:.3f} +/- {std:.3f}")`,
        language: "python",
        expectedOutput: `5-Fold Accuracy: 0.820 +/- 0.023`,
        keyTakeaway: "Always report mean ± std across folds rather than cherry-picking one split."
      }
    }
  ],
  "u2-10": [
    {
      level: 1,
      title: "Entropy & Information Gain Root-Split Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher computes Shannon entropy $H(S)$ and Information Gain $IG(S, A)$ live to show how Decision Trees pick the most informative word/feature.",
      points: [
        "Define Entropy $H(S) = -\\sum p_i \\log_2 p_i$ (0 bits = pure, 1 bit = 50/50 coin flip).",
        "Compute $H(5\\text{ Pos}, 5\\text{ Neg}) = 1.0$ bit.",
        "Split on feature `has('great')`: Left `(4 Pos, 0 Neg)` -> $H=0$; Right `(1 Pos, 5 Neg)` -> $H=0.650$.",
        "Compute weighted child entropy `0.4*0 + 0.6*0.65 = 0.39` -> $IG = 1.0 - 0.39 = 0.61$ bits!"
      ],
      communicationPrompt: "Tell your neighbor what `H = 0` means intuitively for a leaf node.",
      solution: {
        summary: "Information Gain measures how much a feature split reduces label uncertainty (entropy).",
        technicalSteps: [
          "Compute parent entropy $H(S)$.",
          "Compute weighted sum of child entropies and subtract from $H(S)$."
        ],
        codeOrWorkedExample: `import math
def entropy(pos, neg):
    tot = pos + neg
    if tot == 0: return 0.0
    h = 0.0
    for c in (pos, neg):
        if c > 0:
            p = c / tot
            h -= p * math.log2(p)
    return h

h_parent = entropy(5, 5)
h_after = 0.4 * entropy(4, 0) + 0.6 * entropy(1, 5)
print(f"H(parent)={h_parent:.3f}, IG={h_parent - h_after:.3f}")`,
        language: "python",
        expectedOutput: `H(parent)=1.000, IG=0.610`,
        keyTakeaway: "Decision trees greedily pick the feature maximizing Information Gain at each node."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Depth Pruning & Overfitting Curve",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class inspect why unpruned trees memorize noise leaves and how `max_depth` regularizes the model.",
      points: [
        "Trace an unpruned tree reaching `depth=10` with 1-sample leaves (100% train accuracy, poor test accuracy).",
        "Compare `max_depth=2` vs `max_depth=4` vs `unlimited`.",
        "Pairs verify that limiting depth keeps rules short (`if has('free') -> Spam`) and generalizable.",
        "Discuss `min_samples_leaf` as an alternative stopping rule."
      ],
      communicationPrompt: "Explain to your partner why a leaf with only 1 training example is likely memorizing noise.",
      solution: {
        summary: "Pruning (`max_depth`, `min_samples_leaf`) stops splitting when gains reflect sample noise rather than true patterns.",
        technicalSteps: [
          "Set `max_depth` via Dev-Test validation.",
          "Inspect extracted `if/else` rules."
        ],
        codeOrWorkedExample: `depths = [(1, 0.72, 0.70), (3, 0.88, 0.85), (10, 0.99, 0.74)]
for d, tr, te in depths:
    print(f"max_depth={d:<2} | train={tr:.2f} | test={te:.2f} | gap={tr-te:.2f}")`,
        language: "python",
        expectedOutput: `max_depth=1  | train=0.72 | test=0.70 | gap=0.02
max_depth=3  | train=0.88 | test=0.85 | gap=0.03
max_depth=10 | train=0.99 | test=0.74 | gap=0.25`,
        keyTakeaway: "Watch the `train - test` gap to pick optimal `max_depth`."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Hand-Computing Information Gain for 2 Features",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs compete to pick the better root split between two candidate features without guessing.",
      points: [
        "Dataset: 6 Spam, 4 Ham (`H=0.971`).",
        "Feature A: Left `(4 Spam, 0 Ham)`, Right `(2 Spam, 4 Ham)`.",
        "Feature B: Left `(3 Spam, 2 Ham)`, Right `(3 Spam, 2 Ham)`.",
        "Spot why Feature B has `IG = 0` immediately without touching a calculator, and verify Feature A with Python."
      ],
      communicationPrompt: "Explain the 5-second shortcut for spotting `IG = 0` to another pair.",
      solution: {
        summary: "Whenever child class proportions match the parent (`3:2 == 6:4`), entropy doesn't drop and `IG = 0`.",
        technicalSteps: [
          "Check ratio invariance before computing logs."
        ],
        codeOrWorkedExample: `import math
def ent(p, n):
    t = p + n
    return -sum((c/t)*math.log2(c/t) for c in (p,n) if c>0)
print("IG(A):", round(ent(6,4) - (0.4*ent(4,0) + 0.6*ent(2,4)), 3))
print("IG(B):", round(ent(6,4) - (0.5*ent(3,2) + 0.5*ent(3,2)), 3))`,
        language: "python",
        expectedOutput: `IG(A): 0.42
IG(B): 0.0`,
        keyTakeaway: "Ratio-preserving splits yield zero Information Gain."
      }
    },
    {
      level: 4,
      title: "Decision Tree Rules vs. Vocabulary Size Reflection",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students analyze why Decision Trees struggle on 10,000-word vocabularies compared to Naive Bayes.",
      points: [
        "Note that each tree node tests only ONE feature at a time, splitting data into smaller subsets.",
        "Calculate how many samples remain after 6 binary splits on a 500-doc dataset (`500 / 2^6 ≈ 7` docs!).",
        "Write a 3-sentence explanation of why Decision Trees suffer data fragmentation on high-dimensional text.",
        "Share with a peer."
      ],
      communicationPrompt: "Explain 'data fragmentation' in Decision Trees to a classmate in 20 seconds.",
      solution: {
        summary: "Recursive partitioning fragments training data exponentially with depth, starving lower nodes of samples in high-dimensional NLP.",
        technicalSteps: [
          "Compare $N / 2^d$ sample decay vs Naive Bayes' additive evidence across all words."
        ],
        codeOrWorkedExample: `N = 500
for d in range(1, 8):
    print(f"Depth {d}: avg samples per leaf ~ {N / (2**d):.1f}")`,
        language: "python",
        expectedOutput: `Depth 1: avg samples per leaf ~ 250.0
Depth 2: avg samples per leaf ~ 125.0
Depth 3: avg samples per leaf ~ 62.5
Depth 4: avg samples per leaf ~ 31.2
Depth 5: avg samples per leaf ~ 15.6
Depth 6: avg samples per leaf ~ 7.8
Depth 7: avg samples per leaf ~ 3.9`,
        keyTakeaway: "Decision Trees excel on small, dense feature sets; Naive Bayes/MaxEnt scale better to large vocabularies."
      }
    }
  ],
  "u2-11": [
    {
      level: 1,
      title: "Bayes' Theorem, Laplace Smoothing & Log-Space Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher derives Naive Bayes classification, exposes zero-count collapse on unseen words, and fixes it with Laplace smoothing + log-sum.",
      points: [
        "Write $P(c \\mid d) \\propto P(c) \\prod_i P(w_i \\mid c)$.",
        "Show how one unseen word (`count=0`) zeroes the entire product!",
        "Add Laplace smoothing: $P(w \\mid c) = \\frac{\\text{count}(w,c) + 1}{N_c + |V|}$.",
        "Convert product to sum in log-space to prevent float64 underflow."
      ],
      communicationPrompt: "Tell your neighbor why `+ |V|` MUST appear in the denominator of Laplace smoothing.",
      solution: {
        summary: "Adding `1` to every word in vocabulary `|V|` adds `|V|` total pseudo-counts, preserving valid probability normalization.",
        technicalSteps: [
          "Compute `log P(c) + sum(log((count(w,c)+1)/(N_c + |V|)))`."
        ],
        codeOrWorkedExample: `import math
vocab_size = 5
pos_counts = {"good": 3, "fast": 2} # N_pos = 5
# Unseen word "stellar": count=0
p_stellar_pos = (0 + 1) / (5 + vocab_size)
print(f"Smoothed P(stellar|pos) = {p_stellar_pos:.3f}, log = {math.log(p_stellar_pos):.3f}")`,
        language: "python",
        expectedOutput: `Smoothed P(stellar|pos) = 0.100, log = -2.303`,
        keyTakeaway: "Laplace smoothing + log-space eliminates both zero-collapse and floating-point underflow."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Pure-Python Naive Bayes Predictor",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class code a complete Multinomial Naive Bayes predictor in 15 lines of pure Python; pairs test unseen words.",
      points: [
        "Count class priors `P(c)` and word counts per class.",
        "Compute `score(doc, c)` in log-space with `alpha=1.0`.",
        "Pairs test `'stellar fast phone'` (contains unseen `'stellar'`) and verify prediction is `'pos'`.",
        "Inspect most informative words via `P(w|pos) / P(w|neg)` ratio."
      ],
      communicationPrompt: "Explain to your partner what `P(w|pos) / P(w|neg) = 8.0` tells us about word `w`.",
      solution: {
        summary: "Likelihood ratios rank the most discriminative words for each class cleanly.",
        technicalSteps: [
          "Fit `Counter` per class and compute `V = len(all_vocab)`.",
          "Predict `max(classes, key=score)`."
        ],
        codeOrWorkedExample: `import math
from collections import Counter

pos = Counter("good fast reliable good".split())
neg = Counter("slow broken bad".split())
V = len(set(pos) | set(neg))

def log_prob(doc, c_counts):
    tot = sum(c_counts.values()) + V
    return sum(math.log((c_counts[w] + 1) / tot) for w in doc.split())

q = "stellar fast"
print("pos:", round(log_prob(q, pos), 2), "neg:", round(log_prob(q, neg), 2))`,
        language: "python",
        expectedOutput: `pos: -4.16 neg: -4.61`,
        keyTakeaway: "Multinomial Naive Bayes is fast, transparent, and strong on bag-of-words text."
      }
    },
    {
      level: 3,
      title: "Peer Lab: The Correlated-Feature Double-Counting Trap",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs test what happens to Naive Bayes posteriors when duplicate/correlated features are added.",
      points: [
        "Suppose `'excellent'` has likelihood ratio `5:1` for `pos`.",
        "Add redundant features `has('excellent')`, `has_lower('excellent')`, `has_stem('excell')`—all firing together!",
        "Compute the combined ratio: `5 * 5 * 5 = 125:1` instead of `5:1`!",
        "Discuss in pairs why this makes Naive Bayes probabilities overconfident (`0.99+`)."
      ],
      communicationPrompt: "Explain to another pair why Naive Bayes often still gets the right *class* even when its *probabilities* are poorly calibrated.",
      solution: {
        summary: "Correlated features multiply the same evidence multiple times under Naive Bayes' independence assumption, skewing probability calibration.",
        technicalSteps: [
          "Demonstrate exponential ratio inflation (`r^k`) on `k` redundant features."
        ],
        codeOrWorkedExample: `ratio = 5.0
for k in [1, 2, 3]:
    p_pos = (ratio**k) / (1 + ratio**k)
    print(f"k={k} redundant features -> odds={ratio**k:.0f}:1, P(pos)={p_pos:.4f}")`,
        language: "python",
        expectedOutput: `k=1 redundant features -> odds=5:1, P(pos)=0.8333
k=2 redundant features -> odds=25:1, P(pos)=0.9615
k=3 redundant features -> odds=125:1, P(pos)=0.9921`,
        keyTakeaway: "Avoid feeding redundant/highly correlated features into Naive Bayes when calibrated probabilities matter."
      }
    },
    {
      level: 4,
      title: "Tuning Laplace Alpha on Dev-Test",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students test `alpha` in `[0.01, 0.1, 1.0, 5.0]` and explain when smaller vs larger smoothing helps.",
      points: [
        "Compare `alpha = 0.01` vs `1.0` vs `5.0` on a small noisy text set.",
        "Observe how `alpha = 5.0` over-smooths (washes out real word differences toward uniform).",
        "Observe how `alpha = 0.01` trusts rare counts more sharply.",
        "Share your optimal `alpha` with a classmate."
      ],
      communicationPrompt: "Write 2 sentences explaining why `alpha -> infinity` turns Naive Bayes into a pure class-prior classifier.",
      solution: {
        summary: "As `alpha` grows, `(count + alpha) / (N + alpha*|V|)` approaches `1/|V|` for every word, erasing lexical signal.",
        technicalSteps: [
          "Sweep `alpha` values and measure probability sharpness."
        ],
        codeOrWorkedExample: `for alpha in [0.01, 1.0, 100.0]:
    p_seen = (3 + alpha) / (5 + 5 * alpha)
    p_unseen = (0 + alpha) / (5 + 5 * alpha)
    print(f"alpha={alpha:<5} -> P(seen)={p_seen:.3f}, P(unseen)={p_unseen:.3f}")`,
        language: "python",
        expectedOutput: `alpha=0.01  -> P(seen)=0.596, P(unseen)=0.002
alpha=1.0   -> P(seen)=0.400, P(unseen)=0.100
alpha=100.0 -> P(seen)=0.204, P(unseen)=0.198`,
        keyTakeaway: "Tune `alpha` on Dev-Test; `0.1` to `1.0` is typical for text."
      }
    }
  ],
  "u2-12": [
    {
      level: 1,
      title: "Maximum Entropy (Log-Linear) & Softmax Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher explains how MaxEnt models $P(c \\mid x) = \\frac{1}{Z(x)} \\exp(\\sum_i w_i f_i(x, c))$ directly (discriminative) and why it handles correlated features cleanly.",
      points: [
        "Contrast Generative (Naive Bayes: models $P(x, c)$) vs Discriminative (MaxEnt: models $P(c \\mid x)$ directly).",
        "Compute logits `z_pos = w · x`, `z_neg = w · x` and apply Softmax to get normalized probabilities summing to `1.0`.",
        "Show how MaxEnt splits weight across correlated features (`new`, `york`, `new york`) instead of double-counting.",
        "Explain L2 regularization (`lambda * ||w||^2`) to keep weights bounded."
      ],
      communicationPrompt: "Tell your neighbor the core difference between a Generative and a Discriminative classifier.",
      solution: {
        summary: "MaxEnt learns joint feature weights via conditional log-likelihood, calibrating probabilities even with overlapping features.",
        technicalSteps: [
          "Compute class scores (logits).",
          "Exponentiate and divide by sum (Softmax)."
        ],
        codeOrWorkedExample: `import math

logits = {"pos": 2.4, "neg": 0.4}
exps = {k: math.exp(v) for k, v in logits.items()}
Z = sum(exps.values())
probs = {k: round(v / Z, 4) for k, v in exps.items()}
print("Softmax probabilities:", probs)`,
        language: "python",
        expectedOutput: `Softmax probabilities: {'pos': 0.8808, 'neg': 0.1192}`,
        keyTakeaway: "Softmax converts unconstrained real-valued feature sums into valid conditional probabilities."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Interpreting MaxEnt Feature Weights",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class inspect positive/negative learned weights and trace how one strong negative weight (`'not_good': -2.5`) flips a prediction.",
      points: [
        "Start with weights `w = {'great': +1.8, 'battery': +0.6, 'but': -0.3, 'terrible': -2.4, 'bias': +0.1}`.",
        "Score `'great battery'` vs `'great battery but terrible'`.",
        "Pairs trace the exact dot product and Softmax probability.",
        "Discuss how negative weights act as automatic inhibition signals."
      ],
      communicationPrompt: "Explain to your partner how a bias weight (`w_0`) encodes the class prior.",
      solution: {
        summary: "Linear logit summation makes every prediction directly explainable via feature contributions `w_i * f_i`.",
        technicalSteps: [
          "Sum active feature weights + bias.",
          "Apply sigmoid `1 / (1 + exp(-z))` for binary Softmax."
        ],
        codeOrWorkedExample: `import math
w = {"great": 1.8, "battery": 0.6, "but": -0.3, "terrible": -2.4}
def predict_pos(tokens):
    z = 0.1 + sum(w.get(t, 0.0) for t in tokens)
    return 1 / (1 + math.exp(-z))

print("Review 1:", round(predict_pos(["great", "battery"]), 3))
print("Review 2:", round(predict_pos(["great", "battery", "but", "terrible"]), 3))`,
        language: "python",
        expectedOutput: `Review 1: 0.924
Review 2: 0.450`,
        keyTakeaway: "MaxEnt weights give transparent, additive feature-level explanations."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Naive Bayes vs. MaxEnt Decision Guide",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs evaluate 2 project constraints (tiny 50-doc dataset vs 50,000-doc dataset with overlapping n-grams) and defend their model pick.",
      points: [
        "Scenario A: 50 labeled documents, 1-second training budget, independent unigrams.",
        "Scenario B: 50,000 documents, overlapping unigrams+bigrams+POS tags, calibrated probabilities needed.",
        "Assign Naive Bayes vs MaxEnt to each and list 2 reasons.",
        "Present your reasoning to another pair."
      ],
      communicationPrompt: "Use precise terms: 'We pick MaxEnt for Scenario B because discriminative optimization handles overlapping features without independence assumptions.'",
      solution: {
        summary: "Naive Bayes shines on tiny data and instant training; MaxEnt excels when features overlap and calibration matters.",
        technicalSteps: [
          "Scenario A -> Naive Bayes.",
          "Scenario B -> MaxEnt (Logistic Regression with L2)."
        ],
        codeOrWorkedExample: `guide = {
    "Tiny data / instant fit": "Naive Bayes (low variance, closed-form)",
    "Correlated features / calibration": "MaxEnt (joint discriminative weights)"
}
for k, v in guide.items():
    print(f"{k:<34} -> {v}")`,
        language: "python",
        expectedOutput: `Tiny data / instant fit            -> Naive Bayes (low variance, closed-form)
Correlated features / calibration  -> MaxEnt (joint discriminative weights)`,
        keyTakeaway: "Match generative vs discriminative models to data size and feature correlation."
      }
    },
    {
      level: 4,
      title: "L2 Regularization Weight-Decay Check",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students simulate one gradient step with and without L2 decay to see how regularization prevents weight explosion on rare features.",
      points: [
        "Suppose a rare feature occurs once in `pos`, pushing its weight upward every epoch.",
        "Compare `w_new = w + lr * grad` vs `w_new = w + lr * (grad - reg * w)`.",
        "Run 10 steps in Python and observe weight stabilization.",
        "Share your plot/numbers with a peer."
      ],
      communicationPrompt: "Write 2 sentences explaining why unregularized MaxEnt overfits singleton words.",
      solution: {
        summary: "L2 penalty (`-reg * w`) pulls weights toward 0, stopping rare features from growing toward infinity.",
        technicalSteps: [
          "Subtract `lr * reg * w` at each update step."
        ],
        codeOrWorkedExample: `w_unreg, w_reg = 0.0, 0.0
lr, grad, reg = 0.5, 1.0, 0.2
for _ in range(10):
    w_unreg += lr * grad
    w_reg += lr * (grad - reg * w_reg)
print(f"After 10 steps -> unreg={w_unreg:.2f}, L2_reg={w_reg:.2f}")`,
        language: "python",
        expectedOutput: `After 10 steps -> unreg=5.00, L2_reg=3.49`,
        keyTakeaway: "L2 regularization keeps MaxEnt weights bounded and generalizable."
      }
    }
  ],
  "u2-13": [
    {
      level: 1,
      title: "Error-Driven Feature Engineering & Ablation Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher models the disciplined engineering loop: Baseline -> Dev-Test Error Inspection -> Targeted Feature -> Ablation Check.",
      points: [
        "Start with a simple baseline model and inspect 3 Dev-Test errors.",
        "Propose 1 targeted linguistic feature (e.g., negation prefixing `not_X` or `prev_pos`).",
        "Run an **ablation test**: measure Dev-Test F1 with and without the new feature.",
        "Remind the class: if a feature doesn't improve Dev-Test, remove it (Occam's Razor)!"
      ],
      communicationPrompt: "Tell your neighbor what an **ablation study** proves in an NLP paper or project.",
      solution: {
        summary: "Ablation studies isolate each feature's exact contribution, keeping pipelines lean and avoiding superstitious complexity.",
        technicalSteps: [
          "Log baseline Dev-Test score.",
          "Add one feature group at a time and record delta."
        ],
        codeOrWorkedExample: `ablation = [
    ("Baseline (unigrams)", 0.78),
    ("+ negation scope (not_X)", 0.84),
    ("+ char trigrams", 0.86),
    ("+ doc_length (hurt!)", 0.85),
]
for name, f1 in ablation:
    print(f"{name:<28} -> Dev-Test F1 = {f1:.2f}")`,
        language: "python",
        expectedOutput: `Baseline (unigrams)          -> Dev-Test F1 = 0.78
+ negation scope (not_X)     -> Dev-Test F1 = 0.84
+ char trigrams              -> Dev-Test F1 = 0.86
+ doc_length (hurt!)         -> Dev-Test F1 = 0.85`,
        keyTakeaway: "Keep only features that demonstrably improve Dev-Test performance."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Generalization vs. Memorization Audit",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class classify candidate features as 'Generalizable' vs 'Memorizing' and test them together.",
      points: [
        "Review 5 features: `exact_sentence`, `suffix2`, `user_id`, `prev_pos`, `has_negation`.",
        "Sort them into Generalizable vs Memorizing.",
        "Pairs explain why `exact_sentence` and `user_id` fail on new unseen data.",
        "Verify how `suffix2`, `prev_pos`, and `has_negation` transfer across domains."
      ],
      communicationPrompt: "Explain to your partner why a feature with 100% training accuracy can have 0% usefulness on new users.",
      solution: {
        summary: "Features must capture recurring linguistic patterns rather than unique instance identifiers.",
        technicalSteps: [
          "Audit every feature for cross-sample recurrence."
        ],
        codeOrWorkedExample: `audit = {
    "exact_sentence": "MEMORIZING (never repeats identically)",
    "user_id": "MEMORIZING (spurious ID leakage)",
    "suffix2": "GENERALIZABLE (morphological pattern)",
    "prev_pos": "GENERALIZABLE (syntactic slot)",
    "has_negation": "GENERALIZABLE (semantic polarity cue)"
}
for f, status in audit.items():
    print(f"{f:<16} -> {status}")`,
        language: "python",
        expectedOutput: `exact_sentence   -> MEMORIZING (never repeats identically)
user_id          -> MEMORIZING (spurious ID leakage)
suffix2          -> GENERALIZABLE (morphological pattern)
prev_pos         -> GENERALIZABLE (syntactic slot)
has_negation     -> GENERALIZABLE (semantic polarity cue)`,
        keyTakeaway: "Audit features for linguistic generality before training."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Designing a Feature Ablation Table",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs design a 4-row ablation experiment for a real NLP task (e.g., Sarcasm or Clickbait) and critique each other's hypotheses.",
      points: [
        "Pick a task (Clickbait, Sarcasm, or Bug Triage).",
        "Design 3 progressive feature sets: Baseline, +Morphology/Punctuation, +Context/N-grams.",
        "State a hypothesis for which feature will help most and why.",
        "Present your experiment plan to another pair for peer review."
      ],
      communicationPrompt: "Frame a testable hypothesis: 'Adding [feature X] will reduce [error type Y] because [linguistic reason Z].'",
      solution: {
        summary: "Hypothesis-driven ablation turns feature engineering into a repeatable scientific experiment.",
        technicalSteps: [
          "Define Baseline -> Feature Set 1 -> Feature Set 2 -> Measure Macro-F1."
        ],
        codeOrWorkedExample: `plan = [
    ("Step 1", "Unigram baseline", "Establish floor Macro-F1"),
    ("Step 2", "+ Punctuation/Caps cues", "Catch clickbait/urgency signals"),
    ("Step 3", "+ Bigram negations", "Fix 'not good' polarity flips")
]
for s, f, hyp in plan:
    print(f"{s}: {f:<26} | Hypothesis: {hyp}")`,
        language: "python",
        expectedOutput: `Step 1: Unigram baseline           | Hypothesis: Establish floor Macro-F1
Step 2: + Punctuation/Caps cues    | Hypothesis: Catch clickbait/urgency signals
Step 3: + Bigram negations         | Hypothesis: Fix 'not good' polarity flips`,
        keyTakeaway: "Every feature addition should be backed by an explicit linguistic hypothesis."
      }
    },
    {
      level: 4,
      title: "Unit 2 Capstone Error-Analysis Checklist",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students apply a 5-point error-analysis checklist to any Unit 2 notebook/project and write a structured findings note.",
      points: [
        "Check 1: Is Train/Dev-Test/Test strictly separated?",
        "Check 2: Are any ID/memorizing features present?",
        "Check 3: Did you inspect the top 3 off-diagonal confusion-matrix errors?",
        "Check 4: Did you run at least 1 ablation? Check 5: Did you report Macro-F1?"
      ],
      communicationPrompt: "Summarize your 5-point audit in 3 crisp bullet points as if reviewing a teammate's pull request.",
      solution: {
        summary: "A standardized 5-point checklist prevents data leakage, overfitting, and misleading accuracy claims.",
        technicalSteps: [
          "Verify split hygiene, feature generality, confusion analysis, ablation, and Macro-F1."
        ],
        codeOrWorkedExample: `checklist = [
    "[x] 3-way split before preprocessing",
    "[x] No ID/leakage features",
    "[x] Confusion matrix inspected on Dev-Test",
    "[x] Ablation table recorded",
    "[x] Macro-F1 reported on held-out Test"
]
print("\\n".join(checklist))`,
        language: "python",
        expectedOutput: `[x] 3-way split before preprocessing
[x] No ID/leakage features
[x] Confusion matrix inspected on Dev-Test
[x] Ablation table recorded
[x] Macro-F1 reported on held-out Test`,
        keyTakeaway: "Disciplined evaluation hygiene separates reliable NLP engineering from brittle demos."
      }
    }
  ]
};
