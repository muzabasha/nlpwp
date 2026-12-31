import type { OpenEndedProject } from '@/types/nlp';

export const projectsPart1: OpenEndedProject[] = [
  // ===================== UNIT 1 PROJECTS (P01 - P15) =====================
  {
    id: 'proj-01',
    number: 1,
    title: 'Multilingual Campus Notice Ambiguity & Readability Auditor',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    domain: 'EdTech',
    objective: 'Build a CLI/notebook tool that audits college circulars for lexical/syntactic ambiguity, negation traps, and reading difficulty.',
    outcomes: [
      'Quantify sentence length, word length, and Type-Token Ratio across 10+ real notices.',
      'Flag ambiguous polysemous terms and negation-scope phrases before publishing.'
    ],
    guidelines: [
      'Collect 10 real campus notices or announcements into UTF-8 `.txt` files.',
      'Implement sentence splitting, token stats, and an ambiguity/negation lexicon inspector.',
      'Compare readability before and after rewriting 2 confusing notices.'
    ],
    deliverables: ['GitHub Repo', 'Colab Notebook', 'Sample Corpus (.txt)', 'README with Before/After Metrics']
  },
  {
    id: 'proj-02',
    number: 2,
    title: 'Equal-Window Lexical Diversity Analyzer for News vs. Fiction',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    domain: 'Media & Journalism',
    objective: 'Evaluate Moving-Average Type-Token Ratio (MATTR) across equal-length text windows to eliminate document-length bias.',
    outcomes: [
      'Demonstrate why raw TTR misranks short vs long documents.',
      'Produce ASCII dispersion plots and MATTR comparison charts.'
    ],
    guidelines: [
      'Gather 3 short news articles and 3 longer literary excerpts.',
      'Implement both raw TTR and sliding 200-token MATTR in Python.',
      'Document your findings in a clean markdown table in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Python Script/Notebook', 'MATTR Comparison Table']
  },
  {
    id: 'proj-03',
    number: 3,
    title: 'Social Media Noise & Acronym Auditor',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'Social & Media',
    objective: 'Create a token-auditing pipeline that separates acronyms, hashtags, prices, emojis, and clean alphabetic words without losing case signals.',
    outcomes: [
      'Preserve uppercase acronyms (`AI`, `NLP`) prior to case folding.',
      'Generate a 100% accounted token breakdown report on noisy posts.'
    ],
    guidelines: [
      'Curate 25 noisy tech/product tweets or forum posts.',
      'Apply ordered string predicates + regex rules before lowercasing.',
      'Verify zero tokens are silently dropped.'
    ],
    deliverables: ['GitHub Repo', 'Auditor Script', '25-Post Test Dataset', 'README']
  },
  {
    id: 'proj-04',
    number: 4,
    title: 'Sliding Context-Window & N-Gram Explorer',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'Developer Tools',
    objective: 'Build an interactive KWIC (Key-Word-In-Context) and sliding n-gram explorer using side-effect-free Python list slicing.',
    outcomes: [
      'Implement `[MASK]` context-window extraction safely at sentence boundaries.',
      'Compare unigram, bigram, and trigram coverage on a custom corpus.'
    ],
    guidelines: [
      'Ensure all slicing functions never mutate the input token list (add `assert` tests).',
      'Support configurable window width `w` and n-gram order `n`.',
      'Include 5 unit tests in your repo.'
    ],
    deliverables: ['GitHub Repo', 'Python Module + Unit Tests', 'README']
  },
  {
    id: 'proj-05',
    number: 5,
    title: 'Stopword-Aware PMI Collocation Miner for Tech Blogs',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    domain: 'Developer Tools',
    objective: 'Extract domain collocations (e.g., `"neural network"`, `"gradient descent"`) using frequency-thresholded Pointwise Mutual Information.',
    outcomes: [
      'Compare raw bigram frequency vs unthresholded PMI vs filtered PMI.',
      'Identify optimal `min_freq` cutoff for clean multi-word concepts.'
    ],
    guidelines: [
      'Collect 5–10 technical blog abstracts into a local corpus.',
      'Implement `Counter`-based unigram/bigram PMI with stopword filtering.',
      'Discuss 3 false-positive collocations in your README.'
    ],
    deliverables: ['GitHub Repo', 'Collocation Miner Notebook', 'Top-20 Collocations Report']
  },
  {
    id: 'proj-06',
    number: 6,
    title: 'Rule-Based Campus Intent Router with Tie-Break Clarification',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'EdTech',
    objective: 'Design a lightweight NLU intent router for student services (Hostel, Exams, Wi-Fi, Library) that detects ties and asks clarifying questions.',
    outcomes: [
      'Handle multi-intent queries gracefully via `CLARIFY` fallback.',
      'Evaluate precision on 20 realistic student utterances.'
    ],
    guidelines: [
      'Define at least 5 campus intents and a negation-aware keyword scorer.',
      'Test 5 ambiguous/multi-intent edge cases.',
      'Log accuracy and confusion pairs in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Router Script', '20-Utterance Test Suite']
  },
  {
    id: 'proj-07',
    number: 7,
    title: 'Custom Domain Corpus Builder & Readability Profiler',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    domain: 'Civic & Smart City',
    objective: 'Organize a multi-category local corpus compatible with `PlaintextCorpusReader` and profile genre readability.',
    outcomes: [
      'Design clean `category/year_id.txt` file taxonomy.',
      'Compute `avg_word_len`, `avg_sent_len`, and vocabulary richness per category.'
    ],
    guidelines: [
      'Create 3 categories with at least 3 UTF-8 `.txt` files each.',
      'Load via `PlaintextCorpusReader` (with pure-Python `pathlib` fallback).',
      'Rank categories from simplest to most complex prose.'
    ],
    deliverables: ['GitHub Repo', 'Structured `corpus/` Folder', 'Profiler Notebook']
  },
  {
    id: 'proj-08',
    number: 8,
    title: 'Character-Bigram Language Identifier using ConditionalFreqDist',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'Multilingual / Indic',
    objective: 'Build a Laplace-smoothed character-bigram `ConditionalFreqDist` classifier to identify 4+ languages (including Romanized Indian text).',
    outcomes: [
      'Compute conditional log-probabilities $P(c_i \\mid c_{i-1}, \\text{lang})$.',
      'Measure accuracy on short 3-word vs 15-word test phrases.'
    ],
    guidelines: [
      'Collect 10–15 training sentences per language.',
      'Implement Laplace `+1` smoothing to prevent `log(0)` crashes.',
      'Report a confusion matrix across the 4 languages.'
    ],
    deliverables: ['GitHub Repo', 'Language-ID Script', 'Accuracy & Confusion Table']
  },
  {
    id: 'proj-09',
    number: 9,
    title: 'CMUdict Rhyme & Syllable Readability Scorer',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    domain: 'EdTech',
    objective: 'Use ARPAbet vowel-stress phonemes to count syllables accurately and compute Flesch-Kincaid Grade Level.',
    outcomes: [
      'Contrast phoneme-based syllable counts against naive vowel-letter counting.',
      'Generate rhyme candidates matching tail stressed phonemes.'
    ],
    guidelines: [
      'Use NLTK `cmudict` with an offline JSON subset fallback.',
      'Handle OOV words with a heuristic vowel-cluster fallback.',
      'Compare readability scores on 3 poems/articles.'
    ],
    deliverables: ['GitHub Repo', 'Syllable & Rhyme Tool', 'README']
  },
  {
    id: 'proj-10',
    number: 10,
    title: 'WordNet Query Expander for Technical Search',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    domain: 'Developer Tools',
    objective: 'Evaluate how WordNet synonym and direct-hyponym expansion improves search recall without destroying precision.',
    outcomes: [
      'Measure Precision@5 and Recall@5 before and after WordNet expansion.',
      'Demonstrate why over-expanding to high hypernyms causes topic drift.'
    ],
    guidelines: [
      'Create a 15-document mini collection and 5 test queries.',
      'Compare exact match vs 1-hop hyponym/synonym expansion.',
      'Document 2 cases where expansion helped and 1 where it hurt.'
    ],
    deliverables: ['GitHub Repo', 'Search Evaluator Script', 'Precision/Recall Report']
  },
  {
    id: 'proj-11',
    number: 11,
    title: 'HTML-to-Clean-Corpus Ingestion & Boilerplate Stripper',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'Web & Data Engineering',
    objective: 'Build an offline-safe HTML cleaner that strips `<script>`, `<style>`, `<nav>`, and `<footer>`, unescapes entities, and outputs clean UTF-8 text.',
    outcomes: [
      'Measure raw-HTML vs clean-text byte reduction percentage.',
      'Verify zero HTML entities or JS/CSS leaks remain.'
    ],
    guidelines: [
      'Save 5 sample `.html` pages locally in `data/html/`.',
      'Use BeautifulSoup `.decompose()` + `html.unescape()` + whitespace collapsing.',
      'Write clean `.txt` outputs with explicit `encoding="utf-8"`.'
    ],
    deliverables: ['GitHub Repo', 'HTML Cleaner Pipeline', 'Compression Stats Table']
  },
  {
    id: 'proj-12',
    number: 12,
    title: 'Unicode Mojibake Detector & Indic Script Normalizer',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Analyze',
    domain: 'Multilingual / Indic',
    objective: 'Create a defensive byte decoder and NFKC normalizer that rescues Windows `cp1252` mojibake and profiles Latin/Devanagari/Kannada/Emoji mixes.',
    outcomes: [
      'Safely decode mixed UTF-8 / CP1252 / Latin-1 byte files without crashing.',
      'Separate combining marks (`Mn`/`Mc`) from base characters in script counts.'
    ],
    guidelines: [
      'Include 5 test byte fixtures (valid UTF-8, CP1252, ligatures `ﬁ`, emojis).',
      'Apply `unicodedata.normalize("NFKC", ...)` and verify ligature folding.',
      'Print per-script character statistics.'
    ],
    deliverables: ['GitHub Repo', 'Unicode Rescue Utility', 'Test Fixtures']
  },
  {
    id: 'proj-13',
    number: 13,
    title: 'T9 Predictive Keypad & Leetspeak Spam Filter',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'Cybersecurity',
    objective: 'Implement a T9 digit-to-word matcher alongside a regex detector for obfuscated leetspeak spam (`fr33`, `c4sh`, `w1n`).',
    outcomes: [
      'Match T9 digit sequences accurately using anchored `^...$` regexes.',
      'Flag mixed alphanumeric spam tokens without false-flagging normal numbers.'
    ],
    guidelines: [
      'Build a clean English lexicon + 15 noisy SMS messages.',
      'Test pure numbers (`room 101`) to ensure 0 false positives.',
      'Report detection Precision and Recall.'
    ],
    deliverables: ['GitHub Repo', 'T9 + Leetspeak Notebook', 'SMS Test Dataset']
  },
  {
    id: 'proj-14',
    number: 14,
    title: 'Ordered PII Redaction & Compliance Auditor for Helpdesk Logs',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Create',
    domain: 'Cybersecurity',
    objective: 'Design a priority-ordered `re.VERBOSE` PII redaction pipeline (Emails, Phones, IDs, URLs) with automated post-redaction leak assertions.',
    outcomes: [
      'Prevent regex rule collisions (e.g., phone regex corrupting dates/emails).',
      'Verify 0% PII leakage on adversarial test logs.'
    ],
    guidelines: [
      'Create 10 realistic synthetic helpdesk tickets with dates, prices, emails, and phones.',
      'Order redactions from most-specific to least-specific.',
      'Add an `audit_clean()` assertion suite.'
    ],
    deliverables: ['GitHub Repo', 'PII Redactor Module', 'Audit Test Suite']
  },
  {
    id: 'proj-15',
    number: 15,
    title: 'Abbreviation-Aware Sentence Segmenter & DP Hashtag Splitter',
    unitId: 'unit-1',
    co: 'CO1',
    bloomLevel: 'Evaluate',
    domain: 'Social & Media',
    objective: 'Combine lookahead sentence boundary detection with Dynamic Programming hashtag word segmentation and evaluate using Boundary F1.',
    outcomes: [
      'Handle title (`Dr.`) vs sentence-final (`U.S.`) abbreviations.',
      'Outperform greedy longest-match on spaceless hashtags via log-prob DP.'
    ],
    guidelines: [
      'Build a 20-sentence + 15-hashtag gold evaluation set.',
      'Implement Boundary Precision, Recall, and F1.',
      'Compare greedy vs DP segmentation scores in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Segmenter & DP Splitter', 'Boundary F1 Report']
  },

  // ===================== UNIT 2 PROJECTS (P16 - P30) =====================
  {
    id: 'proj-16',
    number: 16,
    title: '4-Tier Backoff POS Tagger Benchmark on Domain Text',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Evaluate',
    domain: 'Developer Tools',
    objective: 'Benchmark standalone `UnigramTagger` vs a 4-tier `Trigram -> Bigram -> Unigram -> Regexp -> Default` backoff chain on unseen tech/news text.',
    outcomes: [
      'Quantify OOV accuracy gains from adding `RegexpTagger` before `DefaultTagger`.',
      'Analyze remaining confusion pairs (`NN` vs `VB`, `JJ` vs `NN`).'
    ],
    guidelines: [
      'Train on a tagged corpus subset (Brown/Treebank or custom 50-sentence tagged set).',
      'Compare 4 configurations with `cutoff` ablation (`0, 1, 2`).',
      'Include a confusion table in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'POS Benchmark Notebook', 'Ablation Table']
  },
  {
    id: 'proj-17',
    number: 17,
    title: 'Brill Transformation-Based Tagger Rule Inspector',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    domain: 'EdTech',
    objective: 'Implement or inspect Brill TBL rules on top of a Unigram baseline and visualize the top 10 error-reducing transformation rules.',
    outcomes: [
      'Measure net error reduction (`fixed - introduced`) per rule.',
      'Demonstrate interpretable rule fixes (e.g., `NN -> VB after TO`).'
    ],
    guidelines: [
      'Start with an initial `UnigramTagger` prediction.',
      'Evaluate at least 5 transformation templates.',
      'Show concrete before/after tagged sentences in your README.'
    ],
    deliverables: ['GitHub Repo', 'Brill TBL Notebook', 'Top Rules Analysis']
  },
  {
    id: 'proj-18',
    number: 18,
    title: 'Morphological Word-Category Classifier for Indian & English Names',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Create',
    domain: 'Multilingual / Indic',
    objective: 'Design rich suffix/prefix/phonetic features to classify names or word categories without data leakage across Train/Dev-Test/Test.',
    outcomes: [
      'Enforce strict 70/15/15 split before feature tuning.',
      'Compare Decision Tree vs Naive Bayes feature importance.'
    ],
    guidelines: [
      'Ensure zero duplicate names appear across Train and Test.',
      'Perform 2 rounds of error analysis on Dev-Test ONLY before touching Test.',
      'Document feature-iteration gains.'
    ],
    deliverables: ['GitHub Repo', 'Classifier Notebook', 'Dev-Test Error Log']
  },
  {
    id: 'proj-19',
    number: 19,
    title: 'Imbalanced SMS Spam Detector with Cost-Sensitive Thresholding',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Evaluate',
    domain: 'Cybersecurity',
    objective: 'Build a spam classifier on imbalanced data (e.g., 90:10 Ham:Spam) and optimize the decision threshold for F1 instead of misleading raw Accuracy.',
    outcomes: [
      'Plot/tabulate Precision, Recall, and F1 across thresholds `0.2..0.8`.',
      'Expose the Accuracy Paradox against a majority-class baseline.'
    ],
    guidelines: [
      'Use stratified train/test splitting.',
      'Compute full confusion matrix (`TP, FP, FN, TN`).',
      'Justify your chosen operating threshold for a real inbox.'
    ],
    deliverables: ['GitHub Repo', 'Spam Classifier Notebook', 'Threshold Trade-Off Table']
  },
  {
    id: 'proj-20',
    number: 20,
    title: 'From-Scratch Laplace-Smoothed Log-Space Naive Bayes Classifier',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Create',
    domain: 'E-Commerce',
    objective: 'Implement Multinomial Naive Bayes from scratch in pure Python using log-probabilities and configurable Laplace `alpha` smoothing.',
    outcomes: [
      'Eliminate zero-probability collapse and float64 underflow.',
      'Match or benchmark against `scikit-learn` `MultinomialNB`.'
    ],
    guidelines: [
      'Write `fit()` and `predict()` using only `collections.Counter` and `math.log`.',
      'Tune `alpha` (`0.1, 0.5, 1.0, 2.0`) on a Dev-Test split.',
      'Inspect top-10 most informative words per class.'
    ],
    deliverables: ['GitHub Repo', 'Pure-Python NB Module', 'Alpha Tuning Report']
  },
  {
    id: 'proj-21',
    number: 21,
    title: 'Decision Tree Entropy & Depth-Pruning Visualizer for Text',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Analyze',
    domain: 'EdTech',
    objective: 'Train Decision Trees on bag-of-words features across `max_depth` values (`2..20`) to visualize overfitting and extract human-readable decision rules.',
    outcomes: [
      'Compare Train vs Test accuracy curves across tree depths.',
      'Export top-3 levels of the pruned tree as readable `if/else` rules.'
    ],
    guidelines: [
      'Use binary/TF-IDF features on a 2- or 3-class text dataset.',
      'Identify the exact `max_depth` where overfitting begins.',
      'Include the extracted text rules in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Decision Tree Notebook', 'Overfitting Curve & Rules']
  },
  {
    id: 'proj-22',
    number: 22,
    title: 'MaxEnt (Logistic Regression) vs. Naive Bayes Calibration Study',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Evaluate',
    domain: 'FinTech',
    objective: 'Compare Naive Bayes and MaxEnt/Logistic Regression when correlated unigram+bigram features are present, measuring both F1 and probability calibration.',
    outcomes: [
      'Demonstrate NB probability overconfidence on correlated n-grams.',
      'Show how L2 regularization (`C`) stabilizes MaxEnt weights.'
    ],
    guidelines: [
      'Include overlapping unigrams and bigrams in your feature extractor.',
      'Compare average predicted confidence on misclassified examples.',
      'Present findings in a concise comparison table.'
    ],
    deliverables: ['GitHub Repo', 'Calibration Study Notebook', 'Comparison Report']
  },
  {
    id: 'proj-23',
    number: 23,
    title: 'History-Aware Dialogue Act Sequence Classifier',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Create',
    domain: 'Social & Media',
    objective: 'Classify conversational utterances (`Greeting`, `Question`, `Answer`, `Statement`, `Thanks`) using both local text features and `prev_predicted_act`.',
    outcomes: [
      'Measure accuracy improvement over an independent (history-free) baseline.',
      'Analyze error propagation when `prev_predicted_act` is wrong.'
    ],
    guidelines: [
      'Annotate or load 100+ short dialogue turns.',
      'Ensure test inference uses *predicted* previous act, not gold labels.',
      'Compare independent vs greedy-history F1.'
    ],
    deliverables: ['GitHub Repo', 'Dialogue Classifier Notebook', 'Annotated Sample Data']
  },
  {
    id: 'proj-24',
    number: 24,
    title: 'Domain-Specific POS Tagger for Medical / Legal Abstracts',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    domain: 'Healthcare',
    objective: 'Evaluate a general-purpose English POS tagger on medical/legal jargon and add custom domain regex + lexicon overrides to boost accuracy.',
    outcomes: [
      'Catalog top 10 OOV domain words mis-tagged by general taggers.',
      'Achieve measurable accuracy gain with a domain-adapted `RegexpTagger`.'
    ],
    guidelines: [
      'Collect 15 domain sentences and hand-verify gold POS tags.',
      'Run baseline tagger, log errors, then add domain rules.',
      'Report before/after accuracy.'
    ],
    deliverables: ['GitHub Repo', 'Domain POS Notebook', 'Gold Test Sentences']
  },
  {
    id: 'proj-25',
    number: 25,
    title: 'Automated Bug-Report Severity Classifier (Urgent vs. Normal)',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Create',
    domain: 'Developer Tools',
    objective: 'Classify software bug reports into `Critical`, `High`, or `Low` severity using lexical, structural (`has_stacktrace`), and POS features.',
    outcomes: [
      'Engineer non-bag-of-words structural features alongside n-grams.',
      'Evaluate using Macro-F1 to ensure rare `Critical` bugs aren’t ignored.'
    ],
    guidelines: [
      'Curate 60+ synthetic or public bug titles/descriptions.',
      'Compare BoW-only vs BoW + structural features.',
      'Show top predictive features for `Critical`.'
    ],
    deliverables: ['GitHub Repo', 'Bug Triage Notebook', 'Feature Ablation Report']
  },
  {
    id: 'proj-26',
    number: 26,
    title: 'Confusion-Matrix-Driven Iterative Error Analyzer',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Analyze',
    domain: 'EdTech',
    objective: 'Build a reusable error-analysis utility that surfaces the top confused class pairs and prints concrete misclassified examples for targeted feature engineering.',
    outcomes: [
      'Systematically improve a baseline classifier by >=5% Macro-F1 through 2 Dev-Test iterations.',
      'Document every feature added and why.'
    ],
    guidelines: [
      'Use any 4-class text dataset (e.g., news categories).',
      'Inspect Dev-Test errors only; keep final Test untouched until the end.',
      'Include iteration logs in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Error Analysis Utility', '2-Iteration Improvement Log']
  },
  {
    id: 'proj-27',
    number: 27,
    title: 'Clickbait vs. Factual Headline Classifier',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Create',
    domain: 'Media & Journalism',
    objective: 'Detect clickbait headlines using linguistic pattern features (superlatives, question marks, second-person pronouns, listicle numbers) + Naive Bayes.',
    outcomes: [
      'Combine surface syntactic cues with lexical features.',
      'Interpret top log-odds features distinguishing clickbait from factual news.'
    ],
    guidelines: [
      'Assemble 50 clickbait + 50 factual headlines.',
      'Test a baseline word-only model vs hybrid linguistic-pattern model.',
      'Present 5 borderline examples in your flipped-class discussion.'
    ],
    deliverables: ['GitHub Repo', 'Clickbait Detector', 'Headline Dataset']
  },
  {
    id: 'proj-28',
    number: 28,
    title: 'Cross-Genre POS Tag Distribution Comparator',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Analyze',
    domain: 'Media & Journalism',
    objective: 'Compare POS tag proportions (Nouns, Verbs, Adjectives, Pronouns) across 3 genres (News, Academic, Social Chat) to quantify stylistic fingerprints.',
    outcomes: [
      'Compute normalized POS tag frequencies per 1,000 tokens.',
      'Explain grammatical differences (e.g., high pronouns in chat vs high nouns/prepositions in academic).'
    ],
    guidelines: [
      'Process at least 500 tokens per genre.',
      'Generate a normalized comparison table and ASCII bar chart.',
      'Summarize 3 linguistic insights.'
    ],
    deliverables: ['GitHub Repo', 'Stylometry Notebook', 'POS Profile Table']
  },
  {
    id: 'proj-29',
    number: 29,
    title: 'Hybrid Rule + Statistical Clause Boundary Detector',
    unitId: 'unit-2',
    co: 'CO2',
    bloomLevel: 'Create',
    domain: 'Legal & Compliance',
    objective: 'Combine POS tags and punctuation/conjunction rules (`but`, `although`, `whereas`) to segment complex legal or policy sentences into independent/subordinate clauses.',
    outcomes: [
      'Split multi-clause sentences cleanly without breaking parentheticals.',
      'Evaluate boundary accuracy on 20 complex sentences.'
    ],
    guidelines: [
      'Collect 20 multi-clause sentences from terms-of-service or policies.',
      'Use POS + conjunction patterns to mark clause boundaries.',
      'Report boundary F1 and 3 failure cases.'
    ],
    deliverables: ['GitHub Repo', 'Clause Splitter Notebook', '20-Sentence Gold Set']
  },
  {
    id: 'proj-30',
    number: 30,
    title: 'Student Feedback Topic & Urgency Multi-Task Classifier',
    unitId: 'unit-2',
    co: 'CO3',
    bloomLevel: 'Evaluate',
    domain: 'EdTech',
    objective: 'Classify course feedback along two axes—Category (`Curriculum`, `Labs`, `Infrastructure`) and Urgency (`Actionable`, `General`)—comparing NB, Decision Tree, and MaxEnt.',
    outcomes: [
      'Benchmark 3 Unit 2 classifiers on the exact same train/test split.',
      'Recommend the best model based on Macro-F1 and interpretability.'
    ],
    guidelines: [
      'Create 60+ realistic feedback entries with dual labels.',
      'Run 5-fold cross-validation.',
      'Include a 3-model comparison chart in `README.md`.'
    ],
    deliverables: ['GitHub Repo', 'Multi-Model Benchmark', 'CV Results Table']
  }
];
