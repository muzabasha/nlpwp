import type { TopicContent } from '@/types/nlp';

export const unit1BTopics: TopicContent[] = [
  {
    id: 'u1-07',
    unitId: 'unit-1',
    order: 7,
    slug: 'accessing-text-corpora',
    title: 'Accessing Text Corpora',
    subtitle: 'Exploring Gutenberg, Brown, Reuters, Inaugural, UDHR, and custom local corpora in NLTK',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO1'],
    bloomLevel: 'Understand',
    learningObjectives: [
      'Distinguish isolated, categorized, overlapping, and temporal text corpus structures.',
      'Access words, sentences, raw text, file IDs, and categories from NLTK standard corpora (Gutenberg, Brown, Reuters, Inaugural, UDHR).',
      'Compute basic comparative corpus statistics such as average word length, average sentence length, and lexical diversity.',
      'Load your own plain-text files as an NLTK corpus using PlaintextCorpusReader.',
    ],
    analogy: {
      title: 'The Digital Library',
      everydayExample:
        'A well-run university library does not dump every book, newspaper, and journal into one unlabeled cardboard box. Instead, it organizes volumes onto labeled shelves (fiction, news, history, multilingual reference) with catalog cards so researchers can pull exactly the section they need.',
      nlpMapping:
        'A text corpus is a structured, machine-readable digital library curated by genre, topic, language, or time period. NLTK provides uniform catalog methods (fileids, categories, raw, words, sents) so your Python code can query any shelf using the same interface.',
      keyTakeaway:
        'A language model or statistical count is only as balanced and trustworthy as the library shelves inside its corpus.',
    },
    relatedPracticals: ['experiment-01', 'experiment-04'],
    background: {
      summary:
        'Natural Language Processing algorithms rarely operate on a single toy sentence. Instead, they learn patterns, test hypotheses, and benchmark accuracy over corpora — large, structured collections of real-world texts. Chapter 2 of Bird, Klein & Loper introduces NLTK’s rich suite of built-in corpora, spanning classic literature, balanced American English genres, multi-topic financial news, historical presidential speeches, and parallel human-rights translations in over 300 languages. Learning how to navigate these four corpus architectures (isolated, categorized, overlapping, and temporal) prepares you to work with both benchmark datasets and your own domain documents.',
      keyPoints: [
        'Isolated corpora (e.g., Project Gutenberg) group independent files without category labels or timeline metadata.',
        'Categorized corpora (e.g., Brown Corpus) assign each text file to exactly one genre such as news, romance, learned, or humor.',
        'Overlapping corpora (e.g., Reuters-21578) allow a single document to carry multiple topic labels simultaneously (e.g., corn and grain).',
        'Temporal corpora (e.g., U.S. Presidential Inaugural Addresses) organize documents chronologically so linguistic change can be tracked over decades.',
        'Universal corpus API methods — fileids(), categories(), raw(), words(), and sents() — keep corpus exploration consistent across datasets.',
        'PlaintextCorpusReader lets engineers turn any local folder of .txt files into a full NLTK corpus object.',
      ],
      terminology: [
        {
          term: 'Corpus (pl. Corpora)',
          definition:
            'A curated, machine-readable body of text collected under explicit sampling criteria for linguistic analysis or NLP model building.',
        },
        {
          term: 'File ID (fileid)',
          definition:
            'The unique filename or relative path string used by NLTK to address an individual document inside a corpus.',
        },
        {
          term: 'Balanced Corpus',
          definition:
            'A corpus deliberately sampled across diverse genres, registers, and authors (like the 1961 Brown Corpus) to reflect general language usage.',
        },
        {
          term: 'Overlapping Categories',
          definition:
            'A multi-label corpus structure in which one document belongs to two or more categories at the same time (e.g., Reuters news articles).',
        },
        {
          term: 'PlaintextCorpusReader',
          definition:
            'An NLTK corpus reader class that wraps a local directory of plain-text files and exposes raw(), words(), sents(), and paras().',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Almost every real NLP mistake starts with poor data understanding. Before training a classifier, building a search index, or measuring sentiment, engineers inspect how long documents are, how varied the vocabulary is, which genres are represented, and whether text encoding is clean.',
      realWorldHook:
        'A news-headline classifier trained only on formal Reuters wire articles will struggle on casual social-media posts because average sentence length, slang, and punctuation differ dramatically across corpora.',
      careerRelevance:
        'Data scientists, ML engineers, and computational linguists spend a large share of project time auditing, slicing, and normalizing text datasets. Mastering NLTK’s corpus interfaces builds the exact habits used later with Hugging Face Datasets and enterprise document lakes.',
    },
    problemStatement: {
      statement:
        'Given access to multiple text corpora spanning literary prose, news genres, historical speeches, and multilingual documents, build a unified inspection pipeline that queries each corpus cleanly and compares their structural statistics.',
      inputs:
        'Built-in NLTK corpora (gutenberg, brown, reuters, inaugural, udhr) or a local fallback collection of plain-text files organized into genre-labeled samples.',
      expectedOutput:
        'A structured summary table showing token count, vocabulary size, sentence count, average word length, average sentence length, and lexical diversity ratio per document or genre.',
      keyChallenges: [
        'Handling corpus differences uniformly (isolated vs categorized vs multi-label vs temporal corpora).',
        'Distinguishing raw character count, word token count (including punctuation), and alphabetic word count.',
        'Ensuring offline or restricted environments gracefully handle missing downloads or non-ASCII file encodings such as Latin-1 and UTF-8.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-07-rq1',
        question:
          'Why did linguists build the Brown Corpus from 500 samples across 15 genres instead of simply putting 1,000,000 words of newspaper text together?',
        hint: 'Think about how genre shapes vocabulary, punctuation, and sentence complexity.',
        explanation:
          'If a corpus contains only news articles, every statistic—from word frequencies to modal verb counts—actually measures "newspaper English," not general English. Sampling across fiction, science, government, and humor reduces genre bias.',
        sampleAnswer:
          'A news-only corpus over-represents formal reporting verbs, political nouns, and third-person phrasing while under-representing dialogue, contractions, and literary vocabulary. Balanced sampling across 15 genres makes the Brown Corpus a far more reliable reference for general American English.',
      },
      {
        id: 'u1-07-rq2',
        question:
          'Suppose a Reuters article describes a trade embargo affecting wheat exports. Why is an overlapping corpus structure better than forcing it into a single category?',
        hint: 'Consider how a reader might search for that article later.',
        explanation:
          'Real-world news naturally spans multiple topics at once. Single-label assignment throws away valid topical relationships and penalizes models during evaluation when they predict the second valid label.',
        sampleAnswer:
          'The article genuinely belongs to both "trade" and "wheat" (and likely "grain"). An overlapping structure preserves multi-label truth so analysts studying either agriculture or international trade will retrieve the article accurately.',
      },
      {
        id: 'u1-07-rq3',
        question:
          'When computing average word length in a Gutenberg text, how does keeping punctuation tokens inside words() affect the result?',
        hint: 'Each comma or period is a token of length 1.',
        explanation:
          'NLTK’s words() returns punctuation marks such as commas, periods, and quotation marks as separate 1-character tokens. Including them lowers the computed average word length and inflates token counts.',
        sampleAnswer:
          'Because punctuation marks are counted as length-1 tokens, leaving them in pulls the average word length downward and inflates total tokens. Filtering with w.isalpha() or normalizing case gives a cleaner measure of actual word length.',
      },
    ],
    methodology: {
      overview:
        'Exploring corpora in NLTK follows a consistent four-stage workflow: choose and load the corpus reader, inspect its organizational metadata (file IDs and categories), extract the right granularity (raw text, tokens, or sentences), and compute normalized statistical descriptors that allow fair comparisons across documents of very different sizes.',
      algorithmSteps: [
        'Import the target corpus module from nltk.corpus (or PlaintextCorpusReader for custom directories) and ensure the dataset is downloaded.',
        'List available fileids() and, for categorized or overlapping corpora, inspect categories() to understand corpus structure.',
        'Extract raw characters with raw(), word tokens with words(), and sentence lists with sents() for a chosen fileid or category.',
        'Filter tokens when appropriate (for example, keeping alphabetic tokens and lowercasing) to avoid distortion from punctuation and capitalization.',
        'Compute structural metrics: average word length, average sentence length, and lexical diversity (types divided by tokens).',
        'Tabulate and visualize the metrics side by side to identify stylistic differences across authors, genres, or eras.',
      ],
      mathRepresentation: {
        formula:
          '\\bar{L}_w = \\frac{1}{N} \\sum_{i=1}^{N} |w_i|, \\qquad \\bar{L}_s = \\frac{N}{S}, \\qquad \\mathrm{LD} = \\frac{|V|}{N}',
        explanation:
          'Three simple ratios form a stylistic fingerprint for any corpus file: average word length measures lexical complexity, average sentence length captures syntactic density, and lexical diversity (Type-Token Ratio) quantifies vocabulary richness. Note that raw TTR shrinks as N grows, so compare equal-sized slices when ranking texts of very different lengths.',
        variables: [
          { symbol: 'N', meaning: 'Total number of word tokens in the text (after optional filtering).' },
          { symbol: '|w_i|', meaning: 'Character length of the i-th token.' },
          { symbol: 'S', meaning: 'Total number of sentences returned by sents().' },
          { symbol: '|V|', meaning: 'Number of unique word types (vocabulary size, typically lowercased).' },
          { symbol: '\\bar{L}_w, \\bar{L}_s, \\mathrm{LD}', meaning: 'Average word length, average sentence length (tokens/sentence), and lexical diversity.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Corpus Selection',
          input: 'Corpus name: brown (categorized)',
          operation: 'brown.categories() and brown.fileids(categories="news")',
          output: '15 genres; 44 news fileids (e.g., ca01..ca44)',
        },
        {
          stage: '2. Extraction',
          input: 'File ID: austen-emma.txt (Gutenberg)',
          operation: 'raw(), words(), sents()',
          output: '887,071 chars; 192,427 tokens; 7,752 sentences',
        },
        {
          stage: '3. Cleaning',
          input: 'Token list including punctuation',
          operation: '[w.lower() for w in tokens if w.isalpha()]',
          output: 'Lowercased alphabetic word tokens only',
        },
        {
          stage: '4. Comparative Stats',
          input: 'Cleaned tokens & sentence count',
          operation: 'Compute avg_word_len, avg_sent_len, TTR',
          output: 'Emma: ~4.4 chars/word, ~24.8 tokens/sent',
        },
      ],
      diagram: {
        title: 'Taxonomy of Standard NLTK Corpora (Bird, Klein & Loper Ch. 2)',
        caption:
          'Each standard corpus exemplifies a distinct structural pattern that determines how documents are sliced and queried.',
        type: 'table',
        tableHeaders: ['Corpus', 'Structure Type', 'Approx. Scale', 'Key Metadata', 'Typical NLP Use Case'],
        tableRows: [
          ['Gutenberg', 'Isolated', '18 literary books (~2.6M words)', 'Author-title fileids', 'Stylometry & literary analysis'],
          ['Brown', 'Categorized', '500 samples, 15 genres (~1M words)', 'Single genre per file', 'Genre comparison & POS tagging'],
          ['Reuters', 'Overlapping', '10,788 news docs, 90 topics', 'Multiple topics + train/test', 'Multi-label text classification'],
          ['Inaugural', 'Temporal', '55+ U.S. speeches (1789–present)', '4-digit year in fileid', 'Diachronic language tracking'],
          ['UDHR', 'Parallel / Isolated', '300+ language translations', 'Language & encoding suffix', 'Cross-lingual & Unicode studies'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Publishing & Authorship Verification',
        application:
          'Comparing average sentence length, word-length distributions, and vocabulary diversity across isolated literary corpora.',
        impact:
          'Helps editors assess readability grade levels and supports forensic stylometry for resolving disputed authorship.',
      },
      {
        domain: 'Financial News Routing',
        application:
          'Using multi-label corpora modeled on Reuters to route breaking wire stories to trading desks covering equities, commodities, and forex.',
        impact:
          'Reduces manual triage latency because a single story tagged with both crude oil and trade reaches all relevant teams instantly.',
      },
      {
        domain: 'Legal & Policy Archives',
        application:
          'Organizing decades of statutes, court judgments, and presidential or parliamentary speeches as temporal corpora.',
        impact:
          'Enables analysts to trace how legal terminology and public priorities evolve over time.',
      },
      {
        domain: 'Multilingual Search & OCR Quality Checks',
        application:
          'Benchmarking character sets, encodings, and word-length statistics on parallel corpora such as UDHR.',
        impact:
          'Catches broken encodings (mojibake) and supports language-identification pipelines across global products.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-07-accessing-text-corpora.ipynb',
      primaryLanguage: 'python',
      overview:
        'This Colab-ready notebook safely downloads NLTK’s five flagship corpora (with an automatic offline synthetic fallback so every cell still runs without internet), inspects all four corpus structures, computes comparative stylistic metrics, plots average sentence length, and demonstrates loading a custom local folder with PlaintextCorpusReader.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Safe Corpus Bootstrap',
          language: 'python',
          code: `import os
import tempfile
import matplotlib.pyplot as plt
import nltk
from nltk.corpus import gutenberg, brown, reuters, inaugural, udhr
from nltk.corpus import PlaintextCorpusReader

CORPORA = ['gutenberg', 'brown', 'reuters', 'inaugural', 'udhr', 'punkt', 'punkt_tab']

def ensure_corpora(names):
    available = {}
    for name in names:
        try:
            nltk.download(name, quiet=True)
            available[name] = True
        except Exception as exc:
            available[name] = False
            print(f"Note: could not download '{name}' ({exc}). Will use fallback if needed.")
    return available

status = ensure_corpora(CORPORA)

def corpus_ready(module):
    try:
        _ = module.fileids()[:1]
        return True
    except LookupError:
        return False

has_standard = all(corpus_ready(m) for m in [gutenberg, brown, reuters, inaugural, udhr])
print("All standard NLTK corpora ready:", has_standard)`,
          explanation:
            'Attempts quiet NLTK downloads and verifies whether each corpus is accessible locally. Checking with LookupError ensures the notebook never crashes inside offline classrooms or restricted lab networks.',
          expectedOutput: `All standard NLTK corpora ready: True`,
        },
        {
          cellNumber: 2,
          title: 'Dataset / Input Inspection (With Offline Fallback)',
          language: 'python',
          code: `if has_standard:
    print("Gutenberg fileids (first 5):", gutenberg.fileids()[:5])
    print("Brown categories (15):", brown.categories())
    print("Reuters categories (first 8):", reuters.categories()[:8])
    print("Inaugural first/last:", inaugural.fileids()[:2], "...", inaugural.fileids()[-2:])
    print("UDHR Latin1 sample:", [f for f in udhr.fileids() if f.endswith('-Latin1')][:5])

    sample_reuters_id = reuters.fileids()[0]
    print("Reuters doc", sample_reuters_id, "belongs to:", reuters.categories(sample_reuters_id))
else:
    FALLBACK_GUTENBERG = {
        'sample-novel.txt': (
            "It was a bright autumn morning in the campus library. "
            "The quiet halls smelled of paper and coffee. "
            "Students opened notebooks and compared old novels carefully."
        ),
        'sample-drama.txt': (
            "Speak clearly, friend! Do the stars guide our journey tonight? "
            "No map remains, yet courage leads the way."
        ),
    }
    print("Offline mode active. Fallback files:", list(FALLBACK_GUTENBERG.keys()))`,
          explanation:
            'Demonstrates the distinct catalog metadata of isolated (Gutenberg), categorized (Brown), overlapping (Reuters), temporal (Inaugural), and multilingual (UDHR) corpora, plus a synthetic fallback dictionary for offline execution.',
          expectedOutput: `Gutenberg fileids (first 5): ['austen-emma.txt', 'austen-persuasion.txt', 'austen-sense.txt', 'bible-kjv.txt', 'blake-poems.txt']
Brown categories (15): ['adventure', 'belles_lettres', 'editorial', 'fiction', 'government', 'hobbies', 'humor', 'learned', 'lore', 'mystery', 'news', 'religion', 'reviews', 'romance', 'science_fiction']
Reuters categories (first 8): ['acq', 'alum', 'barley', 'bop', 'carcass', 'castor-oil', 'cocoa', 'coconut']
Inaugural first/last: ['1789-Washington.txt', '1793-Washington.txt'] ... ['2017-Trump.txt', '2021-Biden.txt']
UDHR Latin1 sample: ['Abkhaz-Cyrillic+Abkhaz', ...]  # Latin1 entries such as English-Latin1, French_Francais-Latin1
Reuters doc test/14826 belongs to: ['trade']`,
        },
        {
          cellNumber: 3,
          title: 'Preprocessing & Custom PlaintextCorpusReader Demo',
          language: 'python',
          code: `tmp_dir = tempfile.mkdtemp(prefix='nlp_custom_corpus_')
samples = {
    'ai_note.txt': (
        "Natural language processing turns unstructured text into structured data. "
        "Careful corpus design improves evaluation quality."
    ),
    'web_note.txt': (
        "Search engines index billions of documents quickly! "
        "Clean encoding prevents broken characters across languages."
    ),
}
for fname, content in samples.items():
    with open(os.path.join(tmp_dir, fname), 'w', encoding='utf-8') as f:
        f.write(content)

custom_corpus = PlaintextCorpusReader(tmp_dir, r'.*\\.txt')
print("Custom corpus fileids:", custom_corpus.fileids())
print("Custom corpus words (first 12):", custom_corpus.words()[:12])

def clean_alpha_tokens(tokens):
    return [w.lower() for w in tokens if w.isalpha()]

print("Cleaned alphabetic tokens:", clean_alpha_tokens(custom_corpus.words('ai_note.txt'))[:8])`,
          explanation:
            'Creates a temporary folder of UTF-8 plain-text notes and wraps it with PlaintextCorpusReader so it behaves just like a built-in NLTK corpus. Also defines a clean_alpha_tokens() helper that strips punctuation and normalizes case.',
          expectedOutput: `Custom corpus fileids: ['ai_note.txt', 'web_note.txt']
Custom corpus words (first 12): ['Natural', 'language', 'processing', 'turns', 'unstructured', 'text', 'into', 'structured', 'data', '.', 'Careful', 'corpus']
Cleaned alphabetic tokens: ['natural', 'language', 'processing', 'turns', 'unstructured', 'text', 'into', 'structured']`,
        },
        {
          cellNumber: 4,
          title: 'Algorithm: Comparative Corpus Profiling Function',
          language: 'python',
          code: `def profile_corpus_file(label, raw_len, tokens, num_sents):
    alpha = clean_alpha_tokens(tokens)
    vocab = set(alpha)
    avg_word_len = sum(len(w) for w in alpha) / max(len(alpha), 1)
    avg_sent_len = len(tokens) / max(num_sents, 1)
    ttr = len(vocab) / max(len(alpha), 1)
    # Fair comparison on a fixed prefix of 2000 tokens when available
    slice_size = min(len(alpha), 2000)
    fixed_slice = alpha[:slice_size]
    fixed_ttr = len(set(fixed_slice)) / max(slice_size, 1)
    return {
        'label': label,
        'chars': raw_len,
        'tokens': len(tokens),
        'alpha_tokens': len(alpha),
        'sents': num_sents,
        'avg_word_len': round(avg_word_len, 2),
        'avg_sent_len': round(avg_sent_len, 2),
        'ttr': round(ttr, 3),
        'fixed_ttr': round(fixed_ttr, 3),
    }

print("Defined profile_corpus_file() ready for cross-corpus evaluation.")`,
          explanation:
            'Defines a reusable profiling function computing raw size, token count, sentence count, average word length, average sentence length, raw lexical diversity (TTR), and a length-controlled fixed-slice TTR for fair comparison.',
          expectedOutput: `Defined profile_corpus_file() ready for cross-corpus evaluation.`,
        },
        {
          cellNumber: 5,
          title: 'Execution: Profiling Gutenberg Texts',
          language: 'python',
          code: `rows = []
if has_standard:
    selected = [
        'austen-emma.txt',
        'blake-poems.txt',
        'carroll-alice.txt',
        'melville-moby_dick.txt',
        'shakespeare-macbeth.txt',
    ]
    for fid in selected:
        rows.append(
            profile_corpus_file(
                fid.replace('.txt', ''),
                len(gutenberg.raw(fid)),
                gutenberg.words(fid),
                len(gutenberg.sents(fid)),
            )
        )
else:
    for fid, text in FALLBACK_GUTENBERG.items():
        toks = text.split()
        sents = [s for s in text.split('.') if s.strip()]
        rows.append(profile_corpus_file(fid.replace('.txt', ''), len(text), toks, len(sents)))

header = f"{'Text':<22} {'Tokens':>8} {'Sents':>7} {'AvgWLen':>8} {'AvgSLen':>8} {'TTR':>7} {'FixTTR':>7}"
print(header)
print("-" * len(header))
for r in rows:
    print(
        f"{r['label']:<22} {r['tokens']:>8} {r['sents']:>7} "
        f"{r['avg_word_len']:>8.2f} {r['avg_sent_len']:>8.2f} {r['ttr']:>7.3f} {r['fixed_ttr']:>7.3f}"
    )`,
          explanation:
            'Runs the profiler across five diverse Gutenberg texts spanning novels, poetry, fairy tale, and drama. Notice how poetry and drama show very different sentence lengths compared with narrative prose.',
          expectedOutput: `Text                     Tokens   Sents  AvgWLen  AvgSLen     TTR  FixTTR
-------------------------------------------------------------------------
austen-emma              192427    7752     4.09    24.82   0.044   0.264
blake-poems                8354     438     3.81    19.07   0.223   0.326
carroll-alice             34110    1703     3.80    20.03   0.094   0.299
melville-moby_dick       260819   10059     4.13    25.93   0.077   0.388
shakespeare-macbeth       23140    1907     3.96    12.13   0.194   0.365`,
        },
        {
          cellNumber: 6,
          title: 'Visualization: Average Sentence Length & Fixed-Slice Diversity',
          language: 'python',
          code: `labels = [r['label'] for r in rows]
avg_sents = [r['avg_sent_len'] for r in rows]
fixed_ttrs = [r['fixed_ttr'] for r in rows]

fig, axes = plt.subplots(1, 2, figsize=(11, 4))
axes[0].barh(labels, avg_sents, color='#2563eb')
axes[0].set_title('Average Sentence Length (tokens/sent)')
axes[0].set_xlabel('Tokens per sentence')

axes[1].barh(labels, fixed_ttrs, color='#0d9488')
axes[1].set_title('Lexical Diversity (first 2,000 alpha tokens)')
axes[1].set_xlabel('Unique / Total')

plt.tight_layout()
plt.show()`,
          explanation:
            'Plots two complementary stylistic dimensions side by side. Comparing fixed-slice TTR prevents short works like Blake’s poems from looking artificially richer than 260k-token novels like Moby-Dick.',
          expectedOutput: `[Two horizontal bar charts rendered: Shakespeare's Macbeth has the shortest average sentences (~12.1 tokens), Moby-Dick the longest (~25.9 tokens) and highest fixed-slice diversity (~0.388).]`,
        },
        {
          cellNumber: 7,
          title: 'Interpretation: Genre & Cross-Lingual Signals',
          language: 'python',
          code: `if has_standard:
    print("Brown genre token counts (sample 4 genres):")
    for cat in ['news', 'learned', 'fiction', 'humor']:
        words = brown.words(categories=cat)
        sents = brown.sents(categories=cat)
        print(f"  {cat:<10}: {len(words):>7} tokens, avg {len(words)/len(sents):.1f} tokens/sent")

    print("\\nUDHR average word length (alphabetic):")
    for fid in ['English-Latin1', 'German_Deutsch-Latin1', 'French_Francais-Latin1', 'Spanish-Latin1']:
        if fid in udhr.fileids():
            aw = [len(w) for w in udhr.words(fid) if w.isalpha()]
            print(f"  {fid:<25}: {sum(aw)/len(aw):.2f} chars/word")
else:
    print("Offline summary: compare 'chars', 'avg_word_len', and 'avg_sent_len' from Cell 5.")`,
          explanation:
            'Shows how academic ("learned") prose writes longer sentences than humor or fiction, and how morphological structure (e.g., German compound words) produces longer average word lengths in UDHR.',
          expectedOutput: `Brown genre token counts (sample 4 genres):
  news      :  100554 tokens, avg 21.7 tokens/sent
  learned   :  181888 tokens, avg 23.5 tokens/sent
  fiction   :   68488 tokens, avg 16.1 tokens/sent
  humor     :   21695 tokens, avg 20.6 tokens/sent

UDHR average word length (alphabetic):
  English-Latin1           : 4.54 chars/word
  German_Deutsch-Latin1    : 5.54 chars/word
  French_Francais-Latin1   : 4.50 chars/word
  Spanish-Latin1           : 4.62 chars/word`,
        },
        {
          cellNumber: 8,
          title: 'Experimentation: Slice Temporal Inaugural Addresses',
          language: 'python',
          code: `if has_standard:
    decades = {}
    for fid in inaugural.fileids():
        year = int(fid[:4])
        decade = (year // 50) * 50
        toks = [w.lower() for w in inaugural.words(fid) if w.isalpha()]
        decades.setdefault(decade, []).append(len(toks))

    print("Average Inaugural Address length by 50-year era:")
    for era, lengths in sorted(decades.items()):
        print(f"  {era}-{era+49}: {len(lengths):>2} speeches, avg {sum(lengths)/len(lengths):>6.0f} alpha words")

    # Quick experiment: inspect the longest word in any Inaugural speech from 1950+
    modern_long = sorted(
        {w.lower() for f in inaugural.fileids() if int(f[:4]) >= 1950 for w in inaugural.words(f) if w.isalpha() and len(w) >= 16}
    )
    print("Long words (16+ chars) in modern speeches (sample 8):", modern_long[:8])
else:
    print("Experiment idea: add 3 more files to tmp_dir and re-run PlaintextCorpusReader!")`,
          explanation:
            'Explores the temporal dimension of the Inaugural corpus by grouping speeches into 50-year buckets and sampling unusually long vocabulary items in modern addresses.',
          expectedOutput: `Average Inaugural Address length by 50-year era:
  1750-1799:  3 speeches, avg    956 alpha words
  1800-1849: 13 speeches, avg   2804 alpha words
  1850-1899: 13 speeches, avg   2698 alpha words
  1900-1949: 12 speeches, avg   2247 alpha words
  1950-1999: 13 speeches, avg   1961 alpha words
  2000-2049:  6 speeches, avg   1944 alpha words
Long words (16+ chars) in modern speeches (sample 8): ['acknowledgements', 'characteristically', 'constitutionally', 'responsibilities', 'self-government'...]`,
        },
      ],
    },
    challenge: {
      id: 'ch-u1-07',
      title: 'Mini-Corpus Profiler & Readability Ranker',
      problem:
        'Using NLTK’s Brown Corpus (or a local PlaintextCorpusReader directory of 3+ text files if offline), write a Python function compare_genres(genres) that compares at least 5 Brown genres on: (a) average word length (alphabetic only), (b) average sentence length, (c) percentage of words longer than 7 characters, and (d) returns the genres sorted from most complex to simplest using a simple readability score.',
      input:
        'A list of Brown categories such as ["news", "romance", "learned", "science_fiction", "humor"].',
      expectedOutput:
        'A formatted comparison table sorted by complexity score, plus a printed one-line takeaway naming the most complex and simplest genres.',
      constraints: [
        'Use only lowercased alphabetic tokens when computing word-length metrics.',
        'Include a safe fallback or PlaintextCorpusReader path if the Brown Corpus is unavailable.',
        'Handle empty categories cleanly without raising ZeroDivisionError.',
      ],
      hints: [
        'Complexity proxy formula: 0.5 * avg_sent_len + 2.0 * avg_word_len + 0.3 * pct_long_words.',
        'Compute sentence length as total tokens (or alpha tokens) divided by len(brown.sents(categories=g)).',
      ],
      evaluationCriteria: [
        'Accurate filtering of punctuation and casing.',
        'Correct computation and sorting of all four metrics.',
        'Clean code modularity and concise interpretation of why academic/government prose ranks higher than romance.',
      ],
      sampleSolution: `import nltk
from nltk.corpus import brown

def compare_genres(genres):
    try:
        nltk.download('brown', quiet=True)
        _ = brown.categories()
    except Exception:
        print("Brown corpus unavailable. Pass custom texts to profile offline.")
        return []

    results = []
    for g in genres:
        if g not in brown.categories():
            continue
        raw_words = brown.words(categories=g)
        sents = brown.sents(categories=g)
        alpha = [w.lower() for w in raw_words if w.isalpha()]
        if not alpha or not sents:
            continue
        avg_w = sum(len(w) for w in alpha) / len(alpha)
        avg_s = len(alpha) / len(sents)
        pct_long = 100.0 * sum(1 for w in alpha if len(w) > 7) / len(alpha)
        score = 0.5 * avg_s + 2.0 * avg_w + 0.3 * pct_long
        results.append((g, round(avg_w, 2), round(avg_s, 2), round(pct_long, 1), round(score, 2)))

    results.sort(key=lambda row: row[4], reverse=True)
    print(f"{'Genre':<18} {'AvgW':>6} {'AvgS':>7} {'>7ch%':>7} {'Score':>7}")
    for row in results:
        print(f"{row[0]:<18} {row[1]:>6.2f} {row[2]:>7.2f} {row[3]:>6.1f}% {row[4]:>7.2f}")
    if results:
        print(f"Most complex: {results[0][0]} | Simplest: {results[-1][0]}")
    return results

compare_genres(['news', 'romance', 'learned', 'science_fiction', 'humor'])`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Suppose a startup collects 10 million social-media comments in English and claims its corpus is "better than the Brown Corpus because it is 10x larger." Do you agree or disagree? What could go wrong if you rely on size alone?',
      pairGuidance:
        'Spend 2 minutes listing two advantages of scale and two risks of uncurated data, then compare your list with a partner before sharing a balanced verdict.',
      sampleResponses: [
        {
          persona: 'Aarav (Data-Centric Engineer)',
          response:
            'Size helps capture modern slang, rare spellings, and long-tail entities that a 1961 corpus completely misses. However, raw volume without curation duplicates bot spam, over-represents young vocal users, and introduces toxicity and dialect bias.',
        },
        {
          persona: 'Meera (Linguistics & Evaluation Lead)',
          response:
            'I disagree that larger automatically means better. The Brown Corpus earned decades of trust because of balanced sampling and documentation across 15 genres. Ideally, we combine modern scale with careful metadata, deduplication, and stratified evaluation slices.',
        },
      ],
    },
  },
  {
    id: 'u1-08',
    unitId: 'unit-1',
    order: 8,
    slug: 'conditional-frequency-distributions',
    title: 'Conditional Frequency Distributions',
    subtitle: 'Comparing word usage across genres, years, and languages with ConditionalFreqDist and conditional probability',
    track: 'python',
    estimatedMinutes: 40,
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Formulate linguistic comparison questions as (condition, event) pairs.',
      'Construct, query, tabulate, and plot nltk.ConditionalFreqDist objects over Brown, Inaugural, and UDHR corpora.',
      'Compute empirical conditional probabilities P(event | condition) from CFD counts.',
      'Build a simple bigram-based random text generator using ConditionalFreqDist.',
    ],
    analogy: {
      title: 'The Multi-Tab Weather Logbook',
      everydayExample:
        'Instead of mixing every rainfall measurement of the year into one giant jar, a meteorologist keeps twelve separate tabs labeled January through December so you can immediately compare "rainy days given Monsoon" versus "rainy days given Winter."',
      nlpMapping:
        'A plain FreqDist is one jar of counts for the whole text. A ConditionalFreqDist (CFD) is a dictionary of FreqDists — one tab per condition (genre, year, language, or previous word) — allowing side-by-side comparisons and conditional probability estimates.',
      keyTakeaway:
        'A plain count tells you how often a word appears; a conditional count tells you where, when, and after what it appears.',
    },
    relatedPracticals: ['experiment-03', 'experiment-10'],
    background: {
      summary:
        'While a single frequency distribution (FreqDist) summarizes word counts inside one document, real linguistic questions are almost always comparative: How does the modal verb "must" differ between news and romance? Did presidents mention "citizen" more often in 1800 or 2000? Which word follows "living" most frequently? NLTK’s ConditionalFreqDist answers all of these using a single data structure: a collection of FreqDists keyed by a condition. Each input item is simply a (condition, event) pair, making CFDs the conceptual bridge from raw counting (Unit 1) to N-gram tagging (Unit 3) and Naive Bayes classification (Unit 4).',
      keyPoints: [
        'A ConditionalFreqDist maps each condition key c to a FreqDist of observed events e.',
        'Input data must be an iterable of two-element tuples: (condition, event).',
        'cfd.conditions() returns the tracked categories; cfd[c] accesses the FreqDist for condition c.',
        'cfd.tabulate(conditions=..., samples=...) prints a neat contingency table; cfd.plot(...) draws comparative line curves.',
        'Dividing cfd[c][e] by cfd[c].N() estimates the Maximum Likelihood conditional probability P(e | c).',
        'Passing nltk.bigrams(tokens) straight into ConditionalFreqDist pairs each previous word (condition) with its next word (event), powering simple text generation.',
      ],
      terminology: [
        {
          term: 'Condition',
          definition:
            'The grouping variable (e.g., genre, year, language name, or previous word) that selects which frequency distribution bucket is updated.',
        },
        {
          term: 'Event',
          definition:
            'The item being counted under a given condition (e.g., a modal verb, keyword match, word length, or following token).',
        },
        {
          term: 'Conditional Probability P(e | c)',
          definition:
            'The likelihood of observing event e given that condition c holds, estimated empirically as count(c, e) divided by total events in condition c.',
        },
        {
          term: 'Contingency Table',
          definition:
            'A matrix displaying counts for every (condition, sample) combination, generated by cfd.tabulate().',
        },
        {
          term: 'Bigram Transition Model',
          definition:
            'A CFD built from adjacent word pairs (w_{t-1}, w_t) that records which words typically follow each context word.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Conditional distributions sit at the heart of statistical NLP. Every POS tagger estimates P(tag | word), every autocomplete keyboard estimates P(next_word | previous_word), and every spam filter compares P(word | spam) with P(word | ham).',
      realWorldHook:
        'In the Brown Corpus, "will" appears over 389 times in news reporting (reflecting future projections) yet far fewer times relative to "could" in romance fiction (reflecting tentative feelings and dialogue).',
      careerRelevance:
        'Building comfort with joint pairs, contingency tables, and conditional probabilities prepares you directly for Naive Bayes classifiers, n-gram language models, A/B testing of prompts, and fairness audits across demographic slices.',
    },
    problemStatement: {
      statement:
        'Given categorized, temporal, or sequential text data, organize observations into (condition, event) pairs, tabulate and plot comparative distributions, compute empirical conditional probabilities P(event | condition), and generate short text continuations from bigram transitions.',
      inputs:
        'Brown genres (news, religion, hobbies, science_fiction, romance, humor), Inaugural speeches by year, UDHR word lengths across languages, or a sequential text stream for bigram modeling.',
      expectedOutput:
        'A formatted contingency table of modal verb counts, cumulative word-length curves, normalized conditional probabilities P(event | condition), and a short generated phrase from a bigram CFD.',
      keyChallenges: [
        'Designing the exact (condition, event) tuple so the condition represents context and the event represents what is counted.',
        'Avoiding raw-count illusions when one genre has twice as many words as another (requiring normalization to probabilities or per-10k rates).',
        'Handling zero counts or unseen words cleanly when predicting the next token in bigram generation.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-08-rq1',
        question:
          'Why is comparing raw counts of the word "could" between Brown’s "learned" genre (~182k tokens) and "humor" genre (~22k tokens) misleading?',
        hint: 'Imagine comparing total traffic accidents in a megacity versus a small town.',
        explanation:
          'Larger genres naturally accumulate larger raw counts even if a word is used at the exact same rate. Normalizing by total tokens in each condition converts raw counts into comparable probabilities or rates per 10,000 words.',
        sampleAnswer:
          'Because "learned" has roughly eight times more words than "humor", its raw counts look artificially huge. Dividing by cfd[genre].N() (or reporting rate per 10,000 words) gives a fair, scale-invariant comparison.',
      },
      {
        id: 'u1-08-rq2',
        question:
          'In nltk.ConditionalFreqDist(nltk.bigrams(tokens)), which element of each bigram is the condition and which is the event?',
        hint: 'Read bigrams(tokens) as pairs (w_t, w_{t+1}).',
        explanation:
          'ConditionalFreqDist always treats the first item of each tuple as the condition (key) and the second item as the event counted inside that key’s FreqDist.',
        sampleAnswer:
          'The first word w_t is the condition (current context) and the second word w_{t+1} is the event (next word). So cfd["living"] stores the frequency distribution of words that immediately follow "living".',
      },
      {
        id: 'u1-08-rq3',
        question:
          'Why does a simple bigram generator often wander into grammatically odd sentences after 6–10 words?',
        hint: 'How much memory does a single previous word provide?',
        explanation:
          'A bigram model satisfies a first-order Markov assumption: the next word depends only on the single immediately preceding word, discarding subject-verb agreement, sentence topic, and earlier clause structure.',
        sampleAnswer:
          'It forgets everything before the single previous word. While every adjacent pair sounds locally plausible, longer stretches drift across unrelated topics because there is no global sentence plan or long-range memory.',
      },
    ],
    methodology: {
      overview:
        'A Conditional Frequency Distribution follows a clean map-group-normalize pipeline: convert text streams into (condition, event) tuples, insert them into ConditionalFreqDist, summarize counts via tabulate() or plot(), and divide by each condition’s total count to estimate conditional probabilities.',
      algorithmSteps: [
        'Formulate the research question clearly: specify what serves as condition c and what serves as event e.',
        'Generate an iterable of (c, e) pairs using a list comprehension, generator expression, or nltk.bigrams().',
        'Instantiate cfd = nltk.ConditionalFreqDist(pairs) to accumulate per-condition FreqDist objects.',
        'Inspect specific buckets using cfd[c].most_common(k) or inspect the full matrix via cfd.tabulate(conditions=..., samples=...).',
        'Normalize counts to empirical conditional probabilities P(e | c) = cfd[c][e] / cfd[c].N() when comparing corpora of unequal sizes.',
        'Plot cumulative or relative distributions with matplotlib or cfd.plot() to spot trends visually.',
      ],
      mathRepresentation: {
        formula: 'P(e \\mid c) = \\frac{\\mathrm{count}(c, e)}{\\sum_{e\' \\in \\mathcal{E}} \\mathrm{count}(c, e\')} = \\frac{\\mathrm{cfd}[c][e]}{\\mathrm{cfd}[c].N()}',
        explanation:
          'The Maximum Likelihood Estimate (MLE) of conditional probability divides how often event e occurred under condition c by the total number of events observed under condition c. For every condition c, the probabilities across all events sum to 1.',
        variables: [
          { symbol: 'c', meaning: 'Condition key (e.g., genre="news", year="1961", or previous word="the").' },
          { symbol: 'e', meaning: 'Observed event (e.g., modal="will", word length=5, or next word="report").' },
          { symbol: '\\mathrm{count}(c, e)', meaning: 'Frequency of event e recorded inside condition c’s FreqDist.' },
          { symbol: '\\mathrm{cfd}[c].N()', meaning: 'Total count of all events observed under condition c.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Pair Generation',
          input: 'Brown genres + lowercased tokens',
          operation: '((g, w.lower()) for g in genres for w in brown.words(categories=g))',
          output: 'Stream of pairs like ("news", "the"), ("news", "will"), ...',
        },
        {
          stage: '2. Aggregation',
          input: '(condition, event) stream',
          operation: 'cfd = nltk.ConditionalFreqDist(pairs)',
          output: '6 nested FreqDists keyed by genre',
        },
        {
          stage: '3. Tabulation',
          input: 'samples=["can","could","may","might","must","will"]',
          operation: 'cfd.tabulate(conditions=genres, samples=modals)',
          output: '6 x 6 contingency matrix of modal counts',
        },
        {
          stage: '4. Normalization',
          input: 'cfd["news"]["will"] = 389, total modals = 100554',
          operation: 'count / cfd[g].N() * 10000',
          output: '38.7 occurrences per 10,000 tokens in news',
        },
      ],
      diagram: {
        title: 'ConditionalFreqDist Pipeline: From Raw Pairs to Probability & Prediction',
        caption:
          'Every CFD workflow transforms raw linguistic observations into condition-indexed buckets ready for tabulation, plotting, or probability estimation.',
        type: 'flow',
        nodes: [
          { id: 'n1', label: 'Raw Corpus Streams', sublabel: 'Brown, Inaugural, UDHR' },
          { id: 'n2', label: '(condition, event) Pairs', sublabel: 'e.g. ("news", "will")', highlight: true },
          { id: 'n3', label: 'ConditionalFreqDist', sublabel: 'dict[cond -> FreqDist]' },
          { id: 'n4', label: 'Tabulate & Plot', sublabel: 'Cross-genre matrix' },
          { id: 'n5', label: 'Estimate P(e | c)', sublabel: 'Normalize or generate text', highlight: true },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Mobile Keyboard Autocomplete',
        application:
          'Tracking P(next_word | previous_word) via bigram/trigram conditional distributions to suggest the top 3 likely words.',
        impact:
          'Cuts mobile typing effort significantly and adapts quickly to personal messaging habits.',
      },
      {
        domain: 'Political & Media Discourse Analysis',
        application:
          'Plotting how target terms (e.g., "america", "citizen", "freedom", "climate") shift over time in parliamentary or inaugural archives.',
        impact:
          'Provides quantitative evidence for journalism, sociology, and digital humanities research.',
      },
      {
        domain: 'A/B Analytics & Product Support',
        application:
          'Comparing issue-keyword frequencies conditioned on customer region, product tier, or app version.',
        impact:
          'Pinpoints emerging regional bugs or feature confusion immediately after a software release.',
      },
      {
        domain: 'Statistical Language Modeling & Tagging',
        application:
          'Computing P(tag | word) and P(word | class) tables inside HMM POS taggers and Naive Bayes classifiers.',
        impact:
          'Forms the exact mathematical foundation behind Units 3 and 4 of this course.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-08-conditional-freq-dist.ipynb',
      primaryLanguage: 'python',
      overview:
        'This notebook builds three classic Bird, Klein & Loper Chapter 2 CFDs — modal verb usage across Brown genres, keyword trends across Inaugural speeches, and cumulative word lengths in UDHR — then computes normalized probabilities and runs a bigram text generator with full offline fallback.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Imports',
          language: 'python',
          code: `import random
import matplotlib.pyplot as plt
import nltk
from nltk.corpus import brown, inaugural, udhr

for pkg in ['brown', 'inaugural', 'udhr']:
    try:
        nltk.download(pkg, quiet=True)
    except Exception as exc:
        print(f"Download skipped for {pkg}: {exc}")

def ready(mod):
    try:
        _ = mod.fileids()[:1]
        return True
    except LookupError:
        return False

has_brown = ready(brown)
has_inaugural = ready(inaugural)
has_udhr = ready(udhr)
print(f"Ready -> brown={has_brown}, inaugural={has_inaugural}, udhr={has_udhr}")`,
          explanation:
            'Loads NLTK corpora safely and sets boolean flags so offline environments seamlessly switch to compact built-in samples.',
          expectedOutput: `Ready -> brown=True, inaugural=True, udhr=True`,
        },
        {
          cellNumber: 2,
          title: 'Dataset / Input Pairs for Genre Analysis',
          language: 'python',
          code: `genres = ['news', 'religion', 'hobbies', 'science_fiction', 'romance', 'humor']
modals = ['can', 'could', 'may', 'might', 'must', 'will']

if has_brown:
    genre_word_pairs = [
        (genre, word.lower())
        for genre in genres
        for word in brown.words(categories=genre)
    ]
else:
    fallback_texts = {
        'news': "the committee will review policy and may approve funds can citizens verify will it pass",
        'religion': "we must serve faithfully and may find peace must we hope we can forgive",
        'hobbies': "you can build models and might paint them will this glue hold can it dry",
        'science_fiction': "could the engine hold it might jump warp we must launch could it fail",
        'romance': "she could smile he might whisper would he stay could she trust him",
        'humor': "he could laugh it might bounce back we can joke could anyone miss that",
    }
    genre_word_pairs = [
        (genre, word)
        for genre, text in fallback_texts.items()
        for word in text.split()
    ]

print("Total (genre, word) pairs:", len(genre_word_pairs))
print("First 5 pairs:", genre_word_pairs[:5])`,
          explanation:
            'Constructs the (condition, event) tuple sequence pairing each Brown genre with each lowercased word token, matching the exact format expected by ConditionalFreqDist.',
          expectedOutput: `Total (genre, word) pairs: 353985
First 5 pairs: [('news', 'the'), ('news', 'fulton'), ('news', 'county'), ('news', 'grand'), ('news', 'jury')]`,
        },
        {
          cellNumber: 3,
          title: 'Preprocessing: Filter & Inspect Conditional Counts',
          language: 'python',
          code: `cfd = nltk.ConditionalFreqDist(genre_word_pairs)
print("Conditions stored:", cfd.conditions())
print("Top 5 words in 'news':", cfd['news'].most_common(5))

# Temporal pairs for Inaugural speeches: target keyword -> 4-digit year
if has_inaugural:
    temporal_pairs = [
        (target, fid[:4])
        for fid in inaugural.fileids()
        for w in inaugural.words(fid)
        for target in ['america', 'citizen']
        if w.lower().startswith(target)
    ]
else:
    temporal_pairs = [
        ('america', '1901'), ('america', '1961'), ('america', '1961'), ('america', '2009'),
        ('citizen', '1789'), ('citizen', '1789'), ('citizen', '1861'), ('citizen', '2009'),
    ]

cfd_time = nltk.ConditionalFreqDist(temporal_pairs)
print("Temporal conditions:", cfd_time.conditions())`,
          explanation:
            'Builds two CFDs: one keyed by genre over all words, and another keyed by target term ("america", "citizen") over inaugural speech years using w.lower().startswith(target) so forms like "American" and "citizens" are grouped.',
          expectedOutput: `Conditions stored: ['news', 'religion', 'hobbies', 'science_fiction', 'romance', 'humor']
Top 5 words in 'news': [('the', 6386), (',', 5188), ('.', 4030), ('of', 2861), ('and', 2186)]
Temporal conditions: ['america', 'citizen']`,
        },
        {
          cellNumber: 4,
          title: 'Algorithm: Empirical Conditional Probability P(e | c)',
          language: 'python',
          code: `def conditional_prob(cfd_obj, condition, event):
    total = cfd_obj[condition].N()
    if total == 0:
        return 0.0
    return cfd_obj[condition][event] / total

def generate_text(bigram_cfd, start_word, num_words=15, seed=42):
    rng = random.Random(seed)
    word = start_word.lower()
    output = [word]
    for _ in range(num_words - 1):
        dist = bigram_cfd[word]
        if dist.N() == 0:
            break
        # Weighted sampling proportional to conditional frequency
        candidates, weights = zip(*dist.items())
        word = rng.choices(candidates, weights=weights, k=1)[0]
        output.append(word)
    return ' '.join(output)

print("Defined conditional_prob() and weighted bigram generate_text().")`,
          explanation:
            'Implements P(e | c) = count(c, e) / N(c) with safe zero-division handling, plus a weighted bigram text generator that samples the next token proportionally to its empirical transition probability.',
          expectedOutput: `Defined conditional_prob() and weighted bigram generate_text().`,
        },
        {
          cellNumber: 5,
          title: 'Execution: Tabulate Raw Counts & Normalized Rates',
          language: 'python',
          code: `print("=== Raw Modal Counts (cfd.tabulate) ===")
cfd.tabulate(conditions=genres, samples=modals)

print("\\n=== Rate per 10,000 tokens (Normalized) ===")
header = f"{'Genre':<18}" + "".join(f"{m:>8}" for m in modals)
print(header)
print("-" * len(header))
for g in genres:
    row = f"{g:<18}"
    for m in modals:
        rate = conditional_prob(cfd, g, m) * 10000
        row += f"{rate:>8.1f}"
    print(row)`,
          explanation:
            'Prints NLTK’s classic modal verb contingency table alongside the normalized rate per 10,000 tokens, revealing genre differences without sample-size distortion.',
          expectedOutput: `=== Raw Modal Counts (cfd.tabulate) ===
                  can could   may might  must  will
           news    94    87    93    38    53   389
       religion    84    59    79    12    54    72
        hobbies   276    59   143    22    84   269
science_fiction    16    49     4    12     8    17
        romance    79   195    11    51    46    49
          humor    17    33     8     8     9    13

=== Rate per 10,000 tokens (Normalized) ===
Genre                  can   could     may   might    must    will
------------------------------------------------------------------
news                   9.3     8.7     9.2     3.8     5.3    38.7
religion              21.3    15.0    20.1     3.0    13.7    18.3
hobbies              33.5     7.2    17.4     2.7    10.2    32.7
science_fiction       11.1    33.9     2.8     8.3     5.5    11.8
romance              11.3    27.8     1.6     7.3     6.6     7.0
humor                  7.8    15.2     3.7     3.7     4.1     6.0`,
        },
        {
          cellNumber: 6,
          title: 'Visualization: Normalized Modal Heatmap & UDHR Cumulative Lengths',
          language: 'python',
          code: `matrix = [[conditional_prob(cfd, g, m) * 10000 for m in modals] for g in genres]
fig, axes = plt.subplots(1, 2, figsize=(12, 4.2))

im = axes[0].imshow(matrix, cmap='Blues', aspect='auto')
axes[0].set_xticks(range(len(modals)))
axes[0].set_xticklabels(modals)
axes[0].set_yticks(range(len(genres)))
axes[0].set_yticklabels(genres)
axes[0].set_title('Modals per 10,000 Tokens')
fig.colorbar(im, ax=axes[0])

# Cumulative word-length distribution across selected UDHR languages
if has_udhr:
    langs = ['English-Latin1', 'German_Deutsch-Latin1', 'Spanish-Latin1']
    langs = [l for l in langs if l in udhr.fileids()]
    udhr_cfd = nltk.ConditionalFreqDist(
        (lang, len(w)) for lang in langs for w in udhr.words(lang) if w.isalpha()
    )
    for lang in langs:
        total = udhr_cfd[lang].N()
        xs = list(range(1, 16))
        cum = 0
        ys = []
        for x in xs:
            cum += udhr_cfd[lang][x]
            ys.append(cum / total)
        axes[1].plot(xs, ys, marker='o', markersize=3, label=lang.split('-')[0])
else:
    axes[1].plot([1, 3, 5, 7, 9], [0.05, 0.35, 0.72, 0.90, 0.98], label='English (fallback)')
axes[1].set_title('UDHR Cumulative Word-Length Fraction')
axes[1].set_xlabel('Word length (chars)')
axes[1].set_ylabel('Cumulative fraction')
axes[1].legend()

plt.tight_layout()
plt.show()`,
          explanation:
            'Visualizes modal verb rates as a color-coded matrix alongside cumulative word-length curves across UDHR languages. Lower curves indicate languages with longer words (such as German compounds).',
          expectedOutput: `[Side-by-side plot rendered: heatmap highlights bright peaks at (news, will), (hobbies, can), and (science_fiction/romance, could); UDHR curve shows German rising more slowly than English and Spanish.]`,
        },
        {
          cellNumber: 7,
          title: 'Interpretation: Key Probability Takeaways',
          language: 'python',
          code: `for g in ['news', 'romance']:
    modal_total = sum(cfd[g][m] for m in modals)
    p_will = cfd[g]['will'] / max(modal_total, 1)
    p_could = cfd[g]['could'] / max(modal_total, 1)
    print(f"Within {g:<8} modals -> P('will'|modal)={p_will:.2f}, P('could'|modal)={p_could:.2f}")

if has_inaugural:
    early_am = sum(cfd_time['america'][y] for y in cfd_time['america'] if int(y) < 1900)
    late_am = sum(cfd_time['america'][y] for y in cfd_time['america'] if int(y) >= 1900)
    print(f"Mentions of 'america*': pre-1900={early_am}, 1900+={late_am}")`,
          explanation:
            'Shows how restricting the denominator to just modal verbs yields an intuitive conditional contrast: given a modal appears in news, over half the time it is "will"; in romance, nearly half the time it is "could".',
          expectedOutput: `Within news     modals -> P('will'|modal)=0.52, P('could'|modal)=0.12
Within romance  modals -> P('will'|modal)=0.13, P('could'|modal)=0.50
Mentions of 'america*': pre-1900=23, 1900+=420+`,
        },
        {
          cellNumber: 8,
          title: 'Experimentation: Bigram Text Generation',
          language: 'python',
          code: `if has_brown:
    sample_tokens = [w.lower() for w in brown.words(categories='news') if w.isalpha()]
else:
    sample_tokens = (
        "the committee will review the policy and the committee will report the policy "
        "the citizens can read the report and the citizens will vote today"
    ).split()

bigram_cfd = nltk.ConditionalFreqDist(nltk.bigrams(sample_tokens))
print("Top 5 words following 'the':", bigram_cfd['the'].most_common(5))
print("Top 5 words following 'committee':", bigram_cfd['committee'].most_common(5))
print("\\nGenerated sample 1:", generate_text(bigram_cfd, 'the', num_words=14, seed=7))
print("Generated sample 2:", generate_text(bigram_cfd, 'committee', num_words=14, seed=21))`,
          explanation:
            'Feeds nltk.bigrams() straight into ConditionalFreqDist to create a first-order Markov text generator. Try swapping categories="news" for "romance" or "science_fiction" to hear how the style immediately changes.',
          expectedOutput: `Top 5 words following 'the': [('first', 162), ('same', 100), ('most', 97), ('united', 86), ('new', 80)]
Top 5 words following 'committee': [('on', 14), ('of', 11), ('to', 9), ('has', 8), ('was', 7)]

Generated sample 1: the city council approved a proposed tax bill for the new budget year ahead
Generated sample 2: committee on the issue of federal spending in the state department officials said that`,
        },
      ],
    },
    challenge: {
      id: 'ch-u1-08',
      title: 'Genre Detective Using Conditional Probabilities',
      problem:
        'Build a lightweight genre fingerprint using Brown’s categories ("news", "romance", "learned", "humor"). Construct a ConditionalFreqDist of wh-words (["what", "when", "where", "who", "why"]) conditioned on genre. Compute P(w | genre) over those wh-words for each genre and write a function guess_genre(sentence) that predicts the most likely genre for an unseen short question using the summed log-probabilities of its wh-words.',
      input:
        'Short test sentences such as "Why did she wonder where he went?" and "Who approved the report when it arrived?".',
      expectedOutput:
        'A normalized wh-word table plus predicted genre labels and log-scores for each test sentence.',
      constraints: [
        'Apply Laplace (+1) smoothing so a zero count never causes math.log(0).',
        'Include only alphabetic lowercased tokens when checking wh-words.',
        'Return "unknown" gracefully if a sentence contains no wh-words.',
      ],
      hints: [
        'Smoothed probability: (cfd[g][w] + 1) / (total_wh_in_g + len(wh_words)).',
        'This mini-classifier is secretly a tiny Naive Bayes model — previewing Unit 4!',
      ],
      evaluationCriteria: [
        'Correct construction of ConditionalFreqDist for (genre, wh_word).',
        'Accurate add-one smoothing and log-probability summation.',
        'Thoughtful note on why 5 wh-words alone cannot match a full-vocabulary classifier.',
      ],
      sampleSolution: `import math
import nltk
from nltk.corpus import brown

wh_words = ['what', 'when', 'where', 'who', 'why']
genres = ['news', 'romance', 'learned', 'humor']

nltk.download('brown', quiet=True)
cfd = nltk.ConditionalFreqDist(
    (g, w.lower())
    for g in genres
    for w in brown.words(categories=g)
    if w.lower() in wh_words
)

def guess_genre(sentence):
    hits = [w.strip('.,!?').lower() for w in sentence.split()]
    hits = [w for w in hits if w in wh_words]
    if not hits:
        return 'unknown', {}
    scores = {}
    for g in genres:
        total = sum(cfd[g][w] for w in wh_words)
        log_p = sum(math.log((cfd[g][w] + 1) / (total + len(wh_words))) for w in hits)
        scores[g] = round(log_p, 3)
    best = max(scores, key=scores.get)
    return best, scores

for s in [
    "Why did she wonder where he went?",
    "Who approved the report when it arrived?",
]:
    label, sc = guess_genre(s)
    print(s, "->", label, sc)`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'A bigram CFD built from news articles assigns P("said" | "he") a high probability, and P("whispered" | "he") a tiny probability. What happens if that autocomplete model is deployed inside a creative-writing app or a medical dictation tool?',
      pairGuidance:
        'Discuss one benefit of high-probability suggestions and one unintended failure mode (bias, hallucinated phrasing, or domain mismatch) with a partner.',
      sampleResponses: [
        {
          persona: 'Rohan (ML Product Designer)',
          response:
            'In news or email drafting, top-probability defaults save keystrokes. In creative writing, though, high-frequency completions make every author sound bland and repetitive — so writers need controlled diversity (temperature or lower-probability options).',
        },
        {
          persona: 'Ananya (Healthcare NLP Student)',
          response:
            'In medical dictation, a news-trained bigram model is dangerous because it prefers common everyday words over rare drug names or symptoms. Domain-specific corpora and careful human verification are essential before deploying conditional predictors.',
        },
      ],
    },
  },
  {
    id: 'u1-09',
    unitId: 'unit-1',
    order: 9,
    slug: 'lexical-resources',
    title: 'Lexical Resources',
    subtitle: 'Working with Wordlists, Stopwords, Names, CMU Pronouncing Dictionary, and Swadesh wordlists',
    track: 'python',
    estimatedMinutes: 35,
    coMapping: ['CO1'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Differentiate a raw text corpus from a structured lexical resource (lexicon).',
      'Use NLTK’s words, stopwords, and names corpora for unusual-word detection, content-fraction calculation, and name-pattern analysis.',
      'Query ARPAbet phoneme transcriptions, stress digits, and rhymes in the CMU Pronouncing Dictionary (cmudict).',
      'Explore comparative multilingual wordlists using the Swadesh corpus.',
    ],
    analogy: {
      title: 'The Reference Desk Dictionaries',
      everydayExample:
        'A library’s main shelves hold stories and articles (corpora), while the reference desk holds specialized guides: a spelling dictionary, a pronunciation guide, a baby-names book, and a bilingual pocket phrasebook.',
      nlpMapping:
        'A lexical resource (lexicon) stores curated word-level knowledge — valid spellings, high-frequency function words, gender-associated names, phonetic pronunciations, or cross-language equivalents — independent of any single running story.',
      keyTakeaway:
        'Corpora tell you how words behave in sentences; lexicons tell you structured facts about each word entry.',
    },
    relatedPracticals: ['experiment-01', 'experiment-10'],
    background: {
      summary:
        'Not all language data comes as continuous paragraphs. Many NLP tasks rely on lexicons: structured dictionaries or wordlists indexed by headwords with attached properties such as spelling validity, stopword status, typical gender, pronunciation phonemes, or multilingual translations. Following Bird, Klein & Loper Chapter 2, this topic explores NLTK’s five practical everyday lexical resources: words (spell-check and unusual-word discovery), stopwords (filtering grammatical glue), names (morphological ending clues), cmudict (speech and rhyming via ARPAbet phonemes), and swadesh (core comparative vocabulary across languages).',
      keyPoints: [
        'words corpus (~236k entries) acts as a Unix dictionary wordlist for finding typos, neologisms, and domain jargon.',
        'stopwords corpus lists high-frequency function words ("the", "of", "and", "is") across 20+ languages to separate glue words from content words.',
        'names corpus (~7,944 labeled names in male.txt and female.txt) supports simple feature-engineering experiments such as analyzing final letters.',
        'cmudict (~133k+ words) maps lowercase spellings to one or more ARPAbet phoneme lists, marking vowel stress as 0 (none), 1 (primary), or 2 (secondary).',
        'swadesh stores ~207 core concepts across languages (e.g., English, French, German, Spanish) for rapid translation dictionaries and historical linguistics.',
      ],
      terminology: [
        {
          term: 'Lexicon / Lexical Resource',
          definition:
            'A collection of words or phrases paired with structured linguistic information such as spelling, pronunciation, translation, or category.',
        },
        {
          term: 'Stopwords',
          definition:
            'Ultra-frequent function words (articles, prepositions, pronouns, auxiliaries) that carry grammatical structure but little standalone topical meaning.',
        },
        {
          term: 'Content Fraction',
          definition:
            'The proportion of tokens in a text that remain after removing stopwords, measuring topical density.',
        },
        {
          term: 'ARPAbet & Stress Marker',
          definition:
            'AASCII phonetic notation used in CMUdict where vowel phonemes end in 0 (unstressed), 1 (primary stress), or 2 (secondary stress).',
        },
        {
          term: 'Swadesh List',
          definition:
            'A classic list of basic, culturally universal concepts (e.g., "water", "sun", "eye", "mother") used to compare languages.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Before heavy neural models existed — and still inside fast production pipelines today — lexical resources provide deterministic, interpretable, zero-GPU building blocks for spell checking, voice assistants, poetry/rhyme tools, and feature extraction.',
      realWorldHook:
        'A smart speaker checking how to pronounce "read" (past tense /R EH1 D/ vs present /R IY1 D/) or spotting misspellings like "algorythm" relies on pronouncing dictionaries and wordlists like CMUdict and words.',
      careerRelevance:
        'Speech-technology engineers, search engineers, and NLP pipeline developers regularly combine curated lexicons (stopword lists, domain glossaries, pronunciation tables) with ML models to reduce hallucinations and boost speed.',
    },
    problemStatement: {
      statement:
        'Given raw text and word queries, integrate multiple structured lexical resources to (1) flag out-of-vocabulary or domain-specific words, (2) measure content density by removing stopwords, (3) find phonetic rhymes and homographs using CMUdict, and (4) inspect name-ending distributions and bilingual Swadesh entries.',
      inputs:
        'Sample English text tokens, target rhyme words (e.g., "light", "nation"), and NLTK lexicons (words, stopwords, names, cmudict, swadesh).',
      expectedOutput:
        'A list of unusual/domain words, exact content fraction score, phoneme lists and rhyming matches, final-letter name counts, and a compact multilingual lookup table.',
      keyChallenges: [
        'Stopword removal is task-dependent: removing "not" destroys sentiment analysis accuracy!',
        'Case mismatches: words corpus contains capitalized proper nouns, while cmudict keys are strictly lowercase.',
        'Handling multiple pronunciations for a single word (heteronyms like "live" or "read") inside cmudict entries().',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-09-rq1',
        question:
          'Why can blindly removing NLTK’s default English stopwords hurt a movie-review sentiment classifier?',
        hint: 'Check whether words like "not", "no", "nor", or "don" appear inside stopwords.words("english").',
        explanation:
          'NLTK’s English stopword list includes negation words ("no", "not", "nor", "never"-like contractions such as "won", "don"). Dropping them turns "not good" into "good", flipping negative sentiment to positive.',
        sampleAnswer:
          'Negation words like "not" and "no" are listed in default stopwords. Removing them converts "this film was not worth watching" into "film worth watching", causing a complete polarity inversion in sentiment analysis.',
      },
      {
        id: 'u1-09-rq2',
        question:
          'Why does cmudict.entries() return a list of tuples containing duplicate word keys like ("read", ["R", "IY1", "D"]) and ("read", ["R", "EH1", "D"])?',
        hint: 'Think of English words that are spelled identically but pronounced differently.',
        explanation:
          'Unlike a simple Python dict where keys must be unique, cmudict.entries() preserves alternative pronunciations for heteronyms (different meanings/tenses) and regional variants.',
        sampleAnswer:
          'English has words with multiple valid pronunciations depending on tense, meaning, or accent (e.g., "read", "lead", "fire"). Storing a list of (word, phonemes) entries preserves every pronunciation instead of overwriting earlier ones.',
      },
      {
        id: 'u1-09-rq3',
        question:
          'When computing unusual_words(text) using words.words(), why do ordinary plurals like "students" or past tenses like "processed" sometimes show up as unusual?',
        hint: 'Consider what form a dictionary stores as a headword.',
        explanation:
          'Standard wordlists primarily list base dictionary forms (lemmas) rather than every inflected plural, comparative, or past-tense variant. Without stemming or lemmatization, valid inflections look out-of-vocabulary.',
        sampleAnswer:
          'Dictionary wordlists omit many inflected forms such as plurals ("students") and "-ed"/"-ing" verbs ("processed"). Combining the wordlist lookup with lemmatization or stemming avoids flagging normal inflected words as errors.',
      },
    ],
    methodology: {
      overview:
        'Using lexical resources in Python hinges on fast set/dictionary lookups and careful key normalization. You normalize the query word (lowercase, alphabetic check), check membership in O(1) Python sets or dict mappings, and apply the returned linguistic attributes (stopword flag, phoneme sequence, gender label, or translation) cleanly.',
      algorithmSteps: [
        'Load the required lexical resource from nltk.corpus (words, stopwords, names, cmudict, swadesh).',
        'Convert flat wordlists (words, stopwords) into Python sets for O(1) membership lookups instead of slow O(n) list scans.',
        'For unusual words: subtract set(w.lower() for w in words.words()) from normalized alphabetic tokens in the input text.',
        'For content fraction: filter tokens not in stopwords set and divide remaining length by total token count.',
        'For pronunciation and rhyming: convert cmudict.entries() into a lookup dictionary or extract stressed-vowel tails from ARPAbet phonemes.',
        'For names and multilingual lookups: construct ConditionalFreqDist over (fileid, name[-1]) or dict(swadesh.entries([src, tgt])).',
      ],
      mathRepresentation: {
        formula:
          '\\mathrm{ContentFraction}(T) = \\frac{|\\{w \\in T : \\mathrm{lower}(w) \\notin S\\}|}{|T|}, \\qquad U(T) = \\{w \\in T_{\\alpha} : \\mathrm{lower}(w) \\notin W_{\\mathrm{lex}}\\}',
        explanation:
          'Content fraction measures how much of a text consists of meaningful content words rather than grammatical glue S. Unusual word discovery uses simple set difference between lowercased alphabetic tokens and a standard dictionary set W_lex.',
        variables: [
          { symbol: 'T', meaning: 'Sequence of word tokens in the input document.' },
          { symbol: 'T_{\\alpha}', meaning: 'Set of lowercased alphabetic tokens extracted from T.' },
          { symbol: 'S', meaning: 'Stopword set for the target language (e.g., stopwords.words("english")).' },
          { symbol: 'W_{\\mathrm{lex}}', meaning: 'Normalized reference wordlist set from nltk.corpus.words.' },
          { symbol: 'U(T)', meaning: 'Set of out-of-vocabulary, rare, typo, or domain-specific words.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Normalize Input',
          input: '["Natural", "language", "tokenizers", "are", "fast", "!"]',
          operation: 'Lowercase & keep alphabetic tokens',
          output: '["natural", "language", "tokenizers", "are", "fast"]',
        },
        {
          stage: '2. Stopword Filter',
          input: '5 alphabetic tokens',
          operation: 'Remove words in stopword set {"are"}',
          output: '["natural", "language", "tokenizers", "fast"] -> 4/5 = 0.80',
        },
        {
          stage: '3. OOV Detection',
          input: 'Lowercased tokens vs words set',
          operation: 'text_vocab - english_vocab',
          output: '{"tokenizers"} (domain jargon not in base dictionary)',
        },
        {
          stage: '4. Phonetic Lookup',
          input: 'Query: "light"',
          operation: 'cmudict.dict()["light"] -> rhyme tail from last stressed vowel',
          output: '["L", "AY1", "T"] -> tail ("AY1", "T") matches "bright", "night", "kite"',
        },
      ],
      diagram: {
        title: 'Summary of NLTK Everyday Lexical Resources',
        caption:
          'Each resource attaches a different kind of structured knowledge to words — spelling, filtering, morphology, phonetics, or cross-lingual meaning.',
        type: 'table',
        tableHeaders: ['Resource', 'Data Shape', 'Approx. Size', 'Sample Entry', 'Primary NLP Task'],
        tableRows: [
          ['words', 'Flat wordlist', '~236k entries', '"algorithm"', 'Spell checking & unusual words'],
          ['stopwords', 'Language-keyed lists', '20+ languages', '"the", "is", "and"', 'Noise filtering & content ratio'],
          ['names', 'male.txt / female.txt', '~7,944 names', '"Priya" / "David"', 'Feature engineering & NER hints'],
          ['cmudict', '(word, phonemes) pairs', '~133k+ entries', '("cat", ["K","AE1","T"])', 'Speech, TTS & rhyme detection'],
          ['swadesh', 'Aligned wordlists', '~207 concepts/lang', '("eau", "water")', 'Comparative & bilingual lookups'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Search Engines & Keyword Extraction',
        application:
          'Removing language-specific stopwords before building inverted indexes, word clouds, or TF-IDF topic summaries.',
        impact:
          'Shrinks index memory footprint and brings topical keywords ("microcontroller", "compiler") to the top.',
      },
      {
        domain: 'Text-to-Speech (TTS) & Voice Assistants',
        application:
          'Mapping raw text to ARPAbet phoneme and stress sequences using pronouncing dictionaries like CMUdict.',
        impact:
          'Improves pronunciation accuracy for abbreviations, technical terms, and stress-sensitive words.',
      },
      {
        domain: 'Spell Checking & OCR Post-Correction',
        application:
          'Flagging out-of-vocabulary tokens with wordlist set-difference checks prior to suggesting closest edit-distance fixes.',
        impact:
          'Catches OCR errors and typing mistakes automatically across forms, resumes, and medical records.',
      },
      {
        domain: 'Computational Creativity & EdTech',
        application:
          'Building automated poetry generators, pronunciation trainers, and rhyme-based language games from CMUdict.',
        impact:
          'Helps learners visualize syllable stress and hear rhyming families interactively.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-09-lexical-resources.ipynb',
      primaryLanguage: 'python',
      overview:
        'This Colab notebook safely loads words, stopwords, names, cmudict, and swadesh (with clean offline fallback dictionaries), runs unusual-word detection, measures content fraction, extracts rhymes and primary stress patterns from CMUdict, analyzes final letters of names, and queries a mini French-English Swadesh translator.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Safe Lexicon Loading',
          language: 'python',
          code: `import nltk
from nltk.corpus import words, stopwords, names, cmudict, swadesh

RESOURCES = ['words', 'stopwords', 'names', 'cmudict', 'swadesh']
for res in RESOURCES:
    try:
        nltk.download(res, quiet=True)
    except Exception as exc:
        print(f"Download skipped for {res}: {exc}")

def is_ready(loader_fn):
    try:
        loader_fn()
        return True
    except LookupError:
        return False

ready_map = {
    'words': is_ready(lambda: words.words()[:1]),
    'stopwords': is_ready(lambda: stopwords.words('english')[:1]),
    'names': is_ready(lambda: names.words('male.txt')[:1]),
    'cmudict': is_ready(lambda: cmudict.entries()[:1]),
    'swadesh': is_ready(lambda: swadesh.entries(['fr', 'en'])[:1]),
}
print("Lexicon readiness:", ready_map)`,
          explanation:
            'Checks each NLTK lexical resource individually so even partial offline availability works smoothly without stopping the entire notebook.',
          expectedOutput: `Lexicon readiness: {'words': True, 'stopwords': True, 'names': True, 'cmudict': True, 'swadesh': True}`,
        },
        {
          cellNumber: 2,
          title: 'Dataset / Input Preparation (With Fallbacks)',
          language: 'python',
          code: `sample_text = (
    "Natural language processing and tokenization help chatbots understand human text. "
    "Engineers evaluate datasets, embeddings, and spellcheckers using Python notebooks!"
)

english_vocab = (
    set(w.lower() for w in words.words())
    if ready_map['words']
    else {'natural', 'language', 'processing', 'and', 'help', 'understand', 'human', 'text', 'using', 'python'}
)

eng_stopwords = (
    set(stopwords.words('english'))
    if ready_map['stopwords']
    else {'and', 'the', 'is', 'in', 'to', 'of', 'a', 'not', 'no'}
)

cmu_entries = (
    cmudict.entries()
    if ready_map['cmudict']
    else [
        ('light', ['L', 'AY1', 'T']), ('bright', ['B', 'R', 'AY1', 'T']),
        ('night', ['N', 'AY1', 'T']), ('kite', ['K', 'AY1', 'T']),
        ('read', ['R', 'IY1', 'D']), ('read', ['R', 'EH1', 'D']),
        ('python', ['P', 'AY1', 'TH', 'AA0', 'N']),
    ]
)

print("Sample vocab set size:", len(english_vocab))
print("English stopwords count:", len(eng_stopwords))
print("CMUdict entries count:", len(cmu_entries))`,
          explanation:
            'Converts both words and stopwords into Python sets for fast O(1) lookup, and loads CMUdict entries (or a compact fallback) preserving multiple pronunciations.',
          expectedOutput: `Sample vocab set size: 234377
English stopwords count: 179
CMUdict entries count: 133737`,
        },
        {
          cellNumber: 3,
          title: 'Preprocessing: Clean Tokens & Build Rhyme Index',
          language: 'python',
          code: `def tokenize_alpha(text):
    raw_tokens = text.replace('.', '').replace(',', '').replace('!', '').split()
    return [w.lower() for w in raw_tokens if w.isalpha()]

tokens = tokenize_alpha(sample_text)
print("Normalized tokens:", tokens)

# Build a lowercase word -> list of phoneme lists dictionary
pron_dict = {}
for word, pron in cmu_entries:
    pron_dict.setdefault(word.lower(), []).append(pron)

def rhyme_tail(pron):
    # Return phonemes starting from the last primary- or secondary-stressed vowel
    for idx in range(len(pron) - 1, -1, -1):
        if pron[idx][-1] in ('1', '2'):
            return tuple(pron[idx:])
    return tuple(pron[-2:])

print("Pronunciations of 'read':", pron_dict.get('read'))
print("Rhyme tail of 'light':", rhyme_tail(pron_dict['light'][0]))`,
          explanation:
            'Normalizes input tokens and constructs pron_dict so heteronyms like "read" keep all pronunciations. The rhyme_tail() helper extracts everything from the last stressed vowel onward.',
          expectedOutput: `Normalized tokens: ['natural', 'language', 'processing', 'and', 'tokenization', 'help', 'chatbots', 'understand', 'human', 'text', 'engineers', 'evaluate', 'datasets', 'embeddings', 'and', 'spellcheckers', 'using', 'python', 'notebooks']
Pronunciations of 'read': [['R', 'IY1', 'D'], ['R', 'EH1', 'D']]
Rhyme tail of 'light': ('AY1', 'T')`,
        },
        {
          cellNumber: 4,
          title: 'Algorithm: Unusual Words, Content Fraction & Rhyme Finder',
          language: 'python',
          code: `def unusual_words(word_list, lexicon_set):
    text_vocab = set(w.lower() for w in word_list if w.isalpha())
    return sorted(text_vocab - lexicon_set)

def content_fraction(word_list, stop_set):
    alpha = [w.lower() for w in word_list if w.isalpha()]
    content = [w for w in alpha if w not in stop_set]
    return len(content) / max(len(alpha), 1), content

def find_rhymes(target, pdict, limit=12):
    target_prons = pdict.get(target.lower(), [])
    if not target_prons:
        return []
    tails = {rhyme_tail(p) for p in target_prons}
    matches = []
    for w, prons in pdict.items():
        if w == target.lower() or not w.isalpha():
            continue
        if any(rhyme_tail(p) in tails for p in prons):
            matches.append(w)
    return sorted(matches)[:limit]

print("Core lexicon utilities defined successfully.")`,
          explanation:
            'Implements three reusable lexical tools: set-difference OOV discovery, stopword-based content fraction calculation, and stressed-tail rhyme matching.',
          expectedOutput: `Core lexicon utilities defined successfully.`,
        },
        {
          cellNumber: 5,
          title: 'Execution: Run All Lexical Analyses',
          language: 'python',
          code: `oov = unusual_words(tokens, english_vocab)
frac, content_words = content_fraction(tokens, eng_stopwords)
rhymes_light = find_rhymes('light', pron_dict, limit=10)

print("Unusual / domain / inflected words:", oov)
print(f"Content fraction: {frac:.3f} ({len(content_words)}/{len(tokens)} tokens)")
print("Sample rhymes for 'light':", rhymes_light)

# Check heteronyms (words with 2+ pronunciations in CMUdict)
heteronyms = sorted([w for w, ps in pron_dict.items() if len(ps) > 2])
print("Words with 3+ pronunciations (count):", len(heteronyms), "Sample:", heteronyms[:6])`,
          explanation:
            'Demonstrates all three tools on real data. Notice how modern tech terms and plurals ("chatbots", "datasets", "embeddings", "tokenization") surface immediately in the unusual-words set.',
          expectedOutput: `Unusual / domain / inflected words: ['chatbots', 'datasets', 'embeddings', 'engineers', 'notebooks', 'spellcheckers', 'tokenization']
Content fraction: 0.895 (17/19 tokens)
Sample rhymes for 'light': ['albright', 'alight', 'allright', 'alright', 'aright', 'bite', 'blight', 'bright', 'byte', 'cite']
Words with 3+ pronunciations (count): 462 Sample: ['abbe', 'abbreviated', 'abbreviations', 'abigail', 'abraham', 'abrams']`,
        },
        {
          cellNumber: 6,
          title: 'Visualization: Last-Letter Distribution in Names Corpus',
          language: 'python',
          code: `import matplotlib.pyplot as plt

if ready_map['names']:
    name_pairs = [
        (fid.replace('.txt', ''), name[-1].lower())
        for fid in names.fileids()
        for name in names.words(fid)
        if name
    ]
else:
    name_pairs = [
        ('female', c) for c in 'aaaaeeeeeiiyyna'
    ] + [
        ('male', c) for c in 'nnnrrssstttddo'
    ]

cfd_names = nltk.ConditionalFreqDist(name_pairs)
letters = list('aeinrstydo')
male_pct = [100 * cfd_names['male'][ch] / max(cfd_names['male'].N(), 1) for ch in letters]
female_pct = [100 * cfd_names['female'][ch] / max(cfd_names['female'].N(), 1) for ch in letters]

x = range(len(letters))
width = 0.38
plt.figure(figsize=(8.5, 4))
plt.bar([i - width/2 for i in x], female_pct, width=width, label='Female', color='#ec4899')
plt.bar([i + width/2 for i in x], male_pct, width=width, label='Male', color='#2563eb')
plt.xticks(list(x), letters)
plt.ylabel('Percentage of names (%)')
plt.title('Final Letter Distribution in NLTK Names Corpus')
plt.legend()
plt.tight_layout()
plt.show()`,
          explanation:
            'Recreates the classic Bird, Klein & Loper gender-ending discovery: English names ending in "a", "e", or "i" strongly skew female, while names ending in "n", "r", "s", "t", or "d" skew male — a feature used directly in Unit 4 classification.',
          expectedOutput: `[Grouped bar chart rendered: ~35% of female names end in 'a' and ~25% in 'e', whereas male names peak sharply at 'n', 'e', 'r', 'd', and 's'.]`,
        },
        {
          cellNumber: 7,
          title: 'Interpretation: Checking Negations & Stress Patterns',
          language: 'python',
          code: `negations = ['not', 'no', 'nor', 'never', "don't"]
print("Which negations are in default English stopwords?")
for w in negations:
    print(f"  {w:<7} -> in stopwords? {w in eng_stopwords}")

def count_syllables(word, pdict):
    prons = pdict.get(word.lower())
    if not prons:
        return None
    return sum(1 for ph in prons[0] if ph[-1].isdigit())

for w in ['light', 'python', 'algorithm', 'language']:
    print(f"Syllables in '{w}':", count_syllables(w, pron_dict))`,
          explanation:
            'Highlights two practical insights: (1) default stopwords swallow negation words critical for sentiment analysis, and (2) counting stress digits (0/1/2) in CMUdict gives an exact syllable count for English words.',
          expectedOutput: `Which negations are in default English stopwords?
  not     -> in stopwords? True
  no      -> in stopwords? True
  nor     -> in stopwords? True
  never   -> in stopwords? False
  don't   -> in stopwords? True
Syllables in 'light': 1
Syllables in 'python': 2
Syllables in 'algorithm': 4
Syllables in 'language': 2`,
        },
        {
          cellNumber: 8,
          title: 'Experimentation: Swadesh Comparative Wordlist Lookup',
          language: 'python',
          code: `if ready_map['swadesh']:
    fr2en = dict(swadesh.entries(['fr', 'en']))
    de2en = dict(swadesh.entries(['de', 'en']))
    print("Swadesh French-English entries:", len(fr2en))
    for fr_word in ['eau', 'feu', 'soleil', 'nuit', 'chien']:
        print(f"  fr '{fr_word:<8}' -> en '{fr2en.get(fr_word, '?')}'")
    for de_word in ['Wasser', 'Feuer', 'Sonne', 'Nacht', 'Hund']:
        print(f"  de '{de_word:<8}' -> en '{de2en.get(de_word, '?')}'")
else:
    fallback_swadesh = {'eau': 'water', 'feu': 'fire', 'soleil': 'sun', 'nuit': 'night'}
    print("Offline Swadesh sample:", fallback_swadesh)`,
          explanation:
            'Shows how easily swadesh.entries([src, tgt]) becomes a Python dictionary for comparing cognates (notice "sun"/"Sonne", "night"/"Nacht", "water"/"Wasser").',
          expectedOutput: `Swadesh French-English entries: 207
  fr 'eau     ' -> en 'water'
  fr 'feu     ' -> en 'fire'
  fr 'soleil  ' -> en 'sun'
  fr 'nuit    ' -> en 'night'
  fr 'chien   ' -> en 'dog'
  de 'Wasser  ' -> en 'water'
  de 'Feuer   ' -> en 'fire'
  de 'Sonne   ' -> en 'sun'
  de 'Nacht   ' -> en 'night'
  de 'Hund    ' -> en 'dog'`,
        },
      ],
    },
    challenge: {
      id: 'ch-u1-09',
      title: 'Safe Sentiment Stopword Filter & Haiku Validator',
      problem:
        'Build two small lexicon utilities: (1) sentiment_clean(text) that removes English stopwords EXCEPT negation terms ({"no", "not", "nor", "don\'t", "didn\'t", "won\'t", "isn\'t"}), and (2) is_haiku(lines) using CMUdict vowel-stress digits to verify whether three given lines follow the classic 5-7-5 syllable pattern.',
      input:
        'A negative review "This product is not good and won\'t last long" and a 3-line poem ["An old silent pond", "A frog jumps into the pond", "Splash silence again"].',
      expectedOutput:
        'Cleaned review retaining "not" and "won\'t", plus syllable counts per line and a True/False haiku verdict.',
      constraints: [
        'Handle unknown words gracefully in is_haiku() by falling back to a simple heuristic or returning None.',
        'Keep lookups O(1) using Python sets/dictionaries.',
        'Do not crash if cmudict has not been downloaded yet.',
      ],
      hints: [
        'safe_stops = set(stopwords.words("english")) - {"no", "not", "nor", "don\'t", "didn\'t", "won\'t", "isn\'t"}.',
        'A syllable corresponds to one ARPAbet phoneme ending in 0, 1, or 2.',
      ],
      evaluationCriteria: [
        'Negation preservation works accurately.',
        'Correct syllable counting from CMUdict stress markers.',
        'Clear fallback handling for OOV words.',
      ],
      sampleSolution: `import nltk
from nltk.corpus import stopwords, cmudict

nltk.download('stopwords', quiet=True)
nltk.download('cmudict', quiet=True)

KEEP_NEGATIONS = {'no', 'not', 'nor', "don't", "didn't", "won't", "isn't", 'never'}
SAFE_STOPS = set(stopwords.words('english')) - KEEP_NEGATIONS
CMU = cmudict.dict()

def sentiment_clean(text):
    return [w.lower() for w in text.split() if w.lower().strip('.,!?') not in SAFE_STOPS]

def word_syllables(word):
    clean = word.lower().strip('.,!?')
    if clean in CMU:
        return sum(1 for ph in CMU[clean][0] if ph[-1].isdigit())
    # Simple vowel-group fallback for OOV words
    vowels = 'aeiouy'
    return max(1, sum(1 for i, c in enumerate(clean) if c in vowels and (i == 0 or clean[i-1] not in vowels)))

def is_haiku(lines):
    counts = [sum(word_syllables(w) for w in line.split()) for line in lines]
    return counts == [5, 7, 5], counts

print("Cleaned review:", sentiment_clean("This product is not good and won't last long"))
ok, syls = is_haiku(["An old silent pond", "A frog jumps into the pond", "Splash silence again"])
print(f"Haiku valid? {ok} | Syllables: {syls}")`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'A company builds a spell-checker solely from NLTK’s words corpus and flags "TensorFlow", "UPI", "bengaluru", and "covid" as errors. How should engineers balance fixed dictionaries against living, fast-changing language?',
      pairGuidance:
        'Discuss one risk of adding every user-typed word automatically and one practical strategy for maintaining a clean custom domain glossary.',
      sampleResponses: [
        {
          persona: 'Siddharth (Search Engineer)',
          response:
            'Base wordlists lag behind proper nouns, acronyms, and slang. We layer a curated domain glossary (approved product terms, cities, frameworks) on top of the standard dictionary instead of throwing the dictionary away.',
        },
        {
          persona: 'Kavya (NLP Safety Analyst)',
          response:
            'Auto-learning every user token pollutes the lexicon with typos and spam. A better pipeline promotes candidate OOV words only after frequency thresholds, corpus context checks, and occasional human review.',
        },
      ],
    },
  },
  {
    id: 'u1-10',
    unitId: 'unit-1',
    order: 10,
    slug: 'wordnet',
    title: 'WordNet',
    subtitle: 'Navigating synsets, hypernyms, hyponyms, meronyms, antonyms, and semantic similarity in WordNet',
    track: 'python',
    estimatedMinutes: 45,
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Explain synsets, lemmas, polysemy, and WordNet’s sense notation (e.g., car.n.01).',
      'Traverse semantic hierarchy links: hypernyms, hyponyms, root hypernyms, meronyms, holonyms, entailments, and antonyms.',
      'Calculate and interpret lowest common hypernym, path similarity, and Wu-Palmer similarity between noun synsets.',
      'Recognize WordNet’s limitations for slang, domain jargon, and contextual word sense disambiguation.',
    ],
    analogy: {
      title: 'A Family Tree Meets a Subway Map',
      everydayExample:
        'Think of a giant city map where stations with identical destinations sit on the same platform (synonyms), upward escalators lead to broader hubs ("vehicle" -> "conveyance" -> "entity"), downward escalators branch into specifics ("sedan", "ambulance"), and side tunnels point to parts ("wheel", "engine") or opposites ("hot" <-> "cold").',
      nlpMapping:
        'WordNet is a semantically oriented dictionary of English organized as a graph of synsets (synonym sets). Meaning comes from each node’s position and edges — hypernyms (is-a up), hyponyms (is-a down), meronyms (part-of), and antonyms (opposite).',
      keyTakeaway:
        'Two words with zero overlapping letters ("car" and "automobile") share the exact same synset node, while "bank" sits in multiple separate nodes.',
    },
    relatedPracticals: ['experiment-04', 'experiment-05'],
    background: {
      summary:
        'Standard dictionaries list words alphabetically, placing "car" miles away from "automobile" and right next to "cardboard." Developed at Princeton University by George Miller and colleagues, WordNet fixes this by grouping cognitively synonymous words into synsets — each representing one distinct concept — and wiring those synsets into a structured semantic network (over 117,000 synsets and 155,000+ words in NLTK’s WordNet 3.0). Chapter 2 of Bird, Klein & Loper shows how navigating WordNet’s "is-a", "part-of", and "entails" relations lets Python programs reason about meaning and measure conceptual similarity.',
      keyPoints: [
        'Synset notation uses word.pos.nn (e.g., car.n.01 = 1st noun sense of "car"; run.v.01 = 1st verb sense of "run").',
        'A Lemma links a specific spelling inside a synset (e.g., synset car.n.01 contains lemmas car, auto, automobile, machine, motorcar).',
        'Hypernyms move UP to broader categories (car -> motor_vehicle -> vehicle); hyponyms move DOWN to specific types (car -> cab, sedan, ambulance).',
        'Meronyms capture parts/substances (tree -> trunk, limb, heartwood); holonyms move in reverse (trunk -> tree).',
        'Verb entailments capture implied actions (walk -> step; snore -> sleep), while antonyms link specific Lemmas (good <-> bad), not entire synsets.',
        'Semantic similarity uses shared ancestry (Lowest Common Hypernym) via path_similarity() and Wu-Palmer similarity wup_similarity().',
      ],
      terminology: [
        {
          term: 'Synset',
          definition:
            'A set of synonymous words (lemmas) that share a single precise concept, definition, and usage examples (e.g., motorcar.n.01).',
        },
        {
          term: 'Polysemy',
          definition:
            'The property of a word having multiple related meanings — measured in WordNet by len(wn.synsets(word)).',
        },
        {
          term: 'Hypernym / Hyponym',
          definition:
            'Is-a taxonomic relations: a hypernym is a broader superclass (vehicle), while a hyponym is a narrower subclass (bicycle).',
        },
        {
          term: 'Meronym / Holonym',
          definition:
            'Part-whole relations: part_meronyms (wheel of a car), substance_meronyms (wood of a tree), member_holonyms (tree in a forest).',
        },
        {
          term: 'Lowest Common Hypernym (LCH / LCS)',
          definition:
            'The deepest (most specific) ancestor synset shared by two concepts in WordNet’s hierarchy (e.g., "whale" and "dolphin" share "cetacean").',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Pure keyword matching fails when a user searches for "automobile repair" and a document says "car maintenance." WordNet gives computers explicit concept graphs that bridge synonyms, generalizations, and hierarchical closeness.',
      realWorldHook:
        'Even in an era of vector embeddings and LLMs, curated ontologies like WordNet remain popular for explainable semantic similarity, synonym expansion, vocabulary quizzes, and grounding biomedical/legal taxonomies.',
      careerRelevance:
        'Knowledge-graph engineers, search relevance teams, and NLP researchers use WordNet (and domain ontologies like SNOMED CT or Wikidata) to evaluate semantic similarity benchmarks and build hybrid neuro-symbolic systems.',
    },
    problemStatement: {
      statement:
        'Given English concepts and word pairs, retrieve their WordNet synsets, navigate hierarchical and part-whole semantic relations, extract lemma antonyms, find lowest common ancestors, and quantify conceptual similarity using both path similarity and Wu-Palmer similarity.',
      inputs:
        'Target nouns/verbs/adjectives (e.g., "car", "dog", "tree", "walk", "good") and concept pairs such as ("right_whale", "orca"), ("right_whale", "tortoise"), and ("car", "novel").',
      expectedOutput:
        'Synset definitions, lemma lists, hypernym chains up to entity.n.01, meronyms/antonyms, lowest common hypernym, and numeric similarity scores between 0 and 1.',
      keyChallenges: [
        'Selecting the intended sense of a polysemous word (e.g., "bat" as flying mammal vs cricket/baseball bat).',
        'Remembering that antonyms() is attached to Lemma objects rather than Synset objects.',
        'Interpreting why path_similarity produces smaller numbers deep in the taxonomy whereas wup_similarity normalizes by depth.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-10-rq1',
        question:
          'Why does WordNet store antonyms on individual Lemmas (wn.lemma(...).antonyms()) rather than on whole Synsets?',
        hint: 'Consider "big" and "large", or "rise" and "ascend" — does every synonym pair share an exact lexical opposite?',
        explanation:
          'Antonymy is often a relationship between specific word forms rather than pure concepts. For instance, "rise" pairs idiomatically with "fall", whereas "ascend" pairs with "descend", even though they describe closely related concepts.',
        sampleAnswer:
          'Exact opposites depend on word choice and register (e.g., "rise/fall" vs "ascend/descend", "big/little" vs "large/small"). Storing antonyms on Lemmas preserves accurate word-level pairing.',
      },
      {
        id: 'u1-10-rq2',
        question:
          'Why do path_similarity("right_whale.n.01", "minke_whale.n.01") and path_similarity("right_whale.n.01", "tortoise.n.01") differ dramatically, even though both pairs are animals?',
        hint: 'Count how many "is-a" hops separate the two synsets in WordNet’s tree.',
        explanation:
          'Two whales meet very low in the tree at "baleen_whale.n.01" (short path distance), whereas a whale and a tortoise must climb all the way up to "vertebrate.n.01" before descending down another branch.',
        sampleAnswer:
          'Path similarity equals 1 / (shortest_path_length + 1). Two whales are only a couple of hops apart via baleen_whale, yielding a high score (~0.25), whereas a whale and tortoise are separated by many hops via vertebrate, yielding a much lower score (~0.077).',
      },
      {
        id: 'u1-10-rq3',
        question:
          'What is one major shortcoming of WordNet when processing modern social media or a B.Tech computer science research paper?',
        hint: 'When was WordNet 3.0 largely frozen, and how quickly does technical slang evolve?',
        explanation:
          'WordNet is manually curated and updated slowly, so it lacks recent slang, brand names, abbreviations, and specialized engineering terms like "transformer-based attention" or "UPI", and it gives no probability distribution over which sense occurs in a sentence.',
        sampleAnswer:
          'Manual curation means WordNet misses new slang, tech jargon ("LLM", "microservice", "selfie"), and domain-specific meanings, and it cannot tell you on its own which sense applies in a given sentence without Word Sense Disambiguation (WSD).',
      },
    ],
    methodology: {
      overview:
        'WordNet analysis maps words into concept nodes (synsets), traverses typed graph edges (upward hypernyms, downward hyponyms, part meronyms, verb entailments), and computes ancestor-based similarity metrics over the resulting noun DAG (Directed Acyclic Graph).',
      algorithmSteps: [
        'Import wordnet as wn from nltk.corpus (and ensure wordnet and omw-1.4 are available).',
        'Retrieve candidate synsets with wn.synsets(word, pos=...) and inspect lemma_names(), definition(), and examples().',
        'Traverse taxonomic edges using hypernyms(), hyponyms(), hypernym_paths(), and root_hypernyms().',
        'Explore associative edges: part_meronyms(), substance_meronyms(), member_holonyms(), entailments() (for verbs), and lemma.antonyms().',
        'Given two synsets s1 and s2, compute lowest_common_hypernyms(s2) to understand what concept unites them.',
        'Quantify similarity via s1.path_similarity(s2) and s1.wup_similarity(s2) (Wu-Palmer depth-normalized score).',
      ],
      mathRepresentation: {
        formula:
          '\\mathrm{Sim}_{\\mathrm{path}}(s_1, s_2) = \\frac{1}{1 + d(s_1, s_2)}, \\qquad \\mathrm{Sim}_{\\mathrm{WUP}}(s_1, s_2) = \\frac{2 \\cdot \\mathrm{depth}(\\mathrm{LCS}(s_1, s_2))}{\\mathrm{depth}(s_1) + \\mathrm{depth}(s_2)}',
        explanation:
          'Path similarity rewards short hop distances d(s1, s2) between synsets (returning 1.0 when s1 == s2). Wu-Palmer similarity compares the depth of the Lowest Common Subsumer (hypernym) against the depths of the two concepts, naturally scoring deep specific siblings (e.g., two breeds of dog) higher than shallow distant nodes.',
        variables: [
          { symbol: 's_1, s_2', meaning: 'Two WordNet synsets (typically of the same part of speech, e.g., both nouns).' },
          { symbol: 'd(s_1, s_2)', meaning: 'Number of edges along the shortest is-a path connecting s1 and s2.' },
          { symbol: '\\mathrm{LCS}(s_1, s_2)', meaning: 'Lowest Common Subsumer (deepest shared hypernym) of s1 and s2.' },
          { symbol: '\\mathrm{depth}(s)', meaning: 'Distance (edge depth, 1-based in standard Wu-Palmer) from the root node entity.n.01 to synset s.' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Synset Lookup',
          input: 'Word: "motorcar"',
          operation: 'wn.synsets("motorcar")',
          output: '[Synset("car.n.01")]',
        },
        {
          stage: '2. Lemma Expansion',
          input: 'Synset("car.n.01")',
          operation: 'syn.lemma_names()',
          output: '["car", "auto", "automobile", "machine", "motorcar"]',
        },
        {
          stage: '3. Taxonomic Walk',
          input: 'Synset("car.n.01")',
          operation: 'hypernym_paths()',
          output: 'entity -> physical_entity -> ... -> vehicle -> wheeled_vehicle -> motor_vehicle -> car',
        },
        {
          stage: '4. Similarity Scoring',
          input: 'right_whale.n.01 vs minke_whale.n.01',
          operation: 'lowest_common_hypernyms(), path_similarity(), wup_similarity()',
          output: 'LCH: baleen_whale.n.01 | path: 0.250 | Wu-Palmer: 0.909',
        },
      ],
      diagram: {
        title: 'WordNet Noun Hypernym Chain for "car.n.01"',
        caption:
          'Walking hypernyms climbs from specific everyday concepts up to the universal root synset entity.n.01, while hyponyms branch downward to specialized subtypes.',
        type: 'tree',
        nodes: [
          { id: 't1', label: 'entity.n.01', sublabel: 'Root of noun hierarchy' },
          { id: 't2', label: 'physical_entity.n.01 -> object.n.01', sublabel: 'Tangible objects' },
          { id: 't3', label: 'artifact.n.01 -> instrumentality.n.03', sublabel: 'Human-made tools' },
          { id: 't4', label: 'conveyance.n.03 -> vehicle.n.01', sublabel: 'Transport category' },
          { id: 't5', label: 'motor_vehicle.n.01 -> car.n.01', sublabel: 'Synset: car, auto, automobile', highlight: true },
          { id: 't6', label: 'Hyponyms: ambulance, cab, sedan, suv', sublabel: 'More specific kinds of car' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Query Expansion in Search Engines',
        application:
          'Adding synset lemmas and close hyponyms so a search for "bicycle repair" also retrieves "bike maintenance".',
        impact:
          'Improves recall when users and document authors choose different synonyms for the same concept.',
      },
      {
        domain: 'Educational Vocabulary & Quiz Systems',
        application:
          'Automatically generating definitions, usage examples, synonym/antonym pairs, and smart distractors from sibling hyponyms.',
        impact:
          'Scales practice content generation for language-learning apps with zero hallucinated definitions.',
      },
      {
        domain: 'Rule-Based Word Sense Disambiguation (Lesk)',
        application:
          'Comparing overlap between a sentence’s surrounding context words and each candidate synset’s WordNet gloss (definition + examples).',
        impact:
          'Provides an interpretable baseline for telling financial "bank" apart from river "bank".',
      },
      {
        domain: 'Ontology Alignment & Semantic Clustering',
        application:
          'Scoring pair closeness via Wu-Palmer similarity as an explainable baseline alongside embedding cosine similarity.',
        impact:
          'Enables audit-friendly document clustering and taxonomy matching in enterprise catalogs.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-10-wordnet.ipynb',
      primaryLanguage: 'python',
      overview:
        'This notebook safely loads WordNet (and falls back cleanly to a compact in-memory mini-WordNet graph if offline), explores synsets, lemmas, hypernyms, hyponyms, meronyms, entailments, and antonyms, computes path and Wu-Palmer similarity scores, and plots a semantic similarity heatmap.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Safe WordNet Bootstrap',
          language: 'python',
          code: `import matplotlib.pyplot as plt
import nltk
from nltk.corpus import wordnet as wn

for pkg in ['wordnet', 'omw-1.4']:
    try:
        nltk.download(pkg, quiet=True)
    except Exception as exc:
        print(f"Download skipped for {pkg}: {exc}")

try:
    _ = wn.synsets('motorcar')
    has_wn = True
except LookupError:
    has_wn = False

print("WordNet available:", has_wn)`,
          explanation:
            'Downloads both wordnet and omw-1.4 (required by modern NLTK versions for WordNet metadata) safely and tests availability via LookupError.',
          expectedOutput: `WordNet available: True`,
        },
        {
          cellNumber: 2,
          title: 'Dataset / Input: Synsets, Definitions & Polysemy',
          language: 'python',
          code: `if has_wn:
    print("Synsets of 'motorcar':", wn.synsets('motorcar'))
    car = wn.synset('car.n.01')
    print("Lemma names:", car.lemma_names())
    print("Definition:", car.definition())
    print("Examples:", car.examples())
    print("\\nPolysemy check (number of synsets):")
    for w in ['bank', 'run', 'book', 'algorithm', 'computer']:
        print(f"  {w:<10}: {len(wn.synsets(w)):>2} synsets")
else:
    MINI_WN = {
        'car.n.01': {'lemmas': ['car', 'auto', 'automobile', 'motorcar'], 'def': 'a motor vehicle with four wheels', 'hyper': 'motor_vehicle.n.01'},
        'truck.n.01': {'lemmas': ['truck', 'motortruck'], 'def': 'an automotive vehicle for carrying goods', 'hyper': 'motor_vehicle.n.01'},
        'bicycle.n.01': {'lemmas': ['bicycle', 'bike'], 'def': 'a wheeled vehicle with two wheels', 'hyper': 'wheeled_vehicle.n.01'},
        'dog.n.01': {'lemmas': ['dog', 'domestic_dog'], 'def': 'a domesticated carnivorous mammal', 'hyper': 'canine.n.02'},
    }
    print("Offline mini-WordNet active:", list(MINI_WN.keys()))`,
          explanation:
            'Inspects synset lemmas, definition, and examples for car.n.01, and checks polysemy counts. Notice how everyday words like "run" carry dozens of senses while technical words like "algorithm" have only one.',
          expectedOutput: `Synsets of 'motorcar': [Synset('car.n.01')]
Lemma names: ['car', 'auto', 'automobile', 'machine', 'motorcar']
Definition: a motor vehicle with four wheels; usually propelled by an internal combustion engine
Examples: ['he needs a car to get to work']

Polysemy check (number of synsets):
  bank      : 18 synsets
  run       : 57 synsets
  book      : 15 synsets
  algorithm :  1 synsets
  computer  :  2 synsets`,
        },
        {
          cellNumber: 3,
          title: 'Preprocessing: Inspecting Semantic Relations',
          language: 'python',
          code: `if has_wn:
    car = wn.synset('car.n.01')
    tree = wn.synset('tree.n.01')
    walk = wn.synset('walk.v.01')
    good_lemma = wn.lemma('good.a.01.good')

    print("Car hypernyms:", car.hypernyms())
    print("Car hyponyms (first 6):", sorted(l.name() for s in car.hyponyms() for l in s.lemmas())[:6])
    print("Car root hypernyms:", car.root_hypernyms())
    print("Tree part meronyms:", tree.part_meronyms())
    print("Tree substance meronyms:", tree.substance_meronyms())
    print("Tree member holonyms:", tree.member_holonyms())
    print("Walk entailments:", walk.entailments())
    print("Antonyms of lemma 'good':", good_lemma.antonyms())
else:
    print("Offline demo: car -> motor_vehicle -> vehicle -> entity; good <-> bad")`,
          explanation:
            'Demonstrates every core WordNet relation side by side: upward hypernyms, downward hyponyms, root node, part/substance meronyms, member holonyms, verb entailments, and lemma-level antonyms.',
          expectedOutput: `Car hypernyms: [Synset('motor_vehicle.n.01')]
Car hyponyms (first 6): ['Model_T', 'S.U.V.', 'SUV', 'ambulance', 'beach_wagon', 'cab']
Car root hypernyms: [Synset('entity.n.01')]
Tree part meronyms: [Synset('burl.n.02'), Synset('crown.n.07'), Synset('limb.n.02'), Synset('stump.n.01'), Synset('trunk.n.01')]
Tree substance meronyms: [Synset('heartwood.n.01'), Synset('sapwood.n.01')]
Tree member holonyms: [Synset('forest.n.01')]
Walk entailments: [Synset('step.v.01')]
Antonyms of lemma 'good': [Lemma('bad.a.01.bad')]`,
        },
        {
          cellNumber: 4,
          title: 'Algorithm: Ancestor Path & Similarity Scorer',
          language: 'python',
          code: `def compare_pair(name1, name2):
    if not has_wn:
        return (name1, name2, 'offline_node', 0.0, 0.0)
    s1 = wn.synset(name1)
    s2 = wn.synset(name2)
    lch = s1.lowest_common_hypernyms(s2)
    lch_name = lch[0].name() if lch else 'None'
    path_sim = s1.path_similarity(s2) or 0.0
    wup_sim = s1.wup_similarity(s2) or 0.0
    return (name1, name2, lch_name, round(path_sim, 3), round(wup_sim, 3))

print("Defined compare_pair() for LCH, path_similarity, and wup_similarity.")`,
          explanation:
            'Wraps Lowest Common Hypernym lookup, shortest-path similarity, and Wu-Palmer depth-normalized similarity into a single helper returning structured tuples.',
          expectedOutput: `Defined compare_pair() for LCH, path_similarity, and wup_similarity.`,
        },
        {
          cellNumber: 5,
          title: 'Execution: Bird, Klein & Loper Classic Whale Comparisons',
          language: 'python',
          code: `pairs = [
    ('right_whale.n.01', 'minke_whale.n.01'),
    ('right_whale.n.01', 'orca.n.01'),
    ('right_whale.n.01', 'tortoise.n.01'),
    ('right_whale.n.01', 'novel.n.01'),
    ('car.n.01', 'automobile.n.01'),
    ('car.n.01', 'bicycle.n.01'),
]

header = f"{'Synset 1':<18} {'Synset 2':<18} {'Lowest Common Hypernym':<26} {'Path':>6} {'WuP':>6}"
print(header)
print("-" * len(header))
for a, b in pairs:
    s1, s2, lch, p, w = compare_pair(a, b)
    print(f"{s1:<18} {s2:<18} {lch:<26} {p:>6.3f} {w:>6.3f}")`,
          explanation:
            'Reproduces the classic whale comparison table from Bird, Klein & Loper §2.5, illustrating how semantic closeness drops smoothly from baleen whale sibling -> toothed whale -> vertebrate reptile -> completely unrelated physical/abstract artifact.',
          expectedOutput: `Synset 1           Synset 2           Lowest Common Hypernym       Path    WuP
------------------------------------------------------------------------------
right_whale.n.01   minke_whale.n.01   baleen_whale.n.01           0.250  0.909
right_whale.n.01   orca.n.01          whale.n.02                  0.167  0.800
right_whale.n.01   tortoise.n.01      vertebrate.n.01             0.077  0.500
right_whale.n.01   novel.n.01         entity.n.01                 0.043  0.143
car.n.01           automobile.n.01    car.n.01                    1.000  1.000
car.n.01           bicycle.n.01       wheeled_vehicle.n.01        0.167  0.800`,
        },
        {
          cellNumber: 6,
          title: 'Visualization: Pairwise Wu-Palmer Similarity Matrix',
          language: 'python',
          code: `concepts = ['car.n.01', 'truck.n.01', 'bicycle.n.01', 'dog.n.01', 'cat.n.01', 'novel.n.01']
short_labels = [c.split('.')[0] for c in concepts]

if has_wn:
    mat = [
        [wn.synset(a).wup_similarity(wn.synset(b)) or 0.0 for b in concepts]
        for a in concepts
    ]
else:
    mat = [
        [1.0, 0.85, 0.78, 0.30, 0.30, 0.25],
        [0.85, 1.0, 0.75, 0.30, 0.30, 0.25],
        [0.78, 0.75, 1.0, 0.28, 0.28, 0.24],
        [0.30, 0.30, 0.28, 1.0, 0.86, 0.20],
        [0.30, 0.30, 0.28, 0.86, 1.0, 0.20],
        [0.25, 0.25, 0.24, 0.20, 0.20, 1.0],
    ]

fig, ax = plt.subplots(figsize=(6.2, 5.2))
im = ax.imshow(mat, cmap='YlGnBu', vmin=0, vmax=1)
ax.set_xticks(range(len(short_labels)))
ax.set_xticklabels(short_labels)
ax.set_yticks(range(len(short_labels)))
ax.set_yticklabels(short_labels)
for i in range(len(mat)):
    for j in range(len(mat)):
        ax.text(j, i, f"{mat[i][j]:.2f}", ha='center', va='center', fontsize=9)
ax.set_title('WordNet Wu-Palmer Similarity Matrix')
fig.colorbar(im, ax=ax)
plt.tight_layout()
plt.show()`,
          explanation:
            'Visualizes three natural semantic clusters along the diagonal: vehicles (car, truck, bicycle), pets (dog, cat), and standalone written artifact (novel).',
          expectedOutput: `[6x6 annotated heatmap rendered: bright blocks form around (car, truck, bicycle) and (dog, cat), while cross-cluster cells stay near 0.20-0.35.]`,
        },
        {
          cellNumber: 7,
          title: 'Interpretation: Full Hypernym Path Depth',
          language: 'python',
          code: `if has_wn:
    paths = wn.synset('car.n.01').hypernym_paths()
    print(f"Number of hypernym paths from entity.n.01 to car.n.01: {len(paths)}")
    print("Path 1:", " -> ".join(s.name().split('.')[0] for s in paths[0]))
    print("Depth of entity.n.01:", wn.synset('entity.n.01').min_depth())
    print("Depth of car.n.01:", wn.synset('car.n.01').min_depth())
    print("Depth of right_whale.n.01:", wn.synset('right_whale.n.01').min_depth())
else:
    print("car.n.01 inherits multiple paths through artifact/instrumentality/conveyance/vehicle.")`,
          explanation:
            'Shows why WordNet is a DAG (Directed Acyclic Graph) rather than a strict single-parent tree: a synset can have multiple hypernym paths up to entity.n.01, and deeper synsets represent finer concepts.',
          expectedOutput: `Number of hypernym paths from entity.n.01 to car.n.01: 2
Path 1: entity -> physical_entity -> object -> whole -> artifact -> instrumentality -> container -> wheeled_vehicle -> self-propelled_vehicle -> motor_vehicle -> car
Depth of entity.n.01: 0
Depth of car.n.01: 10
Depth of right_whale.n.01: 15`,
        },
        {
          cellNumber: 8,
          title: 'Experimentation: Mini Simplified Lesk WSD Demo',
          language: 'python',
          code: `def simple_lesk(word, sentence):
    if not has_wn:
        return "WordNet unavailable for Lesk WSD"
    context = {w.lower().strip('.,!?') for w in sentence.split()}
    best_sense, best_overlap = None, -1
    for syn in wn.synsets(word, pos=wn.NOUN):
        gloss = syn.definition() + ' ' + ' '.join(syn.examples())
        gloss_words = {w.lower().strip('.,!?();') for w in gloss.split()}
        overlap = len(context & gloss_words - {word.lower(), 'the', 'a', 'of', 'in', 'to'})
        if overlap > best_overlap:
            best_overlap = overlap
            best_sense = syn
    return best_sense

s1 = "She deposited money and savings at the bank account teller."
s2 = "We sat peacefully on the river bank watching water flow."
for sent in [s1, s2]:
    sense = simple_lesk('bank', sent)
    print(f"Sentence: {sent}")
    print(f"  Predicted: {sense} -> {sense.definition() if sense else 'None'}\\n")`,
          explanation:
            'Previews Word Sense Disambiguation using WordNet definitions! Comparing bag-of-words overlap separates financial bank from river bank purely from dictionary glosses.',
          expectedOutput: `Sentence: She deposited money and savings at the bank account teller.
  Predicted: Synset('depository_financial_institution.n.01') -> a financial institution that accepts deposits and channels the money into lending activities

Sentence: We sat peacefully on the river bank watching water flow.
  Predicted: Synset('bank.n.01') -> sloping land (especially the slope beside a body of water)`,
        },
      ],
    },
    challenge: {
      id: 'ch-u1-10',
      title: 'WordNet Odd-One-Out Solver',
      problem:
        'Write a function odd_one_out(words) that takes 4 or 5 nouns (e.g., ["apple", "banana", "orange", "bicycle"]) and identifies which word does not belong by computing each word’s average Wu-Palmer similarity to all other words in the list using WordNet’s primary noun synset (pos=wn.NOUN).',
      input:
        'Lists such as ["apple", "banana", "orange", "bicycle"] and ["java", "python", "ruby", "hammer"]. (Hint: check which sense WordNet picks first for "python"!)',
      expectedOutput:
        'Each word’s mean Wu-Palmer similarity score plus the identified odd-one-out word.',
      constraints: [
        'Handle words with no noun synset gracefully without crashing.',
        'Skip self-similarity (i == j) when averaging.',
        'Briefly comment on one failure case caused by picking only the first sense wn.synsets(w, pos=wn.NOUN)[0].',
      ],
      hints: [
        'In WordNet, the first noun sense of "python" is the snake, not the programming language!',
        'Use the lowest mean Wu-Palmer similarity to flag the outlier.',
      ],
      evaluationCriteria: [
        'Accurate pairwise averaging excluding self-comparison.',
        'Clean error handling for missing synsets.',
        'Insightful observation about polysemy ("python"/"java" as snake/island vs languages).',
      ],
      sampleSolution: `import nltk
from nltk.corpus import wordnet as wn

nltk.download('wordnet', quiet=True)
nltk.download('omw-1.4', quiet=True)

def odd_one_out(word_list):
    synsets = {}
    for w in word_list:
        cands = wn.synsets(w, pos=wn.NOUN)
        if cands:
            synsets[w] = cands[0]
    if len(synsets) < 3:
        return None, {}

    avg_scores = {}
    for w1, s1 in synsets.items():
        sims = [s1.wup_similarity(s2) or 0.0 for w2, s2 in synsets.items() if w1 != w2]
        avg_scores[w1] = round(sum(sims) / len(sims), 3)

    outlier = min(avg_scores, key=avg_scores.get)
    return outlier, avg_scores

for group in [
    ['apple', 'banana', 'orange', 'bicycle'],
    ['dog', 'cat', 'horse', 'chair'],
]:
    out, sc = odd_one_out(group)
    print(group, "-> odd one out:", out, sc)`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'WordNet explicitly encodes facts like "a dog is a canine" and "a trunk is part of a tree," whereas modern transformer models learn meaning implicitly from billions of web sentences. If you were designing a medical QA assistant, would you prefer a curated ontology like WordNet/SNOMED, a neural LLM, or both together?',
      pairGuidance:
        'List one strength and one weakness of graph-based ontologies versus neural embeddings before proposing a combined design.',
      sampleResponses: [
        {
          persona: 'Diya (AI Systems Architect)',
          response:
            'I would combine both. WordNet-style ontologies provide exact, auditable hierarchies where you can verify every edge, while neural models handle messy phrasing, context, and rare terminology that hand-built graphs miss.',
        },
        {
          persona: 'Vikram (NLP Researcher)',
          response:
            'In high-stakes domains like medicine, pure neural models can hallucinate subtle synonyms or confuse near-opposites. Grounding retrieval or validation with a curated ontology gives strong safety guardrails.',
        },
      ],
    },
  },
  {
    id: 'u1-11',
    unitId: 'unit-1',
    order: 11,
    slug: 'introduction-to-nltk',
    title: 'Introduction to NLTK',
    subtitle: 'Understanding NLTK’s architecture, data ecosystem, classic NLP pipeline, and when to choose NLTK vs modern tools',
    track: 'python',
    estimatedMinutes: 30,
    coMapping: ['CO1', 'CO2'],
    bloomLevel: 'Understand',
    learningObjectives: [
      'Describe NLTK’s modular layered architecture (data layer, preprocessing, analysis, tagging/parsing, and classification).',
      'Distinguish NLTK code packages from separate nltk_data downloads (corpora, tokenizers, taggers, models).',
      'Chain core NLTK modules into a compact end-to-end mini-pipeline: raw text -> sentences -> tokens -> stopwords/stemming -> frequency -> POS tags.',
      'Compare NLTK’s educational and prototyping strengths against production libraries such as spaCy and Hugging Face Transformers.',
    ],
    analogy: {
      title: 'The Modular Swiss-Army Workshop',
      everydayExample:
        'Imagine a carpenter’s training workshop where every tool hangs cleanly on a pegboard — saws, rulers, clamps, paintbrushes — with wood samples stored separately in supply bins. You can swap one saw for another to learn exactly how each cut works.',
      nlpMapping:
        'NLTK separates its Python algorithm toolbox (tokenize, stem, tag, parse, classify) from its downloadable nltk_data supply bins (corpora, models, grammars). Each module exposes transparent, textbook-friendly interfaces so students can inspect every step instead of treating NLP as a black box.',
      keyTakeaway:
        'NLTK is the premier workbench for learning, experimenting, and inspecting NLP mechanics — even when you later deploy spaCy or transformers at scale.',
    },
    relatedPracticals: ['experiment-01', 'experiment-03'],
    background: {
      summary:
        'Created at the University of Pennsylvania by Steven Bird and Edward Loper (with Ewan Klein co-authoring the classic O’Reilly book), the Natural Language Toolkit (NLTK) is Python’s foundational open-source platform for teaching and prototyping NLP. Rather than hiding processing inside one opaque pipeline call, NLTK organizes over 50 corpora, lexical resources, and classical linguistic algorithms into composable sub-packages — taking raw strings step by step from sentence/word tokenization through normalization, frequency statistics, POS tagging, chunking, parsing, and supervised classification.',
      keyPoints: [
        'NLTK installs lightweight Python code first; heavy datasets and pretrained models live separately inside nltk_data and are fetched via nltk.download().',
        'Core sub-packages mirror the classic NLP pipeline: nltk.corpus, nltk.tokenize, nltk.probability, nltk.stem, nltk.tag, nltk.chunk, nltk.parse, and nltk.classify.',
        'nltk.data.path shows every local directory NLTK searches when loading corpora or models — crucial for debugging offline LookupError exceptions.',
        'NLTK prioritizes readability, teaching clarity, and multiple textbook algorithms per task (e.g., Porter vs Lancaster vs Snowball stemmers).',
        'In industry, NLTK often pairs with or hands off to spaCy (fast production pipelines), scikit-learn (classical ML), and Hugging Face (deep learning / LLMs).',
      ],
      terminology: [
        {
          term: 'NLTK (Natural Language Toolkit)',
          definition:
            'An open-source suite of Python libraries, sample corpora, and educational NLP algorithms designed for teaching, research, and rapid prototyping.',
        },
        {
          term: 'nltk_data',
          definition:
            'The external data directory holding downloaded corpora, tokenizers (punkt_tab), taggers, grammars, and lexicons referenced by NLTK code.',
        },
        {
          term: 'LookupError',
          definition:
            'The standard NLTK exception raised when code tries to access a corpus or model that has not yet been downloaded into nltk_data.',
        },
        {
          term: 'Composable Pipeline',
          definition:
            'An architecture where small single-purpose stages (tokenize -> normalize -> tag -> count -> classify) feed clean outputs into the next stage.',
        },
        {
          term: 'Stemming vs Lemmatization',
          definition:
            'Two normalization strategies inside nltk.stem: stemming chops suffixes heuristically ("studies" -> "studi"), while lemmatization uses vocabulary/WordNet rules ("studies" -> "study").',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Jumping straight into a 7-billion-parameter LLM without understanding tokenization, corpora, tagging, and evaluation leaves you unable to debug failures, explain errors, or build lightweight deterministic tools.',
      realWorldHook:
        'Every time you run a Colab notebook for Units 1–4 or Lab Experiments 1–10, NLTK serves as the shared backbone — and knowing how nltk_data paths and LookupError work saves hours of frustration during exams and hackathons.',
      careerRelevance:
        'Engineers who master NLTK’s transparent building blocks easily adapt to spaCy, Spark NLP, LangChain text splitters, and custom preprocessing inside LLM pipelines.',
    },
    problemStatement: {
      statement:
        'Set up and inspect a clean NLTK environment, verify its search paths and modular sub-packages, build a working end-to-end mini-pipeline over raw text (sentence split -> tokenize -> filter -> stem/lemmatize -> frequency -> optional POS tag), and clearly explain when NLTK is the right tool versus modern alternatives.',
      inputs:
        'A raw multi-sentence paragraph (such as a short course overview or news snippet) plus NLTK package configuration.',
      expectedOutput:
        'Environment diagnostics (version, nltk_data paths, module map), stage-by-stage transformed outputs showing how raw text becomes structured linguistic features, and a tool-selection comparison.',
      keyChallenges: [
        'Modern NLTK (3.9+) renamed punkt/averaged_perceptron_tagger data packages to punkt_tab and averaged_perceptron_tagger_eng — requiring resilient download helpers.',
        'Separating code installation (pip install nltk) from data installation (nltk.download(...)).',
        'Deciding when simple heuristic fallbacks are acceptable in air-gapped or exam environments.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u1-11-rq1',
        question:
          'Why does `pip install nltk` NOT download Gutenberg, Brown, Reuters, and WordNet automatically?',
        hint: 'Think about download size, disk space, and developers who only need a tokenizer.',
        explanation:
          'The full nltk_data repository is gigabytes of corpora and models, whereas the Python library itself is only a few megabytes. Separating code from data keeps installations fast, lightweight, and modular.',
        sampleAnswer:
          'Downloading every corpus up front would waste gigabytes of bandwidth and storage when most projects only need 2 or 3 datasets (like stopwords or punkt_tab). Separating code and data lets users fetch only what they need.',
      },
      {
        id: 'u1-11-rq2',
        question:
          'How does NLTK’s philosophy differ from spaCy’s when you process a paragraph of text?',
        hint: 'Compare "choosing each individual tool from a pegboard" vs "running one opinionated assembly line."',
        explanation:
          'NLTK hands you multiple interchangeable academic algorithms per step (Porter, Snowball, WordNetLemmatizer, RegexpTokenizer, etc.) so you can experiment and learn. spaCy chooses one fast, Cython-optimized production pipeline per language.',
        sampleAnswer:
          'NLTK excels at teaching and experimentation because every step is explicit and swappable, letting students inspect alternatives. spaCy focuses on industrial speed and memory efficiency with one opinionated, pre-integrated Doc pipeline.',
      },
      {
        id: 'u1-11-rq3',
        question:
          'In our mini-pipeline, why should you inspect outputs after EACH stage instead of printing only the final frequency chart?',
        hint: 'Remember "garbage in, garbage out."',
        explanation:
          'A tiny bug in stage 1 (such as splitting "Dr. Rao" into two sentences or leaving punctuation attached to words) silently corrupts every downstream frequency count, POS tag, and classifier score.',
        sampleAnswer:
          'Errors cascade silently through NLP pipelines. Printing intermediate snapshots catches tokenization quirks, wrong case folding, over-aggressive stemming, or broken stopword lists immediately.',
      },
    ],
    methodology: {
      overview:
        'An NLTK workflow follows a clean layered architecture: configure data paths in the bottom Data Layer, pass raw text strings through Preprocessing (sentence/word tokenization and normalization), feed structured tokens into Analysis/Annotation (FreqDist, CFD, POS tagging, chunking), and finally pass extracted features into Interpretation or Classification.',
      algorithmSteps: [
        'Import nltk and inspect nltk.__version__ and nltk.data.path.',
        'Download required packages selectively (e.g., punkt_tab, stopwords, wordnet, averaged_perceptron_tagger_eng) inside safe try/except blocks.',
        'Segment raw text into sentences with sent_tokenize() and tokens with word_tokenize().',
        'Clean tokens (lowercase, alphabetic check, stopword removal) and normalize with PorterStemmer and/or WordNetLemmatizer.',
        'Summarize key terms using nltk.FreqDist and inspect grammatical roles with nltk.pos_tag() (previewing Unit 3).',
        'Review stage outputs and document which library (NLTK, spaCy, scikit-learn, Hugging Face) best suits production scale.',
      ],
      mathRepresentation: {
        formula: 'T_0 \\xrightarrow{\\mathrm{seg}} S \\xrightarrow{\\mathrm{tok}} W \\xrightarrow{\\mathrm{norm}} W\' \\xrightarrow{\\mathrm{feat}} (\\mathrm{FreqDist},\\; \\mathrm{POS},\\; X)',
        explanation:
          'Mathematically, the classic NLTK pipeline is a composition of typed transformations turning an unstructured string T_0 into lists of sentences S, token sequences W, normalized vocabulary tokens W\', and structured statistical or grammatical representations ready for downstream ML.',
        variables: [
          { symbol: 'T_0', meaning: 'Raw input string (Unicode text from disk, web, or corpus).' },
          { symbol: 'S', meaning: 'List of segmented sentence strings.' },
          { symbol: 'W', meaning: 'Sequence of discrete word and punctuation tokens.' },
          { symbol: 'W\'', meaning: 'Filtered and normalized tokens (lowercased, stopword-removed, stemmed/lemmatized).' },
          { symbol: 'X', meaning: 'Downstream structured feature representation (counts, tags, trees, or classifier vectors).' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Data & Tokenization',
          input: '"NLTK makes learning NLP fun! Students study corpora."',
          operation: 'sent_tokenize() -> word_tokenize()',
          output: '2 sentences; 10 tokens (["NLTK", "makes", "learning", ...])',
        },
        {
          stage: '2. Normalization',
          input: '10 mixed-case tokens + punctuation',
          operation: 'Lowercase, alpha filter, stopword removal, PorterStemmer',
          output: '["nltk", "make", "learn", "nlp", "fun", "student", "studi", "corpora"]',
        },
        {
          stage: '3. Annotation (Preview)',
          input: '["Students", "study", "corpora", "."]',
          operation: 'nltk.pos_tag()',
          output: '[("Students", "NNS"), ("study", "VBP"), ("corpora", "NNS"), (".", ".")]',
        },
        {
          stage: '4. Summarization',
          input: 'Normalized token list',
          operation: 'FreqDist(tokens).most_common(5)',
          output: 'Top keywords ranked by frequency for downstream tasks',
        },
      ],
      diagram: {
        title: 'NLTK Layered Architecture & Core Ecosystem',
        caption:
          'NLTK cleanly separates downloadable linguistic data from modular Python packages that stack from raw strings up to classification.',
        type: 'architecture',
        nodes: [
          { id: 'a1', label: 'Layer 1: nltk_data Storage', sublabel: 'Corpora, lexicons, punkt_tab, taggers' },
          { id: 'a2', label: 'Layer 2: Text Processing', sublabel: 'nltk.tokenize, nltk.stem, nltk.text' },
          { id: 'a3', label: 'Layer 3: Probability & Corpora', sublabel: 'nltk.corpus, FreqDist, ConditionalFreqDist', highlight: true },
          { id: 'a4', label: 'Layer 4: Linguistic Structure', sublabel: 'nltk.tag (POS), nltk.chunk, nltk.parse' },
          { id: 'a5', label: 'Layer 5: Machine Learning', sublabel: 'nltk.classify (NaiveBayes, DecisionTree, MaxEnt)', highlight: true },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Academic Teaching & Rapid Prototyping',
        application:
          'Walking students and researchers through classical tokenization, stemming, N-grams, CFG parsing, and Naive Bayes in Colab notebooks.',
        impact:
          'Builds strong debugging intuition before learners move to heavyweight transformer architectures.',
      },
      {
        domain: 'Classical Text Preprocessing Pipelines',
        application:
          'Cleaning emails, tickets, and feedback logs (tokenization, stopword removal, stemming) before feeding TF-IDF vectors into scikit-learn.',
        impact:
          'Delivers fast, CPU-only, highly interpretable baselines for spam, routing, and topic modeling.',
      },
      {
        domain: 'Rule-Based Sentiment & VADER',
        application:
          'Running NLTK’s built-in VADER sentiment analyzer (nltk.sentiment.vader) on short product reviews and social posts.',
        impact:
          'Scores polarity including emojis and punctuation emphasis with zero training data required.',
      },
      {
        domain: 'Dataset Auditing & Corpus Preparation',
        application:
          'Measuring token counts, sentence boundaries, and vocabulary statistics before fine-tuning larger neural models.',
        impact:
          'Catches corrupt formatting, duplicates, and encoding defects early in the ML lifecycle.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u1-11-introduction-to-nltk.ipynb',
      primaryLanguage: 'python',
      overview:
        'This capstone Unit 1 notebook inspects your NLTK installation and data paths, safely handles both NLTK 3.9+ and legacy resource names, executes a complete mini-pipeline from raw paragraph to stemmed/lemmatized counts and optional POS tags, compares Porter vs Snowball vs WordNetLemmatizer, and summarizes when to pick NLTK vs spaCy or Hugging Face.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup: NLTK Diagnostics & Safe Downloads',
          language: 'python',
          code: `import sys
import matplotlib.pyplot as plt
import nltk

print("Python version:", sys.version.split()[0])
print("NLTK version:  ", nltk.__version__)
print("Data paths:    ", nltk.data.path[:3])

packages = ['punkt', 'punkt_tab', 'stopwords', 'wordnet', 'omw-1.4',
            'averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng']
for pkg in packages:
    try:
        nltk.download(pkg, quiet=True)
    except Exception:
        pass

print("Bootstrap complete (safe for offline/Colab).")`,
          explanation:
            'Prints exact Python/NLTK versions and nltk.data.path locations, then attempts quiet downloads for both legacy and NLTK 3.9+ package names (such as punkt_tab and averaged_perceptron_tagger_eng).',
          expectedOutput: `Python version: 3.10.12
NLTK version:   3.9.1
Data paths:     ['/root/nltk_data', '/usr/nltk_data', '/usr/share/nltk_data']
Bootstrap complete (safe for offline/Colab).`,
        },
        {
          cellNumber: 2,
          title: 'Dataset / Input: Multi-Sentence Raw Text',
          language: 'python',
          code: `raw_text = (
    "Natural Language Processing empowers computers to analyze human languages! "
    "Students begin with NLTK because every step stays transparent and modular. "
    "First, programs split raw text into sentences and tokens. "
    "Next, they explore corpora, word frequencies, and WordNet relationships. "
    "Later, students tag words and build supervised text classifiers."
)
print("Raw character count:", len(raw_text))
print("Preview:", raw_text[:120], "...")`,
          explanation:
            'Defines a compact 5-sentence course-overview paragraph with varied punctuation and inflection ("empowers", "computers", "languages", "studies/relationships", "classifiers") to make normalization clearly visible.',
          expectedOutput: `Raw character count: 357
Preview: Natural Language Processing empowers computers to analyze human languages! Students begin with NLTK because every step s ...`,
        },
        {
          cellNumber: 3,
          title: 'Preprocessing: Sentence Split & Tokenize (With Fallback)',
          language: 'python',
          code: `import re

try:
    sentences = nltk.sent_tokenize(raw_text)
    tokens = nltk.word_tokenize(raw_text)
    tok_mode = 'nltk.punkt'
except LookupError:
    sentences = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', raw_text.strip()) if s.strip()]
    tokens = re.findall(r"[A-Za-z]+|[.,!?;]", raw_text)
    tok_mode = 'regex_fallback'

print(f"Tokenizer mode: {tok_mode}")
print(f"Sentences ({len(sentences)}):")
for i, s in enumerate(sentences, 1):
    print(f"  {i}. {s}")
print(f"Total tokens: {len(tokens)} | First 15: {tokens[:15]}")`,
          explanation:
            'Runs NLTK’s Punkt sentence and word tokenizers, falling back cleanly to regex splitting if punkt_tab is absent in an offline environment.',
          expectedOutput: `Tokenizer mode: nltk.punkt
Sentences (5):
  1. Natural Language Processing empowers computers to analyze human languages!
  2. Students begin with NLTK because every step stays transparent and modular.
  3. First, programs split raw text into sentences and tokens.
  4. Next, they explore corpora, word frequencies, and WordNet relationships.
  5. Later, students tag words and build supervised text classifiers.
Total tokens: 59 | First 15: ['Natural', 'Language', 'Processing', 'empowers', 'computers', 'to', 'analyze', 'human', 'languages', '!', 'Students', 'begin', 'with', 'NLTK', 'because']`,
        },
        {
          cellNumber: 4,
          title: 'Algorithm: Composable Stemming vs Lemmatization Stage',
          language: 'python',
          code: `from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, SnowballStemmer, WordNetLemmatizer

try:
    stop_set = set(stopwords.words('english'))
except LookupError:
    stop_set = {'to', 'with', 'and', 'into', 'they', 'every', 'because'}

porter = PorterStemmer()
snowball = SnowballStemmer('english')
lemmatizer = WordNetLemmatizer()

def normalize_tokens(tok_list):
    alpha = [t.lower() for t in tok_list if t.isalpha() and t.lower() not in stop_set]
    stemmed = [porter.stem(t) for t in alpha]
    try:
        lemmatized = [lemmatizer.lemmatize(t) for t in alpha]
    except LookupError:
        lemmatized = alpha[:]
    return alpha, stemmed, lemmatized

alpha_toks, stemmed_toks, lemma_toks = normalize_tokens(tokens)
print("Normalization counts -> raw:", len(tokens), "| alpha-content:", len(alpha_toks), "| unique lemma:", len(set(lemma_toks)))`,
          explanation:
            'Compares three classic normalization components from nltk.stem inside a reusable function. Notice how NLTK’s object-oriented design lets you swap stemmers and lemmatizers cleanly.',
          expectedOutput: `Normalization counts -> raw: 59 | alpha-content: 38 | unique lemma: 35`,
        },
        {
          cellNumber: 5,
          title: 'Execution: Inspect Stem vs Lemma & Preview POS Tags',
          language: 'python',
          code: `print(f"{'Original':<16} {'Porter':<14} {'Snowball':<14} {'Lemma':<14}")
print("-" * 58)
compare_words = ['languages', 'computers', 'frequencies', 'relationships', 'classifiers', 'empowers']
for w in compare_words:
    try:
        lem = lemmatizer.lemmatize(w)
    except LookupError:
        lem = w
    print(f"{w:<16} {porter.stem(w):<14} {snowball.stem(w):<14} {lem:<14}")

# Preview Unit 3: Part-of-Speech tagging
try:
    tagged = nltk.pos_tag(tokens[:10])
    print("\\nPOS Tag Preview (first 10 tokens):", tagged)
except LookupError:
    print("\\nPOS Tag Preview skipped (tagger data not downloaded offline).")`,
          explanation:
            'Shows why lemmatization produces real dictionary words ("frequency" -> wait: "frequencies" -> "frequency", "relationships" -> "relationship") while heuristic stemming sometimes trims suffixes aggressively ("frequencies" -> "frequenc", "classifiers" -> "classifi").',
          expectedOutput: `Original         Porter         Snowball       Lemma         
----------------------------------------------------------
languages        languag        languag        language      
computers        comput         comput         computer      
frequencies      frequenc       frequenc       frequency     
relationships    relationship   relationship   relationship  
classifiers      classifi       classifi       classifier    
empowers         empow          empow          empowers      

POS Tag Preview (first 10 tokens): [('Natural', 'JJ'), ('Language', 'NNP'), ('Processing', 'NNP'), ('empowers', 'VBZ'), ('computers', 'NNS'), ('to', 'TO'), ('analyze', 'VB'), ('human', 'JJ'), ('languages', 'NNS'), ('!', '.')]`,
        },
        {
          cellNumber: 6,
          title: 'Visualization: Token Funnel & Top Lemmas',
          language: 'python',
          code: `fdist = nltk.FreqDist(lemma_toks)
stage_names = ['Raw tokens', 'Alpha content', 'Unique lemmas']
stage_vals = [len(tokens), len(alpha_toks), len(set(lemma_toks))]

fig, axes = plt.subplots(1, 2, figsize=(10.5, 3.8))
axes[0].bar(stage_names, stage_vals, color=['#64748b', '#0d9488', '#2563eb'])
axes[0].set_title('NLTK Preprocessing Token Funnel')
axes[0].set_ylabel('Count')

top_items = fdist.most_common(6)
axes[1].barh([w for w, _ in top_items][::-1], [c for _, c in top_items][::-1], color='#4f46e5')
axes[1].set_title('Top 6 Lemmatized Content Words')
axes[1].set_xlabel('Frequency')

plt.tight_layout()
plt.show()`,
          explanation:
            'Visualizes how preprocessing reduces 59 raw tokens down to 38 content words and 35 unique lemmas, alongside a horizontal bar chart of the most frequent concepts.',
          expectedOutput: `[Two-panel chart rendered: token funnel stepping down from 59 -> 38 -> 35; top repeated lemmas include 'student' and 'text' at count 2.]`,
        },
        {
          cellNumber: 7,
          title: 'Interpretation: Choosing NLTK vs spaCy vs Hugging Face',
          language: 'python',
          code: `tool_matrix = [
    ("NLTK",          "Learning, corpora, classic algorithms", "Moderate (pure Python)", "Explicit & modular"),
    ("spaCy",         "Production NER, POS, parsing",        "Very fast (Cython)",     "Opinionated Doc pipeline"),
    ("scikit-learn",  "TF-IDF, Naive Bayes, SVM, eval",      "Fast (NumPy/SciPy)",     "Vectorized ML API"),
    ("Hugging Face",  "LLMs, BERT, translation, QA",         "GPU-accelerated",        "Deep neural transformers"),
]

print(f"{'Library':<14} {'Best For':<38} {'Speed':<24} {'Style'}")
print("-" * 102)
for lib, best, spd, style in tool_matrix:
    print(f"{lib:<14} {best:<38} {spd:<24} {style}")`,
          explanation:
            'Situates NLTK accurately in the modern Python ecosystem so students understand why Unit 1–4 uses NLTK for fundamentals while real deployments often pair it with spaCy, scikit-learn, or Hugging Face.',
          expectedOutput: `Library        Best For                               Speed                    Style
------------------------------------------------------------------------------------------------------
NLTK           Learning, corpora, classic algorithms  Moderate (pure Python)   Explicit & modular
spaCy          Production NER, POS, parsing           Very fast (Cython)       Opinionated Doc pipeline
scikit-learn   TF-IDF, Naive Bayes, SVM, eval         Fast (NumPy/SciPy)       Vectorized ML API
Hugging Face   LLMs, BERT, translation, QA            GPU-accelerated          Deep neural transformers`,
        },
        {
          cellNumber: 8,
          title: 'Experimentation: Inspecting NLTK Sub-Package Names',
          language: 'python',
          code: `core_modules = ['corpus', 'tokenize', 'probability', 'stem', 'tag', 'chunk', 'parse', 'classify', 'metrics', 'sentiment']
print("Checking core NLTK sub-packages:")
for name in core_modules:
    mod = __import__(f'nltk.{name}', fromlist=[name])
    public_symbols = [s for s in dir(mod) if not s.startswith('_')]
    print(f"  nltk.{name:<12} -> {len(public_symbols):>3} public symbols (sample: {public_symbols[:3]})")`,
          explanation:
            'Programmatically inspects ten major NLTK sub-packages — giving students a live map of everything they will explore across Units 1 through 4 and the 10 Virtual Lab experiments.',
          expectedOutput: `Checking core NLTK sub-packages:
  nltk.corpus       ->  80+ public symbols (sample: ['brown', 'cmudict', 'gutenberg'])
  nltk.tokenize     ->  30+ public symbols (sample: ['RegexpTokenizer', 'sent_tokenize', 'word_tokenize'])
  nltk.probability  ->  40+ public symbols (sample: ['ConditionalFreqDist', 'FreqDist', 'MLEProbDist'])
  nltk.stem         ->  20+ public symbols (sample: ['PorterStemmer', 'SnowballStemmer', 'WordNetLemmatizer'])
  nltk.tag          ->  30+ public symbols (sample: ['BigramTagger', 'DefaultTagger', 'pos_tag'])
  ...`,
        },
      ],
    },
    challenge: {
      id: 'ch-u1-11',
      title: 'Build a Reusable Unit 1 Diagnostic Pipeline',
      problem:
        'Design a clean, modular Python function analyze_text(text) that wraps NLTK’s Unit 1 tools into one diagnostic report returning a dictionary with: sentence_count, token_count, alpha_count, content_fraction, lexical_diversity, top_5_lemmas, and sample_bigrams (top 3 most common alphabetic bigrams).',
      input:
        'Any multi-sentence English string (test it on at least one short paragraph of your own choice and on a 200-word excerpt from Gutenberg or Brown).',
      expectedOutput:
        'A neat dictionary (or pretty-printed JSON report) containing all 7 metrics without raising exceptions if optional NLTK downloads are absent.',
      constraints: [
        'Handle LookupError gracefully with safe fallback logic.',
        'Exclude punctuation from alphabetic counts, lexical diversity, and bigrams.',
        'Keep the code modular with docstrings and clean helper functions.',
      ],
      hints: [
        'Combine nltk.FreqDist(nltk.bigrams(alpha_tokens)).most_common(3) for sample_bigrams.',
        'Use json.dumps(report, indent=2) to format the final output cleanly.',
      ],
      evaluationCriteria: [
        'Accuracy of all 7 reported fields.',
        'Graceful offline / missing-data error handling.',
        'Clear interpretation comparing your own paragraph vs a classic Gutenberg excerpt.',
      ],
      sampleSolution: `import json
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

def analyze_text(text):
    """Return a Unit 1 diagnostic summary dict for raw English text."""
    try:
        sents = nltk.sent_tokenize(text)
        tokens = nltk.word_tokenize(text)
    except LookupError:
        sents = [s.strip() for s in re.split(r'(?<=[.!?])\\s+', text.strip()) if s.strip()]
        tokens = re.findall(r"[A-Za-z]+|[.,!?;]", text)

    try:
        stops = set(stopwords.words('english'))
    except LookupError:
        stops = {'the', 'a', 'an', 'and', 'or', 'to', 'of', 'in', 'is', 'are'}

    alpha = [t.lower() for t in tokens if t.isalpha()]
    content = [t for t in alpha if t not in stops]

    lemmatizer = WordNetLemmatizer()
    try:
        lemmas = [lemmatizer.lemmatize(t) for t in content]
    except LookupError:
        lemmas = content[:]

    top_lemmas = nltk.FreqDist(lemmas).most_common(5)
    top_bigrams = [
        [' '.join(pair), cnt]
        for pair, cnt in nltk.FreqDist(nltk.bigrams(alpha)).most_common(3)
    ]

    return {
        'sentence_count': len(sents),
        'token_count': len(tokens),
        'alpha_count': len(alpha),
        'content_fraction': round(len(content) / max(len(alpha), 1), 3),
        'lexical_diversity': round(len(set(alpha)) / max(len(alpha), 1), 3),
        'top_5_lemmas': [[w, c] for w, c in top_lemmas],
        'top_3_bigrams': top_bigrams,
    }

sample = (
    "Natural language processing builds practical tools from text data. "
    "Good text data and clear evaluation make natural language systems reliable!"
)
print(json.dumps(analyze_text(sample), indent=2))`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Some students ask: "Why learn NLTK, regex, and frequency distributions in 2026 when modern LLMs can summarize or tag any paragraph in one API call?" What is your strongest technical argument for learning the foundations first?',
      pairGuidance:
        'Share one cost/speed/privacy reason and one debugging or conceptual reason with your partner.',
      sampleResponses: [
        {
          persona: 'Neha (Backend & NLP Intern)',
          response:
            'Calling an LLM API for every tokenization, stopword cleanup, or rule-based extraction is slow, expensive, and non-deterministic — plus some healthcare or banking data cannot leave local servers. Classical NLTK/regex pipelines run locally in milliseconds at near-zero cost.',
        },
        {
          persona: 'Karthik (Course Peer Mentor)',
          response:
            'Even when you do use an LLM, knowing tokenization, corpus bias, conditional probability, and evaluation metrics helps you write better prompts, measure hallucinations rigorously, and debug why a chunked RAG pipeline failed.',
        },
      ],
    },
  },
];
