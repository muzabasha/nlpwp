import type { TopicActivity } from '@/types/nlp';

export const unit1ActivitiesPart2: Record<string, TopicActivity[]> = {
  "u1-11": [
    {
      level: 1,
      title: "NLTK Architecture & Classic 5-Stage Pipeline Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher explains why NLTK separates code from `nltk_data` and demonstrates each stage of the classic NLP pipeline live.",
      points: [
        "Explain why `pip install nltk` is only a few MB while `nltk_data` is gigabytes (modular corpus downloads).",
        "Walk through the 5-stage pipeline: Sentence Split -> Tokenization -> Stopword Filtering -> Stemming/Lemmatization -> Frequency Analysis.",
        "Compare NLTK (educational, swappable algorithms) vs. spaCy (fast, opinionated Cython pipeline).",
        "Show how a bug in Stage 1 (`'Dr. Rao'` split into 2 sentences) cascades into Stage 5."
      ],
      communicationPrompt: "Tell your neighbor in 20 seconds when you would choose NLTK over spaCy, and vice versa.",
      solution: {
        summary: "NLTK is designed for transparent, modular experimentation where every pipeline stage can be inspected and swapped.",
        technicalSteps: [
          "Separate raw text ingestion, sentence segmentation, word tokenization, normalization, and counting.",
          "Inspect intermediate outputs after every stage to prevent silent error propagation."
        ],
        codeOrWorkedExample: `import re
from collections import Counter

raw = "Dr. Rao teaches NLP. NLP pipelines clean, tokenize, and analyze text!"
sents = [s.strip() for s in re.split(r"(?<!Dr)\\.\\s+|[!?]+", raw) if s.strip()]
tokens = [w.lower() for s in sents for w in re.findall(r"[A-Za-z]+", s)]
stop = {"and", "the", "is"}
clean = [t for t in tokens if t not in stop]
print("Sentences:", sents)
print("Top counts:", Counter(clean).most_common(3))`,
        language: "python",
        expectedOutput: `Sentences: ['Dr. Rao teaches NLP', 'NLP pipelines clean, tokenize, and analyze text']
Top counts: [('nlp', 2), ('dr', 1), ('rao', 1)]`,
        keyTakeaway: "Inspecting each stage catches segmentation and normalization bugs before they corrupt downstream counts."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Swappable Pipeline Components",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a pipeline where tokenizers and stemmers are passed as function arguments; pairs compare outputs.",
      points: [
        "Write `run_pipeline(text, tokenizer_fn, norm_fn)` together.",
        "Test two tokenizers: `str.split` vs. `re.findall(r'\\w+', text)`.",
        "Pairs swap `norm_fn` (identity vs. lowercase+suffix strip) and compare vocabulary counts.",
        "Discuss why modular function signatures make ablation experiments effortless."
      ],
      communicationPrompt: "Explain to your partner how passing `tokenizer_fn` as a parameter enables fair A/B comparison.",
      solution: {
        summary: "Dependency injection (passing functions as arguments) lets you benchmark different tokenizers and normalizers on the exact same input.",
        technicalSteps: [
          "Define `run_pipeline(text, tok_fn, norm_fn)`.",
          "Compare unique token counts across configurations."
        ],
        codeOrWorkedExample: `import re
def run_pipeline(text, tok_fn, norm_fn):
    return [norm_fn(t) for t in tok_fn(text)]

sample = "Running NLP pipelines! Pipelines run fast."
tok_ws = lambda s: s.split()
tok_re = lambda s: re.findall(r"[A-Za-z]+", s)
print("Whitespace:", set(run_pipeline(sample, tok_ws, str.lower)))
print("Regex     :", set(run_pipeline(sample, tok_re, str.lower)))`,
        language: "python",
        expectedOutput: `Whitespace: {'fast.', 'running', 'pipelines', 'run', 'nlp', 'pipelines!'}
Regex     : {'fast', 'running', 'pipelines', 'run', 'nlp'}`,
        keyTakeaway: "Modular pipeline interfaces make component ablation clean and reproducible."
      }
    },
    {
      level: 3,
      title: "Peer Architecture Review: NLTK vs. spaCy Decision Matrix",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs evaluate 3 real project scenarios and justify their toolkit choice to peers.",
      points: [
        "Review 3 scenarios: (1) Teaching Porter vs. Snowball stemming, (2) Processing 5 million support tickets/day, (3) Building a WordNet-based quiz.",
        "For each, choose NLTK or spaCy and list 2 technical reasons.",
        "Pair up with another duo and defend your choices in a 2-minute mini-debate.",
        "Agree on one hybrid architecture where NLTK and spaCy complement each other."
      ],
      communicationPrompt: "Use evidence-based reasoning: 'For scenario 2, we select spaCy because of Cython throughput and pre-trained dependency parsing...'",
      solution: {
        summary: "Use NLTK for pedagogy, custom algorithm comparison, and WordNet/corpora access; use spaCy for high-throughput production pipelines.",
        technicalSteps: [
          "Scenario 1 -> NLTK (multiple swappable stemmers).",
          "Scenario 2 -> spaCy (Cython speed, batch `nlp.pipe()`).",
          "Scenario 3 -> NLTK (native `wordnet` interface)."
        ],
        codeOrWorkedExample: `decision_matrix = {
    "Teaching Stemmers": ("NLTK", "Exposes Porter, Lancaster, Snowball side-by-side"),
    "5M Support Tickets": ("spaCy", "Cython-compiled pipeline + multi-process nlp.pipe()"),
    "WordNet Quiz": ("NLTK", "Built-in WordNet corpus reader & path_similarity")
}
for task, (tool, reason) in decision_matrix.items():
    print(f"{task:<20} -> {tool:<6} | {reason}")`,
        language: "python",
        expectedOutput: `Teaching Stemmers    -> NLTK   | Exposes Porter, Lancaster, Snowball side-by-side
5M Support Tickets   -> spaCy  | Cython-compiled pipeline + multi-process nlp.pipe()
WordNet Quiz         -> NLTK   | Built-in WordNet corpus reader & path_similarity`,
        keyTakeaway: "Tool selection depends on whether the goal is algorithmic exploration or production throughput."
      }
    },
    {
      level: 4,
      title: "Offline-Safe NLTK Fallback Script",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students write a defensive Python script that tries NLTK first and falls back cleanly when `nltk_data` is absent.",
      points: [
        "Write a helper `safe_tokenize(text)` using `try: ... except LookupError:`.",
        "If NLTK `punkt_tab` is missing, fall back to regex `re.findall(r\"\\w+|[^\\w\\s]\", text)`.",
        "Test both branches by simulating a `LookupError`.",
        "Share your defensive pattern with a peer so lab code never crashes on offline machines."
      ],
      communicationPrompt: "Explain in a 2-line comment why catching `LookupError` is better than catching bare `Exception`.",
      solution: {
        summary: "Targeted `except LookupError` handles missing `nltk_data` gracefully without hiding unrelated bugs.",
        technicalSteps: [
          "Attempt `nltk.word_tokenize(text)` inside `try`.",
          "Catch `LookupError` (or `ImportError`) and execute regex fallback."
        ],
        codeOrWorkedExample: `import re

def safe_tokenize(text):
    try:
        import nltk
        return nltk.word_tokenize(text)
    except (ImportError, LookupError):
        return re.findall(r"\\w+|[^\\w\\s]", text)

print(safe_tokenize("Dr. Rao's NLP lab works offline!"))`,
        language: "python",
        expectedOutput: `['Dr', '.', 'Rao', "'", 's', 'NLP', 'lab', 'works', 'offline', '!']`,
        keyTakeaway: "Graceful `LookupError` fallbacks keep educational notebooks runnable in any lab environment."
      }
    }
  ],
  "u1-12": [
    {
      level: 1,
      title: "HTML Tag Soup to Clean Article Text Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates stripping `<script>`, `<style>`, `<nav>`, and `<footer>` before extracting clean linguistic text from HTML.",
      points: [
        "Project a sample HTML bulletin containing `<nav>`, `<script>`, `<style>`, `<article>`, and `<footer>`.",
        "Show why naive `re.sub('<[^>]+>', '', html)` leaves JavaScript code and CSS rules in the text!",
        "Demonstrate `BeautifulSoup` `.decompose()` on non-content tags, then extract `<article>.get_text(separator=' ', strip=True)`.",
        "Discuss whitespace normalization (`re.sub(r'\\s+', ' ', text)`) and explicit `encoding='utf-8'` for disk I/O."
      ],
      communicationPrompt: "Tell your neighbor why `.decompose()` on `<script>` and `<style>` must happen BEFORE calling `.get_text()`.",
      solution: {
        summary: "DOM-aware parsing removes non-linguistic tags (`script`, `style`, `nav`) cleanly, whereas regex tag stripping leaks JS/CSS payloads.",
        technicalSteps: [
          "Parse HTML with BeautifulSoup (or `html.parser` stdlib).",
          "Decompose `script`, `style`, `nav`, `footer`, `noscript`.",
          "Extract `<article>` text and collapse whitespace."
        ],
        codeOrWorkedExample: `from html.parser import HTMLParser
import re

html = "<html><script>var x=1;</script><article><h1>NLP News</h1><p>Fee: ₹250.</p></article></html>"
# Stdlib fallback removing script/style blocks first
no_js = re.sub(r"<(script|style)[^>]*>.*?</\\1>", " ", html, flags=re.S|re.I)
clean = re.sub(r"\\s+", " ", re.sub(r"<[^>]+>", " ", no_js)).strip()
print("Clean text:", clean)`,
        language: "python",
        expectedOutput: `Clean text: NLP News Fee: ₹250.`,
        keyTakeaway: "Always strip non-content DOM subtrees (`script`, `style`, `nav`) before extracting text."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: UTF-8 File Reader & Boilerplate Cleaner",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a safe UTF-8 file ingestion function that strips HTML entities (`&amp;`, `&nbsp;`) and normalizes whitespace.",
      points: [
        "Use `html.unescape()` on `'NLP &amp; AI &mdash; 2026&nbsp;Lab'`.",
        "Read/write a local file using `open(..., encoding='utf-8')`.",
        "Pairs test what happens if `encoding='utf-8'` is omitted on Windows when `'₹250'` or `'Café'` is written.",
        "Verify round-trip integrity: `written_text == read_text`."
      ],
      communicationPrompt: "Explain to your partner what `html.unescape()` fixes and why Windows `cp1252` fails on `₹` without `encoding='utf-8'`.",
      solution: {
        summary: "Combining `html.unescape()` with explicit `encoding='utf-8'` prevents both entity artifacts and platform-dependent encoding crashes.",
        technicalSteps: [
          "Unescape HTML entities with `html.unescape(raw)`.",
          "Replace non-breaking spaces `\\xa0` with regular spaces and collapse `\\s+`."
        ],
        codeOrWorkedExample: `import html, re

raw = "NLP &amp; AI &mdash; 2026&nbsp;Lab | Fee: ₹250"
text = html.unescape(raw).replace("\\xa0", " ")
text = re.sub(r"\\s+", " ", text).strip()
print("Unescaped:", text)`,
        language: "python",
        expectedOutput: `Unescaped: NLP & AI — 2026 Lab | Fee: ₹250`,
        keyTakeaway: "Explicit `encoding='utf-8'` and `html.unescape()` are mandatory for clean web/disk text ingestion."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Boilerplate & Navigation Filter",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs extract clean paragraphs from a noisy multi-section HTML snippet and compare precision with another pair.",
      points: [
        "Given an HTML snippet with `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer>`, extract ONLY `<main>` text.",
        "Remove any line shorter than 3 words (e.g., `'Home'`, `'Login'`, `'Share'`).",
        "Compare your extracted text with a neighboring pair's output.",
        "Discuss one risk of filtering short lines (e.g., dropping valid headings or short dialogue lines)."
      ],
      communicationPrompt: "Present one heuristic trade-off between boilerplate removal and accidental content loss.",
      solution: {
        summary: "Targeting semantic containers (`<main>`, `<article>`) preserves short headings while discarding navigation clutter.",
        technicalSteps: [
          "Extract `<main>` block before stripping tags.",
          "Split lines and drop empty lines."
        ],
        codeOrWorkedExample: `import re

html = "<nav>Home | Login</nav><main><h2>NLP Workshop</h2><p>Bring your laptop.</p></main><footer>Copyright 2026</footer>"
m = re.search(r"<main>(.*?)</main>", html, flags=re.S)
body = re.sub(r"<[^>]+>", " ", m.group(1)) if m else ""
print("Main text:", re.sub(r"\\s+", " ", body).strip())`,
        language: "python",
        expectedOutput: `Main text: NLP Workshop Bring your laptop.`,
        keyTakeaway: "Semantic HTML tags (`<main>`, `<article>`) are cleaner signals than arbitrary line-length cutoffs."
      }
    },
    {
      level: 4,
      title: "Local Web-Archive Ingestion Pipeline",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students save any webpage locally as `.html`, extract its clean text to `.txt` in UTF-8, and summarize the compression ratio.",
      points: [
        "Save one article webpage locally (or create a 20-line `.html` file).",
        "Write a Python script that reads the `.html` in UTF-8, removes scripts/styles/tags, unescapes entities, and writes `clean.txt`.",
        "Print `raw_bytes`, `clean_bytes`, and `noise_removed_pct`.",
        "Share your compression percentage with a classmate (typically 70%–90% of raw HTML is markup/JS!)."
      ],
      communicationPrompt: "Write a 2-sentence note explaining why storing clean extracted `.txt` saves huge disk/token overhead before feeding text to an NLP model.",
      solution: {
        summary: "HTML pages are mostly markup, styling, and scripts; stripping them reduces storage and token count by ~70–90%.",
        technicalSteps: [
          "Read HTML string.",
          "Strip `<script>`/`<style>`, strip tags, unescape entities, normalize whitespace.",
          "Compute `(1 - len(clean) / len(raw)) * 100`."
        ],
        codeOrWorkedExample: `import html, re

raw_html = "<html><head><style>body{margin:0}</style></head><body><nav>Menu</nav><p>NLP &amp; ML rock!</p></body></html>"
step1 = re.sub(r"<(script|style|nav)[^>]*>.*?</\\1>", " ", raw_html, flags=re.S|re.I)
step2 = html.unescape(re.sub(r"<[^>]+>", " ", step1))
clean = re.sub(r"\\s+", " ", step2).strip()
pct = 100 * (1 - len(clean) / len(raw_html))
print(f"Clean: {clean!r} | Noise removed: {pct:.1f}%")`,
        language: "python",
        expectedOutput: `Clean: 'NLP & ML rock!' | Noise removed: 87.2%`,
        keyTakeaway: "Clean ingestion eliminates ~85%+ non-linguistic HTML overhead before tokenization."
      }
    }
  ],
  "u1-13": [
    {
      level: 1,
      title: "Strings at the Lowest Level: Immutability & Methods Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher contrasts string character indexing/slicing with list token indexing/slicing and demonstrates string immutability.",
      points: [
        "Compare `s = 'Monty Python'` (`s[0]` is `'M'`) vs `tokens = s.split()` (`tokens[0]` is `'Monty'`).",
        "Demonstrate string immutability: `s[0] = 'm'` raises `TypeError`; you must build a new string.",
        "Show `.strip()`, `.lstrip()`, `.rstrip()`, `.replace()`, `.find()`, and `.startswith()`.",
        "Warn about `str.strip('abc')` removing ANY leading/trailing character in `'abc'`, not the substring `'abc'`!"
      ],
      communicationPrompt: "Explain to your neighbor why `\"banana\".strip(\"ab\")` returns `\"nan\"` instead of `\"nana\"`.",
      solution: {
        summary: "`str.strip(chars)` strips any character belonging to the set `chars` from both ends, not a fixed prefix/suffix.",
        technicalSteps: [
          "Use `.removeprefix()` / `.removesuffix()` (Python 3.9+) when removing an exact substring.",
          "Use `.strip()` without arguments to clean whitespace."
        ],
        codeOrWorkedExample: `s = "banana"
print("strip('ab'):", s.strip("ab"))
print("removeprefix('ba'):", s.removeprefix("ba"))
text = "  NLP Lab  "
print("strip():", repr(text.strip()))`,
        language: "python",
        expectedOutput: `strip('ab'): nan
removeprefix('ba'): nana
strip(): 'NLP Lab'`,
        keyTakeaway: "Use `removeprefix()`/`removesuffix()` for exact affixes, and `strip()` for character-set trimming."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Punctuation & Whitespace Scrubber",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a pure-string cleaner using `.strip(string.punctuation)` and `.replace()`, while pairs spot edge-case bugs.",
      points: [
        "Import `string` and inspect `string.punctuation`.",
        "Clean `raw = '  \"Hello, NLP!\" -- said Dr. Rao.  '` token by token using `tok.strip(string.punctuation)`.",
        "Pairs check what happens to `'Dr.'` and `'don\\'t'`—does `strip(string.punctuation)` preserve internal apostrophes?",
        "Report to the class: internal apostrophes stay intact (`\"don't\"`), while outer quotes/commas are stripped."
      ],
      communicationPrompt: "Tell your partner why `.strip(string.punctuation)` preserves `'don\\'t'` whereas `.replace(\"'\", \"\")` would break it.",
      solution: {
        summary: "`.strip(string.punctuation)` only removes punctuation at string boundaries, leaving internal hyphens and apostrophes intact.",
        technicalSteps: [
          "Split on whitespace.",
          "Apply `tok.strip(string.punctuation)` to each token and drop empty strings."
        ],
        codeOrWorkedExample: `import string

raw = '  "Hello, NLP!" -- don\\'t skip Dr. Rao.  '
cleaned = [t.strip(string.punctuation) for t in raw.split()]
cleaned = [t for t in cleaned if t]
print(cleaned)`,
        language: "python",
        expectedOutput: `['Hello', 'NLP', "don't", 'skip', 'Dr', 'Rao']`,
        keyTakeaway: "Boundary stripping cleans quotes and commas while keeping internal contractions like `don't`."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Character-Level N-Gram & Palindrome Checker",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs use string slicing `[::-1]` and character windows `s[i:i+3]` to build a character trigram extractor.",
      points: [
        "Write `char_ngrams(word, n=3)` using string slicing.",
        "Pad the word with `'^'` and `'$'` (`f'^{word}$'`) so prefix/suffix characters are captured.",
        "Compute Jaccard similarity between character trigrams of `'colour'` and `'color'`.",
        "Discuss in pairs why character n-grams handle spelling variants and typos better than whole-word matching."
      ],
      communicationPrompt: "Explain to another pair how character trigrams measure similarity between `'colour'` and `'color'`.",
      solution: {
        summary: "Padded character n-grams capture subword overlap, making them robust to minor spelling variations and typos.",
        technicalSteps: [
          "Pad each word: `w = f'^{word}$'`.",
          "Extract `{w[i:i+3] for i in range(len(w)-2)}`.",
          "Compute `len(a & b) / len(a | b)`."
        ],
        codeOrWorkedExample: `def char_trigrams(w):
    pw = f"^{w}$"
    return {pw[i:i+3] for i in range(len(pw) - 2)}

a, b = char_trigrams("color"), char_trigrams("colour")
jaccard = len(a & b) / len(a | b)
print("Shared:", sorted(a & b))
print(f"Jaccard similarity: {jaccard:.2f}")`,
        language: "python",
        expectedOutput: `Shared: ['^co', 'col', 'olo']
Jaccard similarity: 0.43`,
        keyTakeaway: "Character n-grams quantify morphological and spelling similarity at the subword level."
      }
    },
    {
      level: 4,
      title: "Social Handle & Hashtag String Extractor",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students extract `@mentions`, `#hashtags`, and URLs using only string methods (no regex yet!) to appreciate why regex is needed next.",
      points: [
        "Take 3 sample tweets containing `@user`, `#NLP2026`, and `https://example.com`.",
        "Use `.split()`, `.startswith('@')`, `.startswith('#')`, and `.startswith('http')` to categorize tokens.",
        "Note one case where pure string methods struggle (e.g., `'#NLP2026!'` with trailing punctuation).",
        "Share your edge case with a peer to motivate Topic 15 (Regular Expressions)."
      ],
      communicationPrompt: "Write a 2-sentence reflection on why pure `.startswith()` + `.strip()` gets messy on nested punctuation.",
      solution: {
        summary: "Basic string predicates handle simple prefixes cleanly, but punctuation attached to hashtags (`#NLP!`) motivates regex.",
        technicalSteps: [
          "Split tweet on whitespace and strip trailing `.,!?`.",
          "Route tokens by `.startswith('@')`, `.startswith('#')`, `.startswith('http')`."
        ],
        codeOrWorkedExample: `tweet = "Join @nlplab for #NLP2026! Details: https://nlp.edu"
mentions, hashtags, urls = [], [], []
for tok in tweet.split():
    clean = tok.rstrip(".,!?")
    if clean.startswith("@"): mentions.append(clean)
    elif clean.startswith("#"): hashtags.append(clean)
    elif clean.startswith("http"): urls.append(clean)
print("Mentions:", mentions, "Hashtags:", hashtags, "URLs:", urls)`,
        language: "python",
        expectedOutput: `Mentions: ['@nlplab'] Hashtags: ['#NLP2026'] URLs: ['https://nlp.edu']`,
        keyTakeaway: "String methods are fast for simple rules, while complex patterns motivate regular expressions."
      }
    }
  ],
  "u1-14": [
    {
      level: 1,
      title: "Unicode Code Points, UTF-8 Bytes & Mojibake Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demystifies Unicode code points (`ord`/`chr`), UTF-8 variable-length byte encoding, and `UnicodeDecodeError` / mojibake.",
      points: [
        "Show `ord('A') -> 65` (1 byte in UTF-8), `ord('é') -> 233` (2 bytes), `ord('अ') -> 2309` (3 bytes), `ord('🚀') -> 128640` (4 bytes).",
        "Demonstrate `'अ'.encode('utf-8')` (`b'\\xe0\\xa4\\x85'`) vs `'अ'.encode('latin-1')` (`UnicodeEncodeError`).",
        "Show mojibake: decoding UTF-8 bytes of `'café'` as `latin-1` yields `'cafÃ©'`.",
        "Demonstrate `unicodedata.normalize('NFKC', ...)` on `'ﬁle'` (ligature) and full-width `'ＮＬＰ'`."
      ],
      communicationPrompt: "Explain to your neighbor the difference between a Unicode **code point** (abstract number) and **UTF-8** (byte encoding).",
      solution: {
        summary: "Unicode assigns every character a unique code point (`U+XXXX`); UTF-8 encodes those code points into 1–4 bytes.",
        technicalSteps: [
          "Inspect `ord(c)` and `len(c.encode('utf-8'))`.",
          "Normalize compatibility characters with `unicodedata.normalize('NFKC', s)`."
        ],
        codeOrWorkedExample: `import unicodedata

for ch in ["A", "é", "अ", "🚀"]:
    b = ch.encode("utf-8")
    print(f"{ch}  U+{ord(ch):04X}  bytes={len(b)}  utf8={b}")

print("Mojibake:", "café".encode("utf-8").decode("latin-1"))
print("NFKC:", unicodedata.normalize("NFKC", "ﬁle ＮＬＰ"))`,
        language: "python",
        expectedOutput: `A  U+0041  bytes=1  utf8=b'A'
é  U+00E9  bytes=2  utf8=b'\xc3\xa9'
अ  U+0905  bytes=3  utf8=b'\xe0\xa4\x85'
🚀  U+1F680  bytes=4  utf8=b'\xf0\x9f\x9a\x80'
Mojibake: cafÃ©
NFKC: file NLP`,
        keyTakeaway: "Always decode and encode explicitly in UTF-8, and apply NFKC normalization before tokenizing."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Unicode Script & Grapheme Inspector",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class inspect code-mixed Indian/multilingual text using `unicodedata.name()` and script ranges.",
      points: [
        "Input a code-mixed campus message: `'Kal NLP class at 9 AM! नमस्ते 🚀'`.",
        "Loop over characters and print `unicodedata.name(ch)` and `unicodedata.category(ch)`.",
        "Pairs classify characters into Latin (`U+0041..007A`), Devanagari (`U+0900..097F`), and Emoji/Symbol.",
        "Discuss why `len('नमस्ते')` counts code points (combining vowel signs/virama), not visual syllables!"
      ],
      communicationPrompt: "Explain to your partner why `len()` on Devanagari or Kannada strings counts code points rather than visual aksharas.",
      solution: {
        summary: "Indic scripts use combining marks (`Mn`/`Mc` categories), so one visual akshara spans multiple Unicode code points.",
        technicalSteps: [
          "Inspect `unicodedata.category(ch)` (`Lo` for base letters, `Mn`/`Mc` for combining marks).",
          "Bucket characters by Unicode block."
        ],
        codeOrWorkedExample: `import unicodedata

msg = "Hi नमस्ते 🚀"
for ch in msg:
    if ch != " ":
        print(f"{ch}  U+{ord(ch):04X}  cat={unicodedata.category(ch)}  {unicodedata.name(ch)}")`,
        language: "python",
        expectedOutput: `H  U+0048  cat=Lu  LATIN CAPITAL LETTER H
i  U+0069  cat=Ll  LATIN SMALL LETTER I
न  U+0928  cat=Lo  DEVANAGARI LETTER NA
म  U+092E  cat=Lo  DEVANAGARI LETTER MA
स  U+0938  cat=Lo  DEVANAGARI LETTER SA
्  U+094D  cat=Mn  DEVANAGARI SIGN VIRAMA
त  U+0924  cat=Lo  DEVANAGARI LETTER TA
े  U+0947  cat=Mc  DEVANAGARI VOWEL SIGN E
🚀  U+1F680  cat=So  ROCKET`,
        keyTakeaway: "Combining marks (`Mn`, `Mc`) must stay attached to their base letter during tokenization."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Safe Byte Decoder & Mojibake Rescue",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs build a resilient byte decoder that tries UTF-8 first, then CP1252/Latin-1, without crashing.",
      points: [
        "Given 3 raw byte sequences: valid UTF-8, Windows-1252 (`b'Caf\\xe9 \\x96 NLP'`), and corrupted bytes (`b'\\xff\\xfeABC'`).",
        "Write `safe_decode(raw_bytes)` trying `('utf-8', 'cp1252', 'latin-1')` and falling back to `utf-8` with `errors='replace'`.",
        "Test all 3 inputs and record which encoding succeeded.",
        "Explain to another pair why `errors='replace'` (``) is safer than `errors='ignore'` for debugging."
      ],
      communicationPrompt: "Explain to peers why silent `errors='ignore'` hides data loss whereas `errors='replace'` flags corrupted bytes visibly.",
      solution: {
        summary: "Cascading through common encodings and falling back to `errors='replace'` prevents crashes while preserving visibility of corrupt bytes.",
        technicalSteps: [
          "Loop over `('utf-8', 'cp1252', 'latin-1')` with `try/except UnicodeDecodeError`.",
          "Final fallback: `raw.decode('utf-8', errors='replace')`."
        ],
        codeOrWorkedExample: `def safe_decode(raw):
    for enc in ("utf-8", "cp1252", "latin-1"):
        try:
            return enc, raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return "replace", raw.decode("utf-8", errors="replace")

for b in [b"Caf\\xc3\\xa9", b"Caf\\xe9 \\x96 NLP", b"\\x80\\x81"]:
    print(b, "->", safe_decode(b))`,
        language: "python",
        expectedOutput: `b'Caf\\xc3\\xa9' -> ('utf-8', 'Café')
b'Caf\\xe9 \\x96 NLP' -> ('cp1252', 'Café – NLP')
b'\\x80\\x81' -> ('cp1252', '€\\x81')`,
        keyTakeaway: "Always try strict UTF-8 first, then legacy encodings, and never fail silently."
      }
    },
    {
      level: 4,
      title: "Multilingual Campus Message Analyzer",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students analyze a multilingual/emoji sentence from their own language and report script percentages.",
      points: [
        "Write a sentence mixing English, a regional Indian/world script (or accented text), and 2 emojis.",
        "Apply `unicodedata.normalize('NFKC', text)`.",
        "Count characters per script (Latin, Regional Script, Digits, Emojis/Symbols) and print percentages.",
        "Share your output with a classmate from a different linguistic background."
      ],
      communicationPrompt: "Explain in 2 sentences how NFKC normalization + script counting prepares multilingual data for tokenizers.",
      solution: {
        summary: "Inspecting Unicode code point ranges classifies multilingual characters cleanly for language-specific preprocessing.",
        technicalSteps: [
          "Normalize with `NFKC`.",
          "Check `ord(ch)` ranges: Latin (`0x0041..0x007A`), Devanagari (`0x0900..0x097F`), Kannada (`0x0C80..0x0CFF`), Emoji (`>= 0x1F000`)."
        ],
        codeOrWorkedExample: `import unicodedata

msg = unicodedata.normalize("NFKC", "NLP क्लास 2026 🚀🔥")
counts = {"Latin": 0, "Devanagari": 0, "Digit": 0, "Emoji": 0}
for ch in msg:
    cp = ord(ch)
    if "A" <= ch.upper() <= "Z": counts["Latin"] += 1
    elif 0x0900 <= cp <= 0x097F: counts["Devanagari"] += 1
    elif ch.isdigit(): counts["Digit"] += 1
    elif cp >= 0x1F000: counts["Emoji"] += 1
print(counts)`,
        language: "python",
        expectedOutput: `{'Latin': 3, 'Devanagari': 5, 'Digit': 4, 'Emoji': 2}`,
        keyTakeaway: "Code-point range checks let pipelines route code-mixed text to the right script normalizer."
      }
    }
  ],
  "u1-15": [
    {
      level: 1,
      title: "Regex Word-Pattern Discovery & T9 Keypad Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates `re.search()` on word lists for morphological clues (`-ed`, `-ing`, `-tion`) and classic T9 keypad matching.",
      points: [
        "Explain anchors `^` (start) and `$` (end) so `r'ed$'` matches `'walked'` but NOT `'edit'`.",
        "Demonstrate character classes `[ghi][mno][jkl][def]` matching 4-letter T9 keypad sequence `4653` -> `'gold'`, `'golf'`, `'hole'`.",
        "Show vowel-cluster extraction `re.findall(r'[aeiou]{2,}', word)` for syllable/diphthong clues.",
        "Explain why raw strings `r'...'` are mandatory in Python regexes."
      ],
      communicationPrompt: "Tell your neighbor what breaks if you omit `^` and `$` when matching T9 patterns against a word list.",
      solution: {
        summary: "Anchored regexes (`^...$`) test whole-word morphological and keypad patterns, while unanchored `findall()` extracts internal subword pieces.",
        technicalSteps: [
          "Anchor T9 patterns with `^` and `$` so longer words don't match accidentally.",
          "Use `re.search(pattern, word)` to test whole-word membership."
        ],
        codeOrWorkedExample: `import re

lexicon = ["gold", "golf", "hole", "home", "golden", "walked", "edit"]
t9_4653 = re.compile(r"^[ghi][mno][jkl][def]$")
print("T9 4653 matches:", [w for w in lexicon if t9_4653.match(w)])
print("Past-tense -ed$:", [w for w in lexicon if re.search(r"ed$", w)])`,
        language: "python",
        expectedOutput: `T9 4653 matches: ['gold', 'golf', 'hole']
Past-tense -ed$: ['walked']`,
        keyTakeaway: "Anchors `^` and `$` prevent substring false positives in lexicon pattern searches."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Double Letters, Elongations & Acronyms",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class use backreferences `\\1` to detect repeated characters (`goooood`, `book`) and acronyms (`^[A-Z]{2,}$`).",
      points: [
        "Write `r'([a-z])\\1'` to find double letters (`'book'`, `'letter'`).",
        "Extend to `r'([a-z])\\1{2,}'` to catch social-media elongations (`'sooooo'`, `'greatt'` vs `'greattt'`).",
        "Pairs test `re.sub(r'([a-z])\\1{2,}', r'\\1\\1', 'goooood')` -> `'good'`.",
        "Supervisor checks that pairs understand why `\\1` refers to capture group 1."
      ],
      communicationPrompt: "Explain to your partner in plain English what `([a-z])\\1{2,}` matches.",
      solution: {
        summary: "Backreference `\\1` matches the exact same character captured by `([a-z])`, enabling repetition and elongation detection.",
        technicalSteps: [
          "Capture a lowercase letter `([a-z])`.",
          "Match 2+ immediate repeats with `\\1{2,}`.",
          "Collapse to 2 copies `\\1\\1` (or 1 copy depending on lexicon)."
        ],
        codeOrWorkedExample: `import re

words = ["book", "goooood", "yessss", "NLP", "AI"]
elongated = [w for w in words if re.search(r"([a-z])\\1{2,}", w)]
acronyms = [w for w in words if re.match(r"^[A-Z]{2,}$", w)]
print("Elongated:", elongated)
print("Normalized:", [re.sub(r"([a-z])\\1{2,}", r"\\1\\1", w) for w in elongated])
print("Acronyms:", acronyms)`,
        language: "python",
        expectedOutput: `Elongated: ['goooood', 'yessss']
Normalized: ['good', 'yess']
Acronyms: ['NLP', 'AI']`,
        keyTakeaway: "Backreferences turn regexes into a lightweight morphological and noise detector."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Rule-Based Word Shape & POS Clue Scorer",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs design regex rules to guess POS categories (Noun/Verb/Adverb/Adjective) from word endings alone.",
      points: [
        "Map suffix regexes to POS hints: `ly$` -> Adverb, `(tion|ment|ness)$` -> Noun, `(ing|ed)$` -> Verb, `(ous|ful|able)$` -> Adjective.",
        "Test your rules on 8 unseen words (`'happiness'`, `'quickly'`, `'beautiful'`, `'friendly'`, `'building'`).",
        "Identify 2 exceptions (e.g., `'friendly'` ends in `-ly` but is an Adjective; `'building'` can be Noun or Verb).",
        "Present your accuracy and exceptions to another pair."
      ],
      communicationPrompt: "Articulate why morphological suffixes are strong probabilistic clues rather than 100% deterministic POS rules.",
      solution: {
        summary: "Suffix patterns provide high-precision baseline POS features, though derivational exceptions (`friendly`, `building`) need sentence context.",
        technicalSteps: [
          "Order suffix regexes in a list of `(pattern, pos_tag)` tuples.",
          "Return the first matching tag or `'UNKNOWN'`."
        ],
        codeOrWorkedExample: `import re

rules = [
    (r"(tion|ment|ness)$", "NOUN"),
    (r"(ous|ful|able)$", "ADJ"),
    (r"(ing|ed)$", "VERB"),
    (r"ly$", "ADV"),
]
def guess_pos(w):
    for pat, tag in rules:
        if re.search(pat, w.lower()):
            return tag
    return "OTHER"

for w in ["happiness", "quickly", "beautiful", "friendly", "building"]:
    print(f"{w:<12} -> {guess_pos(w)}")`,
        language: "python",
        expectedOutput: `happiness    -> NOUN
quickly      -> ADV
beautiful    -> ADJ
friendly     -> ADV
building     -> VERB`,
        keyTakeaway: "Suffix regexes are key features in statistical POS taggers (Unit 2), even when exceptions exist."
      }
    },
    {
      level: 4,
      title: "T9 Reverse Encoder & Spam-Pattern Hunter",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students build a T9 reverse encoder (`word -> digit string`) and a leetspeak detector (`fr33`, `w1n`), then share findings.",
      points: [
        "Build a dictionary mapping `'abc' -> '2'`, `'def' -> '3'`, ..., `'wxyz' -> '9'`.",
        "Encode 5 words (e.g., `'nlp'`, `'code'`, `'data'`) into T9 digit strings.",
        "Write a regex `r'\\b[a-zA-Z]*\\d+[a-zA-Z]+\\b|\\b[a-zA-Z]+\\d+[a-zA-Z]*\\b'` to flag leetspeak tokens like `'fr33'` or `'c4sh'`.",
        "Test on a noisy SMS message and share 1 insight with a peer."
      ],
      communicationPrompt: "Write a 2-sentence summary of how attackers use leetspeak to evade naive keyword filters and how regex catches it.",
      solution: {
        summary: "Mixed letter-digit tokens (`fr33`, `c4sh`) stand out immediately via regexes that look for digits adjacent to letters.",
        technicalSteps: [
          "Invert the T9 keypad map for O(1) character-to-digit encoding.",
          "Flag tokens containing both `[a-zA-Z]` and `[0-9]`."
        ],
        codeOrWorkedExample: `import re

KEYPAD = {"abc":"2","def":"3","ghi":"4","jkl":"5","mno":"6","pqrs":"7","tuv":"8","wxyz":"9"}
CHAR2DIG = {c: d for letters, d in KEYPAD.items() for c in letters}
def to_t9(word):
    return "".join(CHAR2DIG[c] for c in word.lower() if c in CHAR2DIG)

print("T9('nlp'):", to_t9("nlp"))
sms = "Claim your fr33 c4sh prize at room 101!"
leet = [w for w in re.findall(r"\\b\\w+\\b", sms) if re.search(r"[a-zA-Z]", w) and re.search(r"\\d", w)]
print("Leetspeak flagged:", leet)`,
        language: "python",
        expectedOutput: `T9('nlp'): 657
Leetspeak flagged: ['fr33', 'c4sh']`,
        keyTakeaway: "Combining simple regex character-class checks catches obfuscated spam while leaving pure numbers (`101`) alone."
      }
    }
  ],
  "u1-16": [
    {
      level: 1,
      title: "Named Groups, Backreferences & PII Redaction Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates `re.VERBOSE`, named capture groups `(?P<name>...)`, doubled-word repair, and ordered PII redaction.",
      points: [
        "Show how `(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})` makes regexes self-documenting.",
        "Demonstrate fixing doubled words: `re.sub(r'\\b(\\w+)\\s+\\1\\b', r'\\1', 'the the cat', flags=re.I)`.",
        "Project a helpdesk ticket with Email, Phone, and Aadhaar/ID numbers.",
        "Explain why **redaction order matters**: redact emails/URLs BEFORE generic numbers so digits inside emails aren't half-masked."
      ],
      communicationPrompt: "Tell your neighbor why `(?P<name>...)` is preferred over numbered groups `group(1)` in team codebases.",
      solution: {
        summary: "Named groups, `re.VERBOSE`, and ordered `re.sub()` pipelines turn complex regexes into maintainable production filters.",
        technicalSteps: [
          "Compile patterns with `re.VERBOSE` for inline comments.",
          "Apply PII redactions from most specific (Email) to most general (Phone/ID)."
        ],
        codeOrWorkedExample: `import re

ticket = "Contact rao.s@uni.edu or call +91-9876543210 about the the error."
step1 = re.sub(r"\\b(\\w+)\\s+\\1\\b", r"\\1", ticket, flags=re.I)
step2 = re.sub(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+", "[EMAIL]", step1)
step3 = re.sub(r"(\\+?\\d{1,3}[-\\s]?)?\\d{10}", "[PHONE]", step2)
print("Redacted:", step3)`,
        language: "python",
        expectedOutput: `Redacted: Contact [EMAIL] or call [PHONE] about the error.`,
        keyTakeaway: "Order `re.sub()` rules from specific to general so patterns don't collide."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Safe Capture-Group Stemmer",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class build a regex stemmer that keeps the stem in group 1 and strips suffixes, while pairs test edge cases.",
      points: [
        "Write `re.sub(r'^(.+?)(ing|ly|ed|ious|ies|ive|es|s|ment)$', r'\\1', word)`.",
        "Test on `'processing'`, `'cats'`, `'happiness'` vs `'sing'` and `'bus'`!",
        "Notice `'sing'` becomes `'s'` and `'bus'` becomes `'bu'`!",
        "Pairs add a minimum stem-length guard (`len(stem) >= 3`) and verify `'sing'` and `'bus'` stay intact."
      ],
      communicationPrompt: "Explain to your partner why non-greedy `.+?` is required instead of greedy `.+` before `(ing|s|...)`.",
      solution: {
        summary: "Non-greedy `(.+?)` ensures the suffix group captures the full ending, while a length guard prevents over-stemming short words.",
        technicalSteps: [
          "Match `^(.{3,}?)(ing|ly|ed|es|s|ment)$`.",
          "Require at least 3 characters in group 1 before stripping."
        ],
        codeOrWorkedExample: `import re

def safe_stem(w):
    m = re.match(r"^(.{3,}?)(ing|ly|ed|ies|es|s|ment)$", w.lower())
    return m.group(1) if m else w.lower()

for w in ["processing", "cats", "sing", "bus", "quickly"]:
    print(f"{w:<12} -> {safe_stem(w)}")`,
        language: "python",
        expectedOutput: `processing   -> process
cats         -> cat
sing         -> sing
bus          -> bus
quickly      -> quick`,
        keyTakeaway: "Adding `{3,}?` to the stem capture group prevents destructive over-stemming of short words."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Date Standardizer & PII Leak Auditor",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 20,
      pedagogyFocus: "Student pairs normalize `DD/MM/YYYY` dates to ISO `YYYY-MM-DD` and write an automated leak-audit check.",
      points: [
        "Convert `DD/MM/YYYY` (e.g., `'15/08/2026'`) to `'2026-08-15'` using `re.sub()` with capture groups.",
        "Run a PII redactor on a 3-line support log.",
        "Write an `assert` / audit check verifying zero `@` emails or 10-digit numbers remain.",
        "Swap test logs with another pair to try to break their redactor."
      ],
      communicationPrompt: "Present one adversarial PII format (e.g., spaced phone digits `'98765 43210'`) that bypassed your first regex.",
      solution: {
        summary: "Reordering capture groups (`\\3-\\2-\\1`) standardizes dates, and post-redaction assertions guarantee zero PII leaks.",
        technicalSteps: [
          "Use `re.sub(r'\\b(\\d{2})/(\\d{2})/(\\d{4})\\b', r'\\3-\\2-\\1', text)`.",
          "Assert `not re.search(r'@|\\d{10}', redacted)`."
        ],
        codeOrWorkedExample: `import re

log = "Submitted on 15/08/2026 by user@lab.org (9876543210)."
iso = re.sub(r"\\b(\\d{2})/(\\d{2})/(\\d{4})\\b", r"\\3-\\2-\\1", log)
red = re.sub(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+", "[EMAIL]", iso)
red = re.sub(r"\\b\\d{10}\\b", "[PHONE]", red)
assert not re.search(r"@|\\b\\d{10}\\b", red), "PII leak!"
print("Verified clean:", red)`,
        language: "python",
        expectedOutput: `Verified clean: Submitted on 2026-08-15 by [EMAIL] ([PHONE]).`,
        keyTakeaway: "Always pair PII redaction pipelines with automated post-redaction regex assertions."
      }
    },
    {
      level: 4,
      title: "Regex Citation & Handle Cleaner",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students clean academic citations and social handles from a bibliography/post snippet and document their regexes.",
      points: [
        "Take a 4-line text containing inline citations like `[12]`, `(Bird et al., 2009)`, and `@handle`.",
        "Write a `re.VERBOSE` pattern to extract all citations into a list and strip them from the body text.",
        "Normalize leftover double spaces.",
        "Share your commented `re.VERBOSE` pattern with a peer for readability feedback."
      ],
      communicationPrompt: "Ask a peer to read ONLY your `re.VERBOSE` regex (with comments) and explain what it matches.",
      solution: {
        summary: "`re.VERBOSE` allows multi-line regexes with `#` comments, making complex extraction patterns readable to teammates.",
        technicalSteps: [
          "Compile a `re.VERBOSE` pattern matching `[12]` or `(Author, YYYY)`.",
          "Extract with `.findall()` and clean with `.sub()`."
        ],
        codeOrWorkedExample: `import re

CITE_RE = re.compile(r"""
    \\[\\d+\\]                    # Numeric citation like [12]
    | \\([A-Z][a-z]+\\s+et\\s+al\\.,\\s*\\d{4}\\)  # Author et al., 2009
""", re.VERBOSE)

text = "NLTK [1] was introduced by (Bird et al., 2009) for teaching NLP [2]."
print("Citations:", CITE_RE.findall(text))
print("Body:", re.sub(r"\\s+", " ", CITE_RE.sub("", text)).strip())`,
        language: "python",
        expectedOutput: `Citations: ['[1]', '(Bird et al., 2009)', '[2]']
Body: NLTK was introduced by for teaching NLP .`,
        keyTakeaway: "Use `re.VERBOSE` for any non-trivial regex so peers can audit and maintain it."
      }
    }
  ],
  "u1-17": [
    {
      level: 1,
      title: "Task-Aware Normalization Pipeline Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates why normalization is NOT one-size-fits-all: search vs. sentiment vs. NER require different normalization profiles.",
      points: [
        "Walk through the 5 normalization levers: NFKC Unicode cleanup, Case Folding, Contraction Expansion, Stemming vs. Lemmatization, Stopwords.",
        "Compare Porter stemming (`'studies' -> 'studi'`, `'university' -> 'univers'`) vs. Lemmatization (`'studies' -> 'study'`, `'better' -> 'good'`).",
        "Show how aggressive lowercasing hurts NER (`'US'` vs `'us'`, `'Apple'` vs `'apple'`).",
        "Show how stopword removal hurts sentiment (`'not good'` -> `'good'`)."
      ],
      communicationPrompt: "Tell your neighbor which normalization steps you would DISABLE for (a) Sentiment Analysis and (b) Named Entity Recognition.",
      solution: {
        summary: "Normalization trades surface variation for smaller vocabularies, so each downstream task needs a tailored profile.",
        technicalSteps: [
          "Search/IR: lowercase + lemmatize + remove stopwords.",
          "Sentiment: expand contractions + fold elongations + KEEP negations.",
          "NER: NFKC only (preserve capitalization!)."
        ],
        codeOrWorkedExample: `CONTRACTIONS = {"don't": "do not", "can't": "cannot", "won't": "will not"}
LEMMA = {"studies": "study", "studying": "study", "better": "good", "running": "run"}

text = "I don't think studying is better"
words = [CONTRACTIONS.get(w.lower(), w.lower()) for w in text.split()]
tokens = [LEMMA.get(w, w) for w in " ".join(words).split()]
print("Normalized:", tokens)`,
        language: "python",
        expectedOutput: `Normalized: ['i', 'do', 'not', 'think', 'study', 'is', 'good']`,
        keyTakeaway: "Never apply a blind normalization pipeline—preserve case for NER and negations for sentiment."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Measuring Vocabulary Reduction",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class measure unique type count after each normalization stage; pairs verify the vocabulary shrinkage.",
      points: [
        "Start with a 30-word noisy review snippet containing `'Running'`, `'running'`, `'runs'`, `'don\\'t'`, `'do'`, `'not'`, `'goooood'`.",
        "Record `len(set(tokens))` after: (1) Raw, (2) Lowercase, (3) Contraction+Elongation, (4) Lemmatization.",
        "Pairs verify that vocabulary size drops monotonically at each stage.",
        "Discuss when vocabulary reduction goes too far (collapsing distinct meanings)."
      ],
      communicationPrompt: "Share your 4-stage vocabulary counts with your partner and explain which stage gave the biggest reduction.",
      solution: {
        summary: "Tracking `len(set(tokens))` across pipeline stages quantifies how much sparsity each normalizer removes.",
        technicalSteps: [
          "Apply stages sequentially and record `len(set(stage_tokens))`."
        ],
        codeOrWorkedExample: `import re
raw = "Running running runs! I don't think it is goooood or good".split()
s1 = [w.strip("!").lower() for w in raw]
s2 = [re.sub(r"([a-z])\\1{2,}", r"\\1\\1", w) for w in s1]
lemma = {"running": "run", "runs": "run"}
s3 = [lemma.get(w, w) for w in s2]
print(f"Raw={len(set(raw))} -> Lower={len(set(s1))} -> Elong={len(set(s2))} -> Lemma={len(set(s3))}")`,
        language: "python",
        expectedOutput: `Raw=10 -> Lower=9 -> Elong=8 -> Lemma=6`,
        keyTakeaway: "Measuring vocabulary size per stage turns preprocessing from guesswork into engineering."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Stemming vs. Lemmatization Debate",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs compare rule-based stemming vs. dictionary lemmatization on 8 tricky words and present trade-offs.",
      points: [
        "Compare outputs on: `['studies', 'caring', 'better', 'mice', 'university', 'universe', 'feet', 'running']`.",
        "Notice how a suffix stemmer conflates `'university'` and `'universe'` to `'univers'`, and misses `'better' -> 'good'` / `'mice' -> 'mouse'`.",
        "List 2 pros of stemming (fast, zero dictionary needed, handles OOV) and 2 pros of lemmatization (valid dictionary words, handles irregulars).",
        "Present your comparison table to another pair."
      ],
      communicationPrompt: "Explain in 20 seconds why lemmatizers need a POS tag (e.g., `'meeting'` as Noun vs. Verb) while stemmers do not.",
      solution: {
        summary: "Stemmers apply fast heuristic suffix rules; lemmatizers use morphological dictionaries + POS context to return valid base forms.",
        technicalSteps: [
          "Compare heuristic suffix stripping vs. `(word, pos)` dictionary lookup."
        ],
        codeOrWorkedExample: `pairs = [
    ("studies", "studi", "study"),
    ("better", "better", "good"),
    ("mice", "mice", "mouse"),
    ("university", "univers", "university"),
    ("universe", "univers", "universe"),
]
print(f"{'Word':<12} {'Stemmer':<10} {'Lemma'}")
for w, st, lm in pairs:
    print(f"{w:<12} {st:<10} {lm}")`,
        language: "python",
        expectedOutput: `Word         Stemmer    Lemma
studies      studi      study
better       better     good
mice         mice       mouse
university   univers    university
universe     univers    universe`,
        keyTakeaway: "Use lemmatization when human-readable base forms or irregulars matter; use stemming for fast, lightweight indexing."
      }
    },
    {
      level: 4,
      title: "Configurable FAQ Query Normalizer",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students build a `normalize(text, profile='search'|'sentiment')` function and test it on campus FAQ queries.",
      points: [
        "Implement `normalize(text, profile='search')` supporting `'search'` (removes stopwords + lemmatizes) and `'sentiment'` (keeps negations + expands contractions).",
        "Test on `'I can't reset my Wi-Fi password!'` under both profiles.",
        "Verify `'not'`/`'cannot'` is kept in `'sentiment'` mode and removed (if stopword) in `'search'` mode.",
        "Share your profile design with a study partner."
      ],
      communicationPrompt: "Write a concise docstring explaining the two profile modes to another developer.",
      solution: {
        summary: "A profile flag encapsulates task-specific normalization rules in one reusable function.",
        technicalSteps: [
          "Apply NFKC + lowercase + contraction expansion.",
          "Branch stopword filtering based on `profile`."
        ],
        codeOrWorkedExample: `import re, unicodedata

STOP = {"i", "my", "is", "the", "a", "not", "cannot"}
SENT_STOP = STOP - {"not", "cannot"}
CONTR = {"can't": "cannot", "don't": "do not"}

def normalize(text, profile="search"):
    t = unicodedata.normalize("NFKC", text).lower()
    for k, v in CONTR.items():
        t = t.replace(k, v)
    toks = re.findall(r"[a-z0-9-]+", t)
    sw = SENT_STOP if profile == "sentiment" else STOP
    return [w for w in toks if w not in sw]

q = "I can't reset my Wi-Fi password!"
print("Search   :", normalize(q, "search"))
print("Sentiment:", normalize(q, "sentiment"))`,
        language: "python",
        expectedOutput: `Search   : ['reset', 'wi-fi', 'password']
Sentiment: ['cannot', 'reset', 'wi-fi', 'password']`,
        keyTakeaway: "Parameterized normalization profiles prevent accidental information loss across tasks."
      }
    }
  ],
  "u1-18": [
    {
      level: 1,
      title: "Why split() & \\w+ Fail: Priority-Ordered Regex Tokenizer",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates how `.split()` and `\\w+` shatter prices (`$19.99`), abbreviations (`U.S.A.`), and contractions, then builds a priority-ordered `re.VERBOSE` tokenizer.",
      points: [
        "Run `'U.S.A. paid $19.99 for e-mail.'.split()` and `re.findall(r'\\w+', ...)` to show both break tokens.",
        "Explain **left-to-right alternation priority** in regex: put multi-part tokens (URLs, emails, `U.S.A.`, `$19.99`, `don't`) BEFORE generic `\\w+` and `[^\\w\\s]`.",
        "Demonstrate what happens if `\\w+` is placed FIRST (it greedily eats `'19'` and `'99'` separately!).",
        "Show `re.finditer()` to capture exact `(token, start, end)` character offsets."
      ],
      communicationPrompt: "Explain to your neighbor why branch order in `A | B` changes tokenization output even when the set of sub-patterns is identical.",
      solution: {
        summary: "Python regex alternation `|` is left-biased (first match wins), so specialized patterns must precede general `\\w+`.",
        technicalSteps: [
          "Order branches: URLs -> Prices/Decimals -> Abbreviations (`U.S.A.`) -> Contractions/Hyphenated words -> `\\w+` -> Punctuation `[^\\w\\s]`.",
          "Use `re.finditer()` for exact character spans."
        ],
        codeOrWorkedExample: `import re

TOK_RE = re.compile(r"""
      \\$[0-9]+(?:\\.[0-9]+)?      # Currency like $19.99
    | (?:[A-Z]\\.){2,}            # Acronyms like U.S.A.
    | [A-Za-z]+(?:-[A-Za-z]+)+   # Hyphenated like e-mail
    | \\w+(?:'\\w+)?               # Words & contractions
    | [^\\w\\s]                    # Single punctuation
""", re.VERBOSE)

s = "U.S.A. paid $19.99 for e-mail."
print("Tokens:", TOK_RE.findall(s))`,
        language: "python",
        expectedOutput: `Tokens: ['U.S.A.', 'paid', '$19.99', 'for', 'e-mail', '.']`,
        keyTakeaway: "In regex tokenizers, specific multi-character patterns must always precede generic `\\w+`."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Token Coverage Verifier",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class write a coverage invariant check proving the tokenizer never silently drops non-whitespace characters.",
      points: [
        "Define the invariant: `''.join(tokens) == re.sub(r'\\s+', '', text)`.",
        "Test it on a stress-test sentence with `₹250`, `3.14`, `@user`, and `—`.",
        "Pairs intentionally omit the final `[^\\w\\s]` catch-all branch and watch the coverage assertion fail!",
        "Restore `[^\\w\\s]` and verify 100% character coverage."
      ],
      communicationPrompt: "Tell your partner why silent character drops in a tokenizer are dangerous for downstream offsets and NER.",
      solution: {
        summary: "Checking `''.join(tokens) == re.sub(r'\\s+', '', text)` guarantees lossless tokenization of non-whitespace characters.",
        technicalSteps: [
          "Include `[^\\w\\s]` as the final fallback branch.",
          "Assert joined tokens equal whitespace-stripped input."
        ],
        codeOrWorkedExample: `import re

TOK_RE = re.compile(r"₹\\d+|\\d+\\.\\d+|\\w+|[^\\w\\s]")
text = "Fee: ₹250, pi=3.14 — paid!"
toks = TOK_RE.findall(text)
assert "".join(toks) == re.sub(r"\\s+", "", text), "Lost characters!"
print("100% coverage:", toks)`,
        language: "python",
        expectedOutput: `100% coverage: ['Fee', ':', '₹250', ',', 'pi', '=', '3.14', '—', 'paid', '!']`,
        keyTakeaway: "A catch-all `[^\\w\\s]` branch + coverage assertion guarantees zero silent token loss."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Penn Treebank Contraction Splitting",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs decide when to keep contractions together (`don't`) vs. split them Penn Treebank style (`do`, `n't`) and implement both.",
      points: [
        "Discuss: Why does POS tagging split `don't` into `do` (Verb) + `n't` (Adverb)?",
        "Write a post-tokenization splitter turning `can't` -> `['ca', \"n't\"]` and `I'm` -> `['I', \"'m\"]`.",
        "Test on `\"I'm sure he won't mind.\"`.",
        "Present your reasoning to another pair."
      ],
      communicationPrompt: "Explain to peers why Penn Treebank splitting helps POS taggers assign separate tags to auxiliary verb and negation.",
      solution: {
        summary: "Splitting contractions separates two grammatical words (`do` + `n't`, `I` + `'m`) so each receives its own POS tag.",
        technicalSteps: [
          "Match `n't$` or `'m$|'re$|'ve$|'ll$|'d$|'s$`.",
          "Split into stem + clitic."
        ],
        codeOrWorkedExample: `import re

def ptb_split(tok):
    if tok.lower() == "won't": return ["wo", "n't"]
    if tok.lower() == "can't": return ["ca", "n't"]
    m = re.match(r"^(.+?)(n't|'m|'re|'ve|'ll|'d|'s)$", tok, re.I)
    return [m.group(1), m.group(2)] if m else [tok]

sent = ["I'm", "sure", "he", "won't", "mind", "."]
out = [sub for t in sent for sub in ptb_split(t)]
print("PTB tokens:", out)`,
        language: "python",
        expectedOutput: `PTB tokens: ['I', "'m", 'sure', 'he', 'wo', "n't", 'mind', '.']`,
        keyTakeaway: "Contraction splitting aligns token boundaries with syntactic/POS boundaries."
      }
    },
    {
      level: 4,
      title: "Extend Tokenizer for Temperatures, Ratios & Lakhs",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students extend the `re.VERBOSE` tokenizer for domain tokens (`-4.5°C`, `16:9`, `₹1,50,000`) and verify 100% coverage.",
      points: [
        "Add regex branches for temperatures (`-?\\d+(?:\\.\\d+)?°[CF]`), ratios (`\\d+:\\d+`), and Indian comma numbers (`₹?[0-9,]+`).",
        "Place them ABOVE `\\w+` in `re.VERBOSE`.",
        "Test on `'Temp is -4.5°C, screen 16:9, budget ₹1,50,000.'`.",
        "Verify `''.join(tokens) == re.sub(r'\\s+', '', text)` and share with a classmate."
      ],
      communicationPrompt: "Explain in 2 sentences why `-4.5°C` would split into 4 broken tokens without a dedicated branch.",
      solution: {
        summary: "Domain-specific regex branches preserve units, ratios, and regional number formatting as atomic tokens.",
        technicalSteps: [
          "Insert temperature, ratio, and Indian-comma-currency branches before `\\w+`.",
          "Assert 100% character coverage."
        ],
        codeOrWorkedExample: `import re

EXT_RE = re.compile(r"""
      -?\\d+(?:\\.\\d+)?°[CF]    # Temperature
    | \\d+:\\d+                  # Aspect ratio
    | ₹?\\d{1,3}(?:,\\d{2,3})+  # Indian/Intl comma numbers
    | \\w+
    | [^\\w\\s]
""", re.VERBOSE)

s = "Temp is -4.5°C, screen 16:9, budget ₹1,50,000."
toks = EXT_RE.findall(s)
assert "".join(toks) == re.sub(r"\\s+", "", s)
print("Tokens:", toks)`,
        language: "python",
        expectedOutput: `Tokens: ['Temp', 'is', '-4.5°C', ',', 'screen', '16:9', ',', 'budget', '₹1,50,000', '.']`,
        keyTakeaway: "Custom `re.VERBOSE` tokenizers adapt cleanly to domain-specific numeric and unit formats."
      }
    }
  ],
  "u1-19": [
    {
      level: 1,
      title: "Sentence Boundary & DP Word Segmentation Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher shows why naive `text.split('.')` fails on `Dr. Rao` / `3.14` and why greedy longest-match word segmentation fails where Dynamic Programming succeeds.",
      points: [
        "Split `'Dr. Rao scored 3.14. Next, Mr. Sen arrived.'` on `'.'` -> 5 broken fragments!",
        "Demonstrate an abbreviation-aware sentence splitter using lookbehinds/lexicon checks.",
        "Show greedy word segmentation failing on `'theman'` or `'tablecloth'` if `'the'` vs `'them'` / `'able'` traps occur.",
        "Trace the DP recurrence `best[i] = max(logP(word) + best[j])` on a 10-character hashtag."
      ],
      communicationPrompt: "Explain to your neighbor why greedy longest-match can get trapped on `'theman'` or `'expertexchange'` while DP finds the global optimum.",
      solution: {
        summary: "Sentence segmentation resolves period ambiguity (abbreviations/decimals vs. sentence end); DP word segmentation maximizes total log-probability across all splits.",
        technicalSteps: [
          "Check if a period follows a known abbreviation (`Dr.`, `Mr.`) or sits inside a decimal (`3.14`).",
          "Use DP `best[i]` over prefixes `0..i` to pick the highest-scoring word sequence."
        ],
        codeOrWorkedExample: `import re

ABBR = {"dr.", "mr.", "ms.", "prof.", "e.g.", "i.e."}
def sent_split(text):
    tokens = text.split()
    sents, cur = [], []
    for t in tokens:
        cur.append(t)
        if t.endswith((".", "!", "?")) and t.lower() not in ABBR:
            sents.append(" ".join(cur))
            cur = []
    if cur: sents.append(" ".join(cur))
    return sents

print(sent_split("Dr. Rao scored 3.14. Next, Mr. Sen arrived!"))`,
        language: "python",
        expectedOutput: `['Dr. Rao scored 3.14.', 'Next, Mr. Sen arrived!']`,
        keyTakeaway: "Abbreviation lexicons prevent premature sentence splits on titles like `Dr.` and `Mr.`."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: DP Hashtag Segmenter",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class implement a mini DP word segmenter for spaceless hashtags (`#naturallanguageprocessing`) and test it together.",
      points: [
        "Define a small frequency lexicon `FREQ = {'natural': 50, 'language': 60, 'processing': 40, 'nature': 30, 'all': 80}`.",
        "Implement DP `segment(s)` storing `(best_score, backpointer)` for each index `i`.",
        "Run on `'naturallanguageprocessing'` and trace the backpointers.",
        "Pairs test an unknown word fallback (penalized single-char or short chunk) so DP never returns empty."
      ],
      communicationPrompt: "Trace the DP table at index `i=7` (`'natural'`) with your partner and explain why `log(P)` is summed instead of multiplying probabilities.",
      solution: {
        summary: "Summing `math.log(prob)` avoids floating-point underflow and converts product optimization into additive DP.",
        technicalSteps: [
          "Initialize `dp[0] = (0.0, [])`.",
          "For `i` in `1..n`, try every split `j < i` where `s[j:i]` is in `LEX` (or length-1 fallback)."
        ],
        codeOrWorkedExample: `import math

LEX = {"natural": 0.05, "language": 0.06, "processing": 0.04, "all": 0.08, "nlp": 0.05}
def dp_segment(s):
    n = len(s)
    dp = [(-1e9, [])] * (n + 1)
    dp[0] = (0.0, [])
    for i in range(1, n + 1):
        for j in range(i):
            w = s[j:i]
            score = math.log(LEX[w]) if w in LEX else -15.0 * len(w)
            cand = dp[j][0] + score
            if cand > dp[i][0]:
                dp[i] = (cand, dp[j][1] + [w])
    return dp[n][1]

print(dp_segment("naturallanguageprocessing"))`,
        language: "python",
        expectedOutput: `['natural', 'language', 'processing']`,
        keyTakeaway: "DP with log-probabilities finds the globally optimal word segmentation in $O(n^2)$."
      }
    },
    {
      level: 3,
      title: "Peer Lab: Boundary Precision, Recall & F1 Evaluator",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs implement boundary Precision, Recall, and F1 to evaluate a segmenter against gold-standard word boundaries.",
      points: [
        "Represent boundaries as cumulative character end-offsets (e.g., `['the', 'cat']` -> `{3, 6}`).",
        "Compute `TP = len(pred_bounds & gold_bounds)`, `Precision = TP / len(pred)`, `Recall = TP / len(gold)`, `F1`.",
        "Evaluate `pred = ['the', 'cat', 'sat']` vs `gold = ['the', 'cats', 'at']`.",
        "Discuss in pairs why boundary F1 is stricter and more informative than raw word count."
      ],
      communicationPrompt: "Explain to another pair how cumulative offset sets turn segmentation evaluation into simple set intersection.",
      solution: {
        summary: "Converting token lists into sets of cumulative character boundary indices allows exact Precision, Recall, and F1 calculation.",
        technicalSteps: [
          "Compute cumulative sums of token lengths (excluding the final end-of-string boundary).",
          "Apply set intersection for TP."
        ],
        codeOrWorkedExample: `def bounds(toks):
    b, pos = set(), 0
    for t in toks[:-1]:
        pos += len(t)
        b.add(pos)
    return b

gold = bounds(["the", "cat", "sat"])
pred = bounds(["the", "cats", "at"])
tp = len(gold & pred)
p, r = tp / len(pred), tp / len(gold)
f1 = 2 * p * r / (p + r) if (p + r) else 0.0
print(f"TP={tp} P={p:.2f} R={r:.2f} F1={f1:.2f}")`,
        language: "python",
        expectedOutput: `TP=1 P=0.50 R=0.50 F1=0.50`,
        keyTakeaway: "Boundary F1 pinpoints exact split errors even when total token counts happen to match."
      }
    },
    {
      level: 4,
      title: "Sentence-Final Abbreviation Edge-Case Solver",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 20,
      pedagogyFocus: "Students handle the hardest sentence-segmentation edge case: an abbreviation at the END of a sentence (`'He works at NASA Inc. She works at IBM.'`).",
      points: [
        "Notice `'Inc.'` is an abbreviation, yet `'She'` starts a new sentence with a capital letter!",
        "Extend `sent_split()` so if a token is in `ABBR` AND the next token starts with an uppercase letter (and is not a proper-name continuation heuristic), consider splitting.",
        "Test on `'Dr. Rao visited.'` (don't split) vs `'He left the U.S. She stayed.'` (split).",
        "Share your heuristic and its remaining limitation with a peer."
      ],
      communicationPrompt: "Write a 2-sentence explanation of why sentence-final abbreviations require looking at the *next* token's capitalization.",
      solution: {
        summary: "Checking lookahead capitalization distinguishes `'Dr. Rao'` (title before name) from `'...the U.S. She...'` (sentence-final abbreviation).",
        technicalSteps: [
          "Keep a separate set of `TITLE_ABBR = {'dr.', 'mr.', 'ms.', 'prof.'}` that almost never end a sentence.",
          "For non-title abbreviations (`u.s.`, `inc.`), split if the next token is capitalized."
        ],
        codeOrWorkedExample: `TITLE = {"dr.", "mr.", "ms.", "prof."}
ABBR = {"u.s.", "inc.", "etc."}

def smart_sent_split(text):
    toks = text.split()
    sents, cur = [], []
    for i, t in enumerate(toks):
        cur.append(t)
        tl = t.lower()
        next_cap = (i + 1 < len(toks)) and toks[i + 1][0].isupper()
        if t.endswith(("!", "?")) or (t.endswith(".") and tl not in TITLE and (tl not in ABBR or next_cap)):
            sents.append(" ".join(cur))
            cur = []
    if cur: sents.append(" ".join(cur))
    return sents

print(smart_sent_split("Dr. Rao left the U.S. She arrived."))`,
        language: "python",
        expectedOutput: `['Dr. Rao left the U.S.', 'She arrived.']`,
        keyTakeaway: "Separating title abbreviations from general abbreviations + lookahead capitalization solves most sentence-boundary ambiguities."
      }
    }
  ],
  "u1-20": [
    {
      level: 1,
      title: "From Lists to Strings: join(), f-Strings & Detokenization Demo",
      modeLabel: "Level 1 • Teacher Demo & Discussion",
      durationMinutes: 15,
      pedagogyFocus: "Teacher demonstrates `' '.join()`, clean punctuation detokenization, f-string table alignment (`:<12`, `:>6`), and `textwrap.fill()`.",
      points: [
        "Show why `' '.join(['Hi', ',', 'Dr.', 'Rao', '!'])` looks ugly (`'Hi , Dr. Rao !'`).",
        "Demonstrate clean detokenization: attach closing punctuation `.,!?;:` without a leading space.",
        "Show f-string alignment specifiers (`{word:<12} | {count:>4} | {'#'*count}`) for crisp CLI reports.",
        "Demonstrate `textwrap.fill(paragraph, width=60)` and UTF-8 file writing."
      ],
      communicationPrompt: "Tell your neighbor why `' '.join(tokens)` is $O(n)$ whereas repeated `s += tok + ' '` in a loop is $O(n^2)$ in Python.",
      solution: {
        summary: "`' '.join(list)` allocates the final string in one $O(n)$ pass, while f-strings and `textwrap` produce publication-ready reports.",
        technicalSteps: [
          "Use `' '.join()` for fast linear string assembly.",
          "Skip spaces before closing punctuation during detokenization."
        ],
        codeOrWorkedExample: `def detokenize(tokens):
    no_space_before = set(".,!?;:)]")
    out = []
    for t in tokens:
        if out and t not in no_space_before:
            out.append(" ")
        out.append(t)
    return "".join(out)

print(detokenize(["Hi", ",", "Dr.", "Rao", "!"]))`,
        language: "python",
        expectedOutput: `Hi, Dr. Rao!`,
        keyTakeaway: "Punctuation-aware detokenization turns raw token lists back into natural, readable prose."
      }
    },
    {
      level: 2,
      title: "Class Co-Lab: Aligned Frequency Table & Oxford Comma",
      modeLabel: "Level 2 • Teacher + Class Co-Practice (Supervised Peer Learning)",
      durationMinutes: 20,
      pedagogyFocus: "Teacher and class format an aligned ASCII frequency bar table and an Oxford-comma English list joiner.",
      points: [
        "Write `oxford_join(items)` handling 0, 1, 2 (`'A and B'`), and 3+ items (`'A, B, and C'`).",
        "Format a 4-row frequency table with left-aligned words (`:<12`), right-aligned counts (`:>4`), and ASCII bars.",
        "Pairs test edge cases: `oxford_join([])`, `oxford_join(['NLP'])`, `oxford_join(['NLP', 'ML'])`.",
        "Verify alignment stays straight even when words have different lengths."
      ],
      communicationPrompt: "Explain to your partner how `:<12` and `:>4` inside f-strings keep columns aligned without manual space counting.",
      solution: {
        summary: "Handling 0/1/2/3+ cases explicitly in `oxford_join()` and using f-string width specifiers keeps generated reports grammatically and visually clean.",
        technicalSteps: [
          "Handle `len == 0`, `1`, `2`, and `>= 3` in `oxford_join()`.",
          "Use `f'{word:<12} | {cnt:>3} | {\"█\" * cnt}'`."
        ],
        codeOrWorkedExample: `def oxford_join(items):
    if not items: return ""
    if len(items) == 1: return items[0]
    if len(items) == 2: return f"{items[0]} and {items[1]}"
    return ", ".join(items[:-1]) + f", and {items[-1]}"

print(oxford_join(["Python", "NLTK", "Regex"]))
for w, c in [("language", 5), ("nlp", 8), ("corpus", 3)]:
    print(f"{w:<10} | {c:>2} | {'#' * c}")`,
        language: "python",
        expectedOutput: `Python, NLTK, and Regex
language   |  5 | #####
nlp        |  8 | ########
corpus     |  3 | ###`,
        keyTakeaway: "Clean string formatting makes CLI diagnostics and automated reports immediately scannable."
      }
    },
    {
      level: 3,
      title: "Peer Lab: TSV & Textwrap Report Generator",
      modeLabel: "Level 3 • Students Only (Classroom Peer Discussion)",
      durationMinutes: 15,
      pedagogyFocus: "Student pairs build a tab-separated (TSV) exporter and wrapped summary block, checking for embedded tabs/newlines.",
      points: [
        "Format a list of `(token, count, pct)` tuples into TSV lines using `'\\t'.join(...)`.",
        "Sanitize any embedded `\\t` or `\\n` inside strings before joining so TSV columns don't shift!",
        "Wrap a 30-word summary paragraph to width `50` with `textwrap.fill()`.",
        "Swap output with another pair and verify your TSV opens cleanly in a spreadsheet."
      ],
      communicationPrompt: "Explain to another pair why TSV is often safer than CSV for raw NLP tokens containing commas.",
      solution: {
        summary: "TSV avoids comma-quoting headaches on natural text, provided embedded `\\t` and `\\n` characters are replaced with spaces first.",
        technicalSteps: [
          "Sanitize fields with `val.replace('\\t', ' ').replace('\\n', ' ')`.",
          "Join columns with `'\\t'` and lines with `'\\n'`."
        ],
        codeOrWorkedExample: `import textwrap

rows = [("natural", 12, 0.24), ("language", 10, 0.20)]
tsv_lines = ["token\\tcount\\tshare"]
for tok, cnt, share in rows:
    safe_tok = tok.replace("\\t", " ").replace("\\n", " ")
    tsv_lines.append(f"{safe_tok}\\t{cnt}\\t{share:.2f}")
print("\\n".join(tsv_lines))
print(textwrap.fill("This report summarizes token frequencies cleanly without external dependencies.", width=45))`,
        language: "python",
        expectedOutput: `token\tcount\tshare
natural\t12\t0.24
language\t10\t0.20
This report summarizes token frequencies
cleanly without external dependencies.`,
        keyTakeaway: "Sanitizing control characters before `'\\t'.join()` prevents silent column corruption in TSV exports."
      }
    },
    {
      level: 4,
      title: "Model Evaluation UTF-8 Report Writer",
      modeLabel: "Level 4 • Homework (Beyond-Classroom Practice)",
      durationMinutes: 25,
      pedagogyFocus: "Students generate a complete UTF-8 evaluation report file combining f-string tables, Oxford-comma summaries, and `textwrap`.",
      points: [
        "Given metrics `{'Precision': 0.91, 'Recall': 0.87, 'F1': 0.89}` and strengths `['tokenization', 'regex', 'UTF-8']`.",
        "Format a multi-section report string with header, aligned metrics table, Oxford-comma strengths sentence, and wrapped notes.",
        "Write it to `eval_report.txt` using `encoding='utf-8'` and read it back to verify zero data loss.",
        "Share your formatted report with a classmate for presentation feedback."
      ],
      communicationPrompt: "Present your generated report to a peer and ask: 'Can you read the key metric and takeaway in under 5 seconds?'",
      solution: {
        summary: "Combining f-strings, `oxford_join()`, `textwrap.fill()`, and explicit UTF-8 I/O produces portable, human-friendly NLP reports.",
        technicalSteps: [
          "Assemble report sections into a `lines` list and join with `'\\n'`.",
          "Write and verify with `encoding='utf-8'`."
        ],
        codeOrWorkedExample: `import textwrap

metrics = [("Precision", 0.91), ("Recall", 0.87), ("F1-Score", 0.89)]
lines = ["=== NLP Evaluation Report ==="]
for name, val in metrics:
    lines.append(f"{name:<12}: {val:.2f}  |{'#' * int(val * 10):<10}|")
note = "Strengths include tokenization, regex, and UTF-8 handling across noisy campus corpora."
lines.append("")
lines.append(textwrap.fill(note, width=50))
report = "\\n".join(lines)
print(report)`,
        language: "python",
        expectedOutput: `=== NLP Evaluation Report ===
Precision   : 0.91  |######### |
Recall      : 0.87  |########  |
F1-Score    : 0.89  |########  |

Strengths include tokenization, regex, and UTF-8
handling across noisy campus corpora.`,
        keyTakeaway: "Structured formatting turns raw NLP outputs into clear, communicable engineering reports."
      }
    }
  ]
};
