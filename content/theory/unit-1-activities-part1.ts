import type { TopicActivity } from '@/types/nlp';

export const unit1ActivitiesPart1: Record<string, TopicActivity[]> = {
  "u1-01": [
    {
      level: 1,
      title: "Live Linguistic Stack & Ambiguity Dissection",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Instructor models how Python sees raw strings vs. how humans resolve 5 linguistic layers; class discusses why naive keyword matching fails.",
      points: [
        "Teacher projects two inputs: `x = 2 + 3` (formal language) and `\"I saw the man with the telescope.\"` (natural language).",
        "Run a live Python snippet comparing `ast.parse('x = 2 + 3')` (single deterministic AST) against `str.split()` on the English sentence.",
        "Walk through the 5 linguistic layers (Morphology, Syntax, Semantics, Pragmatics, Discourse) on the board.",
        "Ask the class to vote on the two meanings of \"with the telescope\" (instrument vs. possession) and connect it to PP-attachment ambiguity."
      ],
      communicationPrompt: "Explain in 30 seconds to your bench neighbor why a Python SyntaxError is unambiguous whereas \"with the telescope\" has two valid parse trees.",
      solution: {
        summary: "Formal languages enforce context-free grammars with a single parse tree; natural language allows multiple valid syntactic attachments resolved only by world knowledge.",
        technicalSteps: [
          "Parse formal code with `ast.parse()` to show a single deterministic syntax tree.",
          "Tokenize natural text with `.split()` to show that flat token lists lose attachment hierarchy.",
          "Map each ambiguity type to its linguistic layer: PP-attachment -> Syntax; 'bank' -> Lexical Semantics; 'Can you pass the salt?' -> Pragmatics."
        ],
        codeOrWorkedExample: `import ast

code = "x = 2 + 3"
print("Formal AST:", ast.dump(ast.parse(code)))

sentence = "I saw the man with the telescope."
print("Flat tokens:", sentence.split())
# Interpretation A (VP-attach): saw [the man] [with the telescope]
# Interpretation B (NP-attach): saw [the man [with the telescope]]`,
        language: "python",
        expectedOutput: `Formal AST: Module(body=[Assign(targets=[Name(id='x', ctx=Store())], value=BinOp(left=Constant(value=2), op=Add(), right=Constant(value=3)))], type_ignores=[])
Flat tokens: ['I', 'saw', 'the', 'man', 'with', 'the', 'telescope.']`,
        keyTakeaway: "Flat tokenization does not capture syntactic hierarchy or pragmatic intent."
      }
    },
    {
      level: 2,
      title: "Co-Building a 3-Layer Linguistic Inspector",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and students code a mini sentence-and-ambiguity inspector together; pairs cross-check each other's edge cases under supervision.",
      points: [
        "Teacher shares a starter list of 4 campus sentences containing negation, sarcasm, and polysemous words ('bank', 'bat', 'light').",
        "Class together writes a Python loop that splits sentences, counts words, and flags negation cues (`not`, `never`, `no`).",
        "Pairs swap laptops for 3 minutes to test one tricky sentence from their partner and verify whether negation flips the naive sentiment.",
        "Teacher highlights 2 student-discovered edge cases on the projector."
      ],
      communicationPrompt: "Pair Check: Verbalize to your partner which linguistic layer (Lexical, Syntactic, or Pragmatic) broke in their test sentence.",
      solution: {
        summary: "A rule-based inspector flags surface cues (negation and polysemous words) to demonstrate why bag-of-words counts alone mislead.",
        technicalSteps: [
          "Normalize text to lowercase and strip trailing punctuation for lexicon lookup.",
          "Check each token against a small `AMBIGUOUS` dictionary and `NEGATIONS` set.",
          "Report sentence type from final punctuation (`.`, `?`, `!`) alongside flagged tokens."
        ],
        codeOrWorkedExample: `AMBIGUOUS = {"bank": ["river edge", "financial institution"], "bat": ["animal", "sports gear"]}
NEGATIONS = {"not", "no", "never", "neither"}

sentences = [
    "I went to the bank near the river.",
    "The phone is not fast or reliable!",
    "Can you pass the bat?"
]

for s in sentences:
    stype = "Interrogative" if s.endswith("?") else "Exclamatory" if s.endswith("!") else "Declarative"
    words = [w.strip(".,!?").lower() for w in s.split()]
    amb = [w for w in words if w in AMBIGUOUS]
    neg = [w for w in words if w in NEGATIONS]
    print(f"[{stype}] words={len(words)} | amb={amb} | neg={neg}")`,
        language: "python",
        expectedOutput: `[Declarative] words=8 | amb=['bank'] | neg=[]
[Exclamatory] words=7 | amb=[] | neg=['not']
[Interrogative] words=5 | amb=['bat'] | neg=[]`,
        keyTakeaway: "Combining surface cues (punctuation, negation, ambiguity lexicons) reveals where simple word counting fails."
      }
    },
    {
      level: 3,
      title: "Peer-Led Ambiguity Debate & Pipeline Mapping",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student triads analyze real ambiguous headlines/tweets without instructor coding, building technical argumentation and presentation clarity.",
      points: [
        "Form groups of 3: Reader, Analyst, and Presenter.",
        "Pick 3 real ambiguous headlines (e.g., \"Kids Make Nutritious Snacks\", \"Teacher Strikes Idle Kids\", \"Stolen Painting Found by Tree\").",
        "Classify each headline's ambiguity (Lexical, Syntactic, Pragmatic) and design a 3-step NLP pipeline to disambiguate it.",
        "Presenter delivers a 60-second summary to a neighboring triad; peers score clarity on 1–5."
      ],
      communicationPrompt: "Use structured technical phrasing: 'This headline exhibits [lexical/syntactic] ambiguity because [word/phrase] can act as [POS/attachment A] or [POS/attachment B].'",
      solution: {
        summary: "Headlines drop function words, creating POS and attachment ambiguity that requires POS tagging + syntactic parsing + world-knowledge ranking.",
        technicalSteps: [
          "'Kids Make Nutritious Snacks': 'Make' can mean 'prepare' (transitive verb) or 'constitute/become' (linking verb).",
          "'Teacher Strikes Idle Kids': 'Strikes' is either plural noun (walkouts) or 3rd-person singular verb (hits); 'Idle' is either verb or adjective.",
          "'Stolen Painting Found by Tree': 'by Tree' is either agentive passive (the tree found it) or locative prepositional phrase (near the tree)."
        ],
        codeOrWorkedExample: `headlines = {
    "Kids Make Nutritious Snacks": "Lexical/Semantic ambiguity on 'Make' (prepare vs. serve as).",
    "Teacher Strikes Idle Kids": "POS + Syntactic ambiguity ('Strikes': Noun vs Verb; 'Idle': Verb vs Adj).",
    "Stolen Painting Found by Tree": "Semantic/PP-attachment ('by' as agent vs. location)."
}
for h, analysis in headlines.items():
    print(f"- {h}\\n  -> {analysis}")`,
        language: "python",
        expectedOutput: `- Kids Make Nutritious Snacks
  -> Lexical/Semantic ambiguity on 'Make' (prepare vs. serve as).
- Teacher Strikes Idle Kids
  -> POS + Syntactic ambiguity ('Strikes': Noun vs Verb; 'Idle': Verb vs Adj).
- Stolen Painting Found by Tree
  -> Semantic/PP-attachment ('by' as agent vs. location).`,
        keyTakeaway: "Clear linguistic terminology lets engineers diagnose whether a bug needs a better tokenizer, POS tagger, or semantic model."
      }
    },
    {
      level: 4,
      title: "Beyond-Classroom Bilingual Ambiguity Field Log",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students collect 5 real-world sentences from family/campus chats (including code-mixed or regional language examples) and explain NLP challenges to a non-CS peer.",
      points: [
        "Collect 5 real messages from news, WhatsApp/campus notices, or bilingual conversations.",
        "Run a Python script to compute sentence count, token count, and flag any negation, sarcasm, or polysemy.",
        "Write a 3-sentence plain-English explanation of why a chatbot could misread 1 of those messages.",
        "Explain your finding verbally to a hostelmate or family member and note their reaction."
      ],
      communicationPrompt: "Practice translating jargon: explain 'pragmatic ambiguity' to a non-technical friend using one everyday chat example.",
      solution: {
        summary: "Real-world messages mix slang, ellipses, and code-switching, proving that NLP pipelines must handle noisy pragmatics beyond textbook English.",
        technicalSteps: [
          "Store collected messages in a Python list of strings.",
          "Tokenize with regex `re.findall(r\"\\w+|[^\\w\\s]\", msg)` so punctuation is preserved separately.",
          "Flag messages with `?`, `!`, negation words, or emojis/slang for manual pragmatic review."
        ],
        codeOrWorkedExample: `import re

field_log = [
    "Yeah right, this Wi-Fi is 'super fast' today!",
    "Meet me near the bank at 5?",
    "Not bad at all, actually loved it."
]

neg_cues = {"not", "never", "no"}
for i, msg in enumerate(field_log, 1):
    tokens = re.findall(r"\\w+|[^\\w\\s]", msg.lower())
    has_neg = any(t in neg_cues for t in tokens)
    print(f"Msg {i}: tokens={len(tokens)}, negation_cue={has_neg}, text={msg}")`,
        language: "python",
        expectedOutput: `Msg 1: tokens=10, negation_cue=False, text=Yeah right, this Wi-Fi is 'super fast' today!
Msg 2: tokens=7, negation_cue=False, text=Meet me near the bank at 5?
Msg 3: tokens=8, negation_cue=True, text=Not bad at all, actually loved it.`,
        keyTakeaway: "Litotes ('not bad') and sarcasm ('super fast') require context beyond surface tokens."
      }
    }
  ],
  "u1-02": [
    {
      level: 1,
      title: "Live Concordance, Types/Tokens & Dispersion Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates KWIC (Key-Word-In-Context) and Type-Token Ratio live, guiding a class discussion on why context windows reveal word meaning.",
      points: [
        "Teacher loads a 60-word sample passage on the projector and builds a `concordance(tokens, 'language', width=3)` helper.",
        "Demonstrate `len(tokens)` (total tokens) vs. `len(set(tokens))` (unique types) and compute Lexical Diversity `len(set(tokens)) / len(tokens)`.",
        "Ask the class: 'If we double the text length by repeating common words, does lexical diversity go up or down?'",
        "Show how `similar()` / shared context frames `(prev_word, next_word)` group words with matching grammatical roles."
      ],
      communicationPrompt: "In one crisp sentence, tell your neighbor the exact difference between a token and a word type.",
      solution: {
        summary: "Tokens count every running occurrence; types count distinct vocabulary items; concordance reveals usage patterns via left/right context windows.",
        technicalSteps: [
          "Lowercase and extract alphabetic tokens using `re.findall(r\"[a-z']+\", text.lower())`.",
          "Compute `total_tokens = len(tokens)`, `unique_types = len(set(tokens))`, and `ttr = unique_types / total_tokens`.",
          "Slice `tokens[max(0, i-w):i]` and `tokens[i+1:i+1+w]` around every match to display KWIC."
        ],
        codeOrWorkedExample: `import re

text = "Language shapes thought, and language evolves when communities share language daily."
tokens = re.findall(r"[a-z']+", text.lower())
types = set(tokens)
print(f"Tokens: {len(tokens)}, Types: {len(types)}, TTR: {len(types)/len(tokens):.3f}")

for i, tok in enumerate(tokens):
    if tok == "language":
        left = " ".join(tokens[max(0, i-2):i])
        right = " ".join(tokens[i+1:i+3])
        print(f"{left:>15} [{tok}] {right}")`,
        language: "python",
        expectedOutput: `Tokens: 11, Types: 9, TTR: 0.818
                [language] shapes thought
thought and     [language] evolves when
communities share [language] daily`,
        keyTakeaway: "KWIC concordance lets analysts inspect word behavior without reading the entire corpus linearly."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Equal-Window Lexical Diversity",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class compare TTR on unequal vs. equal-length text slices; pairs verify why fair comparison requires fixed-size windows.",
      points: [
        "Teacher provides two passages: Passage A (30 tokens) and Passage B (60 tokens).",
        "Class computes raw TTR for both and observes that shorter Passage A scores higher.",
        "Together, slice both passages to `[:25]` tokens and recompute TTR.",
        "Pairs discuss why equal-window slicing removes text-length bias and report their numbers."
      ],
      communicationPrompt: "Explain to your partner why comparing raw TTR of a tweet (20 words) vs. a novel (80,000 words) is scientifically invalid.",
      solution: {
        summary: "Because function words ('the', 'and', 'of') repeat heavily as texts grow, TTR naturally decays with length; fixed-size windowing normalizes the comparison.",
        technicalSteps: [
          "Write `ttr(tokens)` returning `len(set(tokens)) / len(tokens)`.",
          "Compare `ttr(tokens_a)` vs `ttr(tokens_b)` on full lengths.",
          "Slice `tokens_a[:25]` and `tokens_b[:25]` to compare vocabulary richness fairly."
        ],
        codeOrWorkedExample: `def ttr(toks):
    return len(set(toks)) / len(toks) if toks else 0.0

a = "nlp models learn patterns from text data and language corpora".split() * 2
b = "the cat sat on the mat and the dog sat on the rug near the door".split() * 3

print(f"Full lengths -> A({len(a)}): {ttr(a):.3f}, B({len(b)}): {ttr(b):.3f}")
print(f"Equal 20-tok -> A: {ttr(a[:20]):.3f}, B: {ttr(b[:20]):.3f}")`,
        language: "python",
        expectedOutput: `Full lengths -> A(20): 0.500, B(48): 0.229
Equal 20-tok -> A: 0.500, B: 0.500`,
        keyTakeaway: "Always normalize corpus window size before comparing lexical diversity."
      }
    },
    {
      level: 3,
      title: "Peer Context-Frame Detective Challenge",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs build a shared-context detector (`(left, right)` frames) and debate which words are distributionally similar.",
      points: [
        "Work in pairs using a 5-sentence mini-corpus provided on the board.",
        "Extract `(tokens[i-1], tokens[i+1])` context frames for every interior word.",
        "Find two distinct words that share at least one `(left, right)` frame.",
        "Present your pair's findings to another pair and discuss whether the two words share the same Part of Speech."
      ],
      communicationPrompt: "Articulate the Distributional Hypothesis in your own words: 'Words that appear in similar contexts...'",
      solution: {
        summary: "Tracking `(prev_word, next_word)` tuples reveals words that occupy identical syntactic slots, forming the basis of NLTK's `.similar()`.",
        technicalSteps: [
          "Iterate `i` from `1` to `len(tokens) - 2`.",
          "Map each `(tokens[i-1], tokens[i+1])` tuple to a set of center words `tokens[i]`.",
          "Print frames that host more than 1 unique word."
        ],
        codeOrWorkedExample: `from collections import defaultdict

corpus = "the bright student solved the problem . the smart student checked the answer ."
tokens = corpus.split()
frames = defaultdict(set)
for i in range(1, len(tokens) - 1):
    frames[(tokens[i-1], tokens[i+1])].add(tokens[i])

for frame, words in frames.items():
    if len(words) > 1:
        print(f"Frame {frame} -> {sorted(words)}")`,
        language: "python",
        expectedOutput: `Frame ('the', 'student') -> ['bright', 'smart']`,
        keyTakeaway: "Shared left-right contexts naturally cluster words of the same grammatical category (e.g., adjectives)."
      }
    },
    {
      level: 4,
      title: "ASCII Dispersion Plot on Personal Reading",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students apply dispersion analysis to an article of their choice (sports, tech, or literature) and share a 2-minute summary with a peer.",
      points: [
        "Copy a 200+ word news article or Wikipedia intro into a Python string.",
        "Choose 3 target keywords (e.g., `data`, `model`, `user`) and generate an ASCII dispersion bar showing where each appears.",
        "Compute the percentage share `100 * count(w) / len(tokens)` for each keyword.",
        "Share your plot screenshot with a classmate and explain which keyword dominates the introduction vs. conclusion."
      ],
      communicationPrompt: "Write a 3-line executive summary of your dispersion plot as if briefing a product manager.",
      solution: {
        summary: "Binning token indices into fixed-width buckets produces a visual dispersion plot without needing matplotlib.",
        technicalSteps: [
          "Tokenize the article into lowercase words.",
          "Divide `len(tokens)` into 20 equal bins.",
          "For each target word, mark `*` if the word appears in bin `b`, else `.`."
        ],
        codeOrWorkedExample: `def ascii_dispersion(tokens, targets, bins=20):
    n = len(tokens)
    for w in targets:
        row = []
        for b in range(bins):
            start = int(b * n / bins)
            end = int((b + 1) * n / bins)
            row.append("*" if w in tokens[start:end] else ".")
        pct = 100 * tokens.count(w) / n
        print(f"{w:<10} |{''.join(row)}| ({pct:.1f}%)")

sample = ("ai models learn data patterns . data quality drives ai performance . " * 5).split()
ascii_dispersion(sample, ["ai", "data", "performance"])`,
        language: "python",
        expectedOutput: `ai         |*.*.*.*.*.*.*.*.*.*| (18.2%)
data       |.*.*.*.*.*.*.*.*.*.*| (18.2%)
performance|.*.*.*.*.*.*.*.*.*.*| (9.1%)`,
        keyTakeaway: "Dispersion plots show narrative structure—whether a concept is introduced early, sustained throughout, or only mentioned at the end."
      }
    }
  ],
  "u1-03": [
    {
      level: 1,
      title: "String Predicates & Token Quality-Control Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates Python string predicates (`.isalpha()`, `.isdigit()`, `.istitle()`, `.isupper()`, `.endswith()`) on noisy social media tokens.",
      points: [
        "Project a noisy token list: `['Dr.', 'NLP2026', 'AI', 'running', '₹500', 'don\\'t', 'Great!']`.",
        "Test `.isalpha()`, `.isalnum()`, `.isdigit()`, `.istitle()`, and `.isupper()` on each token.",
        "Discuss why `'NLP2026'.isalpha()` is `False` while `'NLP2026'.isalnum()` is `True`.",
        "Highlight the case-sensitivity trap: `len(set(['The', 'the']))` is `2`, not `1`."
      ],
      communicationPrompt: "Ask your neighbor: When should you lowercase BEFORE filtering, and when should you filter BEFORE lowercasing?",
      solution: {
        summary: "Case-sensitive predicates like `.isupper()` (acronyms) and `.istitle()` (proper nouns) must run before `.lower()` destroys case information.",
        technicalSteps: [
          "Inspect each token with Python's built-in string predicates.",
          "Detect acronyms (`w.isupper() and len(w) > 1`) before case-folding.",
          "Lowercase only after extracting case-based features."
        ],
        codeOrWorkedExample: `tokens = ['Dr.', 'NLP2026', 'AI', 'running', '₹500', "don't", 'Great!']
for t in tokens:
    print(f"{t:<8} alpha={str(t.isalpha()):<5} alnum={str(t.isalnum()):<5} upper={str(t.isupper()):<5} title={t.istitle()}")`,
        language: "python",
        expectedOutput: `Dr.      alpha=False alnum=False upper=False title=True
NLP2026  alpha=False alnum=True  upper=True  title=False
AI       alpha=True  alnum=True  upper=True  title=False
running  alpha=True  alnum=True  upper=False title=False
₹500     alpha=False alnum=False upper=False title=False
don't    alpha=False alnum=False upper=False title=False
Great!   alpha=False alnum=False upper=False title=True`,
        keyTakeaway: "Order matters: extract case features (.isupper/.istitle) before lowercasing for deduplication."
      }
    },
    {
      level: 2,
      title: "Guided Co-Practice: Multi-Branch Token Classifier",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write an `if / elif / else` token auditor; pairs test compound boolean filters and verify no false positives.",
      points: [
        "Co-write a function `classify_token(w)` with branches for Acronym, Title-Case, Numeric, Gerund (`-ing`), and Other.",
        "Test it on a 12-word mixed sentence.",
        "Pairs add one compound condition: `w.isalpha() and len(w) >= 6 and 'e' in w.lower()`.",
        "Supervisor checks that `'sing'` and `'king'` are noted as heuristic false positives for `-ing` gerunds."
      ],
      communicationPrompt: "Explain to your partner why `'king'.endswith('ing')` is a heuristic false positive and how a minimum length check reduces it.",
      solution: {
        summary: "Multi-branch `if/elif/else` classifies tokens cleanly, while compound boolean conditions (`and`/`or`) refine heuristic precision.",
        technicalSteps: [
          "Check `.isdigit()` first, then `.isupper()`, then `.istitle()`, then morphological suffix `.endswith('ing') and len(w) > 4`.",
          "Collect classified tokens into a dictionary of buckets."
        ],
        codeOrWorkedExample: `def classify_token(w):
    if w.isdigit():
        return "NUMERIC"
    elif w.isupper() and w.isalpha():
        return "ACRONYM"
    elif w.istitle():
        return "TITLE_CASE"
    elif w.lower().endswith("ing") and len(w) > 4:
        return "GERUND_CANDIDATE"
    return "OTHER"

sample = ["NASA", "launched", "2026", "imaging", "king", "Satellites"]
for tok in sample:
    print(f"{tok:<12} -> {classify_token(tok)}")`,
        language: "python",
        expectedOutput: `NASA         -> ACRONYM
launched     -> OTHER
2026         -> NUMERIC
imaging      -> GERUND_CANDIDATE
king         -> OTHER
Satellites   -> TITLE_CASE`,
        keyTakeaway: "Combining `.endswith('ing')` with `len(w) > 4` filters out short root words like 'king' or 'sing'."
      }
    },
    {
      level: 3,
      title: "Peer Bug-Hunt: The Case-Folding Deduplication Trap",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs debug a broken vocabulary counter and present their fix clearly to another pair.",
      points: [
        "Inspect the buggy snippet: `vocab = sorted(set(w for w in tokens if w.isalpha()))` on `['Apple', 'apple', 'BANANA', 'banana']`.",
        "Identify why `len(vocab)` returns `4` instead of `2`.",
        "Fix it using a generator/comprehension that normalizes case while preserving a separate list of acronyms.",
        "Present your 2-line fix and explain the bug to the pair sitting behind you."
      ],
      communicationPrompt: "Give a 20-second code-review critique of the buggy snippet without saying 'it is wrong'—state the exact behavioral symptom and fix.",
      solution: {
        summary: "Deduplicating before lowercasing treats 'Apple' and 'apple' as distinct types, inflating vocabulary size.",
        technicalSteps: [
          "Extract acronyms before lowercasing: `[w for w in tokens if w.isupper() and w.isalpha()]`.",
          "Lowercase alphabetic tokens inside `set(w.lower() for w in tokens if w.isalpha())`."
        ],
        codeOrWorkedExample: `tokens = ["Apple", "apple", "BANANA", "banana", "NASA"]
acronyms = sorted(set(w for w in tokens if w.isupper() and w.isalpha()))
vocab = sorted(set(w.lower() for w in tokens if w.isalpha()))
print("Acronyms:", acronyms)
print("Normalized vocab:", vocab, "count=", len(vocab))`,
        language: "python",
        expectedOutput: `Acronyms: ['NASA']
Normalized vocab: ['apple', 'banana', 'nasa'] count= 3`,
        keyTakeaway: "Normalize case inside the set comprehension to deduplicate word types accurately."
      }
    },
    {
      level: 4,
      title: "Campus Noticeboard Noise Auditor",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students audit a real messy text (e.g., an event poster or syllabus PDF snippet) and write a clean report.",
      points: [
        "Copy 5 lines from a college notice, WhatsApp announcement, or product spec containing numbers, hashtags, and acronyms.",
        "Write a Python script using list comprehensions to separate tokens into: `clean_words`, `acronyms`, `numbers`, and `noisy_tokens`.",
        "Verify that `len(clean_words) + len(acronyms) + len(numbers) + len(noisy_tokens)` accounts for every token (or explain overlaps).",
        "Share your script output with a study partner and compare how you handled hyphenated words."
      ],
      communicationPrompt: "Write a brief 2-sentence README note explaining how your auditor handles alphanumeric codes like 'B22EHS522'.",
      solution: {
        summary: "Categorizing noisy real-world tokens with mutually exclusive `if/elif/else` buckets ensures 100% token accountability.",
        technicalSteps: [
          "Split notice text on whitespace.",
          "Use mutually exclusive checks: numeric -> acronym -> pure alpha -> noisy/alnum.",
          "Print counts and percentages per bucket."
        ],
        codeOrWorkedExample: `notice = "B22EHS522 NLP Workshop at 10 AM! Bring ID #2026 & laptop."
buckets = {"numbers": [], "acronyms": [], "clean_words": [], "noisy": []}
for tok in notice.split():
    if tok.isdigit():
        buckets["numbers"].append(tok)
    elif tok.isupper() and tok.isalpha():
        buckets["acronyms"].append(tok)
    elif tok.isalpha():
        buckets["clean_words"].append(tok.lower())
    else:
        buckets["noisy"].append(tok)

for k, v in buckets.items():
    print(f"{k:<12}: {v}")`,
        language: "python",
        expectedOutput: `numbers     : ['10']
acronyms    : ['NLP', 'AM', 'ID']
clean_words : ['workshop', 'at', 'bring']
noisy       : ['B22EHS522', 'AM!', '#2026', '&', 'laptop.']`,
        keyTakeaway: "Notice that 'AM!' and 'laptop.' land in 'noisy' unless punctuation is stripped first—motivating regex tokenization later in Unit 1."
      }
    }
  ],
  "u1-04": [
    {
      level: 1,
      title: "Sentence as a Train: Indexing, Slicing & Mutability",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher visualizes half-open slicing `[start:end]` and demonstrates the critical difference between mutable lists and immutable strings.",
      points: [
        "Project `sent = ['Natural', 'language', 'processing', 'transforms', 'raw', 'text']` with indices `0..5` and `-6..-1`.",
        "Demonstrate `sent[1:4]` (returns 3 items: indices 1, 2, 3) and `sent[-2:]` (last 2 tokens).",
        "Show `a.append('!')` vs `a + ['!']` vs `sorted(a)` vs `a.sort()` and ask what `print(a.sort())` outputs (`None`!).",
        "Contrast `sent[0] = 'Modern'` (works) with `word = 'NLP'; word[0] = 'n'` (`TypeError`)."
      ],
      communicationPrompt: "Explain to your neighbor why `sent[1:4]` has length `4 - 1 = 3` and never includes index `4`.",
      solution: {
        summary: "Python uses half-open intervals `[start, end)` so slice length is `end - start` and `s[:k] + s[k:] == s`; `.sort()` mutates in place and returns `None`.",
        technicalSteps: [
          "Index positive `0..n-1` and negative `-n..-1`.",
          "Use `sorted(sent)` when you need a new sorted list without mutating `sent`.",
          "Use `.extend(other_list)` to merge token lists flatly instead of `.append(other_list)` which nests a list."
        ],
        codeOrWorkedExample: `sent = ['Natural', 'language', 'processing', 'transforms', 'raw', 'text']
print("Slice [1:4]:", sent[1:4])
print("Last two:", sent[-2:])
print("sorted():", sorted(sent))
print("Original intact:", sent)`,
        language: "python",
        expectedOutput: `Slice [1:4]: ['language', 'processing', 'transforms']
Last two: ['raw', 'text']
sorted(): ['Natural', 'language', 'processing', 'raw', 'text', 'transforms']
Original intact: ['Natural', 'language', 'processing', 'transforms', 'raw', 'text']`,
        keyTakeaway: "Prefer `sorted(tokens)` over `tokens.sort()` when preserving word order matters."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Sliding Bigrams via List Slicing",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build bigrams and a round-trip `split()`/`join()` pipeline together; pairs verify index bounds.",
      points: [
        "Start with `tokens = 'the quick brown fox jumps'.split()`.",
        "Build bigrams together using `[(tokens[i], tokens[i+1]) for i in range(len(tokens)-1)]`.",
        "Pairs also test `list(zip(tokens[:-1], tokens[1:]))` and compare outputs.",
        "Verify round-trip reconstruction with `' '.join(tokens)`."
      ],
      communicationPrompt: "Tell your partner why the loop stops at `len(tokens) - 1` instead of `len(tokens)`.",
      solution: {
        summary: "Slicing `tokens[:-1]` paired with `tokens[1:]` aligns each word with its right neighbor cleanly without `IndexError`.",
        technicalSteps: [
          "Split text into a token list with `.split()`.",
          "Pair `tokens[i]` and `tokens[i+1]` for `i in range(len(tokens) - 1)`.",
          "Rejoin with `' '.join(tokens)`."
        ],
        codeOrWorkedExample: `tokens = "the quick brown fox jumps".split()
bigrams = [(tokens[i], tokens[i+1]) for i in range(len(tokens) - 1)]
print("Bigrams:", bigrams)
print("Rejoined:", " ".join(tokens))`,
        language: "python",
        expectedOutput: `Bigrams: [('the', 'quick'), ('quick', 'brown'), ('brown', 'fox'), ('fox', 'jumps')]
Rejoined: the quick brown fox jumps`,
        keyTakeaway: "Half-open slicing makes n-gram generation concise and off-by-one safe."
      }
    },
    {
      level: 3,
      title: "Peer Challenge: Context-Window Masker",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs implement a fill-in-the-blank context masker using list slicing and discuss boundary handling (index 0 and last index).",
      points: [
        "Write `mask_window(tokens, idx, w=2)` that returns the slice `[max(0, idx-w) : idx+w+1]` with `tokens[idx]` replaced by `'[MASK]'`.",
        "Test on `idx = 0` (start), `idx = 3` (middle), and `idx = len(tokens)-1` (end).",
        "Make sure you do NOT mutate the caller's original `tokens` list!",
        "Swap code with another pair and verify they didn't accidentally mutate `tokens`."
      ],
      communicationPrompt: "Explain to the reviewing pair how `tokens[max(0, idx-w):idx] + ['[MASK]'] + tokens[idx+1:idx+w+1]` avoids mutating the original list.",
      solution: {
        summary: "Building a new concatenated list from slices guarantees the original token sequence remains untouched.",
        technicalSteps: [
          "Compute `left = tokens[max(0, idx - w) : idx]`.",
          "Compute `right = tokens[idx + 1 : idx + w + 1]`.",
          "Return `left + ['[MASK]'] + right`."
        ],
        codeOrWorkedExample: `def mask_window(tokens, idx, w=2):
    left = tokens[max(0, idx - w):idx]
    right = tokens[idx + 1:idx + w + 1]
    return left + ["[MASK]"] + right

sent = ["Natural", "language", "processing", "is", "very", "useful"]
print("Start:", mask_window(sent, 0))
print("Middle:", mask_window(sent, 2))
print("Original:", sent)`,
        language: "python",
        expectedOutput: `Start: ['[MASK]', 'language', 'processing']
Middle: ['Natural', 'language', '[MASK]', 'is', 'very']
Original: ['Natural', 'language', 'processing', 'is', 'very', 'useful']`,
        keyTakeaway: "Slicing creates shallow copies, keeping input token lists safe from side effects."
      }
    },
    {
      level: 4,
      title: "Sentence Shuffler & N-Gram Practice",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students practice trigrams and list manipulation on a paragraph of their choice, then explain why trigrams preserve more meaning than unigrams.",
      points: [
        "Take a 15-word quote or news sentence and split it into `tokens`.",
        "Generate unigrams, bigrams, and trigrams using list slicing.",
        "Print the reversed token list `tokens[::-1]` and compare readability with bigrams.",
        "Write 2 sentences explaining to a peer why bigrams/trigrams help distinguish 'not good' from 'good'."
      ],
      communicationPrompt: "Summarize in 20 words why order-sensitive slices (bigrams) beat unordered sets for sentiment.",
      solution: {
        summary: "Slicing `tokens[i:i+n]` generalizes n-gram extraction for any `n >= 1`, capturing local word order.",
        technicalSteps: [
          "Write `ngrams(tokens, n)` using `[tuple(tokens[i:i+n]) for i in range(len(tokens) - n + 1)]`.",
          "Inspect `n=2` and `n=3`."
        ],
        codeOrWorkedExample: `def ngrams(tokens, n):
    return [tuple(tokens[i:i+n]) for i in range(len(tokens) - n + 1)]

toks = "the movie was not good at all".split()
print("Bigrams:", ngrams(toks, 2))
print("Trigrams:", ngrams(toks, 3))`,
        language: "python",
        expectedOutput: `Bigrams: [('the', 'movie'), ('movie', 'was'), ('was', 'not'), ('not', 'good'), ('good', 'at'), ('at', 'all')]
Trigrams: [('the', 'movie', 'was'), ('movie', 'was', 'not'), ('was', 'not', 'good'), ('not', 'good', 'at'), ('good', 'at', 'all')]`,
        keyTakeaway: "The bigram `('not', 'good')` preserves negation scope that unigrams lose."
      }
    }
  ],
  "u1-05": [
    {
      level: 1,
      title: "FreqDist, Hapax Legomena & Zipf's Law Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates `Counter` (FreqDist equivalent), cumulative top-K coverage, and PMI collocations.",
      points: [
        "Build a `Counter(tokens)` on a 100-token passage and print `.most_common(5)`.",
        "Show that the top 5–10 function words often cover 40%+ of all token occurrences (Zipf's Law).",
        "Filter hapax legomena (`[w for w, c in fd.items() if c == 1]`) and discuss why rare words carry high topical specificity.",
        "Contrast raw bigram frequency (`('of', 'the')`) with PMI-scored collocations (`('natural', 'language')`)."
      ],
      communicationPrompt: "Ask your neighbor: Why does raw bigram frequency rank 'of the' higher than 'artificial intelligence', and how does PMI fix that?",
      solution: {
        summary: "Raw bigram frequency favors pairs of high-frequency stopwords; Pointwise Mutual Information (PMI) normalizes by individual word probabilities.",
        technicalSteps: [
          "Count unigrams and bigrams with `collections.Counter`.",
          "Compute `PMI(w1, w2) = log2((count(w1, w2) * N) / (count(w1) * count(w2)))`."
        ],
        codeOrWorkedExample: `import math
from collections import Counter

tokens = "natural language processing uses natural language models of the world of the web".split()
uni = Counter(tokens)
bi = Counter(zip(tokens[:-1], tokens[1:]))
N = len(tokens)

for (w1, w2), c in bi.most_common(4):
    pmi = math.log2((c * N) / (uni[w1] * uni[w2]))
    print(f"{w1+' '+w2:<20} count={c}  PMI={pmi:.2f}")`,
        language: "python",
        expectedOutput: `natural language     count=2  PMI=2.70
of the               count=2  PMI=2.70
language processing  count=1  PMI=2.70
processing uses      count=1  PMI=3.70`,
        keyTakeaway: "PMI measures how much more often two words co-occur than chance would predict."
      }
    },
    {
      level: 2,
      title: "Guided Co-Practice: Fine-Grained Word Selection",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class combine length and frequency filters to extract content-rich keywords; pairs tune thresholds together.",
      points: [
        "Build `fd = Counter(tokens)` on a shared class paragraph.",
        "Filter `[w for w, c in fd.items() if len(w) > 5 and c >= 2]`.",
        "Pairs adjust `len(w)` and `c` thresholds and observe how noise disappears.",
        "Discuss why combining length + frequency acts as a lightweight keyword extractor."
      ],
      communicationPrompt: "Tell your partner why long + frequent words are better topic indicators than short + frequent words.",
      solution: {
        summary: "Function words are short and frequent; rare typos are long and infrequent; the intersection (long AND frequent) isolates core domain terms.",
        technicalSteps: [
          "Tokenize and lowercase text.",
          "Count with `Counter`.",
          "Apply `len(w) > 5 and c >= 2`."
        ],
        codeOrWorkedExample: `from collections import Counter

text = ("language models process natural language data . "
        "processing language corpora helps models generalize .")
tokens = [w for w in text.split() if w.isalpha()]
fd = Counter(tokens)
keywords = sorted(w for w, c in fd.items() if len(w) > 5 and c >= 2)
print("Domain keywords:", keywords)`,
        language: "python",
        expectedOutput: `Domain keywords: ['language', 'models']`,
        keyTakeaway: "Two simple constraints (`len > 5` and `freq >= 2`) filter out both stopwords and one-off typos."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Stopword-Aware Collocation Finder",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs build a collocation finder that skips stopword bigrams and debate minimum frequency cutoffs.",
      points: [
        "Define `STOP = {'the', 'a', 'an', 'of', 'in', 'to', 'and', 'is'}`.",
        "Extract bigrams where NEITHER word is in `STOP`.",
        "Rank remaining bigrams by frequency and PMI.",
        "Compare your top 5 collocations with another pair and justify your `min_freq` cutoff."
      ],
      communicationPrompt: "Defend to another pair why a bigram occurring only once (`count == 1`) can have an artificially huge PMI score.",
      solution: {
        summary: "Rare words (`count == 1`) inflate PMI because `1 / (1 * 1)` scales by `N`; requiring `count >= 2` and filtering stopwords stabilizes collocation ranking.",
        technicalSteps: [
          "Filter out bigrams containing any stopword.",
          "Require `bi_count >= 2` before computing PMI."
        ],
        codeOrWorkedExample: `import math
from collections import Counter

STOP = {"the", "a", "an", "of", "in", "to", "and", "is"}
tokens = "machine learning in the lab and deep learning in the cloud and machine learning".split()
uni = Counter(tokens)
bi = Counter(zip(tokens[:-1], tokens[1:]))
N = len(tokens)

cands = []
for (w1, w2), c in bi.items():
    if c >= 2 and w1 not in STOP and w2 not in STOP:
        pmi = math.log2((c * N) / (uni[w1] * uni[w2]))
        cands.append((pmi, c, f"{w1} {w2}"))

for pmi, c, phrase in sorted(cands, reverse=True):
    print(f"{phrase:<18} count={c} PMI={pmi:.2f}")`,
        language: "python",
        expectedOutput: `machine learning   count=2 PMI=2.22`,
        keyTakeaway: "Always pair PMI with a minimum co-occurrence count threshold."
      }
    },
    {
      level: 4,
      title: "Word-Length Distribution Profiler",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students compare word-length distributions between two genres (e.g., children's story vs. tech blog) and communicate the stylistic difference.",
      points: [
        "Pick 50+ words from a children's story and 50+ words from a technical article.",
        "Build `Counter(len(w) for w in tokens)` for each text.",
        "Print an ASCII bar chart of word lengths `1..12` for both.",
        "Write a 3-sentence comparison explaining what the peak word length says about readability."
      ],
      communicationPrompt: "Present your readability comparison to a peer using concrete numbers (mean word length and modal length).",
      solution: {
        summary: "Technical prose shifts word-length distributions rightward (peaks at 6–9 chars), whereas conversational/children's text peaks at 3–4 chars.",
        technicalSteps: [
          "Compute `len(w)` for alphabetic tokens.",
          "Count lengths with `Counter` and print `'*' * count` bars."
        ],
        codeOrWorkedExample: `from collections import Counter

story = "the cat ran to the big red barn and saw a little mouse".split()
tech = "statistical language models optimize cross entropy across distributed representations".split()

for name, toks in [("Story", story), ("Tech", tech)]:
    avg = sum(len(w) for w in toks) / len(toks)
    dist = Counter(len(w) for w in toks)
    print(f"{name}: avg_len={avg:.2f}, top_lengths={dist.most_common(3)}")`,
        language: "python",
        expectedOutput: `Story: avg_len=3.54, top_lengths=[(3, 7), (5, 2), (4, 2)]
Tech: avg_len=8.75, top_lengths=[(11, 2), (8, 2), (7, 2)]`,
        keyTakeaway: "Simple statistical distributions already distinguish writing style and reading difficulty."
      }
    }
  ],
  "u1-06": [
    {
      level: 1,
      title: "Automatic NLU: WSD, Pronoun & RTE Failure Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates simplified Lesk WSD and shows where surface heuristics fail on pronouns and textual entailment.",
      points: [
        "Project two sentences: `'I deposited cash at the bank'` vs `'We sat on the river bank'`.",
        "Walk through Simplified Lesk: count token overlap between the sentence and each dictionary gloss.",
        "Show a Winograd-style pronoun pair: `'The trophy didn't fit in the suitcase because it was too big/small'`.",
        "Discuss why changing one adjective flips `'it'` from trophy to suitcase—requiring commonsense reasoning."
      ],
      communicationPrompt: "Explain to your neighbor why 'bag-of-words overlap' solves 'river bank' but fails the Winograd suitcase example.",
      solution: {
        summary: "Lesk disambiguates senses using lexical overlap with glosses, whereas Winograd schemas require causal world knowledge.",
        technicalSteps: [
          "Tokenize sentence context (excluding target word).",
          "Score each candidate sense by `len(context_words & gloss_words)`."
        ],
        codeOrWorkedExample: `senses = {
    "bank_finance": set("financial institution money cash deposit account loan".split()),
    "bank_river": set("sloping land beside river water stream shore".split())
}
sent = set("we sat beside the water at the bank".split())
for name, gloss in senses.items():
    print(name, "overlap=", len(sent & gloss), sent & gloss)`,
        language: "python",
        expectedOutput: `bank_finance overlap= 0 set()
bank_river overlap= 2 {'water', 'beside'}`,
        keyTakeaway: "Lesk works when context words match gloss words, but fails without lexical overlap or when world knowledge is needed."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Negation-Aware RTE Checker",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a toy Recognizing Textual Entailment (RTE) checker and test premise-hypothesis pairs together.",
      points: [
        "Start with Premise `P = 'The server did not crash during the demo'` and Hypothesis `H = 'The server crashed during the demo'`.",
        "Compute naive word-overlap ratio `len(P_words & H_words) / len(H_words)`.",
        "Notice high overlap wrongly predicts Entailment! Add a negation-parity check (`neg_count(P) % 2 != neg_count(H) % 2`).",
        "Pairs test one active/passive pair and report whether overlap + negation handles it."
      ],
      communicationPrompt: "Explain to your partner why high lexical overlap between Premise and Hypothesis can still mean Contradiction.",
      solution: {
        summary: "Negation flips truth value while keeping almost all content words identical; checking negation parity catches direct contradictions.",
        technicalSteps: [
          "Extract content words from Premise and Hypothesis.",
          "Count negation cues (`not`, `never`, `no`).",
          "If negation parity differs, predict `CONTRADICTION`."
        ],
        codeOrWorkedExample: `NEG = {"not", "no", "never"}
def check_rte(p, h):
    pw, hw = set(p.lower().split()), set(h.lower().split())
    p_neg = sum(1 for w in p.lower().split() if w in NEG)
    h_neg = sum(1 for w in h.lower().split() if w in NEG)
    if (p_neg % 2) != (h_neg % 2):
        return "CONTRADICTION (negation mismatch)"
    overlap = len(pw & hw) / len(hw)
    return "ENTAILMENT" if overlap >= 0.6 else "NEUTRAL"

print(check_rte("The server did not crash", "The server crashed"))`,
        language: "python",
        expectedOutput: `CONTRADICTION (negation mismatch)`,
        keyTakeaway: "NLU tasks like RTE cannot rely on word overlap alone; polarity and syntax matter."
      }
    },
    {
      level: 3,
      title: "Peer Design: Mini Spoken-Dialogue Intent Router",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student triads design an intent router for a campus helpdesk bot and stress-test ambiguous utterances.",
      points: [
        "Define 3 intents (`timetable`, `exam_fee`, `wifi_issue`) with keyword triggers.",
        "Write a router that scores each intent and falls back to `'CLARIFY'` on ties or zero matches.",
        "Craft 2 adversarial utterances that trigger ties (e.g., `'I cannot pay exam fee because wifi is down'`).",
        "Discuss in triads how a polite clarification prompt should be phrased for users."
      ],
      communicationPrompt: "Role-play the bot's clarification response aloud—make it concise, helpful, and unambiguous.",
      solution: {
        summary: "Intent routers need tie-breaking and explicit fallback (`CLARIFY`) rather than guessing blindly when multiple intents fire.",
        technicalSteps: [
          "Score each intent by matched keywords.",
          "Find max score; if `max_score == 0` or >1 intents tie for `max_score`, return `'CLARIFY'`."
        ],
        codeOrWorkedExample: `INTENTS = {
    "timetable": {"schedule", "class", "timetable", "room"},
    "exam_fee": {"fee", "exam", "payment", "receipt"},
    "wifi_issue": {"wifi", "internet", "network", "down"}
}
def route(utterance):
    words = set(utterance.lower().split())
    scores = {k: len(words & v) for k, v in INTENTS.items()}
    best = max(scores.values())
    winners = [k for k, s in scores.items() if s == best and s > 0]
    return winners[0] if len(winners) == 1 else "CLARIFY"

print(route("My wifi is down during exam fee payment"))`,
        language: "python",
        expectedOutput: `CLARIFY`,
        keyTakeaway: "Explicit uncertainty handling ('CLARIFY') is safer than arbitrary tie-breaking in dialogue systems."
      }
    },
    {
      level: 4,
      title: "NLU Failure Diary & Lesk Tie-Breaker",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students test a real voice assistant or translator on 3 tricky sentences and extend Lesk with a default most-frequent-sense fallback.",
      points: [
        "Test 3 tricky sentences (idiom, pronoun ambiguity, or sarcasm) in any voice assistant or translator.",
        "Log the input, actual output, and why NLU failed.",
        "Extend the Lesk function in Python so ties fall back to the first (most frequent) sense.",
        "Share 1 funny/insightful failure case with your study group."
      ],
      communicationPrompt: "Write a 3-sentence bug report describing the NLU failure with Input, Expected, Actual, and Root Cause.",
      solution: {
        summary: "In production WSD, falling back to the Most Frequent Sense (MFS) on 0-overlap or ties is a strong baseline.",
        technicalSteps: [
          "Order senses in the lexicon from most frequent to least frequent.",
          "Use Python's `max()` or explicit loop where strictly greater `>` preserves the earliest (MFS) sense on ties."
        ],
        codeOrWorkedExample: `def lesk_mfs(context_words, ordered_senses):
    best_sense, best_score = ordered_senses[0][0], -1
    for name, gloss in ordered_senses:
        score = len(context_words & gloss)
        if score > best_score:
            best_score = score
            best_sense = name
    return best_sense

senses = [("bat_sports", {"cricket", "wooden", "hit"}), ("bat_animal", {"fly", "night", "wing"})]
print("Zero overlap fallback:", lesk_mfs({"saw", "a", "bat"}, senses))`,
        language: "python",
        expectedOutput: `Zero overlap fallback: bat_sports`,
        keyTakeaway: "Most-Frequent-Sense (MFS) fallback prevents crashes when context has zero overlap with glosses."
      }
    }
  ],
  "u1-07": [
    {
      level: 1,
      title: "Exploring NLTK Corpora & PlaintextCorpusReader",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates standard NLTK corpora (Gutenberg, Brown, Inaugural, UDHR) and shows how `PlaintextCorpusReader` loads local folders.",
      points: [
        "Explain the 4 standard corpus families: Gutenberg (literature), Brown (balanced genres), Reuters (news), Inaugural (temporal speeches).",
        "Show the standard corpus API: `.fileids()`, `.raw()`, `.words()`, `.sents()`.",
        "Demonstrate an offline fallback dictionary when `nltk_data` is unavailable in restricted lab networks.",
        "Discuss why `avg_word_len`, `avg_sent_len`, and `lexical_diversity` form a 3-metric corpus fingerprint."
      ],
      communicationPrompt: "Explain to your neighbor the difference between calling `.raw(fid)`, `.words(fid)`, and `.sents(fid)` on an NLTK corpus.",
      solution: {
        summary: "NLTK corpora expose a uniform 4-method interface regardless of whether data comes from Gutenberg or a local folder via `PlaintextCorpusReader`.",
        technicalSteps: [
          "`.raw()` returns one giant string.",
          "`.words()` returns a flat list of word tokens.",
          "`.sents()` returns a list of sentences (each sentence is a list of tokens)."
        ],
        codeOrWorkedExample: `sample_corpus = {
    "story.txt": [["Once", "upon", "a", "time", "."], ["The", "sun", "rose", "."]],
    "policy.txt": [["All", "submissions", "require", "proper", "citation", "."]]
}
for fid, sents in sample_corpus.items():
    words = [w for s in sents for w in s]
    avg_sent = len(words) / len(sents)
    print(f"{fid:<12} sents={len(sents)} words={len(words)} avg_sent_len={avg_sent:.1f}")`,
        language: "python",
        expectedOutput: `story.txt    sents=2 words=9 avg_sent_len=4.5
policy.txt   sents=1 words=6 avg_sent_len=6.0`,
        keyTakeaway: "Average sentence length immediately separates narrative prose from formal policy writing."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: 3-Metric Corpus Profiler",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a `profile_text(raw)` function together and compare two texts side by side.",
      points: [
        "Co-write `profile_text(name, sents)` computing `avg_word_len`, `avg_sent_len`, and `ttr`.",
        "Run it on two sample texts (e.g., an editorial vs. a dialogue).",
        "Pairs check each other's formula for `avg_word_len`: ensure characters are summed over `words`, not `raw` (which includes spaces!).",
        "Discuss how punctuation affects `avg_word_len` if not filtered."
      ],
      communicationPrompt: "Verify with your partner: Should spaces be counted in `avg_word_len`? Why not?",
      solution: {
        summary: "Computing `sum(len(w) for w in alpha_words) / len(alpha_words)` avoids space and punctuation distortion.",
        technicalSteps: [
          "Flatten sentences to words.",
          "Filter alphabetic tokens `alpha = [w.lower() for w in words if w.isalpha()]`.",
          "Compute the 3 metrics cleanly."
        ],
        codeOrWorkedExample: `def profile_sents(name, sents):
    words = [w for s in sents for w in s]
    alpha = [w.lower() for w in words if w.isalpha()]
    avg_w = sum(len(w) for w in alpha) / len(alpha)
    avg_s = len(words) / len(sents)
    ttr = len(set(alpha)) / len(alpha)
    print(f"{name:<12} avg_word={avg_w:.2f} avg_sent={avg_s:.1f} TTR={ttr:.2f}")

profile_sents("Dialogue", [["Hi", "Sam", "!"], ["How", "are", "you", "?"]])
profile_sents("Academic", [["Natural", "language", "processing", "evaluates", "linguistic", "structures", "."]])`,
        language: "python",
        expectedOutput: `Dialogue     avg_word=3.00 avg_sent=3.5 TTR=1.00
Academic     avg_word=7.67 avg_sent=7.0 TTR=1.00`,
        keyTakeaway: "Filtering `.isalpha()` before `avg_word_len` prevents punctuation marks from pulling down average word length."
      }
    },
    {
      level: 3,
      title: "Peer Corpus Design Workshop",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs design a custom local corpus schema (folder structure + file naming) for a domain problem and critique each other's design.",
      points: [
        "Choose a domain (e.g., Campus Feedback, Movie Reviews, or Medical FAQs).",
        "Design a folder/fileid naming convention that encodes metadata (e.g., `2026_hostel_feedback.txt`).",
        "Write a regex pattern `r'.*\\.txt'` that `PlaintextCorpusReader` would use to load only `.txt` files.",
        "Present your corpus design to another pair and explain how you would split train/test files without leakage."
      ],
      communicationPrompt: "Explain to the other pair why encoding category/year in filenames simplifies `ConditionalFreqDist` later.",
      solution: {
        summary: "Clean fileid naming (`category_year_id.txt`) makes corpus loading and metadata extraction automatic.",
        technicalSteps: [
          "Organize files under `corpus_root/category/file.txt`.",
          "Load with `PlaintextCorpusReader(corpus_root, r'.*\\.txt')`.",
          "Extract category via `fileid.split('/')[0]`."
        ],
        codeOrWorkedExample: `fileids = ["hostel/2026_01.txt", "academics/2026_02.txt", "sports/2026_03.txt"]
for fid in fileids:
    category, fname = fid.split("/")
    year = fname.split("_")[0]
    print(f"fileid={fid:<22} -> category={category:<10} year={year}")`,
        language: "python",
        expectedOutput: `fileid=hostel/2026_01.txt    -> category=hostel     year=2026
fileid=academics/2026_02.txt -> category=academics  year=2026
fileid=sports/2026_03.txt    -> category=sports     year=2026`,
        keyTakeaway: "Thoughtful corpus directory structure turns file paths into free metadata labels."
      }
    },
    {
      level: 4,
      title: "Build & Profile Your Own 3-File Mini-Corpus",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students create 3 small `.txt` files locally (e.g., sports, tech, fiction), profile them in Python, and write a readability ranking.",
      points: [
        "Create 3 small UTF-8 `.txt` files on your computer (3–5 sentences each).",
        "Read all 3 files with `pathlib.Path.read_text(encoding='utf-8')`.",
        "Compute `avg_word_len`, `avg_sent_len`, and `ttr` for each file.",
        "Rank them from easiest to hardest to read and share your ranking with a classmate."
      ],
      communicationPrompt: "Explain your readability ranking formula in 2 sentences as if writing a docstring.",
      solution: {
        summary: "Combining `avg_word_len` and `avg_sent_len` yields a clean readability proxy across local `.txt` documents.",
        technicalSteps: [
          "Split text into sentences on `[.!?]+` and words on regex `[A-Za-z]+`.",
          "Compute `complexity = 0.5 * avg_word_len + 0.5 * avg_sent_len`.",
          "Sort files by `complexity`."
        ],
        codeOrWorkedExample: `import re

docs = {
    "sports.txt": "The team won fast. Fans cheered loud. What a game!",
    "tech.txt": "Distributed transformers parallelize attention computations across multiple accelerators."
}
results = []
for name, raw in docs.items():
    sents = [s for s in re.split(r"[.!?]+", raw) if s.strip()]
    words = re.findall(r"[A-Za-z]+", raw)
    avg_w = sum(len(w) for w in words) / len(words)
    avg_s = len(words) / len(sents)
    score = 0.5 * avg_w + 0.5 * avg_s
    results.append((score, name, avg_w, avg_s))

for score, name, aw, as_ in sorted(results):
    print(f"{name:<12} score={score:.2f} (avg_w={aw:.1f}, avg_s={as_:.1f})")`,
        language: "python",
        expectedOutput: `sports.txt   score=3.80 (avg_w=4.3, avg_s=3.3)
tech.txt     score=9.44 (avg_w=9.9, avg_s=9.0)`,
        keyTakeaway: "Local `pathlib` + regex profiling works anywhere without internet or external downloads."
      }
    }
  ],
  "u1-08": [
    {
      level: 1,
      title: "ConditionalFreqDist: Pairs, Tabulate & Bigram Prediction",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates `ConditionalFreqDist` (and its pure-Python `defaultdict(Counter)` equivalent) for genre comparison and next-word prediction.",
      points: [
        "Explain the input contract: every item MUST be a `(condition, event)` pair.",
        "Build a genre-word CFD from `(genre, word)` pairs and call `.tabulate()` (or print a formatted matrix).",
        "Build a bigram CFD from `(w1, w2)` pairs and show how `cfd['living'].max()` predicts the most likely next word.",
        "Discuss how `cfd[cond].freq(event)` gives conditional probability $P(\\text{event} \\mid \\text{cond})$."
      ],
      communicationPrompt: "Explain to your neighbor the difference between `FreqDist(words)` (1D) and `ConditionalFreqDist(pairs)` (2D).",
      solution: {
        summary: "A Conditional Frequency Distribution maps each condition to its own `FreqDist`, enabling cross-genre comparison and bigram text generation.",
        technicalSteps: [
          "Construct `(condition, outcome)` pairs.",
          "Insert into `defaultdict(Counter)` (or `nltk.ConditionalFreqDist`).",
          "Query `cfd[condition].most_common(1)` for greedy prediction."
        ],
        codeOrWorkedExample: `from collections import defaultdict, Counter

pairs = [("news", "election"), ("news", "budget"), ("news", "election"),
         ("romance", "heart"), ("romance", "love"), ("romance", "heart")]
cfd = defaultdict(Counter)
for cond, event in pairs:
    cfd[cond][event] += 1

for genre, counts in cfd.items():
    print(genre, "->", dict(counts), "| top:", counts.most_common(1)[0][0])`,
        language: "python",
        expectedOutput: `news -> {'election': 2, 'budget': 1} | top: election
romance -> {'heart': 2, 'love': 1} | top: heart`,
        keyTakeaway: "CFD turns `(condition, event)` pairs into an instant lookup table of conditional distributions."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Temporal Word-Trend Tracker",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class track how keywords ('freedom', 'data', 'ai') shift across years using `(year, word)` pairs; pairs verify normalization.",
      points: [
        "Build `(year, word)` pairs from 3 short dated headlines/speeches (`2000`, `2012`, `2026`).",
        "Populate `cfd[year][word] += 1`.",
        "Ask pairs: 'If 2026 has 2x more total words than 2000, is raw count fair?' -> Normalize by `total_words[year]`!",
        "Print both raw count and relative frequency per 1,000 words."
      ],
      communicationPrompt: "Tell your partner why relative frequency (`count / total_in_year`) is essential when comparing corpora of different sizes.",
      solution: {
        summary: "Normalizing each condition's counts by `sum(cfd[cond].values())` converts raw counts into comparable conditional probabilities.",
        technicalSteps: [
          "Count `(year, word)` in `cfd`.",
          "Divide `cfd[year][target] / sum(cfd[year].values())`."
        ],
        codeOrWorkedExample: `from collections import defaultdict, Counter

docs = {
    "2000": "web portals and search engines index web pages".split(),
    "2026": "ai models and ai agents transform search and web apps".split()
}
cfd = defaultdict(Counter)
for yr, toks in docs.items():
    cfd[yr].update(toks)

for yr in ["2000", "2026"]:
    tot = sum(cfd[yr].values())
    print(f"{yr}: 'ai' count={cfd[yr]['ai']}, prob={cfd[yr]['ai']/tot:.3f}")`,
        language: "python",
        expectedOutput: `2000: 'ai' count=0, prob=0.000
2026: 'ai' count=2, prob=0.182`,
        keyTakeaway: "Conditional probability `cfd[c][e] / sum(cfd[c].values())` makes cross-condition comparisons fair."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Greedy vs. Random Bigram Text Generator",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs build a bigram text generator and discover why greedy `.max()` gets stuck in infinite loops.",
      points: [
        "Build a bigram CFD from a 20-word repetitive passage.",
        "Write `generate_greedy(cfd, start, steps=8)` picking `most_common(1)[0][0]` at each step.",
        "Observe the repetition loop (e.g., `the -> cat -> sat -> on -> the -> cat ...`).",
        "Discuss in pairs how `random.choices()` weighted by frequency breaks the loop and present your finding."
      ],
      communicationPrompt: "Explain to another pair why greedy decoding produces loops and how temperature/sampling fixes it.",
      solution: {
        summary: "Deterministic `.max()` always picks the same successor for a given word, creating cycles; weighted sampling introduces natural variation.",
        technicalSteps: [
          "Populate `cfd[w1][w2] += 1`.",
          "In `generate_greedy`, pick `cfd[word].most_common(1)[0][0]`.",
          "In `generate_sampled`, use `random.choices(list(cfd[word].keys()), weights=list(cfd[word].values()))[0]`."
        ],
        codeOrWorkedExample: `import random
from collections import defaultdict, Counter

text = "the cat sat on the mat and the cat saw the bird".split()
cfd = defaultdict(Counter)
for w1, w2 in zip(text[:-1], text[1:]):
    cfd[w1][w2] += 1

# Greedy
w, out = "the", ["the"]
for _ in range(6):
    w = cfd[w].most_common(1)[0][0]
    out.append(w)
print("Greedy:", " ".join(out))`,
        language: "python",
        expectedOutput: `Greedy: the cat sat on the mat and`,
        keyTakeaway: "Greedy bigram generation is deterministic and prone to cycles; probabilistic sampling adds diversity."
      }
    },
    {
      level: 4,
      title: "Language-ID Character Bigram CFD",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students build a `(language, char)` CFD from 2 languages (e.g., English vs. Spanish/Romanized Hindi) and test it on a new sentence.",
      points: [
        "Collect 2 short sentences each in two languages (e.g., English and Spanish/French/Hindi-romanized).",
        "Build a character `cfd[lang][ch] += 1` for alphabetic characters.",
        "Score a new test sentence by summing `log(prob(ch | lang))` for each language.",
        "Share your accuracy on 3 test phrases with a classmate."
      ],
      communicationPrompt: "Write a 2-sentence explanation of why character distributions distinguish languages even on short texts.",
      solution: {
        summary: "Different languages have distinct character frequencies (e.g., 'ñ', 'á', 'k', 'th'), which a character CFD captures compactly.",
        technicalSteps: [
          "Count `(lang, ch)` pairs.",
          "Add Laplace smoothing `+ 1` so unseen characters never produce `log(0)`."
        ],
        codeOrWorkedExample: `import math
from collections import defaultdict, Counter

train = {
    "en": "the quick brown fox jumps over the lazy dog",
    "es": "el zorro marron rapido salta sobre el perro perezoso"
}
cfd = defaultdict(Counter)
for lang, txt in train.items():
    cfd[lang].update(c for c in txt if c.isalpha())

test = "el perro rapido"
for lang in ["en", "es"]:
    tot = sum(cfd[lang].values()) + 26
    score = sum(math.log((cfd[lang][c] + 1) / tot) for c in test if c.isalpha())
    print(f"lang={lang} log_score={score:.2f}")`,
        language: "python",
        expectedOutput: `lang=en log_score=-45.55
lang=es log_score=-39.77`,
        keyTakeaway: "Laplace-smoothed character CFDs form a fast, interpretable baseline language identifier."
      }
    }
  ],
  "u1-09": [
    {
      level: 1,
      title: "Lexical Resources: Stopwords, CMUdict & Swadesh Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher showcases 5 NLTK lexical resources (Wordlist, Stopwords, Names, CMUdict, Swadesh) and explains when each is used.",
      points: [
        "Show how `words.words()` (wordlist) acts as a spell-checker reference.",
        "Demonstrate `stopwords.words('english')` and warn about removing `'not'` / `'no'` in sentiment tasks.",
        "Show CMU Pronouncing Dictionary (`cmudict`) entries like `'fire': [['F', 'AY1', 'ER0']]` and rhyme matching via tail phonemes.",
        "Show a 4-word Swadesh cognate table (`mother` / `mutter` / `madre`) across languages."
      ],
      communicationPrompt: "Tell your neighbor which lexical resource you would pick for (a) spell check, (b) rhyming poetry, and (c) sentiment filtering.",
      solution: {
        summary: "NLTK bundles curated lexical resources—wordlists, stopwords, gendered names, phonetic pronunciations (CMUdict), and comparative Swadesh lists.",
        technicalSteps: [
          "Convert wordlists to a Python `set` for $O(1)$ lookup.",
          "Strip stress digits (`0, 1, 2`) in CMUdict when matching rhymes."
        ],
        codeOrWorkedExample: `MINI_CMU = {
    "cat": ["K", "AE1", "T"],
    "hat": ["HH", "AE1", "T"],
    "dog": ["D", "AO1", "G"]
}
target = MINI_CMU["cat"][-2:]
rhymes = [w for w, pron in MINI_CMU.items() if pron[-2:] == target and w != "cat"]
print("Rhymes with 'cat':", rhymes)`,
        language: "python",
        expectedOutput: `Rhymes with 'cat': ['hat']`,
        keyTakeaway: "Always convert large wordlists to `set` for $O(1)$ membership checks instead of $O(n)$ list scans."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Negation-Safe Stopword Filter",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a custom stopword set that preserves negation words; pairs test it on movie reviews.",
      points: [
        "Start with `BASE_STOP = {'the', 'is', 'at', 'which', 'on', 'not', 'no', 'never', 'but'}`.",
        "Subtract `KEEP_WORDS = {'not', 'no', 'never', 'but'}` using set difference `SAFE_STOP = BASE_STOP - KEEP_WORDS`.",
        "Filter `'The movie is not good at all'` with both `BASE_STOP` and `SAFE_STOP`.",
        "Pairs compare outputs and discuss how `BASE_STOP` flips the review's meaning."
      ],
      communicationPrompt: "Explain to your partner in 15 seconds why `BASE_STOP - KEEP_WORDS` is cleaner than editing a library file.",
      solution: {
        summary: "Set difference (`-`) lets you customize standard stopword lists non-destructively for sentiment or NLI tasks.",
        technicalSteps: [
          "Define `SAFE_STOP = BASE_STOP - {'not', 'no', 'never', 'but'}`.",
          "Filter tokens using `[w for w in tokens if w not in SAFE_STOP]`."
        ],
        codeOrWorkedExample: `BASE_STOP = {"the", "is", "at", "which", "on", "not", "no", "never", "but", "all"}
SAFE_STOP = BASE_STOP - {"not", "no", "never", "but"}
tokens = "the movie is not good at all".split()
print("Naive:", [w for w in tokens if w not in BASE_STOP])
print("Safe :", [w for w in tokens if w not in SAFE_STOP])`,
        language: "python",
        expectedOutput: `Naive: ['movie', 'good']
Safe : ['movie', 'not', 'good']`,
        keyTakeaway: "Task-aware stopword subtraction preserves critical negation and contrast cues."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Unusual-Word & Typo Detector",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs implement an `unusual_words(text, lexicon)` detector and debate false positives (proper nouns, technical jargon).",
      points: [
        "Define a mini English lexicon set and a 2-sentence tech paragraph containing `'PyTorch'`, `'tokenization'`, and a typo `'langauge'`.",
        "Compute `set(alpha_lower) - lexicon`.",
        "Notice `'pytorch'` and `'langauge'` both appear as unusual!",
        "Discuss in pairs how to separate genuine typos from valid domain jargon (e.g., edit distance or domain whitelist)."
      ],
      communicationPrompt: "Present one strategy to your peer group for handling domain jargon without flagging it as a spelling error.",
      solution: {
        summary: "Set difference against a general dictionary finds both typos and out-of-vocabulary domain terms; combining with a domain whitelist separates them.",
        technicalSteps: [
          "Lowercase alphabetic tokens and subtract `general_lexicon | domain_lexicon`.",
          "Report remaining tokens as typo candidates."
        ],
        codeOrWorkedExample: `general = {"the", "model", "uses", "for", "fast", "text"}
domain = {"pytorch", "tokenization"}
text = "The PyTorch model uses langauge tokenization for fast text".lower().split()
unusual = sorted(set(text) - (general | domain))
print("Flagged typo candidates:", unusual)`,
        language: "python",
        expectedOutput: `Flagged typo candidates: ['langauge']`,
        keyTakeaway: "Unioning general and domain lexicons prevents valid technical terms from triggering false-positive spell alerts."
      }
    },
    {
      level: 4,
      title: "Mini Pronouncing & Syllable Counter",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students use stress-marked vowel phonemes in a CMUdict subset to count syllables and explain vowel stress to a peer.",
      points: [
        "In ARPAbet (CMUdict), vowel phonemes end with a stress digit `0`, `1`, or `2` (e.g., `'AE1'`, `'ER0'`).",
        "Write a Python function `count_syllables(phones)` that counts entries ending in a digit.",
        "Test on 5 words (`'language'`, `'processing'`, `'computer'`, `'data'`, `'nlp'`).",
        "Share how syllable count can feed into Flesch-Kincaid readability scoring."
      ],
      communicationPrompt: "Explain to a friend why counting ARPAbet stressed vowels is more accurate than counting English letters `a, e, i, o, u` (think of silent `'e'` in `'cake'`).",
      solution: {
        summary: "ARPAbet marks every pronounced vowel with a stress digit (`0/1/2`), giving exact syllable counts regardless of silent letters.",
        technicalSteps: [
          "Check `p[-1].isdigit()` for each phoneme `p` in a word's pronunciation list.",
          "Sum the matches."
        ],
        codeOrWorkedExample: `CMU = {
    "cake": ["K", "EY1", "K"],
    "language": ["L", "AE1", "NG", "G", "W", "AH0", "JH"],
    "computer": ["K", "AH0", "M", "P", "Y", "UW1", "T", "ER0"]
}
for w, phones in CMU.items():
    syl = sum(1 for p in phones if p[-1].isdigit())
    print(f"{w:<10} syllables={syl} phones={phones}")`,
        language: "python",
        expectedOutput: `cake       syllables=1 phones=['K', 'EY1', 'K']
language   syllables=2 phones=['L', 'AE1', 'NG', 'G', 'W', 'AH0', 'JH']
computer   syllables=3 phones=['K', 'AH0', 'M', 'P', 'Y', 'UW1', 'T', 'ER0']`,
        keyTakeaway: "Phonetic dictionaries bypass English spelling irregularities like silent 'e'."
      }
    }
  ],
  "u1-10": [
    {
      level: 1,
      title: "WordNet Synsets, Hypernyms & Path Similarity Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher navigates WordNet's concept hierarchy (synsets, hypernyms, hyponyms, meronyms, antonyms) and demonstrates Wu-Palmer / path similarity.",
      points: [
        "Explain a **synset** (e.g., `car.n.01`: `{car, auto, automobile}`) vs. a **lemma**.",
        "Trace the hypernym chain upward: `poodle -> dog -> canine -> carnivore -> mammal -> animal -> entity`.",
        "Contrast **IS-A** (hypernym/hyponym) with **PART-OF** (meronym: `wheel` is a meronym of `car`).",
        "Show how `path_similarity(dog, cat)` > `path_similarity(dog, car)` because dog and cat share a deeper Lowest Common Hypernym (`carnivore` / `mammal`)."
      ],
      communicationPrompt: "Explain to your neighbor the difference between a hypernym ('vehicle' for 'car') and a meronym ('engine' for 'car').",
      solution: {
        summary: "WordNet organizes concepts into a semantic graph where IS-A links enable taxonomic distance and similarity scoring.",
        technicalSteps: [
          "Compute shortest path length `d` between two synsets via their Lowest Common Hypernym.",
          "`path_similarity = 1 / (d + 1)`."
        ],
        codeOrWorkedExample: `# Offline taxonomic tree demo
parents = {"poodle": "dog", "dog": "mammal", "cat": "mammal", "mammal": "entity", "car": "entity"}
def lineage(node):
    chain = [node]
    while node in parents:
        node = parents[node]
        chain.append(node)
    return chain

print("dog lineage:", " -> ".join(lineage("dog")))
print("cat lineage:", " -> ".join(lineage("cat")))`,
        language: "python",
        expectedOutput: `dog lineage: dog -> mammal -> entity
cat lineage: cat -> mammal -> entity`,
        keyTakeaway: "Shared ancestors (Lowest Common Hypernyms) quantify semantic relatedness."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Lowest Common Hypernym (LCH) Finder",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a Python function to find the Lowest Common Hypernym of any two concepts and compute `1 / (dist + 1)`.",
      points: [
        "Use the class taxonomy dictionary mapping child -> parent.",
        "Write `lch_similarity(a, b)` that finds the first common ancestor in `lineage(a)` and `lineage(b)`.",
        "Pairs test `(dog, cat)` vs `(dog, car)` and verify the exact numeric scores.",
        "Discuss why `dog` and `whale` are closer in WordNet (`mammal`) than `whale` and `shark` (`chordate`)."
      ],
      communicationPrompt: "Tell your partner why biological taxonomy in WordNet sometimes differs from everyday intuition (e.g., whale vs. shark).",
      solution: {
        summary: "Finding the deepest shared ancestor in two hypernym chains gives exact graph distance `d = depth_a + depth_b`.",
        technicalSteps: [
          "Build `ancestors_a = lineage(a)` and `ancestors_b = lineage(b)`.",
          "Find the first node in `ancestors_a` that appears in `ancestors_b`.",
          "Compute `dist = ancestors_a.index(lch) + ancestors_b.index(lch)` and `sim = 1 / (dist + 1)`."
        ],
        codeOrWorkedExample: `parents = {"dog": "mammal", "cat": "mammal", "mammal": "animal", "car": "vehicle", "vehicle": "entity", "animal": "entity"}
def lineage(x):
    res = [x]
    while x in parents:
        x = parents[x]
        res.append(x)
    return res

def path_sim(a, b):
    la, lb = lineage(a), lineage(b)
    for i, node in enumerate(la):
        if node in lb:
            d = i + lb.index(node)
            return node, 1 / (d + 1)

print("dog vs cat:", path_sim("dog", "cat"))
print("dog vs car:", path_sim("dog", "car"))`,
        language: "python",
        expectedOutput: `dog vs cat: ('mammal', 0.3333333333333333)
dog vs car: ('entity', 0.2)`,
        keyTakeaway: "Lower common hypernyms yield shorter paths and higher semantic similarity scores."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Query Expansion Using Synonyms & Hyponyms",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs simulate search query expansion using WordNet synsets/hyponyms and debate precision vs. recall trade-offs.",
      points: [
        "Suppose a user searches `'vehicle repair'` but documents mention `'car maintenance'` or `'truck service'`.",
        "Build a tiny synset+hyponym expansion map for `'vehicle'` -> `{'car', 'truck', 'bus', 'auto'}`.",
        "Expand the query and test matching against 3 sample documents.",
        "Discuss in pairs: What happens if you expand too broadly (e.g., to `'entity'`)?"
      ],
      communicationPrompt: "Explain the precision-vs-recall trade-off of WordNet query expansion to another pair in 30 seconds.",
      solution: {
        summary: "Expanding queries with direct hyponyms and synonyms boosts recall, while expanding too high up the hypernym tree destroys precision.",
        technicalSteps: [
          "Map query terms to their synset lemmas + direct hyponyms.",
          "Match documents containing any expanded term."
        ],
        codeOrWorkedExample: `expand = {"vehicle": {"vehicle", "car", "auto", "truck"}, "repair": {"repair", "fix", "maintenance"}}
docs = ["Best car maintenance tips", "Python string slicing guide", "Heavy truck repair shop"]
query_terms = expand["vehicle"] | expand["repair"]
matches = [d for d in docs if set(d.lower().split()) & query_terms]
print("Matched docs:", matches)`,
        language: "python",
        expectedOutput: `Matched docs: ['Best car maintenance tips', 'Heavy truck repair shop']`,
        keyTakeaway: "Controlled WordNet expansion bridges vocabulary mismatch without drifting off-topic."
      }
    },
    {
      level: 4,
      title: "WordNet Limitations & Modern Slang Audit",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students audit 5 modern tech/slang words absent from classic WordNet and propose how they would attach them to existing synsets.",
      points: [
        "List 5 modern terms (e.g., `chatbot`, `podcast`, `selfie`, `microservice`, `deepfake`).",
        "For each term, write its nearest WordNet-style hypernym (e.g., `selfie -> photograph.n.01`) and 1 meronym or antonym if applicable.",
        "Write a 2-sentence explanation of why static manual lexicons lag behind language evolution.",
        "Compare your hypernym choices with a classmate."
      ],
      communicationPrompt: "Explain to a peer how static WordNet complements (rather than replaces) contextual word embeddings.",
      solution: {
        summary: "Manually curated WordNet provides crisp, explainable IS-A/PART-OF relations, while neural embeddings cover emerging slang and neologisms.",
        technicalSteps: [
          "Map each neologism to a parent synset, definition gloss, and part of speech."
        ],
        codeOrWorkedExample: `modern_entries = {
    "podcast": {"pos": "n", "hypernym": "broadcast.n.02", "gloss": "episodic digital audio series"},
    "selfie": {"pos": "n", "hypernym": "photograph.n.01", "gloss": "self-portrait photo taken with a smartphone"},
    "deepfake": {"pos": "n", "hypernym": "forgery.n.01", "gloss": "synthetically altered media using AI"}
}
for term, info in modern_entries.items():
    print(f"{term} ({info['pos']}) IS-A {info['hypernym']}: {info['gloss']}")`,
        language: "python",
        expectedOutput: `podcast (n) IS-A broadcast.n.02: episodic digital audio series
selfie (n) IS-A photograph.n.01: self-portrait photo taken with a smartphone
deepfake (n) IS-A forgery.n.01: synthetically altered media using AI`,
        keyTakeaway: "Combining curated ontologies with corpus-driven models gives both precision and fresh vocabulary coverage."
      }
    }
  ]
};
