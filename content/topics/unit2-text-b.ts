import type { TopicContent } from '@/types/nlp';

export const unit2TextBTopics: TopicContent[] = [
  // =========================================================================
  // TOPIC 6: u2-06 — Applications of Regular Expressions
  // =========================================================================
  {
    id: 'u2-06',
    unitId: 'unit-2',
    order: 6,
    slug: 'applications-of-regular-expressions',
    title: 'Applications of Regular Expressions',
    subtitle: 'Extracting word pieces, finding stem endings, searching tokenized text, and redacting PII with Python re',
    track: 'python',
    estimatedMinutes: 40,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Use `re.findall()` to extract structured word pieces such as vowel sequences, consonant clusters, and morphological stems.',
      'Build searchable token indexes over corpora using NLTK-style angle-bracket regex patterns (e.g., `<a.*><man>`).',
      'Apply `re.sub()` and named capture groups to clean noisy text, standardize dates/phones, and redact personally identifiable information (PII).',
      'Compile reusable regex patterns with `re.compile()` and `re.VERBOSE` for readable, maintainable NLP preprocessing pipelines.',
    ],
    analogy: {
      title: 'Airport Baggage X-Ray & Stamp Station',
      everydayExample:
        'At an airport security belt, an X-ray scanner automatically highlights specific shapes (liquids, laptops, metallic items) inside every suitcase, and customs officers stamp or cover sensitive passport numbers before archiving copies.',
      nlpMapping:
        'Applied regular expressions act as fast pattern scanners over raw text: `re.findall()` highlights and extracts dates, emails, or vowel clusters; `re.search()` locates multi-word linguistic patterns; and `re.sub()` stamps over or normalizes PII and noisy artifacts.',
      keyTakeaway:
        'Combining regex extraction, pattern search, and substitution turns messy raw text into structured, privacy-safe linguistic features.',
    },
    relatedPracticals: ['experiment-01', 'experiment-10'],
    background: {
      summary:
        'Once you know the building blocks of regular expressions (character classes, quantifiers, anchors, and groups), the next step in Bird, Klein, and Loper (Chapter 3, Section 3.5) is applying them to real NLP tasks. Regular expressions excel at four practical applications: (1) extracting word pieces such as vowel sequences, prefixes, and suffixes for morphological analysis; (2) building simple rule-based stemmers that strip inflections like `-ing`, `-ed`, or `-s` while preserving the stem; (3) searching tokenized text for multi-word syntactic or collocation patterns; and (4) cleaning, reformatting, and redacting sensitive entities such as email addresses, phone numbers, URLs, and dates in logs and support tickets.',
      keyPoints: [
        'Use `re.findall()` to collect every non-overlapping match of a pattern (such as vowels, hashtags, emails, or consonant-vowel sequences).',
        'Capture groups `(...)` separate a matched word into meaningful parts (for example, `(stem)(suffix)`), whereas non-capturing groups `(?:...)` keep alternation tidy without altering `findall()` output.',
        'Named capture groups `(?P<name>...)` make complex extraction pipelines self-documenting via `match.groupdict()` and readable backreferences in `re.sub()`.',
        'Always compile frequently reused patterns with `re.compile(..., re.VERBOSE)` so inline comments explain each sub-pattern to your future self and teammates.',
      ],
      terminology: [
        {
          term: 'Capture Group (`(...)`)',
          definition:
            'A parenthesized sub-pattern that remembers the exact substring it matched so you can inspect, reuse, or substitute it separately.',
        },
        {
          term: 'Non-Capturing Group (`(?:...)`)',
          definition:
            'A grouping syntax used for precedence or quantifiers without creating a saved group in `match.groups()` or changing what `re.findall()` returns.',
        },
        {
          term: 'Backreference (`\\1`, `\\g<name>`)',
          definition:
            'A reference inside a regex or replacement string to the text captured by an earlier group — useful for finding doubled words like `the the` or reformatting dates.',
        },
        {
          term: 'PII Redaction',
          definition:
            'Detecting and masking Personally Identifiable Information (emails, phone numbers, IDs) with placeholders like `[EMAIL]` or `[PHONE]` before logging or training models.',
        },
        {
          term: '`re.VERBOSE` Flag',
          definition:
            'A regex compilation flag that ignores unescaped whitespace and `#` comments, turning dense one-line patterns into readable multi-line specifications.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Before training expensive neural models, nearly every production NLP pipeline runs fast, deterministic regex stages: stripping tracking URLs, extracting invoice numbers, redacting customer phone numbers for privacy compliance, and mining candidate domain terms.',
      realWorldHook:
        'Imagine triaging 10,000 campus IT helpdesk emails. With three well-tested compiled regexes, you can instantly pull ticket IDs, extract affected software names, and mask every student email and phone number before feeding the anonymized text to a classifier.',
      careerRelevance:
        'NLP engineers, security analysts, and data engineers use applied regex daily for log parsing, PII scrubbing, feature engineering, weak supervision labeling functions, and rule-based information extraction.',
    },
    problemStatement: {
      statement:
        'Given a collection of noisy campus helpdesk messages containing dates, ticket IDs, URLs, email addresses, Indian phone numbers, and repeated words, build a modular Python regex pipeline that extracts structured entities, strips morphological suffixes to inspect stems, searches for simple phrase patterns in tokenized text, and outputs a PII-redacted version ready for downstream NLP.',
      inputs:
        'A list of raw English/campus support messages containing mixed-case text, emails, phone numbers, ISO/slash dates, URLs, hashtags, and English inflected words.',
      expectedOutput:
        'Extracted word pieces (vowel clusters & stems), a dictionary of structured entities per message, matched phrase concordances, and clean PII-redacted strings with consistent placeholders.',
      keyChallenges: [
        'Preventing `re.findall()` from returning only inner group tuples when parentheses are added for alternation (solved with `(?:...)`).',
        'Handling greedy vs. lazy quantifiers (`.*` vs. `.*?`) so matches stop at the intended delimiter instead of swallowing the rest of the line.',
        'Avoiding false positives when matching phone numbers, dates, or suffixes (for example, stemming `ring` must not strip `ing` to `r`).',
        'Ensuring regex order matters during redaction so URLs or emails are masked cleanly before broader numeric rules run.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-06-1',
        question:
          'Why does `re.findall(r"(ing|ed|es)$", "running")` return `["ing"]`, whereas `re.findall(r"(?:[a-z]+)(ing|ed)$", "running")` also drops the stem unless you capture it explicitly?',
        hint: 'Remember the special rule of `re.findall()` whenever a pattern contains one or more capturing groups.',
        explanation:
          'In Python, `re.findall()` returns full matches only when there are zero capturing groups. With one group it returns only that group\'s text; with two or more groups it returns a list of tuples containing each group.',
        sampleAnswer:
          'When capturing groups are present, `re.findall()` switches from returning the full matched string to returning only the captured substring(s). To keep the full match while still grouping an alternation, use a non-capturing group `(?:...)`; to get both stem and suffix, put each in its own capturing group `^(.*?)(ing|ed|es)$`.',
      },
      {
        id: 'rq-u2-06-2',
        question:
          'A naive stemmer uses `re.sub(r"(ing|ed|s)$", "", word)`. Give two English words where this breaks linguistically and explain how you would guard against it.',
        hint: 'Think of short monosyllables like `sing` or `gas`, or words whose root ends in a doubled consonant like `running`.',
        explanation:
          'Short words like `sing`, `bed`, `is`, and `bus` end with letters that look like suffixes but are actually part of the root. Checking minimum stem length or counting vowel clusters prevents over-stemming.',
        sampleAnswer:
          'It turns `sing` into `s`, `bed` into `b`, and `gas` into `ga`. You can guard against over-stemming by requiring the stem to be at least 3 characters (or contain at least one vowel) before stripping the suffix.',
      },
      {
        id: 'rq-u2-06-3',
        question:
          'In a privacy pipeline, why should you match and redact emails and URLs *before* running a generic number-redaction regex like `\\b\\d{6,}\\b`?',
        hint: 'What happens if an email address or URL contains a long sequence of digits?',
        explanation:
          'If generic digit redaction runs first, an email like `roll20260412@campus.edu` or a URL query ID gets partially mangled into `roll[NUM]@campus.edu`, potentially confusing downstream entity trackers.',
        sampleAnswer:
          'Specific, structured patterns (URLs, emails, ticket IDs) should run before broad fallback patterns (plain digit runs) so each sensitive entity is cleanly replaced with the most accurate placeholder without partial corruption.',
      },
    ],
    methodology: {
      overview:
        'Applied regex follows an extract-search-transform workflow: design and compile readable patterns with raw strings (`r"..."`), verify boundary anchors (`\\b`, `^`, `$`) against tricky edge cases, extract structured pieces or match spans with `findall()` / `finditer()`, and apply ordered `re.sub()` transformations for cleaning and redaction.',
      algorithmSteps: [
        'Inspect a representative sample of raw text to catalog target patterns (word pieces, suffixes, dates, emails, phones, duplicate words) and edge cases.',
        'Draft each pattern using raw Python strings (`r"..."`), explicit word boundaries (`\\b`), and non-capturing groups (`(?:...)`) where needed.',
        'Compile patterns with `re.compile()` and `re.VERBOSE` for readability and repeated-loop performance.',
        'Use `re.finditer()` or named groups `(?P<name>...)` to extract matches along with exact `(start, end)` character offsets for auditing.',
        'For rule-based stemming and phrase search, pair capture groups with minimal stem-length checks or simple `<tag>`-style token search helpers.',
        'Apply `re.sub()` transformations in specificity order (URLs -> emails -> phones -> dates -> whitespace) and assert zero unredacted leaks remain.',
      ],
      mathRepresentation: {
        formula: 'P_{\\text{match}} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}, \\quad R_{\\text{match}} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}',
        explanation:
          'Every applied regex extractor trades off precision (avoiding false positives like matching a version number as a date) against recall (catching every true entity variation).',
        variables: [
          { symbol: '\\text{TP}', meaning: 'True positives: substrings correctly matched by the regex pattern.' },
          { symbol: '\\text{FP}', meaning: 'False positives: non-target substrings mistakenly matched by an overly broad pattern.' },
          { symbol: '\\text{FN}', meaning: 'False negatives: valid target substrings missed by an overly strict pattern.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: '"Ticket #NLP-402: Email ananya.r26@campus.edu or call +91-9876543210 about the the login error."',
          operation: 'Load noisy support ticket string',
          output: 'Unstructured string with PII, ID, and typo',
        },
        {
          stage: 'Stage 2: Entity Extraction',
          input: 'Raw support ticket string',
          operation: 'Apply compiled named-group patterns via `findall` / `finditer`',
          output: '{ticket: "NLP-402", email: "ananya.r26@campus.edu", phone: "+91-9876543210"}',
        },
        {
          stage: 'Stage 3: Normalization & Redaction',
          input: 'Raw string + ordered `re.sub()` rules',
          operation: 'Mask email/phone, fix doubled word via backreference `\\b(\\w+)\\s+\\1\\b`',
          output: '"Ticket #NLP-402: Email [EMAIL] or call [PHONE] about the login error."',
        },
        {
          stage: 'Stage 4: Stemming / Piece Analysis',
          input: 'Tokenized clean words (e.g., `["running", "logged", "errors"]`)',
          operation: 'Extract `(stem, suffix)` with guard length check',
          output: '[("runn", "ing"), ("logg", "ed"), ("error", "s")]',
        },
      ],
      diagram: {
        title: 'Applied Regex Processing Pipeline',
        caption: 'Ordered extraction, phrase search, stemming, and PII redaction over raw text.',
        type: 'flow',
        nodes: [
          { id: 'raw', label: 'Raw Text', sublabel: 'Tickets / Logs / Essays' },
          { id: 'compile', label: 'Compile Patterns', sublabel: 're.compile(..., VERBOSE)', highlight: true },
          { id: 'extract', label: 'Extract Pieces', sublabel: 'findall() / finditer()' },
          { id: 'redact', label: 'Transform & Redact', sublabel: 're.sub() + backrefs', highlight: true },
          { id: 'out', label: 'Clean Features', sublabel: 'Structured Dict + Safe Text' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Healthcare & Legal NLP',
        application: 'Automated de-identification scrubs patient names, phone numbers, MRNs, and case IDs before clinical notes are used in research.',
        impact: 'Protects user privacy and supports regulatory compliance (HIPAA/GDPR/DPDP Act) with transparent, auditable rules.',
      },
      {
        domain: 'Software Engineering & Log Analytics',
        application: 'Parsing server logs, stack traces, IP addresses, HTTP status codes, and timestamps at millions of lines per second.',
        impact: 'Turns unstructured terminal output into real-time dashboards and automated alerting triggers.',
      },
      {
        domain: 'Finance & E-Commerce',
        application: 'Extracting invoice numbers, GST/PAN patterns, currency amounts, and order IDs from receipts and support chats.',
        impact: 'Accelerates automated ticket routing, fraud checks, and reconciliation without waiting for heavy LLM inference.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-06-regex-applications.ipynb',
      primaryLanguage: 'python',
      overview:
        'Eight offline-safe Python cells demonstrating word-piece extraction, safe suffix stemming, corpus-style phrase searching, date reformatting with named groups, duplicate-word cleanup, and ordered PII redaction.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Sample Helpdesk Corpus',
          language: 'python',
          code: `import re
from collections import Counter

tickets = [
    "Ticket #NLP-101 (2026-08-14): Contact meera.k@campus.edu or +91-9876543210 for the the lab link https://labs.campus.edu/nlp.",
    "Ticket #NLP-102 (2026/08/15): Reset password for arjun_24@campus.edu. Calls on 9123456789 failed.",
    "Ticket #NLP-103 (2026-08-16): Students are running, testing, and logging results using clean scripts.",
]

print(f"Loaded {len(tickets)} offline sample tickets.")
for t in tickets:
    print(" -", t[:70] + ("..." if len(t) > 70 else ""))`,
          explanation:
            'We import only standard-library `re` and `Counter` so every cell runs offline in Google Colab or local Python without extra installs.',
          expectedOutput: `Loaded 3 offline sample tickets.
 - Ticket #NLP-101 (2026-08-14): Contact meera.k@campus.edu or +91-987654...
 - Ticket #NLP-102 (2026/08/15): Reset password for arjun_24@campus.edu. ...
 - Ticket #NLP-103 (2026-08-16): Students are running, testing, and loggi...`,
        },
        {
          cellNumber: 2,
          title: 'Extracting Word Pieces: Vowel Sequences & Frequencies',
          language: 'python',
          code: `words = ["processing", "beautiful", "education", "language", "rhythm", "queues"]

# Extract consecutive vowel clusters (non-capturing not needed here)
vowel_cluster_re = re.compile(r"[aeiou]+", re.IGNORECASE)

all_clusters = []
for w in words:
    clusters = vowel_cluster_re.findall(w)
    all_clusters.extend(c.lower() for c in clusters)
    print(f"{w:12s} -> {clusters}")

print("\\nTop vowel clusters:", Counter(all_clusters).most_common(5))`,
          explanation:
            'Matching `[aeiou]+` finds contiguous vowel clusters (a classic NLTK Ch. 3.5 example). Counting these clusters helps phonotactic and syllable-structure analysis.',
          expectedOutput: `processing   -> ['o', 'e', 'i']
beautiful    -> ['eau', 'i', 'u']
education    -> ['e', 'u', 'a', 'io']
language     -> ['a', 'ua', 'e']
rhythm       -> []
queues       -> ['ueue']

Top vowel clusters: [('e', 3), ('i', 2), ('u', 2), ('a', 2), ('o', 1)]`,
        },
        {
          cellNumber: 3,
          title: 'Safe Rule-Based Stemming with Capture Groups',
          language: 'python',
          code: `stem_re = re.compile(r"^(.*?)(ing|ly|ed|ious|ies|ive|es|s|ment)$")

def regex_stem(word: str) -> tuple[str, str]:
    match = stem_re.match(word.lower())
    if match:
        stem, suffix = match.groups()
        # Guard: avoid destroying short roots like 'sing', 'bed', 'gas'
        if len(stem) >= 3 and re.search(r"[aeiou]", stem):
            return stem, suffix
    return word.lower(), ""

test_words = ["processing", "running", "sing", "testing", "bed", "scripts", "gas", "beautifully"]
for w in test_words:
    stem, suffix = regex_stem(w)
    print(f"{w:12s} -> stem={stem:10s} suffix={suffix!r}")`,
          explanation:
            'The lazy quantifier `.*?` ensures the suffix group captures the ending rather than being swallowed by the stem. Adding a minimum length and vowel guard protects short roots like `sing`, `bed`, and `gas`.',
          expectedOutput: `processing   -> stem=process    suffix='ing'
running      -> stem=runn       suffix='ing'
sing         -> stem=sing       suffix=''
testing      -> stem=test       suffix='ing'
bed          -> stem=bed        suffix=''
scripts      -> stem=script     suffix='s'
gas          -> stem=gas        suffix=''
beautifully  -> stem=beautiful  suffix='ly'`,
        },
        {
          cellNumber: 4,
          title: 'Searching Tokenized Text with Angle-Bracket Patterns',
          language: 'python',
          code: `# Lightweight offline equivalent of NLTK's Text.findall("<det><adj>*<noun>")
def token_search(tokens: list[str], pattern: str) -> list[str]:
    tagged = " ".join(f"<{t}>" for t in tokens)
    # Replace user spaces between tags with optional space inside regex
    regex_pat = pattern.replace("> <", r">\\s+<")
    # Match word characters inside angle brackets for .* style wildcards
    matches = re.findall(regex_pat, tagged)
    return [re.sub(r"[<>]", "", m) for m in matches]

sample_tokens = "a clean script found a fast parser and the new lab model".split()
print("All 'a <word>' pairs :", token_search(sample_tokens, r"<a> <[^>]+>"))
print("All '<adj> <noun>'   :", token_search(sample_tokens, r"<clean|fast|new> <[^>]+>"))`,
          explanation:
            'Wrapping tokens as `<word>` lets regex match across multi-word token boundaries cleanly — the exact trick NLTK\'s `Text.findall()` uses internally for concordancing phrases.',
          expectedOutput: `All 'a <word>' pairs : ['a clean', 'a fast']
All '<adj> <noun>'   : ['clean script', 'fast parser', 'new lab']`,
        },
        {
          cellNumber: 5,
          title: 'Extracting Entities with Named Groups & re.VERBOSE',
          language: 'python',
          code: `entity_re = re.compile(
    r"""
    (?P<ticket>\\#NLP-\\d{3})                 |   # Ticket ID
    (?P<date>\\b\\d{4}[-/]\\d{2}[-/]\\d{2}\\b) |   # YYYY-MM-DD or YYYY/MM/DD
    (?P<url>https?://\\S+?)                   |   # Simple HTTP/HTTPS URL
    (?P<email>[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}) |
    (?P<phone>(?:\\+91[-\\s]?)?[6-9]\\d{9}\\b)    # Indian 10-digit mobile
    """,
    re.VERBOSE,
)

for idx, text in enumerate(tickets[:2], start=1):
    found = [(m.lastgroup, m.group()) for m in entity_re.finditer(text)]
    print(f"Ticket {idx}: {found}")`,
          explanation:
            'Using `re.VERBOSE` with named groups turns a dense pattern into a readable mini-schema. Notice the lazy `\\S+?` on URLs and putting `url`/`email` before `phone` to prevent partial overlap.',
          expectedOutput: `Ticket 1: [('ticket', '#NLP-101'), ('date', '2026-08-14'), ('email', 'meera.k@campus.edu'), ('phone', '+91-9876543210'), ('url', 'https://labs.campus.edu/nlp.')]
Ticket 2: [('ticket', '#NLP-102'), ('date', '2026/08/15'), ('email', 'arjun_24@campus.edu'), ('phone', '9123456789')]`,
        },
        {
          cellNumber: 6,
          title: 'Standardizing Dates & Fixing Doubled Words via Backreferences',
          language: 'python',
          code: `def standardize_date(text: str) -> str:
    # Convert YYYY/MM/DD or YYYY-MM-DD to DD-MM-YYYY
    return re.sub(
        r"\\b(?P<y>\\d{4})[-/](?P<m>\\d{2})[-/](?P<d>\\d{2})\\b",
        r"\\g<d>-\\g<m>-\\g<y>",
        text,
    )

def fix_doubled_words(text: str) -> str:
    # Case-insensitive backreference catches 'the the' or 'The the'
    return re.sub(r"\\b(\\w+)\\s+\\1\\b", r"\\1", text, flags=re.IGNORECASE)

sample = "On 2026/08/15 we opened the the report and sent it to to QA."
step1 = standardize_date(sample)
step2 = fix_doubled_words(step1)
print("Before:", sample)
print("After :", step2)`,
          explanation:
            'Named backreferences `\\g<d>` rearrange date parts clearly, while `\\b(\\w+)\\s+\\1\\b` detects accidental consecutive duplicate words in noisy transcripts or student essays.',
          expectedOutput: `Before: On 2026/08/15 we opened the the report and sent it to to QA.
After : On 15-08-2026 we opened the report and sent it to QA.`,
        },
        {
          cellNumber: 7,
          title: 'Ordered PII Redaction Pipeline',
          language: 'python',
          code: `REDACTION_RULES = [
    (re.compile(r"https?://[^\\s.,;)]+"), "[URL]"),
    (re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}"), "[EMAIL]"),
    (re.compile(r"(?:\\+91[-\\s]?)?[6-9]\\d{9}\\b"), "[PHONE]"),
    (re.compile(r"\\b(\\w+)\\s+\\1\\b", re.IGNORECASE), r"\\1"),
]

def redact_ticket(text: str) -> str:
    cleaned = text
    for pattern, repl in REDACTION_RULES:
        cleaned = pattern.sub(repl, cleaned)
    return cleaned

for t in tickets:
    print(redact_ticket(t))`,
          explanation:
            'Notice how we refined the URL pattern to `[^\\s.,;)]+` so trailing sentence punctuation (`.`) stays outside `[URL]`. Running URLs before emails and phones avoids accidental partial masks.',
          expectedOutput: `Ticket #NLP-101 (2026-08-14): Contact [EMAIL] or [PHONE] for the lab link [URL].
Ticket #NLP-102 (2026/08/15): Reset password for [EMAIL]. Calls on [PHONE] failed.
Ticket #NLP-103 (2026-08-16): Students are running, testing, and logging results using clean scripts.`,
        },
        {
          cellNumber: 8,
          title: 'Mini-Audit: Verifying Zero PII Leaks & Counting Redactions',
          language: 'python',
          code: `redacted_docs = [redact_ticket(t) for t in tickets]
combined = "\\n".join(redacted_docs)

# Count placeholder tags inserted
placeholder_counts = Counter(re.findall(r"\\[(?:URL|EMAIL|PHONE)\\]", combined))

# Assert zero remaining '@' emails or 10-digit Indian phone numbers
remaining_emails = re.findall(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+", combined)
remaining_phones = re.findall(r"(?:\\+91[-\\s]?)?[6-9]\\d{9}\\b", combined)

print("Placeholders inserted:", dict(placeholder_counts))
print("Remaining emails     :", remaining_emails)
print("Remaining phones     :", remaining_phones)
assert not remaining_emails and not remaining_phones, "PII leak detected!"
print("Audit PASSED: All sample tickets are safe for downstream NLP.")`,
          explanation:
            'Always pair regex redaction with an automated audit assertion. Verifying zero residual patterns ensures a typo in one rule never ships unredacted user data into a dataset.',
          expectedOutput: `Placeholders inserted: {'[EMAIL]': 2, '[PHONE]': 2, '[URL]': 1}
Remaining emails     : []
Remaining phones     : []
Audit PASSED: All sample tickets are safe for downstream NLP.`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-06',
      title: 'Build a Regex Citation & Handle Cleaner',
      problem:
        'Write a Python function `clean_academic_post(text)` that (1) extracts all hashtags (e.g., `#NLP2026`) and `@mentions` into separate lists, (2) normalizes year-only bracket citations like `[2024]` to `(2024)`, and (3) redacts any email addresses with `[EMAIL]`.',
      input:
        '"Great talk by @DrRao on regex [2024]! Slides at rao@uni.edu #NLP #Python2026"',
      expectedOutput:
        'A dictionary containing `cleaned_text`, `mentions`, and `hashtags`.',
      constraints: [
        'Use only Python standard-library `re`.',
        'Do not confuse the email domain (`@uni.edu`) with an `@mention`!',
        'Preserve punctuation outside the matched tokens.',
      ],
      hints: [
        'Use a negative lookbehind `(?<![A-Za-z0-9._%+-])@[A-Za-z_][A-Za-z0-9_]*` for mentions so emails are not matched as handles.',
        'Or redact emails first before extracting mentions!',
      ],
      evaluationCriteria: [
        'Correctly extracts `@DrRao` without falsely extracting `@uni`.',
        'Converts `[2024]` to `(2024)` using a capture group backreference.',
        'Redacts `rao@uni.edu` to `[EMAIL]` and extracts both hashtags.',
      ],
      sampleSolution: `import re

def clean_academic_post(text: str) -> dict:
    # Step 1: Redact emails first so @domain is never mistaken for a mention
    cleaned = re.sub(
        r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}",
        "[EMAIL]",
        text,
    )
    # Step 2: Extract mentions and hashtags
    mentions = re.findall(r"(?<![\\w.])@[A-Za-z_][A-Za-z0-9_]*", cleaned)
    hashtags = re.findall(r"#[A-Za-z][A-Za-z0-9_]*", cleaned)
    # Step 3: Normalize [YYYY] citations to (YYYY)
    cleaned = re.sub(r"\\[(\\d{4})\\]", r"(\\1)", cleaned)
    return {
        "cleaned_text": cleaned,
        "mentions": mentions,
        "hashtags": hashtags,
    }

sample = "Great talk by @DrRao on regex [2024]! Slides at rao@uni.edu #NLP #Python2026"
print(clean_academic_post(sample))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Suppose your team is building a clinical note anonymizer. Would you rely solely on regular expressions, solely on a machine-learning NER model, or a hybrid of both? Why?',
      pairGuidance:
        'With a partner, list two PII types where regex clearly beats ML (high precision, structured format) and two PII types where ML clearly beats regex (ambiguous free-text names or rare abbreviations).',
      sampleResponses: [
        {
          persona: 'Systems-Focused Student',
          response:
            'Regex is unbeatable for structured IDs like email addresses, Aadhaar/phone patterns, and ISO dates because it is fast, explainable, and requires zero training data. I would run regex first for guaranteed structured matches.',
        },
        {
          persona: 'ML-Focused Student',
          response:
            'Human names and hospital nicknames vary wildly without fixed punctuation. A hybrid pipeline gives us the best of both worlds: regex catches structured patterns deterministically, while an NER model catches contextual names like "Saw Priya near Ward 3."',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 7: u2-07 — Text Normalization
  // =========================================================================
  {
    id: 'u2-07',
    unitId: 'unit-2',
    order: 7,
    slug: 'text-normalization',
    title: 'Text Normalization',
    subtitle: 'Case folding, Unicode cleanup, contraction expansion, stemming vs. lemmatization, and stopword trade-offs',
    track: 'python',
    estimatedMinutes: 45,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Explain why text normalization reduces vocabulary sparsity and improves feature consistency in NLP.',
      'Apply lowercasing, `casefold()`, Unicode NFKC normalization, contraction expansion, and whitespace/punctuation cleanup safely.',
      'Contrast rule-based stemming (Porter-style suffix stripping) with dictionary/morphology-based lemmatization.',
      'Justify when *not* to lowercase, remove stopwords, or stem (e.g., sentiment negation, NER, and legal texts).',
    ],
    analogy: {
      title: 'Standardizing Library Index Cards',
      everydayExample:
        'Imagine three volunteers labeling books on the same topic as "AI", "A.I.", and "ai — Intro!". A librarian standardizes the spellings into a single canonical shelf code so a reader searching once finds all three books together.',
      nlpMapping:
        'Raw tokens like `Running`, `running`, `runs`, and `café` (decomposed vs. precomposed Unicode) look completely different to a computer. Text normalization maps equivalent surface forms to a canonical representation so frequency counts and models pool evidence instead of splitting it.',
      keyTakeaway:
        'Normalize deliberately: every normalization step reduces noise, but aggressive normalization can also erase meaning.',
    },
    relatedPracticals: ['experiment-01', 'experiment-03', 'experiment-04'],
    background: {
      summary:
        'Text normalization (Bird, Klein, and Loper, Chapter 3, Section 3.6) is the process of transforming text into a single canonical (standard) form before analysis or modeling. In raw text, the same underlying word appears in many variants: `NLP`, `nlp`, `Nlp`, `wasn\'t` vs. `was not`, `cats` vs. `cat`, or accented Unicode strings encoded in two different byte sequences. Core normalization steps include Unicode normalization (NFC/NFKC), case folding, contraction expansion, punctuation/number handling, stopword decisions, and morphological normalization (stemming or lemmatization). Crucially, normalization is task-dependent: removing `"not"` during stopword filtering destroys sentiment analysis, and lowercasing `"Apple"` vs. `"apple"` harms Named Entity Recognition.',
      keyPoints: [
        'Use `unicodedata.normalize("NFKC", text)` to fold visually identical Unicode forms (like full-width letters or decomposed accents) into canonical characters.',
        'Prefer `.casefold()` over `.lower()` for multilingual case-insensitive matching (for example, German `"Straße".casefold() == "strasse"`).',
        '**Stemming** chops word endings quickly using heuristic rules (`studies` -> `studi`), whereas **lemmatization** maps words to real dictionary base forms (`studies` -> `study`, `better` -> `good`).',
        'Never treat stopword removal or aggressive lowercasing as mandatory defaults; keep negations (`not`, `no`, `never`) for sentiment tasks and casing cues for NER.',
      ],
      terminology: [
        {
          term: 'Canonical Form',
          definition:
            'A single standardized representation chosen for multiple surface variants (e.g., mapping `colour` and `color`, or `don\'t` and `do not`).',
        },
        {
          term: 'Case Folding',
          definition:
            'Converting text to a caseless form via `str.casefold()` so case-insensitive comparisons work properly across Unicode scripts.',
        },
        {
          term: 'Stemming',
          definition:
            'Heuristic removal of prefixes/suffixes to produce a word stem that may not be a valid dictionary word (e.g., `happily` -> `happili`).',
        },
        {
          term: 'Lemmatization',
          definition:
            'Vocabulary- and grammar-aware normalization that returns a valid dictionary headword (lemma), such as `ran` -> `run` or `mice` -> `mouse`.',
        },
        {
          term: 'Over-normalization',
          definition:
            'Removing useful linguistic distinctions — such as turning `"not good"` into `"good"` or collapsing proper noun `"US"` into pronoun `"us"`.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Without normalization, a bag-of-words model treats `"Email"`, `"email"`, `"emails"`, and `"EMAIL!"` as four unrelated dimensions. That inflates vocabulary size, dilutes word statistics, and hurts recall on small datasets.',
      realWorldHook:
        'In a search engine or campus FAQ chatbot, a student might type `"How do I apply for hostels?"` while the official document says `"Applying for Hostel Accommodation"`. Normalization lets both queries match the same underlying concepts `apply` and `hostel`.',
      careerRelevance:
        'Feature engineering pipelines for search indexing (Elasticsearch/Lucene), spam detection, sentiment analysis, and Retrieval-Augmented Generation (RAG) rely heavily on carefully tuned normalization choices.',
    },
    problemStatement: {
      statement:
        'Given noisy product/course reviews containing mixed casing, smart quotes, decomposed Unicode accents, contractions (`don\'t`, `it\'s`), elongated words (`soooo`), and inflected verbs/nouns, build a configurable offline Python normalization pipeline that tracks vocabulary reduction and compares raw tokens, stemmed tokens, and lemmatized tokens side by side.',
      inputs:
        'A list of raw review sentences featuring inconsistent casing, Unicode variants, contractions, punctuation, stopwords, and morphological inflections.',
      expectedOutput:
        'Clean normalized text, token lists under both stemming and lemmatization, vocabulary size reduction metrics, and a clear check preserving sentiment negation words (`not`, `never`).',
      keyChallenges: [
        'Choosing the right normalization strength so vocabulary shrinks without destroying sentiment (`"not great"` vs. `"great"`).',
        'Deciding when to keep numbers, currency symbols (`₹`), or capitalization (`Apple` vs. `apple`).',
        'Comparing fast rule-based stemming against slower, cleaner dictionary lemmatization.',
        'Ensuring contractions are expanded *before* stripping apostrophes or punctuation.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-07-1',
        question:
          'Why must contraction expansion (`"don\'t"` -> `"do not"`) happen *before* punctuation stripping?',
        hint: 'What happens to `"don\'t"` if you strip all punctuation first?',
        explanation:
          'If punctuation is stripped first, `"don\'t"` becomes `"dont"`, which no longer matches a contraction dictionary entry like `"don\'t"` and loses the explicit negation token `"not"`.',
        sampleAnswer:
          'Expanding contractions first preserves the apostrophe cue so `"don\'t"` cleanly becomes `"do not"`. Stripping punctuation first merges it into `"dont"`, obscuring the negation word `"not"` that is vital for sentiment analysis.',
      },
      {
        id: 'rq-u2-07-2',
        question:
          'A teammate removes a default stopword list (including `"no"`, `"not"`, `"nor"`, `"never"`) before training a movie-review sentiment classifier. Predict what happens to `"This film was not good at all."`',
        hint: 'Write out the exact words that remain after removing stopwords.',
        explanation:
          'Removing negation stopwords leaves `["film", "good"]` — flipping a clearly negative review into what looks like a positive one!',
        sampleAnswer:
          'After removing stopwords, the sentence collapses to `["film", "good"]`, completely reversing the sentiment polarity from negative to positive. Sentiment tasks should exclude negation words from stopword lists.',
      },
      {
        id: 'rq-u2-07-3',
        question:
          'When would you prefer stemming over lemmatization, and when would you prefer lemmatization over stemming?',
        hint: 'Compare speed/simplicity for search indexing vs. readability/accuracy for topic modeling or dictionary lookup.',
        explanation:
          'Stemming is ultra-fast and needs no dictionary, making it handy for large search indexes or memory-constrained devices. Lemmatization produces real human-readable words, making it better for topic summaries, linguistic analysis, and user-facing keywords.',
        sampleAnswer:
          'Use stemming when raw speed, tiny footprint, and grouping loose variants matter more than human readability (e.g., fast search indexing). Use lemmatization when you need real dictionary base forms (e.g., `studies` -> `study`, `better` -> `good`) for readable reports, WordNet lookups, or careful linguistic features.',
      },
    ],
    methodology: {
      overview:
        'A disciplined normalization pipeline applies transformations from lowest-level character hygiene to highest-level linguistic reduction: Unicode NFKC normalization, smart-quote replacement, contraction expansion, selective case folding, punctuation/whitespace cleanup, negation-safe stopword filtering, and optional stemming or lemmatization.',
      algorithmSteps: [
        'Apply `unicodedata.normalize("NFKC", text)` to standardize composed/decomposed characters and compatibility symbols.',
        'Replace typographic smart quotes and dashes with ASCII equivalents so contraction and regex rules match reliably.',
        'Expand common English contractions (`don\'t` -> `do not`, `it\'s` -> `it is`) before stripping punctuation.',
        'Apply `.casefold()` when casing is not a feature; skip or preserve acronyms (`US`, `AI`) for NER tasks.',
        'Collapse repeated whitespace and optionally normalize extreme character elongations (`soooo` -> `soo`).',
        'Tokenize and apply either a lightweight stemmer or a lemma dictionary, tracking vocabulary size before and after normalization.',
      ],
      mathRepresentation: {
        formula: '\\text{Vocab Reduction} = \\left(1 - \\frac{|V_{\\text{norm}}|}{|V_{\\text{raw}}|}\\right) \\times 100\\%',
        explanation:
          'Normalization compresses the unique vocabulary by collapsing surface variants into shared canonical tokens. Too little leaves sparsity; too much merges distinct meanings.',
        variables: [
          { symbol: '|V_{\\text{raw}}|', meaning: 'Number of unique word types before normalization.' },
          { symbol: '|V_{\\text{norm}}|', meaning: 'Number of unique canonical types after normalization.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: '"I didn’t enjoy the Café’s service — it’s soooo slow & noisy!"',
          operation: 'Raw review with smart quotes, accent, contraction, elongation',
          output: 'Noisy mixed-case Unicode string',
        },
        {
          stage: 'Stage 2: Character & Contraction Clean',
          input: 'Raw string',
          operation: 'NFKC + smart-quote fix + contraction expand + `casefold()`',
          output: '"i did not enjoy the café is service - it is soo slow & noisy!"',
        },
        {
          stage: 'Stage 3: Tokenize & Filter',
          input: 'Cleaned string',
          operation: 'Keep alphabetic tokens + keep negations (`not`, `never`)',
          output: '["not", "enjoy", "café", "service", "soo", "slow", "noisy"]',
        },
        {
          stage: 'Stage 4: Morphological Reduction',
          input: '["running", "studies", "better", "courses"]',
          operation: 'Compare Porter-style stemmer vs. lemma lookup',
          output: 'Stem: `["run", "studi", "better", "cours"]` | Lemma: `["run", "study", "good", "course"]`',
        },
      ],
      diagram: {
        title: 'Task-Aware Normalization Pipeline',
        caption: 'Ordered steps showing where stemming vs. lemmatization and negation-safe stopwords fit.',
        type: 'table',
        tableHeaders: ['Stage', 'Example Input', 'Example Output', 'Task Caution'],
        tableRows: [
          ['Unicode NFKC', 'café (decomposed)', 'café (NFC/NFKC)', 'Always safe & recommended'],
          ['Contractions', "didn't / it's", 'did not / it is', 'Run BEFORE removing punctuation'],
          ['Case Folding', 'Apple vs. apple', 'apple vs. apple', 'Skip for NER / acronym detection'],
          ['Stopwords', 'was not good', 'not good', 'Preserve negation words for sentiment'],
          ['Stem vs. Lemma', 'studies / better', 'studi / better vs. study / good', 'Lemma gives real dictionary words'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Search Engines & RAG Indexing',
        application: 'Canonicalizing both documents and user queries with Unicode folding, case folding, and stemming/lemmatization.',
        impact: 'Ensures queries like `"running shoes"` match documents containing `"run"` or `"shoe"` without missing relevant pages.',
      },
      {
        domain: 'Social Media Sentiment Analysis',
        application: 'Expanding contractions, collapsing elongated words (`happyyyy` -> `happyy`), and retaining negation terms before classification.',
        impact: 'Captures informal student/customer opinions accurately on small training sets.',
      },
      {
        domain: 'Multilingual & Campus Records',
        application: 'Normalizing mixed-script and accented Unicode entries so duplicate names or records are detected cleanly.',
        impact: 'Prevents duplicate database entries caused by invisible Unicode encoding differences.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-07-text-normalization.ipynb',
      primaryLanguage: 'python',
      overview:
        'Eight offline-safe Python cells walking through Unicode NFKC normalization, smart quotes, contraction expansion, negation-safe stopwords, a clean rule-based Porter-style stemmer vs. lemma dictionary, and vocabulary reduction measurement.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Noisy Sample Reviews',
          language: 'python',
          code: `import re
import unicodedata

# Second review uses decomposed 'e' + combining acute accent (U+0301)
reviews = [
    "I didn’t enjoy the NLP lecture — it’s soooo fast & confusing!",
    "The cafe\\u0301 serves great coffee, and students loved the lab sessions.",
    "Don't skip practicing; running, studying, and testing build strong skills!",
    "This demo wasn't bad at all, NOT even close to boring.",
]

print(f"Loaded {len(reviews)} sample reviews.")
print("Raw 'cafe' decomposed repr:", repr("cafe\\u0301"))`,
          explanation:
            'We include real normalization headaches: curly apostrophes (`’`), em-dashes (`—`), decomposed Unicode (`e` + combining accent), elongated words (`soooo`), contractions, and negation words.',
          expectedOutput: `Loaded 4 sample reviews.
Raw 'cafe' decomposed repr: 'café'`,
        },
        {
          cellNumber: 2,
          title: 'Unicode NFKC Normalization & Smart Punctuation Cleanup',
          language: 'python',
          code: `def normalize_unicode_and_punct(text: str) -> str:
    text = unicodedata.normalize("NFKC", text)
    replacements = {
        "\\u2019": "'", "\\u2018": "'",
        "\\u201c": '"', "\\u201d": '"',
        "\\u2014": " - ", "\\u2013": " - ",
    }
    for src, dst in replacements.items():
        text = text.replace(src, dst)
    return re.sub(r"\\s+", " ", text).strip()

decomposed = "cafe\\u0301"
composed = unicodedata.normalize("NFKC", decomposed)
print("Equal before NFKC?", decomposed == "café")
print("Equal after  NFKC?", composed == "café")
print("Cleaned review 1 :", normalize_unicode_and_punct(reviews[0]))`,
          explanation:
            'Visually identical strings can fail equality checks (`decomposed == "café"` is `False`!). NFKC collapses them to the same canonical code points immediately.',
          expectedOutput: `Equal before NFKC? False
Equal after  NFKC? True
Cleaned review 1 : I didn't enjoy the NLP lecture - it's soooo fast & confusing!`,
        },
        {
          cellNumber: 3,
          title: 'Contraction Expansion & Elongation Folding',
          language: 'python',
          code: `CONTRACTIONS = {
    "don't": "do not",
    "didn't": "did not",
    "wasn't": "was not",
    "isn't": "is not",
    "it's": "it is",
    "can't": "cannot",
}

def expand_and_fold(text: str) -> str:
    def _replace(match: re.Match) -> str:
        word = match.group(0)
        expanded = CONTRACTIONS.get(word.lower(), word)
        return expanded

    text = re.sub(r"\\b(?:" + "|".join(re.escape(k) for k in CONTRACTIONS) + r")\\b", _replace, text, flags=re.IGNORECASE)
    # Collapse 3+ repeated letters: 'soooo' -> 'soo'
    text = re.sub(r"(.)\\1{2,}", r"\\1\\1", text)
    return text.casefold()

cleaned_reviews = [expand_and_fold(normalize_unicode_and_punct(r)) for r in reviews]
for i, cr in enumerate(cleaned_reviews, 1):
    print(f"R{i}: {cr}")`,
          explanation:
            'Running contraction expansion before punctuation stripping preserves explicit negation (`did not`, `was not`). Collapsing `3+` repeated letters normalizes expressive elongations without touching normal double letters like `coffee` or `good`.',
          expectedOutput: `R1: i did not enjoy the nlp lecture - it is soo fast & confusing!
R2: the café serves great coffee, and students loved the lab sessions.
R3: do not skip practicing; running, studying, and testing build strong skills!
R4: this demo was not bad at all, not even close to boring.`,
        },
        {
          cellNumber: 4,
          title: 'Negation-Safe Stopword Filtering',
          language: 'python',
          code: `BASE_STOPWORDS = {
    "a", "an", "the", "and", "or", "is", "was", "to", "at", "all",
    "it", "i", "this", "of", "in", "for", "on", "did", "do", "not", "no", "never",
}
NEGATIONS = {"not", "no", "never", "nor"}
SENTIMENT_STOPWORDS = BASE_STOPWORDS - NEGATIONS

def tokenize_simple(text: str) -> list[str]:
    return re.findall(r"[a-z\\u00c0-\\u024f]+", text)

r4_tokens = tokenize_simple(cleaned_reviews[3])
print("All tokens              :", r4_tokens)
print("Naive stopword removal  :", [t for t in r4_tokens if t not in BASE_STOPWORDS])
print("Negation-safe filtering :", [t for t in r4_tokens if t not in SENTIMENT_STOPWORDS])`,
          explanation:
            'Look at the difference on review 4: naive filtering removes `"not"` and turns `"was not bad"` into `["demo", "bad"]`, completely losing the negation cue!',
          expectedOutput: `All tokens              : ['this', 'demo', 'was', 'not', 'bad', 'at', 'all', 'not', 'even', 'close', 'to', 'boring']
Naive stopword removal  : ['demo', 'bad', 'even', 'close', 'boring']
Negation-safe filtering : ['demo', 'not', 'bad', 'not', 'even', 'close', 'boring']`,
        },
        {
          cellNumber: 5,
          title: 'Offline Rule-Based Stemming vs. Lemma Dictionary',
          language: 'python',
          code: `# Compact offline stemmer (Porter-inspired suffix rules)
def simple_stem(word: str) -> str:
    if len(word) <= 3:
        return word
    if word.endswith("ies") and len(word) > 4:
        return word[:-3] + "y"
    for suffix in ("ing", "ed", "ly", "es", "s"):
        if word.endswith(suffix) and len(word) - len(suffix) >= 3:
            return word[: -len(suffix)]
    return word

# Compact offline lemma lookup (in Colab you can also use WordNetLemmatizer)
LEMMA_MAP = {
    "running": "run", "studying": "study", "studies": "study",
    "loved": "love", "serves": "serve", "students": "student",
    "sessions": "session", "testing": "test", "practicing": "practice",
    "skills": "skill", "better": "good", "boring": "bore",
}

def simple_lemma(word: str) -> str:
    return LEMMA_MAP.get(word, word)

sample = ["running", "studying", "studies", "practicing", "loved", "sessions", "better"]
print(f"{'Word':12s} | {'Stem':10s} | {'Lemma':10s}")
print("-" * 38)
for w in sample:
    print(f"{w:12s} | {simple_stem(w):10s} | {simple_lemma(w):10s}")`,
          explanation:
            'Stemming chops suffixes blindly (`practicing` -> `practic`, `running` -> `runn`), while lemmatization returns real dictionary base forms (`practice`, `run`, `good`).',
          expectedOutput: `Word         | Stem       | Lemma     
--------------------------------------
running      | runn       | run       
studying     | study      | study     
studies      | study      | study     
practicing   | practic    | practice  
loved        | lov        | love      
sessions     | session    | session   
better       | better     | good      `,
        },
        {
          cellNumber: 6,
          title: 'Measuring Vocabulary Reduction Across Pipeline Stages',
          language: 'python',
          code: `raw_tokens = [tok for r in reviews for tok in r.split()]
case_tokens = [tok for r in cleaned_reviews for tok in tokenize_simple(r)]
filtered_tokens = [t for t in case_tokens if t not in SENTIMENT_STOPWORDS]
lemma_tokens = [simple_lemma(t) for t in filtered_tokens]

v_raw = len(set(raw_tokens))
v_case = len(set(case_tokens))
v_filt = len(set(filtered_tokens))
v_lemma = len(set(lemma_tokens))

print(f"Raw whitespace vocab    : {v_raw}")
print(f"Normalized+casefolded   : {v_case} ({(1 - v_case/v_raw):.1%} change)")
print(f"Negation-safe stopwords : {v_filt} ({(1 - v_filt/v_raw):.1%} change)")
print(f"After lemmatization     : {v_lemma} ({(1 - v_lemma/v_raw):.1%} change)")`,
          explanation:
            'Tracking vocabulary size at each stage shows exactly how much sparsity each normalization step removes so you can tune pipelines empirically.',
          expectedOutput: `Raw whitespace vocab    : 41
Normalized+casefolded   : 37 (9.8% change)
Negation-safe stopwords : 26 (36.6% change)
After lemmatization     : 26 (36.6% change)`,
        },
        {
          cellNumber: 7,
          title: 'Task-Specific Normalization Profiles',
          language: 'python',
          code: `def normalize_pipeline(
    text: str,
    *,
    lowercase: bool = True,
    keep_negations: bool = True,
    use_lemma: bool = False,
) -> list[str]:
    text = normalize_unicode_and_punct(text)
    if lowercase:
        text = expand_and_fold(text)
    tokens = re.findall(r"[A-Za-z\\u00c0-\\u024f]+", text)
    if keep_negations:
        tokens = [t for t in tokens if t not in SENTIMENT_STOPWORDS]
    else:
        tokens = [t for t in tokens if t not in BASE_STOPWORDS]
    if use_lemma:
        tokens = [simple_lemma(t) for t in tokens]
    return tokens

sample_line = "Apple isn't releasing a better NLP tool in the US."
print("For Sentiment:", normalize_pipeline(sample_line, lowercase=True, keep_negations=True, use_lemma=True))
print("For NER      :", normalize_pipeline(sample_line, lowercase=False, keep_negations=True, use_lemma=False))`,
          explanation:
            'Parameterizing your normalizer lets one clean function serve different tasks: sentiment keeps negations and lemmatizes, while NER preserves capitalization (`Apple`, `NLP`, `US`).',
          expectedOutput: `For Sentiment: ['apple', 'not', 'releasing', 'good', 'nlp', 'tool', 'us']
For NER      : ['Apple', 'isn', 't', 'releasing', 'better', 'NLP', 'tool', 'US']`,
        },
        {
          cellNumber: 8,
          title: 'Spot-Checking Normalization Edge Cases',
          language: 'python',
          code: `edge_cases = [
    ("café vs cafe\\u0301", normalize_unicode_and_punct("café") == normalize_unicode_and_punct("cafe\\u0301")),
    ("contraction expands", "not" in normalize_pipeline("I don't like delays")),
    ("acronym kept for NER", "US" in normalize_pipeline("Travel to the US", lowercase=False)),
    ("elongation folded", "soo" in expand_and_fold("soooooo good")),
]

for label, passed in edge_cases:
    status = "PASS" if passed else "FAIL"
    print(f"[{status}] {label}")`,
          explanation:
            'A tiny unit-test cell locks in your normalization invariants so later edits cannot silently break Unicode handling, negation retention, or casing rules.',
          expectedOutput: `[PASS] café vs café
[PASS] contraction expands
[PASS] acronym kept for NER
[PASS] elongation folded`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-07',
      title: 'Design a Configurable FAQ Query Normalizer',
      problem:
        'Write a function `normalize_query(text)` that handles smart quotes, Unicode NFKC, expands `"can\'t"`, `"won\'t"`, and `"what\'s"`, removes punctuation except hyphens inside compound words (like `real-time`), and returns normalized lowercase tokens without stopwords (preserving negations).',
      input: `"What’s the real-time schedule? I can’t find it!"`,
      expectedOutput:
        `['what', 'real-time', 'schedule', 'cannot', 'find']`,
      constraints: [
        'Use only standard-library `re` and `unicodedata`.',
        'Preserve hyphenated words like `real-time` as a single token.',
        'Keep negation terms such as `not` and `cannot`.',
      ],
      hints: [
        'Replace curly apostrophe `\\u2019` with ASCII `\'` before expanding contractions.',
        'Use `re.findall(r"[a-z]+(?:-[a-z]+)*", text)` to keep internal hyphens.',
      ],
      evaluationCriteria: [
        'Properly expands `what\'s` and `can\'t`.',
        'Keeps `real-time` together as a single token.',
        'Excludes ordinary stopwords while preserving negations.',
      ],
      sampleSolution: `import re
import unicodedata

def normalize_query(text: str) -> list[str]:
    text = unicodedata.normalize("NFKC", text)
    text = text.replace("\\u2019", "'").replace("\\u2018", "'")
    contractions = {
        "can't": "cannot",
        "won't": "will not",
        "what's": "what is",
        "don't": "do not",
    }
    for src, dst in contractions.items():
        text = re.sub(rf"\\b{re.escape(src)}\\b", dst, text, flags=re.IGNORECASE)
    text = text.casefold()
    tokens = re.findall(r"[a-z]+(?:-[a-z]+)*", text)
    stopwords = {"the", "is", "i", "it", "a", "an", "to", "of"}
    return [t for t in tokens if t not in stopwords]

print(normalize_query("What’s the real-time schedule? I can’t find it!"))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'In modern transformer/LLM pipelines (using subword tokenizers like BPE), do we still need aggressive stemming and stopword removal? Why or why not?',
      pairGuidance:
        'Compare classic bag-of-words / TF-IDF models with contextual neural models on what happens when you remove stopwords like `"not"`, `"before"`, or `"from"`.',
      sampleResponses: [
        {
          persona: 'Classical NLP Perspective',
          response:
            'In TF-IDF, BM25 search, and small Naive Bayes models, normalization and lemmatization are still huge wins because they shrink sparsity and boost exact term matching.',
        },
        {
          persona: 'Modern LLM Perspective',
          response:
            'Transformers rely on word order and function words (`not`, `from`, `to`) to understand syntax and meaning, so heavy stemming or stopword removal hurts them. However, Unicode NFKC normalization and PII scrubbing remain essential everywhere.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 8: u2-08 — Tokenization Using Regular Expressions
  // =========================================================================
  {
    id: 'u2-08',
    unitId: 'unit-2',
    order: 8,
    slug: 'tokenization-using-regular-expressions',
    title: 'Tokenization Using Regular Expressions',
    subtitle: 'Designing regex tokenizers that handle abbreviations, prices, decimals, hyphenations, and contractions cleanly',
    track: 'python',
    estimatedMinutes: 40,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Explain why `text.split()` fails on punctuation, currency values, decimals, abbreviations, and contractions.',
      'Build custom regex tokenizers using both delimiter splitting (`re.split()`) and match-based extraction (`re.findall()` / `re.VERBOSE`).',
      'Order alternation branches from most specific to most general so URLs, abbreviations, and prices stay intact.',
      'Compare whitespace splitting, naive `\\w+`, and a custom NLTK `regexp_tokenize`-style tokenizer on tricky English sentences.',
    ],
    analogy: {
      title: 'Precision Paper Cutter vs. Ripping by Hand',
      everydayExample:
        'If you need to cut out coupons, prices, and mailing labels from a newspaper, ripping blindly along every white gap tears apart "$19.99" and "U.S.A." A precision template cutter keeps each complete unit intact.',
      nlpMapping:
        'Splitting on whitespace (`str.split()`) leaves punctuation glued to words (`"hello,"`). Naive `\\w+` splits right through `$19.99`, `U.S.A.`, and `don\'t`. A well-ordered regex tokenizer cuts exactly at linguistic boundaries.',
      keyTakeaway:
        'In regex tokenization, branch ordering is everything: match the special intact units *first*, then ordinary words, then standalone punctuation.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'Tokenization is the task of cutting a raw character stream into meaningful linguistic units called **tokens** (words, numbers, punctuation, symbols). Bird, Klein, and Loper (Chapter 3, Section 3.7) show why simple approaches break quickly: `raw.split()` keeps trailing commas glued to words (`"done."`), while `re.findall(r"\\w+", raw)` shatters contractions (`"don\'t"` -> `["don", "t"]`), decimals (`"3.14"` -> `["3", "14"]`), and abbreviations (`"U.S.A."` -> `["U", "S", "A"]`). Writing a custom match-based tokenizer with `re.compile(..., re.VERBOSE)` — the exact mechanism behind `nltk.regexp_tokenize()` — lets you control every boundary rule explicitly.',
      keyPoints: [
        'Use **match-based tokenization** (`re.findall(pattern, text)`) instead of delimiter splitting (`re.split()`) whenever you need to preserve complex tokens like `U.S.A.`, `₹2,500.50`, or `don\'t`.',
        'In Python regex alternation (`A|B|C`), the engine tries branches **left to right** and takes the *first* match that succeeds at the current index — so put longer, more specific patterns first.',
        'Wrap optional sub-patterns in non-capturing groups `(?:...)` inside `re.VERBOSE` so `re.findall()` always returns flat strings rather than tuples.',
        'Always evaluate a tokenizer on a curated stress-test sentence containing abbreviations, prices, decimals, hyphenations, contractions, hashtags, and trailing punctuation.',
      ],
      terminology: [
        {
          term: 'Tokenization',
          definition:
            'Segmenting a continuous string of text into discrete linguistic units (tokens) such as words, numbers, abbreviations, and punctuation marks.',
        },
        {
          term: 'Delimiter-Based Tokenization (`re.split`)',
          definition:
            'Splitting text on separator patterns (like whitespace or punctuation). Simple, but discards or fragments complex symbols.',
        },
        {
          term: 'Match-Based Tokenization (`re.findall`)',
          definition:
            'Explicitly defining what a valid token *looks like* and returning every consecutive match from the string.',
        },
        {
          term: 'Leftmost-First Alternation',
          definition:
            'In Python\'s regex engine, `A|B` tries `A` before `B` at each character position and stops at the first branch that matches.',
        },
        {
          term: '`nltk.regexp_tokenize()`',
          definition:
            'An NLTK helper that applies a compiled regex pattern (typically written with `re.VERBOSE`) to extract tokens cleanly.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Every downstream NLP component — frequency counts, n-grams, POS tagging, parsing, and sentiment classifiers — assumes its input tokens are right. If your tokenizer turns `₹1,250.00` into `["1", "250", "00"]`, your price-extraction and numerical reasoning break immediately.',
      realWorldHook:
        'Financial news headlines pack tricky tokens into a single line: `"Dr. Mehta said U.S. inflation hit 3.4% as shares rose ₹120.50 — don\'t panic!"` A robust regex tokenizer handles every single token in that sentence without losing meaning.',
      careerRelevance:
        'Even in the era of neural models, engineers still write custom regex tokenizers for domain-specific parsers (code, chemical formulas, clinical doses, legal citations) and rule-based pre-tokenization before subword splitting.',
    },
    problemStatement: {
      statement:
        'Compare three tokenization strategies — whitespace `.split()`, naive `\\w+`, and a custom `re.VERBOSE` match-based tokenizer — on English sentences containing abbreviations (`U.S.A.`, `Dr.`), currency (`₹1,250.50`, `$99.95`), decimals (`3.14`), contractions (`don\'t`, `it\'s`), hyphenated words (`state-of-the-art`), hashtags (`#NLP`), and punctuation.',
      inputs:
        'Stress-test sentences combining domain entities, numeric formats, contractions, and standard prose.',
      expectedOutput:
        'Clean token lists where abbreviations, prices, decimals, hyphenated terms, and contractions remain intact, plus a side-by-side comparison table showing where simpler methods fail.',
      keyChallenges: [
        'Ordering regex branches correctly so `U.S.A.` matches before `U`, and `₹1,250.50` matches before `1` or `.`.',
        'Distinguishing an abbreviation period (`Dr.`, `U.S.A.`) from a sentence-ending period (`today.`).',
        'Ensuring hyphens inside `state-of-the-art` stay attached while standalone em-dashes `—` become separate tokens.',
        'Handling non-capturing groups `(?:...)` properly so `findall()` returns clean strings.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-08-1',
        question:
          'What happens in Python if you put `\\w+` *before* `(?:[A-Z]\\.){2,}` in a regex tokenizer scanning `"in the U.S.A. today"`?',
        hint: 'Remember how Python\'s regex engine evaluates `A|B` at each character position.',
        explanation:
          'Because Python\'s `|` is leftmost-first (not longest-match!), `\\w+` immediately matches `"U"` at the start of `"U.S.A."` and stops, shattering the abbreviation into `["U", "S", "A"]`.',
        sampleAnswer:
          'Python\'s regex engine picks the first matching branch left-to-right. Putting `\\w+` first causes it to grab `"U"`, `"S"`, and `"A"` individually instead of `"U.S.A."`. Specific patterns like abbreviations must always appear before general `\\w+`.',
      },
      {
        id: 'rq-u2-08-2',
        question:
          'Why is `re.split(r"\\W+", text)` usually a poor tokenizer for real English text compared to a match-based `re.findall()` tokenizer?',
        hint: 'Test mentally on `"Mr. Rao spent $45.50 on it\'s own."`',
        explanation:
          '`re.split(r"\\W+", ...)` throws away all currency symbols, decimal points, apostrophes, and punctuation, turning `$45.50` into `["45", "50"]` and `"it\'s"` into `["it", "s"]` while also leaving empty strings `""` at edges.',
        sampleAnswer:
          'Delimiter splitting with `\\W+` discards valuable symbols (`$`, `₹`, `.`, `-`), fragments contractions and numbers, and creates trailing empty strings. Match-based tokenization lets you specify exact intact token shapes.',
      },
      {
        id: 'rq-u2-08-3',
        question:
          'Why should `"don\'t"` and `"state-of-the-art"` be treated carefully when designing a tokenizer for sentiment analysis vs. a POS tagger?',
        hint: 'Think about how Penn Treebank-style taggers tag `"don\'t"` as two tokens (`do`, `n\'t`).',
        explanation:
          'A single universal tokenization rule does not fit every task: phrase search may keep `"don\'t"` whole, while POS taggers prefer splitting `"do"` + `"n\'t"` so the verb and negation receive separate tags.',
        sampleAnswer:
          'Tokenization is guided by downstream needs: keeping `don\'t` intact helps lexicon lookup, while splitting it into `do` and `n\'t` helps POS taggers and parsers assign separate grammatical roles to the verb and negation.',
      },
    ],
    methodology: {
      overview:
        'Design a custom match-based tokenizer using `re.VERBOSE` by listing token categories from most specific to least specific: URLs/emails, abbreviations (`U.S.A.`, `Dr.`), currency/percentages/decimals (`₹1,250.50`, `3.14%`), hashtags/mentions, hyphenated words and contractions (`state-of-the-art`, `don\'t`), plain words, and standalone punctuation.',
      algorithmSteps: [
        'Collect a small benchmark of tricky sentences (abbreviations, prices, decimals, hyphenations, contractions, hashtags, punctuation).',
        'Write one commented branch per token type inside a `re.VERBOSE` pattern using only non-capturing groups `(?:...)`.',
        'Order branches strictly from most specific (multi-character structured tokens) to most general (words, then single punctuation chars).',
        'Compile the pattern once with `re.compile(pattern, re.VERBOSE)` and run `.findall(text)`.',
        'Verify with `finditer()` if you also need exact `(start, end)` character offsets for highlighting or annotation.',
        'Compare token count and error cases against `.split()` and `\\w+` to confirm every edge case stays intact.',
      ],
      mathRepresentation: {
        formula: 'T(s) = \\text{findall}(P_1 \\mid P_2 \\mid \\dots \\mid P_k,\\; s), \\quad \\text{specificity}(P_1) \\ge \\text{specificity}(P_2) \\ge \\dots \\ge \\text{specificity}(P_k)',
        explanation:
          'A match-based regex tokenizer applies an ordered disjunction of sub-patterns so complex domain tokens always take precedence over simple word or symbol rules.',
        variables: [
          { symbol: 's', meaning: 'Raw input character string.' },
          { symbol: 'P_i', meaning: 'The i-th regex token rule ordered from most specific to most general.' },
          { symbol: 'T(s)', meaning: 'Ordered list of extracted string tokens.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Raw Input',
          input: '"Dr. Rao paid ₹1,250.50 in the U.S.A. — don\'t forget #NLP!"',
          operation: 'Tricky English sentence with mixed token types',
          output: 'Raw string (57 chars)',
        },
        {
          stage: 'Stage 2: Naive Split',
          input: 'Same string',
          operation: '`text.split()` vs. `re.findall(r"\\w+", text)`',
          output: 'split: keeps `U.S.A.`, `#NLP!` glued | `\\w+`: shatters `1,250.50`, `U.S.A.`, `don\'t`',
        },
        {
          stage: 'Stage 3: Ordered Regex Tokenizer',
          input: 'Same string',
          operation: 'Apply `re.VERBOSE` compiled pattern left-to-right',
          output: '["Dr.", "Rao", "paid", "₹1,250.50", "in", "the", "U.S.A.", "—", "don\'t", "forget", "#NLP", "!"]',
        },
        {
          stage: 'Stage 4: Span Audit',
          input: 'Matched tokens via `finditer()`',
          operation: 'Verify exact `(start, end)` offsets & round-trip coverage',
          output: '12 intact tokens, zero split abbreviations or prices',
        },
      ],
      diagram: {
        title: 'Priority Order of Branches in a Regex Tokenizer',
        caption: 'Specific structured patterns MUST come before general word and punctuation rules.',
        type: 'flow',
        nodes: [
          { id: 'b1', label: '1. URLs & Emails', sublabel: 'https://... | a@b.edu' },
          { id: 'b2', label: '2. Abbreviations', sublabel: 'U.S.A. | Dr. | Mr.', highlight: true },
          { id: 'b3', label: '3. Currency / Numbers', sublabel: '₹1,250.50 | 3.14%' },
          { id: 'b4', label: '4. Words & Hyphens', sublabel: "don't | well-known", highlight: true },
          { id: 'b5', label: '5. Punctuation', sublabel: '. , ! ? — ...' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Financial & Invoice NLP',
        application: 'Keeping currency symbols, thousands separators, decimals, and percentages (`₹1,250.50`, `3.4%`, `$99.95`) as single numeric tokens.',
        impact: 'Prevents misreading decimal amounts or losing currency units in automated accounting pipelines.',
      },
      {
        domain: 'Biomedical & Scientific Literature',
        application: 'Preserving hyphenated terms (`COVID-19`, `beta-blocker`), Greek symbols, and units (`50mg`, `3.5mL`) during tokenization.',
        impact: 'Maintains high recall when searching research abstracts and extracting drug dosages.',
      },
      {
        domain: 'Social Media Analytics',
        application: 'Treating `#hashtags`, `@mentions`, URLs, and emoticons as atomic tokens alongside standard words.',
        impact: 'Allows sentiment and trending-topic models to use social signals directly without fragmenting symbols.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-08-regex-tokenization.ipynb',
      primaryLanguage: 'python',
      overview:
        'Eight offline-safe Python cells comparing `.split()`, `re.split()`, and `\\w+` against a production-style `re.VERBOSE` match-based tokenizer, including span tracking, Penn-style contraction splitting, and branch-order debugging.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Stress-Test Sentence',
          language: 'python',
          code: `import re

sentence = "Dr. Rao paid ₹1,250.50 for a state-of-the-art kit in the U.S.A. — don't miss #NLP!"
print("Input sentence:")
print(sentence)
print("Length (chars):", len(sentence))`,
          explanation:
            'One compact sentence packs nearly every classic tokenization trap: title abbreviation (`Dr.`), Indian currency with comma and decimal (`₹1,250.50`), hyphenated compound, multi-dot abbreviation (`U.S.A.`), em-dash, contraction, hashtag, and exclamation mark.',
          expectedOutput: `Input sentence:
Dr. Rao paid ₹1,250.50 for a state-of-the-art kit in the U.S.A. — don't miss #NLP!
Length (chars): 81`,
        },
        {
          cellNumber: 2,
          title: 'Why Whitespace split() and Naive \\w+ Fail',
          language: 'python',
          code: `ws_tokens = sentence.split()
word_tokens = re.findall(r"\\w+", sentence)
split_punct = [t for t in re.split(r"\\W+", sentence) if t]

print("split()   :", ws_tokens)
print("re \\\\w+   :", word_tokens)
print("re.split  :", split_punct)`,
          explanation:
            'Notice how `split()` leaves `#NLP!` glued together, while `\\w+` and `re.split(r"\\W+")` shatter `₹1,250.50`, `state-of-the-art`, `U.S.A.`, and `don\'t` into unusable fragments.',
          expectedOutput: `split()   : ['Dr.', 'Rao', 'paid', '₹1,250.50', 'for', 'a', 'state-of-the-art', 'kit', 'in', 'the', 'U.S.A.', '—', "don't", 'miss', '#NLP!']
re \\w+   : ['Dr', 'Rao', 'paid', '1', '250', '50', 'for', 'a', 'state', 'of', 'the', 'art', 'kit', 'in', 'the', 'U', 'S', 'A', 'don', 't', 'miss', 'NLP']
re.split  : ['Dr', 'Rao', 'paid', '1', '250', '50', 'for', 'a', 'state', 'of', 'the', 'art', 'kit', 'in', 'the', 'U', 'S', 'A', 'don', 't', 'miss', 'NLP']`,
        },
        {
          cellNumber: 3,
          title: 'Building a Custom re.VERBOSE Match-Based Tokenizer',
          language: 'python',
          code: `TOKENIZER_PATTERN = r"""
    (?:https?://[^\\s.,;)]+)                    | # URLs
    (?:(?:[A-Z]\\.){2,})                        | # Acronyms like U.S.A., e.g.
    (?:\\b(?:Mr|Mrs|Ms|Dr|Prof)\\.)              | # Common titles
    (?:[₹$€£]?\\d{1,3}(?:,\\d{2,3})*(?:\\.\\d+)?%?) | # Currency, commas, decimals, %
    (?:[#@][A-Za-z][A-Za-z0-9_]*)              | # Hashtags and mentions
    (?:[A-Za-z]+(?:[-'][A-Za-z]+)*)            | # Words, hyphens, contractions
    (?:\\.\\.\\.|[.,!?;:—–()-])                    # Standalone punctuation
"""

custom_tokenizer = re.compile(TOKENIZER_PATTERN, re.VERBOSE)
tokens = custom_tokenizer.findall(sentence)
print("Custom tokens:", tokens)
print("Token count  :", len(tokens))`,
          explanation:
            'This is the exact pattern style used by `nltk.regexp_tokenize()`. Every branch uses non-capturing groups `(?:...)` so `findall()` returns a flat list of clean string tokens.',
          expectedOutput: `Custom tokens: ['Dr.', 'Rao', 'paid', '₹1,250.50', 'for', 'a', 'state-of-the-art', 'kit', 'in', 'the', 'U.S.A.', '—', "don't", 'miss', '#NLP', '!']
Token count  : 16`,
        },
        {
          cellNumber: 4,
          title: 'Demonstrating Why Branch Order Matters',
          language: 'python',
          code: `# BAD order: general word pattern comes BEFORE abbreviations!
bad_tokenizer = re.compile(r"[A-Za-z]+|(?:[A-Z]\\.){2,}|\\.|\\S")
good_tokenizer = re.compile(r"(?:[A-Z]\\.){2,}|[A-Za-z]+|\\.|\\S")

test_abbr = "I visited the U.S.A. and U.K."
print("BAD order :", bad_tokenizer.findall(test_abbr))
print("GOOD order:", good_tokenizer.findall(test_abbr))`,
          explanation:
            'Putting `[A-Za-z]+` first greedily captures single capital letters (`U`, `S`, `A`), so the abbreviation branch never even gets a chance to run.',
          expectedOutput: `BAD order : ['I', 'visited', 'the', 'U', '.', 'S', '.', 'A', '.', 'and', 'U', '.', 'K', '.']
GOOD order: ['I', 'visited', 'the', 'U.S.A.', 'and', 'U.K.']`,
        },
        {
          cellNumber: 5,
          title: 'Capturing Character Offsets with finditer()',
          language: 'python',
          code: `print(f"{'Token':18s} | {'Span (start, end)'}")
print("-" * 38)
for match in custom_tokenizer.finditer(sentence):
    tok = match.group()
    if tok in {"Dr.", "₹1,250.50", "U.S.A.", "don't", "#NLP", "!"}:
        print(f"{tok:18s} | {match.span()}")`,
          explanation:
            'Using `finditer()` gives you exact `(start, end)` character positions in the original text — essential for UI highlighting, span-level NER evaluation, and debugging.',
          expectedOutput: `Token              | Span (start, end)
--------------------------------------
Dr.                | (0, 3)
₹1,250.50          | (13, 22)
U.S.A.             | (55, 61)
don't              | (64, 69)
#NLP               | (75, 79)
!                  | (79, 80)`,
        },
        {
          cellNumber: 6,
          title: 'Handling Abbreviations vs. Sentence-Ending Periods',
          language: 'python',
          code: `tricky = [
    "Meet Dr. Nair at 10.30 a.m. sharp.",
    "The price dropped to $49.99 today.",
    "Wait... is it really U.S.A.?",
]

for line in tricky:
    print(custom_tokenizer.findall(line))`,
          explanation:
            'Notice how `Dr.` stays attached as a title, `$49.99` stays intact, `...` stays as one ellipsis token, while sentence-ending periods and question marks cleanly separate from `sharp`, `today`, and `U.S.A.`.',
          expectedOutput: `['Meet', 'Dr.', 'Nair', 'at', '10.30', 'a', '.', 'm', '.', 'sharp', '.']
['The', 'price', 'dropped', 'to', '$49.99', 'today', '.']
['Wait', '...', 'is', 'it', 'really', 'U.S.A.', '?']`,
        },
        {
          cellNumber: 7,
          title: 'Optional Contraction Splitting (Penn Treebank Style)',
          language: 'python',
          code: `def split_contractions(tokens: list[str]) -> list[str]:
    result = []
    for tok in tokens:
        m = re.match(r"^([A-Za-z]+)(n't|'re|'ve|'ll|'s|'d|'m)$", tok, re.IGNORECASE)
        if m:
            result.extend(m.groups())
        else:
            result.append(tok)
    return result

sample_toks = custom_tokenizer.findall("She's happy they didn't quit and we'll test it.")
print("Whole contractions:", sample_toks)
print("Split contractions:", split_contractions(sample_toks))`,
          explanation:
            'POS taggers and dependency parsers often expect contractions split into two tokens (`did` + `n\'t`, `we` + `\'ll`). Adding a lightweight post-pass supports both modes cleanly.',
          expectedOutput: `Whole contractions: ["She's", 'happy', 'they', "didn't", 'quit', 'and', "we'll", 'test', 'it', '.']
Split contractions: ['She', "'s", 'happy', 'they', 'did', "n't", 'quit', 'and', 'we', "'ll", 'test', 'it', '.']`,
        },
        {
          cellNumber: 8,
          title: 'Checking Tokenizer Coverage (No Lost Non-Space Characters)',
          language: 'python',
          code: `reconstructed_chars = "".join(tokens)
original_nonspace = re.sub(r"\\s+", "", sentence)

print("Non-space chars in input :", len(original_nonspace))
print("Chars captured by tokens :", len(reconstructed_chars))
print("Coverage ratio           :", f"{len(reconstructed_chars)/len(original_nonspace):.1%}")
assert reconstructed_chars == original_nonspace, "Some characters were dropped!"
print("Check PASSED: 100% lossless tokenization!")`,
          explanation:
            'A lossless coverage check compares the input with spaces removed against the concatenated tokens. Reaching 100% guarantees your tokenizer never silently drops an unexpected symbol or character.',
          expectedOutput: `Non-space chars in input : 67
Chars captured by tokens : 67
Coverage ratio           : 100.0%
Check PASSED: 100% lossless tokenization!`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-08',
      title: 'Extend the Tokenizer for Temperatures, Ratios & Indian Lakhs',
      problem:
        'Extend a regex tokenizer so it keeps Indian comma-formatted numbers (`₹1,25,000.50`), temperatures (`37.5°C`), aspect ratios (`16:9`), and ordinary words intact while separating trailing punctuation.',
      input: `"Revenue hit ₹1,25,000.50 at 37.5°C with a 16:9 display!"`,
      expectedOutput:
        `['Revenue', 'hit', '₹1,25,000.50', 'at', '37.5°C', 'with', 'a', '16:9', 'display', '!']`,
      constraints: [
        'Use `re.compile(..., re.VERBOSE)` with non-capturing groups `(?:...)`.',
        'Verify 100% non-space character coverage.',
      ],
      hints: [
        'Match temperatures (`\\d+(?:\\.\\d+)?°[CF]`) and ratios (`\\d+:\\d+`) before plain numbers.',
      ],
      evaluationCriteria: [
        'Correctly keeps `₹1,25,000.50`, `37.5°C`, and `16:9` as single tokens.',
        'Separates trailing `!` into its own token.',
      ],
      sampleSolution: `import re

pat = re.compile(
    r"""
    (?:\\d+(?:\\.\\d+)?°[CF])                  | # Temperature
    (?:\\d+:\\d+)                              | # Aspect ratio
    (?:[₹$€£]?\\d+(?:,\\d+)*(?:\\.\\d+)?)      | # Currency / numbers
    (?:[A-Za-z]+(?:[-'][A-Za-z]+)*)            | # Words
    (?:[.,!?;:])                                 # Punctuation
    """,
    re.VERBOSE,
)

s = "Revenue hit ₹1,25,000.50 at 37.5°C with a 16:9 display!"
print(pat.findall(s))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'If a tokenizer must also handle noisy user chat with emojis (`🔥`), mathematical expressions (`x<=5`), and Hindi/Kannada words, what breaks in an ASCII-only regex tokenizer?',
      pairGuidance:
        'Sketch one pattern addition for Unicode letters and one fallback branch (`\\S`) so no unknown character is ever silently dropped.',
      sampleResponses: [
        {
          persona: 'Multilingual Student',
          response:
            'Using `[A-Za-z]+` drops accented Latin letters and all Indic scripts completely. A Unicode-aware word rule or fallback `\\S` ensures zero silent data loss.',
        },
        {
          persona: 'Pragmatic Engineer',
          response:
            'Always end a production regex tokenizer with a catch-all single-character fallback branch `[^\\s]` so unfamiliar emojis or symbols stay visible for auditing rather than vanishing.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 9: u2-09 — Segmentation
  // =========================================================================
  {
    id: 'u2-09',
    unitId: 'unit-2',
    order: 9,
    slug: 'segmentation',
    title: 'Segmentation',
    subtitle: 'Sentence boundary detection, abbreviation ambiguity, and scoring word segmentation without spaces',
    track: 'python',
    estimatedMinutes: 45,
    coMapping: ['CO2'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Explain why sentence segmentation is harder than splitting on `.`, `?`, and `!` due to abbreviation, decimal, and quotation ambiguity.',
      'Implement an abbreviation-aware offline sentence segmenter and compare it against naive punctuation splitting.',
      'Formulate word segmentation (for spaceless text like Chinese, hashtags, or URLs) as an optimization problem over dictionary/probability scores.',
      'Evaluate segmentation quality quantitatively using boundary precision, recall, and F1 (or WindowDiff intuition).',
    ],
    analogy: {
      title: 'Reading a Continuous Morse or Hashtag Stream',
      everydayExample:
        'When someone sends `#nowreadingnaturalanguageprocessing` without spaces, your brain tests different places to insert spaces until it finds a sequence of real, sensible words. Similarly, when reading `"Dr. Rao arrived at 9.30 a.m."`, you know the first two periods do not end the sentence.',
      nlpMapping:
        '**Sentence segmentation** decides which `.`, `?`, `!` marks genuinely end a sentence. **Word segmentation** inserts word boundaries into unspaced character streams (URLs, hashtags, CJK scripts) by searching for the highest-scoring split.',
      keyTakeaway:
        'Segmentation is really a boundary-decision problem: too many splits shatter sentences or words, while too few merge unrelated units.',
    },
    relatedPracticals: ['experiment-08'],
    background: {
      summary:
        'Tokenization assumes you already know where sentences start and end, and that words are separated by spaces. Bird, Klein, and Loper (Chapter 3, Section 3.8) highlight that **segmentation** actually comes *before* (or alongside) tokenization in two major forms. First, **sentence segmentation** must disambiguate periods that end sentences from periods inside abbreviations (`Dr.`, `Mr.`, `e.g.`, `U.S.`), decimals (`3.14`), and ellipses (`...`). Second, **word segmentation** splits continuous text with no whitespace — such as Chinese, Japanese, Thai, concatenated hashtags, or domain names like `expertsexchange` — into plausible word sequences, often guided by an objective scoring function (inspired by Minimum Description Length / dynamic programming).',
      keyPoints: [
        'Splitting on `.` breaks `"Dr. Nair visited the U.S. at 9.30 a.m. today."` into five broken fragments instead of one sentence.',
        'Rule-based sentence segmenters check **left context** (is the word a known abbreviation?) and **right context** (is the next token capitalized or a closing quote?).',
        'Word segmentation without spaces can be solved cleanly using **dynamic programming** (or greedy longest-match as a fast baseline) to maximize total log-probability of the resulting words.',
        'Evaluate boundary detectors by comparing predicted split positions against gold-standard boundaries using **Boundary Precision, Recall, and F1**.',
      ],
      terminology: [
        {
          term: 'Sentence Boundary Disambiguation (SBD)',
          definition:
            'Deciding whether a punctuation mark (especially `.`) genuinely terminates a sentence or belongs to an abbreviation, decimal, or initial.',
        },
        {
          term: 'Word Segmentation',
          definition:
            'Inserting spaces into unspaced character streams (such as CJK text, hashtags, or URLs) to recover the underlying words.',
        },
        {
          term: 'Greedy Longest-Match',
          definition:
            'A simple baseline that always takes the longest prefix present in a lexicon. Fast, but can get trapped by locally tempting wrong splits.',
        },
        {
          term: 'Dynamic Programming Segmentation',
          definition:
            'A globally optimal search that evaluates all valid split points and picks the sequence of words with the highest total score (minimum cost).',
        },
        {
          term: 'Boundary F1 Score',
          definition:
            'The harmonic mean of precision and recall computed over the set of predicted boundary indices compared to gold-standard boundary indices.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Machine translation, summarization, question answering, and sentiment analysis operate sentence by sentence. If a segmenter breaks a paragraph after `"Dr."`, every downstream model receives nonsensical half-sentences.',
      realWorldHook:
        'Think of speech-to-text transcripts (no punctuation at all) or trending hashtags like `#machinelearningworkshop` and `#saveourplanet`. Accurate segmentation turns continuous streams into readable, searchable text.',
      careerRelevance:
        'Search engineers (URL/hashtag splitting), multilingual NLP specialists (Chinese/Japanese/Thai word segmentation), and OCR/ASR engineers build and evaluate segmentation algorithms constantly.',
    },
    problemStatement: {
      statement:
        'Part A: Compare naive punctuation splitting against an abbreviation- and decimal-aware sentence segmenter on realistic academic text. Part B: Segment unspaced strings (hashtags and compound URLs) using both greedy longest-match and dynamic-programming maximum-score segmentation, and measure boundary precision/recall/F1 against gold boundaries.',
      inputs:
        'A multi-sentence paragraph containing abbreviations (`Dr.`, `Prof.`, `e.g.`, `U.S.`), decimals (`3.5`), and ellipses; plus unspaced English strings paired with a small lexicon and word-frequency dictionary.',
      expectedOutput:
        'Clean sentence lists with zero false splits on abbreviations/decimals, optimal word segmentations for hashtags/compounds, and quantitative Boundary Precision, Recall, and F1 scores.',
      keyChallenges: [
        'Handling abbreviations that legitimately appear at the *end* of a sentence (e.g., `"She moved to the U.S. Last year..."`).',
        'Distinguishing greedy traps (where the longest prefix leads to a dead end) from globally optimal DP splits.',
        'Handling out-of-vocabulary (OOV) tokens gracefully with a fallback character penalty instead of crashing.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-09-1',
        question:
          'Why is checking `next_word[0].isupper()` helpful for sentence boundary detection, and when does it give a false negative or false positive?',
        hint: 'Think about `"Dr. Sharma arrived."` vs. `"I like python. it is fun."`',
        explanation:
          'After `"Dr."`, the next word `"Sharma"` IS capitalized, causing a false positive split! Conversely, in informal chat (`"hello. how are you"`), the next sentence starts lowercase, causing a missed split.',
        sampleAnswer:
          'It catches normal formal prose, but produces a **false positive** when a title abbreviation precedes a capitalized name (`Dr. Sharma`) and a **false negative** in informal lowercase text (`"done. see you"`).',
      },
      {
        id: 'rq-u2-09-2',
        question:
          'Give an example where greedy longest-match word segmentation chooses the wrong split compared to dynamic programming with word frequencies.',
        hint: 'Consider `"together"` vs. `"to get her"` or `"nowhere"` vs. `"now here"`.',
        explanation:
          'In `"therapist"` or `"baseball"` or `"expertsexchange"`, greedy matching picks the longest local prefix (`"experts"` or `"expert"`) without looking ahead at the probability of the remainder, whereas DP scores the *entire* sentence.',
        sampleAnswer:
          'Given `"expertsexchange"` with a tiny lexicon containing `expert`, `experts`, `sex`, `change`, and `exchange`, greedy longest-match picks `"experts"` and might work, while `"thetabledown"` with `theta` in the dictionary can tempt greedy matching into `"theta" + "bled" + "own"` instead of `"the" + "table" + "down"`. DP maximizes the total sentence score across all splits.',
      },
      {
        id: 'rq-u2-09-3',
        question:
          'Suppose a gold segmentation has boundaries `{3, 8, 12}` and your algorithm predicts `{3, 6, 8, 12}`. What are its Precision, Recall, and F1?',
        hint: 'TP = 3, FP = 1, FN = 0.',
        explanation:
          'Every gold boundary was found (Recall = 3/3 = 1.0), while 1 of 4 predicted boundaries was extra (Precision = 3/4 = 0.75). F1 = 2 * 0.75 * 1.0 / (0.75 + 1.0) ≈ 0.857.',
        sampleAnswer:
          'TP = 3 (`{3, 8, 12}`), FP = 1 (`{6}`), FN = 0. So Precision = `3/4 = 0.75`, Recall = `3/3 = 1.00`, and F1 ≈ `0.857`.',
      },
    ],
    methodology: {
      overview:
        'For sentence segmentation, protect known abbreviations, initials, decimals, and ellipses before evaluating punctuation boundaries. For word segmentation, represent each word\'s unigram probability as a negative log cost (`-log P(w)`) and use dynamic programming to find the globally minimum-cost partition of the character string.',
      algorithmSteps: [
        'For **Sentence Segmentation (SBD)**: detect candidate boundary punctuation (`.`, `?`, `!`) along with left-token and right-token context.',
        'Suppress splits when the dot is inside a decimal (`\\d\\.\\d`), ellipsis (`...`), or known abbreviation (`dr.`, `mr.`, `prof.`, `e.g.`, `i.e.`, `u.s.`).',
        'Split cleanly when punctuation is followed by whitespace and a likely sentence start (or closing quote + whitespace + capital letter).',
        'For **Word Segmentation**: assign each known lexicon word a cost `-log P(w)` and assign unknown characters/substrings a higher OOV penalty.',
        'Run Dynamic Programming from index `0` to `n`, tracking the best total cost `dp[i]` and backpointer `prev[i]` for each prefix.',
        'Backtrack from `n` to `0` to recover the optimal word sequence and compute Boundary Precision, Recall, and F1 against gold splits.',
      ],
      mathRepresentation: {
        formula: 'w^* = \\arg\\min_{w_1, \\dots, w_m} \\sum_{j=1}^{m} \\bigl(-\\log P(w_j)\\bigr)',
        explanation:
          'Maximizing the product of word probabilities under a unigram model is mathematically identical to minimizing the sum of negative log-probabilities — which dynamic programming solves in quadratic time.',
        variables: [
          { symbol: 'w_1, \\dots, w_m', meaning: 'Candidate sequence of words whose concatenation equals the unspaced input string.' },
          { symbol: 'P(w_j)', meaning: 'Estimated probability of word w_j in a reference corpus (with OOV penalty for unseen strings).' },
          { symbol: 'w^*', meaning: 'Globally optimal segmentation minimizing total cost.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Sentence Segmentation',
          input: '"Dr. Nair earned a 3.9 G.P.A. at M.I.T. He now teaches NLP!"',
          operation: 'Naive `.split(".")` vs. abbreviation-aware SBD',
          output: '2 clean sentences instead of 8 broken pieces',
        },
        {
          stage: 'Stage 2: Unspaced Word Input',
          input: '"thetabledown" & "naturallanguageprocessing"',
          operation: 'Load unigram frequency lexicon + `-log P(w)` costs',
          output: 'Candidate word graph over character indices `0..n`',
        },
        {
          stage: 'Stage 3: DP Optimization',
          input: 'Character indices `0..n`',
          operation: 'Compute `dp[i] = min(dp[j] + cost(s[j:i]))` & backtrack',
          output: '`["the", "table", "down"]` and `["natural", "language", "processing"]`',
        },
        {
          stage: 'Stage 4: Evaluation',
          input: 'Predicted boundary index set vs. gold index set',
          operation: 'Compute Boundary Precision, Recall, and F1',
          output: 'P = 1.00, R = 1.00, F1 = 1.00 on benchmark examples',
        },
      ],
      diagram: {
        title: 'Sentence & Word Segmentation Decision Model',
        caption: 'Two complementary boundary-detection problems solved before downstream tagging.',
        type: 'table',
        tableHeaders: ['Task', 'Input Example', 'Naive Failure', 'Better Approach'],
        tableRows: [
          ['Sentence SBD', 'Dr. Rao paid ₹9.50. Next!', 'Splits at `Dr.` & `9.50`', 'Abbrev + decimal + right-context rules'],
          ['Word Split (Hashtag)', '#thetabledown', 'Greedy picks `theta`', 'DP minimizing `-log P(w)`'],
          ['Evaluation', 'Pred vs. Gold boundaries', 'Exact string match too harsh', 'Boundary Precision, Recall & F1'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Multilingual NLP (CJK & Thai)',
        application: 'Word segmentation converts unspaced Chinese, Japanese, and Thai sentences into tokens before POS tagging or translation.',
        impact: 'Foundational preprocessing step for over a billion users\' written languages.',
      },
      {
        domain: 'Search & Domain/Hashtag Parsing',
        application: 'Splitting concatenated hashtags (`#summerinternship2026`) and URL slugs (`learndatascience.org`) into searchable terms.',
        impact: 'Dramatically improves indexing, ad targeting, and accessibility screen readers.',
      },
      {
        domain: 'Legal, Medical & Academic Parsing',
        application: 'Accurate sentence boundary detection across dense citations (`Sec. 4.2`, `Fig. 3`, `et al.`, `mg/dL`).',
        impact: 'Prevents breaking clinical instructions or legal clauses across incorrect sentence boundaries.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-09-segmentation.ipynb',
      primaryLanguage: 'python',
      overview:
        'Eight offline-safe Python cells covering abbreviation-aware sentence boundary detection, naive failure comparison, greedy longest-match vs. dynamic-programming word segmentation, and Boundary Precision/Recall/F1 evaluation.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Sample Multi-Sentence Paragraph',
          language: 'python',
          code: `import math
import re

paragraph = (
    "Dr. Nair earned a 3.9 GPA and studied in the U.S.A. for two years. "
    "Today he teaches e.g. tokenization and parsing at 9.30 a.m.! "
    "Wait... is segmentation really harder than splitting on dots? Yes."
)

print("Paragraph:")
print(paragraph)`,
          explanation:
            'This paragraph packs classic sentence-boundary traps: title (`Dr.`), decimal (`3.9`, `9.30`), dotted abbreviation (`U.S.A.`, `e.g.`, `a.m.`), ellipsis (`...`), `!`, and `?`.',
          expectedOutput: `Paragraph:
Dr. Nair earned a 3.9 GPA and studied in the U.S.A. for two years. Today he teaches e.g. tokenization and parsing at 9.30 a.m.! Wait... is segmentation really harder than splitting on dots? Yes.`,
        },
        {
          cellNumber: 2,
          title: 'Naive Period Splitting vs. Its Failures',
          language: 'python',
          code: `naive_sents = [s.strip() for s in re.split(r"[.!?]+", paragraph) if s.strip()]
print(f"Naive split produced {len(naive_sents)} fragments:")
for i, s in enumerate(naive_sents, 1):
    print(f"  {i}. {s}")`,
          explanation:
            'Naive punctuation splitting explodes 4 real sentences into 14 broken fragments, destroying `Dr.`, `3.9`, `U.S.A.`, `e.g.`, and `9.30 a.m.`!',
          expectedOutput: `Naive split produced 14 fragments:
  1. Dr
  2. Nair earned a 3
  3. 9 GPA and studied in the U
  4. S
  5. A
  6. for two years
  7. Today he teaches e
  8. g
  9. tokenization and parsing at 9
  10. 30 a
  11. m
  12. Wait
  13. is segmentation really harder than splitting on dots
  14. Yes`,
        },
        {
          cellNumber: 3,
          title: 'Abbreviation-Aware Sentence Segmenter',
          language: 'python',
          code: `ABBREVIATIONS = {"dr.", "mr.", "mrs.", "ms.", "prof.", "e.g.", "i.e.", "u.s.a.", "a.m.", "p.m."}

def segment_sentences(text: str) -> list[str]:
    sentences = []
    start = 0
    for m in re.finditer(r"(\\.\\.\\.|[.!?])(?=\\s+|$)", text):
        punct = m.group(1)
        end = m.end()
        # Never split on ellipses
        if punct == "...":
            continue
        # Inspect preceding word ending with '.'
        prev_chunk = text[start:end].split()
        last_word = prev_chunk[-1].lower() if prev_chunk else ""
        if punct == "." and last_word in ABBREVIATIONS:
            continue
        sent = text[start:end].strip()
        if sent:
            sentences.append(sent)
        start = end
    tail = text[start:].strip()
    if tail:
        sentences.append(tail)
    return sentences

clean_sents = segment_sentences(paragraph)
print(f"Abbrev-aware split produced {len(clean_sents)} sentences:")
for i, s in enumerate(clean_sents, 1):
    print(f"  {i}. {s}")`,
          explanation:
            'By checking ellipses and consulting a known abbreviation set, the segmenter keeps `Dr.`, `3.9`, `U.S.A.`, `e.g.`, and `9.30 a.m.` safely intact while splitting at all 4 true sentence boundaries.',
          expectedOutput: `Abbrev-aware split produced 4 sentences:
  1. Dr. Nair earned a 3.9 GPA and studied in the U.S.A. for two years.
  2. Today he teaches e.g. tokenization and parsing at 9.30 a.m.!
  3. Wait... is segmentation really harder than splitting on dots?
  4. Yes.`,
        },
        {
          cellNumber: 4,
          title: 'Building a Small Frequency Lexicon for Word Segmentation',
          language: 'python',
          code: `WORD_COUNTS = {
    "the": 1000, "a": 800, "in": 600, "to": 700, "and": 750,
    "natural": 120, "language": 150, "processing": 140,
    "table": 90, "down": 110, "theta": 8, "bled": 6, "own": 80,
    "nlp": 100, "lab": 95, "workshop": 85, "2026": 60,
    "save": 70, "our": 200, "planet": 65,
}
TOTAL = sum(WORD_COUNTS.values())
# Higher cost for unseen strings prevents shattering known words
OOV_COST = -math.log(0.5 / TOTAL) + 6.0

def word_cost(word: str) -> float:
    count = WORD_COUNTS.get(word.lower())
    if count is None:
        return OOV_COST + len(word) * 1.5
    return -math.log(count / TOTAL)

for w in ["the", "table", "theta"]:
    print(f"{w:8s} -> cost={word_cost(w):.2f}")`,
          explanation:
            'Frequent words like `"the"` have a low negative log cost, while rare words like `"theta"` cost much more. Dynamic programming will use these costs to prefer common, natural splits.',
          expectedOutput: `the      -> cost=1.70
table    -> cost=4.11
theta    -> cost=6.53`,
        },
        {
          cellNumber: 5,
          title: 'Greedy Longest-Match Baseline (and Its Trap)',
          language: 'python',
          code: `def greedy_segment(text: str, vocab: set[str]) -> list[str]:
    result = []
    i = 0
    while i < len(text):
        best = None
        for j in range(len(text), i, -1):
            if text[i:j].lower() in vocab:
                best = text[i:j]
                break
        if best is None:
            result.append(text[i])
            i += 1
        else:
            result.append(best)
            i += len(best)
    return result

vocab = set(WORD_COUNTS.keys())
print("Greedy 'thetabledown'            :", greedy_segment("thetabledown", vocab))
print("Greedy 'naturallanguageprocessing':", greedy_segment("naturallanguageprocessing", vocab))`,
          explanation:
            'Greedy longest-match gets fooled by `"thetabledown"` because `"theta"` is 5 letters long (longer than `"the"`), forcing an unnatural split `["theta", "bled", "own"]`!',
          expectedOutput: `Greedy 'thetabledown'            : ['theta', 'bled', 'own']
Greedy 'naturallanguageprocessing': ['natural', 'language', 'processing']`,
        },
        {
          cellNumber: 6,
          title: 'Dynamic-Programming Optimal Word Segmentation',
          language: 'python',
          code: `def dp_segment(text: str, max_word_len: int = 20) -> list[str]:
    n = len(text)
    dp = [float("inf")] * (n + 1)
    back = [-1] * (n + 1)
    dp[0] = 0.0

    for i in range(1, n + 1):
        start_min = max(0, i - max_word_len)
        for j in range(start_min, i):
            cand = text[j:i]
            cost = dp[j] + word_cost(cand)
            if cost < dp[i]:
                dp[i] = cost
                back[i] = j

    words = []
    idx = n
    while idx > 0:
        prev = back[idx]
        words.append(text[prev:idx])
        idx = prev
    return words[::-1]

print("DP 'thetabledown'            :", dp_segment("thetabledown"))
print("DP 'naturallanguageprocessing':", dp_segment("naturallanguageprocessing"))
print("DP 'saveourplanet'           :", dp_segment("saveourplanet"))`,
          explanation:
            'Unlike greedy matching, DP checks *every* valid split path and easily prefers `["the", "table", "down"]` because its total negative log-probability is dramatically lower than `["theta", "bled", "own"]`.',
          expectedOutput: `DP 'thetabledown'            : ['the', 'table', 'down']
DP 'naturallanguageprocessing': ['natural', 'language', 'processing']
DP 'saveourplanet'           : ['save', 'our', 'planet']`,
        },
        {
          cellNumber: 7,
          title: 'Evaluating Segmentation with Boundary Precision, Recall & F1',
          language: 'python',
          code: `def boundary_set(words: list[str]) -> set[int]:
    pos = 0
    bounds = set()
    for w in words[:-1]:
        pos += len(w)
        bounds.add(pos)
    return bounds

def boundary_f1(pred_words: list[str], gold_words: list[str]) -> tuple[float, float, float]:
    pred_b = boundary_set(pred_words)
    gold_b = boundary_set(gold_words)
    tp = len(pred_b & gold_b)
    prec = tp / len(pred_b) if pred_b else 1.0
    rec = tp / len(gold_b) if gold_b else 1.0
    f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    return prec, rec, f1

gold = ["the", "table", "down"]
for name, pred in [("Greedy", greedy_segment("thetabledown", vocab)), ("DP    ", dp_segment("thetabledown"))]:
    p, r, f1 = boundary_f1(pred, gold)
    print(f"{name}: pred={pred} | P={p:.2f} R={r:.2f} F1={f1:.2f}")`,
          explanation:
            'Comparing boundary-index sets (`{3, 8}` vs `{5, 9}`) gives a fair partial-credit metric instead of binary pass/fail string equality.',
          expectedOutput: `Greedy: pred=['theta', 'bled', 'own'] | P=0.00 R=0.00 F1=0.00
DP    : pred=['the', 'table', 'down'] | P=1.00 R=1.00 F1=1.00`,
        },
        {
          cellNumber: 8,
          title: 'Hashtag Cleaner Combining Stripping + DP Segmentation',
          language: 'python',
          code: `hashtags = ["#nlplabworkshop2026", "#saveourplanet", "#naturallanguageprocessing"]
for tag in hashtags:
    raw = tag.lstrip("#")
    print(f"{tag:28s} -> {' '.join(dp_segment(raw))}")`,
          explanation:
            'Combining a simple `#` strip with our DP segmenter immediately turns noisy social-media hashtags into clean, readable multi-word phrases ready for downstream topic modeling.',
          expectedOutput: `#nlplabworkshop2026          -> nlp lab workshop 2026
#saveourplanet               -> save our planet
#naturallanguageprocessing   -> natural language processing`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-09',
      title: 'Handle Sentence-Final Abbreviations Gracefully',
      problem:
        'Extend `segment_sentences()` so that it still keeps `Dr.` inside `"Dr. Rao spoke."`, while correctly splitting when a known abbreviation is followed by a new sentence starting with a capital word (Wait: think about `"in the U.S.A. Then he left."`!).',
      input:
        '"She studied in the U.S.A. Then she moved to Pune. Dr. Iyer welcomed her."',
      expectedOutput:
        `['She studied in the U.S.A.', 'Then she moved to Pune.', 'Dr. Iyer welcomed her.']`,
      constraints: [
        'Use only standard-library `re`.',
        'Do not split after titles like `Dr.`, `Mr.`, `Mrs.`, `Prof.` even when followed by a capitalized surname.',
      ],
      hints: [
        'Split abbreviations into two categories: `NON_FINAL_TITLES` (`dr.`, `mr.`, `prof.`) vs. `CAN_END_SENTENCE` (`u.s.a.`, `etc.`, `ph.d.`).',
        'Allow a split after `CAN_END_SENTENCE` when the next token begins with an uppercase letter.',
      ],
      evaluationCriteria: [
        'Correctly splits after `U.S.A.` before `Then`.',
        'Still refuses to split after `Dr.` before `Iyer`.',
      ],
      sampleSolution: `import re

TITLES = {"dr.", "mr.", "mrs.", "ms.", "prof."}
CAN_END = {"u.s.a.", "u.k.", "etc.", "ph.d."}

def smart_segment(text: str) -> list[str]:
    sents, start = [], 0
    for m in re.finditer(r"(\\.\\.\\.|[.!?])(?=\\s+|$)", text):
        punct, end = m.group(1), m.end()
        if punct == "...":
            continue
        last_word = text[start:end].split()[-1].lower()
        rest = text[end:].lstrip()
        if punct == "." and last_word in TITLES:
            continue
        if punct == "." and last_word in CAN_END and rest and not rest[0].isupper():
            continue
        sents.append(text[start:end].strip())
        start = end
    if text[start:].strip():
        sents.append(text[start:].strip())
    return sents

sample = "She studied in the U.S.A. Then she moved to Pune. Dr. Iyer welcomed her."
for s in smart_segment(sample):
    print("-", s)`,
      language: 'python',
      difficulty: 'Advanced',
    },
    reflectionAndDiscussion: {
      prompt:
        'When reading a sentence like `"She visited the U.S. President in D.C. yesterday."`, notice how two different abbreviations sit right before a capital word and a lowercase word. Why is a supervised classifier (like Punkt or a small neural model) eventually better than hand-written lists?',
      pairGuidance:
        'Brainstorm three features a machine-learning sentence segmenter could inspect around every `.` character.',
      sampleResponses: [
        {
          persona: 'Rule-Engineering Student',
          response:
            'Hand-written abbreviation lists work well for clean English labs, but new abbreviations, product names, and domain terms appear constantly — maintaining lists manually never finishes.',
        },
        {
          persona: 'ML-Oriented Student',
          response:
            'A classifier can learn features like token length, whether the token contains internal dots, whether it typically appears lowercase, and the capitalization probability of the *next* word directly from a corpus.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 10: u2-10 — Formatting Lists into Strings
  // =========================================================================
  {
    id: 'u2-10',
    unitId: 'unit-2',
    order: 10,
    slug: 'formatting-lists-into-strings',
    title: 'Formatting Lists into Strings',
    subtitle: 'Clean output generation using join(), f-strings, alignment specifiers, textwrap, and safe UTF-8 file writing',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Convert lists of tokens back into readable strings using `str.join()` and smart spacing rules for punctuation.',
      'Format aligned linguistic tables, frequency distributions, and evaluation reports using Python f-strings and width specifiers.',
      'Wrap long prose paragraphs cleanly with `textwrap.fill()` for readable terminal and report outputs.',
      'Write formatted reports and CSV/TSV summaries safely to disk with explicit `encoding="utf-8"`.',
    ],
    analogy: {
      title: 'Typesetting a Printed Book Page',
      everydayExample:
        'After editors verify every word on individual index cards, a typesetter arranges those cards into neat lines, pulls punctuation snugly against the preceding word, aligns columns in tables, and wraps paragraphs so the page fits cleanly inside its margins.',
      nlpMapping:
        'NLP algorithms operate on Python lists, tuples, and dictionaries (`["Dr.", "Rao", "spoke", "."]`). Formatting turns those internal structures back into readable prose, neat frequency tables, and UTF-8 reports for humans.',
      keyTakeaway:
        'Great NLP output is readable output: `join()`, f-strings, and `textwrap` bridge the gap between raw Python lists and polished human-facing text.',
    },
    relatedPracticals: ['experiment-08'],
    background: {
      summary:
        'Processing raw text is a round-trip journey: we split strings into lists of tokens for analysis, and finally we format lists and summary tables back into polished strings (Bird, Klein, and Loper, Chapter 3, Section 3.9). Beginners often concatenate strings inside a loop with `+=`, which is both clunky and slow. Python provides idiomatic, fast tools: `separator.join(items)` combines sequences cleanly; modern **f-strings** (`f"{word:<15} {count:>5d}"`) align columns and format decimals/percentages; `textwrap.fill()` wraps long lines cleanly to a target column width; and `with open(..., "w", encoding="utf-8")` persists reports without encoding glitches.',
      keyPoints: [
        'Prefer `" ".join(tokens)` over repeated `result += tok + " "` inside loops — `join()` allocates the final string once and is far cleaner.',
        'All items passed to `sep.join(iterable)` must be strings; convert numbers or tuples first with `map(str, items)` or a generator expression.',
        'Use f-string alignment (`<` left, `>` right, `^` center) and numeric formats (`.2f`, `.1%`, `,`) to build crisp console tables without third-party libraries.',
        'Detokenizing (`["hello", ",", "world", "!"]` -> `"hello, world!"`) needs a quick punctuation spacing rule so punctuation attaches cleanly to the previous word.',
      ],
      terminology: [
        {
          term: '`str.join(iterable)`',
          definition:
            'A string method that joins an iterable of strings using the caller string as the separator between elements (e.g., `", ".join(["a", "b"])` -> `"a, b"`).',
        },
        {
          term: 'f-string (Formatted String Literal)',
          definition:
            'A Python string prefixed with `f` that evaluates expressions inside `{}` and supports concise alignment, padding, and precision format specifiers.',
        },
        {
          term: 'Detokenization',
          definition:
            'Converting a list of tokens back into natural prose by attaching punctuation properly (no space before `,`, `.`, `!`, `?`, or closing quotes).',
        },
        {
          term: 'Format Specifier',
          definition:
            'Instructions after `:` inside `{...}` such as `<15` (left-align width 15), `>6d` (right-align integer), or `.2%` (percentage with 2 decimals).',
        },
        {
          term: '`textwrap.fill()`',
          definition:
            'A standard-library utility that wraps a long paragraph into lines not exceeding a chosen width without breaking words in the middle.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'A raw Python printout like `[(\'the\', 42), (\'nlp\', 19)]` is fine for debugging, but useless for a faculty demo, stakeholder report, or chatbot reply. Clean string formatting turns your model\'s output into something people actually enjoy reading.',
      realWorldHook:
        'After building a corpus analyzer or spam classifier, you can generate an entire formatted Markdown/plain-text summary table — complete with aligned columns, percentage bars, and wrapped example snippets — in 10 lines of pure Python.',
      careerRelevance:
        'Report generation, prompt templating for LLMs, structured logging, CSV/TSV export, and CLI developer tools all depend on fluent Python string formatting.',
    },
    problemStatement: {
      statement:
        'Given a list of tokens (including punctuation), a word-frequency dictionary, and a long prose summary, write Python formatting utilities that (1) detokenize the token list into natural punctuated prose, (2) print an aligned frequency distribution table with percentages and mini ASCII bar charts, (3) wrap long descriptions to 60 columns, and (4) save the final report safely as UTF-8 text.',
      inputs:
        'A tokenized sentence list with punctuation, a `Counter` of word frequencies, and a long descriptive string.',
      expectedOutput:
        'Naturally punctuated prose, a crisp right/left-aligned frequency report table, wrapped paragraphs, and a saved UTF-8 `.txt` report verified by reading it back.',
      keyChallenges: [
        'Avoiding `TypeError: sequence item expected str instance, int found` when joining mixed lists.',
        'Attaching closing punctuation (`.`, `,`, `!`, `?`, `)`) without inserting stray spaces while keeping opening brackets `(` tight to the next word.',
        'Keeping numeric columns right-aligned and text columns left-aligned so reports scan effortlessly.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'rq-u2-10-1',
        question:
          'What exception does `", ".join(["NLP", 2026, "Unit", 2])` raise in Python, and what is the cleanest one-line fix?',
        hint: '`join()` only accepts `str` objects.',
        explanation:
          '`str.join()` does not implicitly convert integers or floats to strings, so it raises a `TypeError`. Converting elements via `map(str, items)` or `(str(x) for x in items)` fixes it cleanly.',
        sampleAnswer:
          'It raises `TypeError: sequence item 1: expected str instance, int found`. Fix it with `", ".join(map(str, items))` or `", ".join(str(x) for x in items)`.',
      },
      {
        id: 'rq-u2-10-2',
        question:
          'Why is `" ".join(words)` preferred over repeatedly doing `s = s + word + " "` in a loop over 100,000 tokens?',
        hint: 'Remember that Python strings are **immutable**.',
        explanation:
          'Because strings are immutable, every `+=` creates a brand-new copy of all characters accumulated so far, risking $O(n^2)$ copying work. `join()` computes the total length once and copies each token once in $O(n)$ time.',
        sampleAnswer:
          'Strings are immutable, so repeated concatenation copies growing prefixes over and over ($O(n^2)$ worst case). `" ".join(words)` allocates the final buffer once and finishes in linear $O(n)$ time with no trailing space.',
      },
      {
        id: 'rq-u2-10-3',
        question:
          'In detokenization, why does `" ".join(["Hi", ",", "world", "!"])` look unnatural, and what two simple rules fix most cases?',
        hint: 'Compare spacing around commas/periods versus opening parentheses.',
        explanation:
          'Plain `" ".join()` puts spaces on *both* sides of every punctuation token. Removing the space before closing punctuation (`. , ! ? ; : )`) and after opening brackets (`(` `[`) immediately produces natural prose.',
        sampleAnswer:
          'Plain joining yields `"Hi , world !"`. Removing spaces before `. , ! ? ; : )` and after `( [` turns it into `"Hi, world!"`.',
      },
    ],
    methodology: {
      overview:
        'Convert Python collections back to readable text in four tidy patterns: `sep.join()` for flat sequences (with `str()` coercion where needed), regex-assisted detokenization for punctuated sentences, f-string format specs for aligned tables and percentages, and `textwrap.fill()` + UTF-8 context managers for saving polished reports.',
      algorithmSteps: [
        'Use `sep.join(str(x) for x in items)` to concatenate any list or tuple safely in linear time.',
        'For natural prose, join tokens with spaces and remove stray spaces before closing punctuation and after opening brackets.',
        'For tables and metrics, build header/divider lines and format rows with f-string alignment (`<`, `>`, `^`), precision (`.2f`, `.1%`), and optional bar indicators.',
        'Wrap long notes or generated summaries with `textwrap.fill(text, width=60)` so output stays readable on narrow screens.',
        'Write the final formatted string to disk using `Path.write_text(..., encoding="utf-8")` and verify with a round-trip read.',
      ],
      mathRepresentation: {
        formula: '\\text{RelFreq}(w) = \\frac{\\text{count}(w)}{\\sum_{v \\in V} \\text{count}(v)} \\times 100\\%',
        explanation:
          'Showing both raw counts and relative frequency percentages in a formatted table makes corpus comparisons fair across documents of different lengths.',
        variables: [
          { symbol: '\\text{count}(w)', meaning: 'Absolute number of occurrences of token w.' },
          { symbol: '\\sum_{v \\in V} \\text{count}(v)', meaning: 'Total token count across the corpus.' },
        ],
      },
      ipoDemo: [
        {
          stage: 'Stage 1: Token List Input',
          input: '["Dr.", "Rao", "said", ":", "NLP", "is", "fun", "!"]',
          operation: 'Convert list of tokens to natural prose',
          output: '"Dr. Rao said: NLP is fun!"',
        },
        {
          stage: 'Stage 2: Frequency Data',
          input: '[("nlp", 12), ("text", 9), ("regex", 6), ("token", 5)]',
          operation: 'Format aligned table using f-strings (`<10`, `>5d`, `>6.1%`)',
          output: 'Clean 4-column report with ASCII bar chart',
        },
        {
          stage: 'Stage 3: Line Wrapping',
          input: 'Long 180-character summary paragraph',
          operation: '`textwrap.fill(summary, width=56)`',
          output: 'Balanced multi-line paragraph fitting cleanly in terminal',
        },
        {
          stage: 'Stage 4: Persist Report',
          input: 'Formatted report string containing `₹` and `—`',
          operation: '`Path("report.txt").write_text(report, encoding="utf-8")`',
          output: 'Saved UTF-8 file ready for submission or sharing',
        },
      ],
      diagram: {
        title: 'Python List-to-String Formatting Toolkit',
        caption: 'Choosing the right built-in tool for each output format.',
        type: 'table',
        tableHeaders: ['Goal', 'Python Idiom', 'Example Output'],
        tableRows: [
          ['Simple join', '", ".join(items)', 'apple, banana, cherry'],
          ['Detokenize prose', 'join + regex punct cleanup', 'Dr. Rao said: NLP is fun!'],
          ['Aligned table', 'f"{w:<10} {c:>4d} {p:>6.1%}"', 'nlp          12  37.5%'],
          ['Paragraph wrap', 'textwrap.fill(text, width=60)', 'Neat lines <= 60 chars'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Chatbots & NLG Systems',
        application: 'Detokenizing generated token lists into properly punctuated, human-readable responses.',
        impact: 'Ensures assistants sound natural without awkward spaces before commas or periods.',
      },
      {
        domain: 'Automated Evaluation Dashboards',
        application: 'Generating aligned confusion matrices, classification reports (precision/recall/F1), and log summaries.',
        impact: 'Makes model comparisons instantly scannable in terminals, notebooks, and CI logs.',
      },
      {
        domain: 'Data Export & Prompt Templating',
        application: 'Formatting retrieved document chunks and metadata into structured prompts or TSV/CSV exports.',
        impact: 'Improves downstream LLM prompt clarity and produces clean UTF-8 data files.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-10-formatting-lists-into-strings.ipynb',
      primaryLanguage: 'python',
      overview:
        'Eight offline-safe Python cells covering `str.join()` with type coercion, detokenization, f-string column alignment, ASCII bar charts, `textwrap.fill()`, TSV export, and UTF-8 file writing.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Basic join() Patterns',
          language: 'python',
          code: `from collections import Counter
from pathlib import Path
import re
import textwrap

tokens = ["Processing", "raw", "text", "in", "Python"]
print("Space join :", " ".join(tokens))
print("Comma join :", ", ".join(tokens))
print("Pipe join  :", " | ".join(tokens))

# Mixed types need str() coercion before joining
mixed = ["Unit", 2, "—", "Topics", 6, "to", 10]
print("Mixed join :", " ".join(str(x) for x in mixed))`,
          explanation:
            '`str.join()` is Python\'s fastest, cleanest way to merge a list into a string. Remember to wrap non-string items with `str()` (or `map(str, ...)`) to avoid `TypeError`.',
          expectedOutput: `Space join : Processing raw text in Python
Comma join : Processing, raw, text, in, Python
Pipe join  : Processing | raw | text | in | Python
Mixed join : Unit 2 — Topics 6 to 10`,
        },
        {
          cellNumber: 2,
          title: 'Detokenizing Punctuated Token Lists Cleanly',
          language: 'python',
          code: `def detokenize(toks: list[str]) -> str:
    text = " ".join(toks)
    # Remove space before closing punctuation
    text = re.sub(r"\\s+([.,!?;:)\\]])", r"\\1", text)
    # Remove space after opening brackets
    text = re.sub(r"([(\\[])\\s+", r"\\1", text)
    return text

sample_toks = ["Dr.", "Rao", "said", ":", "NLP", "(", "Unit", "2", ")", "is", "fun", "!"]
print("Naive join :", " ".join(sample_toks))
print("Detokenized:", detokenize(sample_toks))`,
          explanation:
            'Two tidy `re.sub()` passes pull punctuation snug against neighboring words while keeping parentheses tight around `(Unit 2)`.',
          expectedOutput: `Naive join : Dr. Rao said : NLP ( Unit 2 ) is fun !
Detokenized: Dr. Rao said: NLP (Unit 2) is fun!`,
        },
        {
          cellNumber: 3,
          title: 'Human-Friendly English List Joining (Oxford Comma)',
          language: 'python',
          code: `def oxford_join(items: list[str]) -> str:
    if not items:
        return ""
    if len(items) == 1:
        return items[0]
    if len(items) == 2:
        return f"{items[0]} and {items[1]}"
    return f"{', '.join(items[:-1])}, and {items[-1]}"

for group in [["regex"], ["stemming", "lemmatization"], ["Unicode", "regex", "tokenization", "segmentation"]]:
    print(oxford_join(group))`,
          explanation:
            'A small helper handles 0, 1, 2, or 3+ items gracefully — perfect for chatbot replies and generated summary sentences.',
          expectedOutput: `regex
stemming and lemmatization
Unicode, regex, tokenization, and segmentation`,
        },
        {
          cellNumber: 4,
          title: 'Aligned Frequency Table with f-Strings & ASCII Bars',
          language: 'python',
          code: `corpus_words = (
    "nlp text regex token text nlp python token text nlp "
    "regex normalize segment text nlp format string python"
).split()

counts = Counter(corpus_words)
total = sum(counts.values())

lines = [
    f"{'Word':<12} {'Count':>5} {'Share':>7}  Bar",
    "-" * 38,
]
for word, cnt in counts.most_common():
    share = cnt / total
    bar = "#" * (cnt * 2)
    lines.append(f"{word:<12} {cnt:>5d} {share:>7.1%}  {bar}")

report_table = "\\n".join(lines)
print(report_table)`,
          explanation:
            'Combining `<12` (left-align text), `>5d` (right-align integer), and `>7.1%` (percentage) creates an instantly readable table with zero external dependencies.',
          expectedOutput: `Word         Count   Share  Bar
--------------------------------------
nlp              4   22.2%  ########
text             4   22.2%  ########
regex            2   11.1%  ####
token            2   11.1%  ####
python           2   11.1%  ####
normalize        1    5.6%  ##
segment          1    5.6%  ##
format           1    5.6%  ##
string           1    5.6%  ##`,
        },
        {
          cellNumber: 5,
          title: 'Formatting Conditional Summary Sentences via List Comprehension',
          language: 'python',
          code: `top_terms = [f"{w} ({c})" for w, c in counts.most_common(3)]
summary = f"Top 3 terms across {total} tokens: {oxford_join(top_terms)}."
print(summary)`,
          explanation:
            'Pairing a list comprehension with `oxford_join()` bridges structured `Counter` output directly into crisp natural-language reporting.',
          expectedOutput: `Top 3 terms across 18 tokens: nlp (4), text (4), and regex (2).`,
        },
        {
          cellNumber: 6,
          title: 'Wrapping Long Paragraphs with textwrap.fill()',
          language: 'python',
          code: `long_note = (
    "Text formatting is the final bridge between internal NLP data structures "
    "like token lists and human-readable reports. Using join(), aligned f-strings, "
    "and textwrap ensures every console printout and saved file stays neat and scannable."
)

wrapped = textwrap.fill(long_note, width=52)
print(wrapped)`,
          explanation:
            '`textwrap.fill()` breaks only on whitespace boundaries so long prose never overflows a narrow terminal or notebook cell.',
          expectedOutput: `Text formatting is the final bridge between internal
NLP data structures like token lists and human-
readable reports. Using join(), aligned f-strings,
and textwrap ensures every console printout and
saved file stays neat and scannable.`,
        },
        {
          cellNumber: 7,
          title: 'Building TSV Output Without External Libraries',
          language: 'python',
          code: `tsv_lines = ["word\\tcount\\tshare"]
for word, cnt in counts.most_common(5):
    tsv_lines.append(f"{word}\\t{cnt}\\t{cnt/total:.4f}")

tsv_content = "\\n".join(tsv_lines)
print(tsv_content)`,
          explanation:
            'Tab-separated values (`\\t`) created with `join()` and f-strings import directly into Excel, Google Sheets, or pandas with zero quoting headaches for plain words.',
          expectedOutput: `word\tcount\tshare
nlp\t4\t0.2222
text\t4\t0.2222
regex\t2\t0.1111
token\t2\t0.1111
python\t2\t0.1111`,
        },
        {
          cellNumber: 8,
          title: 'Writing & Verifying a Complete UTF-8 Report on Disk',
          language: 'python',
          code: `report_path = Path("u2_10_nlp_report.txt")
full_report = "\\n\\n".join([
    "=== UNIT 2 CORPUS SUMMARY (₹0 Offline Lab) ===",
    summary,
    report_table,
    wrapped,
])

report_path.write_text(full_report, encoding="utf-8")
read_back = report_path.read_text(encoding="utf-8")

print(f"Saved {report_path.name} ({report_path.stat().st_size} bytes)")
print("Round-trip exact match?", read_back == full_report)
print("Line count in report  :", len(read_back.splitlines()))`,
          explanation:
            'Joining whole sections with `"\\n\\n".join(...)` creates consistent blank-line spacing, and explicit `encoding="utf-8"` preserves symbols like `₹` across Windows, Linux, and Colab.',
          expectedOutput: `Saved u2_10_nlp_report.txt (634 bytes)
Round-trip exact match? True
Line count in report  : 20`,
        },
      ],
    },
    challenge: {
      id: 'ch-u2-10',
      title: 'Format a Neat Model Evaluation Report',
      problem:
        'Write a function `format_metrics_table(results)` that accepts a list of tuples `(model_name, precision, recall, f1)` and returns a cleanly aligned plain-text table with headers, a dashed separator, and percentages formatted to 1 decimal place (e.g., `88.5%`).',
      input:
        `[("Naive Baseline", 0.72, 0.65, 0.683), ("Regex Rules", 0.885, 0.81, 0.846), ("Hybrid DP", 0.942, 0.918, 0.930)]`,
      expectedOutput:
        'A multi-line aligned string with `Model`, `Prec`, `Recall`, and `F1` columns.',
      constraints: [
        'Use `str.join()` and f-string alignment/percentage formatting.',
        'Do not use third-party libraries like `pandas` or `tabulate`.',
      ],
      hints: [
        'Compute `width = max(len(r[0]) for r in results)` or use a fixed `<18` width for model names.',
      ],
      evaluationCriteria: [
        'Header and row columns line up cleanly.',
        'Percentages display with exactly 1 decimal place (`72.0%`).',
        'Uses `"\\n".join(...)` instead of repeated string concatenation.',
      ],
      sampleSolution: `def format_metrics_table(results: list[tuple[str, float, float, float]]) -> str:
    name_w = max([len("Model")] + [len(r[0]) for r in results]) + 2
    lines = [
        f"{'Model':<{name_w}} {'Prec':>7} {'Recall':>7} {'F1':>7}",
        "-" * (name_w + 23),
    ]
    for name, p, r, f1 in results:
        lines.append(f"{name:<{name_w}} {p:>7.1%} {r:>7.1%} {f1:>7.1%}")
    return "\\n".join(lines)

data = [
    ("Naive Baseline", 0.72, 0.65, 0.683),
    ("Regex Rules", 0.885, 0.81, 0.846),
    ("Hybrid DP", 0.942, 0.918, 0.930),
]
print(format_metrics_table(data))`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'When writing automated NLP reports or generating formatted prompts for an LLM, what subtle bugs happen if you skip detokenization or forget explicit UTF-8 encoding?',
      pairGuidance:
        'Think of one failure in human readability and one failure in cross-platform reproducibility (Windows vs. Linux/Colab).',
      sampleResponses: [
        {
          persona: 'Readability-Focused Student',
          response:
            'Missing detokenization produces clunky text like `"Hi , Dr . Rao !"`, which looks unprofessional to users and can even split tokens slightly differently when re-tokenized by another model.',
        },
        {
          persona: 'Engineering-Focused Student',
          response:
            'Omitting `encoding="utf-8"` causes silent mojibake or `UnicodeEncodeError` crashes on Windows whenever reports include `₹`, em-dashes, or accented names.',
        },
      ],
    },
  },
];
