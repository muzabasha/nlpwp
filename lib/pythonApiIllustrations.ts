export interface PythonApiIllustration {
  id: string;
  api: string;
  module: string;
  matchRegex: RegExp;
  inputLabel: string;
  steps: [string, string, string];
  outputLabel: string;
  sampleTrace: {
    input: string;
    process: string;
    output: string;
  };
  stemInsight: string;
}

export const PYTHON_API_ILLUSTRATIONS: PythonApiIllustration[] = [
  // --- 1. Regular Expressions (re) ---
  {
    id: "re-compile",
    api: "re.compile(pattern)",
    module: "re",
    matchRegex: /\bre\.compile\s*\(/,
    inputLabel: "Regex pattern string",
    steps: [
      "Parses regex syntax into an internal finite-state automaton",
      "Compiles matching instructions into reusable bytecode",
      "Caches the compiled Pattern object for fast repeated scans",
    ],
    outputLabel: "re.Pattern object",
    sampleTrace: {
      input: 'r"[A-Za-z]+"',
      process: "Compile regex → NFA/bytecode",
      output: "re.Pattern('[A-Za-z]+')",
    },
    stemInsight: "Pre-compiling patterns turns repeated O(P) parse overhead into O(1) lookup across large corpora.",
  },
  {
    id: "re-findall",
    api: "re.findall(pattern, text)",
    module: "re",
    matchRegex: /\bre\.findall\s*\(|\w+\.findall\s*\(/,
    inputLabel: "Regex pattern + target str",
    steps: [
      "Scans text left-to-right for non-overlapping matches",
      "Extracts full match (0 groups) or captured group(s)",
      "Appends each extracted substring into a Python list",
    ],
    outputLabel: "list[str] (or list[tuple])",
    sampleTrace: {
      input: '"NLP in 2026!"',
      process: "Scan r'[A-Za-z]+' left→right",
      output: '["NLP", "in"]',
    },
    stemInsight: "Demonstrates declarative pattern extraction: specify what a token looks like rather than writing manual character loops.",
  },
  {
    id: "re-finditer",
    api: "re.finditer(pattern, text)",
    module: "re",
    matchRegex: /\bre\.finditer\s*\(|\w+\.finditer\s*\(/,
    inputLabel: "Regex pattern + target str",
    steps: [
      "Lazily scans text left-to-right without materializing all results",
      "Yields one re.Match object per non-overlapping match",
      "Exposes .group(), .start(), .end(), and .span() offsets",
    ],
    outputLabel: "Iterator[re.Match]",
    sampleTrace: {
      input: '"Dr. Nair"',
      process: "Yield match with character span",
      output: "Match('Dr.', span=(0, 3))",
    },
    stemInsight: "Streaming iterators preserve exact character offsets (provenance) while keeping memory usage O(1).",
  },
  {
    id: "re-match-search",
    api: "re.search() / re.match() / re.fullmatch()",
    module: "re",
    matchRegex: /\bre\.(search|match|fullmatch)\s*\(|\w+\.(search|match|fullmatch)\s*\(/,
    inputLabel: "Regex pattern + target str",
    steps: [
      "search() scans anywhere; match() anchors at index 0; fullmatch() checks 0..len",
      "Stops immediately at the first valid match",
      "Constructs a Match object or returns None if unmatched",
    ],
    outputLabel: "re.Match | None",
    sampleTrace: {
      input: '"unhappy"',
      process: "match(r'^un(.+)') at index 0",
      output: "Match('unhappy', group(1)='happy')",
    },
    stemInsight: "Illustrates anchored vs. unanchored state-machine acceptance for morphological and validation rules.",
  },
  {
    id: "re-split",
    api: "re.split(pattern, text)",
    module: "re",
    matchRegex: /\bre\.split\s*\(/,
    inputLabel: "Delimiter regex + target str",
    steps: [
      "Locates every non-overlapping occurrence of the delimiter pattern",
      "Slices the input string at each matched boundary",
      "Collects the remaining segments into a list",
    ],
    outputLabel: "list[str] of segments",
    sampleTrace: {
      input: '"Hi! How are you?"',
      process: "Split on r'(?<=[.!?])\\s+'",
      output: '["Hi!", "How are you?"]',
    },
    stemInsight: "Shows how boundary-detection rules transform a continuous character stream into discrete sentence units.",
  },
  {
    id: "re-sub",
    api: "re.sub(pattern, repl, text)",
    module: "re",
    matchRegex: /\bre\.sub\s*\(|\w+\.sub\s*\(/,
    inputLabel: "Pattern + replacement + str",
    steps: [
      "Finds all non-overlapping matches of pattern in text",
      "Substitutes each match with repl (or callable output)",
      "Joins unchanged slices and replacements into a new string",
    ],
    outputLabel: "Normalized str",
    sampleTrace: {
      input: '"NLP   is   fun"',
      process: 'Replace r"\\s+" with " "',
      output: '"NLP is fun"',
    },
    stemInsight: "Core text-normalization primitive: maps noisy surface variants into a canonical representation.",
  },

  // --- 2. Collections ---
  {
    id: "collections-counter",
    api: "Counter(iterable) & .most_common(n)",
    module: "collections",
    matchRegex: /\bCounter\s*\(/,
    inputLabel: "Iterable of hashable tokens",
    steps: [
      "Iterates once over tokens in O(N) time",
      "Hashes each token into a dict and increments its integer count",
      ".most_common(n) returns the top-n items sorted by descending count",
    ],
    outputLabel: "Counter{token: int} / list[(token, int)]",
    sampleTrace: {
      input: '["nlp", "text", "nlp"]',
      process: "Hash & tally → sort descending",
      output: '[("nlp", 2), ("text", 1)]',
    },
    stemInsight: "Turns raw token sequences into empirical probability/frequency distributions (Zipf's Law & unigram models).",
  },
  {
    id: "collections-defaultdict",
    api: "defaultdict(factory)",
    module: "collections",
    matchRegex: /\bdefaultdict\s*\(/,
    inputLabel: "Factory callable (e.g., set, int)",
    steps: [
      "Subclasses dict and overrides __missing__(key)",
      "On missing key access, invokes factory() to create default value",
      "Stores the new value under key and returns a reference to it",
    ],
    outputLabel: "defaultdict instance",
    sampleTrace: {
      input: "defaultdict(set)[('the', 'valley')]",
      process: "Key missing → auto-create set()",
      output: "{('the', 'valley'): {'river'}}",
    },
    stemInsight: "Eliminates boilerplate key-initialization when building inverted indices and distributional context maps.",
  },

  // --- 3. Python String & Sequence APIs ---
  {
    id: "str-predicates",
    api: "str.isalpha() / .isdigit() / .isupper() / .istitle()",
    module: "str",
    matchRegex: /\.\s*(isalpha|isdigit|isalnum|isspace|islower|isupper|istitle|isascii)\s*\(/,
    inputLabel: "Token str (no args)",
    steps: [
      "Verifies the string is non-empty (len > 0)",
      "Checks every character against Unicode category tables",
      "Short-circuits to False on the first non-matching character",
    ],
    outputLabel: "bool (True | False)",
    sampleTrace: {
      input: '"NLP".isupper()',
      process: "Check all chars ∈ uppercase",
      output: "True",
    },
    stemInsight: "Fast O(L) lexical filters separate alphabetic words, numbers, acronyms, and punctuation before modeling.",
  },
  {
    id: "str-affixes",
    api: "str.startswith() / str.endswith()",
    module: "str",
    matchRegex: /\.\s*(startswith|endswith)\s*\(/,
    inputLabel: "Prefix/suffix str or tuple",
    steps: [
      "Compares leading or trailing characters against target affix(es)",
      "Performs direct index comparison without slicing a new string",
      "Returns True if any provided affix matches",
    ],
    outputLabel: "bool (True | False)",
    sampleTrace: {
      input: '"running".endswith("ing")',
      process: "Compare last 3 chars == 'ing'",
      output: "True",
    },
    stemInsight: "Zero-allocation morphological cue detection for prefixes, suffixes, and file extensions.",
  },
  {
    id: "str-split-join",
    api: "str.split() & sep.join()",
    module: "str",
    matchRegex: /\.\s*(split|splitlines|join)\s*\(/,
    inputLabel: "str (split) | list[str] (join)",
    steps: [
      "split() scans for whitespace/delimiter and slices into substrings",
      "join() pre-computes total byte length across all items",
      "Copies items into a single buffer with separator between them",
    ],
    outputLabel: "list[str] (split) | str (join)",
    sampleTrace: {
      input: '" ".join(["NLP", "lab"])',
      process: "Allocate buffer & insert ' '",
      output: '"NLP lab"',
    },
    stemInsight: "Forms the bidirectional bridge between unstructured text strings and structured token lists.",
  },
  {
    id: "str-case-clean",
    api: "str.lower() / .casefold() / .strip() / .replace()",
    module: "str",
    matchRegex: /\.\s*(lower|casefold|title|strip|lstrip|replace)\s*\(/,
    inputLabel: "Raw token or text str",
    steps: [
      "Maps characters via Unicode case tables (lower/casefold)",
      "Trims leading/trailing boundary characters (strip)",
      "Replaces exact substrings in a single pass (replace)",
    ],
    outputLabel: "New normalized str",
    sampleTrace: {
      input: '"  Straße! ".strip().casefold()',
      process: "Trim spaces → fold 'ß' to 'ss'",
      output: '"strasse!"',
    },
    stemInsight: "Reduces vocabulary sparsity by merging surface capitalization and formatting variants.",
  },
  {
    id: "builtins-set-sorted",
    api: "set() / sorted() / len()",
    module: "builtins",
    matchRegex: /\b(set|sorted)\s*\(/,
    inputLabel: "Token iterable",
    steps: [
      "set() hashes tokens to deduplicate word types in O(N)",
      "sorted() orders items via Timsort in O(N log N) using key/reverse",
      "len() reads the O(1) container size attribute",
    ],
    outputLabel: "set | list | int",
    sampleTrace: {
      input: 'sorted(set(["b", "a", "b"]))',
      process: "Deduplicate → Timsort",
      output: '["a", "b"]',
    },
    stemInsight: "Directly computes Tokens (len(tokens)) vs. Types (len(set(tokens))) for lexical diversity.",
  },

  // --- 4. NLTK Corpora & Toolkit ---
  {
    id: "nltk-corpus-readers",
    api: "CorpusReader (.fileids, .words, .sents, .raw)",
    module: "nltk.corpus",
    matchRegex: /\b(gutenberg|brown|reuters|inaugural|udhr|custom_corpus|PlaintextCorpusReader)\b/,
    inputLabel: "Optional fileids / categories",
    steps: [
      "Locates corpus files inside nltk_data or custom directory",
      "Wraps files in a lazy StreamBackedCorpusView (low RAM)",
      "Tokenizes into words, sentences, or raw text on demand",
    ],
    outputLabel: "list[str] | CorpusView",
    sampleTrace: {
      input: 'brown.words(categories="news")[:3]',
      process: "Stream 'news' slice lazily",
      output: '["The", "Fulton", "County"]',
    },
    stemInsight: "Lazy streaming lets students inspect multi-million-word corpora without exhausting memory.",
  },
  {
    id: "nltk-cfd",
    api: "nltk.ConditionalFreqDist() & nltk.bigrams()",
    module: "nltk",
    matchRegex: /\b(ConditionalFreqDist|bigrams)\s*\(/,
    inputLabel: "Sequence of (condition, event) pairs",
    steps: [
      "bigrams() pairs adjacent tokens (w_i, w_{i+1}) via sliding window",
      "ConditionalFreqDist creates one FreqDist bucket per condition",
      "Increments event counts inside each condition's bucket",
    ],
    outputLabel: "ConditionalFreqDist / Iterator[(w1, w2)]",
    sampleTrace: {
      input: '[("news", "the"), ("news", "cat")]',
      process: "Group counts by condition 'news'",
      output: "CFD['news'] → {'the': 1, 'cat': 1}",
    },
    stemInsight: "Models P(word | context) — the statistical foundation of n-gram language models and genre comparison.",
  },
  {
    id: "nltk-lexical-resources",
    api: "words / stopwords / names / cmudict / swadesh",
    module: "nltk.corpus",
    matchRegex: /\b(stopwords|cmudict|swadesh|words\.words|names\.words)\b/,
    inputLabel: "Language or fileid parameter",
    steps: [
      "Loads curated lexicon from nltk_data/corpora",
      "Parses entries (word lists, ARPAbet phonemes, or cognate tuples)",
      "Exposes fast list/dict lookup for filtering or pronunciation",
    ],
    outputLabel: "list[str] | list[tuple]",
    sampleTrace: {
      input: 'stopwords.words("english")[:3]',
      process: "Load English function-word list",
      output: '["i", "me", "my"]',
    },
    stemInsight: "Separates high-frequency function words from content words and bridges spelling to phonology.",
  },
  {
    id: "nltk-wordnet",
    api: "wn.synsets() / wn.synset() / similarity",
    module: "nltk.corpus.wordnet",
    matchRegex: /\bwn\.(synsets|synset|lemma)\s*\(|\.(hypernyms|hyponyms|path_similarity|wup_similarity)\s*\(/,
    inputLabel: "Word str or synset ID (e.g. 'car.n.01')",
    steps: [
      "Looks up word in WordNet's lexical graph of synonym sets (synsets)",
      "Traverses IS-A (hypernym/hyponym) or part-whole edges",
      "Computes shortest-path or Wu-Palmer depth similarity",
    ],
    outputLabel: "list[Synset] | Synset | float",
    sampleTrace: {
      input: 'wn.synset("car.n.01").hypernyms()',
      process: "Traverse IS-A edge upward",
      output: "[Synset('motor_vehicle.n.01')]",
    },
    stemInsight: "Represents word meaning as a structured semantic network, enabling disambiguation and similarity math.",
  },
  {
    id: "nltk-tokenize-pos",
    api: "nltk.sent_tokenize() / word_tokenize() / pos_tag()",
    module: "nltk",
    matchRegex: /\bnltk\.(sent_tokenize|word_tokenize|pos_tag|FreqDist)\s*\(/,
    inputLabel: "Raw str (tokenizers) | list[str] (pos_tag)",
    steps: [
      "sent_tokenize runs Punkt model to resolve abbreviations vs. periods",
      "word_tokenize splits contractions and punctuation via Treebank rules",
      "pos_tag runs averaged perceptron over context features → Penn tags",
    ],
    outputLabel: "list[str] | list[(token, POS_tag)]",
    sampleTrace: {
      input: 'pos_tag(["NLP", "works"])',
      process: "Extract context features → tag",
      output: '[("NLP", "NNP"), ("works", "VBZ")]',
    },
    stemInsight: "Shows the transition from rule-based splitting to learned statistical sequence labeling.",
  },
  {
    id: "nltk-stem-lemmatize",
    api: "PorterStemmer.stem() / WordNetLemmatizer.lemmatize()",
    module: "nltk.stem",
    matchRegex: /\b(PorterStemmer|SnowballStemmer|WordNetLemmatizer)\s*\(|\.(stem|lemmatize)\s*\(/,
    inputLabel: "Word str (+ optional POS for lemmatize)",
    steps: [
      "Stemmer applies cascading suffix-stripping rules without a dictionary",
      "Lemmatizer checks WordNet exception list + valid base-form lookup",
      "Returns canonical root (stem) or valid dictionary headword (lemma)",
    ],
    outputLabel: "Reduced root/lemma str",
    sampleTrace: {
      input: 'lemmatize("studies", pos="v")',
      process: "Lookup WordNet verb inflection",
      output: '"study"',
    },
    stemInsight: "Contrasts fast heuristic stemming (may produce non-words) with dictionary-grounded lemmatization.",
  },

  // --- 5. Web, Filesystem, Unicode, Math & Plotting ---
  {
    id: "bs4-beautifulsoup",
    api: "BeautifulSoup(html, 'html.parser')",
    module: "bs4",
    matchRegex: /\bBeautifulSoup\s*\(/,
    inputLabel: "Raw HTML str + parser",
    steps: [
      "Parses HTML tags into a navigable tree of Tag & NavigableString nodes",
      ".decompose() prunes noisy <script>/<style> subtrees in place",
      ".find()/.find_all()/.get_text() queries nodes and extracts clean text",
    ],
    outputLabel: "BeautifulSoup tree / clean str",
    sampleTrace: {
      input: '"<p>Hello <b>NLP</b></p>"',
      process: "Parse DOM → .get_text()",
      output: '"Hello NLP"',
    },
    stemInsight: "Converts semi-structured web markup into clean plain text while stripping presentation noise.",
  },
  {
    id: "pathlib-path",
    api: "Path() (.write_text, .read_text, .exists, .unlink)",
    module: "pathlib",
    matchRegex: /\bPath\s*\(/,
    inputLabel: "File path str",
    steps: [
      "Normalizes OS path separators into an object-oriented Path",
      ".write_text() / .read_text() opens, encodes/decodes UTF-8, and closes",
      ".exists() / .stat() / .unlink() queries metadata or removes file",
    ],
    outputLabel: "Path | str | bool | None",
    sampleTrace: {
      input: 'Path("note.txt").write_text("hi")',
      process: "Encode UTF-8 → write → close",
      output: "2 (bytes written)",
    },
    stemInsight: "Cross-platform, context-safe file I/O prevents resource leaks and encoding bugs across Windows/Linux.",
  },
  {
    id: "unicodedata",
    api: "unicodedata.normalize() / .name()",
    module: "unicodedata",
    matchRegex: /\bunicodedata\.(normalize|name)\s*\(/,
    inputLabel: "Form ('NFC'|'NFKC') + Unicode str",
    steps: [
      "Decomposes or composes combining marks (accents) per Unicode standard",
      "NFKC also maps compatibility variants (fullwidth, ligatures) to canonical ASCII",
      ".name() looks up the official character name in the UCD table",
    ],
    outputLabel: "Canonical Unicode str",
    sampleTrace: {
      input: 'normalize("NFC", "e\\u0301")',
      process: "Compose base + combining acute",
      output: '"é" (len=1)',
    },
    stemInsight: "Ensures visually identical multilingual strings compare equal at the byte/codepoint level.",
  },
  {
    id: "textwrap-fill",
    api: "textwrap.fill(text, width)",
    module: "textwrap",
    matchRegex: /\btextwrap\.fill\s*\(/,
    inputLabel: "Long str + column width int",
    steps: [
      "Collapses/splits text into whitespace-delimited words",
      "Greedily packs words onto lines without exceeding width",
      "Joins wrapped lines with newline characters",
    ],
    outputLabel: "Wrapped multi-line str",
    sampleTrace: {
      input: 'fill("NLP formats output", width=12)',
      process: "Pack words ≤ 12 chars/line",
      output: '"NLP formats\\noutput"',
    },
    stemInsight: "Bridges internal token arrays back into readable, publication-ready formatted text.",
  },
  {
    id: "math-log",
    api: "math.log() / math.log2()",
    module: "math",
    matchRegex: /\bmath\.(log|log2)\s*\(/,
    inputLabel: "Positive float (probability/ratio)",
    steps: [
      "Evaluates natural log ln(x) or base-2 log2(x) in IEEE-754 float",
      "Converts tiny multiplied probabilities into additive log-scores",
      "Prevents floating-point underflow in DP segmentation & PMI",
    ],
    outputLabel: "float (log-score or bits)",
    sampleTrace: {
      input: "math.log2(8)",
      process: "Compute base-2 exponent",
      output: "3.0",
    },
    stemInsight: "Log-space arithmetic turns unstable probability products into numerically stable sums.",
  },
];

export function detectApisInCode(code: string): PythonApiIllustration[] {
  return PYTHON_API_ILLUSTRATIONS.filter((item) => item.matchRegex.test(code));
}
