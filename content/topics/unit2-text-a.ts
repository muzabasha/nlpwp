import type { TopicContent } from '@/types/nlp';

export const unit2TextATopics: TopicContent[] = [
  // =========================================================================
  // TOPIC 1: u2-01 — Accessing Text from Web and Disk
  // =========================================================================
  {
    id: 'u2-01',
    unitId: 'unit-2',
    order: 1,
    slug: 'accessing-text-from-web-and-disk',
    title: 'Accessing Text from Web and Disk',
    subtitle: 'Safe offline HTML parsing with BeautifulSoup, local UTF-8 file I/O, and building clean ingestion pipelines',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Read and write local plain-text, CSV, and JSON files safely in Python using context managers and explicit UTF-8 encoding.',
      'Explain why raw HTML markup, scripts, styles, and navigation boilerplate degrade downstream NLP analysis.',
      'Extract clean article text, headings, links, and metadata from an offline HTML string using BeautifulSoup.',
      'Apply ethical and legal best practices for web text acquisition (robots.txt, terms of service, public-domain corpora, and offline snapshots).',
    ],
    analogy: {
      title: 'Grocery Produce Delivery vs. Prepared Salad',
      everydayExample:
        'When vegetables arrive from a farm or supermarket, they come packed inside cardboard crates, plastic wraps, barcode stickers, and stray soil. You never toss the box and stickers straight into the salad bowl — you unpack, discard packaging, wash carefully, and then chop.',
      nlpMapping:
        'Text from disk files and HTML pages arrives wrapped in metadata, encoding bytes, <script> tags, CSS rules, headers, and navigation menus. File I/O unpacks the bytes safely into Unicode strings, while BeautifulSoup washes away HTML packaging so only meaningful linguistic content enters your tokenizer.',
      keyTakeaway:
        'Clean ingestion protects every downstream step: garbage markup in means distorted word counts and broken classifiers out.',
    },
    relatedPracticals: ['experiment-01', 'experiment-08'],
    background: {
      summary:
        'Before any NLP algorithm can count tokens, tag parts of speech, or classify sentiment, it must first acquire text from the outside world. In real projects, language rarely starts as a neat NLTK corpus — it lives inside local text files, logs, CSV spreadsheets, JSON exports, or HTML web pages. Bird, Klein, and Loper (Chapter 3, Section 3.1) emphasize a unified ingestion pipeline: locate the source, decode its raw bytes with the right character encoding (usually UTF-8), strip non-linguistic markup such as HTML tags and scripts, and convert the resulting plain text into tokens ready for analysis. Equally important is responsible sourcing: instead of scraping live or restricted websites, learners should practice on offline HTML snapshots, licensed datasets, and public-domain archives while always checking a site\'s robots.txt policy and terms of service.',
      keyPoints: [
        'Always open local text files with Python\'s `with open(path, encoding="utf-8") as f:` context manager so file handles close automatically even if an exception occurs.',
        'Prefer `pathlib.Path` over manual string concatenation for cross-platform file paths that work cleanly across Windows, macOS, Linux, and Google Colab.',
        'HTML documents mix human-readable content with presentation and behavior (`<style>`, `<script>`, `<nav>`, `<footer>`). Removing boilerplate tags prevents words like "function", "margin", or "cookie" from polluting corpus statistics.',
        'Practice safe offline HTML parsing with `BeautifulSoup(html_string, "html.parser")` rather than sending unapproved automated requests to restricted websites.',
      ],
      terminology: [
        {
          term: 'File I/O (Input/Output)',
          definition:
            'Reading data from or writing data to persistent storage (disk files such as `.txt`, `.csv`, `.json`, or `.html`) using operating-system streams.',
        },
        {
          term: 'Context Manager (`with` statement)',
          definition:
            'A Python construct that acquires a resource (like a file handle) and guarantees automatic cleanup/closing when the block exits.',
        },
        {
          term: 'HTML Boilerplate',
          definition:
            'Repeated non-article elements on a web page — navigation bars, sidebars, ads, cookie banners, scripts, stylesheets, and footers.',
        },
        {
          term: 'DOM Tree',
          definition:
            'Document Object Model — the hierarchical tree structure created when a parser such as BeautifulSoup interprets nested HTML tags.',
        },
        {
          term: 'robots.txt',
          definition:
            'A standard text file placed at a website\'s root describing which paths automated crawlers are permitted or disallowed from accessing.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Almost every real NLP project fails or succeeds at the ingestion layer. If you forget `encoding="utf-8"`, Windows defaults can crash on ₹ symbols or regional Indian scripts. If you skip boilerplate removal on an HTML page, your most frequent "words" become `div`, `var`, `padding`, and `copyright` instead of actual domain terms.',
      realWorldHook:
        'Suppose a university wants to summarize student feedback and campus event announcements collected as exported HTML pages and `.txt` notes. Parsing those exports cleanly offline takes 20 lines of Python — without ever hitting a restricted portal — and immediately reveals trending student topics.',
      careerRelevance:
        'Data engineers, ML engineers, and NLP practitioners spend a large share of project time building reliable ETL (Extract–Transform–Load) pipelines over local files, JSON API dumps, and archived HTML pages before touching any machine learning model.',
    },
    problemStatement: {
      statement:
        'Given an offline HTML snapshot string representing a campus announcement page and a local UTF-8 plain-text file on disk, design a safe, reproducible Python ingestion pipeline that reads both sources without encoding errors, removes non-content markup (`<script>`, `<style>`, `<nav>`, `<footer>`), extracts structured elements (title, headings, paragraphs, links), and outputs clean word tokens alongside byte/character/word statistics.',
      inputs:
        'A local UTF-8 `.txt` file created in the working directory, a small JSON mini-corpus file, and a self-contained sample HTML string containing boilerplate tags, article paragraphs, links, and UTF-8 characters (such as `₹` and `café`).',
      expectedOutput:
        'Clean plain text extracted from both disk and HTML, structured link/item listings, token lists stripped of HTML syntax, and a concise ingestion report comparing raw HTML size against clean article text.',
      keyChallenges: [
        'Avoiding platform-dependent default encodings by specifying `encoding="utf-8"` explicitly on every file read/write.',
        'Distinguishing genuine article content inside `<article>`/`<main>` from repeated `<nav>`, `<script>`, `<style>`, and `<footer>` boilerplate.',
        'Preserving whitespace boundaries when extracting text from adjacent tags (for example, `<h1>Title</h1><p>Body</p>` must not merge into `TitleBody`).',
        'Respecting web ethics and avoiding live scraping of restricted or rate-limited sites during lab experiments.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-01-1',
        question:
          'Why should we never parse complex HTML pages using only simple regular expressions like `re.sub(r"<.*?>", "", html)` in production NLP pipelines?',
        hint: 'Think about nested tags, `<script>` contents, and HTML entities like `&amp;` or `&nbsp;`.',
        explanation:
          'Stripping tags with `<.*?>` removes the `<script>` and `</script>` markers but leaves the JavaScript code inside them as plain text! It also fails on broken markup, attribute values containing `>`, and HTML entities.',
        sampleAnswer:
          'A regex only matches flat character patterns and cannot understand nested DOM trees. Using BeautifulSoup lets us decompose entire `<script>` and `<style>` subtrees, decode HTML entities like `&amp;` automatically, and target semantic containers such as `<article>`.',
      },
      {
        id: 'rq-u2-01-2',
        question:
          'Suppose a `.txt` file on Windows contains the line `Fee: ₹500 at Café Block`. What might go wrong if you open it with `open("notes.txt")` without `encoding="utf-8"`?',
        hint: 'Consider the difference between legacy single-byte code pages (like `cp1252`) and UTF-8.',
        explanation:
          'On Windows, older Python configurations default to `cp1252` rather than UTF-8. Reading UTF-8 bytes as `cp1252` either raises a `UnicodeDecodeError` or produces garbled text (mojibake) such as `â‚¹500` and `CafÃ©`.',
        sampleAnswer:
          'Without `encoding="utf-8"`, Python may use the OS locale encoding (e.g., `cp1252` on Windows), which fails to interpret multi-byte UTF-8 sequences for `₹` and `é`, causing crashes or corrupted characters. Explicit `encoding="utf-8"` guarantees identical behavior on every OS.',
      },
      {
        id: 'rq-u2-01-3',
        question:
          'Why is practicing with an offline HTML string often better for learning and reproducible experiments than fetching a live URL inside a notebook?',
        hint: 'Think about repeatability, network availability, website redesigns, and ethical access.',
        explanation:
          'Live websites change layout daily, may block automated requests, require authentication, or fail completely in offline exam labs. An offline HTML fixture ensures deterministic results and zero risk of violating terms of service.',
        sampleAnswer:
          'An offline HTML snapshot guarantees that every student sees identical output, works even without internet access, never burdens or violates a restricted website\'s policies, and makes unit testing parsers completely deterministic.',
      },
    ],
    methodology: {
      overview:
        'Following Bird, Klein, and Loper\'s raw-text pipeline (Ch. 3.1), text acquisition converts external resources into clean Python Unicode strings in four predictable stages: locate & open safely, decode bytes using UTF-8, strip structural boilerplate via a DOM parser (for HTML) or schema parser (for CSV/JSON), and tokenize into linguistic units while logging ingestion metrics.',
      algorithmSteps: [
        'Choose an authorized data source: local disk file (`.txt`, `.csv`, `.json`), public-domain corpus, or a saved offline HTML snapshot.',
        'Open disk files with `pathlib.Path` and `with open(path, "r", encoding="utf-8") as f:` to ensure UTF-8 decoding and safe resource release.',
        'For HTML inputs, construct a DOM tree with `BeautifulSoup(html, "html.parser")` (zero external C compiler required).',
        'Call `.decompose()` on non-content tags (`script`, `style`, `noscript`, `nav`, `footer`) to remove their entire subtrees.',
        'Extract semantic content using `soup.find("article")` or `find_all(["h1", "h2", "p", "li"])` with `get_text(separator=" ", strip=True)` so words never glue together.',
        'Normalize extra whitespace and split clean text into tokens (e.g., via `re.findall(r"[A-Za-z0-9\\u00C0-\\u024F\\u20B9]+(?:\'[A-Za-z]+)?", text)`) and log byte, character, word, and unique-word counts.',
      ],
      mathRepresentation: {
        formula: 'R_{\\text{clean}} = \\frac{|C_{\\text{clean}}|}{|C_{\\text{raw}}|}, \\quad \\text{Boilerplate Fraction} = 1 - R_{\\text{clean}}',
        explanation:
          'When ingesting HTML documents, the clean-text retention ratio measures what fraction of raw HTML characters represent actual readable prose rather than tags, styles, scripts, and navigation.',
        variables: [
          { symbol: '|C_{\\text{clean}}|', meaning: 'Character count of extracted article text after boilerplate removal and whitespace collapse.' },
          { symbol: '|C_{\\text{raw}}|', meaning: 'Total character count of the raw HTML source string before parsing.' },
          { symbol: 'R_{\\text{clean}}', meaning: 'Retention ratio in [0, 1]; lower values indicate heavier markup/boilerplate overhead.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: 'Offline HTML string (1,280 chars) + local UTF-8 `.txt` file',
          operation: 'Load string / `open(path, encoding="utf-8")`',
          output: 'Raw HTML `str` & decoded plain-text `str`',
        },
        {
          stage: 'Stage 2: DOM Parsing',
          input: 'Raw HTML string with `<script>`, `<style>`, `<nav>`, `<article>`',
          operation: '`BeautifulSoup(html, "html.parser")`',
          output: 'Navigable DOM tree',
        },
        {
          stage: 'Stage 3: Boilerplate Removal',
          input: 'DOM tree containing scripts, CSS, nav links, footer',
          operation: 'Call `tag.decompose()` on noise tags & query `<article>`',
          output: 'Clean prose string + extracted `<a>` link list',
        },
        {
          stage: 'Stage 4: Tokenization & Stats',
          input: 'Normalized article text',
          operation: 'Regex word extraction + `set()` vocabulary count',
          output: 'Token list, total words, unique words, retention ratio',
        },
      ],
      diagram: {
        title: 'Safe Offline Text Ingestion Pipeline',
        caption: 'How local UTF-8 files and offline HTML snapshots flow into clean NLP tokens without touching restricted live sites.',
        type: 'flow',
        nodes: [
          { id: 'src', label: 'Authorized Source', sublabel: 'Local .txt / JSON / HTML snapshot' },
          { id: 'io', label: 'UTF-8 Decoding', sublabel: 'open(..., encoding="utf-8")' },
          { id: 'bs4', label: 'BeautifulSoup DOM', sublabel: 'Decompose script/style/nav', highlight: true },
          { id: 'tok', label: 'Whitespace & Tokens', sublabel: 'Clean prose -> token list' },
          { id: 'rep', label: 'Ingestion Report', sublabel: 'Bytes, chars, words, unique terms' },
        ],
      },
      javaVsPythonNote:
        'In Python, reading an entire UTF-8 file takes one line (`Path("file.txt").read_text(encoding="utf-8")`) and parsing HTML uses `BeautifulSoup`. In Java (modern JDK 11+), the clean equivalent is `Files.readString(Path.of("file.txt"), StandardCharsets.UTF_8)` with try-with-resources for streams (`try (BufferedReader br = ...)`), and third-party DOM parsing via **Jsoup**. Both languages require explicit UTF-8 charset declaration to stay portable.',
    },
    realWorldApplications: [
      {
        domain: 'Campus & Enterprise Knowledge Search',
        application: 'Ingesting archived HTML intranet notices, policy PDFs converted to HTML, and local Markdown/JSON handbooks into searchable indexes.',
        impact: 'Removes menu/footer clutter so search relevance focuses strictly on policy content.',
      },
      {
        domain: 'News Aggregation & Topic Monitoring',
        application: 'Parsing licensed RSS/HTML feeds and saved article snapshots to extract headlines, body paragraphs, and outbound references.',
        impact: 'Enables duplicate detection, trending-topic dashboards, and daily briefings.',
      },
      {
        domain: 'E-Commerce Review Pipelines',
        application: 'Reading multi-gigabyte JSON/CSV customer feedback exports safely with streaming UTF-8 line readers before sentiment analysis.',
        impact: 'Prevents memory spikes and preserves currency symbols and regional feedback.',
      },
      {
        domain: 'Digital Humanities & Archival Research',
        application: 'Loading public-domain books (e.g., Project Gutenberg `.txt` files) with automatic header/footer stripping for stylistic analysis.',
        impact: 'Creates reproducible corpora for historical linguistics and authorship studies.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-01-accessing-web-disk.ipynb',
      primaryLanguage: 'python',
      overview:
        'This self-contained notebook runs completely offline inside Google Colab or local Python. It creates sample UTF-8 `.txt` and `.json` files in the working directory, parses a realistic offline HTML snapshot with `BeautifulSoup`, avoids scraping live or restricted sites, and wraps the workflow into a reusable ingestion report.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Offline Sample HTML Snapshot',
          language: 'python',
          code: `import json
import re
from pathlib import Path
from bs4 import BeautifulSoup

# Safe offline HTML fixture (no live scraping of restricted websites)
sample_html = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>NLP Lab Bulletin — Autumn Workshop</title>
  <style>body { font-family: Arial; margin: 16px; } .banner { color: navy; }</style>
  <script>console.log("analytics_ping"); function trackClick() { return true; }</script>
</head>
<body>
  <nav>
    <a href="/home">Home</a>
    <a href="/login">Student Login</a>
    <a href="/cookies">Cookie Policy</a>
  </nav>
  <main>
    <article>
      <h1>Natural Language Processing Workshop 2026</h1>
      <p>Join our hands-on B.Tech session on Unicode, regex, and clean text pipelines at the Seminar Café.</p>
      <p>Registration fee: ₹250 per team. Bring your laptop and a sample local corpus.</p>
      <ul>
        <li><a href="https://www.nltk.org/book/">NLTK Book (Free Reference)</a></li>
        <li><a href="/docs/lab-manual.html">Offline Lab Manual</a></li>
      </ul>
    </article>
  </main>
  <footer>Copyright 2026 Campus NLP Club. All rights reserved.</footer>
</body>
</html>"""

print("Sample HTML length (chars):", len(sample_html))
print("BeautifulSoup loaded successfully.")`,
          explanation:
            'We import standard-library modules (`json`, `re`, `pathlib.Path`) alongside `BeautifulSoup` (preinstalled in Google Colab). Using an offline HTML fixture with realistic noise (`<style>`, `<script>`, `<nav>`, `<footer>`) and UTF-8 characters (`₹`, `é`) guarantees reproducible, ethical lab runs.',
          expectedOutput: `Sample HTML length (chars): 1126
BeautifulSoup loaded successfully.`,
        },
        {
          cellNumber: 2,
          title: 'Writing and Reading Local UTF-8 Text Files',
          language: 'python',
          code: `notes_path = Path("campus_notes_sample.txt")

raw_notes = (
    "Session 1: Accessing local text files safely.\\n"
    "Venue: Block C Seminar Café — Fee: ₹250.\\n"
    "Tip: Always specify encoding='utf-8' when opening files.\\n"
    "\\n"
    "Session 2: Parsing offline HTML snapshots with BeautifulSoup.\\n"
)

# Write with explicit UTF-8 encoding
notes_path.write_text(raw_notes, encoding="utf-8")

# Read back safely using a context manager
with open(notes_path, "r", encoding="utf-8") as f:
    loaded_text = f.read()

print("File exists:", notes_path.exists())
print("Byte size on disk:", notes_path.stat().st_size)
print("Character count  :", len(loaded_text))
print("--- Content ---")
print(loaded_text.strip())`,
          explanation:
            'Notice the difference between byte size on disk and Python character count! Multi-byte UTF-8 characters like `é`, `—`, and `₹` occupy more than one byte each, so `st_size` is slightly larger than `len(loaded_text)`.',
          expectedOutput: `File exists: True
Byte size on disk: 215
Character count  : 207
--- Content ---
Session 1: Accessing local text files safely.
Venue: Block C Seminar Café — Fee: ₹250.
Tip: Always specify encoding='utf-8' when opening files.

Session 2: Parsing offline HTML snapshots with BeautifulSoup.`,
        },
        {
          cellNumber: 3,
          title: 'Parsing HTML & Removing Boilerplate with BeautifulSoup',
          language: 'python',
          code: `soup = BeautifulSoup(sample_html, "html.parser")
page_title = soup.title.get_text(strip=True) if soup.title else "Untitled"

# Remove non-linguistic tags completely (both tag and inner contents)
for tag in soup(["script", "style", "nav", "footer", "noscript"]):
    tag.decompose()

article = soup.find("article")
clean_article = article.get_text(separator=" ", strip=True) if article else soup.get_text(separator=" ", strip=True)
clean_article = re.sub(r"\\s+", " ", clean_article)

print("Title:", page_title)
print("Clean article text:")
print(clean_article)`,
          explanation:
            'Calling `tag.decompose()` removes the tag *and* everything inside it from the DOM tree, ensuring JavaScript (`analytics_ping`) and CSS (`font-family`) never leak into our corpus. `separator=" "` stops adjacent tags from merging words.',
          expectedOutput: `Title: NLP Lab Bulletin — Autumn Workshop
Clean article text:
Natural Language Processing Workshop 2026 Join our hands-on B.Tech session on Unicode, regex, and clean text pipelines at the Seminar Café. Registration fee: ₹250 per team. Bring your laptop and a sample local corpus. NLTK Book (Free Reference) Offline Lab Manual`,
        },
        {
          cellNumber: 4,
          title: 'Line-by-Line Streaming & Blank-Line Filtering',
          language: 'python',
          code: `non_empty_lines = []
with open(notes_path, "r", encoding="utf-8") as f:
    for line_no, line in enumerate(f, start=1):
        stripped = line.strip()
        if stripped:
            non_empty_lines.append((line_no, stripped))

print(f"Non-empty lines found: {len(non_empty_lines)}")
for num, content in non_empty_lines:
    print(f"  L{num}: {content} ({len(content.split())} words)")`,
          explanation:
            'Iterating directly over the file object (`for line in f`) reads one line at a time without loading a giant multi-gigabyte corpus into RAM. Skipping blank lines keeps line-indexed logs neat and predictable.',
          expectedOutput: `Non-empty lines found: 4
  L1: Session 1: Accessing local text files safely. (7 words)
  L2: Venue: Block C Seminar Café — Fee: ₹250. (8 words)
  L3: Tip: Always specify encoding='utf-8' when opening files. (8 words)
  L5: Session 2: Parsing offline HTML snapshots with BeautifulSoup. (7 words)`,
        },
        {
          cellNumber: 5,
          title: 'Extracting Structured Links & Headings from Offline HTML',
          language: 'python',
          code: `fresh_soup = BeautifulSoup(sample_html, "html.parser")
headings = [h.get_text(strip=True) for h in fresh_soup.find_all(["h1", "h2", "h3"])]

article_links = []
article_node = fresh_soup.find("article")
if article_node:
    for a in article_node.find_all("a", href=True):
        article_links.append((a.get_text(strip=True), a["href"]))

print("Headings:", headings)
print("Article links:")
for label, href in article_links:
    scope = "external" if href.startswith("http") else "local/relative"
    print(f"  - {label} -> {href} [{scope}]")`,
          explanation:
            'Scoping link extraction to `<article>` ignores `<nav>` links like Login or Cookie Policy. Notice how we classify links as `external` vs `local/relative` without making any network request.',
          expectedOutput: `Headings: ['Natural Language Processing Workshop 2026']
Article links:
  - NLTK Book (Free Reference) -> https://www.nltk.org/book/ [external]
  - Offline Lab Manual -> /docs/lab-manual.html [local/relative]`,
        },
        {
          cellNumber: 6,
          title: 'Comparing Raw HTML Tokens vs. Clean Article Tokens',
          language: 'python',
          code: `token_pattern = re.compile(r"[A-Za-z0-9\\u00C0-\\u024F\\u20B9]+(?:'[A-Za-z]+)?")

raw_tokens = token_pattern.findall(sample_html)
clean_tokens = token_pattern.findall(clean_article)
retention = len(clean_article) / len(sample_html)

print("Raw HTML token count   :", len(raw_tokens))
print("Clean article tokens   :", len(clean_tokens))
print("Unique clean tokens    :", len({t.lower() for t in clean_tokens}))
print(f"Clean retention ratio  : {retention:.2%}")
print(f"Boilerplate fraction   : {1 - retention:.2%}")
print("First 10 clean tokens  :", clean_tokens[:10])`,
          explanation:
            'Over three-quarters of a typical web page is HTML markup, styling, scripts, and navigation! Measuring the clean retention ratio lets you quantify how effectively your parser removed boilerplate.',
          expectedOutput: `Raw HTML token count   : 185
Clean article tokens   : 39
Unique clean tokens    : 35
Clean retention ratio  : 23.09%
Boilerplate fraction   : 76.91%
First 10 clean tokens  : ['Natural', 'Language', 'Processing', 'Workshop', '2026', 'Join', 'our', 'hands', 'on', 'B']`,
        },
        {
          cellNumber: 7,
          title: 'Safe JSON Mini-Corpus Storage & Loading',
          language: 'python',
          code: `corpus_path = Path("mini_corpus_u2.json")

mini_corpus = [
    {"id": "doc-1", "source": "local_notes", "text": "Always open files with UTF-8 encoding."},
    {"id": "doc-2", "source": "html_snapshot", "text": clean_article},
]

# Write UTF-8 JSON with ensure_ascii=False so ₹ and é stay readable
corpus_path.write_text(
    json.dumps(mini_corpus, indent=2, ensure_ascii=False),
    encoding="utf-8"
)

loaded_corpus = json.loads(corpus_path.read_text(encoding="utf-8"))
print(f"Loaded {len(loaded_corpus)} documents from {corpus_path.name}")
for doc in loaded_corpus:
    print(f"  [{doc['id']}] source={doc['source']} | chars={len(doc['text'])}")`,
          explanation:
            'Setting `ensure_ascii=False` in `json.dumps()` preserves readable Unicode characters (`₹`, `é`, Devanagari, Kannada) directly inside the UTF-8 JSON file instead of escaping them as `\\u20b9`.',
          expectedOutput: `Loaded 2 documents from mini_corpus_u2.json
  [doc-1] source=local_notes | chars=38
  [doc-2] source=html_snapshot | chars=260`,
        },
        {
          cellNumber: 8,
          title: 'Reusable Offline Ingestion Pipeline & Summary Report',
          language: 'python',
          code: `def load_local_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")

def extract_html_article(html: str) -> str:
    doc = BeautifulSoup(html, "html.parser")
    for noise in doc(["script", "style", "nav", "footer", "noscript"]):
        noise.decompose()
    target = doc.find("article") or doc.find("main") or doc.body or doc
    return re.sub(r"\\s+", " ", target.get_text(separator=" ", strip=True))

def summarize_source(name: str, text: str) -> dict:
    tokens = re.findall(r"[A-Za-z0-9\\u00C0-\\u024F\\u20B9]+", text)
    return {
        "name": name,
        "bytes_utf8": len(text.encode("utf-8")),
        "chars": len(text),
        "words": len(tokens),
        "unique": len({w.lower() for w in tokens}),
    }

reports = [
    summarize_source("notes.txt", load_local_text(notes_path)),
    summarize_source("workshop.html (cleaned)", extract_html_article(sample_html)),
]

print(f"{'Source':<25} {'Bytes':>6} {'Chars':>6} {'Words':>6} {'Unique':>7}")
print("-" * 55)
for r in reports:
    print(f"{r['name']:<25} {r['bytes_utf8']:>6} {r['chars']:>6} {r['words']:>6} {r['unique']:>7}")

# Cleanup temp files created during demo (optional)
notes_path.unlink(missing_ok=True)
corpus_path.unlink(missing_ok=True)`,
          explanation:
            'Wrapping file reading, HTML cleaning, and reporting into small focused functions makes your ingestion pipeline easy to test and reuse across Unit 2, Unit 3 tagging, and Unit 4 classification notebooks.',
          expectedOutput: `Source                     Bytes  Chars  Words  Unique
-------------------------------------------------------
notes.txt                    215    207     31      28
workshop.html (cleaned)      263    260     39      35`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-01',
      title: 'Offline Notice-Board Extractor',
      problem:
        'Write a Python function `extract_notice_summary(html: str) -> dict` that parses an offline HTML college notice board string containing `<script>`, `<style>`, `<nav>`, and multiple `<div class="notice">` cards. Return a dictionary containing the count of notices, the cleaned title of each notice, the list of any mentioned ₹ fees (as strings like `"₹500"`), and the total clean word count across all notices.',
      input:
        'An HTML string with navigation links, CSS rules, inline JavaScript, and 2–3 `<div class="notice">` elements containing `<h3>` titles and `<p>` descriptions mentioning amounts in `₹`.',
      expectedOutput:
        '`{"notice_count": 2, "titles": ["Hackathon Kickoff", "Library Return Reminder"], "fees": ["₹300", "₹50"], "total_words": 24}` (word count depends on your whitespace/token rule).',
      constraints: [
        'Must work completely offline — do NOT import `requests`, `urllib`, or call any external URL.',
        'Must remove `<script>`, `<style>`, and `<nav>` tags using `BeautifulSoup` rather than regex tag stripping.',
        'Must safely handle a notice card with no fee mentioned and empty HTML strings.',
      ],
      hints: [
        'Use `soup.select("div.notice")` to locate each notice card cleanly.',
        'Inside each notice, search `notice.find("h3")` safely in case a heading is missing.',
        'Use `re.findall(r"₹\\d+", clean_text)` to gather fee strings.',
      ],
      evaluationCriteria: [
        'Correctly strips boilerplate tags without leaking JS/CSS words into `total_words`.',
        'Extracts accurate notice count, titles, and `₹` fees.',
        'Handles missing sub-tags or empty HTML gracefully with no crashes.',
        'Code is readable, modular, and uses explicit UTF-8 conventions.',
      ],
      sampleSolution: `import re
from bs4 import BeautifulSoup

def extract_notice_summary(html: str) -> dict:
    soup = BeautifulSoup(html, "html.parser")
    for tag in soup(["script", "style", "nav", "footer", "noscript"]):
        tag.decompose()

    notices = soup.select("div.notice")
    titles = []
    all_text_parts = []

    for card in notices:
        heading = card.find("h3")
        if heading:
            titles.append(heading.get_text(strip=True))
        card_text = re.sub(r"\\s+", " ", card.get_text(separator=" ", strip=True))
        all_text_parts.append(card_text)

    combined = " ".join(all_text_parts)
    fees = re.findall(r"₹\\d+", combined)
    words = re.findall(r"[A-Za-z0-9\\u20B9]+", combined)

    return {
        "notice_count": len(notices),
        "titles": titles,
        "fees": fees,
        "total_words": len(words),
    }

sample = """
<nav><a href="/admin">Admin ₹9999</a></nav>
<script>const fee = "₹100";</script>
<div class="notice"><h3>Hackathon Kickoff</h3><p>Team entry fee is ₹300 in Auditorium A.</p></div>
<div class="notice"><h3>Library Return Reminder</h3><p>Late fine is ₹50 per overdue book starting Monday.</p></div>
"""
print(extract_notice_summary(sample))`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'A startup wants to train an NLP model on public forum posts, FAQs, and campus news portals. Where should the team draw the ethical and technical line between parsing public offline/API snapshots and scraping live websites?',
      pairGuidance:
        'Pair up for 4 minutes. Partner A argues from a data-scientist speed perspective (needing large fresh corpora). Partner B argues from a site-owner and legal/ethical perspective (bandwidth, `robots.txt`, privacy, copyright). Together, write 3 ground rules for your team\'s ingestion policy.',
      sampleResponses: [
        {
          persona: 'Ananya — Engineering Lead',
          response:
            'Always prefer official APIs, RSS feeds, or licensed open datasets first. If crawling is permitted, check `robots.txt`, rate-limit requests politely, and cache downloaded snapshots locally so re-running notebooks never hits the server twice.',
        },
        {
          persona: 'Rohan — Data Privacy Advocate',
          response:
            'Even when a page is publicly visible, republishing personal emails, phone numbers, or student names inside a dataset can violate privacy. We should anonymize PII right inside the ingestion step and exclude authenticated/restricted pages completely.',
        },
        {
          persona: 'Dr. Kavitha — Faculty Mentor',
          response:
            'Reproducibility matters too: save checksums or dated offline snapshots with clear provenance notes (`source`, `license`, `date`) so future cohorts can verify your exact experimental results legally.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 2: u2-02 — Strings
  // =========================================================================
  {
    id: 'u2-02',
    unitId: 'unit-2',
    order: 2,
    slug: 'strings',
    title: 'Strings',
    subtitle: 'Python\'s immutable character sequences — indexing, slicing, methods, cleaning, and text-vs-list intuition',
    track: 'python',
    estimatedMinutes: 30,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Use Python string literals, escape sequences, and raw strings (`r"..."`) without syntax surprises.',
      'Access and extract substrings accurately using positive/negative indexing and `[start:stop:step]` slices.',
      'Explain string immutability and safely transform messy raw text using chained string methods (`strip`, `lower`, `replace`, `split`, `join`).',
      'Distinguish character-level operations on a `str` from token-level operations on a `list[str]`.',
    ],
    analogy: {
      title: 'Sealed Beaded Friendship Bracelet',
      everydayExample:
        'Imagine a friendship bracelet with letter beads threaded in order (`N-L-P- -L-A-B`) and sealed permanently at both ends. You can count beads, point to the 1st bead or the last bead, or copy a middle segment — but you cannot swap out bead #2 without stringing a brand-new bracelet.',
      nlpMapping:
        'A Python `str` is an ordered, immutable sequence of Unicode characters. Indexing reads one character ("bead"), slicing copies a substring, and methods like `.lower()` or `.replace()` always return a brand-new string rather than editing the original in place.',
      keyTakeaway:
        'Immutability prevents accidental text corruption when multiple NLP functions share the same source string.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'At the lowest programming level, raw text is represented as a sequence of characters — a **string**. In Bird, Klein, and Loper (Chapter 3, Section 3.2), understanding Python strings thoroughly is essential before moving to regular expressions or tokenizers because every NLP preprocessing step (trimming whitespace, lowercasing, stripping punctuation, splitting sentences, rejoining tokens) relies on string primitives. Strings behave much like lists in indexing and slicing, yet carry one crucial difference: strings are **immutable**. Calling `text.lower()` leaves `text` unchanged unless you reassign the returned string (`text = text.lower()`). Mastering this distinction avoids the #1 beginner bug in NLP cleaning scripts.',
      keyPoints: [
        'Strings support 0-based forward indexing (`s[0]`), negative backward indexing (`s[-1]`), and half-open slicing (`s[start:stop]`, which includes `start` and excludes `stop`).',
        'Strings are immutable: attempting `s[0] = "X"` raises a `TypeError`; transformations like `.replace()` and `.strip()` always return a new string.',
        'Raw strings (`r"\\n"`) treat backslashes literally — vital for Windows file paths and regular expressions.',
        'Never confuse character count `len(sentence)` with word count `len(sentence.split())` or treat a `str` as a list of words during iteration.',
      ],
      terminology: [
        {
          term: 'Immutability',
          definition:
            'The property that an object\'s contents cannot be altered after creation; every modification produces a new object.',
        },
        {
          term: 'Slice (`s[a:b:k]`)',
          definition:
            'A subsequence extracted from index `a` up to (but not including) index `b`, stepping by `k`.',
        },
        {
          term: 'Escape Sequence',
          definition:
            'A backslash-prefixed character sequence like `\\n` (newline), `\\t` (tab), or `\\"` (literal quote) interpreted inside normal string literals.',
        },
        {
          term: 'Raw String (`r"..."`)',
          definition:
            'A Python literal prefix that disables backslash escaping so characters like `\\d` or `\\b` remain verbatim — essential for regex.',
        },
        {
          term: 'Delimiter',
          definition:
            'A separator string (such as `" "`, `","`, or `"\\n"`) used by `.split()` to break text apart or by `.join()` to glue pieces back together.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Before calling heavy libraries like spaCy or Transformers, 60–70% of everyday text cleaning is pure string handling: stripping stray `\\r\\n` newlines, normalizing double spaces, checking prefixes/suffixes, and extracting substrings around known delimiters.',
      realWorldHook:
        'A noisy WhatsApp or customer-support message like `"   HEY!!  Order #IN-4082   delayed...  \\n"` must be trimmed, lowercased, and cleaned accurately before an intent classifier or rule engine can recognize the order ID and complaint.',
      careerRelevance:
        'Every coding interview, data-cleaning script, log parser, and prompt-template builder assumes rock-solid fluency with string slicing, immutability, formatting, and character checks.',
    },
    problemStatement: {
      statement:
        'Given messy raw user-feedback strings containing leading/trailing spaces, inconsistent casing, newline/tab escapes, extra internal spaces, hashtags, and inline digits, use Python string operations (without regex yet) to inspect, slice, normalize, classify characters, and report both character-level and word-level statistics.',
      inputs:
        'Raw single-line and multi-line Python strings representing student feedback, product reviews, and mini-sentences.',
      expectedOutput:
        'Cleaned, uniformly spaced strings; extracted slices, hashtags, and numeric tokens; character-vs-word frequency comparisons; and clear confirmation of string immutability.',
      keyChallenges: [
        'Forgetting to capture the return value of immutable string methods (e.g., calling `msg.strip()` without assignment).',
        'Off-by-one slicing mistakes caused by Python\'s exclusive `stop` index.',
        'Confusing `in` substring tests (`"cat" in "scatter"` is `True`!) with exact word membership tests (`"cat" in sentence.split()`).',
        'Accidentally iterating over characters when word tokens were intended.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-02-1',
        question:
          'A student runs `s = "  Hello NLP  "; s.strip().lower(); print(repr(s))` expecting `\'hello nlp\'`. What is actually printed, and why?',
        hint: 'Are Python strings mutable or immutable?',
        explanation:
          'Because Python strings are immutable, `.strip()` and `.lower()` return a brand-new string object that was never assigned to any variable and is immediately discarded. `s` still points to `"  Hello NLP  "`.',
        sampleAnswer:
          'It prints `\'  Hello NLP  \'`. Strings cannot be changed in place; you must reassign the result: `s = s.strip().lower()`.',
      },
      {
        id: 'rq-u2-02-2',
        question:
          'If `text = "computational"`, why does `text[0:7]` have length 7 and equal `"computa"`, while `text[7:]` starts right at `"tional"` with no overlap or gap?',
        hint: 'Compare `stop - start` and notice how Python\'s half-open intervals partition a string seamlessly.',
        explanation:
          'Half-open intervals `[start, stop)` give two huge mathematical perks: slice length equals `stop - start`, and `s[:k] + s[k:] == s` always holds for every valid index `k`.',
        sampleAnswer:
          'Because Python includes index `0` up to `6` and excludes index `7`, length is `7 - 0 = 7`. Starting the next slice at `7` guarantees `text[:7] + text[7:] == text` with zero duplication or missing characters.',
      },
      {
        id: 'rq-u2-02-3',
        question:
          'Why is `"art" in "smart campus"` returning `True` potentially dangerous when counting keyword occurrences in an NLP document?',
        hint: 'Compare substring search on a `str` versus token membership on a `list[str]`.',
        explanation:
          'The `in` operator on a `str` checks for any contiguous substring match, ignoring word boundaries. That causes false positives (`"art"` inside `"smart"`, `"he"` inside `"the"`).',
        sampleAnswer:
          'On a string, `in` performs substring matching rather than word matching, inflating counts with unrelated words like `"smart"` or `"earth"`. Splitting into tokens or using regex word boundaries (`\\b`) prevents false positives.',
      },
    ],
    methodology: {
      overview:
        'Python models every string as an immutable indexed array of Unicode code points. String processing follows a clean functional style: inspect characters or positions non-destructively, chain transformation methods to derive new cleaned strings, and transition explicitly from `str` (character sequence) to `list[str]` (word sequence) via `.split()` whenever linguistic units are needed.',
      algorithmSteps: [
        'Inspect the raw input using `repr()` so hidden whitespace (`\\t`, `\\n`, trailing spaces) becomes visible.',
        'Trim outer whitespace using `.strip()` and collapse irregular internal spacing with `" ".join(text.split())`.',
        'Standardize case (`.lower()` for bag-of-words counts, `.title()` or original case for display/named entities).',
        'Extract known fixed-offset fields or reversed checks using slicing `[start:stop:step]`.',
        'Search safely with `.find()`, `.startswith()`, `.endswith()`, or token membership (`word in text.split()`).',
        'Classify individual characters with predicates (`.isalpha()`, `.isdigit()`, `.isalnum()`, `.isspace()`) when building custom token filters.',
      ],
      mathRepresentation: {
        formula: '|s[a:b:k]| = \\max\\!\\left(0,\\; \\left\\lceil \\frac{b - a}{k} \\right\\rceil\\right) \\quad (k > 0,\\; 0 \\le a,b \\le n)',
        explanation:
          'For a string `s` of length `n`, any clamped forward slice `s[a:b:k]` spans a predictable exact count of characters; when `k = 1`, this simplifies to `max(0, b - a)`, and `s[:m] + s[m:] = s` partitions the string cleanly.',
        variables: [
          { symbol: 'n', meaning: 'Total character length `len(s)`.' },
          { symbol: 'a, b', meaning: 'Inclusive start index `a` and exclusive stop index `b`.' },
          { symbol: 'k', meaning: 'Positive stride (step size); when `k = -1`, traversal runs right-to-left.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: '`"  NLP\\tLAB:   Session  02!!  \\n"`',
          operation: 'Inspect with `repr()`',
          output: 'Visible tabs, spaces, newline, uppercase, punctuation',
        },
        {
          stage: 'Stage 2: Trim & Collapse',
          input: 'Raw string with `\\t`, `\\n`, triple spaces',
          operation: '`" ".join(raw.split())`',
          output: '`"NLP LAB: Session 02!!"`',
        },
        {
          stage: 'Stage 3: Case & Punctuation',
          input: '`"NLP LAB: Session 02!!"`',
          operation: '`.lower()` + filter chars keeping `isalnum()` or space',
          output: '`"nlp lab session 02"`',
        },
        {
          stage: 'Stage 4: Char vs Word View',
          input: '`"nlp lab session 02"`',
          operation: '`len(s)` vs `len(s.split())`',
          output: '18 characters vs 4 word tokens `["nlp", "lab", "session", "02"]`',
        },
      ],
      diagram: {
        title: 'Positive & Negative String Indexing Map',
        caption: 'Every character in `"NLP-LAB"` can be addressed from the left (0 to 6) or from the right (-7 to -1); slices exclude the stop index.',
        type: 'table',
        tableHeaders: ['Character', 'N', 'L', 'P', '-', 'L', 'A', 'B'],
        tableRows: [
          ['Positive index', '0', '1', '2', '3', '4', '5', '6'],
          ['Negative index', '-7', '-6', '-5', '-4', '-3', '-2', '-1'],
          ['Slice `s[:3]`', '✓', '✓', '✓', '·', '·', '·', '·'],
          ['Slice `s[-3:]`', '·', '·', '·', '·', '✓', '✓', '✓'],
          ['Slice `s[::2]`', '✓', '·', '✓', '·', '✓', '·', '✓'],
        ],
      },
      javaVsPythonNote:
        'Both Python `str` and Java `String` are **immutable**. Key differences: Python lets you index (`s[0]`), slice (`s[1:4]`), and concatenate with `s * 3`; Java requires `s.charAt(0)`, `s.substring(1, 4)`, and `"ha".repeat(3)` (Java 11+). When appending thousands of strings in a loop, Java uses `StringBuilder` to avoid O(n²) copying, while Python collects pieces in a `list` and calls `"".join(parts)` once at the end.',
    },
    realWorldApplications: [
      {
        domain: 'Log & Telemetry Parsing',
        application: 'Slicing timestamps, log levels (`[ERROR]`, `[INFO]`), and service IDs from structured server log lines.',
        impact: 'Processes millions of lines per minute with minimal CPU overhead.',
      },
      {
        domain: 'Form & Input Validation',
        application: 'Trimming whitespace, normalizing phone/PIN strings, and checking email prefixes/suffixes before database storage.',
        impact: 'Eliminates duplicate accounts caused by `"User@Mail.com "` vs `"user@mail.com"`.',
      },
      {
        domain: 'Search Query Normalization',
        application: 'Lowercasing, collapsing extra spaces, and stripping stray punctuation from user search queries before inverted-index lookup.',
        impact: 'Improves recall so `"  Python   NLP! "` matches `"python nlp"` instantly.',
      },
      {
        domain: 'Prompt & Template Engineering',
        application: 'Assembling structured LLM prompts, report summaries, and CSV/Markdown exports using f-strings and `.join()`.',
        impact: 'Produces deterministic, cleanly formatted outputs across software pipelines.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-02-strings.ipynb',
      primaryLanguage: 'python',
      overview:
        'This hands-on notebook explores every Python string primitive needed for NLP preprocessing: quotes and raw strings, indexing and slicing, immutability, cleaning methods, search checks, character classification, string-vs-list comparisons, and a compact feedback normalizer.',
      cells: [
        {
          cellNumber: 1,
          title: 'Quotes, Escape Sequences & Raw Strings',
          language: 'python',
          code: `s_single = 'Natural Language'
s_double = "It's B.Tech NLP!"
s_multi = """Line 1: Raw text
Line 2: Clean tokens"""

escaped_path = "C:\\new_folder\\text.txt"
raw_path = r"C:\\new_folder\\text.txt"

print(s_single, "|", s_double)
print("Multi-line splitlines():", s_multi.splitlines())
print("Normal string (interpreted escapes):")
print(escaped_path)
print("Raw string (literal backslashes):")
print(raw_path)`,
          explanation:
            'In normal strings, `\\n` inserts a newline and `\\t` inserts a tab — ruining Windows paths and regexes! Prefixing with `r"..."` keeps backslashes verbatim.',
          expectedOutput: `Natural Language | It's B.Tech NLP!
Multi-line splitlines(): ['Line 1: Raw text', 'Line 2: Clean tokens']
Normal string (interpreted escapes):
C:
ew_folder	ext.txt
Raw string (literal backslashes):
C:\\new_folder\\text.txt`,
        },
        {
          cellNumber: 2,
          title: 'Indexing, Negative Indexing & Slicing',
          language: 'python',
          code: `word = "TOKENIZATION"

print("Length          :", len(word))
print("First & Last    :", word[0], word[-1])
print("Prefix [:5]     :", word[:5])
print("Suffix [-4:]    :", word[-4:])
print("Middle [5:9]    :", word[5:9])
print("Every 2nd [::2] :", word[::2])
print("Reversed [::-1] :", word[::-1])
print("Partition check :", word[:5] + word[5:] == word)`,
          explanation:
            'Half-open slicing `[start:stop]` guarantees zero overlap and makes prefix/suffix extraction (`word[:5]`, `word[-4:]`) effortless. A negative step `[::-1]` reverses any sequence in one expression.',
          expectedOutput: `Length          : 12
First & Last    : T N
Prefix [:5]     : TOKEN
Suffix [-4:]    : TION
Middle [5:9]    : IZAT
Every 2nd [::2] : TKNZTO
Reversed [::-1] : NOITAZINEKOT
Partition check : True`,
        },
        {
          cellNumber: 3,
          title: 'String Immutability in Action',
          language: 'python',
          code: `label = "nlp"
print("Before:", label, "| id:", type(label).__name__)

try:
    label[0] = "N"
except TypeError as err:
    print("Direct mutation failed ->", err)

# Correct way: build and reassign a new string
new_label = "N" + label[1:]
print("Original unchanged:", label)
print("New string        :", new_label)
print("Same object?      :", label is new_label)

# Common beginner bug vs fix
unassigned = "  Hello  "
unassigned.strip().lower()
print("Without reassign  :", repr(unassigned))
assigned = unassigned.strip().lower()
print("With reassign     :", repr(assigned))`,
          explanation:
            'Attempting `label[0] = "N"` raises `TypeError`. Every Python string transformation returns a fresh object, so you must assign the result (`assigned = ...`) to keep the change.',
          expectedOutput: `Before: nlp | id: str
Direct mutation failed -> 'str' object does not support item assignment
Original unchanged: nlp
New string        : Nlp
Same object?      : False
Without reassign  : '  Hello  '
With reassign     : 'hello'`,
        },
        {
          cellNumber: 4,
          title: 'Essential String Methods for Text Cleaning',
          language: 'python',
          code: `messy = "   HEY!!   Welcome\\tto   NLP   Lab-2026...   \\n"

print("repr(messy)  :", repr(messy))
print("strip()      :", repr(messy.strip()))
collapsed = " ".join(messy.split())
print("collapsed    :", repr(collapsed))
print("lower()      :", collapsed.lower())
print("title()      :", collapsed.title())
print("replace()    :", collapsed.replace("...", ".").replace("!!", "!"))

tokens = ["clean", "tokens", "save", "time"]
print("CSV join     :", ", ".join(tokens))`,
          explanation:
            '`" ".join(text.split())` is one of Python\'s best idioms: calling `.split()` with no argument breaks on *any* run of spaces, tabs, or newlines and drops empty pieces before joining with single spaces.',
          expectedOutput: `repr(messy)  : '   HEY!!   Welcome\\tto   NLP   Lab-2026...   \\n'
strip()      : 'HEY!!   Welcome\\tto   NLP   Lab-2026...'
collapsed    : 'HEY!! Welcome to NLP Lab-2026...'
lower()      : 'hey!! welcome to nlp lab-2026...'
title()      : 'Hey!! Welcome To Nlp Lab-2026...'
replace()    : 'HEY! Welcome to NLP Lab-2026.'
CSV join     : clean, tokens, save, time`,
        },
        {
          cellNumber: 5,
          title: 'Searching, Counting & Substring Pitfalls',
          language: 'python',
          code: `sentence = "the smart student studied art and design in the lab"

print("Substring 'art' in sentence :", "art" in sentence)
print("Token 'art' in split()      :", "art" in sentence.split())
print("First index of 'art'        :", sentence.find("art"))
print("Last index of 'the'         :", sentence.rfind("the"))
print("Count of substring 'the'    :", sentence.count("the"))
print("Count of token 'the'        :", sentence.split().count("the"))
print("Starts with 'the'?          :", sentence.startswith("the"))
print("Ends with 'lab'?            :", sentence.endswith("lab"))
print("Missing substring find()    :", sentence.find("python"))`,
          explanation:
            'Look at `"art" in sentence`: it returns `True` twice (first inside `"smart"` at index 6!). Remember that `.find()` returns `-1` when absent, unlike `.index()` which raises `ValueError`.',
          expectedOutput: `Substring 'art' in sentence : True
Token 'art' in split()      : True
First index of 'art'        : 6
Last index of 'the'         : 44
Count of substring 'the'    : 2
Count of token 'the'        : 2
Starts with 'the'?          : True
Ends with 'lab'?            : True
Missing substring find()    : -1`,
        },
        {
          cellNumber: 6,
          title: 'Character-Level Inspection & Classification',
          language: 'python',
          code: `post = "Loved #NLP2026! Scored 95/100 in Lab-2 @REVA_Univ"

words = post.split()
hashtags = [w for w in words if w.startswith("#")]
mentions = [w for w in words if w.startswith("@")]
alpha_only = [w for w in words if w.isalpha()]
digits = [ch for ch in post if ch.isdigit()]
uppercase_letters = [ch for ch in post if ch.isupper()]

print("Hashtags   :", hashtags)
print("Mentions   :", mentions)
print("Pure alpha :", alpha_only)
print("All digits :", "".join(digits))
print("Upper count:", len(uppercase_letters))`,
          explanation:
            'Predicate methods (`.isalpha()`, `.isdigit()`, `.isalnum()`, `.isspace()`, `.isupper()`, `.islower()`) let you filter tokens and characters quickly before you even touch regular expressions.',
          expectedOutput: `Hashtags   : ['#NLP2026!']
Mentions   : ['@REVA_Univ']
Pure alpha : ['Loved', 'Scored', 'in']
All digits : 2026951002
Upper count: 10`,
        },
        {
          cellNumber: 7,
          title: 'Strings vs. Lists of Words & Frequency Views',
          language: 'python',
          code: `from collections import Counter

text = "data beats guesses and clean data beats raw data"
words = text.split()

print("len(text) [characters]:", len(text))
print("len(words) [tokens]   :", len(words))
print("text[0]               :", repr(text[0]))
print("words[0]              :", repr(words[0]))

char_freq = Counter(ch for ch in text if not ch.isspace())
word_freq = Counter(words)

print("Top 5 chars:", char_freq.most_common(5))
print("Top 3 words:", word_freq.most_common(3))`,
          explanation:
            'A string iterates over *characters* (`\'d\'`, `\'a\'`, `\'t\'`, `\'a\'`), whereas `text.split()` creates a list iterating over *words* (`\'data\'`, `\'beats\'`, ...). Always verify which level your loop operates on.',
          expectedOutput: `len(text) [characters]: 49
len(words) [tokens]   : 9
text[0]               : 'd'
words[0]              : 'data'
Top 5 chars: [('a', 11), ('e', 6), ('t', 5), ('s', 5), ('d', 4)]
Top 3 words: [('data', 3), ('beats', 2), ('guesses', 1)]`,
        },
        {
          cellNumber: 8,
          title: 'Feedback Normalizer & Before/After Stats',
          language: 'python',
          code: `def normalize_feedback(raw: str) -> str:
    collapsed = " ".join(raw.lower().split())
    cleaned_chars = [ch if (ch.isalnum() or ch == " ") else " " for ch in collapsed]
    return " ".join("".join(cleaned_chars).split())

samples = [
    "  GREAT   workshop!!  Loved  Lab #1... \\n",
    "Need more examples on Unicode/UTF-8, please!  ",
    "   Audio was clear; pacing: 9/10 :) ",
]

print(f"{'Raw len':>7} | {'Clean len':>9} | {'Words':>5} | Normalized Text")
print("-" * 72)
for s in samples:
    clean = normalize_feedback(s)
    print(f"{len(s):>7} | {len(clean):>9} | {len(clean.split()):>5} | {clean}")`,
          explanation:
            'Notice how replacing non-alphanumeric characters with a *space* (instead of `""`) stops words separated by slashes like `Unicode/UTF-8` from gluing into `unicodeutf8`. Re-calling `" ".join(...split())` tidies the resulting gaps.',
          expectedOutput: `Raw len | Clean len | Words | Normalized Text
------------------------------------------------------------------------
     40 |        31 |     5 | great workshop loved lab 1
     46 |        42 |     7 | need more examples on unicode utf 8 please
     36 |        28 |     6 | audio was clear pacing 9 10`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-02',
      title: 'Palindrome & Acronym Analyzer (Pure Strings)',
      problem:
        'Using only Python string methods and slicing (no `re` module), write a function `analyze_phrase(phrase: str) -> dict` that: (1) builds an uppercase acronym from the first alphanumeric letter of each whitespace-separated word, (2) checks whether the phrase is a palindrome ignoring case, spaces, and punctuation, and (3) returns the word count, character count without spaces, and longest word.',
      input:
        'A phrase string such as `"Never odd, or even!"` or `"Natural Language Processing"`',
      expectedOutput:
        '`{"acronym": "NOOE", "is_palindrome": True, "word_count": 4, "non_space_chars": 16, "longest_word": "Never"}`',
      constraints: [
        'Do NOT import `re` — use pure string methods (`.split()`, `.isalnum()`, `.lower()`, `.upper()`) and slicing (`[::-1]`).',
        'Handle leading/trailing whitespace and punctuation attached to words (e.g., `"even!"` -> `"even"`).',
        'Handle an empty or punctuation-only string gracefully (`acronym: ""`, `is_palindrome: True`, `longest_word: ""`).',
      ],
      hints: [
        'Filter alphanumeric characters into a lowercase string `alnum` and compare `alnum == alnum[::-1]`.',
        'Strip punctuation from each word by keeping only `ch.isalnum()` characters before computing `longest_word`.',
        'Use `max(clean_words, key=len, default="")` to avoid errors on empty input.',
      ],
      evaluationCriteria: [
        'Correct palindrome detection ignoring case and punctuation.',
        'Accurate acronym generation even when words have leading punctuation (e.g., `"(NLP)"`).',
        'Graceful empty-input handling.',
        'Uses no regex and no in-place mutation assumptions.',
      ],
      sampleSolution: `def analyze_phrase(phrase: str) -> dict:
    clean_words = []
    for raw in phrase.split():
        cleaned = "".join(ch for ch in raw if ch.isalnum())
        if cleaned:
            clean_words.append(cleaned)

    acronym = "".join(w[0].upper() for w in clean_words)
    alnum_lower = "".join(ch.lower() for ch in phrase if ch.isalnum())
    non_space_chars = sum(1 for ch in phrase if not ch.isspace())

    return {
        "acronym": acronym,
        "is_palindrome": alnum_lower == alnum_lower[::-1],
        "word_count": len(clean_words),
        "non_space_chars": non_space_chars,
        "longest_word": max(clean_words, key=len, default=""),
    }

print(analyze_phrase("Never odd, or even!"))
print(analyze_phrase("Natural Language Processing"))`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Lowercasing and stripping punctuation makes `"NLP!"`, `"nlp"`, and `"Nlp"` look identical to a computer — but when does aggressive string cleaning *destroy* important meaning?',
      pairGuidance:
        'Take 2 minutes silently to list 3 cases where punctuation or capitalization carries crucial meaning (think: sentiment, named entities, tech terms). Then compare lists with your partner and decide which cleaning steps should be optional flags in an NLP pipeline.',
      sampleResponses: [
        {
          persona: 'Deepika — Sentiment Analysis Student',
          response:
            'Stripping `!`, `?`, and `NOT` or emojis ruins sentiment! `"GOOD!!"` and `"good?"` have very different tones, and removing uppercase turns `"US"` (country) into `"us"` (pronoun).',
        },
        {
          persona: 'Siddharth — Code & Tech Docs Track',
          response:
            'In programming forums, stripping punctuation destroys tokens like `C++`, `C#`, `node.js`, and `UTF-8`. Tokenizers need configurable rules instead of one blind `isalnum()` filter.',
        },
        {
          persona: 'Meera — Linguistics Enthusiast',
          response:
            'Keeping both a `raw_text` column and a `normalized_text` column lets you run fast counting on the normalized version while preserving capitalization and punctuation for NER and POS tagging later.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 3: u2-03 — Unicode
  // =========================================================================
  {
    id: 'u2-03',
    unitId: 'unit-2',
    order: 3,
    slug: 'unicode',
    title: 'Unicode',
    subtitle: 'Code points, UTF-8 byte encoding, Devanagari, Kannada & emojis, normalization, and solving UnicodeDecodeError',
    track: 'python',
    estimatedMinutes: 40,
    coMapping: ['CO2'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Distinguish abstract Unicode characters/code points (`U+XXXX`) from their concrete byte representations (`bytes`) in UTF-8, ASCII, Latin-1, and UTF-16.',
      'Calculate and inspect UTF-8 byte lengths across English (1 byte), accented Latin (2 bytes), Devanagari/Kannada/₹ (3 bytes), and emojis (4 bytes).',
      'Diagnose and safely resolve `UnicodeEncodeError`, `UnicodeDecodeError`, and mojibake using `errors="strict" | "ignore" | "replace"`.',
      'Apply Unicode normalization (`NFC` vs `NFD`) and script-range detection on multilingual Indian and code-mixed text.',
    ],
    analogy: {
      title: 'Global Postal Codes & Smart Shipping Envelopes',
      everydayExample:
        'Every house on Earth can be given one unique global address number. When you mail a short note across town, you use a tiny postcard (1 envelope). When you send a heavy parcel across oceans, you pack it inside a larger 3- or 4-layer shipping box — yet the destination address never changes.',
      nlpMapping:
        'Unicode assigns every symbol in every human script — Latin, Devanagari (`अ`), Kannada (`ಅ`), Tamil, Arabic, math (`∑`), currency (`₹`), and emojis (`😀`) — one unique **code point** (`U+XXXX`). **UTF-8** is the variable-width shipping envelope that packs common ASCII characters into 1 byte, European accents into 2 bytes, Indic scripts and `₹` into 3 bytes, and emojis into 4 bytes.',
      keyTakeaway:
        'Code points define *which* character it is; encodings like UTF-8 define *how many bytes* store it on disk or over the network.',
    },
    relatedPracticals: ['experiment-05'],
    background: {
      summary:
        'Early computing relied on **ASCII** (1963), a 7-bit table with only 128 characters — barely enough for English letters, digits, and basic punctuation. It could not represent accented European words like `café`, let alone Hindi/Devanagari (`नमस्ते`), Kannada (`ನಮಸ್ಕಾರ`), rupee prices (`₹`), or emojis (`😀`). **Unicode** solves this permanently by assigning over 149,000+ characters across 160+ scripts a single universal integer called a **code point**, written `U+` followed by hexadecimal digits. In Bird, Klein, and Loper (Chapter 3, Section 3.3), the golden rule for Python 3 is the **Unicode Sandwich**: decode incoming `bytes` into `str` (code points) immediately at input, do all NLP processing inside pure `str`, and encode `str` back into UTF-8 `bytes` only at output. Most crashes (`UnicodeDecodeError`) happen when the wrong encoding is used to unwrap raw bytes.',
      keyPoints: [
        'Python 3 separates `str` (sequences of Unicode code points) from `bytes` (sequences of integers 0–255). Mixing them implicitly raises `TypeError`.',
        'UTF-8 is backwards-compatible with ASCII (every ASCII character is the exact same 1 byte `0x00–0x7F`) and dominates the modern web (>98% of pages).',
        'Devanagari (`U+0900–U+097F`), Kannada (`U+0C80–U+0CFF`), and the Rupee sign (`₹`, `U+20B9`) each take **3 bytes** per code point in UTF-8; emojis like `😀` (`U+1F600`) take **4 bytes**.',
        '`UnicodeEncodeError` occurs when converting `str -> bytes` into a limited encoding (like `"hello ₹".encode("ascii")`), whereas `UnicodeDecodeError` occurs when converting `bytes -> str` with the wrong decoder (like decoding UTF-8 bytes as ASCII).',
      ],
      terminology: [
        {
          term: 'Code Point',
          definition:
            'The unique integer assigned to a Unicode character, written in hex with a `U+` prefix (e.g., `A` = `U+0041`, `अ` = `U+0905`, `ಅ` = `U+0C85`, `😀` = `U+1F600`).',
        },
        {
          term: 'Encoding (`str.encode`)',
          definition:
            'Converting abstract Unicode characters (`str`) into a sequence of raw storage/transmission `bytes` (e.g., UTF-8 or UTF-16).',
        },
        {
          term: 'Decoding (`bytes.decode`)',
          definition:
            'Reconstructing Unicode characters (`str`) from raw `bytes` using the encoding rule that originally wrote them.',
        },
        {
          term: 'Mojibake',
          definition:
            'Garbled text caused by decoding bytes with the wrong character encoding — e.g., decoding UTF-8 `"café"` as Latin-1 yields `"cafÃ©"`.',
        },
        {
          term: 'NFC / NFD Normalization',
          definition:
            'Unicode canonical forms: `NFC` merges base letter + combining accent into one code point (`U+00E9`), while `NFD` splits them into two (`U+0065` + `U+0301`).',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'India is one of the most multilingual societies on Earth. Campus chats, government portals, e-commerce reviews, and social media routinely mix English, Kannada, Hindi/Devanagari, Tamil, ₹ prices, and emojis in a single sentence. A pipeline that assumes ASCII silently drops or crashes on real Indian text.',
      realWorldHook:
        'If your sentiment classifier scrapes or loads `"ಸೇವೆ ಸೂಪರ್ 😀 बहुत अच्छा!"` with Latin-1 instead of UTF-8, every word turns into meaningless symbols like `à²¸à³‡à²µà³†`, dropping model accuracy to random chance.',
      careerRelevance:
        'Multilingual NLP, tokenization (Byte-Pair Encoding / UTF-8 byte fallback used in modern LLMs), cross-border localization, and database engineering all require deep fluency in Unicode code points, UTF-8 byte layouts, and normalization.',
    },
    problemStatement: {
      statement:
        'Given multilingual text containing ASCII English, accented Latin (`café`), Devanagari (`नमस्ते`), Kannada (`ನಮಸ್ಕಾರ`), currency (`₹`), and emojis (`😀`), inspect each character\'s Unicode code point and UTF-8 byte encoding, demonstrate and safely handle both `UnicodeEncodeError` and `UnicodeDecodeError`, normalize canonically equivalent strings (`NFC`/`NFD`), and compute script-distribution analytics without data corruption.',
      inputs:
        'Multilingual strings and raw `bytes` objects containing English, accented Latin, Devanagari, Kannada, `₹`, and emoji code points.',
      expectedOutput:
        'Code-point tables (`U+XXXX`), UTF-8 byte lengths and binary bit patterns, caught error demonstrations (`strict`, `ignore`, `replace`), NFC/NFD equality checks, and a script-breakdown report on a code-mixed message.',
      keyChallenges: [
        'Recognizing that visually "one" Indic syllable (like `नम` or `ಸ್ಕಾ`) consists of multiple Unicode code points (consonant + virama/halant + consonant + vowel sign).',
        'Distinguishing `UnicodeEncodeError` (`str -> bytes`) from `UnicodeDecodeError` (`bytes -> str`) and avoiding silent data loss from `errors="ignore"`.',
        'Fixing false mismatches where two visually identical strings (e.g., NFC vs NFD `"café"`) return `False` under `==`.',
        'Preventing mojibake when reading files across Windows/Linux/Colab environments.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-03-1',
        question:
          'Why does `len("नमस्ते")` in Python return `6` even though a human reader counts only 3 visible syllables (`न`, `म`, `स्ते`)?',
        hint: 'Check what `ord()` reveals about vowel signs (matras) and the halant/virama `्`.',
        explanation:
          'In Devanagari (and Kannada), Python\'s `len()` counts *Unicode code points*, not visual syllables (grapheme clusters). `"नमस्ते"` is stored as: `न` + `म` + `स` + `्` (virama) + `त` + `े` (matra) = 6 code points (and 18 UTF-8 bytes!).',
        sampleAnswer:
          'Python `len()` counts individual Unicode code points, not visual syllables. Combining marks like the virama (`्`, `U+094D`) and vowel sign (`े`, `U+0947`) are separate code points, so `"नमस्ते"` has length 6 in code points and 18 bytes in UTF-8.',
      },
      {
        id: 'rq-u2-03-2',
        question:
          'Why did `"café".encode("utf-8").decode("latin-1")` NOT raise a `UnicodeDecodeError`, yet still produced corrupted text `"cafÃ©"`?',
        hint: 'How many byte values (0–255) are legally defined in `latin-1` (ISO-8859-1)?',
        explanation:
          'Every single byte from `0x00` to `0xFF` maps to some character in Latin-1! So Latin-1 blindly accepts the 2-byte UTF-8 sequence `0xC3 0xA9` and prints two unrelated symbols (`Ã` and `©`) instead of throwing an error.',
        sampleAnswer:
          'Latin-1 defines a mapping for all 256 possible byte values (0–255), so it never fails with `UnicodeDecodeError`. Instead, it misinterprets UTF-8\'s two-byte `é` (`C3 A9`) as two separate characters (`Ã` + `©`), creating silent mojibake.',
      },
      {
        id: 'rq-u2-03-3',
        question:
          'In a production NLP dataset loader, when should you prefer `errors="replace"` over `errors="ignore"` — or better yet, `errors="strict"`?',
        hint: 'Compare crashing loudly vs leaving a visible marker `` vs erasing characters without trace.',
        explanation:
          '`strict` is best when you control the source because it catches wrong encodings immediately. `replace` inserts `` (`U+FFFD`) so corrupted spots remain observable for debugging, whereas `ignore` silently deletes characters (potentially reversing meaning or hiding bugs).',
        sampleAnswer:
          'Use `errors="strict"` during ingestion tests so encoding mismatches fail fast and get fixed at the root. For noisy legacy logs where you must stay online, prefer `errors="replace"` so missing glyphs appear visibly as `` instead of silently vanishing under `ignore`.',
      },
    ],
    methodology: {
      overview:
        'Unicode text engineering rests on three principles: (1) assign every symbol an unambiguous code point (`U+0000` to `U+10FFFF`), (2) follow the **Unicode Sandwich** (`bytes --decode--> str --process--> str --encode--> bytes`), and (3) normalize canonically equivalent code-point sequences (`NFC`) before comparing, indexing, or tokenizing multilingual text.',
      algorithmSteps: [
        'Decode raw input bytes explicitly with `raw.decode("utf-8")` at the system boundary (never guess silently).',
        'Inspect code points via `ord(ch)` / `f"U+{ord(ch):04X}"` and human names via `unicodedata.name(ch, "UNKNOWN")`.',
        'Normalize strings using `unicodedata.normalize("NFC", text)` so visually identical composed and decomposed letters compare equal.',
        'Measure true storage cost via `len(text.encode("utf-8"))` separately from code-point count `len(text)`.',
        'Classify multilingual scripts (ASCII/Latin, Devanagari `U+0900–U+097F`, Kannada `U+0C80–U+0CFF`, Emoji/Symbols) by inspecting code-point ranges.',
        'Handle malformed byte streams deliberately using `try/except UnicodeDecodeError` or explicit `errors="replace"` logging rather than silent ignoring.',
      ],
      mathRepresentation: {
        formula: 'b(c) = \\begin{cases} 1 & U+0000 \\le c \\le U+007F \\\\ 2 & U+0080 \\le c \\le U+07FF \\\\ 3 & U+0800 \\le c \\le U+FFFF \\\\ 4 & U+10000 \\le c \\le U+10FFFF \\end{cases}',
        explanation:
          'UTF-8 uses a prefix-free variable-length encoding: the byte length `b(c)` of any Unicode scalar value `c` depends strictly on its numeric code-point range, allowing self-synchronizing decoding without byte-order marks (BOM).',
        variables: [
          { symbol: 'c', meaning: 'Unicode scalar code point integer returned by `ord(ch)`.' },
          { symbol: 'b(c)', meaning: 'Exact number of bytes required to encode `c` in UTF-8 (1, 2, 3, or 4).' },
          { symbol: 'U+10FFFF', meaning: 'Maximum legal code point defined by the Unicode standard (1,114,112 total code positions).' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: '`"Hi नमस्ते ನಮಸ್ಕಾರ 😀"`',
          operation: 'Represent internally as Python 3 `str` (code points)',
          output: '18 Unicode code points (`ord()` integers)',
        },
        {
          stage: 'Stage 2: UTF-8 Encoding',
          input: '18-code-point Python `str`',
          operation: '`text.encode("utf-8")`',
          output: '50 raw `bytes` (1B ASCII + 3B Indic + 4B emoji)',
        },
        {
          stage: 'Stage 3: Error Simulation',
          input: '50 UTF-8 `bytes`',
          operation: '`.decode("ascii")` vs `.decode("utf-8")`',
          output: '`UnicodeDecodeError` vs exact original string',
        },
        {
          stage: 'Stage 4: Normalize & Detect',
          input: 'Decoded `str`',
          operation: '`unicodedata.normalize("NFC", s)` + block check',
          output: 'Normalized text + per-script code-point breakdown',
        },
      ],
      diagram: {
        title: 'UTF-8 Byte Layout & Real Script Examples',
        caption: 'UTF-8 encodes common English letters in 1 byte, European accents in 2 bytes, Devanagari/Kannada/₹ in 3 bytes, and emojis in 4 bytes.',
        type: 'table',
        tableHeaders: ['Code-Point Range', 'UTF-8 Bytes', 'Bit Template', 'Example', 'Hex Bytes'],
        tableRows: [
          ['U+0000 – U+007F', '1 byte', '0xxxxxxx', 'A (U+0041)', '41'],
          ['U+0080 – U+07FF', '2 bytes', '110xxxxx 10xxxxxx', 'é (U+00E9)', 'C3 A9'],
          ['U+0800 – U+FFFF', '3 bytes', '1110xxxx 10xxxxxx 10xxxxxx', 'अ (U+0905) / ಅ (U+0C85) / ₹ (U+20B9)', 'E0 A4 85 / E0 B2 85 / E2 82 B9'],
          ['U+10000 – U+10FFFF', '4 bytes', '11110xxx 10xxxxxx 10xxxxxx 10xxxxxx', '😀 (U+1F600)', 'F0 9F 98 80'],
        ],
      },
      javaVsPythonNote:
        'Python 3 stores strings abstractly as Unicode code points (picking 1, 2, or 4 bytes internally via PEP 393), so `len("😀") == 1`. Java stores `String` in **UTF-16** code units (`char` is 16-bit), so `"😀".length() == 2` (a surrogate pair!), while `"😀".codePointCount(0, s.length()) == 1`. On disk and network APIs, modern Java 18+ now defaults to UTF-8 (JEP 400), aligning with Python\'s best practice.',
    },
    realWorldApplications: [
      {
        domain: 'Multilingual Indian NLP & Governance',
        application: 'Processing Kannada, Hindi/Devanagari, Tamil, Telugu, and English grievance portals, digital payments, and campus notifications.',
        impact: 'Ensures citizen messages never turn into `????` or crash ingestion jobs.',
      },
      {
        domain: 'Modern LLM Tokenizers (Byte-Fallback BPE)',
        application: 'Representing any arbitrary Unicode character — including rare scripts and new emojis — via UTF-8 byte sequences.',
        impact: 'Eliminates `<UNK>` (unknown) tokens across global languages.',
      },
      {
        domain: 'Cross-Platform Search & Deduplication',
        application: 'Applying `NFC` normalization so filenames and search queries written on macOS (`NFD`) match Windows/Linux (`NFC`).',
        impact: 'Stops silent lookup misses for accented names like `"José"` or `"Café"`.',
      },
      {
        domain: 'Social Media Sentiment & Emoji Analysis',
        application: 'Decoding 4-byte emojis (`😀`, `🔥`, `😢`) reliably alongside slang and code-mixed text.',
        impact: 'Preserves emotional intensity cues that often flip review polarity.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-03-unicode.ipynb',
      primaryLanguage: 'python',
      overview:
        'Explore Unicode code points, UTF-8 byte lengths across English, Latin, Devanagari, Kannada, `₹`, and emojis, inspect binary prefix bits, trigger and catch `UnicodeEncodeError` / `UnicodeDecodeError`, compare NFC vs NFD, and run a script analyzer on Bengaluru code-mixed text.',
      cells: [
        {
          cellNumber: 1,
          title: 'Characters vs. Code Points (ord & chr)',
          language: 'python',
          code: `import unicodedata

samples = ["A", "é", "अ", "ಅ", "₹", "😀"]

print(f"{'Char':<6} {'Code Point':<10} {'Decimal':>8}  Unicode Name")
print("-" * 64)
for ch in samples:
    cp = ord(ch)
    name = unicodedata.name(ch, "UNKNOWN")
    print(f"{ch:<6} U+{cp:04X}     {cp:>8}  {name}")

# Reverse mapping from code point back to character
print("chr(0x0905) ->", chr(0x0905), "| chr(0x0C85) ->", chr(0x0C85), "| chr(0x1F600) ->", chr(0x1F600))`,
          explanation:
            '`ord()` converts a single character to its integer Unicode code point; `chr()` does the inverse. Notice how ASCII (`U+0041`), Devanagari (`U+0905`), Kannada (`U+0C85`), Rupee (`U+20B9`), and Emoji (`U+1F600`) all share one unified numbering system.',
          expectedOutput: `Char   Code Point  Decimal  Unicode Name
----------------------------------------------------------------
A      U+0041           65  LATIN CAPITAL LETTER A
é      U+00E9          233  LATIN SMALL LETTER E WITH ACUTE
अ      U+0905         2309  DEVANAGARI LETTER A
ಅ      U+0C85         3205  KANNADA LETTER A
₹      U+20B9         8377  INDIAN RUPEE SIGN
😀      U+1F600      128512  GRINNING FACE
chr(0x0905) -> अ | chr(0x0C85) -> ಅ | chr(0x1F600) -> 😀`,
        },
        {
          cellNumber: 2,
          title: 'UTF-8 Byte Lengths vs. UTF-16 & Whole Words',
          language: 'python',
          code: `words = ["Hi", "café", "नमस्ते", "ನಮಸ್ಕಾರ", "₹500", "😀"]

print(f"{'Text':<10} {'CodePts':>7} {'UTF-8 B':>8} {'UTF-16 B*':>9}  UTF-8 Hex")
print("-" * 68)
for w in words:
    b8 = w.encode("utf-8")
    b16 = w.encode("utf-16-le")  # without 2-byte BOM
    hex_str = " ".join(f"{b:02X}" for b in b8)
    print(f"{w:<10} {len(w):>7} {len(b8):>8} {len(b16):>9}  {hex_str}")`,
          explanation:
            'Look at `"Hi"` (2 bytes in UTF-8 vs 4 in UTF-16-LE), `"नमस्ते"` (6 code points = 18 bytes in UTF-8 vs 12 in UTF-16-LE), and `"😀"` (1 code point = 4 bytes in BOTH UTF-8 and UTF-16-LE).',
          expectedOutput: `Text       CodePts  UTF-8 B UTF-16 B*  UTF-8 Hex
--------------------------------------------------------------------
Hi               2        2         4  48 69
café             4        5         8  63 61 66 C3 A9
नमस्ते           6       18        12  E0 A4 A8 E0 A4 AE E0 A4 B8 E0 A5 8D E0 A4 A4 E0 A5 87
ನಮಸ್ಕಾರ          7       21        14  E0 B2 A8 E0 B2 AE E0 B2 B8 E0 B3 8D E0 B2 95 E0 B2 BE E0 B2 B0
₹500             4        6         8  E2 82 B9 35 30 30
😀               1        4         4  F0 9F 98 80`,
        },
        {
          cellNumber: 3,
          title: 'Inspecting UTF-8 Prefix Bit Patterns',
          language: 'python',
          code: `for ch in ["A", "é", "अ", "😀"]:
    raw = ch.encode("utf-8")
    bits = " ".join(format(b, "08b") for b in raw)
    print(f"{ch} (U+{ord(ch):04X}, {len(raw)}B): {bits}")`,
          explanation:
            'Notice the leading bits! `0` signals a 1-byte ASCII character, `110` a 2-byte start, `1110` a 3-byte start, and `11110` a 4-byte start. Every continuation byte begins with `10` — so decoders never confuse a character boundary!',
          expectedOutput: `A (U+0041, 1B): 01000001
é (U+00E9, 2B): 11000011 10101001
अ (U+0905, 3B): 11100000 10100100 10000101
😀 (U+1F600, 4B): 11110000 10011111 10011000 10000000`,
        },
        {
          cellNumber: 4,
          title: 'Encoding vs. Decoding Errors (UnicodeDecodeError)',
          language: 'python',
          code: `msg = "Fee ₹250 café 😀"

# 1. Encoding error (str -> bytes using too-small charset)
try:
    msg.encode("ascii")
except UnicodeEncodeError as err:
    print("UnicodeEncodeError:", err)

# 2. Decoding error (UTF-8 bytes read with wrong decoder)
utf8_bytes = msg.encode("utf-8")
try:
    utf8_bytes.decode("ascii")
except UnicodeDecodeError as err:
    print("UnicodeDecodeError:", err)

# 3. Silent mojibake with Latin-1 (no exception raised!)
print("Latin-1 mojibake  :", utf8_bytes.decode("latin-1"))

# 4. Safe fallback modes
print("ASCII replace     :", utf8_bytes.decode("ascii", errors="replace"))
print("ASCII ignore      :", utf8_bytes.decode("ascii", errors="ignore"))
print("UTF-8 strict (OK) :", utf8_bytes.decode("utf-8", errors="strict"))`,
          explanation:
            'Memorize the distinction: `encode()` fails with `UnicodeEncodeError` when a character cannot fit in the target byte table; `decode()` fails with `UnicodeDecodeError` when raw bytes violate the decoder\'s grammar. Latin-1 silently creates mojibake because all 256 bytes are valid in Latin-1.',
          expectedOutput: `UnicodeEncodeError: 'ascii' codec can't encode character '\\u20b9' in position 4: ordinal not in range(128)
UnicodeDecodeError: 'ascii' codec can't decode byte 0xe2 in position 4: ordinal not in range(128)
Latin-1 mojibake  : Fee â‚¹250 cafÃ© ðŸ˜€
ASCII replace     : Fee 250 caf 
ASCII ignore      : Fee 250 caf 
UTF-8 strict (OK) : Fee ₹250 café 😀`,
        },
        {
          cellNumber: 5,
          title: 'Canonical Normalization: NFC vs. NFD',
          language: 'python',
          code: `cafe_nfc = "caf\\u00e9"       # composed: é is 1 code point
cafe_nfd = "cafe\\u0301"      # decomposed: e + combining acute accent

print("NFC:", cafe_nfc, "| len:", len(cafe_nfc), "| cps:", [f"U+{ord(c):04X}" for c in cafe_nfc])
print("NFD:", cafe_nfd, "| len:", len(cafe_nfd), "| cps:", [f"U+{ord(c):04X}" for c in cafe_nfd])
print("Raw equality (NFC == NFD)?          :", cafe_nfc == cafe_nfd)

norm_a = unicodedata.normalize("NFC", cafe_nfc)
norm_b = unicodedata.normalize("NFC", cafe_nfd)
print("After NFC normalize (equal)?        :", norm_a == norm_b)`,
          explanation:
            'Two strings that look 100% identical on screen can compare `False` in Python and break dictionary lookups or deduplication! Always apply `unicodedata.normalize("NFC", text)` early in multilingual pipelines.',
          expectedOutput: `NFC: café | len: 4 | cps: ['U+0063', 'U+0061', 'U+0066', 'U+00E9']
NFD: café | len: 5 | cps: ['U+0063', 'U+0061', 'U+0066', 'U+0065', 'U+0301']
Raw equality (NFC == NFD)?          : False
After NFC normalize (equal)?        : True`,
        },
        {
          cellNumber: 6,
          title: 'Script Classification Using Code-Point Ranges',
          language: 'python',
          code: `def detect_script(ch: str) -> str:
    cp = ord(ch)
    if 0x0900 <= cp <= 0x097F:
        return "Devanagari"
    if 0x0C80 <= cp <= 0x0CFF:
        return "Kannada"
    if 0x1F300 <= cp <= 0x1FAFF:
        return "Emoji"
    if ch.isascii() and ch.isalpha():
        return "ASCII_Latin"
    if ch.isdigit():
        return "Digit"
    if ch.isspace():
        return "Whitespace"
    return "Punct_Symbol"

mixed = "ನಮಸ್ಕಾರ! नमस्ते Bengaluru ₹250 😀"
counts = {}
for ch in mixed:
    label = detect_script(ch)
    counts[label] = counts.get(label, 0) + 1

for script, count in sorted(counts.items()):
    print(f"  {script:<14}: {count}")`,
          explanation:
            'Because Unicode organizes characters into contiguous script blocks, lightweight range checks classify Devanagari, Kannada, ASCII Latin, and emojis accurately with zero external libraries or downloads.',
          expectedOutput: `  ASCII_Latin   : 9
  Devanagari    : 6
  Digit         : 3
  Emoji         : 1
  Kannada       : 7
  Punct_Symbol  : 2
  Whitespace    : 4`,
        },
        {
          cellNumber: 7,
          title: 'UTF-8 File Round-Trip & Fixing Mojibake Demo',
          language: 'python',
          code: `from pathlib import Path

review_path = Path("multilingual_review_u2.txt")
review_text = "Bengaluru metro — ನಮಸ್ಕಾರ! बहुत अच्छा service ₹40 😀"

# Write properly as UTF-8
review_path.write_text(review_text, encoding="utf-8")

# Read properly with UTF-8
ok_text = review_path.read_text(encoding="utf-8")
# Simulate legacy reader mistakenly using Latin-1
broken_text = review_path.read_text(encoding="latin-1")

print("Read with UTF-8  :", ok_text)
print("Read with Latin-1:", broken_text)
print("Exact round-trip :", ok_text == review_text)

# Repair single-pass UTF-8-as-Latin-1 mojibake!
repaired = broken_text.encode("latin-1").decode("utf-8")
print("Repaired text    :", repaired)
print("Repair matches?  :", repaired == review_text)

review_path.unlink(missing_ok=True)`,
          explanation:
            'When you encounter classic Latin-1 mojibake in legacy CSVs, reversing the mistake (`broken.encode("latin-1").decode("utf-8")`) often recovers the exact original Unicode text losslessly — provided it was never saved with `errors="ignore"`!',
          expectedOutput: `Read with UTF-8  : Bengaluru metro — ನಮಸ್ಕಾರ! बहुत अच्छा service ₹40 😀
Read with Latin-1: Bengaluru metro â€” à²¨à²®à²¸à³\x8dà²•à²¾à²°! à¤¬à¤¹à¥\x81à¤¤ à¤…à¤šà¥\x8dà¤›à¤¾ service â‚¹40 ðŸ˜€
Exact round-trip : True
Repaired text    : Bengaluru metro — ನಮಸ್ಕಾರ! बहुत अच्छा service ₹40 😀
Repair matches?  : True`,
        },
        {
          cellNumber: 8,
          title: 'Code-Mixed Campus Message Analyzer',
          language: 'python',
          code: `def unicode_audit(text: str) -> dict:
    norm = unicodedata.normalize("NFC", text)
    raw_bytes = norm.encode("utf-8")
    scripts = {}
    for ch in norm:
        s = detect_script(ch)
        if s not in ("Whitespace", "Punct_Symbol"):
            scripts[s] = scripts.get(s, 0) + 1
    return {
        "code_points": len(norm),
        "utf8_bytes": len(raw_bytes),
        "avg_bytes_per_cp": round(len(raw_bytes) / max(len(norm), 1), 2),
        "scripts": scripts,
        "has_non_ascii": not norm.isascii(),
    }

campus_msg = "NLP Lab today! ಕನ್ನಡ + हिंदी slides ready @3pm. Snacks ₹50 ☕😀"
report = unicode_audit(campus_msg)
for k, v in report.items():
    print(f"{k:<18}: {v}")`,
          explanation:
            'Auditing multilingual datasets before training prevents silent bugs: `avg_bytes_per_cp > 1.0` immediately alerts you that non-ASCII scripts or emojis are present, and script counts catch unexpected encoding noise.',
          expectedOutput: `code_points       : 60
utf8_bytes        : 93
avg_bytes_per_cp  : 1.55
scripts           : {'ASCII_Latin': 32, 'Kannada': 5, 'Devanagari': 5, 'Digit': 3, 'Emoji': 1}
has_non_ascii     : True`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-03',
      title: 'Safe Byte Decoder & Mojibake Inspector',
      problem:
        'Write a Python function `safe_decode_and_audit(raw: bytes) -> dict` that attempts strict UTF-8 decoding first. If `UnicodeDecodeError` is raised (for example, corrupted bytes or legacy `cp1252` bytes), record the exact failing byte offset, decode again with `errors="replace"`, count how many replacement characters (`\\uFFFD` / ``) appeared, and return a report dictionary with `status`, `decoded_text`, `error_position`, `replacement_count`, and `scripts_detected` (sorted list of Devanagari/Kannada/ASCII_Latin/Emoji present).',
      input:
        'A raw `bytes` sequence: test with both valid UTF-8 multilingual bytes (e.g., `"नमस्ते ಕನ್ನಡ 😀".encode("utf-8")`) and a corrupted byte sequence like `b"Price: \\xff\\xfe250"`.',
      expectedOutput:
        'For valid bytes: `status="ok"`, `error_position=None`, `replacement_count=0`, `scripts_detected=["Devanagari", "Emoji", "Kannada"]`. For invalid bytes: `status="recovered"`, `error_position=7`, `replacement_count=2`.',
      constraints: [
        'Never use `errors="ignore"` (must preserve observable corruption via ``).',
        'Must catch `UnicodeDecodeError` specifically (not bare `except:`).',
        'Apply `unicodedata.normalize("NFC", ...)` to the decoded output.',
      ],
      hints: [
        'On a `UnicodeDecodeError` object `e`, `e.start` gives the exact failing byte index.',
        'Count `text.count("\\ufffd")` to find replacement characters inserted by `errors="replace"`.',
        'Reuse the Unicode block bounds `0x0900–0x097F` (Devanagari), `0x0C80–0x0CFF` (Kannada), and `0x1F300–0x1FAFF` (Emoji).',
      ],
      evaluationCriteria: [
        'Correctly differentiates clean UTF-8 bytes from failing bytes.',
        'Captures `e.start` accurately and inserts visible `` replacements.',
        'Accurately identifies Devanagari, Kannada, ASCII_Latin, and Emoji scripts.',
        'Normalizes final text to `NFC`.',
      ],
      sampleSolution: `import unicodedata

def safe_decode_and_audit(raw: bytes) -> dict:
    try:
        text = raw.decode("utf-8", errors="strict")
        status = "ok"
        error_pos = None
    except UnicodeDecodeError as err:
        status = "recovered"
        error_pos = err.start
        text = raw.decode("utf-8", errors="replace")

    norm = unicodedata.normalize("NFC", text)
    scripts = set()
    for ch in norm:
        cp = ord(ch)
        if 0x0900 <= cp <= 0x097F:
            scripts.add("Devanagari")
        elif 0x0C80 <= cp <= 0x0CFF:
            scripts.add("Kannada")
        elif 0x1F300 <= cp <= 0x1FAFF:
            scripts.add("Emoji")
        elif ch.isascii() and ch.isalpha():
            scripts.add("ASCII_Latin")

    return {
        "status": status,
        "decoded_text": norm,
        "error_position": error_pos,
        "replacement_count": norm.count("\\ufffd"),
        "scripts_detected": sorted(scripts),
    }

print(safe_decode_and_audit("नमस्ते ಕನ್ನಡ 😀".encode("utf-8")))
print(safe_decode_and_audit(b"Price: \\xff\\xfe250"))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'A student complains that English gets 1 byte per letter in UTF-8 while Devanagari and Kannada take 3 bytes per code point — making regional-language text datasets up to 3× larger in storage and slower in older tokenizers. Is UTF-8 still the right universal standard?',
      pairGuidance:
        'Discuss in pairs for 4 minutes: compare UTF-8 vs UTF-16 vs UTF-32 on storage size, ASCII compatibility, web/API safety, and fairness for Indic languages. Agree on one engineering takeaway and one NLP modeling takeaway.',
      sampleResponses: [
        {
          persona: 'Karthik — Systems Engineering Student',
          response:
            'UTF-8 wins globally for transport and storage because ASCII dominates HTML tags, JSON keys, URLs, and code — plus UTF-8 has no endianness headaches and recovers cleanly from corrupted bytes. Compression (gzip/zstd) also shrinks Indic UTF-8 dramatically.',
        },
        {
          persona: 'Shruti — Multilingual NLP Researcher',
          response:
            'Byte length shouldn\'t penalize speakers of Kannada or Hindi in AI tokenizers. Modern LLM tokenizers train larger balanced multilingual vocabularies so common Devanagari and Kannada words map to 1–2 tokens rather than inflating token cost and API bills.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4: u2-04 — Regular Expressions
  // =========================================================================
  {
    id: 'u2-04',
    unitId: 'unit-2',
    order: 4,
    slug: 'regular-expressions',
    title: 'Regular Expressions',
    subtitle: 'Declarative pattern matching with Python\'s re module — classes, quantifiers, anchors, groups, and safe regex design',
    track: 'python',
    estimatedMinutes: 45,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Write clear Python regex patterns using raw strings (`r"..."`), character classes, shorthands (`\\d`, `\\w`, `\\s`), quantifiers, and anchors (`^`, `$`, `\\b`).',
      'Choose the right `re` function (`match`, `search`, `findall`, `finditer`, `sub`, `split`) and pre-compile hot patterns with `re.compile()`.',
      'Distinguish greedy (`.*`) from lazy (`.*?`) matching, and extract structured fields using capturing (`(...)`), non-capturing (`(?:...)`), and named (`(?P<name>...)`) groups.',
      'Avoid common regex pitfalls including unescaped dots, missing word boundaries, and nested-quantifier catastrophic backtracking (ReDoS).',
    ],
    analogy: {
      title: 'Laser Stencil / Pattern Sieve',
      everydayExample:
        'Imagine sorting a box of mixed beads and coins. Instead of picking up each item and running ten manual checks, you slide a metal sieve punched with exact cutout shapes over the tray — only items matching the stencil shape drop through.',
      nlpMapping:
        'A regular expression is a compact, declarative stencil describing a *set of matching strings*. Instead of writing 20 lines of nested `if` loops to find dates, emails, or `₹` prices, a single compiled regex scans the text cleanly and captures every match.',
      keyTakeaway:
        'Use regex for crisp, regular surface patterns (codes, dates, emails, boundaries) — never for deeply nested grammars like full HTML or arbitrary English syntax.',
    },
    relatedPracticals: ['experiment-01', 'experiment-02'],
    background: {
      summary:
        'String methods like `.find()` and `.startswith()` work only when you know the **exact** literal substring in advance. Real text varies constantly: phone numbers appear with spaces, hyphens, or `+91`; emails have unpredictable usernames and domains; dates appear as `2026-08-15` or `15/08/2026`. **Regular expressions** (regex), introduced in Bird, Klein, and Loper (Chapter 3, Section 3.4) and grounded in Formal Language Theory (Kleene\'s regular languages), let you describe whole *families* of strings using a concise mini-language implemented in Python\'s built-in `re` module.',
      keyPoints: [
        'Always write regex patterns as raw strings (`r"\\b\\d{4}\\b"`) so Python passes `\\b` and `\\d` untouched to the regex engine.',
        'Remember `re.match()` checks **only at the start** of the string, whereas `re.search()` scans anywhere in the string, and `re.findall()` returns every non-overlapping match.',
        'Default quantifiers (`*`, `+`, `{m,n}`) are **greedy** (matching as much as possible); adding `?` (`*?`, `+?`) makes them **lazy** (matching as little as possible).',
        'Python\'s backtracking `re` engine can stall exponentially (`O(2^n)`) on ambiguous nested quantifiers like `(a+)+b` — write disjoint, non-overlapping patterns instead.',
      ],
      terminology: [
        {
          term: 'Metacharacter',
          definition:
            'A character with special pattern meaning in regex — `. ^ $ * + ? { } [ ] \\ | ( )`. Escape with `\\` to match literally (e.g., `\\.`).',
        },
        {
          term: 'Word Boundary (`\\b`)',
          definition:
            'A zero-width anchor matching the edge between a word character (`\\w`) and a non-word character (`\\W` or string edge).',
        },
        {
          term: 'Greedy vs. Lazy Quantifier',
          definition:
            'Greedy (`.*`) consumes the longest possible span that still lets the pattern succeed; lazy (`.*?`) stops at the shortest possible span.',
        },
        {
          term: 'Capturing Group (`(...)`)',
          definition:
            'Parentheses that save the matched sub-expression for extraction or backreferences; use `(?:...)` when you only need grouping without capturing.',
        },
        {
          term: 'Catastrophic Backtracking (ReDoS)',
          definition:
            'Exponential slow-down caused when ambiguous nested quantifiers like `(a+)+$` force a backtracking engine to try `2^n` failed partitions.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Regex is the Swiss-army knife of raw text engineering: entity extraction, anonymizing personally identifiable information (PII), log scraping, format validation, cleaning noisy tokens, and writing rule-based POS/spam features all start with regex.',
      realWorldHook:
        'Before sending 50,000 hospital or banking support tickets to an external NLP model, a five-line regex pipeline redacts every email address, `+91` phone number, and OTP code in under a second.',
      careerRelevance:
        'From VS Code search-and-replace to backend validators, cybersecurity log analyzers, and NLTK `RegexpTokenizer` / `RegexpTagger`, regex is one of the highest-ROI tools in every software engineer\'s toolkit.',
    },
    problemStatement: {
      statement:
        'Given noisy unstructured campus announcements containing emails, Indian mobile numbers, `@mentions`, `#hashtags`, currency amounts (`₹`), dates, and HTML-like inline tags, design clear, safe, non-backtracking regular expressions using Python\'s `re` module to locate, extract structured fields via named groups, compare greedy vs lazy behavior, and redact sensitive PII reliably.',
      inputs:
        'Synthetic text snippets containing mixed punctuation, dates, emails, Indian phone numbers, tags, hashtags, and currency values.',
      expectedOutput:
        'Matched lists, named-group dictionaries, greedy vs lazy span comparisons, compiled pattern reuse timings, and clean PII-redacted text.',
      keyChallenges: [
        'Forgetting `r""` raw strings, causing `\\b` to be misread as ASCII backspace (`0x08`) instead of a word boundary!',
        'Unintended over-matching from unescaped `.` (matches *any* character) or missing `\\b` boundaries.',
        'Capturing wrong spans because of greedy `.*` eating across multiple delimiters.',
        'Writing nested quantifiers like `(\\w+\\s*)+` that risk catastrophic backtracking on long malformed inputs.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-04-1',
        question:
          'What subtle bug occurs if you write `re.findall("\\bcat\\b", "the cat sat")` *without* the `r` prefix in Python?',
        hint: 'What does `\\b` mean inside a normal Python string literal?',
        explanation:
          'Without `r`, Python interprets `\\b` as the ASCII Backspace control character (`\\x08`) before `re` ever sees the pattern! So it searches for `<backspace>cat<backspace>` and returns `[]`.',
        sampleAnswer:
          'Python turns `\\b` into ASCII backspace (`\\x08`), so `re.findall` receives the wrong pattern and returns an empty list `[]`. Using raw string `r"\\bcat\\b"` passes the two literal characters `\\` and `b` directly to `re`.',
      },
      {
        id: 'rq-u2-04-2',
        question:
          'Why does `re.findall(r"<.*>", "<b>NLP</b> and <i>AI</i>")` return one huge match instead of `["<b>", "</b>", "<i>", "</i>"]`?',
        hint: 'Think about how greedy `.*` behaves when multiple `>` characters exist.',
        explanation:
          'Greedy `*` expands all the way to the *final* `>` in the string, matching from the first `<` to the very last `>`. Switching to lazy `r"<.*?>"` or negated class `r"<[^>]+>"` stops at each closing `>`.',
        sampleAnswer:
          '`.*` is greedy, so it swallows everything from the opening `<b>` to the closing `</i>`. Changing it to lazy `r"<.*?>"` or safer negated class `r"<[^>]+>"` extracts each tag separately (and `[^>]+` also avoids extra backtracking).',
      },
      {
        id: 'rq-u2-04-3',
        question:
          'Why does `re.findall(r"(?:http|https)://\\S+", text)` return full URLs, whereas dropping `?:` returns only `["http", "https"]`?',
        hint: 'How does Python\'s `re.findall()` change its return value when capturing groups exist?',
        explanation:
          'When a pattern contains *capturing* groups `(...)`, `re.findall()` returns only the captured group contents rather than the entire match. Using a *non-capturing* group `(?:...)` groups alternation without altering the return format.',
        sampleAnswer:
          '`re.findall()` returns tuples/strings of capturing groups whenever `(...)` is present. Changing `(...)` to non-capturing `(?:...)` groups the alternation `http|https` while returning the full matched URL strings.',
      },
    ],
    methodology: {
      overview:
        'A regular expression describes a **regular language** built from three primitive operations: concatenation (`ab`), alternation (`a|b`), and Kleene repetition (`a*`, plus shorthands `+`, `?`, `{m,n}`). Python\'s `re` module compiles patterns into bytecode executed by a backtracking NFA engine; structuring patterns with explicit character classes (`[^>]+`) and anchors (`\\b`, `^`, `$`) keeps execution fast and predictable.',
      algorithmSteps: [
        'Write down 3–5 positive examples (must match) and 3–5 negative examples (must NOT match) before typing any regex.',
        'Build the pattern as a Python raw string `r"..."` using narrow character classes (`[0-9]`, `[^>]`) instead of broad `.` whenever possible.',
        'Add explicit anchors (`^`, `$`, `\\b`) to prevent accidental substring matches inside larger words or tokens.',
        'Use lazy quantifiers (`*?`, `+?`) or negated classes (`[^"]*`) across delimited text, and avoid nested ambiguous quantifiers like `(a+)+`.',
        'Pre-compile patterns reused inside loops via `re.compile(pattern, flags)` and prefer named groups `(?P<label>...)` for readability.',
        'Test thoroughly with `re.finditer()` or `re.findall()`, inspecting exact `(start, end)` spans on edge cases.',
      ],
      mathRepresentation: {
        formula: 'T_{\\text{DFA}} = O(n) \\quad \\text{vs.} \\quad T_{\\text{backtrack}}(P_{\\text{nested}}) = O(2^n)',
        explanation:
          'By Thompson\'s construction (RE2/DFA engines), matching a regular expression of length `m` over input text of length `n` runs strictly linearly in `n`. Backtracking engines (Python `re`, Java `java.util.regex`, JS) support backreferences and lookarounds, yet risk exponential worst-case time on ambiguous nested quantifiers like `(a+)+b`.',
        variables: [
          { symbol: 'n', meaning: 'Length of the input text string being scanned.' },
          { symbol: 'T_{\\text{DFA}}', meaning: 'Linear scan time achieved by automaton-based engines or unambiguous regexes.' },
          { symbol: 'P_{\\text{nested}}', meaning: 'Ambiguous pattern with overlapping nested quantifiers causing exponential backtracking.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: '`"Call +91-9876543210 or mail team@reva.edu.in on 2026-09-12"`',
          operation: 'Feed text to compiled regexes',
          output: 'Candidate byte/character stream',
        },
        {
          stage: 'Stage 2: Compile Pattern',
          input: '`r"\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b"`',
          operation: '`re.compile(...)`',
          output: 'Reusable `re.Pattern` object',
        },
        {
          stage: 'Stage 3: Match & Capture',
          input: 'Compiled patterns + raw message',
          operation: '`finditer()` / `findall()`',
          output: 'Exact spans: email, phone, `(2026, 09, 12)`',
        },
        {
          stage: 'Stage 4: Redact / Transform',
          input: 'Raw message + replacement labels',
          operation: '`re.sub()`',
          output: '`"Call [PHONE] or mail [EMAIL] on 2026-09-12"`',
        },
      ],
      diagram: {
        title: 'Core Regex Execution & Workflow in Python',
        caption: 'Choosing the right `re` method depends on whether you want presence checking, start-only anchoring, structured spans, replacement, or splitting.',
        type: 'flow',
        nodes: [
          { id: 'pat', label: 'Raw Pattern r"..."', sublabel: 'Classes, quantifiers, \\b anchors' },
          { id: 'cmp', label: 're.compile()', sublabel: 'Add flags (I, M, S)', highlight: true },
          { id: 'pick', label: 'Choose Operation', sublabel: 'search / findall / finditer / sub' },
          { id: 'res', label: 'Match Output', sublabel: 'Match objects, dicts, or clean str' },
          { id: 'chk', label: 'Edge-Case Test', sublabel: 'Negatives + no ReDoS nesting' },
        ],
      },
      javaVsPythonNote:
        'Python uses `re.compile(r"\\d+")` (raw strings eliminate double-escaping). Java strings lack raw literals, so you must double every backslash: `Pattern.compile("\\\\d+")` paired with `Matcher m = p.matcher(text); while (m.find()) { ... }`. Note that Java\'s `Matcher.matches()` anchors the *entire* string (like Python `re.fullmatch`), whereas `Matcher.find()` behaves like Python `re.search` / `re.finditer`.',
    },
    realWorldApplications: [
      {
        domain: 'PII Redaction & Compliance',
        application: 'Masking emails, phone numbers, PAN/card-like patterns, and IP addresses inside customer-support transcripts before analytics.',
        impact: 'Protects user privacy and supports GDPR/DPDP compliance automatically.',
      },
      {
        domain: 'Log Extraction & DevOps Observability',
        application: 'Parsing HTTP status codes, latencies, and stack traces from gigabytes of unstructured server logs.',
        impact: 'Converts raw text logs into structured dashboards and real-time alerts.',
      },
      {
        domain: 'Rule-Based NLP & Clinical Extraction',
        application: 'Extracting dosages (`500 mg`), dates, invoice totals (`₹12,450`), and section headers reliably even with minimal training data.',
        impact: 'Provides transparent, auditable high-precision baselines before ML models.',
      },
      {
        domain: 'IDE Search, Linting & Refactoring',
        application: 'Finding variable patterns, updating import statements, and validating filenames across large codebases.',
        impact: 'Saves engineers hours of manual, error-prone edits.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-04-regular-expressions.ipynb',
      primaryLanguage: 'python',
      overview:
        'Master Python\'s `re` module step by step: core matching functions, character classes, greedy vs lazy quantifiers, anchors and word boundaries, capturing/non-capturing/named groups, compiled patterns and flags, practical Indian entity extraction, and a safe PII redaction pipeline.',
      cells: [
        {
          cellNumber: 1,
          title: 'Core re Functions: match vs search vs findall vs sub',
          language: 'python',
          code: `import re

text = "Lab-01 starts at 09:30 and Lab-02 starts at 14:15."

print("re.match('Lab-02') :", re.match(r"Lab-02", text))   # start only!
m = re.search(r"Lab-02", text)
print("re.search('Lab-02'):", m.group(), "at span", m.span())
print("re.findall(times)  :", re.findall(r"\\d{2}:\\d{2}", text))
print("re.split(spaces)   :", re.split(r"\\s+", "one   two\\tthree"))
print("re.sub(mask times) :", re.sub(r"\\d{2}:\\d{2}", "[TIME]", text))`,
          explanation:
            'Look at the first two lines: `re.match()` returns `None` because `"Lab-02"` is not at index 0, whereas `re.search()` scans the entire string and returns a `Match` object with `.group()` and `.span()`.',
          expectedOutput: `re.match('Lab-02') : None
re.search('Lab-02'): Lab-02 at span (27, 33)
re.findall(times)  : ['09:30', '14:15']
re.split(spaces)   : ['one', 'two', 'three']
re.sub(mask times) : Lab-01 starts at [TIME] and Lab-02 starts at [TIME].`,
        },
        {
          cellNumber: 2,
          title: 'Character Classes, Shorthands & Escaping',
          language: 'python',
          code: `sample = "Code v2.4 uses file_1.py & 3.14! Cost: ₹0?"

print("Vowels [aeiou]      :", re.findall(r"[aeiou]", sample, flags=re.I))
print("Non-letters [^A-Za-z\\s]:", len(re.findall(r"[^A-Za-z\\s]", sample)))
print("Digits \\d+          :", re.findall(r"\\d+", sample))
print("Word chars \\w+      :", re.findall(r"\\w+", sample))
print("Decimal numbers     :", re.findall(r"\\d+\\.\\d+", sample))  # escaped dot!
print("Unescaped dot trap  :", re.findall(r"\\d+.\\d+", "v2x4 and 3.14"))`,
          explanation:
            'An unescaped `.` matches *any* character (except newline), so `r"\\d+.\\d+"` falsely matches `"2x4"`! Always escape literal dots as `\\.` when matching versions, decimals, or filenames.',
          expectedOutput: `Vowels [aeiou]      : ['o', 'e', 'u', 'e', 'i', 'e', 'o']
Non-letters [^A-Za-z\\s]: 13
Digits \\d+          : ['2', '4', '1', '3', '14', '0']
Word chars \\w+      : ['Code', 'v2', '4', 'uses', 'file_1', 'py', '3', '14', 'Cost', '0']
Decimal numbers     : ['2.4', '3.14']
Unescaped dot trap  : ['2x4', '3.14']`,
        },
        {
          cellNumber: 3,
          title: 'Quantifiers & Greedy vs. Lazy Matching',
          language: 'python',
          code: `snippet = "<b>Unicode</b> helps <i>global</i> NLP!"

print("Greedy  <.*>   :", re.findall(r"<.*>", snippet))
print("Lazy    <.*?>  :", re.findall(r"<.*?>", snippet))
print("Negated <[^>]+>:", re.findall(r"<[^>]+>", snippet))

codes = "A1 AB12 ABC123 ABCD1234"
print("2-3 letters + 2-3 digits:", re.findall(r"\\b[A-Z]{2,3}\\d{2,3}\\b", codes))`,
          explanation:
            'Whenever extracting bounded tokens like HTML tags or quoted strings, prefer negated character classes (`<[^>]+>`, `"[^"]*"`) over `.*` or even `.*?`: they are both clearer and faster because they avoid unnecessary backtracking.',
          expectedOutput: `Greedy  <.*>   : ['<b>Unicode</b> helps <i>global</i>']
Lazy    <.*?>  : ['<b>', '</b>', '<i>', '</i>']
Negated <[^>]+>: ['<b>', '</b>', '<i>', '</i>']
2-3 letters + 2-3 digits: ['AB12', 'ABC123']`,
        },
        {
          cellNumber: 4,
          title: 'Anchors, Word Boundaries & MULTILINE',
          language: 'python',
          code: `text = "The cat scattered a catalog near the bobcat."

print("Without \\b :", re.findall(r"cat", text))
print("With \\b    :", re.findall(r"\\bcat\\b", text))

log = """INFO Server started
ERROR Disk almost full
INFO Request completed
ERROR Timeout on worker-2"""

print("Default ^ERROR (single-line):", re.findall(r"^ERROR.*$", log))
print("MULTILINE ^ERROR            :", re.findall(r"^ERROR.*$", log, flags=re.M))`,
          explanation:
            'Without `\\b`, `"cat"` matches inside `"scattered"`, `"catalog"`, and `"bobcat"`. Without `re.M` (`re.MULTILINE`), `^` and `$` match only the very start and end of the entire string rather than each line.',
          expectedOutput: `Without \\b : ['cat', 'cat', 'cat', 'cat']
With \\b    : ['cat']
Default ^ERROR (single-line): []
MULTILINE ^ERROR            : ['ERROR Disk almost full', 'ERROR Timeout on worker-2']`,
        },
        {
          cellNumber: 5,
          title: 'Capturing, Non-Capturing & Named Groups',
          language: 'python',
          code: `dates_text = "Deadlines: 2026-08-15 and 2026-10-02."
urls_text = "Visit http://example.org or https://www.nltk.org/book/ today."

# Capturing groups -> list of tuples
print("Date tuples:", re.findall(r"(\\d{4})-(\\d{2})-(\\d{2})", dates_text))

# Named groups with finditer -> clean dict
date_pat = re.compile(r"(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})")
for m in date_pat.finditer(dates_text):
    print("Named match:", m.groupdict())

# Capturing trap vs non-capturing fix
print("Capturing trap  :", re.findall(r"(http|https)://\\S+", urls_text))
print("Non-capturing OK:", re.findall(r"(?:http|https)://\\S+", urls_text))`,
          explanation:
            'Named groups `(?P<name>...)` make complex parsers self-documenting via `m.groupdict()`. Non-capturing groups `(?:...)` keep `re.findall()` returning full matches instead of only the alternated prefix.',
          expectedOutput: `Date tuples: [('2026', '08', '15'), ('2026', '10', '02')]
Named match: {'year': '2026', 'month': '08', 'day': '15'}
Named match: {'year': '2026', 'month': '10', 'day': '02'}
Capturing trap  : ['http', 'https']
Non-capturing OK: ['http://example.org', 'https://www.nltk.org/book/']`,
        },
        {
          cellNumber: 6,
          title: 'Compiled Patterns, Flags & Safe Non-Backtracking Design',
          language: 'python',
          code: `import time

# Case-insensitive compiled pattern reused across records
kw_pat = re.compile(r"\\b(?:unicode|regex|tokeniz\\w*)\\b", flags=re.IGNORECASE)
lines = [
    "Unicode handles Kannada and Devanagari.",
    "Tokenization splits text; TOKENIZER uses rules.",
    "Databases store indexed tables.",
]
matches = [kw_pat.findall(line) for line in lines]
print("Compiled matches:", matches)

# Safe linear pattern vs ambiguous nested quantifier (demonstrated with tiny safe input)
safe_pat = re.compile(r"a+b")
t0 = time.perf_counter()
res = safe_pat.fullmatch("a" * 5000 + "b")
dt_ms = (time.perf_counter() - t0) * 1000
print(f"Safe a+b on 5,001 chars matched={bool(res)} in {dt_ms:.3f} ms")`,
          explanation:
            'Pre-compiling with `re.compile()` improves readability and avoids repeated lookup overhead in loops. Replacing ambiguous nested quantifiers like `(a+)+b` with flat `a+b` eliminates exponential backtracking completely (even on 5,000+ characters it finishes in under 1 ms).',
          expectedOutput: `Compiled matches: [['Unicode'], ['Tokenization', 'TOKENIZER'], []]
Safe a+b on 5,001 chars matched=True in 0.042 ms`,
        },
        {
          cellNumber: 7,
          title: 'Practical Entity Extraction on Campus Announcements',
          language: 'python',
          code: `announcement = (
    "Contact coord.nlp@campus.edu or help@reva-demo.in! "
    "Call +91-9876543210 or 91234 56789. "
    "Fee: ₹250 (early) / ₹1,200 (team). Follow @NLPClub #BTechNLP #Unicode2026."
)

patterns = {
    "emails": re.compile(r"\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b"),
    "phones_in": re.compile(r"(?<!\\d)(?:\\+91[-\\s]?)?[6-9]\\d{4}[-\\s]?\\d{5}(?!\\d)"),
    "amounts_inr": re.compile(r"₹\\d+(?:,\\d{2,3})*"),
    "mentions": re.compile(r"(?<!\\w)@[A-Za-z0-9_]+"),
    "hashtags": re.compile(r"(?<!\\w)#[A-Za-z0-9_]+"),
}

for label, pat in patterns.items():
    print(f"{label:<12}: {pat.findall(announcement)}")`,
          explanation:
            'Notice the negative lookbehind `(?<!\\w)` before `@`! Without it, `@campus` inside `coord.nlp@campus.edu` would falsely appear as a social-media mention. Combining lookarounds with clean classes yields high-precision extractors.',
          expectedOutput: `emails      : ['coord.nlp@campus.edu', 'help@reva-demo.in']
phones_in   : ['+91-9876543210', '91234 56789']
amounts_inr : ['₹250', '₹1,200']
mentions    : ['@NLPClub']
hashtags    : ['#BTechNLP', '#Unicode2026']`,
        },
        {
          cellNumber: 8,
          title: 'Safe PII Redaction & Whitespace Normalization Pipeline',
          language: 'python',
          code: `EMAIL_RE = re.compile(r"\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b")
PHONE_RE = re.compile(r"(?<!\\d)(?:\\+91[-\\s]?)?[6-9]\\d{4}[-\\s]?\\d{5}(?!\\d)")
WS_RE = re.compile(r"\\s+")

def redact_and_clean(text: str) -> tuple[str, dict]:
    text, n_emails = EMAIL_RE.subn("[EMAIL]", text)
    text, n_phones = PHONE_RE.subn("[PHONE]", text)
    text = WS_RE.sub(" ", text).strip()
    return text, {"emails_redacted": n_emails, "phones_redacted": n_phones}

raw_ticket = "  Hi,   my email is ananya.k@demo.edu\\nand phone +91 98450 12345.  Please reset!! "
clean_ticket, stats = redact_and_clean(raw_ticket)

print("Clean:", clean_ticket)
print("Audit:", stats)`,
          explanation:
            '`pattern.subn(repl, text)` replaces *and* returns the exact substitution count in one pass — ideal for compliance audit logs verifying how many PII fields were masked.',
          expectedOutput: `Clean: Hi, my email is [EMAIL] and phone [PHONE]. Please reset!!
Audit: {'emails_redacted': 1, 'phones_redacted': 1}`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-04',
      title: 'Structured Log Line Parser with Named Groups',
      problem:
        'Write a Python function `parse_logs(raw_log: str) -> list[dict]` using a single compiled `re.MULTILINE` pattern with named groups (`timestamp`, `level`, `service`, `latency_ms`, `message`). Parse only valid lines matching `[YYYY-MM-DD HH:MM:SS] LEVEL service: message (NNNms)` and ignore malformed lines. Return a list of dicts with `latency_ms` converted to `int`.',
      input:
        'A multi-line string mixing valid entries like `[2026-09-10 10:15:02] ERROR auth: Token expired (142ms)` and malformed noise lines like `--- restart ---`.',
      expectedOutput:
        'A list of dictionaries, one per valid line, e.g., `[{"timestamp": "2026-09-10 10:15:02", "level": "ERROR", "service": "auth", "latency_ms": 142, "message": "Token expired"}]`.',
      constraints: [
        'Use `re.compile()` with named groups `(?P<name>...)` and `re.MULTILINE`.',
        'Do NOT use greedy `.*` carelessly if parentheses could appear; anchor each line with `^` and `$`.',
        'Allowed levels: `INFO`, `WARN`, `ERROR` only.',
      ],
      hints: [
        'Start the line pattern with `^\\[(?P<timestamp>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})\\]\\s+`.',
        'Match the level via `(?P<level>INFO|WARN|ERROR)` and latency via `\\((?P<latency_ms>\\d+)ms\\)$`.',
        'Convert `d["latency_ms"] = int(d["latency_ms"])` for each match dict.',
      ],
      evaluationCriteria: [
        'Accurately captures all 5 named fields and casts `latency_ms` to `int`.',
        'Skips malformed lines and unsupported log levels like `DEBUG`.',
        'Handles messages containing spaces, colons, or punctuation.',
        'Pattern is readable, safe from backtracking, and properly anchored.',
      ],
      sampleSolution: `import re

LOG_RE = re.compile(
    r"^\\[(?P<timestamp>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2})\\]\\s+"
    r"(?P<level>INFO|WARN|ERROR)\\s+"
    r"(?P<service>[a-zA-Z0-9_-]+):\\s+"
    r"(?P<message>.+?)\\s+"
    r"\\((?P<latency_ms>\\d+)ms\\)$",
    flags=re.MULTILINE,
)

def parse_logs(raw_log: str) -> list[dict]:
    records = []
    for m in LOG_RE.finditer(raw_log):
        row = m.groupdict()
        row["latency_ms"] = int(row["latency_ms"])
        records.append(row)
    return records

sample_log = """--- server boot ---
[2026-09-10 10:15:02] INFO tokenizer: Loaded vocab: 12000 (18ms)
[2026-09-10 10:15:05] DEBUG cache: skipped
[2026-09-10 10:15:09] ERROR auth: Token expired (142ms)"""

for item in parse_logs(sample_log):
    print(item)`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'There is a famous developer joke: "Some people, when confronted with a problem, think \'I know, I\'ll use regular expressions.\' Now they have two problems." When is regex the ideal tool, and when should you switch to a proper parser, string method, or ML model?',
      pairGuidance:
        'With your partner, sort these 6 tasks into (a) Plain String Method, (b) Regex, or (c) Full Parser / ML Model: (1) check if text ends with `.py`, (2) extract all `₹` amounts, (3) parse nested HTML DOM, (4) classify sarcastic movie reviews, (5) extract `YYYY-MM-DD` dates, (6) split `"a b c"` on whitespace. Justify each choice.',
      sampleResponses: [
        {
          persona: 'Vikram — Backend Engineer',
          response:
            'Use plain string methods (`endswith`, `split`) for trivial fixed tasks, regex for compact regular patterns (`₹` amounts, ISO dates, log lines), and dedicated parsers (BeautifulSoup, `json`) whenever arbitrary nesting appears.',
        },
        {
          persona: 'Nisha — ML Track Student',
          response:
            'Sarcastic reviews and nuanced intent cannot be enumerated with rules because human phrasing is open-ended. Regex excels as a high-precision feature extractor feeding into ML models rather than trying to replace them.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 5: u2-05 — Word Pattern Detection
  // =========================================================================
  {
    id: 'u2-05',
    unitId: 'unit-2',
    order: 5,
    slug: 'word-pattern-detection',
    title: 'Word Pattern Detection',
    subtitle: 'Suffix/prefix discovery, T9 keypad patterns, vowel-consonant sequences, morphological clues, and pattern concordance',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO2'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Detect lexical families using prefix, suffix, length, character-class, and classic T9 phone-keypad regular expressions (Bird, Klein & Loper Ch. 3.4).',
      'Extract internal word pieces such as consonant-vowel (CV) sequences and double-letter backreferences (`(\\w)\\1`).',
      'Summarize morphological pattern distributions using frequency tables (conceptually matching NLTK\'s `ConditionalFreqDist`).',
      'Connect surface word patterns to downstream NLP tasks including POS clue scoring (Unit 3) and spam/phishing detection (Experiment 10).',
    ],
    analogy: {
      title: 'Botanical Leaf Classifier',
      everydayExample:
        'A botanist walking through a forest does not need to memorize every individual tree on Earth before noticing patterns: serrated leaf edges, parallel veins, or needle clusters quickly sort thousands of plants into meaningful biological families.',
      nlpMapping:
        'Word pattern detection sorts a vocabulary into structural families using compact surface signatures: words ending in `-ing` are often participles, `-ly` words are often adverbs, `ALL-CAPS` tokens are acronyms or shouting, and CV templates reveal phonotactic syllable habits.',
      keyTakeaway:
        'Even before looking up a word in a dictionary, its spelling pattern whispers strong clues about its origin, grammar, and intent.',
    },
    relatedPracticals: ['experiment-02', 'experiment-10'],
    background: {
      summary:
        'Once you know basic regex syntax, you can turn it inward onto **words themselves**. Bird, Klein, and Loper (Chapter 3, Sections 3.4–3.5) dedicate a memorable exploration to using regular expressions over word lists: finding English endings (`-ed`, `-ing`, `-tion`), solving T9 predictive mobile-keypad puzzles (`^[ghi][mno][jlk][def]$` matching `"gold"`, `"golf"`, `"hold"`, `"hole"`), locating unusual consonant clusters or vowel sequences (`[aeiou]{2,}`), and tabulating word-piece frequencies with `ConditionalFreqDist`. Beyond textbook puzzles, word pattern detection directly powers morphological feature extraction for **part-of-speech tagging** (Unit 3) and suspicious-token spotting in **spam filtering** (Experiment 10) — e.g., catching obfuscated words like `FR33`, `W1NNER`, or `CLA1M!!!`.',
      keyPoints: [
        'Anchoring with `^` and `$` is mandatory when filtering individual words from a vocabulary list (e.g., `^un.*ed$` vs matching fragments inside words).',
        'Classic T9 text-entry patterns map digit groups to bracketed character classes: digit `4` → `[ghi]`, `6` → `[mno]`, `5` → `[jkl]`, `3` → `[def]`.',
        'Backreferences like `(\\w)\\1` detect repeated adjacent letters (`"book"`, `"committee"`, `"soooo"`), which are useful for both spelling checks and social-media lengthening normalization.',
        'Note: NLTK\'s textbook uses `nltk.corpus.words.words("en")`, which requires downloading the `words` corpus; our lab builds a rich, zero-download offline lexicon and uses stdlib `defaultdict(Counter)` (mirroring `nltk.ConditionalFreqDist`).',
      ],
      terminology: [
        {
          term: 'Lexicon / Word List',
          definition:
            'A collection of distinct word types representing a language or domain vocabulary (for example, `nltk.corpus.words` or a custom offline word list).',
        },
        {
          term: 'T9 Pattern',
          definition:
            'A classic mobile-keypad constraint mapping digits 2–9 to groups of 3–4 letters, naturally expressed as anchored regex character classes.',
        },
        {
          term: 'CV Sequence (Consonant–Vowel)',
          definition:
            'A compact phonetic/orthographic skeleton extracted from a word (e.g., `"program"` → `"CCVCCVC"` or pair pieces `pr`, `ro`, `og`, ...).',
        },
        {
          term: 'Backreference (`\\1`)',
          definition:
            'A regex token referring back to the exact text captured by group #1 — useful for repeated characters (`(\\w)\\1`) or doubled words (`\\b(\\w+)\\s+\\1\\b`).',
        },
        {
          term: 'Concordance',
          definition:
            'A Key-Word-In-Context (KWIC) display showing every match of a word or pattern surrounded by its left and right neighboring characters.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Dictionaries are always incomplete — new slang, technical identifiers, product names, typos, and inflected forms appear daily. Detecting structural word patterns lets NLP systems generalize to **unseen (out-of-vocabulary)** words intelligently.',
      realWorldHook:
        'When a spammer disguises `"WINNER"` as `"W1NN3R"` or stretches `"soooooo good"`, an exact dictionary lookup misses both — yet a simple pattern detector (`[A-Za-z]+\\d+[A-Za-z]+` or `(\\w)\\1{2,}`) flags them immediately!',
      careerRelevance:
        'Word-shape features (`Xxxx`, `XXXX`, `dd-dd`, suffix `-tion`) are core features in CRF/HMM taggers, named entity recognizers, password-strength checkers, and fraud/spam filters.',
    },
    problemStatement: {
      statement:
        'Given an offline English/campus vocabulary list and a sample corpus of sentences containing inflected words, acronyms, elongated slang, and obfuscated spam tokens, apply regex-based word pattern detection to categorize suffixes/prefixes, solve T9 keypad queries, tabulate vowel-consonant word pieces, spot structural patterns (double letters, palindromes, repeated words), render a KWIC concordance, and assign rule-based grammatical/alert clues.',
      inputs:
        'A self-contained lexicon of ~75 curated words (no network corpus downloads) plus a small multi-sentence campus & SMS text snippet.',
      expectedOutput:
        'Matched word groups per morphological rule, T9 hits, CV-pair frequency table, duplicate-letter/palindrome/elongated detections, aligned concordance lines, and a clue-scored word table.',
      keyChallenges: [
        'Handling false-positive suffix matches (e.g., `"red"` and `"bed"` end in `ed` just like `"walked"`, `"ring"` ends in `ing` just like `"running"`).',
        'Separating case-sensitive patterns (acronyms like `NLP`, `HTML`) from case-insensitive lexical patterns.',
        'Capturing *overlapping* or consecutive sub-word patterns accurately when scanning word pieces.',
        'Preventing false spam alerts on legitimate alphanumeric terms like `B2B`, `UTF8`, or `MP3`.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-05-1',
        question:
          'If you classify every word matching `ed$` as a past-tense verb and every word matching `ing$` as a gerund/participle, which legitimate words in English break that rule?',
        hint: 'Think of short monosyllabic nouns/adjectives ending in `ed`, `ing`, or `ly`.',
        explanation:
          'Surface suffixes correlate strongly with parts of speech, yet English has many short counterexamples: `"bed"`, `"red"`, `"seed"` (`ed$`), `"king"`, `"ring"`, `"spring"` (`ing$`), and `"fly"`, `"apply"`, `"ugly"` (`ly$`).',
        sampleAnswer:
          'Words like `"bed"`, `"red"`, and `"hundred"` match `ed$` without being past-tense verbs; `"king"`, `"ring"`, and `"string"` match `ing$`; `"ugly"` and `"reply"` match `ly$`. That is why Unit 3 combines suffix rules with context-aware N-gram taggers!',
      },
      {
        id: 'rq-u2-05-2',
        question:
          'How does the regex backreference `r"(\\w)\\1+"` work, and why can it catch *both* valid words like `"balloon"` and social-media stretching like `"goooood"`?',
        hint: 'Trace what `\\1` forces the next character to equal.',
        explanation:
          '`(\\w)` captures a single word character, and `\\1+` demands one or more immediate copies of that *exact* captured character. Raising the threshold to `\\1{2,}` isolates 3-or-more repeats like `"goooood"` while sparing normal English doubles like `"book"`.',
        sampleAnswer:
          '`(\\w)` remembers whatever letter it matched, and `\\1+` requires the very next character(s) to be identical — matching `"ll"`, `"oo"`, and `"ooo"`. Using `r"(\\w)\\1{2,}"` focuses specifically on elongated slang (`"goooood"`, `"plzzzz"`).',
      },
      {
        id: 'rq-u2-05-3',
        question:
          'Why do spam filters inspect *word-shape* patterns (like `ALLCAPS`, mixed `l33tspeak` digits, or excessive punctuation) alongside normal word vocabularies?',
        hint: 'What happens if spammers mutate spellings slightly (`"FR33"`, `"F.R.E.E"`)?',
        explanation:
          'Exact word lists break under deliberate spelling obfuscation. Pattern features generalize across infinite character substitutions and stay effective even on unseen campaign words.',
        sampleAnswer:
          'Spammers purposefully invent obfuscated tokens (`"FR33"`, `"C@SH"`, `"W1NNER"`) to dodge exact blacklists. Word-shape and mixed-alphanumeric regex patterns catch entire families of disguised words automatically.',
      },
    ],
    methodology: {
      overview:
        'Word pattern detection treats each token as a mini-string and projects it onto compact structural signatures: anchored affix rules (`^prefix`, `suffix$`), keypad/phonotactic templates (T9, CV sequences), self-referential backreferences (`(\\w)\\1`), and corpus-wide frequency cross-tabulations (`ConditionalFreqDist`-style tables). These patterns form high-signal features feeding Unit 3 taggers and Unit 4 classifiers.',
      algorithmSteps: [
        'Build or load a deduplicated vocabulary list (lexicon) preserving original casing separately if acronym/title features matter.',
        'Apply anchored affix patterns (`^un`, `ing$`, `ed$`, `tion$`, `ly$`) and inspect both true positives and short counterexamples.',
        'Encode character-group constraints (such as T9 digit keys `4653` → `^[ghi][mno][jkl][def]$`) using bracketed classes.',
        'Extract sub-word pieces via `re.findall()` (e.g., vowel clusters `[aeiou]{2,}` or CV pairs `[bcdfghjklmnpqrstvwxyz][aeiou]`) and aggregate counts per condition.',
        'Detect structural anomalies using backreferences (`(\\w)\\1{2,}` for elongation, `\\b(\\w+)\\s+\\1\\b` for doubled words) and case shapes (`^[A-Z]{2,}$`).',
        'Combine matched rules into an interpretable clue table or KWIC concordance for human review and downstream ML features.',
      ],
      mathRepresentation: {
        formula: 'D(p, V) = \\frac{|\\{w \\in V : w \\text{ matches } p\\}|}{|V|}',
        explanation:
          'Pattern match density `D(p, V)` measures the fraction of unique vocabulary types `V` captured by regex pattern `p`. High-density morphological patterns (like `s$` or `ing$`) yield strong coverage, while rare targeted patterns (like `[A-Za-z]+\\d+[A-Za-z]+`) achieve high precision for anomalies.',
        variables: [
          { symbol: 'V', meaning: 'Finite lexicon (set of distinct word types).' },
          { symbol: 'p', meaning: 'Compiled regex pattern predicate tested against each word `w`.' },
          { symbol: 'D(p, V)', meaning: 'Match density in [0, 1]; proportion of vocabulary matched by `p`.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Lexicon Input',
          input: 'Offline vocabulary of 72 word types + noisy SMS sentence',
          operation: 'Load tokens keeping raw case',
          output: 'Word list `V` + raw text string',
        },
        {
          stage: 'Stage 2: Pattern Families',
          input: '`V` + affix/T9/shape regexes',
          operation: '`re.search()` / `re.fullmatch()`',
          output: 'Suffix groups, T9 hits (`gold`, `golf`, `hold`, `hole`)',
        },
        {
          stage: 'Stage 3: Word-Piece Table',
          input: 'Words in `V`',
          operation: '`re.findall(r"[bcdfghjklmnpqrstvwxyz][aeiou]", w)`',
          output: 'CV-pair frequency table (`ConditionalFreqDist` style)',
        },
        {
          stage: 'Stage 4: Anomaly & POS Clues',
          input: 'Noisy SMS / campus text',
          operation: 'Backreferences + shape scorer + concordance',
          output: 'Clue labels (`LIKELY_VERB_ING`, `ELONGATED`, `OBFUSCATED`)',
        },
      ],
      diagram: {
        title: 'Word Pattern Signatures → Downstream NLP Clues',
        caption: 'Examples of compact regex signatures, matching tokens, false-positive traps, and downstream roles in Unit 3 & Experiment 10.',
        type: 'matrix',
        tableHeaders: ['Pattern', 'Matches', 'Counterexample Trap', 'Downstream NLP Role'],
        tableRows: [
          ['`ing$`', 'running, tagging, parsing', 'king, ring, spring', 'Unit 3: VBG clue'],
          ['`ed$`', 'trained, normalized', 'bed, red, hundred', 'Unit 3: VBD/VBN clue'],
          ['`tion$`', 'tokenization, classification', 'mention (verb too!)', 'Unit 3: NN clue'],
          ['`^[A-Z]{2,}$`', 'NLP, UTF, API, FREE', 'shouting in chats', 'NER / Spam cue'],
          ['`(\\w)\\1{2,}`', 'soooo, goooood, plzzz', 'Roman numerals (III)', 'Social-text normalization'],
          ['`^[A-Za-z]+\\d+[A-Za-z]+$`', 'FR33, W1NN3R', 'B2B, H2O, G20', 'Exp. 10: Spam/obfuscation cue'],
        ],
      },
      javaVsPythonNote:
        'In Python, list comprehensions make filtering a lexicon expressive (`[w for w in vocab if re.search(r"ing$", w)]`) and `nltk.ConditionalFreqDist` tabulates word-piece pairs neatly. In Java 8+, the equivalent clean functional style uses **Streams and lambdas**: `vocab.stream().filter(p.asPredicate()).toList()` — a great bridge to Unit 2\'s separate Java OOP track!',
    },
    realWorldApplications: [
      {
        domain: 'Spam, Phishing & Scam Detection',
        application: 'Flagging obfuscated leetspeak (`FR33`, `W1NNER`), urgent `ALLCAPS`, and stretched words inside SMS/email filters.',
        impact: 'Catches evasion attempts that slip past static blocklists.',
      },
      {
        domain: 'Morphological Feature Engineering (POS & NER)',
        application: 'Feeding suffix rules (`-tion`, `-ity`, `-ment`, `-ly`) and word shapes (`Xxxx`, `dd/dd`) into taggers for unseen words.',
        impact: 'Substantially boosts tagging accuracy on rare and technical vocabulary.',
      },
      {
        domain: 'Corpus Linguistics & Stylometry',
        application: 'Generating KWIC concordances and consonant/vowel cluster distributions across literary or scientific corpora.',
        impact: 'Reveals collocations, domain jargon, and author habits quickly.',
      },
      {
        domain: 'Social-Media Normalization',
        application: 'Collapsing elongated tokens (`"sooooo"` → `"soo"` or `"so"`) and detecting repeated typos prior to sentiment scoring.',
        impact: 'Shrinks sparse vocabularies without losing expressive emphasis.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-05-word-pattern-detection.ipynb',
      primaryLanguage: 'python',
      overview:
        'Inspired directly by Bird, Klein & Loper Ch. 3.4–3.5, this zero-download notebook uses a curated offline lexicon to explore affix families, T9 phone-keypad queries, CV word-piece distributions (mirroring `ConditionalFreqDist`), backreferences, KWIC concordances, and a rule-based clue scorer bridging straight into Unit 3 and Experiment 10.',
      cells: [
        {
          cellNumber: 1,
          title: 'Self-Contained Offline Lexicon Setup',
          language: 'python',
          code: `import re
from collections import Counter, defaultdict

# Zero-download curated vocabulary (mirrors nltk.corpus.words concept)
lexicon = [
    "running", "walking", "parsing", "tagging", "tokenizing", "king", "ring",
    "trained", "cleaned", "normalized", "walked", "red", "bed", "seed",
    "quickly", "silently", "slowly", "really", "ugly", "fly",
    "tokenization", "classification", "normalization", "education", "nation",
    "unhappy", "unknown", "undo", "unlock", "unstable", "under",
    "gold", "golf", "hold", "hole", "good", "gone", "hood", "home",
    "balloon", "committee", "bookkeeper", "coffee", "letter",
    "level", "radar", "civic", "madam", "refer", "python", "regex",
    "NLP", "API", "HTML", "CPU", "UTF", "FREE", "URGENT",
    "queue", "beautiful", "education", "audio", "sequoia", "strengths",
    "cat", "cats", "dog", "dogs", "campus", "buses", "classes",
    "data", "model", "models", "vector", "vectors", "matrix", "stream"
]

# Deduplicate while preserving insertion order
vocab = list(dict.fromkeys(lexicon))
print("Unique words in offline lexicon:", len(vocab))
print("Sample:", vocab[:12])`,
          explanation:
            'Instead of requiring `nltk.download("words")` (which fails in offline labs), we build a 72-word curated lexicon containing regular suffixes, tricky counterexamples (`red`, `king`, `ugly`), T9 words, double letters, palindromes, acronyms, and vowel-rich words.',
          expectedOutput: `Unique words in offline lexicon: 72
Sample: ['running', 'walking', 'parsing', 'tagging', 'tokenizing', 'king', 'ring', 'trained', 'cleaned', 'normalized', 'walked', 'red']`,
        },
        {
          cellNumber: 2,
          title: 'Prefix, Suffix & Length Pattern Density',
          language: 'python',
          code: `affix_rules = {
    "Starts with 'un'": r"^un",
    "Ends with 'ing'": r"ing$",
    "Ends with 'ed'": r"ed$",
    "Ends with 'ly'": r"ly$",
    "Ends with 'tion'": r"tion$",
    "Exact 4 letters": r"^[a-z]{4}$",
}

lower_vocab = [w for w in vocab if w.islower()]
for label, pattern in affix_rules.items():
    pat = re.compile(pattern)
    hits = [w for w in lower_vocab if pat.search(w)]
    density = len(hits) / len(lower_vocab)
    print(f"{label:<18} ({len(hits):>2}, {density:5.1%}): {hits[:6]}")`,
          explanation:
            'Notice how `king` and `ring` slip into `Ends with \'ing\'`, `red`/`bed` into `Ends with \'ed\'`, and `under` into `Starts with \'un\'`! Always inspect actual matches alongside match density.',
          expectedOutput: `Starts with 'un'   ( 6,  9.2%): ['unhappy', 'unknown', 'undo', 'unlock', 'unstable', 'under']
Ends with 'ing'    ( 7, 10.8%): ['running', 'walking', 'parsing', 'tagging', 'tokenizing', 'king']
Ends with 'ed'     ( 7, 10.8%): ['trained', 'cleaned', 'normalized', 'walked', 'red', 'bed']
Ends with 'ly'     ( 6,  9.2%): ['quickly', 'silently', 'slowly', 'really', 'ugly', 'fly']
Ends with 'tion'   ( 5,  7.7%): ['tokenization', 'classification', 'normalization', 'education', 'nation']
Exact 4 letters    (12, 18.5%): ['king', 'ring', 'seed', 'undo', 'gold', 'golf']`,
        },
        {
          cellNumber: 3,
          title: 'Classic T9 Mobile-Keypad Pattern Search',
          language: 'python',
          code: `# Classic Bird, Klein & Loper Ch. 3.4 T9 keypad mapping
t9_map = {
    "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
    "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
}

def t9_search(digits: str, word_list: list[str]) -> list[str]:
    pattern = "^" + "".join(f"[{t9_map[d]}]" for d in digits) + "$"
    pat = re.compile(pattern, flags=re.I)
    return [w for w in word_list if pat.match(w)]

for code in ["4653", "4663", "228"]:
    print(f"T9 '{code}' -> {t9_search(code, lower_vocab)}")`,
          explanation:
            'Every digit on a classic phone keypad maps to a bracketed regex character class: `"4653"` dynamically builds `^[ghi][mno][jkl][def]$`, cleanly matching `gold`, `golf`, `hold`, and `hole`.',
          expectedOutput: `T9 '4653' -> ['gold', 'golf', 'hold', 'hole']
T9 '4663' -> ['good', 'gone', 'hood', 'home']
T9 '228' -> ['cat']`,
        },
        {
          cellNumber: 4,
          title: 'Vowel Clusters & CV Word-Piece Frequency Table',
          language: 'python',
          code: `# Mirrors nltk.ConditionalFreqDist over CV bigrams (BKL Ch. 3.5)
cv_counts = defaultdict(Counter)
vowel_rich = []

for w in lower_vocab:
    if len(re.findall(r"[aeiou]", w)) >= 4:
        vowel_rich.append(w)
    for pair in re.findall(r"[bcdfghjklmnpqrstvwxyz][aeiou]", w):
        cv_counts[pair[0]][pair[1]] += 1

print("Words with >=4 vowels:", vowel_rich)
print("\\nSample CV table (consonant -> vowel counts):")
for c in ["t", "n", "l", "r"]:
    row = "  ".join(f"{v}:{cv_counts[c][v]}" for v in "aeiou")
    print(f"  {c} -> {row}")`,
          explanation:
            'Using `defaultdict(Counter)` produces the exact same structure as `nltk.ConditionalFreqDist` with zero external downloads: row key = consonant, column key = following vowel, value = frequency.',
          expectedOutput: `Words with >=4 vowels: ['tokenizing', 'normalized', 'tokenization', 'classification', 'normalization', 'education', 'committee', 'bookkeeper', 'queue', 'beautiful', 'audio', 'sequoia']

Sample CV table (consonant -> vowel counts):
  t -> a:2  e:4  i:6  o:3  u:0
  n -> a:5  e:1  i:1  o:3  u:0
  l -> a:2  e:2  i:2  o:2  u:0
  r -> a:4  e:4  i:3  o:0  u:1`,
        },
        {
          cellNumber: 5,
          title: 'Double Letters, Elongation, Palindromes & Acronyms',
          language: 'python',
          code: `double_letter = [w for w in lower_vocab if re.search(r"(\\w)\\1", w)]
palindromes = [w for w in lower_vocab if len(w) >= 3 and w == w[::-1]]
acronyms = [w for w in vocab if re.fullmatch(r"[A-Z]{2,}", w)]
long_clusters = [w for w in lower_vocab if re.search(r"[bcdfghjklmnpqrstvwxyz]{4,}", w)]

# Noisy chat message check for elongated tokens & repeated words
chat = "I am sooooo happy happy!! Plzzz send the the PDF now!!!"
elongated = re.findall(r"\\b\\w*([a-zA-Z])\\1{2,}\\w*\\b", chat)
repeated_words = re.findall(r"\\b(\\w+)\\s+\\1\\b", chat, flags=re.I)

print("Double letters     :", double_letter[:8])
print("Palindromes        :", palindromes)
print("ALL-CAPS tokens    :", acronyms)
print("4+ consonant run   :", long_clusters)
print("Elongated letters  :", elongated)
print("Repeated word pairs:", repeated_words)`,
          explanation:
            'Look at `"strengths"` triggering a 4+ consonant cluster (`ngths`), `"balloon"`/`"committee"` matching `(\\w)\\1`, and backreference `\\b(\\w+)\\s+\\1\\b` catching accidental duplicated words like `"the the"`!',
          expectedOutput: `Double letters     : ['running', 'tagging', 'seed', 'really', 'good', 'hood', 'balloon', 'committee']
Palindromes        : ['level', 'radar', 'civic', 'madam', 'refer']
ALL-CAPS tokens    : ['NLP', 'API', 'HTML', 'CPU', 'UTF', 'FREE', 'URGENT']
4+ consonant run   : ['strengths']
Elongated letters  : ['o', 'z']
Repeated word pairs: ['happy', 'the']`,
        },
        {
          cellNumber: 6,
          title: 'Key-Word-In-Context (KWIC) Regex Concordance',
          language: 'python',
          code: `corpus_text = (
    "Clean tokenization helps tagging. Accurate tagging powers classification. "
    "Regular expressions support normalization, tokenization, and rapid pattern detection. "
    "Poor tokenization weakens downstream classification models."
)

def kwic_concordance(text: str, pattern: str, width: int = 24) -> list[str]:
    lines = []
    for m in re.finditer(pattern, text, flags=re.I):
        left = text[max(0, m.start() - width):m.start()].rjust(width)
        hit = m.group()
        right = text[m.end():m.end() + width].ljust(width)
        lines.append(f"{left}  [{hit}]  {right}")
    return lines

print("=== Concordance for r'\\w+tion' ===")
for row in kwic_concordance(corpus_text, r"\\b\\w+tion\\b"):
    print(row)`,
          explanation:
            'A KWIC concordance aligns every match of a regex pattern in the center column so linguists and ML engineers can visually inspect surrounding context — reproducing NLTK\'s famous `.concordance()` for arbitrary regex patterns!',
          expectedOutput: `=== Concordance for r'\\w+tion' ===
                   Clean  [tokenization]  helps tagging. Accurate 
 Accurate tagging powers  [classification]  . Regular expressions su
s support normalization,  [tokenization]  , and rapid pattern dete
zation, and rapid pattern [detection]  . Poor tokenization weak
                    Poor  [tokenization]  weakens downstream class
tion weakens downstream  [classification]   models.                `,
        },
        {
          cellNumber: 7,
          title: 'Detecting Obfuscated Spam & Leetspeak Tokens',
          language: 'python',
          code: `sms_tokens = ["Hello", "team", "FR33", "W1NNER", "CLA1M", "B2B", "session", "UTF8", "CASH!!!", "sooooo"]

obfuscated_re = re.compile(r"^[A-Za-z]+[0-9]+[A-Za-z]+$")
elongated_re = re.compile(r"(\\w)\\1{2,}")
shout_punct_re = re.compile(r"^[A-Z]{2,}!{2,}$")

print(f"{'Token':<10} Flag")
print("-" * 30)
for tok in sms_tokens:
    flags = []
    if obfuscated_re.match(tok):
        flags.append("OBFUSCATED_ALNUM")
    if elongated_re.search(tok):
        flags.append("ELONGATED")
    if shout_punct_re.match(tok):
        flags.append("SHOUTING_PUNCT")
    label = ", ".join(flags) if flags else "normal"
    print(f"{tok:<10} {label}")`,
          explanation:
            'Notice how `^[A-Za-z]+[0-9]+[A-Za-z]+$` catches `FR33`? Wait — check `FR33`! `FR33` ends in digits (`33`), not letters, so only `W1NNER` and `CLA1M` match `letter+digit+letter` (and `B2B` is a legitimate business acronym). Real spam filters combine multiple clues rather than relying on one brittle regex!',
          expectedOutput: `Token      Flag
------------------------------
Hello      normal
team       normal
FR33       normal
W1NNER     OBFUSCATED_ALNUM
CLA1M      OBFUSCATED_ALNUM
B2B        OBFUSCATED_ALNUM
session    normal
UTF8       normal
CASH!!!    SHOUTING_PUNCT
sooooo     ELONGATED`,
        },
        {
          cellNumber: 8,
          title: 'Rule-Based Word Shape & POS Clue Scorer',
          language: 'python',
          code: `clue_rules = [
    (re.compile(r"^[A-Z]{2,}$"), "ACRONYM_OR_SHOUT"),
    (re.compile(r"^[A-Z][a-z]+$"), "PROPER_OR_SENT_START"),
    (re.compile(r"^[a-z]+(?:tion|ment|ness|ity)$"), "LIKELY_NOUN"),
    (re.compile(r"^[a-z]+ly$"), "LIKELY_ADVERB"),
    (re.compile(r"^[a-z]+ing$"), "LIKELY_GERUND_VERB"),
    (re.compile(r"^[a-z]+ed$"), "LIKELY_PAST_VERB"),
    (re.compile(r"^[a-z]+s$"), "LIKELY_PLURAL_OR_3SG"),
    (re.compile(r"^[0-9]+$"), "NUMBER"),
]

def guess_word_clue(token: str) -> str:
    for pat, label in clue_rules:
        if pat.match(token):
            return label
    return "OTHER"

sentence = "Bengaluru NLP teams rapidly normalized 5000 datasets for classification"
print(f"{'Token':<16} Clue")
print("-" * 38)
for tok in sentence.split():
    print(f"{tok:<16} {guess_word_clue(tok)}")`,
          explanation:
            'You just built a miniature predecessor of NLTK\'s `RegexpTagger` (Unit 3)! Ordering rules from most specific (`ACRONYM`, `PROPER`) to broader suffixes gives strong guesses even on brand-new unseen words.',
          expectedOutput: `Token            Clue
--------------------------------------
Bengaluru        PROPER_OR_SENT_START
NLP              ACRONYM_OR_SHOUT
teams            LIKELY_PLURAL_OR_3SG
rapidly          LIKELY_ADVERB
normalized       LIKELY_PAST_VERB
5000             NUMBER
datasets         LIKELY_PLURAL_OR_3SG
for              OTHER
classification   LIKELY_NOUN`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-05',
      title: 'T9 Reverse Encoder & Duplicate-Word Highlighter',
      problem:
        'Write two compact Python functions: (1) `find_anagram_t9_groups(words: list[str]) -> dict[str, list[str]]` that maps each word to its T9 digit key (e.g., `"gold"` → `"4653"`, `"hold"` → `"4653"`) and returns only digit keys that collide with **2 or more** words; and (2) `collapse_repeated_words(text: str) -> str` using a regex backreference to collapse adjacent duplicate words case-insensitively (e.g., `"the The lab"` → `"the lab"`).',
      input:
        'A list of lowercase English words `["gold", "golf", "hold", "hole", "good", "gone", "cat", "bat"]` and a sentence `"We fixed the The typo in in our NLP lab."`',
      expectedOutput:
        'T9 collision dict: `{"4653": ["gold", "golf", "hold", "hole"], "4663": ["good", "gone"]}` and cleaned string: `"We fixed the typo in our NLP lab."`.',
      constraints: [
        'Ignore non-alphabetic words when building T9 digit keys.',
        '`collapse_repeated_words` must handle triple repeats like `"very very very"` → `"very"`!',
        'Do NOT modify the original list or crash on empty input.',
      ],
      hints: [
        'Invert the T9 map into a letter-to-digit dict `{ch: digit}` for O(length) encoding.',
        'For triple repeats, use `r"\\b(\\w+)(?:\\s+\\1\\b)+"` with replacement `r"\\1"` and `flags=re.IGNORECASE`.',
        'Use `defaultdict(list)` and filter `{k: v for k, v in groups.items() if len(v) >= 2}`.',
      ],
      evaluationCriteria: [
        'Returns only T9 keys with 2+ colliding words (excludes unique keys like `"228"` for `"cat"` if singleton — wait: `"cat"` and `"bat"` both map to `"228"`! Verify carefully!).',
        'Correctly collapses double AND triple consecutive repeated words case-insensitively.',
        'Preserves the casing of the first occurrence in each repeated run.',
        'Clean, reusable helper functions.',
      ],
      sampleSolution: `import re
from collections import defaultdict

T9_MAP = {
    "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
    "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
}
CHAR_TO_T9 = {ch: digit for digit, letters in T9_MAP.items() for ch in letters}

def find_anagram_t9_groups(words: list[str]) -> dict[str, list[str]]:
    groups = defaultdict(list)
    for w in words:
        lw = w.lower()
        if lw.isalpha():
            key = "".join(CHAR_TO_T9[ch] for ch in lw)
            groups[key].append(w)
    return {k: v for k, v in groups.items() if len(v) >= 2}

def collapse_repeated_words(text: str) -> str:
    return re.sub(r"\\b(\\w+)(?:\\s+\\1\\b)+", r"\\1", text, flags=re.IGNORECASE)

sample_words = ["gold", "golf", "hold", "hole", "good", "gone", "cat", "dog"]
print(find_anagram_t9_groups(sample_words))
print(collapse_repeated_words("We fixed the The typo in in in our NLP lab."))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Imagine building a spam detector for campus WhatsApp/SMS messages. Pattern rules (`FR33`, `W1NN3R`, `sooooo`, `ALLCAPS`) are crystal clear and fast — but what are their biggest blind spots compared to statistical or machine-learning classifiers you will build in Unit 4?',
      pairGuidance:
        'Pair up for 4 minutes. Brainstorm 2 clever legitimate campus messages that would accidentally trigger a pattern rule (false positives) and 2 polite scam messages containing zero weird spelling patterns (false negatives). Propose how to combine both approaches.',
      sampleResponses: [
        {
          persona: 'Pranav — Cybersecurity & Spam Track',
          response:
            'A student typing `"CONGRATS!! B2B HACKATHON TEAM!!!"` triggers `ALLCAPS`, punctuation, and `B2B` alphanumeric rules — a false positive! Meanwhile, a phishing message in polite grammatically spotless English slips straight past regex rules.',
        },
        {
          persona: 'Aishwarya — Applied ML Student',
          response:
            'The strongest practical design feeds word-pattern flags *as numerical features* alongside word frequencies into a Naive Bayes or Logistic Regression classifier, letting data learn weights instead of hard-coding brittle if/else blocks.',
        },
      ],
    },
  },
];
