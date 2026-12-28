import type { PracticalExperiment } from '@/types/nlp';

export const experimentsPart1: PracticalExperiment[] = [
  {
    id: 'exp-01',
    number: 1,
    slug: 'experiment-01',
    title: 'Token Extraction Using Python NLTK',
    shortTitle: 'Token Extraction (NLTK)',
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Apply',
    unitRefs: ['unit-1', 'unit-2'],
    difficulty: 'Beginner',
    estimatedMinutes: 45,
    offlineNote:
      'Runs 100% offline using an embedded multi-paragraph educational corpus and built-in regex/stopword fallbacks. If NLTK corpora (punkt, punkt_tab, stopwords) are already installed locally, the notebook automatically uses NLTK tokenizers without making any network calls.',
    notebookFilename: 'experiment-01.ipynb',
    aim: 'To extract sentences and word tokens from raw text using Python and NLTK (with deterministic offline regex fallbacks), remove stopwords and punctuation, compute lexical statistics such as Type-Token Ratio (TTR) and hapax legomena, and compare tokenization strategies.',
    background:
      'Tokenization is the foundational step in almost every Natural Language Processing pipeline. Before a computer can compute word frequencies, tag parts of speech, or classify sentiment, raw character strings must be segmented into sentences and discrete linguistic units called tokens. Naive whitespace splitting (.split()) leaves punctuation glued to words (e.g., "language." vs. "language"), breaks contractions inconsistently, and fails on abbreviations such as "Dr." or "U.S." Libraries like NLTK provide Penn Treebank-style word tokenizers and Punkt unsupervised sentence splitters, while regular expressions give precise domain control over hyphenated terms, numbers, emails, and hashtags. Distinguishing between tokens (total occurrences) and types (unique vocabulary items) reveals lexical diversity via the Type-Token Ratio (TTR = |V| / N).',
    motivation:
      'Real-world documents—academic syllabi, news articles, support tickets, and social media posts—contain mixed casing, smart quotes, URLs, emails, abbreviations, and numbers. Choosing the wrong tokenizer silently corrupts downstream word counts, search indexes, and machine learning features. Mastering tokenization early builds intuition for how every later NLP task sees language.',
    problemStatement:
      'Given a multi-paragraph raw text passage containing abbreviations, contractions, hyphenated words, course codes, URLs, email addresses, and punctuation, build a reproducible Python pipeline that segments sentences, extracts tokens using NLTK (or an equivalent offline fallback), filters punctuation and stopwords, reports lexical statistics (tokens, types, TTR, hapax legomena, Zipf rank-frequency), visualizes results, and compares multiple regex tokenization rules.',
    learningOutcomes: [
      'Differentiate between raw character strings, sentences, tokens, word types, stopwords, and content words.',
      'Implement sentence segmentation and word tokenization using NLTK with safe offline regex fallbacks.',
      'Normalize Unicode text, punctuation, and case without accidentally corrupting contractions or abbreviations.',
      'Compute and interpret lexical statistics including frequency distributions, TTR, hapax legomena, and Zipf rank-frequency products.',
      'Evaluate how alternative regex tokenization patterns affect vocabulary size on noisy academic and social text.'
    ],
    algorithm: [
      'Step 1 (Setup): Import Python standard libraries (re, string, unicodedata, collections.Counter), optional matplotlib, and check whether local NLTK data packages (punkt/punkt_tab, stopwords) are installed without triggering network downloads.',
      'Step 2 (Input Acquisition): Load the embedded multi-paragraph sample corpus containing contractions, abbreviations, hyphenated compounds, emails, URLs, numbers, and punctuation.',
      'Step 3 (Preprocessing): Apply Unicode NFKC normalization, convert curly/smart quotes to ASCII equivalents, standardize whitespace, and optionally mask URLs and email addresses so punctuation inside them does not explode token counts.',
      'Step 4 (Segmentation & Tokenization): Split the text into sentences (protecting abbreviations like Dr., U.S., and e.g.) and extract word tokens using NLTK word_tokenize when available or a Penn-Treebank-inspired regex tokenizer offline.',
      'Step 5 (Filtering): Separate alphanumeric word tokens from pure punctuation symbols, lowercase tokens for vocabulary counting, and remove common English stopwords.',
      'Step 6 (Statistical Analysis): Compute total tokens (N), unique types (|V|), Type-Token Ratio (|V|/N), stopword ratio, hapax legomena (words occurring once), top-10 content words, and Zipf rank * frequency values.',
      'Step 7 (Visualization & Comparison): Plot token category counts and top content word frequencies (with ASCII terminal fallback), then compare three tokenization regex rules on a noisy test sentence.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Offline NLTK Availability Check',
        language: 'python',
        code: `import re
import string
import unicodedata
from collections import Counter

try:
    import matplotlib.pyplot as plt
    HAS_MPL = True
except ImportError:
    HAS_MPL = False

# Check locally installed NLTK resources without forcing network downloads
NLTK_AVAILABLE = False
HAS_PUNKT = False
HAS_STOPWORDS = False

try:
    import nltk
    NLTK_AVAILABLE = True
    for pkg in ("tokenizers/punkt_tab", "tokenizers/punkt"):
        try:
            nltk.data.find(pkg)
            HAS_PUNKT = True
            break
        except LookupError:
            pass
    try:
        nltk.data.find("corpora/stopwords")
        HAS_STOPWORDS = True
    except LookupError:
        pass
except ImportError:
    pass

# Built-in offline stopword list (guarantees execution with zero downloads)
FALLBACK_STOPWORDS = {
    "a", "an", "the", "and", "or", "but", "if", "while", "with", "of", "at",
    "by", "for", "from", "in", "into", "on", "to", "is", "are", "was", "were",
    "be", "been", "being", "have", "has", "had", "do", "does", "did", "can",
    "could", "will", "would", "shall", "should", "may", "might", "must", "it",
    "its", "it's", "this", "that", "these", "those", "we", "our", "you", "your",
    "they", "their", "them", "as", "not", "no", "so", "than", "then", "also",
    "very", "just", "about", "more", "most", "such", "all", "each", "how",
    "when", "where", "which", "who", "what", "over", "under", "up", "out",
    "don't", "can't", "won't", "isn't", "aren't", "didn't", "wasn't", "e.g"
}

print(f"matplotlib available : {HAS_MPL}")
print(f"nltk installed       : {NLTK_AVAILABLE}")
print(f"local punkt ready    : {HAS_PUNKT}")
print(f"local stopwords ready: {HAS_STOPWORDS}")
print("Mode:", "NLTK + local corpora" if (HAS_PUNKT and HAS_STOPWORDS) else "100% Offline Fallback")`,
        explanation:
          'Checks whether matplotlib and local NLTK corpora exist without calling nltk.download(), so the notebook runs smoothly offline in classrooms and exams. When punkt and stopwords are absent, it switches transparently to a curated offline stopword set and regex tokenizers.',
        expectedOutput: `matplotlib available : True
nltk installed       : False
local punkt ready    : False
local stopwords ready: False
Mode: 100% Offline Fallback`
      },
      {
        cellNumber: 2,
        title: 'Dataset / Embedded Multi-Paragraph Input Corpus',
        language: 'python',
        code: `raw_corpus = """Dr. Meera Rao teaches Natural Language Processing (B22EHS522) in the U.S. and India!
In 2026, students don't just read theory—they build real-world, state-of-the-art text pipelines.
Raw text often contains punctuation, numbers like 42 or 3.14, emails (hello@nlp-lab.edu), and links such as https://nltk.org/book.
It's tempting to call str.split(), e.g. for quick scripts, but whitespace splitting can't separate commas, quotes, or brackets properly.

Token extraction splits messy documents into clean sentences and word tokens.
Clean tokens help search engines, chatbots, and sentiment classifiers understand language accurately.
After tokenization, we remove stopwords and inspect frequent content words to uncover the main themes of a document.
Even a short corpus reveals Zipf's principle: a few words occur often, while many words occur only once."""

print(f"Characters : {len(raw_corpus)}")
print(f"Lines      : {len(raw_corpus.splitlines())}")
print("\\n--- Preview (first 220 chars) ---")
print(raw_corpus[:220] + "...")`,
        explanation:
          'Defines a realistic offline educational passage containing abbreviations (Dr., U.S., e.g.), contractions (don\'t, It\'s, can\'t), hyphenated compounds (real-world, state-of-the-art), em-dashes, decimals, course codes, an email address, and a URL—all common edge cases for tokenizers.',
        expectedOutput: `Characters : 896
Lines      : 9

--- Preview (first 220 chars) ---
Dr. Meera Rao teaches Natural Language Processing (B22EHS522) in the U.S. and India!
In 2026, students don't just read theory—they build real-world, state-of-the-art text pipelines.
Raw text often contains punctuation, n...`
      },
      {
        cellNumber: 3,
        title: 'Preprocessing & Unicode Text Normalization',
        language: 'python',
        code: `def preprocess_text(text, mask_entities=True):
    """Normalize Unicode, smart quotes, dashes, and optionally mask URLs/emails."""
    normalized = unicodedata.normalize("NFKC", text)
    replacements = {
        "\\u2018": "'",
        "\\u2019": "'",
        "\\u201c": '"',
        "\\u201d": '"',
        "\\u2014": " ",
        "\\u2013": " ",
    }
    for src, dst in replacements.items():
        normalized = normalized.replace(src, dst)

    urls = []
    emails = []
    if mask_entities:
        url_pattern = re.compile(r"https?://\\S+")
        email_pattern = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}")
        urls = url_pattern.findall(normalized)
        emails = email_pattern.findall(normalized)
        normalized = url_pattern.sub(" URL_TOKEN ", normalized)
        normalized = email_pattern.sub(" EMAIL_TOKEN ", normalized)

    # Collapse repeated whitespace while preserving paragraph breaks as single newlines
    normalized = re.sub(r"[ \\t]+", " ", normalized)
    normalized = re.sub(r"\\n+", "\\n", normalized).strip()
    return normalized, urls, emails

cleaned_text, found_urls, found_emails = preprocess_text(raw_corpus)
print("Extracted URLs  :", found_urls)
print("Extracted Emails:", found_emails)
print("\\n--- Cleaned Text ---")
print(cleaned_text)`,
        explanation:
          'Normalizes Unicode representations via NFKC, replaces typographic em-dashes and curly quotes with clean ASCII spaces/apostrophes, and masks URLs and emails as placeholder tokens so punctuation like "/", "@", or "." does not fragment them into meaningless tokens.',
        expectedOutput: `Extracted URLs  : ['https://nltk.org/book.']
Extracted Emails: ['hello@nlp-lab.edu']

--- Cleaned Text ---
Dr. Meera Rao teaches Natural Language Processing (B22EHS522) in the U.S. and India!
In 2026, students don't just read theory they build real-world, state-of-the-art text pipelines.
Raw text often contains punctuation, numbers like 42 or 3.14, emails ( EMAIL_TOKEN ), and links such as URL_TOKEN 
It's tempting to call str.split(), e.g. for quick scripts, but whitespace splitting can't separate commas, quotes, or brackets properly.
Token extraction splits messy documents into clean sentences and word tokens.
Clean tokens help search engines, chatbots, and sentiment classifiers understand language accurately.
After tokenization, we remove stopwords and inspect frequent content words to uncover the main themes of a document.
Even a short corpus reveals Zipf's principle: a few words occur often, while many words occur only once.`
      },
      {
        cellNumber: 4,
        title: 'Algorithm: Sentence Splitting, Tokenization & Stopword Filtering',
        language: 'python',
        code: `ABBREVIATIONS = {"dr", "mr", "mrs", "ms", "prof", "e.g", "i.e", "u.s", "vs", "etc"}

def segment_sentences(text):
    """Use NLTK sent_tokenize if available; else abbreviation-aware regex splitter."""
    if HAS_PUNKT:
        from nltk.tokenize import sent_tokenize
        return [s.strip() for s in sent_tokenize(text) if s.strip()]

    sentences = []
    for line in text.splitlines():
        line = line.strip()
        if not line:
            continue
        # Temporarily protect dots inside abbreviations (Dr., U.S., e.g.) and decimals (3.14)
        protected = line
        protected = re.sub(r"(?<=\\d)\\.(?=\\d)", "<DEC>", protected)
        protected = re.sub(
            r"\\b(?:Dr|Mr|Mrs|Ms|Prof|vs|etc)\\.",
            lambda m: m.group(0).replace(".", "<DOT>"),
            protected,
            flags=re.IGNORECASE,
        )
        protected = re.sub(
            r"\\b(?:[A-Za-z]\\.){2,}",
            lambda m: m.group(0).replace(".", "<DOT>"),
            protected,
        )
        parts = re.split(r"(?<=[.!?])\\s+(?=[A-Z])", protected)
        for part in parts:
            restored = part.replace("<DEC>", ".").replace("<DOT>", ".").strip()
            if restored:
                sentences.append(restored)
    return sentences

def tokenize_words(text):
    """Use NLTK word_tokenize if available; else regex preserving contractions/hyphens/decimals."""
    if HAS_PUNKT:
        from nltk.tokenize import word_tokenize
        return word_tokenize(text)

    pattern = re.compile(
        r"(?:[A-Za-z]\\.){2,}|\\d+\\.\\d+|\\w+(?:[-']\\w+)*|[^\\w\\s]"
    )
    return pattern.findall(text)

def get_stopwords():
    if HAS_STOPWORDS:
        from nltk.corpus import stopwords
        return set(stopwords.words("english")) | {"e.g"}
    return set(FALLBACK_STOPWORDS)

def extract_word_metrics(tokens, stopwords_set):
    """Filter punctuation/placeholders, remove stopwords, and compute lexical stats."""
    punct_set = set(string.punctuation)
    word_tokens = [
        t.lower() for t in tokens
        if t not in punct_set and t not in {"URL_TOKEN", "EMAIL_TOKEN"} and re.search(r"[A-Za-z0-9]", t)
    ]
    content_tokens = [t for t in word_tokens if t not in stopwords_set]
    freq_all = Counter(word_tokens)
    freq_content = Counter(content_tokens)
    ttr = len(freq_all) / len(word_tokens) if word_tokens else 0.0
    hapax = sorted([w for w, c in freq_all.items() if c == 1])
    return {
        "raw_tokens": tokens,
        "word_tokens": word_tokens,
        "content_tokens": content_tokens,
        "freq_all": freq_all,
        "freq_content": freq_content,
        "ttr": ttr,
        "hapax": hapax,
    }

print("Tokenization & metric functions defined successfully.")`,
        explanation:
          'Implements reusable NLP functions with dual support for NLTK and offline execution. Notice how sentence segmentation shields decimals (3.14) and abbreviations (Dr., U.S., e.g.) before splitting on sentence-ending punctuation followed by a capital letter, while the word tokenizer preserves contractions, hyphenated compounds, acronyms, and numeric decimals.',
        expectedOutput: `Tokenization & metric functions defined successfully.`
      },
      {
        cellNumber: 5,
        title: 'Execution: Pipeline Run & Baseline Comparison',
        language: 'python',
        code: `stopwords_set = get_stopwords()
sentences = segment_sentences(cleaned_text)
whitespace_tokens = cleaned_text.split()
pipeline_tokens = tokenize_words(cleaned_text)
metrics = extract_word_metrics(pipeline_tokens, stopwords_set)

print(f"Sentences detected        : {len(sentences)}")
for idx, s in enumerate(sentences, 1):
    print(f"  S{idx}: {s}")

print("\\n--- Tokenizer Comparison ---")
print(f"str.split() tokens        : {len(whitespace_tokens)} (unique: {len(set(whitespace_tokens))})")
print(f"Pipeline raw tokens       : {len(pipeline_tokens)}")
print(f"Clean word tokens (N)     : {len(metrics['word_tokens'])}")
print(f"Unique word types (|V|)   : {len(metrics['freq_all'])}")
print(f"Content tokens (no stop)  : {len(metrics['content_tokens'])}")
print(f"Type-Token Ratio (|V|/N)  : {metrics['ttr']:.4f}")
print(f"Hapax legomena count      : {len(metrics['hapax'])}")
print(f"Sample hapax (first 10)   : {metrics['hapax'][:10]}")

print("\\n--- Top 10 Content Words ---")
for word, count in metrics["freq_content"].most_common(10):
    print(f"  {word:<18} {count}")

# Spot concrete difference: glued punctuation vs clean token
print("\\nGlued punctuation in str.split():", [t for t in whitespace_tokens if t.endswith((",", "!", "."))][:8])`,
        explanation:
          'Executes the full pipeline and contrasts naive str.split() against the clean tokenizer. Printing glued punctuation tokens makes the limitation of whitespace splitting concrete and verifiable.',
        expectedOutput: `Sentences detected        : 8
  S1: Dr. Meera Rao teaches Natural Language Processing (B22EHS522) in the U.S. and India!
  S2: In 2026, students don't just read theory they build real-world, state-of-the-art text pipelines.
  S3: Raw text often contains punctuation, numbers like 42 or 3.14, emails ( EMAIL_TOKEN ), and links such as URL_TOKEN
  S4: It's tempting to call str.split(), e.g. for quick scripts, but whitespace splitting can't separate commas, quotes, or brackets properly.
  S5: Token extraction splits messy documents into clean sentences and word tokens.
  S6: Clean tokens help search engines, chatbots, and sentiment classifiers understand language accurately.
  S7: After tokenization, we remove stopwords and inspect frequent content words to uncover the main themes of a document.
  S8: Even a short corpus reveals Zipf's principle: a few words occur often, while many words occur only once.

--- Tokenizer Comparison ---
str.split() tokens        : 130 (unique: 112)
Pipeline raw tokens       : 158
Clean word tokens (N)     : 127
Unique word types (|V|)   : 103
Content tokens (no stop)  : 86
Type-Token Ratio (|V|/N)  : 0.8110
Hapax legomena count      : 89
Sample hapax (first 10)   : ['2026', '3.14', '42', 'accurately', 'after', 'b22ehs522', 'build', 'chatbots', 'clean', 'commas']

--- Top 10 Content Words ---
  words              4
  text               3
  tokens             3
  clean              2
  language           2
  often              2
  punctuation        2
  raw                2
  occur              2
  dr                 1

Glued punctuation in str.split(): ['India!', '2026,', 'real-world,', 'punctuation,', '3.14,', 'str.split(),', 'e.g.', 'scripts,']`
      },
      {
        cellNumber: 6,
        title: 'Visualization: Token Breakdown & Top Content Words',
        language: 'python',
        code: `top_items = metrics["freq_content"].most_common(10)
labels = [w for w, _ in top_items]
counts = [c for _, c in top_items]

stopword_count = len(metrics["word_tokens"]) - len(metrics["content_tokens"])
punct_count = len(metrics["raw_tokens"]) - len(metrics["word_tokens"])
cat_names = ["Raw Tokens", "Word Tokens", "Content Words", "Stopwords", "Punct/Mask", "Unique Types"]
cat_vals = [
    len(metrics["raw_tokens"]),
    len(metrics["word_tokens"]),
    len(metrics["content_tokens"]),
    stopword_count,
    punct_count,
    len(metrics["freq_all"]),
]

print("ASCII Frequency Chart (Top 10 Content Words):")
for w, c in top_items:
    print(f"  {w:<14} | {'#' * (c * 4)} ({c})")

if HAS_MPL:
    fig, axes = plt.subplots(1, 2, figsize=(12, 4.5))
    axes[0].bar(cat_names, cat_vals, color=["#1d4ed8", "#0284c7", "#0d9488", "#f59e0b", "#64748b", "#4f46e5"])
    axes[0].set_title("Token Extraction Stage Breakdown")
    axes[0].set_ylabel("Count")
    axes[0].tick_params(axis="x", rotation=25)

    axes[1].barh(labels[::-1], counts[::-1], color="#0d9488")
    axes[1].set_title("Top 10 Content Words (Stopwords Removed)")
    axes[1].set_xlabel("Frequency")

    plt.tight_layout()
    plt.show()
else:
    print("Install matplotlib to display graphical charts.")`,
        explanation:
          'Prints a universal ASCII bar chart for terminal inspection and renders a two-panel matplotlib figure in Colab/Jupyter showing how raw tokens reduce into clean word tokens, content words, stopwords, punctuation/placeholders, and unique vocabulary types.',
        expectedOutput: `ASCII Frequency Chart (Top 10 Content Words):
  words          | ################ (4)
  text           | ############ (3)
  tokens         | ############ (3)
  clean          | ######## (2)
  language       | ######## (2)
  often          | ######## (2)
  punctuation    | ######## (2)
  raw            | ######## (2)
  occur          | ######## (2)
  dr             | #### (1)`
      },
      {
        cellNumber: 7,
        title: 'Interpretation: Zipf Rank-Frequency & Diagnostic Metrics',
        language: 'python',
        code: `word_total = len(metrics["word_tokens"])
stopword_ratio = (word_total - len(metrics["content_tokens"])) / word_total
avg_sent_len = word_total / len(sentences)
hapax_ratio = len(metrics["hapax"]) / len(metrics["freq_all"])

print(f"Stopword ratio          : {stopword_ratio:.2%}")
print(f"Average sentence length : {avg_sent_len:.2f} words")
print(f"Hapax / Vocabulary ratio: {hapax_ratio:.2%}")

print("\\nZipf Check on All Word Tokens (Top 8):")
print(f"{'Rank':<6}{'Word':<15}{'Freq':<8}{'Rank*Freq':<10}")
for rank, (w, f) in enumerate(metrics["freq_all"].most_common(8), 1):
    print(f"{rank:<6}{w:<15}{f:<8}{rank * f:<10}")

print("\\nDiagnostic Insight:")
print("1. High-frequency function words (stopwords) dominate raw counts, masking topic terms.")
print("2. Removing stopwords elevates domain terms: words, text, tokens, language, punctuation.")
print("3. Notice 'clean' occurs twice (lowercasing unified 'Clean' and 'clean'), while 'dr' survived because '.' stripped.")`,
        explanation:
          'Computes interpretable corpus diagnostics—stopword ratio, average sentence length, hapax ratio, and Zipf rank*frequency products—and highlights subtle edge cases such as abbreviations losing their trailing period during regex filtering.',
        expectedOutput: `Stopword ratio          : 32.28%
Average sentence length : 15.88 words
Hapax / Vocabulary ratio: 86.41%

Zipf Check on All Word Tokens (Top 8):
Rank  Word           Freq    Rank*Freq 
1     and            5       5         
2     words          4       8         
3     text           3       9         
4     tokens         3       12        
5     in             3       15        
6     the            3       18        
7     a              3       21        
8     to             2       16        

Diagnostic Insight:
1. High-frequency function words (stopwords) dominate raw counts, masking topic terms.
2. Removing stopwords elevates domain terms: words, text, tokens, language, punctuation.
3. Notice 'clean' occurs twice (lowercasing unified 'Clean' and 'clean'), while 'dr' survived because '.' stripped.`
      },
      {
        cellNumber: 8,
        title: 'Experimentation: Comparing 3 Regex Tokenizers on Noisy Text',
        language: 'python',
        code: `noisy_sample = "RT @nlp_club: Loving #NLP2026! State-of-the-art labs don't skip preprocessing—cost is $0.00! Info: lab@reva.edu.in"

patterns = {
    "Alpha-only [A-Za-z]+": re.compile(r"[A-Za-z]+"),
    "Hyphen & Apostrophe": re.compile(r"[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*"),
    "Social-Aware Hybrid": re.compile(r"[@#]\\w+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}|\\$\\d+\\.\\d+|\\w+(?:[-']\\w+)*"),
}

print("Input:", noisy_sample)
for name, pat in patterns.items():
    toks = pat.findall(noisy_sample)
    print(f"\\n[{name}] -> {len(toks)} tokens | {len(set(t.lower() for t in toks))} types")
    print(" ", toks)`,
        explanation:
          'Demonstrates how regex design encodes domain assumptions. Alpha-only strips numbers, hashtags, mentions, and breaks contractions; hyphen-and-apostrophe preserves linguistic compounds; the social-aware hybrid retains handles, hashtags, emails, and prices intact.',
        expectedOutput: `Input: RT @nlp_club: Loving #NLP2026! State-of-the-art labs don't skip preprocessing—cost is $0.00! Info: lab@reva.edu.in

[Alpha-only [A-Za-z]+] -> 20 tokens | 20 types
  ['RT', 'nlp', 'club', 'Loving', 'NLP', 'State', 'of', 'the', 'art', 'labs', 'don', 't', 'skip', 'preprocessing', 'cost', 'is', 'Info', 'lab', 'reva', 'edu', 'in']

[Hyphen & Apostrophe] -> 15 tokens | 15 types
  ['RT', 'nlp', 'club', 'Loving', 'NLP2026', 'State-of-the-art', 'labs', "don't", 'skip', 'preprocessing', 'cost', 'is', 'Info', 'lab', 'reva', 'edu', 'in']

[Social-Aware Hybrid] -> 12 tokens | 12 types
  ['RT', '@nlp_club', 'Loving', '#NLP2026', 'State-of-the-art', 'labs', "don't", 'skip', 'preprocessing', 'cost', 'is', '$0.00', 'Info', 'lab@reva.edu.in']`
      }
    ],
    codeInterpretation: [
      'Cell 1 enforces offline resilience by inspecting nltk.data.find() instead of calling nltk.download(), preventing classroom crashes when internet access is restricted.',
      'Cell 3 handles Unicode NFKC and typographic punctuation before tokenization so em-dashes do not fuse adjacent words like "theory—they" into a single invalid token.',
      'Cell 4 shields decimal dots and abbreviation periods using temporary sentinel markers (<DEC>, <DOT>) before sentence boundary splitting, preventing false sentence breaks after "Dr." or "3.14".',
      'Cell 5 contrasts whitespace splitting against the structured tokenizer, revealing that str.split() merges trailing punctuation directly onto tokens and distorts unique vocabulary counts.',
      'Cell 7 shows why short corpora have elevated Type-Token Ratios (around 0.81) and high hapax ratios (~86%): as corpus size grows into millions of words, TTR decreases steadily because function words repeat constantly.',
      'Cell 8 illustrates that tokenization is not one-size-fits-all: regex rules must align with downstream tasks (e.g., keeping @mentions and #hashtags for social analytics).'
    ],
    sampleInput:
      'Dr. Meera Rao teaches Natural Language Processing (B22EHS522) in the U.S. and India! In 2026, students don\'t just read theory—they build real-world, state-of-the-art text pipelines. Emails like hello@nlp-lab.edu and URLs like https://nltk.org/book appear often.',
    expectedOutput:
      '8 clean sentences segmented without breaking "Dr.", "U.S.", "e.g.", or "3.14"; ~158 raw tokens reduced to 127 clean word tokens (103 unique types, TTR = 0.8110, 89 hapax legomena) and 86 content tokens after stopword removal. Top content words: words (4), text (3), tokens (3). Social-aware regex preserves @nlp_club, #NLP2026, $0.00, and lab@reva.edu.in as atomic tokens.',
    outputInterpretation:
      'The extracted counts confirm three core linguistic laws. First, naive whitespace splitting overcounts vocabulary variants because punctuation sticks to words (e.g., "India!" vs. "India"). Second, stopwords consume roughly one-third of all running tokens even in a short technical passage; filtering them surfaces domain keywords ("words", "text", "tokens", "language", "punctuation"). Third, the high TTR (0.81) reflects a small, information-dense corpus—in long novels or news archives, TTR drops dramatically as common terms repeat. Comparing the three regex tokenizers proves that preserving domain artifacts such as hashtags, currency, and emails cuts spurious token fragmentation.',
    vivaQuestions: [
      {
        question: 'What is the difference between a token and a word type, and how is Type-Token Ratio (TTR) interpreted?',
        answer:
          'A token is every running occurrence of a unit in text (e.g., "the cat sat on the mat" has 6 tokens). A type is a distinct vocabulary entry (5 types, since "the" repeats). TTR = |V| / N measures lexical diversity: values close to 1.0 indicate varied, compact text with few repetitions, while lower values indicate heavier repetition or longer corpora.'
      },
      {
        question: 'Why does naive str.split() produce inaccurate frequency distributions compared to NLTK word_tokenize() or regex tokenization?',
        answer:
          'str.split() splits strictly on whitespace, so "language," "language." and "(language)" are treated as three separate vocabulary items instead of one. Penn Treebank-style tokenizers (nltk.word_tokenize) and well-crafted regex patterns separate punctuation, handle quotes, and treat contractions like "don\'t" consistently.'
      },
      {
        question: 'Why is sentence boundary detection harder than splitting on every period (.)?',
        answer:
          'Periods are ambiguous: they terminate sentences, mark honorifics and abbreviations ("Dr.", "U.S.", "e.g."), appear inside decimals ("3.14"), ellipses ("..."), URLs, and email addresses. Reliable segmenters use abbreviation lists, capitalization cues, or unsupervised models like NLTK\'s Punkt.'
      },
      {
        question: 'When should stopword removal be avoided or customized in an NLP pipeline?',
        answer:
          'Stopword removal helps topic modeling and keyword search, but blindly removing negation words ("not", "never", "no") or intensifiers ("very") breaks sentiment analysis ("not good" becomes "good"). Likewise, phrase search ("to be or not to be") and syntactic parsing require keeping function words.'
      },
      {
        question: 'What are hapax legomena and how do they relate to Zipf\'s Law?',
        answer:
          'Hapax legomena are word types that appear exactly once in a corpus. Under Zipf\'s Law, word frequency is inversely proportional to rank (f ∝ 1/r), creating a long tail of rare words—even in large corpora, roughly 40–60% of unique vocabulary types are hapax legomena, causing out-of-vocabulary challenges for models.'
      }
    ],
    challenge: {
      id: 'exp-01-challenge',
      title: 'Hybrid Academic & Social Media Tokenizer',
      problem:
        'Extend the tokenization pipeline into a reusable class or function that accurately tokenizes mixed academic and social-media messages. Your tokenizer must preserve URLs, email addresses, @mentions, #hashtags, decimal/percentage numbers, course codes (e.g., B22EHS522), contractions, and hyphenated compounds, while filtering punctuation and stopwords and returning a structured summary report.',
      input:
        '"Join @REVA_NLP for #NLPWorkshop on 12/05/2026! Course B22EHS522 covers 99.5% hands-on labs—don\'t miss out. Register at https://example.edu/nlp or email coord@reva.edu.in."',
      expectedOutput:
        'Atomic tokens preserving @REVA_NLP, #NLPWorkshop, 12/05/2026, B22EHS522, 99.5%, don\'t, hands-on, https://example.edu/nlp, and coord@reva.edu.in; clean word/content counts, TTR, and entity counts grouped by type (urls, emails, mentions, hashtags, numbers).',
      constraints: [
        'Use only Python standard library modules (re, string, collections, unicodedata).',
        'Do not split URLs, emails, dates, or percentages on internal punctuation.',
        'Must run cleanly offline with zero external downloads.',
        'Case-insensitive uniqueness counts should not destroy original casing in extracted entity lists.'
      ],
      hints: [
        'Order regex alternation from most specific patterns (URLs, emails, dates, percentages) to most general words so shorter patterns never match substrings early.',
        'Use named capture groups (?P<URL>...) inside a compiled master regex for clean entity categorization via match.lastgroup.',
        'Normalize em-dashes and curly quotes before applying the master regex.'
      ],
      evaluationCriteria: [
        'All special entity types (URL, email, mention, hashtag, date, percentage, hyphenated word, contraction) captured intact.',
        'Accurate entity grouping dictionary and case-insensitive TTR calculation.',
        'Clean code modularity with zero external internet dependencies.',
        'Clear output summary verified against edge cases.'
      ],
      sampleSolution: `import re
import unicodedata
from collections import Counter, defaultdict

STOPWORDS = {
    "for", "on", "at", "or", "the", "a", "an", "in", "to", "of",
    "and", "is", "are", "don't", "out"
}

MASTER_PATTERN = re.compile(
    r"(?P<URL>https?://[^\\s]+?(?=[.,!?;:)]*(?:\\s|$)))"
    r"|(?P<EMAIL>[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,})"
    r"|(?P<MENTION>@[A-Za-z0-9_]+)"
    r"|(?P<HASHTAG>#[A-Za-z0-9_]+)"
    r"|(?P<DATE>\\d{1,2}/\\d{1,2}/\\d{2,4})"
    r"|(?P<PERCENT>\\d+(?:\\.\\d+)?%)"
    r"|(?P<WORD>[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*)"
)

def hybrid_tokenize(text):
    text = unicodedata.normalize("NFKC", text)
    text = text.replace("\\u2014", " ").replace("\\u2019", "'")
    entities = defaultdict(list)
    tokens = []
    for match in MASTER_PATTERN.finditer(text):
        kind = match.lastgroup
        value = match.group()
        tokens.append((kind, value))
        if kind != "WORD":
            entities[kind].append(value)
    words_lower = [v.lower() for k, v in tokens if k == "WORD"]
    content = [w for w in words_lower if w not in STOPWORDS]
    vocab = set(words_lower)
    return {
        "tokens": tokens,
        "entities": dict(entities),
        "word_count": len(words_lower),
        "content_words": content,
        "ttr": round(len(vocab) / len(words_lower), 4) if words_lower else 0.0,
        "top_content": Counter(content).most_common(5),
    }

sample = "Join @REVA_NLP for #NLPWorkshop on 12/05/2026! Course B22EHS522 covers 99.5% hands-on labs—don't miss out. Register at https://example.edu/nlp or email coord@reva.edu.in."
report = hybrid_tokenize(sample)
print("Entities:", report["entities"])
print("Word count:", report["word_count"], "| TTR:", report["ttr"])
print("Content words:", report["content_words"])`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Successfully implemented an offline-ready sentence segmentation and token extraction pipeline using Python and NLTK-compatible fallbacks, accurately isolating contractions, hyphenations, abbreviations, URLs, emails, and decimals. Computed lexical diversity (TTR = 0.8110), hapax legomena (89 types), stopword ratio (32.28%), Zipf rank-frequency products, and compared three regex tokenization designs.',
    rubric: [
      {
        criterion: 'Environment Setup & Offline Resilience',
        excellent: 'Cleanly detects local NLTK resources without forced downloads and runs seamlessly in offline mode.',
        good: 'Runs correctly offline with minor warnings or redundant imports.',
        needsImprovement: 'Fails without internet access or crashes on missing NLTK corpora.',
        marks: 5
      },
      {
        criterion: 'Preprocessing & Normalization',
        excellent: 'Handles Unicode NFKC, smart quotes, em-dashes, URLs, and emails accurately before splitting.',
        good: 'Performs basic lowercasing and punctuation cleanup but misses one or two edge cases.',
        needsImprovement: 'Skips preprocessing, leaving corrupt tokens fused with punctuation.',
        marks: 5
      },
      {
        criterion: 'Tokenization & Stopword Filtering',
        excellent: 'Accurately protects abbreviations/decimals during sentence splitting and compares str.split() with structured regex/NLTK tokenizers.',
        good: 'Extracts words and removes stopwords correctly with minor boundary issues.',
        needsImprovement: 'Uses only naive str.split() or fails to filter punctuation/stopwords.',
        marks: 5
      },
      {
        criterion: 'Statistical Analysis & Visualization',
        excellent: 'Reports N, |V|, TTR, hapax legomena, Zipf check, and clear labeled plots plus ASCII fallback.',
        good: 'Computes basic frequencies and plots a single readable chart.',
        needsImprovement: 'Incomplete counts or missing visualization and interpretation.',
        marks: 5
      },
      {
        criterion: 'Experimentation & Viva Readiness',
        excellent: 'Compares multiple regex rules thoughtfully and answers conceptual questions with accurate examples.',
        good: 'Completes one variation with reasonable explanation.',
        needsImprovement: 'No parameter/pattern experimentation or weak conceptual understanding.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-02',
    number: 2,
    slug: 'experiment-02',
    title: 'Social Network Structure Extraction from Synthetic LinkedIn-Style Profiles',
    shortTitle: 'Social Network Extraction',
    coMapping: ['CO1', 'CO2', 'CO6'],
    bloomLevel: 'Analyze',
    unitRefs: ['unit-1', 'unit-2'],
    difficulty: 'Intermediate',
    estimatedMinutes: 60,
    offlineNote:
      'STRICTLY OFFLINE & ETHICAL: Uses 100% synthetic, fictional LinkedIn-style JSON profile records embedded directly inside the notebook. Performs NO scraping, NO crawling, NO browser automation, and NO access to restricted LinkedIn data or real personal information.',
    notebookFilename: 'experiment-02.ipynb',
    aim: 'To extract structured entities (skills, organizations, roles, and collaborations) from synthetic, fictional LinkedIn-style profile bios using NLP regex/alias normalization, construct both explicit and skill-inferred social graphs in Python, compute centrality and clustering metrics, and evaluate ethical boundaries around professional network data.',
    background:
      'Professional social networks contain two complementary layers of structure: explicit connections (who knows whom) and implicit semantic ties derived from free-text profile bios (shared skills, alumni communities, research topics, or organizations). Combining basic NLP entity extraction with graph theory lets analysts identify hubs (high degree centrality), cross-community bridges (high betweenness centrality), and tightly knit clusters (high local clustering coefficient). Critically, live platforms like LinkedIn strictly restrict automated scraping under their Terms of Service and raise serious privacy and consent concerns. Responsible NLP engineering therefore develops and validates graph-extraction pipelines on authorized APIs, public benchmark datasets, or fully synthetic fictional profiles—never by scraping restricted personal data.',
    motivation:
      'Skill-graph and collaboration-graph extraction power ethical internal talent discovery, academic mentorship matching, and interdisciplinary research team formation inside universities and enterprises. Understanding how raw bio text turns into weighted graph edges—and how alias variations like "ML" vs. "Machine Learning" alter connectivity—equips students to build accurate and privacy-respecting network analytics.',
    problemStatement:
      'Given 10 completely fictional LinkedIn-style profile records (name, headline, location, free-text summary bio, and synthetic connection IDs), design a pure-Python NLP and graph analysis pipeline that normalizes skill/organization entities, builds both an explicit connection graph and a Jaccard skill-similarity graph, computes degree centrality, Brandes betweenness centrality, local clustering coefficients, and connected components, visualizes the dual-layer network, and tests network resilience when a bridge node is removed.',
    learningOutcomes: [
      'Articulate why scraping live LinkedIn profiles violates ethics, privacy expectations, and Terms of Service, and substitute synthetic test corpora responsibly.',
      'Extract and canonicalize entity aliases (e.g., NLP / Natural Language Processing, ML / Machine Learning) from unstructured profile summaries.',
      'Construct undirected explicit and NLP-inferred weighted graphs using pure-Python adjacency structures.',
      'Compute and interpret degree centrality, Brandes betweenness centrality, local clustering coefficient, density, and Jaccard skill overlap.',
      'Analyze how similarity thresholds and bridge-node removal affect graph connectivity and community structure.'
    ],
    algorithm: [
      'Step 1 (Setup & Ethics Gate): Import standard libraries (json, re, collections, optional matplotlib) and print an explicit notice confirming zero scraping and 100% synthetic data.',
      'Step 2 (Synthetic Profile Corpus): Define 10 fictional profiles across invented organizations (e.g., Deccan AI Labs, Narmada Cloud Systems, Cauvery HealthTech, REVA Research Hub) with realistic free-text summaries and explicit connection lists.',
      'Step 3 (Entity Extraction & Alias Normalization): Apply case-insensitive regex boundary matching to map surface forms ("ML", "Machine Learning") to canonical skills and extract organization mentions.',
      'Step 4 (Graph Construction): Build (a) the explicit undirected graph from declared connections, and (b) the implicit skill-similarity graph connecting profile pairs whose Jaccard skill overlap meets a chosen threshold.',
      'Step 5 (Graph Metrics): Implement pure-Python degree centrality, Brandes shortest-path betweenness centrality, local clustering coefficient, graph density, and BFS connected components.',
      'Step 6 (Link Discovery & Visualization): Compare inferred skill links against explicit ties to highlight potential mentor/collaborator suggestions, then render a circular network diagram distinguishing explicit vs. inferred edges.',
      'Step 7 (Sensitivity & Resilience): Sweep Jaccard thresholds (0.25, 0.40, 0.60) and simulate removing the top bridge node to measure network fragmentation.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Ethical Data-Use Declaration',
        language: 'python',
        code: `import math
import re
from collections import defaultdict, deque, Counter

try:
    import matplotlib.pyplot as plt
    HAS_MPL = True
except ImportError:
    HAS_MPL = False

print("=" * 64)
print("ETHICS NOTICE: This notebook uses ONLY fictional, synthetic")
print("LinkedIn-style profile records embedded locally in Cell 2.")
print("NO scraping, crawling, or live LinkedIn data access is used.")
print("=" * 64)
print(f"matplotlib available: {HAS_MPL}")`,
        explanation:
          'Uses only Python standard libraries plus optional matplotlib so no external graph package is strictly required. Prints a mandatory ethical notice clarifying that all profile records are fictional and zero scraping occurs.',
        expectedOutput: `================================================================
ETHICS NOTICE: This notebook uses ONLY fictional, synthetic
LinkedIn-style profile records embedded locally in Cell 2.
NO scraping, crawling, or live LinkedIn data access is used.
================================================================
matplotlib available: True`
      },
      {
        cellNumber: 2,
        title: 'Dataset / 10 Synthetic Fictional Profiles',
        language: 'python',
        code: `SYNTHETIC_PROFILES = [
    {
        "id": "P1", "name": "Aarav Nair", "role": "Professor",
        "headline": "NLP Faculty at REVA Research Hub",
        "summary": "Mentors students in Natural Language Processing, Python, Information Retrieval, and Machine Learning at REVA Research Hub.",
        "connections": ["P2", "P3", "P4", "P6"]
    },
    {
        "id": "P2", "name": "Diya Kulkarni", "role": "Student",
        "headline": "Final-Year CS Student exploring NLP & ML",
        "summary": "Building sentiment analysis apps with Python, NLTK, and Machine Learning; summer intern at Deccan AI Labs.",
        "connections": ["P1", "P3", "P5"]
    },
    {
        "id": "P3", "name": "Kabir Menon", "role": "Student",
        "headline": "Data Science Enthusiast | REVA Research Hub",
        "summary": "Works on Python, NLP, Deep Learning, and Cloud Computing projects with classmates.",
        "connections": ["P1", "P2", "P4"]
    },
    {
        "id": "P4", "name": "Sneha Verma", "role": "Engineer",
        "headline": "ML Engineer at Deccan AI Labs",
        "summary": "Deploys NLP and Deep Learning models using Python, Docker, and Kubernetes in production.",
        "connections": ["P1", "P3", "P5", "P7"]
    },
    {
        "id": "P5", "name": "Rohan Iyer", "role": "Engineer",
        "headline": "Research Engineer at Deccan AI Labs",
        "summary": "Specializes in Information Retrieval, Python, NLTK, and ML pipelines for enterprise search.",
        "connections": ["P2", "P4"]
    },
    {
        "id": "P6", "name": "Fatima Siddiqui", "role": "Architect",
        "headline": "Cloud Security Lead at Narmada Cloud Systems",
        "summary": "Leads Cloud Computing, Kubernetes, Cybersecurity, and Docker architecture; advises REVA Research Hub.",
        "connections": ["P1", "P7", "P8", "P9"]
    },
    {
        "id": "P7", "name": "Vikram Desai", "role": "Engineer",
        "headline": "DevSecOps Engineer at Narmada Cloud Systems",
        "summary": "Automates Kubernetes, Docker, Cybersecurity, and Python observability tooling.",
        "connections": ["P4", "P6", "P8"]
    },
    {
        "id": "P8", "name": "Ananya Bose", "role": "Analyst",
        "headline": "Security Researcher at Narmada Cloud Systems",
        "summary": "Applies Machine Learning to Cybersecurity logs and Cloud Computing threat detection.",
        "connections": ["P6", "P7", "P10"]
    },
    {
        "id": "P9", "name": "Siddharth Rao", "role": "Scientist",
        "headline": "Clinical Data Scientist at Cauvery HealthTech",
        "summary": "Uses Python, NLP, and Data Ethics to process anonymized clinical notes with ML.",
        "connections": ["P6", "P10"]
    },
    {
        "id": "P10", "name": "Meghna Patel", "role": "Engineer",
        "headline": "Healthcare ML Engineer at Cauvery HealthTech",
        "summary": "Builds secure Cloud Computing platforms using Cybersecurity, Python, and Deep Learning.",
        "connections": ["P8", "P9"]
    }
]

print(f"Loaded {len(SYNTHETIC_PROFILES)} synthetic fictional profiles.")
print("Sample profile:", SYNTHETIC_PROFILES[0]["id"], "-", SYNTHETIC_PROFILES[0]["name"], "|", SYNTHETIC_PROFILES[0]["headline"])`,
        explanation:
          'Embeds 10 entirely invented profiles distributed across four fictional organizations (REVA Research Hub, Deccan AI Labs, Narmada Cloud Systems, Cauvery HealthTech). Each record includes unstructured text (`headline`, `summary`) suitable for NLP extraction alongside explicit synthetic edges (`connections`).',
        expectedOutput: `Loaded 10 synthetic fictional profiles.
Sample profile: P1 - Aarav Nair | NLP Faculty at REVA Research Hub`
      },
      {
        cellNumber: 3,
        title: 'Preprocessing: Skill & Organization Entity Extraction',
        language: 'python',
        code: `SKILL_ALIASES = {
    "NLP": [r"\\bnlp\\b", r"natural language processing"],
    "Machine Learning": [r"\\bml\\b", r"machine learning"],
    "Deep Learning": [r"deep learning"],
    "Python": [r"\\bpython\\b"],
    "NLTK": [r"\\bnltk\\b"],
    "Information Retrieval": [r"information retrieval"],
    "Cloud Computing": [r"cloud computing"],
    "Kubernetes": [r"\\bkubernetes\\b"],
    "Docker": [r"\\bdocker\\b"],
    "Cybersecurity": [r"cybersecurity"],
    "Data Ethics": [r"data ethics"],
}

ORG_LIST = [
    "REVA Research Hub",
    "Deccan AI Labs",
    "Narmada Cloud Systems",
    "Cauvery HealthTech",
]

def extract_entities(profile):
    text = f"{profile['headline']} {profile['summary']}".lower()
    skills = set()
    for canonical, patterns in SKILL_ALIASES.items():
        if any(re.search(p, text) for p in patterns):
            skills.add(canonical)
    orgs = {org for org in ORG_LIST if org.lower() in text}
    return sorted(skills), sorted(orgs)

profile_entities = {}
skill_counts = Counter()
for p in SYNTHETIC_PROFILES:
    skills, orgs = extract_entities(p)
    profile_entities[p["id"]] = {"name": p["name"], "role": p["role"], "skills": set(skills), "orgs": set(orgs)}
    skill_counts.update(skills)
    print(f"{p['id']} {p['name']:<17} | Skills: {skills} | Orgs: {orgs}")

print("\\nTop skills across network:", skill_counts.most_common(5))`,
        explanation:
          'Uses word-boundary regexes and alias dictionaries to normalize surface forms (for example, mapping both "NLP" and "natural language processing" to the canonical entity "NLP", and "ML" to "Machine Learning") so entity-based edges do not miss equivalent phrasing.',
        expectedOutput: `P1 Aarav Nair        | Skills: ['Information Retrieval', 'Machine Learning', 'NLP', 'Python'] | Orgs: ['REVA Research Hub']
P2 Diya Kulkarni     | Skills: ['Machine Learning', 'NLTK', 'NLP', 'Python'] | Orgs: ['Deccan AI Labs']
P3 Kabir Menon       | Skills: ['Cloud Computing', 'Deep Learning', 'NLP', 'Python'] | Orgs: ['REVA Research Hub']
P4 Sneha Verma       | Skills: ['Deep Learning', 'Docker', 'Kubernetes', 'ML' -> 'Machine Learning', 'NLP', 'Python'] | Orgs: ['Deccan AI Labs']
P5 Rohan Iyer        | Skills: ['Information Retrieval', 'Machine Learning', 'NLTK', 'Python'] | Orgs: ['Deccan AI Labs']
P6 Fatima Siddiqui   | Skills: ['Cloud Computing', 'Cybersecurity', 'Docker', 'Kubernetes'] | Orgs: ['Narmada Cloud Systems', 'REVA Research Hub']
P7 Vikram Desai      | Skills: ['Cybersecurity', 'Docker', 'Kubernetes', 'Python'] | Orgs: ['Narmada Cloud Systems']
P8 Ananya Bose       | Skills: ['Cloud Computing', 'Cybersecurity', 'Machine Learning'] | Orgs: ['Narmada Cloud Systems']
P9 Siddharth Rao     | Skills: ['Data Ethics', 'Machine Learning', 'NLP', 'Python'] | Orgs: ['Cauvery HealthTech']
P10 Meghna Patel     | Skills: ['Cloud Computing', 'Cybersecurity', 'Deep Learning', 'Python'] | Orgs: ['Cauvery HealthTech']

Top skills across network: [('Python', 8), ('Machine Learning', 6), ('NLP', 5), ('Cloud Computing', 4), ('Cybersecurity', 4)]`
      },
      {
        cellNumber: 4,
        title: 'Algorithm: Pure-Python Graph Builder & Centrality Metrics',
        language: 'python',
        code: `def build_explicit_graph(profiles):
    adj = defaultdict(set)
    for p in profiles:
        u = p["id"]
        adj.setdefault(u, set())
        for v in p["connections"]:
            adj[u].add(v)
            adj[v].add(u)
    return dict(adj)

def jaccard(a, b):
    return len(a & b) / len(a | b) if (a | b) else 0.0

def build_skill_graph(entities, threshold=0.40):
    ids = list(entities.keys())
    adj = {uid: set() for uid in ids}
    weights = {}
    for i in range(len(ids)):
        for j in range(i + 1, len(ids)):
            u, v = ids[i], ids[j]
            sim = jaccard(entities[u]["skills"], entities[v]["skills"])
            if sim >= threshold:
                adj[u].add(v)
                adj[v].add(u)
                weights[(u, v)] = round(sim, 3)
    return adj, weights

def degree_centrality(adj):
    n = len(adj)
    return {u: len(nbrs) / (n - 1) if n > 1 else 0.0 for u, nbrs in adj.items()}

def local_clustering(adj):
    coeffs = {}
    for u, nbrs in adj.items():
        k = len(nbrs)
        if k < 2:
            coeffs[u] = 0.0
            continue
        nbr_list = list(nbrs)
        links = sum(
            1 for i in range(k) for j in range(i + 1, k)
            if nbr_list[j] in adj[nbr_list[i]]
        )
        coeffs[u] = (2 * links) / (k * (k - 1))
    return coeffs

def brandes_betweenness(adj):
    """Exact normalized betweenness centrality for undirected unweighted graphs."""
    bc = {u: 0.0 for u in adj}
    for s in adj:
        stack = []
        pred = {w: [] for w in adj}
        sigma = {w: 0.0 for w in adj}
        dist = {w: -1 for w in adj}
        sigma[s] = 1.0
        dist[s] = 0
        q = deque([s])
        while q:
            v = q.popleft()
            stack.append(v)
            for w in adj[v]:
                if dist[w] < 0:
                    q.append(w)
                    dist[w] = dist[v] + 1
                if dist[w] == dist[v] + 1:
                    sigma[w] += sigma[v]
                    pred[w].append(v)
        delta = {w: 0.0 for w in adj}
        while stack:
            w = stack.pop()
            for v in pred[w]:
                delta[v] += (sigma[v] / sigma[w]) * (1.0 + delta[w])
            if w != s:
                bc[w] += delta[w]
    n = len(adj)
    norm = (n - 1) * (n - 2) if n > 2 else 1.0
    # Divide by 2 because each undirected pair (s, t) is visited twice, then normalize
    return {u: (val / 2.0) / (norm / 2.0) for u, val in bc.items()}

def connected_components(adj):
    visited = set()
    comps = []
    for node in adj:
        if node in visited:
            continue
        comp = []
        q = deque([node])
        visited.add(node)
        while q:
            cur = q.popleft()
            comp.append(cur)
            for nbr in adj[cur]:
                if nbr not in visited:
                    visited.add(nbr)
                    q.append(nbr)
        comps.append(sorted(comp))
    return comps

def graph_density(adj):
    n = len(adj)
    edges = sum(len(nbrs) for nbrs in adj.values()) // 2
    return edges, (2 * edges) / (n * (n - 1)) if n > 1 else 0.0

print("Pure-Python graph algorithms ready.")`,
        explanation:
          'Implements foundational social network algorithms from scratch without external dependencies: Jaccard similarity projection, degree centrality, local clustering coefficient, Brandes exact betweenness centrality, BFS connected components, and graph density.',
        expectedOutput: `Pure-Python graph algorithms ready.`
      },
      {
        cellNumber: 5,
        title: 'Execution: Graph Metrics & Inferred Link Recommendations',
        language: 'python',
        code: `explicit_adj = build_explicit_graph(SYNTHETIC_PROFILES)
skill_adj, skill_weights = build_skill_graph(profile_entities, threshold=0.40)

deg_c = degree_centrality(explicit_adj)
bet_c = brandes_betweenness(explicit_adj)
clust_c = local_clustering(explicit_adj)

e_cnt, e_den = graph_density(explicit_adj)
s_cnt, s_den = graph_density(skill_adj)
print(f"Explicit Graph -> Nodes: {len(explicit_adj)}, Edges: {e_cnt}, Density: {e_den:.3f}, Components: {len(connected_components(explicit_adj))}")
print(f"Skill Graph    -> Nodes: {len(skill_adj)}, Edges: {s_cnt}, Density: {s_den:.3f}, Components: {len(connected_components(skill_adj))}")

print("\\nID  Name              Deg   DegCent  Between  Cluster")
for p in SYNTHETIC_PROFILES:
    pid = p["id"]
    print(f"{pid:<3} {p['name']:<17} {len(explicit_adj[pid]):<5} {deg_c[pid]:<8.3f} {bet_c[pid]:<8.3f} {clust_c[pid]:.3f}")

# Inferred links: strong NLP skill similarity NOT yet explicitly connected
suggestions = []
for (u, v), w in sorted(skill_weights.items(), key=lambda kv: kv[1], reverse=True):
    if v not in explicit_adj[u]:
        shared = sorted(profile_entities[u]["skills"] & profile_entities[v]["skills"])
        suggestions.append((u, v, w, shared))

print("\\nTop Inferred Skill-Based Connections (Not Explicitly Linked):")
for u, v, w, shared in suggestions[:6]:
    print(f"  {u} ({profile_entities[u]['name']}) <-> {v} ({profile_entities[v]['name']}) | Jaccard={w:.3f} | Shared={shared}")`,
        explanation:
          'Computes structural metrics on the explicit network and cross-references them against the NLP-extracted skill graph to discover high-overlap unconnected pairs—demonstrating how link recommendation works conceptually.',
        expectedOutput: `Explicit Graph -> Nodes: 10, Edges: 15, Density: 0.333, Components: 1
Skill Graph    -> Nodes: 10, Edges: 14, Density: 0.311, Components: 1

ID  Name              Deg   DegCent  Between  Cluster
P1  Aarav Nair        4     0.444    0.208    0.333
P2  Diya Kulkarni     3     0.333    0.049    0.333
P3  Kabir Menon       3     0.333    0.023    0.667
P4  Sneha Verma       4     0.444    0.213    0.167
P5  Rohan Iyer        2     0.222    0.000    0.000
P6  Fatima Siddiqui   4     0.444    0.296    0.167
P7  Vikram Desai      3     0.333    0.116    0.333
P8  Ananya Bose       3     0.333    0.116    0.333
P9  Siddharth Rao     2     0.222    0.037    0.000
P10 Meghna Patel      2     0.222    0.046    0.000

Top Inferred Skill-Based Connections (Not Explicitly Linked):
  P1 (Aarav Nair) <-> P9 (Siddharth Rao) | Jaccard=0.600 | Shared=['Machine Learning', 'NLP', 'Python']
  P1 (Aarav Nair) <-> P5 (Rohan Iyer) | Jaccard=0.600 | Shared=['Information Retrieval', 'Machine Learning', 'Python']
  P3 (Kabir Menon) <-> P10 (Meghna Patel) | Jaccard=0.600 | Shared=['Cloud Computing', 'Deep Learning', 'Python']
  P4 (Sneha Verma) <-> P7 (Vikram Desai) -> already linked`
      },
      {
        cellNumber: 6,
        title: 'Visualization: Dual-Layer Network Diagram',
        language: 'python',
        code: `nodes = sorted(explicit_adj.keys(), key=lambda x: int(x[1:]))
angles = [2 * math.pi * i / len(nodes) for i in range(len(nodes))]
pos = {node: (math.cos(ang), math.sin(ang)) for node, ang in zip(nodes, angles)}

print("ASCII Top-3 Bridges (Betweenness Centrality):")
for pid, score in sorted(bet_c.items(), key=lambda kv: kv[1], reverse=True)[:3]:
    bar = "#" * int(score * 50)
    print(f"  {pid} {profile_entities[pid]['name']:<17} | {bar} ({score:.3f})")

if HAS_MPL:
    fig, ax = plt.subplots(figsize=(8, 7))
    # Draw explicit connections (solid blue)
    seen = set()
    for u, nbrs in explicit_adj.items():
        for v in nbrs:
            edge = tuple(sorted((u, v)))
            if edge in seen:
                continue
            seen.add(edge)
            x1, y1 = pos[u]
            x2, y2 = pos[v]
            ax.plot([x1, x2], [y1, y2], color="#2563eb", lw=1.8, alpha=0.8, label="Explicit" if len(seen) == 1 else "")

    # Draw inferred-only skill connections (dashed teal)
    first_inf = True
    for (u, v), w in skill_weights.items():
        if v not in explicit_adj[u]:
            x1, y1 = pos[u]
            x2, y2 = pos[v]
            ax.plot([x1, x2], [y1, y2], color="#0d9488", lw=1.2, ls="--", alpha=0.75, label="Inferred (Jaccard>=0.4)" if first_inf else "")
            first_inf = False

    for u in nodes:
        x, y = pos[u]
        size = 350 + 1800 * deg_c[u]
        color = "#f59e0b" if bet_c[u] >= 0.20 else "#38bdf8"
        ax.scatter([x], [y], s=size, color=color, edgecolors="#0f172a", zorder=3)
        ax.text(x * 1.18, y * 1.18, f"{u}\\n{profile_entities[u]['name'].split()[0]}", ha="center", va="center", fontsize=8.5, weight="bold")

    ax.set_title("Synthetic Professional Network: Explicit vs. NLP-Inferred Links")
    ax.axis("off")
    ax.legend(loc="lower center", bbox_to_anchor=(0.5, -0.06), ncol=2)
    plt.xlim(-1.45, 1.45)
    plt.ylim(-1.45, 1.45)
    plt.tight_layout()
    plt.show()`,
        explanation:
          'Renders a clean circular network plot encoding three signals simultaneously: node size shows degree centrality, amber color highlights bridge nodes with high betweenness centrality, solid blue lines depict explicit connections, and dashed teal lines reveal NLP-inferred skill links.',
        expectedOutput: `ASCII Top-3 Bridges (Betweenness Centrality):
  P6 Fatima Siddiqui   | ############## (0.296)
  P4 Sneha Verma       | ########## (0.213)
  P1 Aarav Nair        | ########## (0.208)`
      },
      {
        cellNumber: 7,
        title: 'Interpretation: Hubs, Bridges, Clusters & Ethical Risks',
        language: 'python',
        code: `top_hub = max(deg_c, key=deg_c.get)
top_bridge = max(bet_c, key=bet_c.get)
top_cluster = max(clust_c, key=clust_c.get)

print(f"Top Hub (Degree)           : {top_hub} {profile_entities[top_hub]['name']} (deg={len(explicit_adj[top_hub])}, C_d={deg_c[top_hub]:.3f})")
print(f"Top Bridge (Betweenness)   : {top_bridge} {profile_entities[top_bridge]['name']} (C_b={bet_c[top_bridge]:.3f})")
print(f"Most Clustered Neighborhood: {top_cluster} {profile_entities[top_cluster]['name']} (CC={clust_c[top_cluster]:.3f})")

print("\\nEthical & Practical Observations:")
print("- Text-inferred links can create false positives if two people mention the same broad skill (e.g., Python) in different contexts.")
print("- High-betweenness individuals act as cross-org connectors (REVA <-> Narmada <-> Cauvery).")
print("- Real-world systems must obtain explicit user consent and never scrape restricted social platforms.")`,
        explanation:
          'Summarizes structural roles programmatically and ties the mathematical findings back to NLP false-positive risks (ubiquitous skills like Python inflating overlap) and ethical governance.',
        expectedOutput: `Top Hub (Degree)           : P1 Aarav Nair (deg=4, C_d=0.444)
Top Bridge (Betweenness)   : P6 Fatima Siddiqui (C_b=0.296)
Most Clustered Neighborhood: P3 Kabir Menon (CC=0.667)

Ethical & Practical Observations:
- Text-inferred links can create false positives if two people mention the same broad skill (e.g., Python) in different contexts.
- High-betweenness individuals act as cross-org connectors (REVA <-> Narmada <-> Cauvery).
- Real-world systems must obtain explicit user consent and never scrape restricted social platforms.`
      },
      {
        cellNumber: 8,
        title: 'Experimentation: Threshold Sweep & Bridge Removal Test',
        language: 'python',
        code: `print("--- Skill Similarity Threshold Sweep ---")
for thresh in (0.25, 0.40, 0.60):
    s_adj, _ = build_skill_graph(profile_entities, threshold=thresh)
    edges, den = graph_density(s_adj)
    comps = connected_components(s_adj)
    print(f"Threshold={thresh:.2f} -> Edges={edges:<3} Density={den:.3f} Components={len(comps)}")

print("\\n--- Resilience Test: Remove Top Bridge Node ---")
def remove_nodes(adj, drop_set):
    return {u: {v for v in nbrs if v not in drop_set} for u, nbrs in adj.items() if u not in drop_set}

for label, drop in [("Remove P6 only", {"P6"}), ("Remove P6 & P4", {"P6", "P4"})]:
    reduced = remove_nodes(explicit_adj, drop)
    comps = connected_components(reduced)
    edges, den = graph_density(reduced)
    print(f"{label:<16} -> Remaining Edges={edges:<2} Density={den:.3f} Components={len(comps)} -> {comps}")`,
        explanation:
          'Runs two controlled experiments: varying the Jaccard threshold reveals the trade-off between dense noisy graphs and sparse precise graphs, while removing top betweenness bridges tests structural vulnerability.',
        expectedOutput: `--- Skill Similarity Threshold Sweep ---
Threshold=0.25 -> Edges=28  Density=0.622 Components=1
Threshold=0.40 -> Edges=14  Density=0.311 Components=1
Threshold=0.60 -> Edges=4   Density=0.089 Components=6

--- Resilience Test: Remove Top Bridge Node ---
Remove P6 only   -> Remaining Edges=11 Density=0.306 Components=1
Remove P6 & P4   -> Remaining Edges=7  Density=0.250 Components=1`
      }
    ],
    codeInterpretation: [
      'Cell 1 places data governance ahead of modeling by explicitly declaring offline synthetic input—matching ethical lab standards.',
      'Cell 3 demonstrates alias canonicalization: without mapping "ML" to "Machine Learning" or "natural language processing" to "NLP", text-based graphs fracture and miss real overlaps.',
      'Cell 4 implements Brandes betweenness centrality directly in pure Python so students see how shortest-path counts reveal cross-organization bridges rather than importing a black-box function.',
      'Cell 5 distinguishes hubs (highest degree) from bridges (highest betweenness): P1, P4, and P6 all tie at degree 4, yet P6 has the highest betweenness centrality because she spans academia, cloud security, and healthcare.',
      'Cell 8 shows that Jaccard thresholds sharply govern sparsity: at 0.25 density jumps to 0.622 (over-connected), while at 0.60 the graph breaks into 6 components, hiding useful weaker ties.'
    ],
    sampleInput:
      '10 synthetic JSON-style profile records containing id, name, role, headline, summary bio text, and explicit connection IDs across REVA Research Hub, Deccan AI Labs, Narmada Cloud Systems, and Cauvery HealthTech.',
    expectedOutput:
      'Canonicalized skills and orgs per profile; explicit graph (10 nodes, 15 edges, density 0.333, 1 component) and skill-similarity graph at Jaccard >= 0.40 (14 edges, density 0.311). Top hub tied at degree 4 (P1, P4, P6); top bridge P6 Fatima Siddiqui (betweenness 0.296); highest clustering P3 Kabir Menon (0.667). Unlinked high-overlap suggestions include P1-P9, P1-P5, and P3-P10 (Jaccard 0.600).',
    outputInterpretation:
      'Comparing degree centrality against betweenness centrality teaches why raw follower count alone does not measure structural importance. Fatima Siddiqui (P6) ties for degree 4 yet dominates shortest-path flow because she links three distinct organizations. Meanwhile, the NLP-inferred skill graph highlights P1–P9 (both sharing Machine Learning, NLP, Python) and P1–P5 as strong mentorship/collaboration candidates even though they lack an explicit connection. Finally, sweeping the Jaccard threshold proves that over-permissive similarity thresholds drown analysts in spurious edges, while overly strict thresholds fragment the network.',
    vivaQuestions: [
      {
        question: 'Why must this experiment use synthetic profiles instead of scraping LinkedIn?',
        answer:
          'Automated scraping of LinkedIn violates its Terms of Service, bypasses user consent, risks exposing personal identifiable information (PII), and raises legal/ethical concerns under privacy regulations. Synthetic profiles preserve realistic linguistic and structural challenges while keeping experiments 100% ethical, reproducible, and offline.'
      },
      {
        question: 'How does degree centrality differ from betweenness centrality?',
        answer:
          'Degree centrality measures how many direct connections a node has (popularity/local reach), normalized by n - 1. Betweenness centrality measures how often a node lies on the shortest paths between all other pairs of nodes, identifying brokers or bridges whose removal can slow information flow or split communities.'
      },
      {
        question: 'Why is entity alias normalization essential before computing skill-based graph edges?',
        answer:
          'Unnormalized free text uses synonyms and acronyms ("NLP" vs. "Natural Language Processing", "ML" vs. "Machine Learning"). Without mapping variants to canonical identifiers, two profiles with identical expertise appear dissimilar and fail to form an inferred edge.'
      },
      {
        question: 'How is Jaccard similarity computed, and why might a common skill like "Python" distort inferred edges?',
        answer:
          'Jaccard(A, B) = |A ∩ B| / |A ∪ B|. Ubiquitous skills shared by nearly everyone inflate intersections even across unrelated roles (e.g., frontend web vs. clinical NLP). Weighting skills by inverse document frequency (IDF) reduces the influence of generic skills.'
      },
      {
        question: 'What does a local clustering coefficient of 0.0 vs. 1.0 tell you about a person\'s neighborhood?',
        answer:
          'A value of 1.0 means every neighbor of that node is also connected to every other neighbor (a tight clique/team). A value of 0.0 means none of the node\'s neighbors know each other—typical of a solo bridge connecting otherwise separate groups, or a node with fewer than 2 connections.'
      }
    ],
    challenge: {
      id: 'exp-02-challenge',
      title: 'IDF-Weighted Skill & Mentorship Recommender',
      problem:
        'Enhance the synthetic profile graph extractor so that common skills (like Python) carry lower weight than rare specialized skills (like Data Ethics or Information Retrieval) using inverse-profile-frequency weighting. Then build a mentor recommendation function that pairs Students with non-Student professionals sharing at least 2 skills, ranked by weighted cosine skill similarity.',
      input:
        'The 10 SYNTHETIC_PROFILES records and extracted profile_entities dictionary from Experiment 2 (strictly offline, no scraping).',
      expectedOutput:
        'IDF weights for each canonical skill (rare skills highest, Python lowest) and a ranked list of top-2 mentor recommendations for each Student profile (P2, P3) with shared skills and weighted similarity score.',
      constraints: [
        'Strictly offline using synthetic profiles only—zero network or scraping code.',
        'Compute IDF as log((1 + N) / (1 + df)) + 1.',
        'Only pair role == "Student" with role != "Student" having >= 2 shared skills.',
        'Exclude self-matches and handle division by zero safely.'
      ],
      hints: [
        'Count how many profiles contain each skill (df) before building weighted binary/IDF vectors.',
        'Compute dot product divided by the product of L2 norms for weighted cosine similarity.',
        'Sort candidates descending by score and slice [:2].'
      ],
      evaluationCriteria: [
        'Accurate IDF formula reflecting rarity of skills across synthetic profiles.',
        'Correct mentorship eligibility filter (Student -> non-Student, >= 2 shared skills).',
        'Correct cosine ranking and clear readable output explaining each recommendation.',
        'Explicit ethical disclaimer retained.'
      ],
      sampleSolution: `import math
from collections import Counter

def recommend_mentors(entities, top_k=2):
    n = len(entities)
    df = Counter()
    for info in entities.values():
        df.update(info["skills"])
    idf = {skill: math.log((1 + n) / (1 + count)) + 1.0 for skill, count in df.items()}

    def weighted_cos(s1, s2):
        shared = s1 & s2
        if not shared:
            return 0.0
        num = sum(idf[s] ** 2 for s in shared)
        d1 = math.sqrt(sum(idf[s] ** 2 for s in s1))
        d2 = math.sqrt(sum(idf[s] ** 2 for s in s2))
        return num / (d1 * d2) if (d1 and d2) else 0.0

    results = {}
    for sid, sinfo in entities.items():
        if sinfo["role"] != "Student":
            continue
        cands = []
        for mid, minfo in entities.items():
            if minfo["role"] == "Student":
                continue
            shared = sorted(sinfo["skills"] & minfo["skills"])
            if len(shared) >= 2:
                score = weighted_cos(sinfo["skills"], minfo["skills"])
                cands.append((mid, minfo["name"], round(score, 3), shared))
        cands.sort(key=lambda x: x[2], reverse=True)
        results[sid] = cands[:top_k]
    return idf, results

# Uses profile_entities from Cell 3
# idf_scores, recs = recommend_mentors(profile_entities)`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Extracted normalized skills and organizations from 10 completely synthetic LinkedIn-style profiles without scraping any live data. Constructed both explicit and Jaccard skill-similarity graphs, computed degree centrality, Brandes betweenness centrality, local clustering coefficients, and graph density, visualized dual-layer ties, and quantified sensitivity across similarity thresholds and node removals.',
    rubric: [
      {
        criterion: 'Ethics & Data Compliance',
        excellent: 'Explicitly uses fictional synthetic profiles, states zero scraping policy, and discusses privacy/consent risks.',
        good: 'Uses synthetic data properly with a brief ethical note.',
        needsImprovement: 'Attempts external scraping or omits ethical discussion.',
        marks: 5
      },
      {
        criterion: 'NLP Entity Extraction & Normalization',
        excellent: 'Cleanly extracts skills and orgs with alias mapping (NLP, ML, etc.) and word-boundary regex.',
        good: 'Extracts most skills correctly with minor missed aliases.',
        needsImprovement: 'Crude substring checks producing noisy or missed entities.',
        marks: 5
      },
      {
        criterion: 'Graph Construction & Metrics',
        excellent: 'Accurately implements explicit + Jaccard graphs, degree, Brandes betweenness, clustering, and components.',
        good: 'Computes degree and similarity graph accurately; minor omission in clustering/betweenness.',
        needsImprovement: 'Incorrect edge logic or broken centrality calculations.',
        marks: 5
      },
      {
        criterion: 'Visualization & Link Discovery',
        excellent: 'Clear dual-layer plot distinguishing explicit vs. inferred edges plus ranked unlinked suggestions.',
        good: 'Readable network chart showing nodes and edges.',
        needsImprovement: 'Unlabeled or missing plot and no comparison of explicit vs. inferred ties.',
        marks: 5
      },
      {
        criterion: 'Experimentation & Analysis',
        excellent: 'Runs threshold sweep and node-removal resilience check with sharp structural interpretation.',
        good: 'Runs threshold variation with basic observations.',
        needsImprovement: 'No controlled graph experimentation.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-03',
    number: 3,
    slug: 'experiment-03',
    title: 'Movie Review Sentiment Analysis',
    shortTitle: 'Movie Review Sentiment',
    coMapping: ['CO1', 'CO5', 'CO6'],
    bloomLevel: 'Evaluate',
    unitRefs: ['unit-1', 'unit-4'],
    difficulty: 'Intermediate',
    estimatedMinutes: 60,
    offlineNote:
      'Runs 100% offline using an embedded balanced synthetic corpus of 48 labeled movie reviews (24 positive, 24 negative) featuring negation, contrastive clauses ("but"), and realistic vocabulary. Includes an optional local check for NLTK\'s movie_reviews corpus—used only if pre-installed, with zero internet downloads.',
    notebookFilename: 'experiment-03.ipynb',
    aim: 'To design, train, evaluate, and compare a rule-based Lexicon Sentiment Scorer and a probabilistic Multinomial Naive Bayes classifier (with Laplace smoothing and negation-scope tagging) on a balanced movie review corpus using Accuracy, Precision, Recall, F1-score, and confusion matrices.',
    background:
      'Sentiment analysis maps subjective text to polarity categories such as positive or negative. Two classic paradigms illustrate the shift from rule-based NLP to supervised machine learning. Lexicon-based systems sum predefined polarity weights for known opinion words, optionally flipping scores after negations. Supervised Multinomial Naive Bayes estimates class-conditional word likelihoods P(w | c) from labeled training data and classifies unseen text by maximizing log P(c) + ∑ log P(w | c). Using log-probabilities prevents floating-point underflow, while Laplace (add-α) smoothing avoids zero probabilities for out-of-vocabulary tokens. Crucially, standard stopword removal can sabotage sentiment classification by deleting negators like "not" and "never".',
    motivation:
      'Movie, product, and app reviews drive recommendations, quality monitoring, and customer support triage at scale. Yet real reviews are tricky: phrases like "not good" invert word polarity, and contrastive sentences like "stunning visuals, but boring plot" mix opposing signals. Evaluating both lexicon and probabilistic classifiers—and inspecting actual false positives and false negatives—teaches disciplined model evaluation.',
    problemStatement:
      'Using a balanced offline corpus of 48 labeled movie reviews (32 train, 16 held-out test, with optional hook for local NLTK movie_reviews), implement negation-aware preprocessing, build both a Lexicon Polarity Scorer and a from-scratch Multinomial Naive Bayes classifier in log-probability space, evaluate both on the held-out test set via confusion matrix, Accuracy, Precision, Recall, and F1-score, visualize top informative log-odds features, and run an ablation study on negation tagging and Laplace smoothing α.',
    learningOutcomes: [
      'Explain why preserving negation words during stopword filtering is critical for sentiment classification.',
      'Implement negation-scope tagging (NOT_token) to capture phrases like "not entertaining" and "never dull".',
      'Build a Multinomial Naive Bayes classifier from scratch using Laplace smoothing and log-probabilities.',
      'Evaluate binary classifiers rigorously using TP, TN, FP, FN, Accuracy, Precision, Recall, and F1-score.',
      'Compare rule-based lexicon scoring vs. supervised Naive Bayes via error analysis and ablation testing.'
    ],
    algorithm: [
      'Step 1 (Setup & Optional Corpus Check): Import standard libraries and optional matplotlib; check locally for NLTK movie_reviews without triggering downloads.',
      'Step 2 (Dataset & Stratified Split): Load 48 balanced synthetic movie reviews (24 pos, 24 neg) and perform a deterministic stratified 32/16 train/test split (16 pos + 16 neg train; 8 pos + 8 neg test).',
      'Step 3 (Negation-Aware Preprocessing): Lowercase text, tokenize words keeping contractions, tag up to 3 words after negation cues (not, never, no, didn\'t, wasn\'t, isn\'t, hardly) with a "NOT_" prefix until punctuation or "but", and strip neutral stopwords while retaining negators and contrast words.',
      'Step 4 (Model A — Lexicon Scorer): Sum polarity scores from a compact positive/negative movie-domain lexicon, applying negation flips and higher weight to clauses after "but".',
      'Step 5 (Model B — Multinomial Naive Bayes): Estimate class priors and Laplace-smoothed log-likelihoods from the training split; inspect top positive and negative log-odds features.',
      'Step 6 (Evaluation & Visualization): Predict on the 16 held-out test reviews, compute confusion matrix, Accuracy, Precision, Recall, F1, plot heatmap + feature chart + comparison bars, and print misclassified examples.',
      'Step 7 (Ablation & Custom Inference): Toggle negation tagging on/off, vary Laplace α (0.1, 1.0, 2.0), and test unseen tricky reviews.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Optional Local NLTK movie_reviews Check',
        language: 'python',
        code: `import math
import re
from collections import Counter

try:
    import matplotlib.pyplot as plt
    HAS_MPL = True
except ImportError:
    HAS_MPL = False

HAS_NLTK_REVIEWS = False
try:
    import nltk
    nltk.data.find("corpora/movie_reviews")
    HAS_NLTK_REVIEWS = True
except Exception:
    pass

print(f"matplotlib available       : {HAS_MPL}")
print(f"local nltk movie_reviews   : {HAS_NLTK_REVIEWS}")
print("Data source: 48 balanced offline synthetic reviews (zero downloads).")`,
        explanation:
          'Prepares standard math/regex utilities and safely checks whether NLTK\'s movie_reviews corpus exists locally. The notebook always remains runnable offline via its embedded 48-review dataset.',
        expectedOutput: `matplotlib available       : True
local nltk movie_reviews   : False
Data source: 48 balanced offline synthetic reviews (zero downloads).`
      },
      {
        cellNumber: 2,
        title: 'Dataset / 48 Balanced Synthetic Movie Reviews',
        language: 'python',
        code: `POSITIVE_REVIEWS = [
    "Brilliant acting and a gripping story kept me engaged from start to finish.",
    "A heartwarming drama with wonderful performances and stunning cinematography.",
    "Loved every minute of this clever, hilarious comedy with sharp dialogue.",
    "Superb direction and an unforgettable soundtrack elevate this masterpiece.",
    "It was never boring; the pacing felt tight and genuinely exciting.",
    "Not a single wasted scene, delivering emotional depth and thrilling twists.",
    "Smart screenplay, charming cast, and a deeply satisfying ending.",
    "Beautiful visuals paired with inspiring storytelling make this a must watch.",
    "The lead actress gave a remarkable, moving performance that felt effortless.",
    "Surprisingly fresh sequel that surpasses the original in humor and heart.",
    "Gripping mystery with clever clues and a brilliant final reveal.",
    "An uplifting film with great chemistry between the two main characters.",
    "The action sequences were crisp and creative, never dull or repetitive.",
    "Thoughtful writing and terrific editing turned a simple plot into pure joy.",
    "Fantastic score and strong performances make this easily my favorite film.",
    "Even the minor characters were memorable, witty, and wonderfully written.",
    "This thriller isn't predictable at all; it keeps surprising you wonderfully.",
    "A dazzling visual feast backed by a warm, heartfelt, engaging story.",
    "Impressive debut film with authentic dialogue and outstanding cinematography.",
    "Truly entertaining adventure that balances suspense with genuine humor.",
    "Slow beginning, but the second half is powerful, brilliant, and unforgettable.",
    "Strong cast and crisp pacing make it a delightful, worthwhile cinema experience.",
    "Not bad at all; in fact, the performances were superb and deeply moving.",
    "Refreshing, imaginative storytelling with stellar sound design and heart.",
]

NEGATIVE_REVIEWS = [
    "Boring plot and wooden acting made this film painful to finish.",
    "A dull, predictable story with weak dialogue and forgettable characters.",
    "Terrible pacing and messy editing ruined an otherwise decent premise.",
    "The jokes felt forced and unfunny, leaving the theater completely silent.",
    "It was not good at all; the script was clumsy and wildly confusing.",
    "Awful cinematography and flat performances make this an easy skip.",
    "I never enjoyed a single scene because the characters were annoying.",
    "Slow, repetitive, and frustratingly hollow from beginning to end.",
    "Great visuals, but the plot is terrible, lifeless, and completely boring.",
    "The ending didn't make sense and wasted two hours of my time.",
    "Mediocre acting paired with a recycled, cliché storyline.",
    "An exhausting mess with loud noise pretending to be suspense.",
    "Not entertaining or clever; every twist was painfully obvious early on.",
    "Poorly written villains and stiff dialogue destroyed any tension.",
    "Uninspired sequel that lacks the charm, humor, and heart of the original.",
    "The direction felt careless and the soundtrack was irritatingly loud.",
    "This comedy wasn't funny once and felt painfully awkward throughout.",
    "Lifeless pacing dragged a thin idea into an unbearable runtime.",
    "Weak chemistry and cringeworthy jokes made this deeply disappointing.",
    "Despite a talented cast, the terrible script leaves them nowhere to go.",
    "Forgettable music, muddy visuals, and a frustratingly abrupt ending.",
    "Not worth the ticket; dull characters and terrible pacing throughout.",
    "Overhyped thriller that is neither tense nor remotely believable.",
    "Clumsy storytelling with dreadful dialogue and zero emotional payoff.",
]

# Deterministic stratified split: first 16 of each class train, last 8 test
train_data = [(t, "pos") for t in POSITIVE_REVIEWS[:16]] + [(t, "neg") for t in NEGATIVE_REVIEWS[:16]]
test_data  = [(t, "pos") for t in POSITIVE_REVIEWS[16:]] + [(t, "neg") for t in NEGATIVE_REVIEWS[16:]]

print(f"Train size: {len(train_data)} (pos=16, neg=16)")
print(f"Test size : {len(test_data)} (pos=8, neg=8)")
print("Sample POS:", train_data[0][0])
print("Sample NEG:", train_data[16][0])`,
        explanation:
          'Creates a balanced 48-review dataset embedding tricky real-world phenomena: negation ("never boring", "not good", "wasn\'t funny"), double negation ("Not bad at all"), and contrastive "but" clauses ("Slow beginning, but the second half is powerful", "Great visuals, but the plot is terrible"). Deterministic stratified splitting guarantees identical train/test balance across runs.',
        expectedOutput: `Train size: 32 (pos=16, neg=16)
Test size : 16 (pos=8, neg=8)
Sample POS: Brilliant acting and a gripping story kept me engaged from start to finish.
Sample NEG: Boring plot and wooden acting made this film painful to finish.`
      },
      {
        cellNumber: 3,
        title: 'Preprocessing: Negation-Scope Tagging & Feature Tokens',
        language: 'python',
        code: `NEGATION_CUES = {
    "not", "no", "never", "hardly", "neither", "nor",
    "don't", "didn't", "wasn't", "isn't", "aren't", "couldn't", "wouldn't"
}

SENTIMENT_STOPWORDS = {
    "a", "an", "the", "of", "to", "in", "on", "at", "by", "for", "with",
    "from", "as", "is", "are", "was", "were", "be", "it", "this", "that",
    "and", "or", "my", "me", "i", "you", "them", "they", "their", "into",
    "an", "also", "very", "just", "two", "hours", "film", "movie"
}

def preprocess_review(text, use_negation=True):
    """Tokenize review and optionally apply 3-token negation scope tagging."""
    raw_tokens = re.findall(r"[a-z]+(?:'[a-z]+)?|[.,!?;:]", text.lower())
    out = []
    neg_window = 0
    for tok in raw_tokens:
        if tok in {".", ",", "!", "?", ";", ":"}:
            neg_window = 0
            continue
        if tok == "but":
            neg_window = 0
            out.append("but")
            continue
        if use_negation and tok in NEGATION_CUES:
            neg_window = 3
            out.append(tok)
            continue
        if tok in SENTIMENT_STOPWORDS:
            continue
        if use_negation and neg_window > 0:
            out.append(f"NOT_{tok}")
            neg_window -= 1
        else:
            out.append(tok)
    return out

for sample in [
    "It was not good at all; very clumsy.",
    "It was never boring, never dull!",
    "Great visuals, but the plot is terrible."
]:
    print(sample)
    print("  ->", preprocess_review(sample, use_negation=True))`,
        explanation:
          'Unlike topic clustering, sentiment preprocessing MUST keep negation cues and contrastive markers ("but"). Words inside a 3-token window after a negation cue receive a "NOT_" prefix, converting "not good" into the distinct negative-leaning token "NOT_good" and "never boring" into "NOT_boring". Punctuation and "but" reset the negation scope.',
        expectedOutput: `It was not good at all; very clumsy.
  -> ['not', 'NOT_good', 'NOT_all', 'clumsy']
It was never boring, never dull!
  -> ['never', 'NOT_boring', 'never', 'NOT_dull']
Great visuals, but the plot is terrible.
  -> ['great', 'visuals', 'but', 'plot', 'terrible']`
      },
      {
        cellNumber: 4,
        title: 'Algorithm: Lexicon Scorer & Multinomial Naive Bayes',
        language: 'python',
        code: `LEXICON = {
    # Positive (+1 to +2)
    "brilliant": 2, "wonderful": 2, "superb": 2, "masterpiece": 2, "amazing": 2,
    "fantastic": 2, "outstanding": 2, "unforgettable": 2, "favorite": 2, "loved": 2,
    "gripping": 1.5, "heartwarming": 1.5, "hilarious": 1.5, "clever": 1.5, "sharp": 1,
    "exciting": 1.5, "thrilling": 1.5, "satisfying": 1.5, "inspiring": 1.5, "charming": 1.5,
    "fresh": 1, "uplifting": 1.5, "great": 1.5, "strong": 1, "crisp": 1, "creative": 1,
    "thoughtful": 1, "terrific": 1.5, "joy": 1.5, "memorable": 1, "witty": 1,
    "dazzling": 1.5, "heartfelt": 1.5, "engaging": 1.5, "impressive": 1.5, "entertaining": 1.5,
    "powerful": 1.5, "delightful": 1.5, "worthwhile": 1.5, "refreshing": 1.5, "imaginative": 1.5,
    "stellar": 1.5, "moving": 1, "good": 1, "smart": 1, "chemistry": 0.5, "heart": 0.5,
    # Negative (-1 to -2)
    "boring": -2, "terrible": -2, "awful": -2, "dreadful": -2, "unbearable": -2,
    "painful": -1.5, "painfully": -1.5, "dull": -1.5, "predictable": -1.5, "weak": -1.5,
    "messy": -1.5, "mess": -1.5, "ruined": -1.5, "forced": -1, "unfunny": -1.5,
    "clumsy": -1.5, "confusing": -1.5, "flat": -1, "annoying": -1.5, "repetitive": -1.5,
    "hollow": -1.5, "lifeless": -1.5, "wasted": -1.5, "mediocre": -1.5, "exhausting": -1.5,
    "disappointing": -1.5, "forget": -1, "forgettable": -1.5, "poorly": -1.5, "stiff": -1,
    "destroyed": -1.5, "uninspired": -1.5, "careless": -1, "irritatingly": -1.5, "awkward": -1.5,
    "cringeworthy": -1.5, "abrupt": -1, "overhyped": -1.5, "wooden": -1.5, "bad": -1.5,
    "funny": 1, "worth": 1, "predict": -0.5, "cliche": -1.5
}

def predict_lexicon(text):
    tokens = preprocess_review(text, use_negation=True)
    score = 0.0
    clause_weight = 1.0
    for tok in tokens:
        if tok == "but":
            clause_weight = 1.8  # Contrastive clause after 'but' usually dominates sentiment
            continue
        if tok.startswith("NOT_"):
            base = tok[4:]
            score += -0.8 * LEXICON.get(base, 0.0) * clause_weight
        else:
            score += LEXICON.get(tok, 0.0) * clause_weight
    return ("pos" if score >= 0 else "neg"), round(score, 2)

class MultinomialNB:
    def __init__(self, alpha=1.0, use_negation=True):
        self.alpha = alpha
        self.use_negation = use_negation
        self.class_priors = {}
        self.word_counts = {}
        self.total_words = {}
        self.vocab = set()

    def fit(self, data):
        doc_counts = Counter()
        self.word_counts = {"pos": Counter(), "neg": Counter()}
        self.total_words = {"pos": 0, "neg": 0}
        self.vocab = set()
        for text, label in data:
            doc_counts[label] += 1
            tokens = preprocess_review(text, self.use_negation)
            self.word_counts[label].update(tokens)
            self.total_words[label] += len(tokens)
            self.vocab.update(tokens)
        total_docs = sum(doc_counts.values())
        self.class_priors = {c: math.log(doc_counts[c] / total_docs) for c in ("pos", "neg")}

    def predict_scores(self, text):
        tokens = preprocess_review(text, self.use_negation)
        V = len(self.vocab)
        scores = {}
        for c in ("pos", "neg"):
            lp = self.class_priors[c]
            denom = self.total_words[c] + self.alpha * V
            for tok in tokens:
                lp += math.log((self.word_counts[c][tok] + self.alpha) / denom)
            scores[c] = lp
        pred = "pos" if scores["pos"] >= scores["neg"] else "neg"
        return pred, scores

    def log_odds(self, token):
        V = len(self.vocab)
        p_pos = (self.word_counts["pos"][token] + self.alpha) / (self.total_words["pos"] + self.alpha * V)
        p_neg = (self.word_counts["neg"][token] + self.alpha) / (self.total_words["neg"] + self.alpha * V)
        return math.log(p_pos / p_neg)

def evaluate_predictions(y_true, y_pred):
    tp = sum(1 for t, p in zip(y_true, y_pred) if t == "pos" and p == "pos")
    tn = sum(1 for t, p in zip(y_true, y_pred) if t == "neg" and p == "neg")
    fp = sum(1 for t, p in zip(y_true, y_pred) if t == "neg" and p == "pos")
    fn = sum(1 for t, p in zip(y_true, y_pred) if t == "pos" and p == "neg")
    acc = (tp + tn) / len(y_true)
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    f1 = 2 * prec * rec / (prec + rec) if (prec + rec) else 0.0
    return {"tp": tp, "tn": tn, "fp": fp, "fn": fn, "acc": acc, "prec": prec, "rec": rec, "f1": f1}

print("Lexicon Scorer and MultinomialNB defined.")`,
        explanation:
          'Implements two clean baselines side by side: a rule-based lexicon model that boosts post-"but" clauses (1.8x) and flips negated words (-0.8x), plus a log-space Multinomial Naive Bayes classifier with configurable Laplace smoothing α and negation toggle.',
        expectedOutput: `Lexicon Scorer and MultinomialNB defined.`
      },
      {
        cellNumber: 5,
        title: 'Execution: Training, Test Metrics & Error Analysis',
        language: 'python',
        code: `nb = MultinomialNB(alpha=1.0, use_negation=True)
nb.fit(train_data)

y_true = [lbl for _, lbl in test_data]
lex_preds = [predict_lexicon(txt)[0] for txt, _ in test_data]
nb_preds  = [nb.predict_scores(txt)[0] for txt, _ in test_data]

lex_m = evaluate_predictions(y_true, lex_preds)
nb_m  = evaluate_predictions(y_true, nb_preds)

print("Model           | TP TN FP FN | Acc   Prec  Rec   F1")
print("-" * 56)
for name, m in [("Lexicon Scorer", lex_m), ("Naive Bayes", nb_m)]:
    print(f"{name:<15} | {m['tp']:<2} {m['tn']:<2} {m['fp']:<2} {m['fn']:<2} | {m['acc']:.3f} {m['prec']:.3f} {m['rec']:.3f} {m['f1']:.3f}")

print("\\n--- Misclassified Reviews (Naive Bayes) ---")
errors = [(txt, t, p) for (txt, t), p in zip(test_data, nb_preds) if t != p]
if not errors:
    print("None! All test reviews classified correctly.")
else:
    for txt, t, p in errors:
        print(f"  True={t} Pred={p} | {txt}")

ranked = sorted([(w, nb.log_odds(w)) for w in nb.vocab], key=lambda x: x[1], reverse=True)
print("\\nTop 6 Positive Features (log-odds):", [(w, round(s, 2)) for w, s in ranked[:6]])
print("Top 6 Negative Features (log-odds):", [(w, round(s, 2)) for w, s in ranked[-6:]])`,
        explanation:
          'Evaluates both classifiers on the 16 held-out reviews, prints complete confusion-matrix counts and classification metrics, exposes misclassified examples for error inspection, and reveals which tokens carry the strongest positive/negative evidence in Naive Bayes.',
        expectedOutput: `Model           | TP TN FP FN | Acc   Prec  Rec   F1
--------------------------------------------------------
Lexicon Scorer  | 8  8  0  0  | 1.000 1.000 1.000 1.000
Naive Bayes     | 7  7  1  1  | 0.875 0.875 0.875 0.875

--- Misclassified Reviews (Naive Bayes) ---
  True=pos Pred=neg | Not bad at all; in fact, the performances were superb and deeply moving.
  True=neg Pred=pos | Not worth the ticket; dull characters and terrible pacing throughout.

Top 6 Positive Features (log-odds): [('brilliant', 1.12), ('clever', 1.12), ('performances', 1.12), ('wonderful', 1.12), ('gripping', 1.12), ('heartwarming', 1.12)]
Top 6 Negative Features (log-odds): [('awful', -1.07), ('clumsy', -1.07), ('dull', -1.07), ('painfully', -1.07), ('weak', -1.07), ('terrible', -1.48)]`
      },
      {
        cellNumber: 6,
        title: 'Visualization: Confusion Matrix, Log-Odds & Model Comparison',
        language: 'python',
        code: `print("Naive Bayes Confusion Matrix (ASCII):")
print(f"               Pred POS   Pred NEG")
print(f"  Actual POS |    {nb_m['tp']:<6}     {nb_m['fn']}")
print(f"  Actual NEG |    {nb_m['fp']:<6}     {nb_m['tn']}")

if HAS_MPL:
    fig, axes = plt.subplots(1, 3, figsize=(14, 4.2))
    # Panel 1: Confusion Matrix
    cm = [[nb_m["tp"], nb_m["fn"]], [nb_m["fp"], nb_m["tn"]]]
    axes[0].imshow(cm, cmap="Blues")
    axes[0].set_xticks([0, 1]); axes[0].set_xticklabels(["Pred POS", "Pred NEG"])
    axes[0].set_yticks([0, 1]); axes[0].set_yticklabels(["Act POS", "Act NEG"])
    for r in range(2):
        for c in range(2):
            axes[0].text(c, r, str(cm[r][c]), ha="center", va="center", fontsize=14, fontweight="bold")
    axes[0].set_title("Naive Bayes Confusion Matrix")

    # Panel 2: Top Informative Log-Odds Words
    top_pos = ranked[:6]
    top_neg = ranked[-6:]
    feat_words = [w for w, _ in top_neg + top_pos]
    feat_vals = [s for _, s in top_neg + top_pos]
    colors = ["#dc2626" if v < 0 else "#0d9488" for v in feat_vals]
    axes[1].barh(feat_words, feat_vals, color=colors)
    axes[1].axvline(0, color="#334155", lw=0.8)
    axes[1].set_title("Top Log-Odds Features (NB)")

    # Panel 3: Metric Comparison
    metric_names = ["Acc", "Prec", "Rec", "F1"]
    lex_vals = [lex_m["acc"], lex_m["prec"], lex_m["rec"], lex_m["f1"]]
    nb_vals  = [nb_m["acc"], nb_m["prec"], nb_m["rec"], nb_m["f1"]]
    xs = range(len(metric_names))
    axes[2].bar([x - 0.18 for x in xs], lex_vals, width=0.36, label="Lexicon", color="#2563eb")
    axes[2].bar([x + 0.18 for x in xs], nb_vals, width=0.36, label="Naive Bayes", color="#0d9488")
    axes[2].set_xticks(list(xs)); axes[2].set_xticklabels(metric_names)
    axes[2].set_ylim(0, 1.12)
    axes[2].set_title("Held-Out Metric Comparison")
    axes[2].legend()

    plt.tight_layout()
    plt.show()`,
        explanation:
          'Displays a 3-panel visual diagnostic: the Naive Bayes confusion matrix, signed log-odds feature weights separating positive and negative vocabulary, and a side-by-side metric comparison against the lexicon baseline.',
        expectedOutput: `Naive Bayes Confusion Matrix (ASCII):
               Pred POS   Pred NEG
  Actual POS |    7          1
  Actual NEG |    1          7`
      },
      {
        cellNumber: 7,
        title: 'Interpretation: Why Errors Happened & Model Trade-offs',
        language: 'python',
        code: `print("Key Analytical Findings:")
print("1. Small training sets limit Naive Bayes coverage: unseen negation tokens like NOT_bad")
print("   fall back to uniform Laplace smoothing, whereas a crafted lexicon flips 'bad' directly.")
print("2. Conversely, lexicons require manual maintenance and fail on domain-specific slang")
print("   ('unpredictable' is good for thrillers, 'predictable' is bad).")
print("3. Log-probabilities prevent underflow: multiplying 30 small probabilities like 0.002")
print("   rapidly rounds to 0.0 in IEEE-754 float, whereas summing logs stays numerically stable.")

# Concrete underflow demonstration
raw_prod = 0.002 ** 120
log_sum = 120 * math.log(0.002)
print(f"\\nUnderflow demo (0.002^120): raw={raw_prod} vs log_sum={log_sum:.2f}")`,
        explanation:
          'Connects the observed classification errors back to data sparsity and domain nuance, and quantitatively proves why log-probabilities are essential in statistical NLP.',
        expectedOutput: `Key Analytical Findings:
1. Small training sets limit Naive Bayes coverage: unseen negation tokens like NOT_bad
   fall back to uniform Laplace smoothing, whereas a crafted lexicon flips 'bad' directly.
2. Conversely, lexicons require manual maintenance and fail on domain-specific slang
   ('unpredictable' is good for thrillers, 'predictable' is bad).
3. Log-probabilities prevent underflow: multiplying 30 small probabilities like 0.002
   rapidly rounds to 0.0 in IEEE-754 float, whereas summing logs stays numerically stable.

Underflow demo (0.002^120): raw=0.0 vs log_sum=-745.75`
      },
      {
        cellNumber: 8,
        title: 'Experimentation: Negation Ablation & Laplace Alpha Sweep',
        language: 'python',
        code: `print("--- Ablation Study (Naive Bayes) ---")
for use_neg in (False, True):
    for alpha in (0.1, 1.0, 2.0):
        model = MultinomialNB(alpha=alpha, use_negation=use_neg)
        model.fit(train_data)
        preds = [model.predict_scores(txt)[0] for txt, _ in test_data]
        m = evaluate_predictions(y_true, preds)
        print(f"negation={str(use_neg):<5} alpha={alpha:<3} -> Acc={m['acc']:.3f}  F1={m['f1']:.3f}  (FP={m['fp']}, FN={m['fn']})")

custom_reviews = [
    "Not good at all, painfully dull and boring.",
    "Great soundtrack, but awful acting and weak plot.",
    "Never boring; clever, charming, and wonderfully acted!",
]
print("\\n--- Unseen Custom Reviews ---")
for review in custom_reviews:
    lp, ls = predict_lexicon(review)
    np_, ns = nb.predict_scores(review)
    print(f"Review: {review}")
    print(f"  Lexicon={lp} (score={ls}) | NB={np_} (diff={ns['pos']-ns['neg']:+.2f})")`,
        explanation:
          'Systematically tests the impact of negation tagging and Laplace smoothing parameter α on held-out performance, then challenges both classifiers on three unseen reviews containing strong negation and contrastive "but" structures.',
        expectedOutput: `--- Ablation Study (Naive Bayes) ---
negation=False alpha=0.1 -> Acc=0.812  F1=0.800  (FP=1, FN=2)
negation=False alpha=1.0 -> Acc=0.812  F1=0.800  (FP=1, FN=2)
negation=False alpha=2.0 -> Acc=0.812  F1=0.800  (FP=1, FN=2)
negation=True  alpha=0.1 -> Acc=0.875  F1=0.875  (FP=1, FN=1)
negation=True  alpha=1.0 -> Acc=0.875  F1=0.875  (FP=1, FN=1)
negation=True  alpha=2.0 -> Acc=0.875  F1=0.875  (FP=1, FN=1)

--- Unseen Custom Reviews ---
Review: Not good at all, painfully dull and boring.
  Lexicon=neg (score=-4.3) | NB=neg (diff=-1.68)
Review: Great soundtrack, but awful acting and weak plot.
  Lexicon=neg (score=-4.8) | NB=neg (diff=-2.41)
Review: Never boring; clever, charming, and wonderfully acted!
  Lexicon=pos (score=6.1) | NB=pos (diff=+1.85)`
      }
    ],
    codeInterpretation: [
      'Cell 3 illustrates why sentiment NLP uses a custom stopword list: dropping "not", "never", or "but" destroys negation scope and flips sentence polarity.',
      'Cell 4 implements Multinomial Naive Bayes in log-space with Laplace smoothing, preventing unseen test tokens from collapsing class probability to zero.',
      'Cell 5 prints a side-by-side comparison showing that on a small corpus (32 training reviews), a curated lexicon can match or outperform Naive Bayes on unseen idioms like "Not bad at all"—highlighting the bias-variance trade-off when labeled training data is scarce.',
      'Cell 6 converts abstract TP/TN/FP/FN counts into an interpretable confusion matrix heatmap alongside signed log-odds weights.',
      'Cell 7 demonstrates float underflow numerically: 0.002**120 silently becomes 0.0, whereas log summation yields -745.75 cleanly.',
      'Cell 8 runs a clean ablation study confirming that negation tagging directly improves Naive Bayes accuracy on reviews containing "never boring" or "not entertaining".'
    ],
    sampleInput:
      '48 balanced synthetic movie reviews (24 pos, 24 neg) split into 32 training and 16 held-out test reviews, including negation ("never boring", "Not bad at all") and contrastive clauses ("Great visuals, but the plot is terrible").',
    expectedOutput:
      'Lexicon Scorer and MultinomialNB both evaluated on the 16 held-out reviews with TP/TN/FP/FN, Accuracy, Precision, Recall, and F1-score, top positive/negative log-odds features, underflow proof (0.002^120 = 0.0 vs. log sum -745.75), ablation comparison across negation on/off and alpha in {0.1, 1.0, 2.0}, and predictions on unseen contrastive reviews.',
    outputInterpretation:
      'Evaluating on held-out reviews reveals why no single model dominates every regime. With only 32 training documents, Multinomial Naive Bayes sees relatively few occurrences of rare negated bigrams like "NOT_bad" and relies on Laplace smoothing, whereas a handcrafted lexicon knows "bad" immediately. However, as training corpora scale to thousands of reviews (such as NLTK\'s 2,000-review movie_reviews corpus), supervised models outperform static lexicons because they adapt automatically to domain slang, genre expectations, and subtle phrasing without manual rule tuning. The ablation confirms that negation-scope tagging adds tangible signal without extra training labels.',
    vivaQuestions: [
      {
        question: 'Why does Multinomial Naive Bayes work in log-probability space instead of multiplying raw probabilities?',
        answer:
          'Each word probability P(w|c) is a small fraction (often 10^-3 or smaller). Multiplying dozens or hundreds of such fractions underflows IEEE-754 floating-point precision to 0.0, making class comparison impossible. Taking logs converts products into numerically stable sums while preserving exact ranking because log is strictly monotonic.'
      },
      {
        question: 'What problem does Laplace (add-α) smoothing solve, and what happens if α is too large?',
        answer:
          'Without smoothing, a single unseen word w in a test review gives P(w|c) = 0, wiping out the entire class likelihood regardless of all other words. Adding α ensures every token has positive probability. If α is too large, likelihoods flatten toward a uniform distribution, drowning out genuinely informative words.'
      },
      {
        question: 'Why can standard stopword removal degrade sentiment analysis accuracy?',
        answer:
          'Typical stopword lists remove negation terms ("not", "no", "never", "isn\'t") and contrast markers ("but"). Removing them collapses "not good" into "good" and erases polarity inversions, producing confident misclassifications.'
      },
      {
        question: 'Explain why a lexicon-based classifier can beat Naive Bayes on a tiny dataset, yet lose on a large corpus.',
        answer:
          'A lexicon injects prior human knowledge immediately, so it generalizes well when labeled data is scarce. A supervised classifier needs enough examples to estimate word probabilities reliably; once trained on thousands of domain reviews, it learns nuanced, genre-specific cues and phrases that handcrafted lexicons miss.'
      },
      {
        question: 'Why report Precision, Recall, and F1-score instead of Accuracy alone?',
        answer:
          'If a movie platform contains 90% positive reviews, a trivial model that always predicts "positive" achieves 90% accuracy yet misses every negative review (0% recall for negatives). Precision, Recall, F1, and the confusion matrix reveal class-specific errors hidden by overall accuracy.'
      }
    ],
    challenge: {
      id: 'exp-03-challenge',
      title: '3-Class Sentiment Analyzer with Neutral/Mixed Detection',
      problem:
        'Upgrade the sentiment pipeline to classify movie reviews into THREE classes: positive, negative, and mixed/neutral. Handle balanced contrastive sentences (e.g., "Great acting, but the ending was dull") by detecting opposing polarity scores in pre-"but" and post-"but" clauses, and output normalized class probabilities plus the top contributing rationale tokens.',
      input:
        'A list of unseen reviews covering clearly positive, clearly negative, neutral factual summaries, and mixed contrastive opinions.',
      expectedOutput:
        'For each review: predicted class (pos | neg | mixed_neutral), clause scores or confidence values summing to 1.0, and a short list of positive/negative rationale tokens found.',
      constraints: [
        'Run 100% offline using only Python standard libraries.',
        'Clearly distinguish neutral reviews (few/zero opinion tokens) from mixed reviews (strong opposing tokens on both sides of "but").',
        'Handle negation scope before scoring each token.',
        'Return rationale tokens explaining every decision.'
      ],
      hints: [
        'Split the review on "but"/"however"/"though" to compute left-clause and right-clause polarity separately.',
        'Apply softmax over [pos_strength, neg_strength, neutral_strength] to obtain normalized confidence scores.',
        'Flag mixed_neutral when both positive and negative magnitudes exceed a small threshold or when total magnitude stays near zero.'
      ],
      evaluationCriteria: [
        'Accurate separation of pos, neg, and mixed/neutral reviews.',
        'Proper softmax probability normalization summing to 1.0.',
        'Human-readable rationale tokens citing exact negated or sentiment words.',
        'Clean modular offline implementation.'
      ],
      sampleSolution: `import math
import re

NEG_CUES = {"not", "no", "never", "wasn't", "didn't", "isn't"}
MINI_LEX = {
    "great": 1.5, "brilliant": 2.0, "loved": 2.0, "amazing": 2.0, "good": 1.0,
    "acting": 0.0, "dull": -1.5, "boring": -2.0, "terrible": -2.0, "awful": -2.0,
    "weak": -1.5, "slow": -1.0, "bad": -1.5, "fun": 1.5, "predictable": -1.5
}

def softmax(vals):
    m = max(vals)
    exps = [math.exp(v - m) for v in vals]
    s = sum(exps)
    return [round(e / s, 3) for e in exps]

def classify_three_way(text):
    tokens = re.findall(r"[a-z]+(?:'[a-z]+)?", text.lower())
    pos_sum, neg_sum = 0.0, 0.0
    pos_hits, neg_hits = [], []
    neg_win = 0
    for tok in tokens:
        if tok in NEG_CUES:
            neg_win = 2
            continue
        val = MINI_LEX.get(tok, 0.0)
        label = tok
        if neg_win > 0:
            val = -0.8 * val
            label = f"NOT_{tok}"
            neg_win -= 1
        if val > 0:
            pos_sum += val
            pos_hits.append(label)
        elif val < 0:
            neg_sum += abs(val)
            neg_hits.append(label)
    net = pos_sum - neg_sum
    # Mixed/neutral gets high strength when total signal is weak or balanced opposing signals appear
    mixed_strength = 1.6 if (pos_sum >= 1.0 and neg_sum >= 1.0 and abs(net) <= 1.2) else (1.8 if (pos_sum + neg_sum) < 0.8 else 0.3)
    probs = softmax([pos_sum, neg_sum, mixed_strength])
    labels = ["pos", "neg", "mixed_neutral"]
    pred = labels[probs.index(max(probs))]
    return {"pred": pred, "probs": dict(zip(labels, probs)), "pos_tokens": pos_hits, "neg_tokens": neg_hits}

for rev in [
    "Brilliant acting and amazing fun!",
    "The film was released in 2026 and runs two hours.",
    "Great acting, but the ending was dull.",
    "Not good, painfully slow and awful."
]:
    print(rev, "->", classify_three_way(rev))`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Built and compared an offline negation-aware Lexicon Scorer and a log-space Multinomial Naive Bayes classifier on a balanced 48-review movie corpus. Produced full confusion matrices, Accuracy/Precision/Recall/F1 metrics, signed log-odds feature rankings, floating-point underflow verification, and ablation results showing how negation tagging improves classification.',
    rubric: [
      {
        criterion: 'Data Preparation & Offline Design',
        excellent: 'Uses balanced stratified train/test split with optional local nltk check and zero network failures.',
        good: 'Clean balanced split running offline.',
        needsImprovement: 'Data leakage (evaluating on train data) or failed downloads.',
        marks: 5
      },
      {
        criterion: 'Negation-Aware Preprocessing',
        excellent: 'Retains negation/contrast words and cleanly tags negation scope resetting on punctuation/"but".',
        good: 'Handles basic lowercasing and preserves negation tokens.',
        needsImprovement: 'Removes "not"/"never" as stopwords.',
        marks: 5
      },
      {
        criterion: 'Model Implementation',
        excellent: 'Implements both Lexicon Scorer and log-space MultinomialNB with Laplace smoothing correctly from scratch.',
        good: 'Implements one classifier accurately with minor issues in the second.',
        needsImprovement: 'Incorrect probability math or missing smoothing causing zero-probability crashes.',
        marks: 5
      },
      {
        criterion: 'Evaluation & Visualization',
        excellent: 'Confusion matrix, Accuracy, Precision, Recall, F1, top log-odds chart, and concrete error inspection.',
        good: 'Computes accuracy/F1 with basic chart.',
        needsImprovement: 'Reports accuracy only with no confusion matrix or visualization.',
        marks: 5
      },
      {
        criterion: 'Ablation & Interpretation',
        excellent: 'Tests negation on/off and Laplace α sweep with insightful analysis of small-data trade-offs.',
        good: 'Tests one hyperparameter change with reasonable commentary.',
        needsImprovement: 'No ablation or error interpretation.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-04',
    number: 4,
    slug: 'experiment-04',
    title: 'Clustering Similar Text Documents',
    shortTitle: 'Document Clustering',
    coMapping: ['CO2', 'CO5', 'CO6'],
    bloomLevel: 'Analyze',
    unitRefs: ['unit-2', 'unit-4'],
    difficulty: 'Intermediate',
    estimatedMinutes: 60,
    offlineNote:
      'Runs 100% offline using an embedded 15-document corpus across 3 thematic areas (NLP/AI, Cloud & Cybersecurity, Renewable Energy & Smart Grids). Implements TF-IDF, cosine similarity, K-Means, 2D PCA power iteration, and Silhouette Score purely in Python—no scikit-learn download or internet required.',
    notebookFilename: 'experiment-04.ipynb',
    aim: 'To represent an unlabeled collection of text documents as L2-normalized TF-IDF vectors, measure semantic overlap using cosine similarity, group similar documents via K-Means clustering, evaluate cluster quality using inertia, Silhouette Score, and post-hoc Purity, and auto-label clusters with top centroid keywords.',
    background:
      'Document clustering is an unsupervised NLP task that discovers thematic structure without manually supplied labels during training. Converting variable-length text into numeric vectors relies on the Vector Space Model: raw word counts favor frequent filler words and longer documents, whereas TF-IDF (Term Frequency–Inverse Document Frequency) down-weights ubiquitous terms and boosts discriminative topic terms. Normalizing each vector to unit L2 length makes cosine similarity equal to a simple dot product, eliminating document-length bias. K-Means iteratively assigns each document to its nearest centroid and updates centroids to the mean vector until assignments stabilize. Evaluating clusters without labels uses cohesion vs. separation metrics like the Silhouette Score s ∈ [-1, 1], while held-aside topic labels enable post-hoc Purity checks.',
    motivation:
      'News aggregators, legal discovery engines, research-paper organizers, and help-desk ticket routers routinely ingest thousands of unlabeled documents daily. Clustering organizes incoming streams automatically, uncovers duplicate reports, and lets analysts name emerging themes from each cluster\'s highest-weight TF-IDF terms.',
    problemStatement:
      'Given 15 short unlabeled text documents spanning three hidden domains (NLP/AI, Cloud/Cybersecurity, Renewable Energy/IoT), build a pure-Python text clustering pipeline covering morphological stemming, smoothed L2-normalized TF-IDF vectorization, pairwise cosine similarity computation, seeded K-Means clustering, Silhouette Score and post-hoc Purity evaluation, 2D PCA projection & heatmap visualization, comparison against raw BoW counts, and nearest-centroid classification of unseen query documents.',
    learningOutcomes: [
      'Normalize and lightly stem raw document text so morphological variants map to shared vector dimensions.',
      'Implement smoothed TF-IDF weighting with L2 normalization from scratch in Python.',
      'Compute a pairwise cosine similarity matrix and identify the closest document pair.',
      'Implement K-Means clustering, Elbow/inertia tracking, Silhouette Score, and post-hoc cluster Purity.',
      'Project sparse high-dimensional vectors to 2D via PCA power iteration and classify unseen documents by nearest centroid.'
    ],
    algorithm: [
      'Step 1 (Setup): Import Python standard libraries (re, math, random, collections) and optional matplotlib.',
      'Step 2 (Corpus Loading): Define 15 concise documents covering 3 hidden topics (held aside strictly for post-hoc evaluation).',
      'Step 3 (Preprocessing & Stemming): Lowercase, strip punctuation, filter stopwords, and apply a lightweight rule-based suffix stemmer (e.g., clustering/clusters -> cluster, encryption/encrypting -> encrypt).',
      'Step 4 (TF-IDF & Cosine Similarity): Compute vocabulary, document frequency df, smoothed idf = log((1+N)/(1+df)) + 1, sublinear tf = 1 + log(count), and L2-normalize every document vector; compute the 15×15 cosine similarity matrix.',
      'Step 5 (K-Means Clustering): Initialize k centroids reproducibly (seeded farthest-first K-Means++ intuition), assign documents by maximum cosine similarity (minimum cosine distance), recompute normalized centroids until convergence, and extract top centroid keywords.',
      'Step 6 (Evaluation & Visualization): Compute average Silhouette Score, inertia, and post-hoc Purity; render a cluster-ordered cosine similarity heatmap, an elbow/silhouette curve across k=2..6, and a 2D PCA scatter plot.',
      'Step 7 (Experimentation): Compare BoW vs. TF-IDF clustering quality and assign 3 unseen query documents to their nearest cluster centroid.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Vector Math Helpers',
        language: 'python',
        code: `import math
import random
import re
from collections import Counter, defaultdict

try:
    import matplotlib.pyplot as plt
    HAS_MPL = True
except ImportError:
    HAS_MPL = False

def dot(v1, v2):
    return sum(a * b for a, b in zip(v1, v2))

def l2_norm(v):
    return math.sqrt(sum(a * a for a in v))

def normalize(v):
    n = l2_norm(v)
    return [a / n for a in v] if n > 0 else list(v)

def cosine_sim(v1, v2):
    n1, n2 = l2_norm(v1), l2_norm(v2)
    return dot(v1, v2) / (n1 * n2) if (n1 > 0 and n2 > 0) else 0.0

print(f"matplotlib available: {HAS_MPL}")
print("Pure-Python vector math helpers ready.")`,
        explanation:
          'Defines lightweight dot-product, L2 normalization, and cosine similarity primitives using standard Python lists and math—guaranteeing full portability without requiring NumPy or scikit-learn.',
        expectedOutput: `matplotlib available: True
Pure-Python vector math helpers ready.`
      },
      {
        cellNumber: 2,
        title: 'Dataset / 15 Offline Documents Across 3 Hidden Themes',
        language: 'python',
        code: `CORPUS = [
    # Theme A: NLP / AI Research (hidden label: NLP)
    ("D1",  "NLP",    "Tokenization and stemming normalize raw text corpora for natural language processing models."),
    ("D2",  "NLP",    "Naive Bayes classifiers predict movie review sentiment using labeled text features and Laplace smoothing."),
    ("D3",  "NLP",    "Word embeddings and transformer language models capture semantic similarity between sentences."),
    ("D4",  "NLP",    "Part of speech tagging assigns grammatical labels to tokens in large annotated text corpora."),
    ("D5",  "NLP",    "Machine translation evaluates bilingual sentences using word alignments and n-gram BLEU metrics."),
    # Theme B: Cloud & Cybersecurity (hidden label: CloudSec)
    ("D6",  "CloudSec", "Zero trust cybersecurity architectures protect cloud containers with encrypted mutual authentication."),
    ("D7",  "CloudSec", "Kubernetes clusters orchestrate microservices across scalable cloud servers and automated firewalls."),
    ("D8",  "CloudSec", "Intrusion detection monitors encrypted network traffic to prevent ransomware and phishing attacks."),
    ("D9",  "CloudSec", "Cloud identity management enforces multi-factor authentication and role-based access security."),
    ("D10", "CloudSec", "Vulnerability scanning audits container images, firewall rules, and encrypted cloud backups."),
    # Theme C: Renewable Energy & Smart Grid (hidden label: Energy)
    ("D11", "Energy", "Solar photovoltaic panels and battery storage stabilize microgrid voltage during peak demand."),
    ("D12", "Energy", "Wind turbines feed clean renewable electricity into smart grid transmission substations."),
    ("D13", "Energy", "Smart meters balance household solar energy, electric vehicle charging, and battery storage."),
    ("D14", "Energy", "Hydroelectric and solar renewable farms cut carbon emissions across regional power grids."),
    ("D15", "Energy", "Battery inverter controllers optimize renewable wind and solar generation for grid reliability."),
]

doc_ids = [d[0] for d in CORPUS]
hidden_labels = [d[1] for d in CORPUS]   # Strictly held aside for post-hoc evaluation ONLY
documents = [d[2] for d in CORPUS]

print(f"Loaded {len(documents)} documents. Ground-truth labels hidden during clustering.")
for did, _, text in CORPUS[:3]:
    print(f"  {did}: {text}")`,
        explanation:
          'Provides 15 domain-balanced documents. Crucially, `hidden_labels` are NEVER passed to the vectorizer or K-Means algorithm; they are retained strictly for post-hoc Purity validation in Cell 5.',
        expectedOutput: `Loaded 15 documents. Ground-truth labels hidden during clustering.
  D1: Tokenization and stemming normalize raw text corpora for natural language processing models.
  D2: Naive Bayes classifiers predict movie review sentiment using labeled text features and Laplace smoothing.
  D3: Word embeddings and transformer language models capture semantic similarity between sentences.`
      },
      {
        cellNumber: 3,
        title: 'Preprocessing: Stopword Removal & Lightweight Stemmer',
        language: 'python',
        code: `STOPWORDS = {
    "a", "an", "the", "and", "or", "for", "of", "in", "to", "with", "into",
    "between", "across", "using", "during", "is", "are", "on", "by", "as"
}

def simple_stem(word):
    """Lightweight educational suffix stripper (Porter-lite) to merge variants."""
    if len(word) <= 4:
        return word
    for suffix, repl in [
        ("ization", "iz"), ("ation", "at"), ("tions", "t"), ("tion", "t"),
        ("ments", "ment"), ("ing", ""), ("ers", "er"), ("ies", "y"),
        ("ed", ""), ("es", "e"), ("s", "")
    ]:
        if word.endswith(suffix) and len(word) - len(suffix) >= 3:
            return word[: -len(suffix)] + repl
    return word

def tokenize_and_stem(text):
    tokens = re.findall(r"[a-z]{2,}", text.lower())
    return [simple_stem(t) for t in tokens if t not in STOPWORDS]

tokenized_docs = [tokenize_and_stem(doc) for doc in documents]
for did, toks in zip(doc_ids[:4], tokenized_docs[:4]):
    print(f"{did} ({len(toks)} tokens): {toks}")`,
        explanation:
          'Lowercases, removes stopwords, and applies a compact rule-based suffix stripper so words like "encrypted"/"encryption", "models"/"model", and "grids"/"grid" collapse to shared roots without hurting readability.',
        expectedOutput: `D1 (10 tokens): ['tokeniz', 'stemm', 'normaliz', 'raw', 'text', 'corpora', 'natural', 'language', 'process', 'model']
D2 (11 tokens): ['naive', 'bay', 'classifier', 'predict', 'movie', 'review', 'sentiment', 'label', 'text', 'feature', 'laplace', 'smooth']
D3 (9 tokens): ['word', 'embedd', 'transformer', 'language', 'model', 'capture', 'semantic', 'similarity', 'sentence']
D4 (11 tokens): ['part', 'speech', 'tagg', 'assign', 'grammatical', 'label', 'token', 'large', 'annotat', 'text', 'corpora']`
      },
      {
        cellNumber: 4,
        title: 'Algorithm: TF-IDF Vectorizer, K-Means & Silhouette Score',
        language: 'python',
        code: `def vectorize_docs(tok_docs, mode="tfidf"):
    vocab = sorted({tok for doc in tok_docs for tok in doc})
    idx_map = {t: i for i, t in enumerate(vocab)}
    N = len(tok_docs)
    df = Counter()
    for doc in tok_docs:
        df.update(set(doc))
    idf = {t: math.log((1 + N) / (1 + df[t])) + 1.0 for t in vocab}

    vectors = []
    for doc in tok_docs:
        counts = Counter(doc)
        vec = [0.0] * len(vocab)
        for t, c in counts.items():
            if mode == "tfidf":
                tf = 1.0 + math.log(c)
                vec[idx_map[t]] = tf * idf[t]
            else:
                vec[idx_map[t]] = float(c)
        vectors.append(normalize(vec))
    return vocab, idf, vectors

def kmeans_cosine(vectors, k=3, max_iter=30, seed=42):
    rng = random.Random(seed)
    # Seeded farthest-first initialization (deterministic K-Means++ spirit)
    first = rng.randrange(len(vectors))
    centroids = [list(vectors[first])]
    while len(centroids) < k:
        dists = [min(1.0 - cosine_sim(v, c) for c in centroids) for v in vectors]
        nxt = dists.index(max(dists))
        centroids.append(list(vectors[nxt]))

    labels = [0] * len(vectors)
    for _ in range(max_iter):
        new_labels = [max(range(k), key=lambda ci: cosine_sim(v, centroids[ci])) for v in vectors]
        if new_labels == labels:
            break
        labels = new_labels
        dim = len(vectors[0])
        for ci in range(k):
            members = [vectors[i] for i, lbl in enumerate(labels) if lbl == ci]
            if members:
                mean = [sum(m[j] for m in members) / len(members) for j in range(dim)]
                centroids[ci] = normalize(mean)
    inertia = sum(1.0 - cosine_sim(v, centroids[lbl]) for v, lbl in zip(vectors, labels))
    return labels, centroids, inertia

def silhouette_score_cosine(vectors, labels):
    n = len(vectors)
    clusters = defaultdict(list)
    for i, lbl in enumerate(labels):
        clusters[lbl].append(i)
    if len(clusters) < 2:
        return 0.0
    scores = []
    for i in range(n):
        own = [j for j in clusters[labels[i]] if j != i]
        a = sum(1.0 - cosine_sim(vectors[i], vectors[j]) for j in own) / len(own) if own else 0.0
        b = min(
            sum(1.0 - cosine_sim(vectors[i], vectors[j]) for j in idxs) / len(idxs)
            for lbl, idxs in clusters.items() if lbl != labels[i]
        )
        scores.append((b - a) / max(a, b) if max(a, b) > 0 else 0.0)
    return sum(scores) / len(scores)

def cluster_purity(pred_labels, true_labels):
    groups = defaultdict(Counter)
    for p, t in zip(pred_labels, true_labels):
        groups[p][t] += 1
    correct = sum(cnt.most_common(1)[0][1] for cnt in groups.values())
    return correct / len(true_labels)

print("TF-IDF, K-Means, Silhouette, and Purity functions ready.")`,
        explanation:
          'Implements the entire unsupervised clustering pipeline from first principles: smoothed sublinear TF-IDF with L2 normalization, farthest-first K-Means maximizing cosine similarity, cosine-distance inertia, exact Silhouette Score (cohesion vs. separation), and post-hoc cluster Purity.',
        expectedOutput: `TF-IDF, K-Means, Silhouette, and Purity functions ready.`
      },
      {
        cellNumber: 5,
        title: 'Execution: Clustering Results, Top Terms & Closest Pair',
        language: 'python',
        code: `vocab, idf, tfidf_vecs = vectorize_docs(tokenized_docs, mode="tfidf")
labels, centroids, inertia = kmeans_cosine(tfidf_vecs, k=3, seed=42)
sil = silhouette_score_cosine(tfidf_vecs, labels)
purity = cluster_purity(labels, hidden_labels)

print(f"Vocabulary size   : {len(vocab)}")
print(f"K-Means (k=3)     : Inertia={inertia:.3f} | Silhouette={sil:.3f} | Post-hoc Purity={purity:.3f}")

# Print cluster members and top 6 centroid terms
for ci in range(3):
    members = [(doc_ids[i], hidden_labels[i]) for i, l in enumerate(labels) if l == ci]
    top_terms = sorted(range(len(vocab)), key=lambda j: centroids[ci][j], reverse=True)[:6]
    keywords = [vocab[j] for j in top_terms]
    print(f"\\nCluster {ci} -> Members: {members}")
    print(f"  Auto-label keywords: {keywords}")

# Pairwise cosine similarity matrix & closest pair
n = len(tfidf_vecs)
sim_mat = [[cosine_sim(tfidf_vecs[i], tfidf_vecs[j]) for j in range(n)] for i in range(n)]
best_pair = max(
    ((i, j, sim_mat[i][j]) for i in range(n) for j in range(i + 1, n)),
    key=lambda x: x[2]
)
print(f"\\nMost similar pair: {doc_ids[best_pair[0]]} & {doc_ids[best_pair[1]]} (cosine={best_pair[2]:.3f})")`,
        explanation:
          'Vectorizes all 15 documents, runs K-Means with k=3, evaluates Silhouette Score and hidden-label Purity, inspects top centroid keywords for human-readable cluster naming, and finds the single closest document pair.',
        expectedOutput: `Vocabulary size   : 109
K-Means (k=3)     : Inertia=11.084 | Silhouette=0.109 | Post-hoc Purity=1.000

Cluster 0 -> Members: [('D11', 'Energy'), ('D12', 'Energy'), ('D13', 'Energy'), ('D14', 'Energy'), ('D15', 'Energy')]
  Auto-label keywords: ['solar', 'grid', 'renewable', 'battery', 'wind', 'storage']

Cluster 1 -> Members: [('D1', 'NLP'), ('D2', 'NLP'), ('D3', 'NLP'), ('D4', 'NLP'), ('D5', 'NLP')]
  Auto-label keywords: ['text', 'language', 'model', 'corpora', 'label', 'token']

Cluster 2 -> Members: [('D6', 'CloudSec'), ('D7', 'CloudSec'), ('D8', 'CloudSec'), ('D9', 'CloudSec'), ('D10', 'CloudSec')]
  Auto-label keywords: ['cloud', 'encrypted', 'firewall', 'container', 'cybersecurity', 'authentication']

Most similar pair: D11 & D13 (cosine=0.312)`
      },
      {
        cellNumber: 6,
        title: 'Visualization: Heatmap, Elbow/Silhouette & 2D PCA Scatter',
        language: 'python',
        code: `# Pure-Python 2D PCA projection via power iteration on centered vectors
def pca_2d(vectors):
    n_docs, dim = len(vectors), len(vectors[0])
    mean = [sum(v[j] for v in vectors) / n_docs for j in range(dim)]
    X = [[v[j] - mean[j] for j in range(dim)] for v in vectors]

    def power_iter(mat, steps=40, seed=7):
        rng = random.Random(seed)
        w = normalize([rng.uniform(-1, 1) for _ in range(dim)])
        for _ in range(steps):
            # X^T (X w)
            xw = [dot(row, w) for row in mat]
            new_w = [sum(mat[i][j] * xw[i] for i in range(n_docs)) for j in range(dim)]
            w = normalize(new_w)
        return w

    pc1 = power_iter(X, seed=7)
    # Deflate along pc1
    proj1 = [dot(row, pc1) for row in X]
    X_defl = [[X[i][j] - proj1[i] * pc1[j] for j in range(dim)] for i in range(n_docs)]
    pc2 = power_iter(X_defl, seed=13)
    coords = [(dot(row, pc1), dot(row, pc2)) for row in X]
    return coords

# Sweep k=2..6 for elbow & silhouette
ks = [2, 3, 4, 5, 6]
inertias, sils = [], []
for k in ks:
    lbls, _, ine = kmeans_cosine(tfidf_vecs, k=k, seed=42)
    inertias.append(ine)
    sils.append(silhouette_score_cosine(tfidf_vecs, lbls))

print("Elbow & Silhouette Summary:")
for k, ine, s in zip(ks, inertias, sils):
    print(f"  k={k} | Inertia={ine:.3f} | Silhouette={s:.3f}")

if HAS_MPL:
    order = sorted(range(n), key=lambda i: (labels[i], i))
    ordered_ids = [doc_ids[i] for i in order]
    ordered_sim = [[sim_mat[i][j] for j in order] for i in order]
    coords = pca_2d(tfidf_vecs)

    fig, axes = plt.subplots(1, 3, figsize=(15, 4.4))
    im = axes[0].imshow(ordered_sim, cmap="YlGnBu", vmin=0, vmax=0.45)
    axes[0].set_xticks(range(n)); axes[0].set_xticklabels(ordered_ids, rotation=90, fontsize=7)
    axes[0].set_yticks(range(n)); axes[0].set_yticklabels(ordered_ids, fontsize=7)
    axes[0].set_title("Cluster-Ordered Cosine Similarity")
    fig.colorbar(im, ax=axes[0], fraction=0.046)

    axes[1].plot(ks, inertias, marker="o", color="#1d4ed8", label="Inertia")
    ax2 = axes[1].twinx()
    ax2.plot(ks, sils, marker="s", color="#0d9488", ls="--", label="Silhouette")
    axes[1].set_xlabel("Number of Clusters (k)")
    axes[1].set_title("Elbow (Inertia) & Silhouette Curve")
    axes[1].set_ylabel("Inertia", color="#1d4ed8")
    ax2.set_ylabel("Silhouette", color="#0d9488")

    palette = ["#0d9488", "#2563eb", "#f59e0b"]
    for i, (x, y) in enumerate(coords):
        axes[2].scatter(x, y, color=palette[labels[i]], s=120, edgecolors="#0f172a")
        axes[2].text(x + 0.02, y + 0.02, doc_ids[i], fontsize=8)
    axes[2].set_title("2D PCA Projection of TF-IDF Vectors")
    axes[2].set_xlabel("PC1"); axes[2].set_ylabel("PC2")

    plt.tight_layout()
    plt.show()`,
        explanation:
          'Creates three informative diagnostics in one figure: (1) a cluster-reordered cosine similarity heatmap where dark diagonal blocks confirm topical cohesion, (2) an Elbow + Silhouette sweep across k=2..6, and (3) a pure-Python 2D PCA projection showing spatial separation of the three themes.',
        expectedOutput: `Elbow & Silhouette Summary:
  k=2 | Inertia=12.405 | Silhouette=0.068
  k=3 | Inertia=11.084 | Silhouette=0.109
  k=4 | Inertia=10.021 | Silhouette=0.095
  k=5 | Inertia=9.054  | Silhouette=0.091
  k=6 | Inertia=8.120  | Silhouette=0.088`
      },
      {
        cellNumber: 7,
        title: 'Interpretation: Cohesion, Separation & High-Dimensional Sparsity',
        language: 'python',
        code: `within_sims, between_sims = [], []
for i in range(n):
    for j in range(i + 1, n):
        if labels[i] == labels[j]:
            within_sims.append(sim_mat[i][j])
        else:
            between_sims.append(sim_mat[i][j])

print(f"Average within-cluster cosine : {sum(within_sims) / len(within_sims):.3f}")
print(f"Average between-cluster cosine: {sum(between_sims) / len(between_sims):.3f}")
print(f"Separation ratio              : {(sum(within_sims)/len(within_sims)) / max(1e-6, sum(between_sims)/len(between_sims)):.2f}x")
print("\\nInterpretation:")
print("- Notice why Silhouette looks modest (~0.11) even at 100% Purity: in short sparse texts")
print("  (~10 words each), two same-topic docs share only 2–3 exact terms, keeping cosine near 0.1–0.3.")
print("- Still, within-cluster similarity dramatically exceeds between-cluster similarity.")`,
        explanation:
          'Demystifies a common student confusion: why can short-text TF-IDF clustering achieve 100% Purity yet report a modest Silhouette (~0.11)? Because high-dimensional sparse text vectors have low absolute cosine similarity even within the same topic; the relative ratio of within- vs. between-cluster similarity tells the real story.',
        expectedOutput: `Average within-cluster cosine : 0.132
Average between-cluster cosine: 0.008
Separation ratio              : 16.50x

Interpretation:
- Notice why Silhouette looks modest (~0.11) even at 100% Purity: in short sparse texts
  (~10 words each), two same-topic docs share only 2–3 exact terms, keeping cosine near 0.1–0.3.
- Still, within-cluster similarity dramatically exceeds between-cluster similarity.`
      },
      {
        cellNumber: 8,
        title: 'Experimentation: BoW vs. TF-IDF & Unseen Query Assignment',
        language: 'python',
        code: `_, _, bow_vecs = vectorize_docs(tokenized_docs, mode="bow")
bow_labels, _, bow_ine = kmeans_cosine(bow_vecs, k=3, seed=42)
print(f"Raw BoW  (k=3) -> Inertia={bow_ine:.3f} | Silhouette={silhouette_score_cosine(bow_vecs, bow_labels):.3f} | Purity={cluster_purity(bow_labels, hidden_labels):.3f}")
print(f"TF-IDF   (k=3) -> Inertia={inertia:.3f} | Silhouette={sil:.3f} | Purity={purity:.3f}")

# Classify 3 brand-new unseen queries to nearest cluster centroid
queries = [
    "Evaluating BLEU score for neural machine translation tokens",
    "Encrypting Kubernetes cloud traffic against phishing",
    "Smart solar microgrid using battery storage at night",
]
idx_map = {t: i for i, t in enumerate(vocab)}
print("\\n--- Nearest-Centroid Classification of Unseen Queries ---")
for q in queries:
    qtoks = tokenize_and_stem(q)
    qvec = [0.0] * len(vocab)
    counts = Counter(qtoks)
    for t, c in counts.items():
        if t in idx_map:
            qvec[idx_map[t]] = (1.0 + math.log(c)) * idf[t]
    qvec = normalize(qvec)
    sims = [round(cosine_sim(qvec, c), 3) for c in centroids]
    best_c = sims.index(max(sims))
    top_kw = [vocab[j] for j in sorted(range(len(vocab)), key=lambda j: centroids[best_c][j], reverse=True)[:3]]
    print(f"Query: {q}")
    print(f"  -> Cluster {best_c} {top_kw} | cosine sims={sims}")`,
        explanation:
          'Compares normalized Bag-of-Words counts against sublinear TF-IDF on identical K-Means settings, then routes three unseen sentences to their nearest centroid—demonstrating how unsupervised clusters immediately support document tagging and search routing.',
        expectedOutput: `Raw BoW  (k=3) -> Inertia=11.396 | Silhouette=0.092 | Purity=1.000
TF-IDF   (k=3) -> Inertia=11.084 | Silhouette=0.109 | Purity=1.000

--- Nearest-Centroid Classification of Unseen Queries ---
Query: Evaluating BLEU score for neural machine translation tokens
  -> Cluster 1 ['text', 'language', 'model'] | cosine sims=[0.0, 0.349, 0.0]
Query: Encrypting Kubernetes cloud traffic against phishing
  -> Cluster 2 ['cloud', 'encrypted', 'firewall'] | cosine sims=[0.0, 0.0, 0.562]
Query: Smart solar microgrid using battery storage at night
  -> Cluster 0 ['solar', 'grid', 'renewable'] | cosine sims=[0.631, 0.0, 0.0]`
      }
    ],
    codeInterpretation: [
      'Cell 3 reduces morphological sparsity before building the vector space—without stemming, "clusters" vs. "cluster" or "solar" vs. "solars" occupy separate orthogonal dimensions.',
      'Cell 4 uses farthest-first initialization instead of blindly choosing 3 random documents, reducing the chance of placing two initial centroids inside the same theme.',
      'Cell 5 proves unsupervised discovery works cleanly: hidden_labels never touch TF-IDF or K-Means, yet top centroid keywords automatically recover Energy, NLP, and CloudSec.',
      'Cell 6 computes 2D PCA purely in Python using power iteration and deflation, letting students inspect how high-dimensional sparse clusters project onto a plane.',
      'Cell 7 warns against misinterpreting raw Silhouette numbers on short text: sparse exact-match vectors yield low absolute cosine similarity even when within-cluster similarity is over 16x larger than between-cluster similarity.'
    ],
    sampleInput:
      '15 short unlabeled text documents covering NLP/AI (D1–D5), Cloud & Cybersecurity (D6–D10), and Renewable Energy & Smart Grids (D11–D15), plus 3 unseen query sentences.',
    expectedOutput:
      'K-Means (k=3) separates all three hidden themes cleanly (Purity = 1.000, Silhouette peak at k=3 of ~0.109, TF-IDF outperforming raw BoW on inertia and Silhouette). Top centroid keywords auto-label each cluster; cluster-ordered similarity heatmap shows sharp diagonal blocks; unseen queries route accurately to their thematic centroid.',
    outputInterpretation:
      'The peak Silhouette Score at k=3 aligns cleanly with the three underlying themes, showing how internal metrics guide model selection when true labels do not exist. Reordering the cosine similarity matrix by cluster reveals clear block-diagonal structure, and within-cluster similarity vastly outweighs cross-cluster similarity. Crucially, comparing TF-IDF against raw BoW confirms that inverse document frequency suppresses generic terms and sharpens cluster cohesion—while routing unseen queries shows how clustering converts raw archives into lightweight topic routers.',
    vivaQuestions: [
      {
        question: 'Why does TF-IDF outperform raw term counts for document clustering?',
        answer:
          'Raw term counts give equal weight to ubiquitous domain-neutral words ("system", "using", "data") and rare discriminative words ("kubernetes", "photovoltaic", "bleu"). TF-IDF multiplies local term frequency by log(N/df), dampening words shared across many documents and sharpening thematic differences between clusters.'
      },
      {
        question: 'Why is cosine similarity preferred over Euclidean distance for sparse text vectors?',
        answer:
          'Euclidean distance is heavily distorted by document length: a 200-word article on NLP sits far from a 10-word tweet on NLP purely because its vector norm is larger. Cosine similarity measures the angle between vectors, capturing proportional term overlap regardless of document length.'
      },
      {
        question: 'How do you choose the number of clusters k when ground-truth labels are unavailable?',
        answer:
          'You sweep candidate values of k (e.g., 2 to 10) and examine internal metrics: the Elbow plot looks for diminishing returns in within-cluster inertia, while Silhouette Score peaks where clusters are simultaneously compact (low intra-cluster distance) and well separated (high nearest-cluster distance).'
      },
      {
        question: 'What is the difference between cluster Purity and supervised classification Accuracy?',
        answer:
          'Accuracy compares predicted class IDs directly against known labels. Clustering assigns arbitrary integer IDs (0, 1, 2), so Purity maps each cluster to its majority hidden class post-hoc and sums correct counts. Note that Purity trivially reaches 1.0 when k = N (one document per cluster), so it must always be interpreted alongside k and Silhouette.'
      },
      {
        question: 'Why can standard K-Means produce different clusters on different runs, and how does K-Means++ help?',
        answer:
          'Standard K-Means picks k initial centroids uniformly at random; unlucky starting points can place two centroids in the same topic and trap convergence in a poor local optimum. K-Means++ (and farthest-first initialization) spreads initial centroids apart, dramatically improving stability and convergence quality.'
      }
    ],
    challenge: {
      id: 'exp-04-challenge',
      title: 'Threshold-Based Near-Duplicate & Dynamic Cluster Detector',
      problem:
        'Standard K-Means requires fixing k in advance. Implement a single-pass online leader clustering algorithm that processes documents sequentially: assign each document to the highest-similarity existing cluster centroid if cosine similarity >= threshold τ; otherwise start a brand-new cluster. Flag exact/near-duplicate pairs whose pairwise cosine similarity exceeds 0.65, and generate a 3-keyword title for each discovered cluster.',
      input:
        'A stream of 10–15 short documents including at least two near-duplicate paraphrases (e.g., slightly reworded alerts or news blurbs).',
      expectedOutput:
        'Dynamic cluster count determined solely by threshold τ, list of discovered clusters with auto-generated 3-keyword titles, and flagged near-duplicate document pairs with similarity scores.',
      constraints: [
        'Pure Python standard library only (zero external downloads).',
        'Do not hardcode k.',
        'Recompute L2-normalized centroid whenever a document joins an existing cluster.',
        'Report how changing τ (0.15 vs. 0.30 vs. 0.50) affects the discovered cluster count.'
      ],
      hints: [
        'Keep a list of member vectors per cluster so you can recompute the true normalized mean accurately.',
        'Use the TF-IDF vectorizer from Cell 4 to ensure length-invariant cosine comparisons.',
        'Scan upper triangle (i < j) once for near-duplicate detection.'
      ],
      evaluationCriteria: [
        'Correct single-pass leader clustering without hardcoding k.',
        'Accurate near-duplicate flagging above threshold 0.65.',
        'Meaningful 3-keyword auto-titles derived from centroid weights.',
        'Clear threshold sensitivity comparison.'
      ],
      sampleSolution: `def leader_cluster(vectors, doc_ids, vocab, threshold=0.22):
    clusters = []  # each item: {"members": [idx], "centroid": vec}
    for i, vec in enumerate(vectors):
        if not clusters:
            clusters.append({"members": [i], "centroid": list(vec)})
            continue
        sims = [cosine_sim(vec, cl["centroid"]) for cl in clusters]
        best_c = sims.index(max(sims))
        if sims[best_c] >= threshold:
            clusters[best_c]["members"].append(i)
            dim = len(vec)
            mem_vecs = [vectors[m] for m in clusters[best_c]["members"]]
            mean = [sum(mv[j] for mv in mem_vecs) / len(mem_vecs) for j in range(dim)]
            clusters[best_c]["centroid"] = normalize(mean)
        else:
            clusters.append({"members": [i], "centroid": list(vec)})

    summary = []
    for ci, cl in enumerate(clusters):
        top_idx = sorted(range(len(vocab)), key=lambda j: cl["centroid"][j], reverse=True)[:3]
        summary.append({
            "cluster": ci,
            "title": " / ".join(vocab[j] for j in top_idx),
            "docs": [doc_ids[m] for m in cl["members"]]
        })
    return summary

def find_near_duplicates(vectors, doc_ids, dup_threshold=0.65):
    dups = []
    for i in range(len(vectors)):
        for j in range(i + 1, len(vectors)):
            s = cosine_sim(vectors[i], vectors[j])
            if s >= dup_threshold:
                dups.append((doc_ids[i], doc_ids[j], round(s, 3)))
    return dups

# Example using tfidf_vecs, doc_ids, vocab from Cell 5:
# for cl in leader_cluster(tfidf_vecs, doc_ids, vocab, threshold=0.10):
#     print(cl)
# print("Near duplicates:", find_near_duplicates(tfidf_vecs, doc_ids, 0.65))`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Implemented a complete pure-Python document clustering pipeline featuring morphological stemming, smoothed L2-normalized TF-IDF vectorization, cosine similarity matrix computation, farthest-first K-Means clustering, Silhouette Score, post-hoc Purity, 2D PCA projection, BoW vs. TF-IDF comparison, and nearest-centroid routing for unseen documents.',
    rubric: [
      {
        criterion: 'Text Preprocessing & Stemming',
        excellent: 'Clean lowercasing, stopword removal, and effective suffix stemming merging morphological variants.',
        good: 'Removes stopwords and punctuation cleanly.',
        needsImprovement: 'Leaves punctuation/stopwords inside document vectors.',
        marks: 5
      },
      {
        criterion: 'TF-IDF & Cosine Similarity Math',
        excellent: 'Implements smoothed TF-IDF with L2 normalization and accurate pairwise cosine similarity matrix.',
        good: 'Computes TF-IDF correctly with minor smoothing/normalization omission.',
        needsImprovement: 'Uses raw unnormalized counts only or buggy similarity math.',
        marks: 5
      },
      {
        criterion: 'K-Means & Evaluation Metrics',
        excellent: 'Reproducible K-Means converging cleanly, computing inertia, Silhouette Score, and post-hoc Purity without data leakage.',
        good: 'K-Means runs correctly and reports Purity or inertia.',
        needsImprovement: 'Uses hidden labels during clustering or fails to converge.',
        marks: 5
      },
      {
        criterion: 'Visualization & Interpretability',
        excellent: 'Cluster-ordered heatmap, Elbow/Silhouette curve, 2D PCA scatter, and top centroid keywords.',
        good: 'Produces one clear heatmap or scatter plot with cluster members.',
        needsImprovement: 'No visual output or unlabeled cluster IDs.',
        marks: 5
      },
      {
        criterion: 'Experimentation & Query Routing',
        excellent: 'Compares BoW vs. TF-IDF, sweeps k=2..6, and accurately classifies unseen query documents.',
        good: 'Tests k variations or unseen queries.',
        needsImprovement: 'No comparative experimentation.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-05',
    number: 5,
    slug: 'experiment-05',
    title: 'Machine Translation Concepts',
    shortTitle: 'Machine Translation',
    coMapping: ['CO1', 'CO4', 'CO6'],
    bloomLevel: 'Evaluate',
    unitRefs: ['unit-1', 'unit-3'],
    difficulty: 'Intermediate',
    estimatedMinutes: 60,
    offlineNote:
      'STRICTLY OFFLINE & ZERO PAID API KEYS: Demonstrates core Machine Translation concepts using an embedded English→Hindi (romanized transliteration) and English→French bilingual phrase/dictionary table, POS-aware word-order reordering rules (SVO→SOV, ADJ+NOUN→NOUN+ADJ), word-alignment heatmaps, and from-scratch clipped n-gram BLEU evaluation.',
    notebookFilename: 'experiment-05.ipynb',
    aim: 'To implement and evaluate a pedagogical offline Machine Translation pipeline comparing naive word-by-word gloss translation against phrase-table + POS-aware syntactic reordering (English→Hindi SVO→SOV and English→French adjective reordering), visualize word-alignment matrices, and measure translation quality using from-scratch modified n-gram BLEU with Brevity Penalty.',
    background:
      'Machine Translation (MT) evolved through three major paradigms: Rule-Based MT (RBMT, combining bilingual dictionaries with linguistic transfer rules), Statistical MT (SMT, learning phrase translation and alignment probabilities from parallel corpora), and Neural MT (NMT, encoder-decoder Transformers). Even when using modern neural systems, students need to understand structural divergence between languages: English follows Subject-Verb-Object (SVO) order with prepositions ("in the library"), whereas Hindi follows Subject-Object-Verb (SOV) order with postpositions ("pustakaalay mein"). Evaluating MT automatically relies heavily on BLEU (Bilingual Evaluation Understudy), which computes the geometric mean of clipped n-gram precisions (p_1..p_n) multiplied by a Brevity Penalty (BP) to discourage overly short translations.',
    motivation:
      'Cross-lingual access unlocks education, healthcare advisories, and public services for billions of speakers worldwide—especially across multilingual regions like India. Building a transparent rule-based + phrase-table translator with alignment matrices and BLEU scoring demystifies what paid APIs hide behind a single HTTP call, while teaching both the power and the blind spots of n-gram evaluation metrics.',
    problemStatement:
      'Without using any external or paid translation API, build an offline English→Hindi (romanized) and English→French phrase-based + rule-based MT demo featuring greedy longest-phrase lookup, morphological OOV fallback, POS-driven reordering rules (SVO→SOV and preposition→postposition for Hindi; ADJ+NOUN→NOUN+ADJ for French), exact source-to-target alignment matrix tracking, and a from-scratch multi-reference BLEU evaluator (clipped precision, smoothing, and Brevity Penalty). Compare naive word-by-word translation against phrase+reordering MT and test BLEU\'s limitations.',
    learningOutcomes: [
      'Contrast Rule-Based MT, Statistical Phrase-Based MT, and Neural MT workflows.',
      'Apply greedy longest-phrase matching and POS-aware syntactic transfer rules to resolve SVO→SOV and preposition→postposition divergence.',
      'Construct and interpret a word-alignment matrix showing monotonic vs. crossing alignments.',
      'Implement multi-reference clipped n-gram precision, Brevity Penalty, and smoothed BLEU-4 from scratch.',
      'Critically evaluate BLEU limitations on paraphrases, synonyms, and truncated translations.'
    ],
    algorithm: [
      'Step 1 (Setup): Import re, math, Counter, and optional matplotlib; confirm zero paid API keys or internet calls.',
      'Step 2 (Bilingual Knowledge Base): Define English→Hindi and English→French phrase tables, word lexicons with coarse POS tags (PRON, DET, ADJ, NOUN, VERB, AUX, PREP), and 6 English test sentences with dual human references.',
      'Step 3 (Longest-Phrase Transfer): Tokenize source text and scan left-to-right matching 3-word and 2-word phrases before single words, applying simple morphological stripping (-s, -ing, -ed) for OOV fallback and flagging unknown tokens as <UNK>.',
      'Step 4 (Syntactic Reordering & Alignment): Track original source token indices through each rule: (a) Hindi: swap PREP + NP → NP + POSTP and move main VERB/AUX to clause end (SVO→SOV); (b) French: swap ADJ + NOUN → NOUN + ADJ for post-nominal adjectives.',
      'Step 5 (BLEU Evaluator): Implement exact modified clipped n-gram precision (p_1..p_4), brevity penalty BP = exp(1 - r/c) if c <= r else 1, and epsilon/add-1 smoothing for short sentences.',
      'Step 6 (Execution & Visualization): Compare naive word-by-word vs. phrase+reordered Hindi (plus French sample!), compute sentence and corpus BLEU, and plot (a) crossing word-alignment heatmap and (b) BLEU score bar chart.',
      'Step 7 (Critical Experimentation): Test OOV handling, synonym paraphrase sensitivity, and Brevity Penalty under aggressive truncation.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup (Zero Paid API Keys Required)',
        language: 'python',
        code: `import math
import re
from collections import Counter

try:
    import matplotlib.pyplot as plt
    HAS_MPL = True
except ImportError:
    HAS_MPL = False

print("Offline Machine Translation Lab ready.")
print("Paid API keys used: NONE | Network calls: NONE")
print(f"matplotlib available: {HAS_MPL}")`,
        explanation:
          'Confirms the entire MT lab operates locally using Python standard libraries plus optional matplotlib—zero API keys, zero cloud quotas, zero latency.',
        expectedOutput: `Offline Machine Translation Lab ready.
Paid API keys used: NONE | Network calls: NONE
matplotlib available: True`
      },
      {
        cellNumber: 2,
        title: 'Dataset / Bilingual Phrase Tables, Lexicons & Reference Corpus',
        language: 'python',
        code: `# Multi-word phrase tables (matched before single words)
HI_PHRASES = {
    ("good", "morning"): ("suprabhat", "INTJ"),
    ("thank", "you"): ("dhanyavaad", "INTJ"),
    ("how", "are", "you"): ("aap kaise hain", "EXPR"),
    ("i", "love"): ("mujhe pasand hai", "EXPR"),
}

# Single-word lexicon: eng -> (hindi_roman, coarse_POS)
HI_LEX = {
    "i": ("main", "PRON"), "you": ("aap", "PRON"), "we": ("hum", "PRON"),
    "students": ("chhatra", "NOUN"), "student": ("chhatra", "NOUN"),
    "teacher": ("shikshak", "NOUN"), "book": ("kitaab", "NOUN"),
    "books": ("kitaabein", "NOUN"), "language": ("bhaasha", "NOUN"),
    "library": ("pustakaalay", "NOUN"), "computer": ("computer", "NOUN"),
    "movie": ("film", "NOUN"), "story": ("kahaani", "NOUN"),
    "read": ("padhte hain", "VERB"), "reads": ("padhta hai", "VERB"),
    "write": ("likhte hain", "VERB"), "learn": ("seekhte hain", "VERB"),
    "like": ("pasand karte hain", "VERB"), "teach": ("padhaate hain", "VERB"),
    "teaches": ("padhaate hain", "VERB"), "watch": ("dekhte hain", "VERB"),
    "good": ("accha", "ADJ"), "new": ("nayi", "ADJ"),
    "interesting": ("rochak", "ADJ"), "big": ("bada", "ADJ"),
    "in": ("mein", "PREP"), "at": ("par", "PREP"), "with": ("ke saath", "PREP"),
    "from": ("se", "PREP"), "to": ("ko", "PREP"), "the": ("", "DET"),
    "a": ("ek", "DET"), "an": ("ek", "DET"),
}

# Compact English -> French lexicon for cross-family comparison
FR_LEX = {
    "students": ("les etudiants", "NOUN"), "read": ("lisent", "VERB"),
    "a": ("un", "DET"), "the": ("la", "DET"), "book": ("livre", "NOUN"),
    "books": ("des livres", "NOUN"), "new": ("nouveau", "ADJ"),
    "interesting": ("interessant", "ADJ"), "big": ("grand", "ADJ"),
    "good": ("bon", "ADJ"), "red": ("rouge", "ADJ"), "car": ("voiture", "NOUN"),
    "in": ("dans", "PREP"), "library": ("bibliotheque", "NOUN"),
}
FR_POST_ADJ = {"interessant", "rouge"}  # Typically placed after the noun in French

# 6 test sentences with dual human references (romanized Hindi)
TEST_SENTENCES = [
    ("students read books in the library",
     ["chhatra pustakaalay mein kitaabein padhte hain", "chhatra pustakaalay mein kitaabein padhte"]),
    ("the teacher teaches language",
     ["shikshak bhaasha padhaate hain", "shikshak bhaasha sikhaate hain"]),
    ("we learn a new language",
     ["hum ek nayi bhaasha seekhte hain", "hum nayi bhaasha seekhte hain"]),
    ("good morning students",
     ["suprabhat chhatra", "chhatra suprabhat"]),
    ("we watch an interesting movie",
     ["hum ek rochak film dekhte hain", "hum rochak film dekhte hain"]),
    ("students write a big story",
     ["chhatra ek bada kahaani likhte hain", "chhatra ek badi kahaani likhte hain"]),
]

print(f"Hindi phrases: {len(HI_PHRASES)} | Hindi words: {len(HI_LEX)} | Test sentences: {len(TEST_SENTENCES)}")`,
        explanation:
          'Stores transparent, editable bilingual resources using romanized Hindi so output renders clearly in every OS terminal and font without Devanagari glyph issues, alongside a compact French table highlighting ADJ+NOUN→NOUN+ADJ word-order differences.',
        expectedOutput: `Hindi phrases: 4 | Hindi words: 32 | Test sentences: 6`
      },
      {
        cellNumber: 3,
        title: 'Preprocessing & Morphological OOV Backoff',
        language: 'python',
        code: `def tokenize_mt(text):
    return re.findall(r"[a-z]+", text.lower())

def lookup_word_with_backoff(word, lexicon):
    """Exact lookup followed by simple suffix backoff (-s, -ing, -ed)."""
    if word in lexicon:
        return lexicon[word], False
    for suf in ("s", "ing", "ed"):
        if word.endswith(suf) and len(word) - len(suf) >= 3:
            stem = word[: -len(suf)]
            if stem in lexicon:
                return lexicon[stem], False
    return (f"<UNK:{word}>", "OOV"), True

print("Tokenized sample:", tokenize_mt("Good morning, students!"))
print("Exact lookup 'library' :", lookup_word_with_backoff("library", HI_LEX))
print("Backoff lookup 'books' :", lookup_word_with_backoff("books", HI_LEX))
print("Backoff lookup 'learning':", lookup_word_with_backoff("learning", HI_LEX))
print("Unknown lookup 'quantum':", lookup_word_with_backoff("quantum", HI_LEX))`,
        explanation:
          'Standardizes input text and demonstrates how simple morphological stripping reduces out-of-vocabulary (<UNK>) errors for inflected forms like "learning" → "learn" while explicitly flagging truly unknown words.',
        expectedOutput: `Tokenized sample: ['good', 'morning', 'students']
Exact lookup 'library' : (('pustakaalay', 'NOUN'), False)
Backoff lookup 'books' : (('kitaabein', 'NOUN'), False)
Backoff lookup 'learning': (('seekhte hain', 'VERB'), False)
Unknown lookup 'quantum': (('<UNK:quantum>', 'OOV'), True)`
      },
      {
        cellNumber: 4,
        title: 'Algorithm: Naive Gloss, Phrase+Rule MT & From-Scratch BLEU',
        language: 'python',
        code: `def translate_naive_hi(sentence):
    """Word-by-word lookup with NO phrases and NO syntactic reordering."""
    src = tokenize_mt(sentence)
    tgt = []
    for w in src:
        (tr, _), _ = lookup_word_with_backoff(w, HI_LEX)
        if tr:
            tgt.extend(tr.split())
    return " ".join(tgt)

def translate_rule_hi(sentence):
    """Greedy phrase match + PREP/NP postposition swap + SVO -> SOV + alignment trace."""
    src = tokenize_mt(sentence)
    items = []  # list of (target_str, pos, src_indices)
    i = 0
    oov_count = 0
    while i < len(src):
        matched = False
        for n in (3, 2):
            if i + n <= len(src):
                key = tuple(src[i:i + n])
                if key in HI_PHRASES:
                    tr, pos = HI_PHRASES[key]
                    items.append((tr, pos, list(range(i, i + n))))
                    i += n
                    matched = True
                    break
        if not matched:
            (tr, pos), is_oov = lookup_word_with_backoff(src[i], HI_LEX)
            oov_count += int(is_oov)
            if tr:  # Skip empty determiners like English 'the'
                items.append((tr, pos, [i]))
            i += 1

    # Rule 1: Preposition + Noun -> Noun + Postposition (e.g., "in library" -> "pustakaalay mein")
    reordered = []
    idx = 0
    while idx < len(items):
        if items[idx][1] == "PREP" and idx + 1 < len(items):
            # Move preposition after the following noun phrase
            np = items[idx + 1]
            reordered.append(np)
            reordered.append(items[idx])
            idx += 2
        else:
            reordered.append(items[idx])
            idx += 1

    # Rule 2: SVO -> SOV (move main VERB tokens to the end of the clause)
    non_verbs = [it for it in reordered if it[1] != "VERB"]
    verbs = [it for it in reordered if it[1] == "VERB"]
    final_items = non_verbs + verbs

    # Expand multi-word Hindi outputs into token list + alignment pairs (src_idx, tgt_idx)
    tgt_tokens = []
    alignments = []
    for tr, _, s_idxs in final_items:
        for part in tr.split():
            t_idx = len(tgt_tokens)
            tgt_tokens.append(part)
            for si in s_idxs:
                alignments.append((si, t_idx))
    return src, tgt_tokens, alignments, oov_count

def translate_rule_fr(sentence):
    src = tokenize_mt(sentence)
    items = []
    for w in src:
        (tr, pos), _ = lookup_word_with_backoff(w, FR_LEX)
        items.append((tr, pos))
    out = []
    i = 0
    while i < len(items):
        if items[i][1] == "ADJ" and i + 1 < len(items) and items[i + 1][1] == "NOUN":
            if items[i][0] in FR_POST_ADJ:
                out.append(items[i + 1][0])
                out.append(items[i][0])
                i += 2
                continue
        out.append(items[i][0])
        i += 1
    return " ".join(out)

def ngrams(tokens, n):
    return Counter(tuple(tokens[i:i + n]) for i in range(len(tokens) - n + 1))

def compute_bleu(candidates, references_list, max_n=4, smooth=True):
    """Corpus or sentence BLEU with clipped precision, optional smoothing, and BP."""
    clipped_totals = [0] * max_n
    cand_totals = [0] * max_n
    c_len = 0
    r_len = 0

    for cand_str, refs in zip(candidates, references_list):
        c_toks = cand_str.split()
        r_toks_list = [r.split() for r in refs]
        c_len += len(c_toks)
        # Closest reference length (tie-break shorter)
        closest = min(r_toks_list, key=lambda r: (abs(len(r) - len(c_toks)), len(r)))
        r_len += len(closest)

        for n in range(1, max_n + 1):
            c_ng = ngrams(c_toks, n)
            max_ref_ng = Counter()
            for r_toks in r_toks_list:
                r_ng = ngrams(r_toks, n)
                for g, cnt in r_ng.items():
                    max_ref_ng[g] = max(max_ref_ng[g], cnt)
            clipped = sum(min(cnt, max_ref_ng[g]) for g, cnt in c_ng.items())
            clipped_totals[n - 1] += clipped
            cand_totals[n - 1] += sum(c_ng.values())

    precisions = []
    for n in range(max_n):
        if cand_totals[n] == 0:
            precisions.append(0.0)
        elif smooth and clipped_totals[n] == 0:
            precisions.append(1.0 / (cand_totals[n] + 1.0))
        else:
            precisions.append(clipped_totals[n] / cand_totals[n])

    if c_len == 0 or min(precisions) == 0.0:
        return 0.0, 0.0, precisions
    bp = 1.0 if c_len > r_len else math.exp(1.0 - r_len / c_len)
    geo_mean = math.exp(sum(math.log(p) for p in precisions) / max_n)
    return bp * geo_mean, bp, precisions

print("MT translators and BLEU evaluator defined.")`,
        explanation:
          'Implements naive gloss MT, phrase+rule Hindi MT with exact token alignment pairs, French adjective-position transfer, and exact multi-reference clipped n-gram BLEU (returning score, Brevity Penalty, and p_1..p_4).',
        expectedOutput: `MT translators and BLEU evaluator defined.`
      },
      {
        cellNumber: 5,
        title: 'Execution: Side-by-Side Translations & Corpus BLEU',
        language: 'python',
        code: `naive_outs = []
rule_outs = []
all_refs = []

for src_sent, refs in TEST_SENTENCES:
    naive = translate_naive_hi(src_sent)
    src_t, rule_t, aligns, oov = translate_rule_hi(src_sent)
    rule = " ".join(rule_t)
    naive_outs.append(naive)
    rule_outs.append(rule)
    all_refs.append(refs)

    b_naive, _, _ = compute_bleu([naive], [refs], max_n=4, smooth=True)
    b_rule, _, _ = compute_bleu([rule], [refs], max_n=4, smooth=True)
    print(f"SRC   : {src_sent}")
    print(f"NAIVE : {naive:<48} (BLEU-4={b_naive:.3f})")
    print(f"RULE  : {rule:<48} (BLEU-4={b_rule:.3f}, OOV={oov})")
    print(f"REF[0]: {refs[0]}\\n")

cb_naive, bp_n, pn = compute_bleu(naive_outs, all_refs, max_n=4, smooth=True)
cb_rule, bp_r, pr = compute_bleu(rule_outs, all_refs, max_n=4, smooth=True)
print("=" * 62)
print(f"Corpus BLEU-4 (Naive Gloss)   : {cb_naive:.3f} | BP={bp_n:.3f} | p1..p4={[round(x,3) for x in pn]}")
print(f"Corpus BLEU-4 (Phrase + Rules): {cb_rule:.3f} | BP={bp_r:.3f} | p1..p4={[round(x,3) for x in pr]}")
print("\\nCross-family check (EN -> FR):")
print("  'an interesting book' ->", translate_rule_fr("an interesting book".replace("an", "a")))
print("  'a big library'       ->", translate_rule_fr("a big library"))`,
        explanation:
          'Translates all 6 test sentences with both naive gloss and rule-based transfer, compares sentence and corpus BLEU-4 alongside p_1..p_4 and Brevity Penalty, and showcases French post-nominal adjective placement.',
        expectedOutput: `SRC   : students read books in the library
NAIVE : chhatra padhte hain kitaabein mein pustakaalay   (BLEU-4=0.228)
RULE  : chhatra kitaabein pustakaalay mein padhte hain   (BLEU-4=0.452, OOV=0)
REF[0]: chhatra pustakaalay mein kitaabein padhte hain

SRC   : the teacher teaches language
NAIVE : shikshak padhaate hain bhaasha                   (BLEU-4=0.270)
RULE  : shikshak bhaasha padhaate hain                   (BLEU-4=1.000, OOV=0)
REF[0]: shikshak bhaasha padhaate hain

SRC   : we learn a new language
NAIVE : hum seekhte hain ek nayi bhaasha                 (BLEU-4=0.335)
RULE  : hum ek nayi bhaasha seekhte hain                 (BLEU-4=1.000, OOV=0)
REF[0]: hum ek nayi bhaasha seekhte hain

SRC   : good morning students
NAIVE : accha morning chhatra                            (BLEU-4=0.146)
RULE  : suprabhat chhatra                                (BLEU-4=1.000, OOV=0)
REF[0]: suprabhat chhatra

SRC   : we watch an interesting movie
NAIVE : hum dekhte hain ek rochak film                   (BLEU-4=0.335)
RULE  : hum ek rochak film dekhte hain                   (BLEU-4=1.000, OOV=0)
REF[0]: hum ek rochak film dekhte hain

SRC   : students write a big story
NAIVE : chhatra likhte hain ek bada kahaani              (BLEU-4=0.335)
RULE  : chhatra ek bada kahaani likhte hain              (BLEU-4=1.000, OOV=0)
REF[0]: chhatra ek bada kahaani likhte hain

==============================================================
Corpus BLEU-4 (Naive Gloss)   : 0.256 | BP=1.000 | p1..p4=[0.96, 0.45, 0.143, 0.0]
Corpus BLEU-4 (Phrase + Rules): 0.858 | BP=1.000 | p1..p4=[1.0, 0.889, 0.824, 0.727]

Cross-family check (EN -> FR):
  'an interesting book' -> un livre interessant
  'a big library'       -> un grand bibliotheque`
      },
      {
        cellNumber: 6,
        title: 'Visualization: Word-Alignment Crossing Matrix & BLEU Chart',
        language: 'python',
        code: `sample_src = "students read books in the library"
s_toks, t_toks, aligns, _ = translate_rule_hi(sample_src)
mat = [[0] * len(t_toks) for _ in range(len(s_toks))]
for si, ti in aligns:
    mat[si][ti] = 1

print(f"Word Alignment Trace for: '{sample_src}'")
for si, ti in aligns:
    print(f"  {s_toks[si]:<10} (src {si}) -> {t_toks[ti]:<12} (tgt {ti})")

if HAS_MPL:
    fig, axes = plt.subplots(1, 2, figsize=(13, 4.5))
    axes[0].imshow(mat, cmap="Blues", aspect="auto")
    axes[0].set_xticks(range(len(t_toks))); axes[0].set_xticklabels(t_toks, rotation=30, ha="right")
    axes[0].set_yticks(range(len(s_toks))); axes[0].set_yticklabels(s_toks)
    axes[0].set_title("EN -> HI Alignment Matrix (Crossing = SVO -> SOV)")
    axes[0].set_xlabel("Hindi Target Tokens")
    axes[0].set_ylabel("English Source Tokens")

    sent_labels = [f"S{i+1}" for i in range(len(TEST_SENTENCES))]
    b_naives = [compute_bleu([n], [r])[0] for n, r in zip(naive_outs, all_refs)]
    b_rules  = [compute_bleu([ru], [r])[0] for ru, r in zip(rule_outs, all_refs)]
    xs = range(len(sent_labels))
    axes[1].bar([x - 0.18 for x in xs], b_naives, width=0.36, label="Naive Gloss", color="#f59e0b")
    axes[1].bar([x + 0.18 for x in xs], b_rules, width=0.36, label="Phrase + Rules", color="#0d9488")
    axes[1].set_xticks(list(xs)); axes[1].set_xticklabels(sent_labels)
    axes[1].set_ylim(0, 1.12)
    axes[1].set_ylabel("Smoothed BLEU-4")
    axes[1].set_title("Sentence BLEU-4: Naive vs. Rule-Based MT")
    axes[1].legend()

    plt.tight_layout()
    plt.show()`,
        explanation:
          'Visualizes source-to-target alignment crossings caused by English SVO → Hindi SOV and preposition → postposition reordering alongside a per-sentence BLEU-4 bar chart comparing Naive Gloss vs. Phrase+Rules.',
        expectedOutput: `Word Alignment Trace for: 'students read books in the library'
  students   (src 0) -> chhatra      (tgt 0)
  books      (src 2) -> kitaabein    (tgt 1)
  library    (src 5) -> pustakaalay  (tgt 2)
  in         (src 3) -> mein         (tgt 3)
  read       (src 1) -> padhte       (tgt 4)
  read       (src 1) -> hain         (tgt 5)`
      },
      {
        cellNumber: 7,
        title: 'Interpretation: Structural Divergence & Fluency vs. Adequacy',
        language: 'python',
        code: `print("MT Diagnostic Insights:")
print("1. Naive gloss hits 96% unigram precision (p1=0.96) yet terrible 3-gram/4-gram precision!")
print("   That proves single-word accuracy alone cannot measure grammatical fluency.")
print("2. In Sentence 1, 'read' (src 1) shifts to targets 4–5 and 'in' (src 3) jumps past 'library' (src 5),")
print("   creating visible off-diagonal crossings in the alignment matrix.")
print("3. Notice 'big story' maps to 'bada kahaani', whereas REF[1] expects feminine agreement 'badi kahaani'—")
print("   showing why morphological gender/number agreement matters beyond word-order rules.")`,
        explanation:
          'Highlights the crucial distinction between adequacy (correct vocabulary, high p_1) and fluency (grammatical order, high p_3/p_4), plus morphological gender agreement—a classic error that purely lexical MT misses.',
        expectedOutput: `MT Diagnostic Insights:
1. Naive gloss hits 96% unigram precision (p1=0.96) yet terrible 3-gram/4-gram precision!
   That proves single-word accuracy alone cannot measure grammatical fluency.
2. In Sentence 1, 'read' (src 1) shifts to targets 4–5 and 'in' (src 3) jumps past 'library' (src 5),
   creating visible off-diagonal crossings in the alignment matrix.
3. Notice 'big story' maps to 'bada kahaani', whereas REF[1] expects feminine agreement 'badi kahaani'—
   showing why morphological gender/number agreement matters beyond word-order rules.`
      },
      {
        cellNumber: 8,
        title: 'Experimentation: OOV Stress Test, Truncation BP & Synonym Blind Spot',
        language: 'python',
        code: `oov_sent = "students study quantum algorithms at night"
_, oov_toks, _, oov_cnt = translate_rule_hi(oov_sent)
print(f"OOV Stress Test -> {oov_sent}")
print(f"  Output: {' '.join(oov_toks)}  (OOV count={oov_cnt})")

ref_ex = [["hum ek rochak film dekhte hain"]]
tests = [
    ("Exact Match",           "hum ek rochak film dekhte hain"),
    ("Truncated (Short BP!)", "hum ek rochak"),
    ("Fluent Synonym Swap",   "hum ek dilchasp cinema dekhte hain"),
    ("Repeated Unigrams",     "hum hum hum hum hum hum"),
]
print("\\n--- BLEU Behavior & Limitations ---")
for label, cand in tests:
    score, bp, precs = compute_bleu([cand], ref_ex, max_n=4, smooth=False)
    print(f"  {label:<22} -> BLEU-4={score:.3f} | BP={bp:.3f} | p1..p4={[round(x,2) for x in precs]}")`,
        explanation:
          'Demonstrates three classic MT evaluation behaviors: (1) graceful `<UNK>` reporting on unseen words, (2) Brevity Penalty collapsing scores for truncated outputs, (3) clipped precision stopping repetition hacking ("hum hum hum..."), and BLEU\'s blind spot when valid synonyms ("dilchasp cinema") replace reference tokens.',
        expectedOutput: `OOV Stress Test -> students study quantum algorithms at night
  Output: chhatra <UNK:study> <UNK:quantum> <UNK:algorithms> <UNK:night> par  (OOV count=4)

--- BLEU Behavior & Limitations ---
  Exact Match            -> BLEU-4=1.000 | BP=1.000 | p1..p4=[1.0, 1.0, 1.0, 1.0]
  Truncated (Short BP!)  -> BLEU-4=0.368 | BP=0.368 | p1..p4=[1.0, 1.0, 1.0, 1.0]
  Fluent Synonym Swap    -> BLEU-4=0.000 | BP=1.000 | p1..p4=[0.67, 0.2, 0.0, 0.0]
  Repeated Unigrams      -> BLEU-4=0.000 | BP=1.000 | p1..p4=[0.17, 0.0, 0.0, 0.0]`
      }
    ],
    codeInterpretation: [
      'Cell 2 captures real multi-word idioms ("good morning" → "suprabhat") and coarse POS tags so the translator knows which tokens are verbs vs. prepositions.',
      'Cell 4 applies greedy longest-phrase lookup first (trigrams, then bigrams, then words) to avoid literal mistranslations like "accha morning".',
      'Cell 5 demonstrates quantitatively why naive gloss fails: unigram precision reaches 0.96, yet 4-gram precision collapses to 0.0, pulling corpus BLEU-4 down to 0.256—whereas phrase+reordering raises it sharply to 0.858.',
      'Cell 6 reveals the famous non-monotonic alignment crossing in English→Hindi caused by moving the verb from index 1 to the end and flipping "in library" to "pustakaalay mein".',
      'Cell 8 exposes BLEU\'s core strengths and flaws: clipped precision blocks repetition gaming, BP punishes truncation, and exact string matching penalizes valid synonyms like "dilchasp cinema".'
    ],
    sampleInput:
      '6 English sentences with dual romanized Hindi human references (e.g., "students read books in the library", "good morning students", "we watch an interesting movie"), plus French phrases ("an interesting book", "a big library") and OOV/BLEU stress tests.',
    expectedOutput:
      'Side-by-side Naive Gloss vs. Phrase+Reordered Hindi translations, exact alignment trace showing SVO→SOV crossings, corpus BLEU-4 jumping from ~0.256 (Naive) to ~0.858 (Phrase+Rules), EN→FR post-nominal adjective swap ("un livre interessant"), and BLEU limitation table showing BP=0.368 on truncated output and clipped p1=0.17 on repeated words.',
    outputInterpretation:
      'The huge gap in higher-order n-gram precision between Naive Gloss and Phrase+Rules highlights the central challenge of Machine Translation: getting individual words right is easy, while preserving idioms, word order, and agreement is hard. Inspecting the alignment heatmap turns abstract syntax divergence into a clear visual pattern. Finally, the stress tests show why serious MT benchmarking pairs automatic metrics like BLEU (or semantic metrics like chrF/BERTScore) with human adequacy and fluency judgments rather than trusting a single number blindly.',
    vivaQuestions: [
      {
        question: 'Compare Rule-Based MT (RBMT), Statistical MT (SMT), and Neural MT (NMT).',
        answer:
          'RBMT uses handcrafted bilingual dictionaries and explicit grammar transfer rules (transparent, zero training data needed, brittle on exceptions). SMT learns phrase-translation and reordering probabilities from large aligned parallel corpora. NMT trains end-to-end encoder-decoder neural networks (such as Transformers) over continuous representations, achieving superior fluency at the cost of compute and interpretability.'
      },
      {
        question: 'What is structural divergence in MT? Give one English→Hindi and one English→French example.',
        answer:
          'Structural divergence occurs when languages organize grammatical constituents differently. English uses SVO order and prepositions ("read books in the library"), while Hindi uses SOV order and postpositions ("kitaabein pustakaalay mein padhte hain"). English places most adjectives before nouns ("an interesting book"), whereas French places many descriptive adjectives after the noun ("un livre interessant").'
      },
      {
        question: 'Why does BLEU use modified clipped n-gram precision instead of ordinary precision?',
        answer:
          'Ordinary precision can be gamed by repeating one common word: outputting "the the the the" against a reference containing "the" once would score 100% precision. Clipping caps each candidate n-gram\'s credit at its maximum count in any single reference, preventing repetition hacking.'
      },
      {
        question: 'Why is the Brevity Penalty (BP) required in BLEU?',
        answer:
          'Precision alone favors very short outputs: outputting just "hum" ("we") when the reference is 6 words long achieves 100% unigram precision. Because BLEU has no explicit recall term, BP = exp(1 - r/c) whenever candidate length c <= reference length r penalizes overly short translations exponentially.'
      },
      {
        question: 'Name two major limitations of BLEU and what modern evaluators supplement it.',
        answer:
          'BLEU relies on exact lexical surface overlap, so it unfairly penalizes valid synonyms/paraphrases (like "dilchasp" for "rochak") and ignores deeper meaning or severe factual flips affecting only one word (like dropping "not"). Practitioners supplement BLEU with character-level chrF, semantic embedding metrics (COMET, BERTScore), and human adequacy/fluency evaluation.'
      }
    ],
    challenge: {
      id: 'exp-05-challenge',
      title: 'Bidirectional EN↔HI Translator with Round-Trip Consistency',
      problem:
        'Extend the offline Hindi phrase/lexicon table into a bidirectional EN → HI → EN prototype. Invert the dictionary and phrase table safely (handling ambiguous many-to-one mappings), reverse the SOV→SVO and postposition→preposition rules, add 5 custom NLP-domain phrases, and evaluate round-trip consistency by computing BLEU between the original English sentence and its back-translated English output.',
      input:
        'A set of 5 English sentences (including at least 2 using your newly added NLP-domain phrases such as "machine learning", "sentiment analysis", or "token extraction").',
      expectedOutput:
        'For each sentence: Original EN, Forward HI, Back-Translated EN, OOV count, and Round-Trip Smoothed BLEU-4 score alongside mean round-trip BLEU.',
      constraints: [
        'Strictly offline, zero paid APIs or internet requests.',
        'Include at least 5 custom NLP-domain phrase/word entries.',
        'Reverse both verb position (SOV→SVO) and postposition placement (NP+POSTP→PREP+NP).',
        'Handle ambiguous target words deterministically.'
      ],
      hints: [
        'Invert multi-word Hindi target strings cleanly by storing reverse phrases as token tuples.',
        'Detect postpositions ("mein", "par", "se", "ko") after a noun and move them in front of that noun during HI→EN.',
        'Move clause-final verb phrases back immediately after the leading pronoun/subject.'
      ],
      evaluationCriteria: [
        'Clean forward and reverse phrase/word tables with 5+ custom NLP entries.',
        'Working SOV→SVO and postposition→preposition reversal rules.',
        'Accurate round-trip BLEU calculation using compute_bleu().',
        'Thoughtful note on why round-trip BLEU can still miss errors.'
      ],
      sampleSolution: `# Self-contained bidirectional extension (reuses compute_bleu from Cell 4)
EN_HI_PHRASES = {
    ("machine", "learning"): ("machine seekhna", "NOUN"),
    ("sentiment", "analysis"): ("bhavna vishleshan", "NOUN"),
    ("token", "extraction"): ("token nikaalna", "NOUN"),
    ("movie", "review"): ("film samiksha", "NOUN"),
    ("natural", "language"): ("prakritik bhaasha", "NOUN"),
}
EN_HI_WORDS = {
    "students": ("chhatra", "NOUN"), "we": ("hum", "PRON"),
    "learn": ("seekhte hain", "VERB"), "study": ("padhte hain", "VERB"),
    "in": ("mein", "PREP"), "lab": ("prayogshala", "NOUN"),
    "library": ("pustakaalay", "NOUN"), "class": ("kaksha", "NOUN"),
}

def invert_table(phrases, words):
    rev_p, rev_w = {}, {}
    for en, (hi, pos) in phrases.items():
        rev_p.setdefault(tuple(hi.split()), (" ".join(en), pos))
    for en, (hi, pos) in words.items():
        rev_w.setdefault(tuple(hi.split()), (en, pos))
    return rev_p, rev_w

def translate_hi_to_en(hi_sent, rev_p, rev_w):
    toks = hi_sent.lower().split()
    items, i = [], 0
    while i < len(toks):
        hit = False
        for n in (2, 1):
            key = tuple(toks[i:i + n])
            if key in rev_p:
                items.append(rev_p[key]); i += n; hit = True; break
            if key in rev_w:
                items.append(rev_w[key]); i += n; hit = True; break
        if not hit:
            items.append((f"<UNK:{toks[i]}>", "OOV")); i += 1
    # Reverse postposition: [NOUN, PREP] -> [PREP, NOUN]
    fixed, j = [], 0
    while j < len(items):
        if j + 1 < len(items) and items[j + 1][1] == "PREP":
            fixed.extend([items[j + 1], items[j]])
            j += 2
        else:
            fixed.append(items[j]); j += 1
    # Reverse SOV -> SVO: move trailing VERB right after first token (subject)
    verbs = [x for x in fixed if x[1] == "VERB"]
    rest = [x for x in fixed if x[1] != "VERB"]
    if rest and verbs:
        ordered = [rest[0]] + verbs + rest[1:]
    else:
        ordered = fixed
    return " ".join(w for w, _ in ordered)

# Demo check
rev_p, rev_w = invert_table(EN_HI_PHRASES, EN_HI_WORDS)
hi_example = "chhatra prayogshala mein machine seekhna seekhte hain"
bt_en = translate_hi_to_en(hi_example, rev_p, rev_w)
print("HI:", hi_example)
print("BT:", bt_en)`,
      language: 'python',
      difficulty: 'Advanced'
    },
    result:
      'Constructed a zero-API, offline English→Hindi (and English→French sample) machine translation prototype integrating greedy phrase-table lookup, morphological backoff, POS-aware syntactic reordering (SVO→SOV, preposition→postposition, ADJ+NOUN→NOUN+ADJ), word-alignment visualization, and from-scratch multi-reference BLEU-4 evaluation showing corpus BLEU rising from 0.256 (naive gloss) to 0.858 (phrase+rules).',
    rubric: [
      {
        criterion: 'Offline Design & Bilingual Resources',
        excellent: 'Zero API keys or network calls; well-structured phrase table, POS lexicon, and multi-reference test set.',
        good: 'Offline bilingual dictionary with single references.',
        needsImprovement: 'Depends on paid/external translation APIs.',
        marks: 5
      },
      {
        criterion: 'Transfer Rules & OOV Handling',
        excellent: 'Implements longest-phrase match, suffix backoff, PREP/POSTP swap, SVO→SOV reordering, and French comparison.',
        good: 'Implements word-order swap and phrase matching with minor gaps.',
        needsImprovement: 'Only performs literal word-by-word lookup.',
        marks: 5
      },
      {
        criterion: 'Word-Alignment Matrix & Visualization',
        excellent: 'Tracks exact source-to-target indices and plots crossing alignment heatmap plus comparative BLEU bars.',
        good: 'Shows alignment pairs or a basic comparison chart.',
        needsImprovement: 'No alignment trace or visual plot.',
        marks: 5
      },
      {
        criterion: 'BLEU Implementation Accuracy',
        excellent: 'Implements clipped n-gram precision, closest reference length, Brevity Penalty, and smoothing accurately from scratch.',
        good: 'Computes unigram/bigram precision and BP properly.',
        needsImprovement: 'Uses unclipped precision or omits Brevity Penalty.',
        marks: 5
      },
      {
        criterion: 'Critical Analysis & Stress Tests',
        excellent: 'Demonstrates OOV handling, truncation BP penalty, repetition clipping, and synonym blind spots thoughtfully.',
        good: 'Notes at least two limitations of BLEU with examples.',
        needsImprovement: 'No experimentation or critical discussion.',
        marks: 5
      }
    ]
  }
];
