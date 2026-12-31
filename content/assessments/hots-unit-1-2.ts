import type { HotsScenarioQuestion } from '@/types/nlp';

export const hotsUnit1And2: HotsScenarioQuestion[] = [
  // ===================== UNIT 1 (10 HOTS QUESTIONS) =====================
  {
    id: 'hots-u1-01',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Multi-Layer Ambiguity in a Campus Helpdesk Chatbot',
    scenario:
      'A university deploys a keyword-matching chatbot for student queries. On Day 1, it misroutes three messages: (A) "I saw the dean with the binoculars", (B) "Can you waive my late fee?", and (C) "My hostel Wi-Fi is not slow—it is completely dead!"',
    question:
      'Diagnose the exact linguistic layer where each message fails, explain why a simple bag-of-words counter misclassifies (C), and design a 3-stage preprocessing + rule pipeline to handle all three reliably.',
    evaluationScheme: [
      {
        component: 'Linguistic Layer Diagnosis (A, B, C)',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Correctly maps (A) Syntactic/PP-attachment, (B) Pragmatic (indirect request vs literal ability), (C) Discourse/Negation + Sarcasm.',
        highScoreTip: 'Name the exact layer + underline the ambiguous span in 1 line each; avoid long essays here.'
      },
      {
        component: '3-Stage Pipeline Design & Negation Scope',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Shows Tokenization -> Negation-Scope Tagging -> Intent/Polarity Routing with explicit handling of "not slow".',
        highScoreTip: 'Draw a quick 3-box IPO flow; diagrams + concrete token trace earn full 4/4 marks quickly.'
      },
      {
        component: 'Limitation & Production Fallback',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Identifies where surface rules break (world knowledge in PP-attachment) and proposes confidence-based CLARIFY fallback.',
        highScoreTip: 'Give 1 concrete fallback prompt for (A) to show practical engineering judgment.'
      }
    ],
    timeManagementPlan: '0–3 min: Map A/B/C to linguistic layers | 3–8 min: Draw & trace 3-stage pipeline (highest marks: 4/10) | 8–12 min: State limitations + CLARIFY fallback.',
    examinerPitfalls: [
      'Confusing semantic ambiguity ("bank") with syntactic PP-attachment ("with the binoculars").',
      'Writing generic definitions of NLP instead of analyzing the three given messages.'
    ],
    modelAnswerOutline: [
      '(A) Syntactic PP-attachment ambiguity: "with the binoculars" attaches to VP ("saw") or NP ("dean").',
      '(B) Pragmatic ambiguity: surface yes/no question functions as a polite fee-waiver request.',
      '(C) Negation + contrast ("not slow—it is completely dead"): keyword counter sees "slow" or misses negation scope.',
      'Pipeline: Sentence/clause split -> Negation scope window (`not_X`) -> Intent classifier with CLARIFY fallback on low confidence.'
    ]
  },
  {
    id: 'hots-u1-02',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Evaluating Lexical Diversity Bias Across Unequal Corpora',
    scenario:
      'An ed-tech team compares vocabulary richness of two textbooks: Book X (800-word summary, 320 unique types) and Book Y (80,000-word textbook, 6,400 unique types). The team concludes Book X has 5x richer vocabulary because TTR(X) = 0.40 vs TTR(Y) = 0.08.',
    question:
      'Critique the statistical flaw in the team’s conclusion using Zipf’s Law and token growth dynamics, and propose an unbiased evaluation protocol with Python pseudocode.',
    evaluationScheme: [
      {
        component: 'Critique of Raw Type-Token Ratio (TTR)',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains Heap’s/Zipf’s effect: function words repeat heavily as N grows, causing TTR = V/N to decay monotonically with length.',
        highScoreTip: 'State the exact formula TTR = |types| / |tokens| and cite function-word repetition ("the", "of", "and").'
      },
      {
        component: 'Unbiased Equal-Window Protocol',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Proposes fixed-size random/moving window sampling (e.g., 500-token chunks averaged across Book Y) or MATTR.',
        highScoreTip: 'Write a 6-line Python `moving_ttr(tokens, window=500)` snippet—examiners reward exact slicing logic.'
      },
      {
        component: 'Punctuation & Case-Folding Controls',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes that tokens must be lowercased and stripped of punctuation before counting types.',
        highScoreTip: 'Give 1 quick example: "The" vs "the" inflating unique types.'
      }
    ],
    timeManagementPlan: '0–4 min: Explain TTR length-decay flaw | 4–9 min: Write equal-window / MATTR protocol + code | 9–12 min: Add normalization controls.',
    examinerPitfalls: [
      'Agreeing with the team that 0.40 > 0.08 proves Book X is richer.',
      'Forgetting to mention averaging across multiple windows of Book Y.'
    ],
    modelAnswerOutline: [
      'Raw TTR is length-sensitive: as N increases from 800 to 80,000, closed-class function words repeat, depressing V/N.',
      'Protocol: Normalize case + filter `.isalpha()`, then sample multiple fixed-size 500-token windows from Book Y and compute mean TTR (MATTR).',
      'Compare Book X (500-token slice) vs Book Y mean 500-token TTR fairly.'
    ]
  },
  {
    id: 'hots-u1-03',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Designing a Noise-Tolerant Token Auditor for Social Media',
    scenario:
      'A retail brand ingests live product tweets containing acronyms ("AI", "USB"), prices ("₹1,499"), hashtags ("#BestDeal!"), contractions ("don’t"), and alphanumeric model IDs ("X200"). Naive `.isalpha()` drops half the useful entities, while `.lower()` first destroys acronym detection.',
    question:
      'Design a Python token-auditing pipeline that preserves acronyms, extracts clean hashtags/prices, and avoids case-folding deduplication bugs. Justify the exact order of operations.',
    evaluationScheme: [
      {
        component: 'Ordering Justification (Case Before Folding)',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains why `.isupper()` and `.istitle()` must run BEFORE `.lower()`, otherwise acronyms merge with normal words.',
        highScoreTip: 'Use a 2-line contrast: "US" vs "us" after `.lower()`.'
      },
      {
        component: 'Mutually Exclusive Classification Logic',
        marks: 5,
        recommendedMinutes: 8,
        examinerExpectation: 'Provides clean ordered `if/elif/else` or regex branches for Price/Number, Acronym, Hashtag, Contraction, Alpha.',
        highScoreTip: 'Focus most time here (50% of marks): write clean, bug-free Python with `re.compile` or ordered predicates.'
      },
      {
        component: 'False-Positive Edge Case Audit',
        marks: 2,
        recommendedMinutes: 4,
        examinerExpectation: 'Identifies at least 2 traps (e.g., single-letter "I" flagged as acronym; "king" flagged by naive `.endswith("ing")`).',
        highScoreTip: 'Show the `len(w) > 1` guard for acronyms.'
      }
    ],
    timeManagementPlan: '0–3 min: Justify stage ordering | 3–11 min: Write ordered classifier (5 marks!) | 11–15 min: Document 2 edge-case guards.',
    examinerPitfalls: [
      'Calling `.lower()` on the raw string at line 1 and then checking `.isupper()`.',
      'Using overlapping `if` blocks instead of `if/elif/else`, causing double counting.'
    ],
    modelAnswerOutline: [
      'Stage 1: Tokenize preserving punctuation/symbols (`re.findall`).',
      'Stage 2: Classify in strict priority: Currency (`₹\\d+`) -> Hashtag (`#\\w+`) -> Acronym (`w.isupper() and len(w) > 1`) -> Alnum ID -> Clean Alpha (lowercased for vocab).',
      'Edge-case guards: `len(w) > 1` excludes pronoun "I" from acronyms.'
    ]
  },
  {
    id: 'hots-u1-04',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Debugging Mutability & Slicing Bugs in a Context-Window Masker',
    scenario:
      'A junior developer writes a masked-language-model data generator: `def mask(tokens, i): w = tokens.sort(); tokens[i] = "[MASK]"; return tokens[i-2:i+3]`. In production, the training corpus gets scrambled, `[MASK]` persists permanently in the original list, and index `i=0` returns `[]`.',
    question:
      'Analyze all three bugs in the developer’s code (in-place mutation, alias corruption, half-open slicing at boundaries) and write a corrected, side-effect-free implementation.',
    evaluationScheme: [
      {
        component: 'Root-Cause Diagnosis of 3 Bugs',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Pinpoints: (1) `.sort()` mutates `tokens` in-place & returns `None`, (2) `tokens[i] = "[MASK]"` mutates caller list, (3) `i-2` becomes negative `-2` at `i=0`, producing empty slice.',
        highScoreTip: 'Number the 3 bugs clearly (1, 2, 3) so the examiner can tick off each mark immediately.'
      },
      {
        component: 'Side-Effect-Free Corrected Code',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Uses `max(0, i-w)` and `tokens[max(0,i-w):i] + ["[MASK]"] + tokens[i+1:i+w+1]` without mutating `tokens`.',
        highScoreTip: 'Include a 1-line `assert` or print showing `tokens` remains unchanged.'
      },
      {
        component: 'Boundary Verification (i=0 and i=n-1)',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Traces exact output for `i=0` and `i=len(tokens)-1`.',
        highScoreTip: 'Show a 2-line trace on `["The", "cat", "sat"]`.'
      }
    ],
    timeManagementPlan: '0–4 min: Diagnose all 3 bugs | 4–9 min: Write pure slicing fix | 9–12 min: Trace boundary indices `0` and `n-1`.',
    examinerPitfalls: [
      'Missing why `tokens[-2:3]` returns `[]` in Python when `i=0` (negative start > positive end).',
      'Using `copy = tokens` (alias!) instead of slicing or `list(tokens)`.'
    ],
    modelAnswerOutline: [
      'Bug 1: `tokens.sort()` destroys word order and returns `None`. Bug 2: Direct index assignment mutates caller list. Bug 3: `i-2` wraps negatively at `i=0`.',
      'Fix: `left = tokens[max(0, i-w):i]`, `right = tokens[i+1:i+w+1]`, return `left + ["[MASK]"] + right`.',
      'Trace at `i=0` on `["The", "cat", "sat"]` with `w=2` -> `["[MASK]", "cat", "sat"]`.'
    ]
  },
  {
    id: 'hots-u1-05',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'PMI vs. Raw Bigram Frequency for Medical Collocations',
    scenario:
      'A clinical NLP team extracts top bigrams from 10,000 discharge summaries using raw frequency. The top 3 results are `("of", "the")`, `("in", "the")`, and `("patient", "was")`. Meanwhile, a rare typo pair `("xxyy", "zzww")` occurring once gets the highest PMI score.',
    question:
      'Evaluate why both raw frequency and unthresholded PMI fail in this clinical corpus, and formulate a mathematically sound collocation-scoring pipeline.',
    evaluationScheme: [
      {
        component: 'Why Raw Frequency & Raw PMI Both Fail',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains stopword dominance in raw frequency AND low-count inflation (`1 / (1*1) * N`) in unthresholded PMI.',
        highScoreTip: 'Write the PMI formula $\\log_2 \\frac{P(w_1,w_2)}{P(w_1)P(w_2)}$ and plug in `c=1, c1=1, c2=1` to prove the inflation!'
      },
      {
        component: 'Refined Collocation Pipeline',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Combines: (1) stopword/punctuation filtering, (2) minimum frequency threshold (`c >= 5`), (3) PMI or Log-Likelihood Ratio ranking.',
        highScoreTip: 'Mention `nltk.BigramAssocMeasures.pmi` + `apply_freq_filter(5)` or pure-Python `Counter`.'
      },
      {
        component: 'Clinical Impact Example',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Gives a realistic medical collocation (`"chest pain"`, `"blood pressure"`) surfaced after filtering.',
        highScoreTip: 'Contrast one junk pair vs one valid clinical collocation.'
      }
    ],
    timeManagementPlan: '0–4 min: Prove both failure modes with PMI math | 4–9 min: Design filtered PMI pipeline | 9–12 min: Verify with clinical example.',
    examinerPitfalls: [
      'Stating PMI is "always better" without mentioning its rare-word bias.',
      'Forgetting that `P(w1, w2)` requires dividing by total bigrams (or `N`).'
    ],
    modelAnswerOutline: [
      'Raw frequency surfaces closed-class stopwords; unthresholded PMI gives $\\log_2 N$ to hapax legomena.',
      'Solution: Filter out bigrams with stopwords, enforce `min_freq >= 5`, then rank by PMI (or $t$-score / Likelihood Ratio).',
      'Result surfaces high-value medical bigrams like `"myocardial infarction"` and `"blood pressure"`.'
    ]
  },
  {
    id: 'hots-u1-06',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Evaluating Corpus Selection & Cross-Genre Bias',
    scenario:
      'A startup trains a customer-support autocomplete model exclusively on Project Gutenberg 19th-century novels (`austen-emma.txt`, `melville-moby_dick.txt`) because they are free in NLTK. In live testing, the model suggests archaic phrases ("pray tell", "thou") and misses modern terms ("refund", "OTP").',
    question:
      'Evaluate the domain mismatch using corpus profiling metrics (word length, sentence length, lexical diversity, register) and design a balanced custom corpus strategy using `PlaintextCorpusReader`.',
    evaluationScheme: [
      {
        component: 'Domain & Register Mismatch Analysis',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Contrasts 19th-century literary prose (long sentences, archaic vocabulary, narrative register) vs modern support chat (short turns, domain jargon).',
        highScoreTip: 'Compare 3 measurable metrics: `avg_sent_len`, `avg_word_len`, and OOV rate.'
      },
      {
        component: 'Custom Corpus Architecture (`PlaintextCorpusReader`)',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Designs directory layout (`support/billing/*.txt`, `support/tech/*.txt`) and loads via `PlaintextCorpusReader(root, r".*\\.txt")` with UTF-8.',
        highScoreTip: 'Include exact folder structure + 3-line Python loader.'
      },
      {
        component: 'Train/Test Split & Leakage Prevention',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes splitting by ticket/session ID rather than random sentences to avoid data leakage.',
        highScoreTip: 'One crisp sentence on session-level splitting earns full 2/2.'
      }
    ],
    timeManagementPlan: '0–4 min: Analyze domain mismatch metrics | 4–9 min: Design `PlaintextCorpusReader` layout | 9–12 min: Add leakage prevention.',
    examinerPitfalls: [
      'Saying Gutenberg is "too small" instead of diagnosing *register/temporal domain mismatch*.',
      'Forgetting `encoding="utf-8"` for modern chat data containing emojis/symbols.'
    ],
    modelAnswerOutline: [
      'Gutenberg reflects 19th-century literary register (high `avg_sent_len`, archaic lemmas), causing high OOV on modern support tickets.',
      'Organize domain tickets into `corpus_root/<category>/<ticket_id>.txt` and load with `PlaintextCorpusReader`.',
      'Profile with Brown-style genre balancing and split by ticket ID.'
    ]
  },
  {
    id: 'hots-u1-07',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'ConditionalFreqDist for Genre Stylometry & Bigram Loops',
    scenario:
      'An editorial analytics tool builds a `ConditionalFreqDist` over `(genre, modal_verb)` pairs from the Brown Corpus, and a separate bigram `CFD` for text generation. However, the generator gets stuck repeating `"in the world in the world..."` forever, and raw modal counts mislead because `news` has 3x more words than `humor`.',
    question:
      'Analyze both issues mathematically and programmatically: (1) how to normalize `CFD` counts across unequal genres, and (2) why greedy `.max()` creates infinite loops and how to fix it.',
    evaluationScheme: [
      {
        component: 'Conditional Probability Normalization',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Shows $P(w \\mid g) = \\frac{\\text{cfd}[g][w]}{\\sum_{v} \\text{cfd}[g][v]}$ (i.e., `cfd[genre].freq(word)`) rather than raw `cfd[genre][word]`.',
        highScoreTip: 'Write the exact formula + `cfd[g].freq(w)` or per-1,000-words scaling.'
      },
      {
        component: 'Greedy Cycle Diagnosis & Probabilistic Fix',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains deterministic transition `w -> cfd[w].max()` forms a directed cycle; fixes via weighted sampling (`random.choices`) or trigram context.',
        highScoreTip: 'Trace the cycle `"in" -> "the" -> "world" -> "in"` in 1 line, then show `random.choices`.'
      },
      {
        component: 'Tabulation Output Design',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Shows `cfd.tabulate(conditions=..., samples=...)` for clean comparison.',
        highScoreTip: 'Mention `samples=["can", "could", "may", "might", "must", "will"]`.'
      }
    ],
    timeManagementPlan: '0–4 min: Derive conditional probability normalization | 4–9 min: Diagnose cycle + write sampling fix | 9–12 min: Add `tabulate` specification.',
    examinerPitfalls: [
      'Dividing by total corpus words instead of `sum(cfd[genre].values())` (genre-specific total).',
      'Suggesting "increase corpus size" to fix greedy loops (cycles still happen in huge corpora!).'
    ],
    modelAnswerOutline: [
      'Normalize by genre size: `P(modal | genre) = cfd[genre][modal] / cfd[genre].N()`.',
      'Greedy `.max()` is deterministic: any high-frequency bigram loop repeats forever. Fix with `random.choices(keys, weights)` or higher-order n-grams.'
    ]
  },
  {
    id: 'hots-u1-08',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'WordNet WSD & Taxonomic Similarity Anomaly',
    scenario:
      'In a biology Q&A system using WordNet `path_similarity`, `"whale"` scores closer to `"elephant"` than to `"shark"`, and Simplified Lesk fails to disambiguate `"He sat on the bank"` when the dictionary gloss for `bank.n.01` says `"sloping land beside a body of water"` (zero exact word overlap with `"sat on"`).',
    question:
      'Evaluate (1) why WordNet ranks `whale–elephant` higher than `whale–shark`, and (2) why Simplified Lesk fails on zero-overlap contexts, proposing two concrete improvements.',
    evaluationScheme: [
      {
        component: 'Taxonomic Hypernym Explanation',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Traces IS-A hierarchy: `whale` and `elephant` share deeper LCH `placental_mammal` / `mammal`, whereas `whale` and `shark` only meet at `vertebrate`/`chordate`.',
        highScoreTip: 'Draw a quick 4-node hypernym tree showing LCH depth!'
      },
      {
        component: 'Lesk Zero-Overlap Diagnosis',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains exact-token brittleness: `"sat"` does not match `"sloping"`, `"land"`, or `"water"`, yielding 0 overlap.',
        highScoreTip: 'Contrast surface string matching vs semantic/hypernym expansion.'
      },
      {
        component: 'Two Concrete Improvements',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Proposes (1) Extended Lesk (include glosses of hypernyms/hyponyms/examples) and (2) Most-Frequent-Sense (MFS) fallback (`synsets[0]`).',
        highScoreTip: 'Mention `synset.examples()` + hypernym gloss expansion + MFS tie-breaker.'
      }
    ],
    timeManagementPlan: '0–3 min: Sketch LCH tree | 3–7 min: Diagnose Lesk zero-overlap | 7–12 min: Detail Extended Lesk + MFS fallback.',
    examinerPitfalls: [
      'Claiming WordNet is "wrong" about whales—WordNet encodes biological IS-A taxonomy, not habitat similarity.',
      'Forgetting MFS fallback when overlap is 0.'
    ],
    modelAnswerOutline: [
      'Whale and elephant share `mammal` as LCH (short path), while whale and shark meet higher at `chordate`.',
      'Simplified Lesk relies on exact lexical overlap; Extended Lesk adds hypernym/hyponym glosses and example sentences, backed by MFS fallback.'
    ]
  },
  {
    id: 'hots-u1-09',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Unicode Mojibake, Indic Combining Marks & Normalization Traps',
    scenario:
      'A multilingual Indian college portal reads student feedback saved on Windows in `cp1252` using `latin-1`, turning `"Café — ₹500"` into garbled symbols, and computes `len("नमस्ते") == 6` while expecting 3 syllables. Additionally, search fails to match `"ﬁle"` (ligature) with `"file"`.',
    question:
      'Diagnose all three Unicode issues (encoding mismatch, combining marks vs graphemes, compatibility ligatures) and write a defensive Python ingestion + normalization function.',
    evaluationScheme: [
      {
        component: 'Diagnosis of 3 Unicode Failures',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains: (1) UTF-8/CP1252 vs Latin-1 byte-table mismatch (mojibake), (2) Devanagari virama `्` (`Mn`) & vowel sign `े` (`Mc`) are separate code points, (3) `ﬁ` (`U+FB01`) needs `NFKC`.',
        highScoreTip: 'Explicitly mention `unicodedata.normalize("NFKC", text)` and `Mn`/`Mc` categories.'
      },
      {
        component: 'Defensive Ingestion & Normalization Code',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Tries `utf-8` then `cp1252` with `errors="replace"` fallback, then applies `NFKC`.',
        highScoreTip: 'Keep the decoder function clean (6–8 lines) and show `NFKC` collapsing `"ﬁle"` -> `"file"`.'
      },
      {
        component: 'Tokenizer Safety for Indic Scripts',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Warns that `\\w+` or naive character splitting can detach combining marks (`Mn`/`Mc`) from base consonants.',
        highScoreTip: 'Mention keeping combining marks attached to base letters.'
      }
    ],
    timeManagementPlan: '0–4 min: Diagnose all 3 Unicode issues | 4–9 min: Write safe decoder + NFKC | 9–12 min: Note Indic combining-mark safety.',
    examinerPitfalls: [
      'Recommending `NFC` instead of `NFKC` (`NFC` does NOT decompose ligature `ﬁ` into `f`+`i`!).',
      'Using `errors="ignore"` which silently drops corrupt characters.'
    ],
    modelAnswerOutline: [
      'Mojibake comes from decoding bytes with the wrong encoding; Indic `len()` counts code points including `Mn`/`Mc` combining marks; `ﬁ` is a compatibility ligature.',
      'Fix: Try `utf-8`, fallback `cp1252`, apply `unicodedata.normalize("NFKC", s)`.'
    ]
  },
  {
    id: 'hots-u1-10',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'End-to-End Regex Tokenizer, PII Redactor & Sentence Segmenter',
    scenario:
      'A healthcare intake pipeline must process raw clinical notes like: `"Dr. Rao saw patient rao@hosp.org on 15/08/2026. BP was 120/80; bill ₹1,250.50!"` Naive `split(".")` breaks `"Dr. Rao"` and `"₹1,250.50"`, while naive `\\d+` redaction corrupts the date and BP reading.',
    question:
      'Design an ordered, lossless regex + segmentation pipeline that (1) redacts ONLY email PII, (2) segments sentences without breaking `"Dr."` or decimals, and (3) tokenizes preserving `"₹1,250.50"` and `"15/08/2026"`.',
    evaluationScheme: [
      {
        component: 'Ordered PII Redaction (No Collateral Damage)',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Redacts email (`[\\w.+-]+@[\\w-]+\\.[\\w.-]+`) first without touching dates (`15/08/2026`) or BP (`120/80`).',
        highScoreTip: 'State the rule: redact specific PII patterns before general numeric rules.'
      },
      {
        component: 'Abbreviation- & Decimal-Safe Sentence Splitter',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Handles title abbreviations (`Dr.`, `Mr.`) and decimal points (`1,250.50`) so only true sentence boundaries split.',
        highScoreTip: 'Show abbreviation set check + lookahead capitalization or regex negative lookbehind.'
      },
      {
        component: 'Priority-Ordered `re.VERBOSE` Tokenizer + Coverage Check',
        marks: 4,
        recommendedMinutes: 7,
        examinerExpectation: 'Orders Date (`\\d{2}/\\d{2}/\\d{4}`) & Currency (`₹[\\d,]+(?:\\.\\d+)?`) & Ratio (`\\d+/\\d+`) BEFORE `\\w+` and `[^\\w\\s]`, plus coverage assertion.',
        highScoreTip: 'Include `assert "".join(toks) == re.sub(r"\\s+", "", text)`—examiners love verifiable invariants!'
      }
    ],
    timeManagementPlan: '0–4 min: Email redaction | 4–8 min: Safe sentence splitter | 8–15 min: Priority-ordered `re.VERBOSE` tokenizer + coverage check.',
    examinerPitfalls: [
      'Putting `\\w+` before Date/Currency in `re.VERBOSE`, which splits `15/08/2026` into 5 tokens.',
      'Forgetting `[^\\w\\s]` fallback, causing punctuation to disappear.'
    ],
    modelAnswerOutline: [
      'Step 1: Redact emails with `[EMAIL]`.',
      'Step 2: Segment sentences skipping `TITLE_ABBR` (`Dr.`) and digits around `.`.',
      'Step 3: Tokenize with priority-ordered `re.VERBOSE` (Date | Currency | Ratio | Word | Punct) and verify 100% non-space character coverage.'
    ]
  },

  // ===================== UNIT 2 (10 HOTS QUESTIONS) =====================
  {
    id: 'hots-u2-01',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Diagnosing OOV Collapse in a Unigram & Bigram POS Tagger',
    scenario:
      'A newsroom builds a sequential backoff POS tagger: `UnigramTagger` backed off to `DefaultTagger("NN")`. On unseen words like `"automated"`, `"running"`, and `"quickly"`, accuracy drops sharply because everything defaults to `"NN"` (Noun).',
    question:
      'Analyze why `UnigramTagger` fails on unseen inflected words and design a 4-tier backoff chain (`RegexpTagger` + `N-gram` + `DefaultTagger`) with exact regex patterns and ordering justification.',
    evaluationScheme: [
      {
        component: 'OOV & DefaultTagger Bottleneck Analysis',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains that `UnigramTagger` is a pure lexical lookup table; any OOV word returns `None` and falls straight to `NN`.',
        highScoreTip: 'Cite `"quickly"` (RB) and `"running"` (VBG) being misclassified as `NN`.'
      },
      {
        component: '4-Tier Backoff Architecture & Regex Rules',
        marks: 5,
        recommendedMinutes: 6,
        examinerExpectation: 'Correct chain: `Trigram -> Bigram -> Unigram -> RegexpTagger -> DefaultTagger("NN")`, with morphological regexes (`ing$ -> VBG`, `ed$ -> VBD`, `ly$ -> RB`, `s$ -> NNS`).',
        highScoreTip: 'Put the `RegexpTagger` BEFORE `DefaultTagger` (not before `UnigramTagger`!) and explain why.'
      },
      {
        component: 'Context vs Morphology Trade-off',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes that `"building"` can be `NN` or `VBG`, so `Unigram`/`Bigram` must run before `RegexpTagger`.',
        highScoreTip: 'One crisp ambiguous word example (`"building"` or `"booking"`) secures full marks.'
      }
    ],
    timeManagementPlan: '0–3 min: Explain OOV collapse | 3–9 min: Design 4-tier backoff + regexes (5 marks!) | 9–12 min: Justify ordering with `"building"`.',
    examinerPitfalls: [
      'Putting `RegexpTagger` at the top of the chain (overriding known corpus words!).',
      'Forgetting `DefaultTagger("NN")` at the bottom, leaving `None` tags.'
    ],
    modelAnswerOutline: [
      'UnigramTagger has 0% recall on OOV words; `DefaultTagger("NN")` mislabels OOV verbs/adverbs.',
      'Chain: `BigramTagger(train, backoff=UnigramTagger(train, backoff=RegexpTagger(patterns, backoff=DefaultTagger("NN"))))`.',
      'RegexpTagger catches `-ing`, `-ed`, `-ly`, `-s`, and `^[0-9]+$` (`CD`) before defaulting to `NN`.'
    ]
  },
  {
    id: 'hots-u2-02',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Evaluating N-Gram Tagger Sparsity vs. Context Window Trade-Off',
    scenario:
      'An engineer trains a standalone `TrigramTagger` (with no backoff) on 10,000 Brown Corpus sentences and gets 98% accuracy on the training set, but only 18% accuracy on the test set (80% of tokens tagged `None`).',
    question:
      'Evaluate why standalone `TrigramTagger` suffers catastrophic sparsity on unseen text, contrast its bias-variance profile with `UnigramTagger`, and show how backoff + `cutoff` resolves it.',
    evaluationScheme: [
      {
        component: 'Combinatorial Sparsity Explanation',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains that a TrigramTagger conditions on `(prev_tag2, prev_tag1, word)`; if that exact 3-tuple wasn’t seen in training, it emits `None`—cascading into subsequent trigrams!',
        highScoreTip: 'Mention the **cascading None effect**: one `None` tag breaks the next two trigrams!'
      },
      {
        component: 'Training vs Test Gap (Overfitting) Analysis',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains 98% train vs 18% test = severe high-variance / memorization of rare `(t-2, t-1, w)` contexts.',
        highScoreTip: 'Contrast Unigram (low variance, misses context) vs Trigram (high variance, sparse).'
      },
      {
        component: 'Backoff + Cutoff Solution',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Chains `Trigram -> Bigram -> Unigram -> Default("NN")` and uses `cutoff=2` to prune noisy singleton contexts.',
        highScoreTip: 'Explain `cutoff` in 1 line: ignores rare contexts seen only once.'
      }
    ],
    timeManagementPlan: '0–4 min: Explain sparsity & cascading `None` | 4–8 min: Contrast train/test overfitting | 8–12 min: Specify backoff + `cutoff`.',
    examinerPitfalls: [
      'Saying "TrigramTagger is worse than UnigramTagger"—when backed off properly, Trigram outperforms Unigram!',
      'Missing the cascading `None` propagation in sequential taggers.'
    ],
    modelAnswerOutline: [
      'Standalone TrigramTagger requires exact `(tag_{i-2}, tag_{i-1}, word_i)` match; one unseen word produces `None`, poisoning the next 2 context windows.',
      'Chained backoff (`t3 -> t2 -> t1 -> t0`) preserves high precision when context matches and falls back gracefully when sparse.'
    ]
  },
  {
    id: 'hots-u2-03',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Designing a Brill Transformation-Based Tagging Rule Learner',
    scenario:
      'A domain-specific corpus has a recurring error: after `UnigramTagger` assigns `"TO"` to `"to"`, modal-like verbs following `"to"` (e.g., `"to race"`, `"to book"`) are still tagged `"NN"` instead of `"VB"`, because `"race"` and `"book"` are nouns more often than verbs.',
    question:
      'Explain how Brill Transformation-Based Tagging (TBL) fixes this without probability tables, write the exact Brill rule template + learned rule, and trace one training iteration.',
    evaluationScheme: [
      {
        component: 'TBL Paradigm vs Probabilistic Tagging',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains TBL starts with an initial tagger (Unigram) and iteratively learns human-readable error-correcting rules ranked by net error reduction.',
        highScoreTip: 'Formula: `Net_Gain = Errors_Fixed - Errors_Introduced`.'
      },
      {
        component: 'Exact Rule Template & Learned Rule',
        marks: 4,
        recommendedMinutes: 6,
        examinerExpectation: 'Writes template `Tag: X -> Y if prev_tag == Z` and specific rule `NN -> VB if prev_tag == TO`.',
        highScoreTip: 'Show the before/after trace on `"want/VBP to/TO book/NN -> book/VB"`.'
      },
      {
        component: 'Convergence & Stopping Criterion',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains greedy selection per iteration and stopping when `Net_Gain < min_gain` or max rules reached.',
        highScoreTip: 'Note one pros/cons point: interpretable & compact rules, but slower training.'
      }
    ],
    timeManagementPlan: '0–4 min: TBL paradigm + Net_Gain formula | 4–10 min: Rule template + trace | 10–15 min: Stopping criterion & trade-offs.',
    examinerPitfalls: [
      'Describing HMM/Viterbi instead of rule-based Brill TBL.',
      'Forgetting that a Brill rule can *introduce* new errors, so net gain must subtract them.'
    ],
    modelAnswerOutline: [
      'TBL applies an initial Unigram tagger, then greedily learns transformation rules `T_old -> T_new if Context` maximizing `fixed - broken`.',
      'Rule: `NN -> VB if prev_tag == TO` fixes `"to/TO book/NN"` -> `"to/TO book/VB"`.',
      'Stops when no rule achieves positive net error reduction above threshold.'
    ]
  },
  {
    id: 'hots-u2-04',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Feature Engineering & Data Leakage in Supervised Word Classification',
    scenario:
      'A student trains a `DecisionTreeClassifier` to classify English words into `POS` or `Gender` using features `{"last_letter": w[-1], "word": w}`. They split the dataset *after* oversampling duplicates, achieving 99% accuracy, but the model scores 52% on new names.',
    question:
      'Analyze two critical flaws here—(1) train/test data leakage from oversampling before splitting, and (2) memorizing `"word"` vs generalizable morphological features—and design a leakage-free 3-way split with rich features.',
    evaluationScheme: [
      {
        component: 'Data Leakage Diagnosis',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains that oversampling before splitting puts identical copies in both train and test, inflating accuracy artificially.',
        highScoreTip: 'State the golden rule: ALWAYS split Train / Dev-Test / Test BEFORE oversampling or fitting.'
      },
      {
        component: 'Generalizable Feature Extractor Design',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Replaces raw `"word"` memorization with suffix1, suffix2, suffix3, prefix1, length, vowel-ending boolean.',
        highScoreTip: 'Write a 6-line `extract_features(w)` returning a dict—clean code gets full marks.'
      },
      {
        component: '3-Way Split (Train / Dev-Test / Test) Rationale',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains why Dev-Test is used for error analysis & feature tuning while Test is touched ONLY once at the end.',
        highScoreTip: 'Explain how tuning directly on Test causes overfitting to the test set.'
      }
    ],
    timeManagementPlan: '0–3 min: Diagnose leakage | 3–8 min: Write `extract_features(w)` | 8–12 min: Justify Train/Dev-Test/Test discipline.',
    examinerPitfalls: [
      'Confusing 2-way split with 3-way split.',
      'Leaving `"word": w` in the feature dict (memorizes training items, zero generalization).'
    ],
    modelAnswerOutline: [
      'Oversampling before splitting leaks duplicates across train/test; raw `"word"` memorizes IDs.',
      'Split first into Train (70%), Dev-Test (15%), Test (15%); tune features on Dev-Test only.',
      'Use `suffix1`, `suffix2`, `prefix1`, `len(w)`, `ends_with_vowel`.'
    ]
  },
  {
    id: 'hots-u2-05',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Accuracy Paradox in Imbalanced Spam / Fraud Classification',
    scenario:
      'An email filter evaluates on 1,000 emails: 970 Ham (negative) and 30 Spam (positive). A dummy classifier that predicts `"Ham"` for every email achieves **97.0% accuracy**. Meanwhile, a Naive Bayes model gets 94.0% accuracy with 28/30 Spam caught and 40 false alarms.',
    question:
      'Compute Precision, Recall, and F1-score for BOTH models, explain why Accuracy is misleading here, and recommend which model to deploy based on F1 and business cost.',
    evaluationScheme: [
      {
        component: 'Confusion Matrix & Metric Calculations',
        marks: 5,
        recommendedMinutes: 6,
        examinerExpectation: 'Dummy: TP=0, FP=0, FN=30 -> P=0, R=0, F1=0. NB: TP=28, FN=2, FP=40 -> P=28/68=0.412, R=28/30=0.933, F1=0.571.',
        highScoreTip: 'Show TP/FP/FN/TN explicitly before plugging into Precision/Recall/F1—step marks are guaranteed!'
      },
      {
        component: 'Accuracy Paradox Critique',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains that when class imbalance is 97:3, predicting the majority class yields 97% accuracy while having 0% recall on the minority class.',
        highScoreTip: 'State clearly: "Accuracy ignores FN cost on minority classes."'
      },
      {
        component: 'Deployment Recommendation',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Recommends NB (or tuning probability threshold to balance FP vs FN), never the 0-recall dummy.',
        highScoreTip: 'Mention threshold tuning to trade Recall for higher Precision.'
      }
    ],
    timeManagementPlan: '0–6 min: Compute TP/FP/FN & Precision/Recall/F1 (5 marks!) | 6–9 min: Explain Accuracy Paradox | 9–12 min: Deployment & threshold note.',
    examinerPitfalls: [
      'Swapping FP and FN in Precision (`TP/(TP+FP)`) vs Recall (`TP/(TP+FN)`).',
      'Failing to compute F1 = `2*P*R / (P+R)`.'
    ],
    modelAnswerOutline: [
      'Dummy: Accuracy=97%, Precision=0, Recall=0, F1=0.',
      'Naive Bayes: TP=28, FN=2, FP=40 -> Precision=41.2%, Recall=93.3%, F1=57.1%.',
      'Deploy NB and tune decision threshold; accuracy is invalid under 97:3 class skew.'
    ]
  },
  {
    id: 'hots-u2-06',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Zero-Probability & Log-Underflow in Naive Bayes Text Classification',
    scenario:
      'A Naive Bayes sentiment classifier trained on 500 reviews sees the unseen word `"stellar"` in a positive test review `"This camera is stellar"`. Because $P(\\text{"stellar"} \\mid \\text{Pos}) = 0$, the product $\\prod P(w_i \\mid c)$ collapses to `0.0` for BOTH Positive and Negative classes. On a 400-word article, probabilities underflow to `0.0` in float64.',
    question:
      'Analyze both mathematical failures (zero-count collapse and floating-point underflow) and derive the Laplace-smoothed log-posterior decision rule.',
    evaluationScheme: [
      {
        component: 'Zero-Count Collapse & Underflow Diagnosis',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Shows multiplicative `0 * anything = 0` wipes out all other evidence, and multiplying 400 small probabilities (`< 1e-3`) underflows IEEE-754 float64.',
        highScoreTip: 'Mention `1e-3 ** 400 == 0.0` in IEEE-754.'
      },
      {
        component: 'Laplace (Add-1) Smoothing Derivation',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Writes $P(w \\mid c) = \\frac{\\text{count}(w, c) + \\alpha}{\\sum_{v} \\text{count}(v, c) + \\alpha |V|}$ with $\\alpha = 1$.',
        highScoreTip: 'Explicitly include $+ \\alpha |V|$ in the denominator so probabilities still sum to 1!'
      },
      {
        component: 'Log-Space Decision Rule',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Converts product to sum: $\\arg\\max_c \\left[ \\log P(c) + \\sum_i \\log P(w_i \\mid c) \\right]$.',
        highScoreTip: 'Note that `log` is monotonically increasing, so argmax is preserved.'
      }
    ],
    timeManagementPlan: '0–3 min: Diagnose zero-count & underflow | 3–8 min: Write Laplace formula (watch denominator!) | 8–12 min: Write log-sum decision rule.',
    examinerPitfalls: [
      'Forgetting `+ |V|` in the Laplace denominator (a classic 2-mark deduction!).',
      'Applying `log` without converting multiplication to addition.'
    ],
    modelAnswerOutline: [
      'Unseen word causes $P(w|c)=0$, zeroing the entire product; long docs underflow float64.',
      'Laplace smoothing: $P(w|c) = (\\text{count}(w,c)+1) / (N_c + |V|)$.',
      'Log-space: $\\hat{c} = \\arg\\max_c (\\log P(c) + \\sum_i \\log P(w_i|c))$.'
    ]
  },
  {
    id: 'hots-u2-07',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Decision Tree Entropy & Information Gain Split Selection',
    scenario:
      'You are building a Decision Tree root node for 10 emails (6 Spam, 4 Ham). Feature A (`has_link`) splits into Left (4 Spam, 0 Ham) and Right (2 Spam, 4 Ham). Feature B (`all_caps`) splits into Left (3 Spam, 2 Ham) and Right (3 Spam, 2 Ham).',
    question:
      'Compute the parent entropy $H(S)$, compute Information Gain $IG(S, A)$ and $IG(S, B)$, choose the optimal root split, and explain how `max_depth` prevents Decision Tree overfitting.',
    evaluationScheme: [
      {
        component: 'Parent Entropy H(S) Calculation',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: '$H(S) = -0.6\\log_2(0.6) - 0.4\\log_2(0.4) \\approx 0.971$ bits.',
        highScoreTip: 'Write the formula $-\\sum p_i \\log_2 p_i$ before substituting numbers.'
      },
      {
        component: 'IG(S, A) vs IG(S, B) & Root Selection',
        marks: 5,
        recommendedMinutes: 7,
        examinerExpectation: 'Feature A: Left is pure ($H=0$), Right is $2/6$ Spam, $4/6$ Ham ($H \\approx 0.918$), weighted $H = 0.6 \\times 0.918 = 0.551$, $IG(A) \\approx 0.420$. Feature B: both halves are $3/5, 2/5$ ($H=0.971$), $IG(B) = 0$. Pick Feature A!',
        highScoreTip: 'Notice Left of A is pure (`4 Spam, 0 Ham` -> `H = 0`) and B has identical ratios (`3:2` = `6:4` -> `IG = 0`)—shortcut saves 3 minutes!'
      },
      {
        component: 'Overfitting & Depth Pruning',
        marks: 2,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains unpruned trees memorize noise leaves; `max_depth` / `min_samples_leaf` regularizes the tree.',
        highScoreTip: 'Connect depth limit to bias-variance balance.'
      }
    ],
    timeManagementPlan: '0–4 min: Compute H(S) | 4–11 min: Compute IG(A) & IG(B) using purity shortcuts | 11–15 min: Explain `max_depth` pruning.',
    examinerPitfalls: [
      'Forgetting to weight child entropies by $|S_v| / |S|$ (`0.4` and `0.6`).',
      'Wasting time computing logs for Feature B when `3/5 == 6/10` immediately gives `IG(B) = 0`.'
    ],
    modelAnswerOutline: [
      '$H(S) = 0.971$ bits.',
      'Feature A: $H(4,0)=0$, $H(2,4)=0.918$, weighted $0.6(0.918)=0.551$, $IG(A) = 0.971 - 0.551 = 0.420$.',
      'Feature B: proportions unchanged ($3/5 = 0.6$), so $IG(B) = 0$. Select `has_link` (A).'
    ]
  },
  {
    id: 'hots-u2-08',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Evaluate',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Naive Bayes vs. Maximum Entropy on Correlated Features',
    scenario:
      'A sentiment classifier uses overlapping features: `f1 = has("new")`, `f2 = has("york")`, and `f3 = has("new york")`. Naive Bayes double-counts the evidence of `"New York"` and produces overconfident `0.999` probabilities, whereas Maximum Entropy (Logistic Regression) stays well-calibrated.',
    question:
      'Evaluate the mathematical reason why Naive Bayes double-counts correlated features while Maximum Entropy handles them cleanly, and compare their training/inference trade-offs.',
    evaluationScheme: [
      {
        component: 'Conditional Independence Violation in Naive Bayes',
        marks: 4,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains NB assumes $P(f_1, f_2, f_3 \\mid c) = \\prod P(f_i \\mid c)$; correlated features multiply the same signal 3x, inflating log-odds.',
        highScoreTip: 'Explicitly mention **overconfident posterior probabilities** from double-counting.'
      },
      {
        component: 'MaxEnt (Discriminative Weighting) Mechanism',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains MaxEnt learns weights $w_i$ via $\\frac{1}{Z} \\exp(\\sum w_i f_i(x,c))$, splitting weight across correlated features to maximize conditional likelihood.',
        highScoreTip: 'Contrast Generative (NB: models $P(x,c)$) vs Discriminative (MaxEnt: models $P(c|x)$).'
      },
      {
        component: 'Compute & Small-Data Trade-off',
        marks: 2,
        recommendedMinutes: 3,
        examinerExpectation: 'Notes NB is closed-form (one pass, fast, great on tiny data), while MaxEnt needs iterative optimization (L-BFGS/SGD) and L2 regularization.',
        highScoreTip: 'Mention L2 regularization to prevent weight explosion on rare features.'
      }
    ],
    timeManagementPlan: '0–4 min: Explain NB independence violation | 4–9 min: Contrast MaxEnt discriminative weighting | 9–12 min: Summarize compute/data trade-off.',
    examinerPitfalls: [
      'Saying MaxEnt "removes" correlated features—it *re-weights* them jointly.',
      'Missing the Generative vs Discriminative distinction.'
    ],
    modelAnswerOutline: [
      'NB multiplies $P(f_1|c)P(f_2|c)P(f_3|c)$ assuming independence, triple-counting `"New York"`.',
      'MaxEnt models $P(c|x) \\propto \\exp(\\sum w_i f_i)$ and optimizes weights jointly so correlated features share weight.',
      'NB is closed-form and fast; MaxEnt requires iterative optimization + regularization but calibrates probabilities better.'
    ]
  },
  {
    id: 'hots-u2-09',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    totalMarks: 10,
    recommendedMinutes: 12,
    title: 'Sequence Classification & Discourse Context in Dialogue Acts',
    scenario:
      'A meeting-transcript classifier labels utterances (`Statement`, `Question`, `Backchannel`, `Clarification`). An isolated utterance `"Right."` can be a `Statement` (answering "Left or right?") or a `Backchannel` (acknowledging a speaker). Treating each utterance independently yields 68% accuracy.',
    question:
      'Analyze why independent utterance classification fails here, and design a **history-aware sequence classifier** (Greedy History + Beam/Viterbi concept) with concrete features.',
    evaluationScheme: [
      {
        component: 'Why Independent Classification Fails',
        marks: 3,
        recommendedMinutes: 3,
        examinerExpectation: 'Explains discourse dependence: `"Right."` after a `wh-Question` is an `Answer/Statement`, whereas `"Right."` mid-monologue is a `Backchannel`.',
        highScoreTip: 'Use the exact `"Left or right?" -> "Right."` example from the scenario.'
      },
      {
        component: 'History-Aware Feature Design',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Includes `prev_act` (previous predicted dialogue act), `speaker_changed` boolean, `first_word`, `has_question_mark`, `utterance_len`.',
        highScoreTip: 'List 4–5 concrete key-value features in a Python dict.'
      },
      {
        component: 'Greedy Decoding vs Viterbi/Beam Search',
        marks: 3,
        recommendedMinutes: 4,
        examinerExpectation: 'Explains greedy decoding locks in early errors (label bias/error propagation), whereas Viterbi/beam search scores the whole sequence globally.',
        highScoreTip: 'One clear sentence comparing local greedy vs global sequence scoring.'
      }
    ],
    timeManagementPlan: '0–3 min: Diagnose discourse dependence | 3–8 min: Design history feature dict | 8–12 min: Contrast greedy vs global decoding.',
    examinerPitfalls: [
      'Using gold `history[i-1]` at test time (impossible in production—must use *predicted* `prev_act`!).',
      'Ignoring turn-taking (`speaker_changed`).'
    ],
    modelAnswerOutline: [
      'Dialogue acts depend on conversational history and speaker transitions.',
      'Features: `prev_predicted_act`, `same_speaker`, `len(tokens)`, `ends_with_qmark`, `first_token`.',
      'Greedy sequence classification propagates errors; beam/Viterbi search finds the globally optimal tag sequence.'
    ]
  },
  {
    id: 'hots-u2-10',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Create',
    totalMarks: 10,
    recommendedMinutes: 15,
    title: 'Modelling Linguistic Patterns: Document-Level vs. Sentence-Level Context',
    scenario:
      'A legal-tech team wants to tag `"charge"` (`NN` vs `VB`) and extract multi-word clauses in contracts. Sentence-level features miss whether the document is a `"Criminal Indictment"` or `"Battery Specification"`, and the team debates Rule-Based vs. Statistical vs. Hybrid modeling.',
    question:
      'Design a hybrid linguistic pattern pipeline combining (1) document-level topic/prior features, (2) local syntactic context, and (3) a confusion-matrix error-analysis loop to iterate on patterns.',
    evaluationScheme: [
      {
        component: 'Multi-Granularity Feature Integration',
        marks: 4,
        recommendedMinutes: 5,
        examinerExpectation: 'Combines document-level domain indicator (`doc_type`), local window (`prev_word`, `prev_pos`, `next_word`), and morphological cues.',
        highScoreTip: 'Show how `prev_pos == "MD"` (`"will charge"`) resolves `VB` while `prev_pos == "DT"` (`"the charge"`) resolves `NN`.'
      },
      {
        component: 'Hybrid Rule + Statistical Architecture',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Explains using statistical classifier for ambiguous words + deterministic regex/Brill rules for strict legal boilerplate.',
        highScoreTip: 'Highlight complementary strengths: rules = high precision on fixed patterns; ML = soft generalization.'
      },
      {
        component: 'Confusion-Matrix Error-Analysis Loop',
        marks: 3,
        recommendedMinutes: 5,
        examinerExpectation: 'Describes inspecting top off-diagonal `(gold, pred)` confusions on Dev-Test to engineer targeted new features.',
        highScoreTip: 'Name the Dev-Test loop: Train -> Confusion Matrix -> Top Error Pair -> Add Feature -> Re-evaluate.'
      }
    ],
    timeManagementPlan: '0–5 min: Multi-granularity features | 5–10 min: Hybrid architecture | 10–15 min: Confusion-matrix iteration loop.',
    examinerPitfalls: [
      'Tuning features on the final Test set instead of Dev-Test.',
      'Treating rule-based and statistical models as mutually exclusive.'
    ],
    modelAnswerOutline: [
      'Combine `doc_domain` + `prev_pos` + `next_word` features.',
      'Use statistical MaxEnt/NB for ambiguous lexical items and regex/Brill post-rules for fixed legal templates.',
      'Iterate via Dev-Test confusion matrix inspection.'
    ]
  }
];
