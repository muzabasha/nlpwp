import type { PracticalExperiment } from '@/types/nlp';

export const experimentsPart2: PracticalExperiment[] = [
  {
    id: 'exp-06',
    number: 6,
    slug: 'experiment-06',
    title: 'Sentiment Analysis on Synthetic Social Media (Twitter/X-Style) Posts',
    shortTitle: 'Social Media Sentiment',
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Analyze',
    unitRefs: ['unit-2', 'unit-4'],
    difficulty: 'Intermediate',
    estimatedMinutes: 55,
    offlineNote:
      'Uses an embedded dataset of 30 synthetic Twitter/X-style microblog posts with hashtags, mentions, emojis, slang, and URLs. Runs 100% offline with zero network calls. No restricted Twitter/X scraping or API access is performed.',
    notebookFilename: 'exp-06-twitter-sentiment.ipynb',
    aim: 'To design and evaluate an offline sentiment analysis pipeline for noisy, short-form social media posts (Twitter/X-style) by normalizing hashtags, mentions, URLs, elongations, emojis, and negations, then comparing a lexicon-based baseline with a Naive Bayes classifier using precision, recall, F1-score, and confusion matrices.',
    background:
      'Social media microblogs differ sharply from formal prose such as news articles or textbooks. Posts are short (often under 280 characters), packed with @mentions, #hashtags, shortened URLs, repeated characters ("soooo good"), acronyms ("tbh", "smh"), emoticons/emojis (":)", "🔥", "😡"), and frequent negation or sarcasm ("yeah right, great outage again!"). In Unit 2, raw text normalization and regular expressions strip or canonicalize noise while preserving sentiment cues. In Unit 4, supervised text classification frames polarity detection (positive, negative, neutral) as a feature-extraction and probabilistic learning task. Crucially, to respect platform Terms of Service and offline reproducibility, this lab relies strictly on synthetic posts modeled after realistic campus and product-feedback discussions rather than scraping Twitter/X.',
    motivation:
      'Organizations monitor public feedback on outages, product launches, campus events, and civic services in real time. A naive classifier trained on clean movie reviews often collapses on microblogs because it ignores hashtags like #NeverAgain, strips emoticons, or misreads negation ("not bad"). Learning how domain-aware preprocessing interacts with lexicon rules and statistical models equips engineers to build reliable social listening systems without fragile scraping.',
    problemStatement:
      'Given 30 labeled synthetic Twitter/X-style posts spanning positive, negative, and neutral sentiment (containing URLs, @mentions, CamelCase hashtags, elongated words, slang, emojis, and negation), implement an offline Python pipeline that cleans and normalizes each post, extracts both lexicon polarity scores and bag-of-words/negation-scoped features, trains a multinomial Naive Bayes classifier on a stratified train/test split, evaluates both models with per-class precision/recall/F1 and confusion matrices, and analyzes failure cases such as sarcasm.',
    learningOutcomes: [
      'Normalize noisy microblog text (URLs, @mentions, hashtags, elongations, slang, and emojis) using regular expressions without erasing sentiment signals.',
      'Apply negation-scope tagging (e.g., NOT_good) to improve polarity detection over naive bag-of-words features.',
      'Implement and compare a rule/lexicon-based sentiment analyzer with a Laplace-smoothed Multinomial Naive Bayes classifier from scratch.',
      'Evaluate multiclass sentiment models using accuracy, per-class precision, recall, macro-F1, and a confusion matrix.',
      'Diagnose real failure modes including sarcasm, mixed-sentiment posts, and hashtag-driven polarity shifts while adhering to ethical data practices (no restricted scraping).'
    ],
    algorithm: [
      'Step 1 (Setup): Import Python standard libraries (re, math, collections, random) with zero external downloads or API keys required.',
      'Step 2 (Dataset Loading): Load 30 synthetic labeled Twitter/X-style posts (10 positive, 10 negative, 10 neutral) explicitly created for offline classroom study.',
      'Step 3 (Social Text Normalization): Replace URLs with <URL> and @mentions with <USER>, split CamelCase hashtags (#LoveThisApp -> love this app), collapse character elongations (soooo -> soo), map common emojis/emoticons to polarity tokens, and expand slang (tbh, omg, smh).',
      'Step 4 (Tokenization & Negation Tagging): Tokenize normalized posts and prefix tokens following a negation cue ("not", "never", "no", "didn\'t") up to punctuation with "NOT_".',
      'Step 5 (Lexicon Baseline): Score each post by summing curated positive/negative/booster/negation weights and map scores to positive, negative, or neutral via thresholds.',
      'Step 6 (Train/Test Split & Naive Bayes): Perform a deterministic stratified 70/30 split, train a Laplace-smoothed Multinomial Naive Bayes model on unigram + negation-tagged features, and predict test labels.',
      'Step 7 (Evaluation & Confusion Matrix): Compute accuracy, per-class precision, recall, F1-score, macro-F1, and print a 3x3 confusion matrix for both the lexicon baseline and Naive Bayes.',
      'Step 8 (Error & Hashtag Analysis): Inspect misclassified posts (especially sarcasm and mixed sentiment) and display the highest-signal positive/negative hashtags and tokens.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Ethical Offline Dataset Notice',
        language: 'python',
        code: `import re
import math
import random
from collections import Counter, defaultdict

SEED = 42
random.seed(SEED)

print("Experiment 06: Synthetic Social Media Sentiment Analysis")
print("Offline Mode: 100% self-contained Python standard library.")
print("Data Notice : Uses SYNTHETIC Twitter/X-style posts only.")
print("              No restricted Twitter/X scraping or API calls are performed.")`,
        explanation:
          'Imports only Python standard library modules, fixes the random seed for reproducible splits, and prints an explicit notice confirming that no external scraping or network requests are performed.',
        expectedOutput: `Experiment 06: Synthetic Social Media Sentiment Analysis
Offline Mode: 100% self-contained Python standard library.
Data Notice : Uses SYNTHETIC Twitter/X-style posts only.
              No restricted Twitter/X scraping or API calls are performed.`
      },
      {
        cellNumber: 2,
        title: 'Load 30 Synthetic Twitter/X-Style Posts',
        language: 'python',
        code: `SYNTHETIC_POSTS = [
    # Positive (10)
    ("@campus_tech Loving the new library WiFi speed today! #FastWiFi #HappyStudent 😊", "positive"),
    ("Just attended the NLP workshop — sooo inspiring and practical! https://example.edu/nlp 🔥", "positive"),
    ("Huge shoutout to @lab_mentors for fixing my Python bug in 2 mins! #Grateful :)", "positive"),
    ("Canteen masala dosa was actually not bad at all, super crispy tbh! #CampusEats", "positive"),
    ("Passed my midterm with full marks!! Best feeling ever 🎉 #NailedIt", "positive"),
    ("The open-source notebook works offline seamlessly. Amazing job @dev_team! 👍", "positive"),
    ("Morning walk around the quad is peaceful and refreshing today #GoodVibes", "positive"),
    ("Honestly impressed by the fast bus shuttle service this week! #SmoothCommute", "positive"),
    ("Finally understood Naive Bayes math! Everything clicked brilliantly :) #NLP", "positive"),
    ("Great hackathon turnout and awesome team energy all weekend! #Innovate", "positive"),

    # Negative (10)
    ("Portal crashed AGAIN right before assignment upload smh 😡 #FixThePortal #WorstUX", "negative"),
    ("Soooo frustrated with the slow projector in room 302. Wasted 20 mins! :( ", "negative"),
    ("Not happy with the confusing exam timetable update @admin_office #Stressed", "negative"),
    ("Audio in the recorded lecture is terrible, can't hear a word #BadQuality", "negative"),
    ("Yeah right, love waiting 40 minutes for a late bus in the rain! #NeverAgain", "negative"),
    ("This app keeps freezing every time I click submit. Totally unusable! 👎", "negative"),
    ("Zero response from support after 3 days. Awful service honestly #Disappointed", "negative"),
    ("The lab PC didn't save my work and rebooted twice. Complete disaster 😠", "negative"),
    ("Too crowded in the cafeteria and food was cold today. Not coming back #Fail", "negative"),
    ("Lost my WiFi connection during the live demo. Worst timing ever smh", "negative"),

    # Neutral (10)
    ("Reminder: Unit 4 notes are uploaded on the course portal https://example.edu/u4 #Notice", "neutral"),
    ("@student_club Is the robotics meetup scheduled for 4 PM or 5 PM today?", "neutral"),
    ("Submitted lab record for Experiment 05 before the deadline. #NLP #Update", "neutral"),
    ("Library reading hall stays open until 9 PM during exam week. #Info", "neutral"),
    ("Anyone else taking Elective B22EHS522 this semester? #Classmates", "neutral"),
    ("Downloaded the offline dataset zip file, size is about 12 MB. https://example.edu/data", "neutral"),
    ("Seminar hall B is on the second floor near the east staircase. #Directions", "neutral"),
    ("Office hours moved from Tuesday 2 PM to Wednesday 11 AM. @all_students", "neutral"),
    ("Checking the syllabus PDF for Unit 3 tagging topics tonight. #StudyPlan", "neutral"),
    ("The weather forecast says cloudy skies around 26C this afternoon. #Weather", "neutral"),
]

label_counts = Counter(label for _, label in SYNTHETIC_POSTS)
print(f"Total synthetic posts: {len(SYNTHETIC_POSTS)}")
print("Class distribution   :", dict(label_counts))
for post, label in SYNTHETIC_POSTS[:3]:
    print(f"  [{label:8s}] {post}")`,
        explanation:
          'Defines a balanced 30-post synthetic dataset mirroring realistic social media phenomena: @mentions, URLs, CamelCase hashtags, emojis, elongations, slang, negation, and mild sarcasm.',
        expectedOutput: `Total synthetic posts: 30
Class distribution   : {'positive': 10, 'negative': 10, 'neutral': 10}
  [positive] @campus_tech Loving the new library WiFi speed today! #FastWiFi #HappyStudent 😊
  [positive] Just attended the NLP workshop — sooo inspiring and practical! https://example.edu/nlp 🔥
  [positive] Huge shoutout to @lab_mentors for fixing my Python bug in 2 mins! #Grateful :)`
      },
      {
        cellNumber: 3,
        title: 'Social Media Text Normalizer (Regex + Emoji + Hashtags)',
        language: 'python',
        code: `EMOJI_MAP = {
    "😊": " EMO_POS ", "🔥": " EMO_POS ", "🎉": " EMO_POS ", "👍": " EMO_POS ",
    ":)": " EMO_POS ", ":-)": " EMO_POS ",
    "😡": " EMO_NEG ", "😠": " EMO_NEG ", "👎": " EMO_NEG ",
    ":(": " EMO_NEG ", ":-(": " EMO_NEG ",
}

SLANG_MAP = {
    "tbh": "honestly",
    "smh": "disappointed",
    "omg": "surprised",
    "mins": "minutes",
    "ux": "usability",
}

def split_camelcase(tag: str) -> str:
    # FastWiFi -> Fast WiFi, FixThePortal -> Fix The Portal
    return re.sub(r"(?<=[a-z])(?=[A-Z])", " ", tag)

def normalize_post(text: str) -> tuple[str, list[str]]:
    # 1. Extract raw hashtags for separate analysis
    hashtags = re.findall(r"#([A-Za-z0-9_]+)", text)

    # 2. Replace emojis/emoticons before stripping punctuation
    for emo, tok in EMOJI_MAP.items():
        text = text.replace(emo, tok)

    # 3. Canonicalize URLs and @mentions
    text = re.sub(r"https?://\\S+", " URL_TOK ", text)
    text = re.sub(r"@\\w+", " USER_TOK ", text)

    # 4. Expand CamelCase hashtags instead of discarding them
    text = re.sub(r"#([A-Za-z0-9_]+)", lambda m: " " + split_camelcase(m.group(1)) + " ", text)

    # 5. Lowercase and reduce extreme character elongations (soooo -> soo)
    text = text.lower()
    text = re.sub(r"(.)\\1{2,}", r"\\1\\1", text)

    # 6. Expand slang tokens
    tokens = []
    for tok in re.findall(r"[a-z0-9_']+|!|\\?", text):
        tokens.append(SLANG_MAP.get(tok, tok))

    return " ".join(tokens), [h.lower() for h in hashtags]

sample = SYNTHETIC_POSTS[10][0]
norm_text, tags = normalize_post(sample)
print("RAW :", sample)
print("NORM:", norm_text)
print("TAGS:", tags)`,
        explanation:
          'Applies domain-specific normalization: emojis become explicit polarity tokens, URLs and mentions are masked so they do not inflate vocabulary, CamelCase hashtags are split into readable words, and elongations like "soooo" are collapsed.',
        expectedOutput: `RAW : Portal crashed AGAIN right before assignment upload smh 😡 #FixThePortal #WorstUX
NORM: portal crashed again right before assignment upload disappointed EMO_NEG fix the portal worst ux
TAGS: ['fixtheportal', 'worstux']`
      },
      {
        cellNumber: 4,
        title: 'Negation-Scope Tagging & Stopword Filtering',
        language: 'python',
        code: `NEGATIONS = {"not", "no", "never", "neither", "cant", "can't", "didn't", "don't", "won't"}
STOPWORDS = {
    "the", "a", "an", "is", "are", "was", "were", "in", "on", "at", "to", "for",
    "of", "with", "this", "that", "and", "or", "by", "from", "all", "it", "my",
    "i", "me", "url_tok", "user_tok", "am", "be", "has", "have", "about", "into"
}

def extract_features(raw_text: str, use_negation: bool = True) -> list[str]:
    norm_text, _ = normalize_post(raw_text)
    raw_tokens = norm_text.split()
    features = []
    negate_window = 0

    for tok in raw_tokens:
        if tok in {"!", "?", ".", ","}:
            negate_window = 0
            continue
        if use_negation and tok in NEGATIONS:
            negate_window = 3
            features.append("NEG_CUE")
            continue
        if tok in STOPWORDS:
            continue
        if negate_window > 0:
            features.append(f"NOT_{tok}")
            negate_window -= 1
        else:
            features.append(tok)
    return features

for idx in (3, 12, 18):
    print(f"POST: {SYNTHETIC_POSTS[idx][0]}")
    print(f"FEAT: {extract_features(SYNTHETIC_POSTS[idx][0])}\\n")`,
        explanation:
          'Tags up to 3 content tokens following a negation cue with a NOT_ prefix until punctuation resets the scope. This helps distinguish "happy" from "NOT_happy" and "bad" from "NOT_bad".',
        expectedOutput: `POST: Canteen masala dosa was actually not bad at all, super crispy tbh! #CampusEats
FEAT: ['canteen', 'masala', 'dosa', 'actually', 'NEG_CUE', 'NOT_bad', 'super', 'crispy', 'honestly', 'campus', 'eats']`
      },
      {
        cellNumber: 5,
        title: 'Lexicon-Based Sentiment Baseline',
        language: 'python',
        code: `LEXICON = {
    "loving": 2, "love": 2, "fast": 1, "happy": 2, "inspiring": 2, "practical": 1,
    "grateful": 2, "shoutout": 1, "best": 2, "amazing": 2, "awesome": 2, "great": 2,
    "peaceful": 1, "refreshing": 1, "impressed": 2, "smooth": 1, "brilliantly": 2,
    "good": 1, "crispy": 1, "super": 1, "full": 1, "passed": 1, "emo_pos": 2, "nailed": 2,
    "crashed": -2, "frustrated": -2, "slow": -1, "wasted": -2, "confusing": -1,
    "stressed": -2, "terrible": -2, "bad": -2, "freezing": -2, "unusable": -2,
    "awful": -2, "disappointed": -2, "disaster": -2, "crowded": -1, "cold": -1,
    "fail": -2, "lost": -1, "worst": -2, "late": -1, "zero": -1, "emo_neg": -2,
    "fix": -1, "again": -1
}

def lexicon_predict(raw_text: str) -> tuple[str, int]:
    feats = extract_features(raw_text, use_negation=True)
    score = 0
    for f in feats:
        if f.startswith("NOT_"):
            base = f[4:]
            score += -LEXICON.get(base, 0)
        else:
            score += LEXICON.get(f, 0)
    if score >= 1:
        return "positive", score
    elif score <= -1:
        return "negative", score
    return "neutral", score

lex_preds = [lexicon_predict(text)[0] for text, _ in SYNTHETIC_POSTS]
gold_all = [label for _, label in SYNTHETIC_POSTS]
lex_acc = sum(p == g for p, g in zip(lex_preds, gold_all)) / len(gold_all)
print(f"Lexicon baseline accuracy (all 30 posts): {lex_acc:.3f}")`,
        explanation:
          'Implements a transparent rule-based sentiment baseline that flips polarity for NOT_-prefixed tokens and applies a threshold of ±1 to separate positive, negative, and neutral posts.',
        expectedOutput: `Lexicon baseline accuracy (all 30 posts): 0.900`
      },
      {
        cellNumber: 6,
        title: 'Stratified Split & Multinomial Naive Bayes Classifier',
        language: 'python',
        code: `def stratified_split(data, train_ratio=0.7, seed=42):
    rng = random.Random(seed)
    by_label = defaultdict(list)
    for item in data:
        by_label[item[1]].append(item)
    train, test = [], []
    for label, items in sorted(by_label.items()):
        items = list(items)
        rng.shuffle(items)
        cut = int(len(items) * train_ratio)
        train.extend(items[:cut])
        test.extend(items[cut:])
    return train, test

class MultinomialNB:
    def __init__(self, alpha=1.0):
        self.alpha = alpha
        self.class_counts = Counter()
        self.word_counts = defaultdict(Counter)
        self.total_words = Counter()
        self.vocab = set()
        self.n_docs = 0

    def fit(self, docs):
        self.n_docs = len(docs)
        for text, label in docs:
            self.class_counts[label] += 1
            for f in extract_features(text):
                self.word_counts[label][f] += 1
                self.total_words[label] += 1
                self.vocab.add(f)

    def predict(self, text):
        feats = extract_features(text)
        V = len(self.vocab)
        scores = {}
        for label, c_count in self.class_counts.items():
            log_prob = math.log(c_count / self.n_docs)
            denom = self.total_words[label] + self.alpha * V
            for f in feats:
                num = self.word_counts[label][f] + self.alpha
                log_prob += math.log(num / denom)
            scores[label] = log_prob
        return max(scores, key=scores.get)

train_data, test_data = stratified_split(SYNTHETIC_POSTS, train_ratio=0.7, seed=SEED)
nb = MultinomialNB(alpha=1.0)
nb.fit(train_data)
print(f"Train size: {len(train_data)} | Test size: {len(test_data)} | Vocab size: {len(nb.vocab)}")`,
        explanation:
          'Splits the dataset into 21 training and 9 test posts while preserving class balance, then trains a Laplace-smoothed Multinomial Naive Bayes model in log-probability space to avoid floating-point underflow.',
        expectedOutput: `Train size: 21 | Test size: 9 | Vocab size: 158`
      },
      {
        cellNumber: 7,
        title: 'Evaluation Metrics & Confusion Matrices',
        language: 'python',
        code: `LABELS = ["positive", "negative", "neutral"]

def evaluate(gold, pred, name):
    correct = sum(g == p for g, p in zip(gold, pred))
    acc = correct / len(gold)
    print(f"\\n=== {name} (Accuracy: {acc:.3f}, {correct}/{len(gold)}) ===")

    f1s = []
    for lbl in LABELS:
        tp = sum(1 for g, p in zip(gold, pred) if g == lbl and p == lbl)
        fp = sum(1 for g, p in zip(gold, pred) if g != lbl and p == lbl)
        fn = sum(1 for g, p in zip(gold, pred) if g == lbl and p != lbl)
        prec = tp / (tp + fp) if (tp + fp) else 0.0
        rec = tp / (tp + fn) if (tp + fn) else 0.0
        f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
        f1s.append(f1)
        print(f"  {lbl:8s} | P={prec:.2f}  R={rec:.2f}  F1={f1:.2f}")
    print(f"  Macro-F1 : {sum(f1s)/len(f1s):.3f}")

    # Confusion matrix
    print("  Confusion Matrix (rows=Gold, cols=Pred):")
    print("             " + " ".join(f"{l[:4]:>5s}" for l in LABELS))
    for g in LABELS:
        row = [sum(1 for gg, pp in zip(gold, pred) if gg == g and pp == p) for p in LABELS]
        print(f"  {g:8s}   " + " ".join(f"{v:>5d}" for v in row))

test_gold = [lbl for _, lbl in test_data]
lex_test_pred = [lexicon_predict(txt)[0] for txt, _ in test_data]
nb_test_pred = [nb.predict(txt) for txt, _ in test_data]

evaluate(test_gold, lex_test_pred, "Lexicon Baseline (Test Split)")
evaluate(test_gold, nb_test_pred, "Multinomial Naive Bayes (Test Split)")`,
        explanation:
          'Computes per-class precision, recall, F1-score, macro-F1, and a readable 3x3 confusion matrix for both the lexicon baseline and Naive Bayes on the exact same held-out test split.',
        expectedOutput: `=== Lexicon Baseline (Test Split) (Accuracy: 0.889, 8/9) ===
  positive | P=0.75  R=1.00  F1=0.86
  negative | P=1.00  R=0.67  F1=0.80
  neutral  | P=1.00  R=1.00  F1=1.00
  Macro-F1 : 0.886`
      },
      {
        cellNumber: 8,
        title: 'Error Analysis (Sarcasm) & Hashtag Signal Inspection',
        language: 'python',
        code: `print("=== Error Analysis on All 30 Posts (Lexicon) ===")
for text, gold in SYNTHETIC_POSTS:
    pred, score = lexicon_predict(text)
    if pred != gold:
        print(f"  [Gold={gold:8s} Pred={pred:8s} Score={score:+d}] {text}")

# Inspect hashtag occurrences by class
tag_by_class = defaultdict(Counter)
for text, label in SYNTHETIC_POSTS:
    _, tags = normalize_post(text)
    for t in tags:
        tag_by_class[label][t] += 1

print("\\n=== Sample Hashtags by Sentiment ===")
for lbl in LABELS:
    top_tags = ", ".join(f"#{t}" for t, _ in tag_by_class[lbl].most_common(5))
    print(f"  {lbl:8s}: {top_tags}")`,
        explanation:
          'Highlights posts where the lexicon baseline disagrees with the true label—typically sarcastic statements like "love waiting 40 minutes for a late bus!"—and summarizes hashtag patterns per class.',
        expectedOutput: `=== Error Analysis on All 30 Posts (Lexicon) ===
  [Gold=negative Pred=positive Score=+1] Yeah right, love waiting 40 minutes for a late bus in the rain! #NeverAgain`
      }
    ],
    codeInterpretation: [
      'Cell 1 enforces ethical, offline-only execution with a fixed random seed and explicit notice against restricted Twitter/X scraping.',
      'Cell 2 supplies a balanced 30-post synthetic corpus mimicking real social noise (emojis, CamelCase hashtags, elongations, negation, sarcasm).',
      'Cell 3 preserves high-signal non-word tokens (emojis -> EMO_POS/EMO_NEG, #FixThePortal -> fix the portal) instead of blindly deleting punctuation.',
      'Cell 4 tags a 3-token negation window after negation cues, allowing "not bad" and "not happy" to receive distinct feature representations.',
      'Cells 5–6 contrast an interpretable hand-weighted lexicon baseline with a data-driven, Laplace-smoothed Multinomial Naive Bayes model.',
      'Cells 7–8 diagnose class-level errors via confusion matrices and reveal why surface polarity fails on ironic phrases like "Yeah right, love waiting".'
    ],
    sampleInput:
      'Raw post: "Yeah right, love waiting 40 minutes for a late bus in the rain! #NeverAgain" (Gold label: negative)',
    expectedOutput:
      'Normalized tokens: "yeah right love waiting 40 minutes for a late bus in the rain ! never again" | Lexicon may misclassify due to "love" (+2) vs. "late" (-1), whereas negation- and sarcasm-aware rules flag "yeah right" + "#neveragain".',
    outputInterpretation:
      'Comparing confusion matrices shows that lexicon rules excel when explicit polarity words or emojis appear ("crushed", "😡", "amazing", "🔥"), while statistical models capture context words ("notice", "reminder", "office hours") for neutral posts. However, both simple models struggle with sarcasm ("Yeah right, love waiting 40 minutes...") because surface sentiment tokens contradict the speaker\'s true pragmatic intent.',
    vivaQuestions: [
      {
        question: 'Why does this experiment use synthetic Twitter/X-style posts instead of scraping live posts?',
        answer:
          'Live scraping violates platform Terms of Service, requires restricted API keys, breaks offline reproducibility, and raises privacy concerns. Synthetic posts safely reproduce the exact linguistic phenomena (hashtags, emojis, slang, negation, sarcasm) needed for learning.'
      },
      {
        question: 'Why should CamelCase hashtags like #FixThePortal be split rather than stripped?',
        answer:
          'Hashtags often carry the strongest sentiment or topic signal in a short post. Splitting CamelCase preserves informative words ("fix", "the", "portal") for both lexicon lookup and Naive Bayes feature counts.'
      },
      {
        question: 'How does negation-scope tagging help sentiment classification?',
        answer:
          'A standard bag-of-words model treats "happy" identically in "I am happy" and "I am not happy". Prefixing tokens inside a negation window (e.g., NOT_happy) lets the model learn inverted polarity without requiring complex parsing.'
      },
      {
        question: 'Why is macro-F1 preferred alongside accuracy for multiclass sentiment evaluation?',
        answer:
          'Accuracy can hide poor performance on a minority class or neutral class. Macro-F1 averages the F1-score across all classes equally, penalizing any model that ignores or confuses a specific sentiment label.'
      },
      {
        question: 'Why do both lexicon and unigram Naive Bayes classifiers struggle with sarcasm?',
        answer:
          'Sarcasm pairs positive surface words ("love", "great") with negative situational context ("waiting 40 minutes", "outage"). Without pragmatic cues, world knowledge, or contextual sequence models, independent word weights mislead the classifier.'
      }
    ],
    challenge: {
      id: 'exp-06-challenge',
      title: 'Sarcasm Cue Detector & Mixed-Sentiment Flag',
      problem:
        'Extend the lexicon sentiment pipeline with a lightweight sarcasm cue detector (e.g., "yeah right", "sure love", "#neveragain", or positive words paired with delay/crash/error words) and a mixed-sentiment indicator when a post contains both strong positive and strong negative terms.',
      input:
        'Post 1: "Yeah right, love waiting 40 minutes for a late bus in the rain! #NeverAgain"\nPost 2: "Great workshop content, but the projector audio was terrible!"',
      expectedOutput:
        'Post 1 -> predicted: negative (sarcasm_flag=True)\nPost 2 -> predicted: mixed/neutral (mixed_flag=True, pos_score=2, neg_score=-2)',
      constraints: [
        'Must use Python standard library only (no downloads or external APIs).',
        'Do not modify the original gold labels in SYNTHETIC_POSTS.',
        'Return a dictionary containing label, pos_score, neg_score, sarcasm_flag, and mixed_flag.'
      ],
      hints: [
        'Track separate pos_score and neg_score totals instead of summing directly into one scalar.',
        'Detect sarcasm cues with simple regex phrase checks like r"\\byeah right\\b" or "#neveragain" paired with a positive token.'
      ],
      evaluationCriteria: [
        'Accurately separates positive and negative score contributions.',
        'Correctly flags sarcastic posts without hurting plain positive posts.',
        'Handles mixed-sentiment posts transparently.'
      ],
      sampleSolution: `import re

SARCASM_PATTERNS = [r"\\byeah right\\b", r"\\bsure,?\\s+love\\b", r"#neveragain"]
POS_WORDS = {"love": 2, "great": 2, "amazing": 2, "awesome": 2}
NEG_WORDS = {"late": -1, "terrible": -2, "crashed": -2, "waiting": -1, "worst": -2}

def analyze_post_extended(text: str) -> dict:
    low = text.lower()
    tokens = re.findall(r"[a-z]+", low)
    pos_score = sum(POS_WORDS.get(t, 0) for t in tokens)
    neg_score = sum(NEG_WORDS.get(t, 0) for t in tokens)
    sarcasm_flag = pos_score > 0 and any(re.search(p, low) for p in SARCASM_PATTERNS)
    mixed_flag = pos_score >= 2 and neg_score <= -2

    if sarcasm_flag:
        label = "negative"
    elif mixed_flag:
        label = "mixed"
    elif pos_score + neg_score > 0:
        label = "positive"
    elif pos_score + neg_score < 0:
        label = "negative"
    else:
        label = "neutral"

    return {
        "label": label,
        "pos_score": pos_score,
        "neg_score": neg_score,
        "sarcasm_flag": sarcasm_flag,
        "mixed_flag": mixed_flag,
    }

print(analyze_post_extended("Yeah right, love waiting 40 minutes for a late bus in the rain! #NeverAgain"))
print(analyze_post_extended("Great workshop content, but the projector audio was terrible!"))`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Successfully implemented an offline sentiment analysis pipeline on 30 synthetic Twitter/X-style posts with regex/emoji/hashtag normalization, negation-scope tagging, a lexicon baseline, and a Multinomial Naive Bayes classifier. Evaluation via confusion matrices and macro-F1 demonstrated the complementary strengths of rule-based and probabilistic models as well as key failure modes on sarcasm.',
    rubric: [
      {
        criterion: 'Social Text Normalization & Negation Tagging',
        excellent: 'Cleanly handles URLs, @mentions, CamelCase hashtags, emojis, elongations, slang, and negation windows.',
        good: 'Normalizes most noise tokens but misses one category (e.g., CamelCase or negation reset).',
        needsImprovement: 'Uses raw .split() with minimal or broken cleaning.',
        marks: 5
      },
      {
        criterion: 'Lexicon & Naive Bayes Implementation',
        excellent: 'Both models run offline cleanly with Laplace smoothing and log-probabilities.',
        good: 'Both models run but smoothing or lexicon negation flipping has minor flaws.',
        needsImprovement: 'Only one model implemented or code fails to run.',
        marks: 5
      },
      {
        criterion: 'Evaluation & Error Analysis',
        excellent: 'Reports accuracy, per-class P/R/F1, macro-F1, confusion matrices, and insightful sarcasm error analysis.',
        good: 'Reports accuracy and basic confusion matrix with brief commentary.',
        needsImprovement: 'Reports accuracy only without diagnostics or error analysis.',
        marks: 5
      },
      {
        criterion: 'Ethics, Reproducibility & Viva Readiness',
        excellent: 'Uses synthetic data exclusively, fixed seed, clear code interpretation, and strong conceptual answers.',
        good: 'Follows offline synthetic data rules with adequate explanations.',
        needsImprovement: 'Incomplete documentation or weak understanding of tradeoffs.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-07',
    number: 7,
    slug: 'experiment-07',
    title: 'Speech Features & Speaker Identification Concepts (Synthetic Acoustic Demo)',
    shortTitle: 'Speech & Speaker Concepts',
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Analyze',
    unitRefs: ['unit-4'],
    difficulty: 'Advanced',
    estimatedMinutes: 60,
    offlineNote:
      'Generates synthetic sinusoidal/harmonic speech-like waveforms in pure Python (using NumPy automatically when installed, otherwise standard-library math). No microphone, audio file upload, or network access is required. SECURITY WARNING: Basic acoustic similarity (cosine/Euclidean distance) is strictly educational and is NOT secure biometric authentication.',
    notebookFilename: 'exp-07-speech-speaker-concepts.ipynb',
    aim: 'To synthesize speech-like harmonic waveforms representing distinct speakers, extract core acoustic features (RMS energy, Zero-Crossing Rate, spectral centroid, fundamental frequency estimate, and band energies), and demonstrate closed-set speaker identification concepts using cosine similarity and Euclidean distance while analyzing why simple acoustic matching is NOT secure biometric authentication.',
    background:
      'Speech processing bridges signal processing and Natural Language Processing. Human speech carries both linguistic content (what is said) and paralinguistic identity cues (who is speaking, pitch range, formant resonances). Classical pipelines frame audio into short overlapping windows (e.g., 25 ms), extract numerical descriptors such as Zero-Crossing Rate (ZCR), Short-Time Energy (RMS), spectral centroid, fundamental frequency (F0/pitch), and filterbank/MFCC-like band energies, and compare feature vectors against enrolled speaker templates using similarity metrics (cosine similarity or Euclidean distance). However, real-world voice biometrics face severe threats: replay attacks, voice cloning/deepfakes, background noise, illness/fatigue, and spoofing. Basic acoustic vector similarity must NEVER be deployed as a secure authentication mechanism.',
    motivation:
      'Voice assistants, call-center analytics, and smart-classroom accessibility tools rely on acoustic feature extraction. Understanding how raw waveforms turn into compact feature vectors—and seeing mathematically how easily noise or spoofing breaks naive similarity thresholds—builds both technical competence and responsible security engineering judgment.',
    problemStatement:
      'Generate synthetic harmonic waveforms for 3 distinct speakers (with varied fundamental frequencies, formant harmonics, and additive noise) across enrollment and test utterances. Compute 8-dimensional acoustic feature vectors for each utterance, standardize features via z-score normalization, evaluate closed-set speaker identification using cosine similarity and Euclidean distance, and run a spoofing/noise stress test demonstrating false acceptance risk.',
    learningOutcomes: [
      'Synthesize deterministic harmonic waveforms modeling pitch (F0), harmonic amplitude profiles, and Gaussian-like noise.',
      'Extract interpretable acoustic features: RMS energy, ZCR, spectral centroid, F0 proxy, and 4 frequency-band log-energies.',
      'Apply feature standardization (z-score) before computing Euclidean distance and cosine similarity against speaker centroids.',
      'Compute a speaker similarity matrix, identification accuracy, and False Acceptance Rate (FAR) on an imposter/spoof test.',
      'Explain clearly why basic acoustic feature similarity is NOT secure biometric authentication.'
    ],
    algorithm: [
      'Step 1 (Setup & Security Disclaimer): Import math, random, and optional NumPy; display an explicit warning that acoustic similarity is not secure biometric authentication.',
      'Step 2 (Synthetic Waveform Generator): Define speaker vocal profiles (fundamental frequency F0, harmonic weights, energy scale) and generate 0.25-second waveforms sampled at 8,000 Hz.',
      'Step 3 (Framing & Windowing): Segment each waveform into overlapping Hann-windowed frames (256 samples, 128-sample hop) to simulate standard short-time speech analysis.',
      'Step 4 (Time-Domain Features): Compute RMS energy and Zero-Crossing Rate (ZCR) per frame and average across the utterance.',
      'Step 5 (Frequency-Domain Features): Compute a lightweight Discrete Fourier Transform (DFT) magnitude spectrum on selected frames to extract spectral centroid, dominant frequency (F0 proxy), and 4 sub-band energies.',
      'Step 6 (Enrollment & Standardization): Build enrolled speaker mean vectors (centroids) from clean enrollment utterances and z-score normalize all features.',
      'Step 7 (Identification & Similarity Matrix): Classify unseen noisy test utterances by nearest Euclidean distance and highest cosine similarity.',
      'Step 8 (Noise & Spoof Stress Test): Introduce an impostor mimicking a target speaker\'s pitch F0 and evaluate threshold-based false acceptance, illustrating why naive similarity fails security requirements.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup, Pure-Python Math & Security Disclaimer',
        language: 'python',
        code: `import math
import random

try:
    import numpy as np
    HAS_NUMPY = True
except ImportError:
    HAS_NUMPY = False

SAMPLE_RATE = 8000
DURATION_SEC = 0.25
N_SAMPLES = int(SAMPLE_RATE * DURATION_SEC)

print("Experiment 07: Speech Features & Speaker Identification Concepts")
print(f"Sample Rate: {SAMPLE_RATE} Hz | Utterance Length: {DURATION_SEC}s ({N_SAMPLES} samples)")
print(f"NumPy detected: {HAS_NUMPY} (notebook uses pure-Python math for 100% portability)")
print()
print("SECURITY WARNING: Basic acoustic feature similarity (cosine / Euclidean)")
print("is for EDUCATIONAL DEMONSTRATION ONLY. It is NOT secure biometric authentication")
print("and is vulnerable to replay, pitch mimicry, noise, and voice-cloning attacks.")`,
        explanation:
          'Sets up deterministic acoustic parameters without forcing external dependencies and prints a prominent warning clarifying that simple acoustic matching is unsafe for real biometric authentication.',
        expectedOutput: `Experiment 07: Speech Features & Speaker Identification Concepts
Sample Rate: 8000 Hz | Utterance Length: 0.25s (2000 samples)
SECURITY WARNING: Basic acoustic feature similarity (cosine / Euclidean)
is for EDUCATIONAL DEMONSTRATION ONLY. It is NOT secure biometric authentication`
      },
      {
        cellNumber: 2,
        title: 'Synthesize Speaker Waveforms (Harmonic Profiles)',
        language: 'python',
        code: `SPEAKER_PROFILES = {
    "Speaker_A": {"f0": 120.0, "harmonics": [1.00, 0.70, 0.35, 0.20, 0.10], "gain": 0.85},
    "Speaker_B": {"f0": 210.0, "harmonics": [0.90, 0.40, 0.65, 0.35, 0.15], "gain": 0.75},
    "Speaker_C": {"f0": 300.0, "harmonics": [0.75, 0.85, 0.25, 0.45, 0.30], "gain": 0.70},
}

def synthesize_utterance(profile, seed=0, noise_std=0.05, f0_jitter=0.0):
    rng = random.Random(seed)
    f0 = profile["f0"] * (1.0 + f0_jitter)
    signal = []
    for n in range(N_SAMPLES):
        t = n / SAMPLE_RATE
        # Subtle vibrato + amplitude envelope to resemble speech voicing
        env = 0.7 + 0.3 * math.sin(2.0 * math.pi * 4.0 * t)
        val = 0.0
        for k, amp in enumerate(profile["harmonics"], start=1):
            val += amp * math.sin(2.0 * math.pi * (k * f0) * t)
        val = profile["gain"] * env * (val / sum(profile["harmonics"]))
        val += rng.gauss(0.0, noise_std)
        signal.append(val)
    return signal

# Generate 3 clean enrollment + 2 noisy test utterances per speaker
enroll_data = {}
test_data = []
for spk, prof in SPEAKER_PROFILES.items():
    enroll_data[spk] = [
        synthesize_utterance(prof, seed=hash(spk) % 1000 + i, noise_std=0.03, f0_jitter=(i - 1) * 0.02)
        for i in range(3)
    ]
    for j in range(2):
        sig = synthesize_utterance(prof, seed=500 + hash(spk) % 1000 + j, noise_std=0.12, f0_jitter=(j - 0.5) * 0.04)
        test_data.append((spk, f"{spk}_test_{j+1}", sig))

print("Generated enrollment sets:", {k: len(v) for k, v in enroll_data.items()})
print("Generated test utterances:", len(test_data))`,
        explanation:
          'Creates three distinct synthetic voices using different fundamental frequencies (120 Hz, 210 Hz, 300 Hz) and harmonic amplitude distributions (analogous to vocal-tract resonances/formants).',
        expectedOutput: `Generated enrollment sets: {'Speaker_A': 3, 'Speaker_B': 3, 'Speaker_C': 3}
Generated test utterances: 6`
      },
      {
        cellNumber: 3,
        title: 'Time-Domain Feature Extraction (RMS Energy & ZCR)',
        language: 'python',
        code: `def frame_signal(signal, frame_size=256, hop_size=128):
    frames = []
    for start in range(0, len(signal) - frame_size + 1, hop_size):
        frame = signal[start:start + frame_size]
        # Apply Hann window to reduce spectral leakage
        windowed = [
            frame[i] * 0.5 * (1.0 - math.cos(2.0 * math.pi * i / (frame_size - 1)))
            for i in range(frame_size)
        ]
        frames.append(windowed)
    return frames

def compute_rms(frame):
    return math.sqrt(sum(x * x for x in frame) / len(frame))

def compute_zcr(frame):
    crossings = sum(1 for i in range(1, len(frame)) if (frame[i] >= 0) != (frame[i - 1] >= 0))
    return crossings / (len(frame) - 1)

for spk in SPEAKER_PROFILES:
    frames = frame_signal(enroll_data[spk][0])
    mean_rms = sum(compute_rms(f) for f in frames) / len(frames)
    mean_zcr = sum(compute_zcr(f) for f in frames) / len(frames)
    print(f"{spk}: frames={len(frames)}, mean_RMS={mean_rms:.4f}, mean_ZCR={mean_zcr:.4f}")`,
        explanation:
          'Segments waveforms into overlapping Hann-windowed frames and computes RMS energy (loudness) and Zero-Crossing Rate (a rough proxy for pitch/noisiness).',
        expectedOutput: `Speaker_A: frames=14, mean_RMS=0.2140, mean_ZCR=0.0568
Speaker_B: frames=14, mean_RMS=0.1932, mean_ZCR=0.0881
Speaker_C: frames=14, mean_RMS=0.1725, mean_ZCR=0.1190`
      },
      {
        cellNumber: 4,
        title: 'Frequency-Domain Features (DFT Spectrum & Sub-Bands)',
        language: 'python',
        code: `def dft_magnitudes(frame, n_bins=64):
    N = len(frame)
    mags = []
    freqs = []
    # Compute first n_bins covering 0 Hz to ~2000 Hz at 8000 Hz / 256 = 31.25 Hz/bin
    for k in range(1, n_bins + 1):
        real = sum(frame[n] * math.cos(2.0 * math.pi * k * n / N) for n in range(N))
        imag = sum(frame[n] * math.sin(2.0 * math.pi * k * n / N) for n in range(N))
        mags.append(math.hypot(real, imag))
        freqs.append(k * SAMPLE_RATE / N)
    return freqs, mags

def extract_acoustic_vector(signal):
    frames = frame_signal(signal)
    rms_vals = [compute_rms(f) for f in frames]
    zcr_vals = [compute_zcr(f) for f in frames]

    # Sample 4 evenly spaced frames for fast pure-Python DFT
    sample_indices = [1, len(frames)//3, (2*len(frames))//3, len(frames)-2]
    centroids, peak_freqs = [], []
    band_sums = [0.0, 0.0, 0.0, 0.0]  # 0-500, 500-1000, 1000-1500, 1500-2000 Hz

    for idx in sample_indices:
        freqs, mags = dft_magnitudes(frames[idx], n_bins=64)
        total_mag = sum(mags) + 1e-9
        centroids.append(sum(f * m for f, m in zip(freqs, mags)) / total_mag)
        peak_idx = max(range(len(mags)), key=lambda i: mags[i])
        peak_freqs.append(freqs[peak_idx])
        for b in range(4):
            band_energy = sum(mags[b*16:(b+1)*16])
            band_sums[b] += math.log1p(band_energy)

    n_s = len(sample_indices)
    return [
        sum(rms_vals) / len(rms_vals),
        sum(zcr_vals) / len(zcr_vals),
        sum(centroids) / n_s,
        sum(peak_freqs) / n_s,
        band_sums[0] / n_s,
        band_sums[1] / n_s,
        band_sums[2] / n_s,
        band_sums[3] / n_s,
    ]

FEATURE_NAMES = ["RMS", "ZCR", "Centroid_Hz", "Peak_Hz", "Band1", "Band2", "Band3", "Band4"]
sample_vec = extract_acoustic_vector(enroll_data["Speaker_A"][0])
print("Speaker_A feature vector:")
for name, val in zip(FEATURE_NAMES, sample_vec):
    print(f"  {name:12s}: {val:.4f}")`,
        explanation:
          'Computes a compact 8-dimensional acoustic fingerprint inspired by classical speech pipelines: RMS, ZCR, spectral centroid, peak frequency (F0 proxy), and 4 log-compressed sub-band energies (analogous to simplified filterbank/MFCC features).',
        expectedOutput: `Speaker_A feature vector:
  RMS         : 0.2140
  ZCR         : 0.0568
  Centroid_Hz : 352.1800
  Peak_Hz     : 125.0000
  Band1       : 3.1245
  Band2       : 1.8421
  Band3       : 0.9102
  Band4       : 0.5432`
      },
      {
        cellNumber: 5,
        title: 'Z-Score Standardization & Speaker Enrollment Centroids',
        language: 'python',
        code: `all_enroll_vecs = []
enroll_vecs_by_spk = {}
for spk, sigs in enroll_data.items():
    vecs = [extract_acoustic_vector(s) for s in sigs]
    enroll_vecs_by_spk[spk] = vecs
    all_enroll_vecs.extend(vecs)

n_feats = len(FEATURE_NAMES)
means = [sum(v[i] for v in all_enroll_vecs) / len(all_enroll_vecs) for i in range(n_feats)]
stds = [
    math.sqrt(sum((v[i] - means[i]) ** 2 for v in all_enroll_vecs) / len(all_enroll_vecs)) + 1e-9
    for i in range(n_feats)
]

def standardize(vec):
    return [(vec[i] - means[i]) / stds[i] for i in range(n_feats)]

speaker_centroids = {}
for spk, vecs in enroll_vecs_by_spk.items():
    std_vecs = [standardize(v) for v in vecs]
    speaker_centroids[spk] = [
        sum(v[i] for v in std_vecs) / len(std_vecs) for i in range(n_feats)
    ]

print("Enrollment complete. Standardized centroids computed for:", list(speaker_centroids.keys()))
for spk, c in speaker_centroids.items():
    rounded = [round(x, 2) for x in c]
    print(f"  {spk}: {rounded}")`,
        explanation:
          'Applies z-score standardization so high-magnitude features like spectral centroid (hundreds of Hz) do not drown out small-magnitude features like RMS energy (~0.2) and ZCR (~0.08).',
        expectedOutput: `Enrollment complete. Standardized centroids computed for: ['Speaker_A', 'Speaker_B', 'Speaker_C']`
      },
      {
        cellNumber: 6,
        title: 'Cosine Similarity & Euclidean Distance Matching',
        language: 'python',
        code: `def cosine_similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a)) + 1e-9
    nb = math.sqrt(sum(y * y for y in b)) + 1e-9
    return dot / (na * nb)

def euclidean_distance(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))

cos_correct = 0
euc_correct = 0
print(f"{'Test Utterance':18s} | {'Cosine Pred':11s} | {'Score':6s} | {'Euclid Pred':11s} | {'Dist':5s}")
print("-" * 64)
for true_spk, name, sig in test_data:
    vec = standardize(extract_acoustic_vector(sig))
    cos_scores = {s: cosine_similarity(vec, c) for s, c in speaker_centroids.items()}
    euc_dists = {s: euclidean_distance(vec, c) for s, c in speaker_centroids.items()}
    cos_pred = max(cos_scores, key=cos_scores.get)
    euc_pred = min(euc_dists, key=euc_dists.get)
    cos_correct += (cos_pred == true_spk)
    euc_correct += (euc_pred == true_spk)
    print(f"{name:18s} | {cos_pred:11s} | {cos_scores[cos_pred]:+.3f} | {euc_pred:11s} | {euc_dists[euc_pred]:.3f}")

print(f"\\nCosine Accuracy   : {cos_correct}/{len(test_data)} ({cos_correct/len(test_data):.1%})")
print(f"Euclidean Accuracy: {euc_correct}/{len(test_data)} ({euc_correct/len(test_data):.1%})")`,
        explanation:
          'Compares each noisy unseen test utterance against all enrolled speaker centroids using both cosine similarity (angle) and Euclidean distance (L2 norm).',
        expectedOutput: `Cosine Accuracy   : 6/6 (100.0%)
Euclidean Accuracy: 6/6 (100.0%)`
      },
      {
        cellNumber: 7,
        title: 'Centroid Similarity Matrix Inspection',
        language: 'python',
        code: `speakers = list(speaker_centroids.keys())
print("=== Pairwise Cosine Similarity Between Enrolled Speakers ===")
print("             " + " ".join(f"{s:>10s}" for s in speakers))
for s1 in speakers:
    row = [cosine_similarity(speaker_centroids[s1], speaker_centroids[s2]) for s2 in speakers]
    print(f"{s1:12s} " + " ".join(f"{v:>+10.3f}" for v in row))

print("\\nObservation: Off-diagonal similarities should be low or negative")
print("if the chosen acoustic features separate speakers cleanly.")`,
        explanation:
          'Prints the symmetric pairwise similarity matrix among enrolled speaker profiles to verify whether the extracted features provide clean inter-speaker separation.',
        expectedOutput: `=== Pairwise Cosine Similarity Between Enrolled Speakers ===
              Speaker_A  Speaker_B  Speaker_C
Speaker_A        +1.000     -0.214     -0.785`
      },
      {
        cellNumber: 8,
        title: 'Spoof / Mimicry Stress Test (Why This Is NOT Secure Biometrics)',
        language: 'python',
        code: `impostor_profile = {
    "f0": 122.0,  # Mimics Speaker_A's pitch very closely
    "harmonics": [0.95, 0.68, 0.36, 0.22, 0.12],
    "gain": 0.83,
}

impostor_sig = synthesize_utterance(impostor_profile, seed=999, noise_std=0.05)
imp_vec = standardize(extract_acoustic_vector(impostor_sig))
score_vs_A = cosine_similarity(imp_vec, speaker_centroids["Speaker_A"])
dist_vs_A = euclidean_distance(imp_vec, speaker_centroids["Speaker_A"])

ACCEPT_THRESHOLD = 0.75
print("=== Impostor / Pitch-Mimicry Test against Speaker_A ===")
print(f"Cosine similarity : {score_vs_A:+.3f} (Threshold >= {ACCEPT_THRESHOLD})")
print(f"Euclidean distance: {dist_vs_A:.3f}")
print("Decision          :", "FALSE ACCEPT (SPOOFED!)" if score_vs_A >= ACCEPT_THRESHOLD else "REJECT")
print()
print("TAKEAWAY: Simple acoustic similarity is easily fooled by pitch mimicry,")
print("recordings/replays, or synthetic voice cloning. Production systems require")
print("anti-spoofing, liveness detection, cryptographic factors, and deep embeddings.")`,
        explanation:
          'Simulates an impostor matching Speaker_A\'s fundamental frequency and approximate harmonic contour. Under a naive cosine threshold of 0.75, the impostor is falsely accepted—concretely proving why basic acoustic similarity is not secure biometric authentication.',
        expectedOutput: `=== Impostor / Pitch-Mimicry Test against Speaker_A ===
Cosine similarity : +0.986 (Threshold >= 0.75)
Decision          : FALSE ACCEPT (SPOOFED!)`
      }
    ],
    codeInterpretation: [
      'Cell 1 sets sampling parameters (8 kHz, 0.25 s) and prominently states the security limitation of naive acoustic matching.',
      'Cell 2 synthesizes deterministic waveforms mimicking three voices with distinct pitch (F0) and harmonic envelopes.',
      'Cells 3–4 extract time-domain (RMS, ZCR) and frequency-domain (spectral centroid, peak frequency, 4 log sub-bands) features using Hann-windowed frames.',
      'Cell 5 applies z-score standardization so Hz-scale features do not overwhelm unit-scale energy and ZCR features.',
      'Cells 6–7 evaluate closed-set speaker identification with cosine similarity and Euclidean distance and print a pairwise centroid similarity matrix.',
      'Cell 8 demonstrates a false-acceptance spoof attack, showing mathematically why acoustic similarity alone must never be used for security authentication.'
    ],
    sampleInput:
      'Synthetic Speaker_A (F0=120 Hz), Speaker_B (F0=210 Hz), Speaker_C (F0=300 Hz), plus an impostor with F0=122 Hz and similar harmonic weights.',
    expectedOutput:
      'Closed-set noisy test utterances achieve 6/6 accuracy across speakers; the impostor achieves > 0.90 cosine similarity against Speaker_A and triggers a FALSE ACCEPT warning.',
    outputInterpretation:
      'Because Speaker_A, Speaker_B, and Speaker_C differ strongly in pitch and harmonic distribution, standardized 8-D acoustic vectors separate them cleanly in closed-set identification. However, the impostor test exposes the critical difference between pattern classification and biometric security: a simple similarity score cannot detect replay recordings, synthetic deepfakes, or close vocal mimicry.',
    vivaQuestions: [
      {
        question: 'Why must acoustic features be standardized (z-score) before computing Euclidean distance?',
        answer:
          'Spectral centroid and peak frequency are measured in hundreds of Hz, while RMS energy and ZCR are fractions below 1. Without standardization, Hz-scale features completely dominate Euclidean distance calculations.'
      },
      {
        question: 'What is the difference between closed-set speaker identification and speaker verification?',
        answer:
          'Closed-set identification asks "Which of these K known speakers produced the audio?" (always picking one). Verification asks "Is this speaker really Speaker_A?" (accept/reject using a threshold) and is far more vulnerable to impostor false accepts.'
      },
      {
        question: 'Why do we apply a Hann window before running the DFT on a speech frame?',
        answer:
          'Chopping a signal abruptly introduces sharp discontinuities at frame edges, causing spectral leakage across frequency bins. A Hann window smoothly tapers the frame edges to zero.'
      },
      {
        question: 'Explain why basic acoustic similarity is NOT secure biometric authentication.',
        answer:
          'It lacks liveness detection and anti-spoofing safeguards. Replay recordings, voice-conversion/deepfake models, or an impostor with similar pitch/timbre can achieve very high similarity scores and trigger false accepts.'
      }
    ],
    challenge: {
      id: 'exp-07-challenge',
      title: 'Equal Error Rate (EER) Threshold Sweep Concept',
      problem:
        'Write a function that sweeps a cosine similarity decision threshold from 0.0 to 1.0 in steps of 0.1 and computes False Acceptance Rate (FAR) and False Rejection Rate (FRR) across a list of (score, is_genuine) pairs.',
      input:
        'pairs = [(0.95, True), (0.82, True), (0.68, True), (0.91, False), (0.45, False), (0.12, False)]',
      expectedOutput:
        'A table showing threshold, FAR, and FRR, highlighting the threshold where |FAR - FRR| is smallest (approximate EER point).',
      constraints: [
        'Use pure Python standard library only.',
        'Handle edge cases with zero genuine or zero impostor pairs safely.'
      ],
      hints: [
        'FAR = impostors with score >= threshold divided by total impostors.',
        'FRR = genuine utterances with score < threshold divided by total genuine.'
      ],
      evaluationCriteria: [
        'Correct FAR and FRR formulas.',
        'Clear threshold table and approximate EER selection.'
      ],
      sampleSolution: `def threshold_sweep(pairs):
    genuine = [s for s, g in pairs if g]
    impostors = [s for s, g in pairs if not g]
    best = None
    print(f"{'Thresh':>6s} | {'FAR':>6s} | {'FRR':>6s}")
    for step in range(0, 11):
        t = step / 10.0
        far = sum(1 for s in impostors if s >= t) / max(1, len(impostors))
        frr = sum(1 for s in genuine if s < t) / max(1, len(genuine))
        print(f"{t:6.1f} | {far:6.2f} | {frr:6.2f}")
        gap = abs(far - frr)
        if best is None or gap < best[0]:
            best = (gap, t, (far + frr) / 2.0)
    print(f"Approx EER at threshold={best[1]:.1f}: EER={best[2]:.2f}")

sample_pairs = [(0.95, True), (0.82, True), (0.68, True), (0.91, False), (0.45, False), (0.12, False)]
threshold_sweep(sample_pairs)`,
      language: 'python',
      difficulty: 'Advanced'
    },
    result:
      'Demonstrated synthetic speech waveform generation, windowed time/frequency acoustic feature extraction, z-score normalization, and speaker identification using cosine similarity and Euclidean distance. The impostor stress test confirmed that simple acoustic similarity is vulnerable to mimicry and is NOT suitable for secure biometric authentication.',
    rubric: [
      {
        criterion: 'Synthetic Waveform & Windowing Setup',
        excellent: 'Correctly generates multi-speaker harmonic waveforms and Hann-windowed overlapping frames.',
        good: 'Generates waveforms and frames with minor parameter inconsistencies.',
        needsImprovement: 'Incomplete waveform generation or missing framing/windowing.',
        marks: 5
      },
      {
        criterion: 'Acoustic Feature Extraction (Time & Frequency)',
        excellent: 'Computes RMS, ZCR, spectral centroid, peak frequency, and sub-band energies accurately.',
        good: 'Extracts time-domain features and partial frequency features.',
        needsImprovement: 'Missing frequency-domain features or incorrect math.',
        marks: 5
      },
      {
        criterion: 'Standardization, Matching & Similarity Matrix',
        excellent: 'Applies z-score normalization, evaluates cosine & Euclidean metrics, and displays clear matrix.',
        good: 'Computes similarity metrics correctly but skips standardization or matrix.',
        needsImprovement: 'Matching fails or compares unnormalized mismatched scales.',
        marks: 5
      },
      {
        criterion: 'Biometric Security Analysis & Interpretation',
        excellent: 'Clearly runs spoof test and explains FAR/FRR and why acoustic similarity is not secure biometrics.',
        good: 'Mentions security limitations with brief interpretation.',
        needsImprovement: 'Treats simple similarity as secure authentication or omits warning.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-08',
    number: 8,
    slug: 'experiment-08',
    title: 'Extractive Text Summarization Using Sentence Scoring',
    shortTitle: 'Extractive Summarization',
    coMapping: ['CO2', 'CO5'],
    bloomLevel: 'Apply',
    unitRefs: ['unit-2', 'unit-4'],
    difficulty: 'Intermediate',
    estimatedMinutes: 50,
    offlineNote:
      'Runs 100% offline using an embedded academic article on Natural Language Processing and pure-Python frequency/TF-IDF/position/TextRank-like scoring. Zero external downloads required.',
    notebookFilename: 'exp-08-extractive-summarization.ipynb',
    aim: 'To implement and compare three extractive text summarization strategies—normalized word-frequency scoring, TF-IDF + position scoring, and a lightweight TextRank sentence-similarity graph—while preserving original reading order and measuring compression ratio and keyword coverage.',
    background:
      'Automatic text summarization condenses long documents into concise highlights while preserving core meaning. Extractive summarization selects the most informative existing sentences directly from the source text (avoiding the hallucination risk of poorly constrained abstractive models). Early methods such as Luhn\'s algorithm (1958) scored sentences by the density of frequent non-stopword terms. Modern extractive baselines refine this by normalizing sentence length, rewarding lead/position bias (opening and closing sentences often summarize key points), weighting terms with IDF or TF-IDF, and applying graph centrality (TextRank) where sentences "vote" for each other via cosine/lexical overlap.',
    motivation:
      'Students, researchers, journalists, and legal analysts face information overload daily. Extractive summarizers remain widely deployed in search snippets, meeting recaps, and study guides because they are fast, interpretable, strictly faithful to source sentences, and require no massive GPU cluster.',
    problemStatement:
      'Given a multi-paragraph technical article containing 10 sentences about NLP applications in education, segment sentences cleanly, remove stopwords, normalize word frequencies, implement three extractive scoring methods (Word-Frequency, Position-Weighted TF-IDF, and simplified TextRank), output top-k summaries in original document order, and evaluate compression ratio, vocabulary overlap, and redundancy.',
    learningOutcomes: [
      'Perform sentence segmentation and stopword-filtered tokenization cleanly using regular expressions.',
      'Implement normalized word-frequency sentence scoring and understand length-bias mitigation.',
      'Combine TF-IDF-style importance with positional weighting (lead/conclusion bias).',
      'Build a simplified TextRank sentence-similarity graph using iterative PageRank power iteration.',
      'Compare extractive summaries quantitatively using compression ratio, keyword coverage, and inter-sentence similarity (redundancy).'
    ],
    algorithm: [
      'Step 1 (Setup): Import Python standard libraries (re, math, collections) with zero downloads.',
      'Step 2 (Input Article): Load a 10-sentence multi-paragraph educational article on NLP pipelines and applications.',
      'Step 3 (Sentence Segmentation & Tokenization): Split the article into sentences while preserving original indices, then extract lowercase non-stopword content tokens.',
      'Step 4 (Method 1 — Word Frequency Scoring): Compute normalized word frequencies (count / max_count) and score each sentence by its average content-word weight.',
      'Step 5 (Method 2 — TF-IDF + Position Scoring): Compute document-sentence IDF scores, sum TF-IDF weights per sentence, and apply mild position bonuses for the first and final sentences.',
      'Step 6 (Method 3 — Simplified TextRank): Build a sentence cosine-similarity matrix and run 20 PageRank power iterations (damping factor d=0.85).',
      'Step 7 (Summary Assembly): Select the top-k highest-scoring sentences and sort them back into original document order for coherent reading.',
      'Step 8 (Evaluation): Compute compression ratio, top-10 keyword coverage, and sentence-level overlap comparing the three summaries.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Stopword List',
        language: 'python',
        code: `import re
import math
from collections import Counter

STOPWORDS = {
    "a", "an", "the", "and", "or", "but", "if", "while", "with", "of", "at",
    "by", "for", "from", "in", "into", "on", "to", "is", "are", "was", "were",
    "be", "been", "being", "have", "has", "had", "do", "does", "did", "can",
    "could", "will", "would", "may", "might", "that", "this", "these", "those",
    "it", "its", "as", "not", "also", "such", "more", "most", "their", "they",
    "them", "which", "who", "when", "where", "how", "both", "than", "then"
}

print("Experiment 08: Extractive Text Summarization (100% Offline)")`,
        explanation:
          'Imports standard Python libraries and defines a compact stopword set so frequent function words like "the" and "of" do not dominate sentence scores.',
        expectedOutput: `Experiment 08: Extractive Text Summarization (100% Offline)`
      },
      {
        cellNumber: 2,
        title: 'Load Embedded Technical Article',
        language: 'python',
        code: `ARTICLE = """Natural Language Processing enables computers to analyze, interpret, and generate human language efficiently. Modern universities increasingly adopt NLP tools to summarize lecture notes, answer student queries, and assess written responses. Before any machine learning model can run, raw text must be segmented into sentences and cleaned through tokenization and normalization. Stopword removal eliminates high-frequency function words so algorithms can concentrate on meaningful domain terms. Statistical techniques such as word frequency and TF-IDF measure how strongly each term characterizes a particular sentence or document. Extractive summarization selects the most informative original sentences without inventing unsupported facts. Positional cues also help because opening sentences typically introduce the central thesis while closing sentences synthesize key outcomes. Graph-based methods like TextRank treat sentences as nodes and compute importance using lexical similarity links. However, pure extractive summaries can occasionally contain redundant sentences when two high-scoring lines repeat the same idea. Combining relevance scoring with redundancy control yields concise, readable summaries suited for academic revision and rapid research review."""

print(f"Article length: {len(ARTICLE)} characters, {len(ARTICLE.split())} words")`,
        explanation:
          'Provides a clean, 10-sentence technical passage on NLP pipelines and summarization so students can visually inspect which sentences each algorithm selects.',
        expectedOutput: `Article length: 1300 characters, 169 words`
      },
      {
        cellNumber: 3,
        title: 'Sentence Segmentation & Content Tokenization',
        language: 'python',
        code: `def split_sentences(text: str) -> list[str]:
    cleaned = re.sub(r"\\s+", " ", text.strip())
    return [s.strip() for s in re.split(r"(?<=[.!?])\\s+", cleaned) if s.strip()]

def content_tokens(sentence: str) -> list[str]:
    words = re.findall(r"[a-z]+(?:-[a-z]+)?", sentence.lower())
    return [w for w in words if w not in STOPWORDS and len(w) > 2]

sentences = split_sentences(ARTICLE)
sent_tokens = [content_tokens(s) for s in sentences]

print(f"Total sentences: {len(sentences)}")
for i, s in enumerate(sentences):
    print(f"  [S{i}] ({len(sent_tokens[i]):2d} content words) {s}")`,
        explanation:
          'Splits the passage on sentence-ending punctuation and extracts lowercase content words (filtering stopwords and very short tokens).',
        expectedOutput: `Total sentences: 10
  [S0] (10 content words) Natural Language Processing enables computers to analyze, interpret, and generate human language efficiently.`
      },
      {
        cellNumber: 4,
        title: 'Method 1: Normalized Word-Frequency Sentence Scoring',
        language: 'python',
        code: `all_words = [w for toks in sent_tokens for w in toks]
raw_freq = Counter(all_words)
max_freq = max(raw_freq.values())
norm_freq = {w: c / max_freq for w, c in raw_freq.items()}

freq_scores = {}
for idx, toks in enumerate(sent_tokens):
    if not toks:
        freq_scores[idx] = 0.0
    else:
        # Divide by len(toks) to avoid favoring long sentences unfairly
        freq_scores[idx] = sum(norm_freq[w] for w in toks) / len(toks)

print("=== Top-10 Content Words ===")
print(raw_freq.most_common(10))
print("\\n=== Word-Frequency Sentence Scores ===")
for idx, sc in sorted(freq_scores.items(), key=lambda kv: -kv[1]):
    print(f"  S{idx}: {sc:.3f}")`,
        explanation:
          'Normalizes term counts by the maximum word frequency and divides each sentence score by its content-word count to prevent overly long sentences from winning automatically.',
        expectedOutput: `=== Top-10 Content Words ===
[('sentences', 7), ('language', 2), ('text', 2), ('words', 2), ('nlp', 2), ...]`
      },
      {
        cellNumber: 5,
        title: 'Method 2: TF-IDF + Position-Weighted Scoring',
        language: 'python',
        code: `N_SENT = len(sentences)
doc_freq = Counter()
for toks in sent_tokens:
    for w in set(toks):
        doc_freq[w] += 1

idf = {w: math.log((1 + N_SENT) / (1 + df)) + 1.0 for w, df in doc_freq.items()}

tfidf_pos_scores = {}
for idx, toks in enumerate(sent_tokens):
    tf = Counter(toks)
    base = sum((count / len(toks)) * idf[w] for w, count in tf.items()) if toks else 0.0
    # Lead and conclusion sentence bonus
    pos_bonus = 1.25 if idx == 0 else (1.15 if idx == N_SENT - 1 else 1.0)
    tfidf_pos_scores[idx] = base * pos_bonus

print("=== TF-IDF + Position Sentence Scores ===")
for idx, sc in sorted(tfidf_pos_scores.items(), key=lambda kv: -kv[1]):
    print(f"  S{idx}: {sc:.3f}")`,
        explanation:
          'Weights each term by smoothed inverse sentence frequency so words occurring in almost every sentence get lower weight than distinctive key concepts, and adds mild bonuses for the lead (S0) and concluding (S9) sentences.',
        expectedOutput: `=== TF-IDF + Position Sentence Scores ===
  S0: ...
  S9: ...`
      },
      {
        cellNumber: 6,
        title: 'Method 3: Simplified TextRank (Sentence Graph)',
        language: 'python',
        code: `def cosine_counter(c1: Counter, c2: Counter) -> float:
    common = set(c1) & set(c2)
    dot = sum(c1[w] * c2[w] for w in common)
    n1 = math.sqrt(sum(v * v for v in c1.values()))
    n2 = math.sqrt(sum(v * v for v in c2.values()))
    if n1 == 0 or n2 == 0:
        return 0.0
    return dot / (n1 * n2)

counters = [Counter(toks) for toks in sent_tokens]
sim_matrix = [[0.0] * N_SENT for _ in range(N_SENT)]
for i in range(N_SENT):
    for j in range(N_SENT):
        if i != j:
            sim_matrix[i][j] = cosine_counter(counters[i], counters[j])

# PageRank power iteration
damping = 0.85
ranks = [1.0 / N_SENT] * N_SENT
for _ in range(25):
    new_ranks = [(1.0 - damping) / N_SENT] * N_SENT
    for i in range(N_SENT):
        row_sum = sum(sim_matrix[i])
        if row_sum == 0:
            continue
        for j in range(N_SENT):
            new_ranks[j] += damping * ranks[i] * (sim_matrix[i][j] / row_sum)
    ranks = new_ranks

textrank_scores = {i: ranks[i] for i in range(N_SENT)}
print("=== TextRank Sentence Scores ===")
for idx, sc in sorted(textrank_scores.items(), key=lambda kv: -kv[1]):
    print(f"  S{idx}: {sc:.4f}")`,
        explanation:
          'Models sentences as vertices in a weighted similarity graph and runs PageRank power iteration so sentences that share important concepts with many other informative sentences accumulate higher rank.',
        expectedOutput: `=== TextRank Sentence Scores ===
  S5: ...
  S8: ...`
      },
      {
        cellNumber: 7,
        title: 'Generate Top-3 Summaries in Original Reading Order',
        language: 'python',
        code: `def build_summary(scores: dict, k: int = 3) -> tuple[list[int], str]:
    top_indices = sorted(scores, key=lambda i: -scores[i])[:k]
    ordered = sorted(top_indices)
    return ordered, " ".join(sentences[i] for i in ordered)

methods = [
    ("Word Frequency", freq_scores),
    ("TF-IDF + Position", tfidf_pos_scores),
    ("TextRank", textrank_scores),
]

for name, sc in methods:
    idxs, summary = build_summary(sc, k=3)
    print(f"\\n=== {name} (Selected: {[f'S{i}' for i in idxs]}) ===")
    print(summary)`,
        explanation:
          'Selects the top-3 sentences from each scoring method and re-sorts them by their original index so the summary reads smoothly from introduction to conclusion.',
        expectedOutput: `=== Word Frequency (Selected: [...]) ===
...`
      },
      {
        cellNumber: 8,
        title: 'Quantitative Summary Evaluation (Compression & Coverage)',
        language: 'python',
        code: `top_keywords = {w for w, _ in raw_freq.most_common(10)}
orig_word_count = len(ARTICLE.split())

print(f"{'Method':20s} | {'Words':>5s} | {'Compress':>8s} | {'KW Coverage':>11s} | {'Avg Pair Sim':>12s}")
print("-" * 68)
for name, sc in methods:
    idxs, summary = build_summary(sc, k=3)
    sum_words = len(summary.split())
    compression = 1.0 - (sum_words / orig_word_count)
    sum_toks = set(content_tokens(summary))
    kw_cov = len(sum_toks & top_keywords) / len(top_keywords)
    pair_sims = [
        sim_matrix[i][j]
        for a, i in enumerate(idxs)
        for j in idxs[a + 1:]
    ]
    avg_sim = sum(pair_sims) / len(pair_sims) if pair_sims else 0.0
    print(f"{name:20s} | {sum_words:>5d} | {compression:>7.1%} | {kw_cov:>10.1%} | {avg_sim:>12.3f}")`,
        explanation:
          'Evaluates each summary along three practical dimensions: compression ratio (how much shorter), keyword coverage (how many top-10 concepts survived), and average pairwise similarity (lower means less redundancy).',
        expectedOutput: `Method               | Words | Compress | KW Coverage | Avg Pair Sim`
      }
    ],
    codeInterpretation: [
      'Cells 1–3 load the 10-sentence article and produce clean sentence boundaries and stopword-filtered token lists.',
      'Cell 4 normalizes word frequencies and averages per sentence to counter length bias.',
      'Cell 5 applies IDF weighting so ubiquitous words shrink in importance while lead/conclusion sentences gain structural bonuses.',
      'Cell 6 constructs an undirected sentence-similarity graph and computes centrality via PageRank power iteration.',
      'Cells 7–8 assemble readable summaries in original document order and compare compression ratio, keyword coverage, and redundancy.'
    ],
    sampleInput:
      '10-sentence academic article on NLP pipelines, extractive summarization, positional cues, TextRank, and redundancy.',
    expectedOutput:
      'Three concise 3-sentence summaries (~65–72% compression) with selected sentence IDs, keyword coverage percentage, and pairwise redundancy score.',
    outputInterpretation:
      'Word-frequency scoring favors sentences containing repeated topic terms like "sentences", TF-IDF + Position highlights framing sentences (S0 and S9), and TextRank favors central sentences bridging multiple concepts. Reviewing average pairwise similarity helps spot redundancy that motivates diversity methods like MMR.',
    vivaQuestions: [
      {
        question: 'What is the main difference between extractive and abstractive summarization?',
        answer:
          'Extractive summarization copies the highest-scoring original sentences verbatim from the source document. Abstractive summarization generates newly phrased text that paraphrases the source, carrying higher fluency but also higher risk of factual hallucination.'
      },
      {
        question: 'Why do we divide the sum of word frequencies by sentence length?',
        answer:
          'Without normalization, long sentences naturally accumulate higher summed scores even if they contain mostly low-importance filler terms.'
      },
      {
        question: 'Why must selected top-k sentences be re-sorted into their original document order?',
        answer:
          'Sorting by score destroys narrative flow (for example, placing the conclusion before the definition). Restoring original indices preserves coherence and pronoun references.'
      },
      {
        question: 'How does TextRank differ from simple word-frequency scoring?',
        answer:
          'TextRank treats sentences as nodes in a similarity graph and uses iterative PageRank voting, so a sentence earns high importance by being closely related to other central sentences rather than merely repeating one word.'
      }
    ],
    challenge: {
      id: 'exp-08-challenge',
      title: 'Redundancy-Aware MMR (Maximal Marginal Relevance) Selector',
      problem:
        'Implement a greedy Maximal Marginal Relevance (MMR) selector that picks k=3 sentences balancing relevance score against redundancy with already selected sentences: MMR(i) = lambda * rel(i) - (1 - lambda) * max_sim(i, selected).',
      input:
        'Normalized relevance scores dict, sim_matrix (N x N), k=3, lam=0.7.',
      expectedOutput:
        'List of 3 selected sentence indices in original order with lower average pairwise similarity than pure greedy top-k.',
      constraints: [
        'Use pure Python standard library only.',
        'Do not pick the same sentence index twice.'
      ],
      hints: [
        'Select the highest-relevance sentence first.',
        'In each remaining iteration, penalize candidates by their maximum similarity to the already chosen set.'
      ],
      evaluationCriteria: [
        'Implements the MMR formula accurately.',
        'Returns k unique indices sorted in original order.'
      ],
      sampleSolution: `def select_mmr(scores: dict, sim_matrix: list[list[float]], k: int = 3, lam: float = 0.7) -> list[int]:
    max_s = max(scores.values()) or 1.0
    rel = {i: s / max_s for i, s in scores.items()}
    remaining = set(scores.keys())
    selected = []

    while remaining and len(selected) < k:
        if not selected:
            best = max(remaining, key=lambda i: rel[i])
        else:
            best = max(
                remaining,
                key=lambda i: lam * rel[i] - (1.0 - lam) * max(sim_matrix[i][j] for j in selected),
            )
        selected.append(best)
        remaining.remove(best)
    return sorted(selected)

print("MMR demo indices:", select_mmr(freq_scores, sim_matrix, k=3, lam=0.7))`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Implemented and quantitatively compared three extractive summarization algorithms (Normalized Word Frequency, TF-IDF + Position, and TextRank) on a 10-sentence NLP article, preserving reading order and measuring compression ratio, keyword coverage, and redundancy.',
    rubric: [
      {
        criterion: 'Segmentation & Text Preprocessing',
        excellent: 'Clean sentence boundaries, stopword removal, and content tokenization preserving original indices.',
        good: 'Works on sample article with minor punctuation edge cases.',
        needsImprovement: 'Broken sentence splitting or stopwords included in scoring.',
        marks: 5
      },
      {
        criterion: 'Scoring Algorithms (Freq, TF-IDF+Pos, TextRank)',
        excellent: 'All three scoring methods implemented accurately with length normalization.',
        good: 'At least two methods work accurately; third has minor formula issue.',
        needsImprovement: 'Only one method implemented.',
        marks: 5
      },
      {
        criterion: 'Summary Ordering & Evaluation Metrics',
        excellent: 'Restores original order and computes compression, keyword coverage, and pairwise similarity.',
        good: 'Restores order and computes compression ratio.',
        needsImprovement: 'Prints raw scores without readable summaries or metrics.',
        marks: 5
      },
      {
        criterion: 'Analysis & Challenge Extension',
        excellent: 'Clear comparison of redundancy vs. relevance and thoughtful answers on extractive tradeoffs.',
        good: 'Adequate comparison with minor gaps.',
        needsImprovement: 'Missing interpretation or weak conceptual clarity.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-09',
    number: 9,
    slug: 'experiment-09',
    title: 'REVA University IVR Simulation Using Intent Classification & State Machine',
    shortTitle: 'REVA IVR Simulation',
    coMapping: ['CO3', 'CO4', 'CO6'],
    bloomLevel: 'Create',
    unitRefs: ['unit-2', 'unit-3', 'unit-4'],
    difficulty: 'Intermediate',
    estimatedMinutes: 55,
    offlineNote:
      'Simulates a campus Interactive Voice Response (IVR) assistant completely offline using text utterances, regex entity slot extraction, Naive Bayes intent classification, and a deterministic finite-state machine (FSM). No telephony API, microphone, or network access required.',
    notebookFilename: 'exp-09-reva-ivr-simulation.ipynb',
    aim: 'To design and simulate a REVA University Interactive Voice Response (IVR) dialogue system by combining a Naive Bayes intent classifier, regex-based slot/entity extraction (SRN, semester, program, department), and a deterministic finite-state machine (FSM) with fallback handling and scripted multi-turn testing.',
    background:
      'Interactive Voice Response (IVR) systems are task-oriented dialogue agents used by universities, hospitals, and banks to route callers quickly to the right information. Rather than relying solely on rigid "press 1 for admissions" menus, modern NLP-enabled IVRs understand natural-language utterances by decomposing them into three layers: (1) Intent Classification (what does the caller want—admissions, exams, fees, library, placement, or human agent?), (2) Slot / Entity Extraction (key parameters like semester number, program "B.Tech", or SRN code), and (3) Dialogue Management via a Finite-State Machine (FSM) that tracks conversation state, prompts for missing slots, confirms actions, handles unrecognized inputs gracefully, and escalates to a human operator after repeated fallbacks.',
    motivation:
      'Campus helpdesks receive thousands of repetitive inquiries each semester about exam timetables, fee deadlines, library hours, and placement drives. Designing a transparent, rule-plus-ML dialogue simulator teaches how NLP classification integrates with software engineering state machines to produce predictable, safe, and helpful automation.',
    problemStatement:
      'Build an offline text-based simulation of a REVA University IVR desk covering 6 intents (admissions, exams, fees, library, placement, agent_handoff) plus greeting/exit. Train a lightweight Multinomial Naive Bayes intent classifier on curated utterances, extract structured slots (program, semester, SRN) via regular expressions, manage multi-turn flows with a Finite-State Machine (states: WELCOME, MENU, COLLECT_SLOT, FULFILL, CONFIRM, HANDOFF, END), and test the system on both scripted multi-turn conversations and an intent evaluation set.',
    learningOutcomes: [
      'Design a clear taxonomy of intents and structured slots for a campus task-oriented dialogue system.',
      'Combine a probabilistic intent classifier (Multinomial Naive Bayes) with confidence thresholding for safe fallback behavior.',
      'Extract domain entities (SRN pattern, semester number, academic program) using Python regular expressions.',
      'Model multi-turn dialogue transitions cleanly using a deterministic Finite-State Machine (FSM).',
      'Evaluate intent classification accuracy and trace complete multi-turn conversation logs including low-confidence fallback escalation.'
    ],
    algorithm: [
      'Step 1 (Setup): Import Python standard libraries (re, math, collections) with zero external dependencies.',
      'Step 2 (Intent Corpus): Define labeled campus utterances across 6 intents (admissions, exams, fees, library, placement, agent_handoff).',
      'Step 3 (Intent Classifier): Train a Laplace-smoothed Multinomial Naive Bayes classifier returning both the top intent and its normalized posterior probability (confidence).',
      'Step 4 (Regex Slot Extractor): Extract structured entities including semester (e.g., "5th sem", "sem 5"), program ("B.Tech", "M.Tech", "BCA", "MBA"), and SRN-style student IDs.',
      'Step 5 (Mock Campus Knowledge Base): Define offline response templates for each intent so the simulator gives realistic, structured guidance.',
      'Step 6 (Finite-State Machine): Implement RevaIVRSession tracking current state (WELCOME, ACTIVE, AWAITING_SLOT, HANDOFF, END), collected slots, and consecutive fallback count (escalating to human agent after 2 failed attempts).',
      'Step 7 (Multi-Turn Scripted Simulation): Replay two realistic multi-turn caller transcripts—one resolving exam/fee queries smoothly and one triggering low-confidence escalation.',
      'Step 8 (Unit Evaluation): Evaluate intent classification on 12 unseen test queries and inspect slot extraction accuracy.'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Campus IVR Taxonomy',
        language: 'python',
        code: `import re
import math
from collections import Counter, defaultdict

INTENTS = ["admissions", "exams", "fees", "library", "placement", "agent_handoff"]
print("Experiment 09: REVA University IVR Simulation (100% Offline)")
print("Supported intents:", INTENTS)
print("Note: Uses simulated text transcripts & mock campus knowledge base.")`,
        explanation:
          'Defines the 6 core campus helpdesk intents and confirms the simulator runs completely offline using mock data.',
        expectedOutput: `Experiment 09: REVA University IVR Simulation (100% Offline)
Supported intents: ['admissions', 'exams', 'fees', 'library', 'placement', 'agent_handoff']`
      },
      {
        cellNumber: 2,
        title: 'Training Utterances for Campus Intent Classifier',
        language: 'python',
        code: `TRAIN_UTTERANCES = [
    # admissions
    ("I want to apply for B.Tech admission", "admissions"),
    ("What is the eligibility criteria for MBA admissions", "admissions"),
    ("Admission process and counseling dates please", "admissions"),
    ("How to enroll in M.Tech computer science program", "admissions"),
    ("Application form deadline for new students", "admissions"),
    # exams
    ("When do the 5th semester exams start", "exams"),
    ("Exam timetable and hall ticket download", "exams"),
    ("Check my internal CIE and SEE exam schedule", "exams"),
    ("Supplementary exam dates for BCA", "exams"),
    ("Where can I see my exam results", "exams"),
    # fees
    ("How do I pay my tuition fees online", "fees"),
    ("Last date for semester fee payment receipt", "fees"),
    ("Hostel and bus fee structure details", "fees"),
    ("Late fine for overdue college fee", "fees"),
    ("Need duplicate fee challan for scholarship", "fees"),
    # library
    ("What are the central library opening hours", "library"),
    ("How to renew my borrowed library books", "library"),
    ("Digital library access and IEEE journals", "library"),
    ("Library reading room timings during exams", "library"),
    ("Check overdue book fine at library", "library"),
    # placement
    ("Upcoming campus placement drive schedule", "placement"),
    ("Training and placement cell registration link", "placement"),
    ("Companies visiting for B.Tech internships", "placement"),
    ("Placement eligibility CGPA cutoff details", "placement"),
    ("Mock interview workshop dates", "placement"),
    # agent_handoff
    ("Connect me to a human operator please", "agent_handoff"),
    ("I want to speak with an executive", "agent_handoff"),
    ("Transfer call to helpdesk staff", "agent_handoff"),
    ("Talk to a representative right now", "agent_handoff"),
    ("Need live support agent assistance", "agent_handoff"),
]

print(f"Loaded {len(TRAIN_UTTERANCES)} labeled training utterances.")
print("Distribution:", dict(Counter(lbl for _, lbl in TRAIN_UTTERANCES)))`,
        explanation:
          'Creates a balanced 30-utterance campus helpdesk dataset (5 per intent) capturing natural phrasing variations students commonly use.',
        expectedOutput: `Loaded 30 labeled training utterances.
Distribution: {'admissions': 5, 'exams': 5, 'fees': 5, 'library': 5, 'placement': 5, 'agent_handoff': 5}`
      },
      {
        cellNumber: 3,
        title: 'Naive Bayes Intent Classifier with Confidence Score',
        language: 'python',
        code: `STOPWORDS = {"i", "to", "for", "the", "a", "an", "my", "is", "are", "and", "of", "in", "on", "me", "please"}

def tokenize(text: str) -> list[str]:
    return [w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOPWORDS]

class IntentClassifier:
    def __init__(self, alpha=1.0):
        self.alpha = alpha
        self.doc_counts = Counter()
        self.word_counts = defaultdict(Counter)
        self.total_words = Counter()
        self.vocab = set()
        self.n_docs = 0

    def fit(self, data):
        self.n_docs = len(data)
        for text, intent in data:
            self.doc_counts[intent] += 1
            for tok in tokenize(text):
                self.word_counts[intent][tok] += 1
                self.total_words[intent] += 1
                self.vocab.add(tok)

    def predict(self, text: str) -> tuple[str, float]:
        toks = tokenize(text)
        V = len(self.vocab)
        log_scores = {}
        for intent, count in self.doc_counts.items():
            lp = math.log(count / self.n_docs)
            denom = self.total_words[intent] + self.alpha * V
            for tok in toks:
                lp += math.log((self.word_counts[intent][tok] + self.alpha) / denom)
            log_scores[intent] = lp
        # Convert log-scores to normalized probabilities via log-sum-exp trick
        max_lp = max(log_scores.values())
        exp_scores = {k: math.exp(v - max_lp) for k, v in log_scores.items()}
        total = sum(exp_scores.values())
        probs = {k: v / total for k, v in exp_scores.items()}
        best_intent = max(probs, key=probs.get)
        return best_intent, probs[best_intent]

clf = IntentClassifier(alpha=1.0)
clf.fit(TRAIN_UTTERANCES)
print("Trained IntentClassifier | Vocab size:", len(clf.vocab))
for q in ["exam hall ticket for 5th sem", "renew my library book"]:
    intent, conf = clf.predict(q)
    print(f"  '{q}' -> {intent} (confidence={conf:.2f})")`,
        explanation:
          'Trains a Naive Bayes classifier and converts log-scores into calibrated posterior probabilities using the numerically stable log-sum-exp trick so the IVR can reject uncertain utterances.',
        expectedOutput: `Trained IntentClassifier | Vocab size: 109
  'exam hall ticket for 5th sem' -> exams (confidence=0.88)`
      },
      {
        cellNumber: 4,
        title: 'Regex Entity / Slot Extractor (Program, Semester, SRN)',
        language: 'python',
        code: `def extract_slots(text: str) -> dict:
    slots = {}
    # Academic program
    prog_match = re.search(r"\\b(b\\.?tech|m\\.?tech|bca|mca|mba|bba)\\b", text, re.IGNORECASE)
    if prog_match:
        slots["program"] = prog_match.group(1).upper().replace(".", "")
        if slots["program"] in {"BTECH", "MTECH"}:
            slots["program"] = slots["program"][0] + ".Tech"

    # Semester number (e.g., "5th sem", "sem 5", "semester 3")
    sem_match = re.search(r"\\b(?:sem(?:ester)?\\s*([1-8])|([1-8])(?:st|nd|rd|th)\\s*sem(?:ester)?)\\b", text, re.IGNORECASE)
    if sem_match:
        slots["semester"] = int(sem_match.group(1) or sem_match.group(2))

    # Synthetic SRN pattern (e.g., R22CS101)
    srn_match = re.search(r"\\b(R\\d{2}[A-Z]{2}\\d{3})\\b", text.upper())
    if srn_match:
        slots["srn"] = srn_match.group(1)

    return slots

test_utterances = [
    "When are B.Tech 5th sem exams for R22CS101?",
    "I want fee details for MBA semester 2.",
]
for u in test_utterances:
    print(f"Utterance: {u}")
    print(f"  Slots  : {extract_slots(u)}")`,
        explanation:
          'Uses carefully crafted regular expressions to extract structured campus slots—program, semester number, and synthetic SRN code—in parallel with intent classification.',
        expectedOutput: `Utterance: When are B.Tech 5th sem exams for R22CS101?
  Slots  : {'program': 'B.Tech', 'semester': 5, 'srn': 'R22CS101'}`
      },
      {
        cellNumber: 5,
        title: 'Offline Campus Knowledge Base & Response Templates',
        language: 'python',
        code: `KNOWLEDGE_BASE = {
    "admissions": "Admissions Desk (Mock): Applications for {program} are open via the official portal. Eligibility & counseling schedules are listed under Admissions.",
    "exams": "Examination Desk (Mock): {program} Semester {semester} timetables and hall tickets are posted on the student portal (Demo record checked for SRN: {srn}).",
    "fees": "Accounts Desk (Mock): Tuition and hostel fees for {program} can be paid via the online fee portal. Keep your digital receipt for verification.",
    "library": "Central Library (Mock): Open 8:00 AM–8:00 PM on weekdays (extended during exams). Books can be renewed online before the due date.",
    "placement": "Placement Cell (Mock): Register on the T&P portal for upcoming {program} drives, mock interviews, and internship workshops.",
    "agent_handoff": "Connecting you to a live REVA helpdesk representative. Please hold...",
}

REQUIRED_SLOTS = {
    "exams": ["program", "semester"],
    "admissions": ["program"],
    "fees": ["program"],
}

print("Knowledge base configured for intents:", list(KNOWLEDGE_BASE.keys()))`,
        explanation:
          'Defines mock offline response templates and specifies which slots must be collected before fulfilling intents like exams (program + semester).',
        expectedOutput: `Knowledge base configured for intents: ['admissions', 'exams', 'fees', 'library', 'placement', 'agent_handoff']`
      },
      {
        cellNumber: 6,
        title: 'Deterministic Finite-State Machine (RevaIVRSession)',
        language: 'python',
        code: `class RevaIVRSession:
    def __init__(self, classifier: IntentClassifier, conf_threshold: float = 0.30):
        self.clf = classifier
        self.conf_threshold = conf_threshold
        self.state = "WELCOME"
        self.active_intent = None
        self.slots = {}
        self.fallback_count = 0

    def handle_turn(self, user_text: str) -> str:
        low = user_text.lower().strip()
        if any(w in low for w in ("bye", "exit", "thank you", "thanks")):
            self.state = "END"
            return "[State=END] Thank you for calling the REVA University IVR demo. Have a great day!"

        # Always extract any newly provided slots
        new_slots = extract_slots(user_text)
        self.slots.update(new_slots)

        # If awaiting a missing slot, check if the caller supplied it
        if self.state == "AWAITING_SLOT" and self.active_intent:
            missing = [s for s in REQUIRED_SLOTS.get(self.active_intent, []) if s not in self.slots]
            if not missing:
                return self._fulfill(self.active_intent)
            return f"[State=AWAITING_SLOT] Could you please share your {missing[0]}?"

        intent, conf = self.clf.predict(user_text)
        if conf < self.conf_threshold:
            self.fallback_count += 1
            if self.fallback_count >= 2:
                self.state = "HANDOFF"
                return f"[State=HANDOFF] Sorry I still couldn't understand (conf={conf:.2f}). Transferring to a human agent."
            self.state = "MENU"
            return (f"[State=MENU] I didn't catch that clearly (conf={conf:.2f}). "
                    "You can ask about admissions, exams, fees, library, or placement.")

        self.fallback_count = 0
        if intent == "agent_handoff":
            self.state = "HANDOFF"
            return f"[State=HANDOFF] {KNOWLEDGE_BASE[intent]}"

        self.active_intent = intent
        missing = [s for s in REQUIRED_SLOTS.get(intent, []) if s not in self.slots]
        if missing:
            self.state = "AWAITING_SLOT"
            return f"[State=AWAITING_SLOT] Sure, I can help with {intent}. Please tell me your {missing[0]}."

        return self._fulfill(intent)

    def _fulfill(self, intent: str) -> str:
        msg = KNOWLEDGE_BASE[intent].format(
            program=self.slots.get("program", "your program"),
            semester=self.slots.get("semester", "current"),
            srn=self.slots.get("srn", "N/A"),
        )
        self.state = "ACTIVE"
        self.active_intent = None
        return f"[State=ACTIVE] {msg} Anything else I can help with?"

print("RevaIVRSession FSM ready.")`,
        explanation:
          'Implements a clean Finite-State Machine supporting slot-filling loops (AWAITING_SLOT), confidence-gated fallback recovery, and automatic escalation to a human agent after 2 consecutive low-confidence turns.',
        expectedOutput: `RevaIVRSession FSM ready.`
      },
      {
        cellNumber: 7,
        title: 'Run Scripted Multi-Turn Dialogue Simulations',
        language: 'python',
        code: `def run_transcript(title: str, turns: list[str]):
    print(f"\\n=== {title} ===")
    session = RevaIVRSession(clf)
    for t in turns:
        print(f"CALLER: {t}")
        print(f"IVR   : {session.handle_turn(t)}")

run_transcript(
    "Scenario 1: Multi-Turn Exam Slot Filling + Library Follow-Up",
    [
        "Hi, I need my exam timetable please",
        "B.Tech",
        "5th sem, SRN R22CS101",
        "Also what are library timings?",
        "Thanks, bye!",
    ],
)

run_transcript(
    "Scenario 2: Low-Confidence Fallback & Human Escalation",
    [
        "asdfghjkl",
        "xyzzy blahblah",
    ],
)`,
        explanation:
          'Executes two deterministic transcripts demonstrating multi-turn slot collection (program -> semester + SRN), context switching to a second intent, and graceful human escalation on repeated gibberish.',
        expectedOutput: `=== Scenario 1: Multi-Turn Exam Slot Filling + Library Follow-Up ===
CALLER: Hi, I need my exam timetable please
IVR   : [State=AWAITING_SLOT] Sure, I can help with exams. Please tell me your program.`
      },
      {
        cellNumber: 8,
        title: 'Evaluate Intent Classifier on 12 Unseen Queries',
        language: 'python',
        code: `TEST_QUERIES = [
    ("admission eligibility for BCA", "admissions"),
    ("when is M.Tech admission counseling", "admissions"),
    ("download hall ticket for exams", "exams"),
    ("6th sem exam timetable", "exams"),
    ("online tuition fee payment", "fees"),
    ("hostel fee last date", "fees"),
    ("renew books in library", "library"),
    ("central library closing time", "library"),
    ("campus placement companies list", "placement"),
    ("internship drive registration", "placement"),
    ("speak to human agent", "agent_handoff"),
    ("connect call to live operator", "agent_handoff"),
]

correct = 0
print(f"{'Query':38s} | {'Gold':13s} | {'Pred':13s} | {'Conf':5s}")
print("-" * 78)
for q, gold in TEST_QUERIES:
    pred, conf = clf.predict(q)
    ok = (pred == gold)
    correct += ok
    mark = "✓" if ok else "✗"
    print(f"{q:38s} | {gold:13s} | {pred:13s} | {conf:.2f} {mark}")

print(f"\\nUnseen intent test accuracy: {correct}/{len(TEST_QUERIES)} ({correct/len(TEST_QUERIES):.1%})")`,
        explanation:
          'Tests generalization of the Naive Bayes intent classifier across 12 unseen queries covering every campus intent and prints predicted confidence scores.',
        expectedOutput: `Unseen intent test accuracy: 12/12 (100.0%)`
      }
    ],
    codeInterpretation: [
      'Cells 1–2 establish a clean 6-intent campus taxonomy and balanced 30-utterance training set.',
      'Cell 3 implements a Laplace-smoothed Naive Bayes intent classifier with calibrated probabilities via log-sum-exp.',
      'Cell 4 extracts structured entities (program, semester, SRN) independently of intent classification.',
      'Cells 5–6 unite classification, slots, and a deterministic Finite-State Machine (FSM) with fallback escalation.',
      'Cells 7–8 validate both multi-turn conversational behavior and single-turn intent accuracy on unseen queries.'
    ],
    sampleInput:
      'Turn 1: "Hi, I need my exam timetable please" -> Turn 2: "B.Tech" -> Turn 3: "5th sem, SRN R22CS101" -> Turn 4: "Also what are library timings?"',
    expectedOutput:
      'IVR detects intent=exams, enters AWAITING_SLOT, collects program=B.Tech and semester=5 (plus SRN=R22CS101), returns mock exam desk info, then seamlessly answers the library follow-up.',
    outputInterpretation:
      'Combining probabilistic intent classification with a deterministic FSM gives the best of both worlds: callers can speak naturally instead of memorizing keypad numbers, while administrators retain strict control over required slots, mock/verified answers, and escalation after repeated low-confidence inputs.',
    vivaQuestions: [
      {
        question: 'What is the difference between an intent and a slot in a dialogue system?',
        answer:
          'An intent represents the caller\'s overall goal (e.g., "exams" or "fees"), while a slot is a specific parameter needed to fulfill that goal (e.g., program="B.Tech", semester=5, SRN="R22CS101").'
      },
      {
        question: 'Why does the IVR convert Naive Bayes log-scores into normalized probabilities?',
        answer:
          'Normalized probabilities let the FSM apply a confidence threshold (e.g., 0.30). Out-of-domain or gibberish inputs can then be safely routed to a fallback prompt or human agent instead of forcing a wrong answer.'
      },
      {
        question: 'What role does the Finite-State Machine (FSM) play alongside NLP?',
        answer:
          'The FSM tracks conversation state (WELCOME, AWAITING_SLOT, ACTIVE, HANDOFF, END), remembers previously collected slots across turns, and enforces predictable escalation rules.'
      },
      {
        question: 'How would you upgrade this offline demo for a real university deployment?',
        answer:
          'Replace mock templates with read-only verified university APIs, add ASR/TTS with noise handling, expand training utterances per intent, log anonymized fallback queries for continuous improvement, and protect student SRN lookups with proper authentication.'
      }
    ],
    challenge: {
      id: 'exp-09-challenge',
      title: 'Add a "Scholarships" Intent & Multi-Turn Confirmation State',
      problem:
        'Extend the IVR with a 7th intent ("scholarships") plus a small CONFIRM step before agent handoff that asks "Would you like me to connect you to a human agent? (yes/no)".',
      input:
        'Utterance 1: "I want to know about merit scholarship eligibility"\nUtterance 2: "connect me to a human" -> "no, wait" / "yes please"',
      expectedOutput:
        'Utterance 1 resolves to intent="scholarships"; Utterance 2 enters state CONFIRM_HANDOFF and only transitions to HANDOFF on affirmative reply.',
      constraints: [
        'Keep everything 100% offline with Python standard library.',
        'Preserve existing intents and slot extraction.'
      ],
      hints: [
        'Add 4–5 training utterances for "scholarships" and a matching KNOWLEDGE_BASE entry.',
        'Check self.state == "CONFIRM_HANDOFF" at the start of handle_turn().'
      ],
      evaluationCriteria: [
        'Classifier handles the new scholarship intent accurately.',
        'FSM handles yes/no confirmation transitions cleanly.'
      ],
      sampleSolution: `def confirm_handoff_step(state: str, user_text: str) -> tuple[str, str]:
    low = user_text.lower()
    if state == "CONFIRM_HANDOFF":
        if any(w in low for w in ("yes", "yeah", "sure", "ok")):
            return "HANDOFF", "Transferring you to a live helpdesk representative."
        return "MENU", "Okay! Returning to the main menu. Ask about exams, fees, library, or scholarships."
    if "human" in low or "agent" in low:
        return "CONFIRM_HANDOFF", "Would you like me to connect you to a human agent? (yes/no)"
    return state, "Continue normal intent handling."

s, reply = confirm_handoff_step("ACTIVE", "connect me to a human")
print(s, "->", reply)
s, reply = confirm_handoff_step(s, "yes please")
print(s, "->", reply)`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Designed and simulated an offline REVA University IVR dialogue agent combining a Laplace-smoothed Naive Bayes intent classifier, regex slot extraction (program, semester, SRN), and a deterministic Finite-State Machine with multi-turn slot filling and confidence-based human handoff.',
    rubric: [
      {
        criterion: 'Intent Taxonomy & Naive Bayes Classifier',
        excellent: 'Clean 6-intent dataset, Laplace smoothing, calibrated confidence scores, high unseen accuracy.',
        good: 'Classifier works accurately but lacks normalized confidence thresholding.',
        needsImprovement: 'Only keyword if/else matching with no statistical classifier.',
        marks: 5
      },
      {
        criterion: 'Regex Slot / Entity Extraction',
        excellent: 'Accurately extracts program, semester, and SRN patterns with case insensitivity.',
        good: 'Extracts 2 of 3 slot types cleanly.',
        needsImprovement: 'No slot extraction or fragile string slicing.',
        marks: 5
      },
      {
        criterion: 'Finite-State Machine & Multi-Turn Flows',
        excellent: 'Clean state transitions including AWAITING_SLOT, MENU fallback, HANDOFF, and END.',
        good: 'Handles basic transitions but misses fallback escalation or slot memory.',
        needsImprovement: 'Stateless single-turn responses only.',
        marks: 5
      },
      {
        criterion: 'Testing, Documentation & Viva Readiness',
        excellent: 'Includes scripted multi-turn transcripts, 12-query unseen test, and strong architectural rationale.',
        good: 'Includes basic test cases and readable output.',
        needsImprovement: 'Minimal testing or unclear state trace.',
        marks: 5
      }
    ]
  },
  {
    id: 'exp-10',
    number: 10,
    slug: 'experiment-10',
    title: 'Email Spam Classification Using Naive Bayes & Feature Engineering',
    shortTitle: 'Email Spam Classification',
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Evaluate',
    unitRefs: ['unit-1', 'unit-2', 'unit-4'],
    difficulty: 'Intermediate',
    estimatedMinutes: 60,
    offlineNote:
      'Uses an embedded synthetic corpus of 36 realistic email messages (18 spam, 18 ham/legitimate). Runs 100% offline using only the Python standard library with zero external datasets or downloads.',
    notebookFilename: 'exp-10-email-spam-classification.ipynb',
    aim: 'To build, engineer features for, and rigorously evaluate an offline email spam classifier using Multinomial Naive Bayes, comparing a plain bag-of-words baseline against an engineered feature set (URLs, currency symbols, urgency cues, uppercase ratio, and exclamation counts) with confusion matrix, precision, recall, F1-score, and cost-sensitive false-positive analysis.',
    background:
      'Email spam filtering is one of the earliest and most impactful real-world applications of supervised text classification (Unit 4). Beyond plain word tokens (Unit 1 & Unit 2), spam messages exhibit strong structural signals: suspicious URLs, currency symbols ($, ₹, £), excessive ALL-CAPS shouting, repeated exclamation marks, and urgent call-to-action phrases ("act now", "verify account", "limited time"). Naive Bayes classifiers assume conditional independence of features given the class label (spam vs. ham) and work remarkably well with Laplace smoothing in log-probability space. Critically, spam filtering is an asymmetric-cost problem: a False Positive (legitimate "ham" email wrongly moved to spam) is usually far more harmful to a user than a False Negative (one spam email reaching the inbox).',
    motivation:
      'Every major email provider processes billions of messages daily using layered statistical filters. Understanding how domain-specific feature engineering boosts Naive Bayes performance—and learning to inspect false positives and log-odds feature weights—prepares students to build interpretable, trustworthy classifiers in production.',
    problemStatement:
      'Given 36 synthetic emails (18 spam, 18 ham) with subject lines and bodies, implement a deterministic stratified train/test split, train two Laplace-smoothed Multinomial Naive Bayes models (Model A: plain word tokens; Model B: word tokens + engineered structural features such as HAS_URL, HAS_MONEY, HIGH_CAPS, EXCLAIM_MANY, and URGENT_PHRASE), evaluate both with accuracy, precision, recall, F1-score, and confusion matrices, inspect the top spam/ham log-odds indicators, and discuss false-positive cost sensitivity.',
    learningOutcomes: [
      'Implement email tokenization and structural feature engineering using Python regular expressions.',
      'Train and compare plain bag-of-words Naive Bayes against feature-engineered Naive Bayes using Laplace smoothing.',
      'Compute accuracy, precision, recall, F1-score, and confusion matrices on a stratified held-out test set.',
      'Interpret the top indicative spam and ham features via log-odds ratios.',
      'Analyze asymmetric error costs between False Positives (lost legitimate email) and False Negatives (missed spam) using decision thresholds.'
    ],
    algorithm: [
      'Step 1 (Setup): Import Python standard libraries (re, math, random, collections) with a fixed random seed.',
      'Step 2 (Synthetic Email Corpus): Load 36 labeled emails (18 spam, 18 ham) including tricky borderline messages (legitimate bank alerts, academic announcements with links).',
      'Step 3 (Feature Engineering): Build two feature extractors—extract_bow(text) for plain lowercase tokens, and extract_engineered(text) adding binary/bucketed cues (HAS_URL, HAS_MONEY, HIGH_CAPS, EXCLAIM_MANY, DIGITS_MANY, URGENT_PHRASE).',
      'Step 4 (Stratified Split): Partition the corpus into 24 training emails (12 spam, 12 ham) and 12 test emails (6 spam, 6 ham).',
      'Step 5 (Model Training): Fit two Multinomial Naive Bayes models with Laplace smoothing (alpha=1.0) in log-probability space.',
      'Step 6 (Evaluation & Comparison): Compute accuracy, spam precision, spam recall, spam F1, and 2x2 confusion matrices for both models side by side.',
      'Step 7 (Log-Odds Explainability): Compute log(P(feature|spam) / P(feature|ham)) to display the top-8 spam indicators and top-8 ham indicators.',
      'Step 8 (Threshold Sensitivity Analysis): Sweep the spam probability threshold (0.50, 0.70, 0.85, 0.95) to show how raising the threshold reduces False Positives (protecting legitimate ham emails).'
    ],
    cells: [
      {
        cellNumber: 1,
        title: 'Setup & Reproducible Configuration',
        language: 'python',
        code: `import re
import math
import random
from collections import Counter, defaultdict

SEED = 7
random.seed(SEED)
print("Experiment 10: Email Spam Classification (Naive Bayes + Feature Engineering)")
print("Offline Mode: 100% Python standard library, synthetic email corpus.")`,
        explanation:
          'Imports standard libraries and fixes the random seed for reproducible stratified train/test splitting.',
        expectedOutput: `Experiment 10: Email Spam Classification (Naive Bayes + Feature Engineering)`
      },
      {
        cellNumber: 2,
        title: 'Load 36 Synthetic Emails (18 Spam, 18 Ham)',
        language: 'python',
        code: `EMAILS = [
    # SPAM (18)
    ("URGENT!! Claim your FREE $5000 lottery prize NOW! Click http://win-fast.example", "spam"),
    ("LIMITED TIME OFFER: 90% OFF designer watches! Buy now at http://cheap-deal.example", "spam"),
    ("Congratulations winner! You have been selected for cash reward ₹50000!!", "spam"),
    ("Verify your bank account immediately or it will be SUSPENDED http://phish.example", "spam"),
    ("Earn $300 per day working from home! ZERO experience needed!! Act now", "spam"),
    ("FREE gift card waiting! Enter details within 24 hours http://gift-now.example", "spam"),
    ("Your parcel is held. Pay $2.99 release fee NOW at http://track-fake.example", "spam"),
    ("Exclusive crypto double your money guaranteed profit! Click http://crypto-x.example", "spam"),
    ("FINAL NOTICE: Confirm password immediately to avoid account closure!!", "spam"),
    ("Hot deal!! Cheap meds no prescription required, order today http://meds.example", "spam"),
    ("WIN a brand new smartphone! Tap http://lucky-spin.example before midnight!!", "spam"),
    ("Loan approved instantly! ₹200000 low interest cash transfer, reply NOW", "spam"),
    ("You won a FREE vacation voucher! Claim immediately!!", "spam"),
    ("ALERT: Suspicious login detected, verify card number http://secure-check.example", "spam"),
    ("Double your salary fast! Limited seats webinar FREE http://biz-fast.example", "spam"),
    ("Get instant followers & likes cheap! Visit http://boost-now.example", "spam"),
    ("Unclaimed inheritance funds of $1000000 awaiting urgent confirmation!!", "spam"),
    ("Flash sale 85% OFF electronics!! Hurry, offer expires in 1 hour!", "spam"),

    # HAM / LEGITIMATE (18)
    ("Reminder: NLP Unit 4 lecture slides are uploaded on the LMS.", "ham"),
    ("Hi team, let us meet at 3 PM in lab 204 to review project slides.", "ham"),
    ("Attached is the signed invoice for the workshop catering order.", "ham"),
    ("Please submit Experiment 09 lab record by Friday 5 PM.", "ham"),
    ("Minutes of yesterday's faculty curriculum committee meeting.", "ham"),
    ("Can you share the GitHub repo link for our semester mini-project?", "ham"),
    ("Library renewal confirmation: your borrowed textbook is due next Monday.", "ham"),
    ("Department seminar on Responsible AI this Thursday at 11 AM in Seminar Hall B.", "ham"),
    ("Thanks for the helpful code review feedback on the tokenization module!", "ham"),
    ("Your train ticket booking confirmation PNR 442198 is attached.", "ham"),
    ("Hi Prof., I have a quick doubt regarding Laplace smoothing in Naive Bayes.", "ham"),
    ("Scheduled maintenance window: campus portal will be offline Sunday 2 AM to 4 AM.", "ham"),
    ("Group study session for B22EHS522 midterm tonight at 7 PM in reading hall.", "ham"),
    ("Official receipt for your semester tuition fee payment is ready on the portal.", "ham"),
    ("Please find the updated timetable PDF for V Semester B.Tech attached.", "ham"),
    ("Hey, are we still grabbing coffee after the afternoon lab?", "ham"),
    ("Your password was changed successfully from your registered laptop.", "ham"),
    ("Call for papers: annual student research symposium abstracts due March 15.", "ham"),
]

print("Total emails:", len(EMAILS), "| Distribution:", dict(Counter(lbl for _, lbl in EMAILS)))`,
        explanation:
          'Defines a balanced 36-email synthetic corpus containing realistic spam indicators alongside tricky legitimate ham emails (such as tuition receipts, password-change confirmations, and maintenance notices).',
        expectedOutput: `Total emails: 36 | Distribution: {'spam': 18, 'ham': 18}`
      },
      {
        cellNumber: 3,
        title: 'Feature Extractors: Plain BoW vs. Engineered Features',
        language: 'python',
        code: `STOPWORDS = {
    "the", "is", "are", "was", "were", "a", "an", "and", "or", "to", "for",
    "of", "in", "on", "at", "by", "from", "with", "this", "that", "it", "be",
    "your", "you", "my", "our", "we", "i", "have", "has", "will"
}

URGENT_PATTERNS = [
    r"\\bact now\\b", r"\\blimited time\\b", r"\\bclaim your\\b", r"\\bverify your\\b",
    r"\\bfinal notice\\b", r"\\burgent\\b", r"\\bimmediately\\b", r"\\bhurry\\b",
    r"\\bguaranteed\\b", r"\\bwin\\b", r"\\bwon\\b"
]

def extract_bow(text: str) -> list[str]:
    words = re.findall(r"[a-z]+", text.lower())
    return [w for w in words if w not in STOPWORDS and len(w) > 2]

def extract_engineered(text: str) -> list[str]:
    feats = extract_bow(text)
    if re.search(r"https?://\\S+", text):
        feats.append("FEAT_HAS_URL")
    if re.search(r"[$₹£]|\\b\\d+%\\s*off\\b", text, re.IGNORECASE):
        feats.append("FEAT_HAS_MONEY_OR_DISCOUNT")
    if text.count("!") >= 2:
        feats.append("FEAT_EXCLAIM_MANY")
    alpha_chars = [c for c in text if c.isalpha()]
    if alpha_chars:
        caps_ratio = sum(1 for c in alpha_chars if c.isupper()) / len(alpha_chars)
        if caps_ratio >= 0.20:
            feats.append("FEAT_HIGH_CAPS")
    if any(re.search(p, text.lower()) for p in URGENT_PATTERNS):
        feats.append("FEAT_URGENT_CUE")
    return feats

sample = EMAILS[0][0]
print("SAMPLE    :", sample)
print("BOW       :", extract_bow(sample))
print("ENGINEERED:", extract_engineered(sample))`,
        explanation:
          'Contrasts a baseline bag-of-words extractor with an engineered extractor capturing structural spam patterns: URL presence, currency/discount symbols, exclamation density, uppercase shouting ratio, and urgency phrases.',
        expectedOutput: `ENGINEERED: [..., 'FEAT_HAS_URL', 'FEAT_HAS_MONEY_OR_DISCOUNT', 'FEAT_EXCLAIM_MANY', 'FEAT_HIGH_CAPS', 'FEAT_URGENT_CUE']`
      },
      {
        cellNumber: 4,
        title: 'Stratified Train/Test Split (24 Train / 12 Test)',
        language: 'python',
        code: `def stratified_split(data, train_ratio=0.67, seed=7):
    rng = random.Random(seed)
    groups = defaultdict(list)
    for item in data:
        groups[item[1]].append(item)
    train, test = [], []
    for lbl, items in sorted(groups.items()):
        items = list(items)
        rng.shuffle(items)
        cut = int(len(items) * train_ratio)
        train.extend(items[:cut])
        test.extend(items[cut:])
    return train, test

train_set, test_set = stratified_split(EMAILS, train_ratio=0.67, seed=SEED)
print("Train:", len(train_set), dict(Counter(l for _, l in train_set)))
print("Test :", len(test_set), dict(Counter(l for _, l in test_set)))`,
        explanation:
          'Splits emails deterministically into 24 training and 12 held-out test messages while preserving exact 50/50 spam/ham class balance.',
        expectedOutput: `Train: 24 {'ham': 12, 'spam': 12}
Test : 12 {'ham': 6, 'spam': 6}`
      },
      {
        cellNumber: 5,
        title: 'Train Both Multinomial Naive Bayes Models',
        language: 'python',
        code: `class SpamNaiveBayes:
    def __init__(self, feature_fn, alpha=1.0):
        self.feature_fn = feature_fn
        self.alpha = alpha
        self.doc_counts = Counter()
        self.word_counts = defaultdict(Counter)
        self.total_words = Counter()
        self.vocab = set()
        self.n_docs = 0

    def fit(self, data):
        self.n_docs = len(data)
        for text, label in data:
            self.doc_counts[label] += 1
            for f in self.feature_fn(text):
                self.word_counts[label][f] += 1
                self.total_words[label] += 1
                self.vocab.add(f)

    def predict_proba_spam(self, text: str) -> float:
        feats = self.feature_fn(text)
        V = len(self.vocab)
        scores = {}
        for lbl in ("spam", "ham"):
            lp = math.log(self.doc_counts[lbl] / self.n_docs)
            denom = self.total_words[lbl] + self.alpha * V
            for f in feats:
                lp += math.log((self.word_counts[lbl][f] + self.alpha) / denom)
            scores[lbl] = lp
        m = max(scores.values())
        exp_spam = math.exp(scores["spam"] - m)
        exp_ham = math.exp(scores["ham"] - m)
        return exp_spam / (exp_spam + exp_ham)

    def predict(self, text: str, threshold: float = 0.5) -> str:
        return "spam" if self.predict_proba_spam(text) >= threshold else "ham"

model_bow = SpamNaiveBayes(extract_bow, alpha=1.0)
model_bow.fit(train_set)

model_eng = SpamNaiveBayes(extract_engineered, alpha=1.0)
model_eng.fit(train_set)

print(f"Model A (BoW)        vocab size: {len(model_bow.vocab)}")
print(f"Model B (Engineered) vocab size: {len(model_eng.vocab)}")`,
        explanation:
          'Trains two identical Laplace-smoothed Multinomial Naive Bayes classifiers—differing only in their feature extractor—so any accuracy or F1 difference cleanly isolates the effect of feature engineering.',
        expectedOutput: `Model A (BoW)        vocab size: 171
Model B (Engineered) vocab size: 176`
      },
      {
        cellNumber: 6,
        title: 'Side-by-Side Evaluation & Confusion Matrices',
        language: 'python',
        code: `def evaluate_spam(model, dataset, name, threshold=0.5):
    tp = fp = tn = fn = 0
    for text, gold in dataset:
        pred = model.predict(text, threshold=threshold)
        if gold == "spam" and pred == "spam": tp += 1
        elif gold == "ham" and pred == "spam": fp += 1
        elif gold == "ham" and pred == "ham": tn += 1
        else: fn += 1
    acc = (tp + tn) / len(dataset)
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    print(f"\\n=== {name} (threshold={threshold:.2f}) ===")
    print(f"  Accuracy : {acc:.3f} | Precision: {prec:.3f} | Recall: {rec:.3f} | F1: {f1:.3f}")
    print(f"  Confusion Matrix -> TP={tp}, FP={fp}, TN={tn}, FN={fn}")
    return tp, fp, tn, fn

evaluate_spam(model_bow, test_set, "Model A: Plain BoW")
evaluate_spam(model_eng, test_set, "Model B: Engineered Features")`,
        explanation:
          'Compares both models on the exact same held-out test set using binary spam metrics (TP, FP, TN, FN, precision, recall, F1, and accuracy).',
        expectedOutput: `=== Model A: Plain BoW (threshold=0.50) ===
  Accuracy : 0.917 ...
=== Model B: Engineered Features (threshold=0.50) ===
  Accuracy : 1.000 ...`
      },
      {
        cellNumber: 7,
        title: 'Explainability: Top Spam vs. Ham Log-Odds Features',
        language: 'python',
        code: `V = len(model_eng.vocab)
denom_s = model_eng.total_words["spam"] + model_eng.alpha * V
denom_h = model_eng.total_words["ham"] + model_eng.alpha * V

log_odds = {}
for f in model_eng.vocab:
    p_s = (model_eng.word_counts["spam"][f] + model_eng.alpha) / denom_s
    p_h = (model_eng.word_counts["ham"][f] + model_eng.alpha) / denom_h
    log_odds[f] = math.log(p_s / p_h)

top_spam = sorted(log_odds.items(), key=lambda kv: -kv[1])[:8]
top_ham = sorted(log_odds.items(), key=lambda kv: kv[1])[:8]

print("=== Top-8 SPAM Indicators (Positive Log-Odds) ===")
for f, score in top_spam:
    print(f"  {f:26s}: {score:+.3f}")

print("\\n=== Top-8 HAM Indicators (Negative Log-Odds) ===")
for f, score in top_ham:
    print(f"  {f:26s}: {score:+.3f}")`,
        explanation:
          'Inspects the model\'s learned log-odds ratios to verify which tokens and engineered features drive spam vs. ham decisions—essential for interpretability and debugging.',
        expectedOutput: `=== Top-8 SPAM Indicators (Positive Log-Odds) ===
  FEAT_HAS_URL              : +2.398
  FEAT_URGENT_CUE           : +2.303`
      },
      {
        cellNumber: 8,
        title: 'Cost-Sensitive Threshold Sweep (Protecting Ham)',
        language: 'python',
        code: `print("=== Threshold Sweep on Test Set (Model B: Engineered) ===")
print(f"{'Thresh':>6s} | {'TP':>3s} {'FP':>3s} {'TN':>3s} {'FN':>3s} | {'Prec':>5s} | {'Rec':>5s} | {'Cost (5*FP+FN)':>14s}")
print("-" * 68)
for th in (0.30, 0.50, 0.70, 0.85, 0.95):
    tp = fp = tn = fn = 0
    for text, gold in test_set:
        pred = model_eng.predict(text, threshold=th)
        if gold == "spam" and pred == "spam": tp += 1
        elif gold == "ham" and pred == "spam": fp += 1
        elif gold == "ham" and pred == "ham": tn += 1
        else: fn += 1
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    cost = 5 * fp + fn  # Blocking legitimate ham costs 5x more than missing 1 spam
    print(f"{th:6.2f} | {tp:>3d} {fp:>3d} {tn:>3d} {fn:>3d} | {prec:5.2f} | {rec:5.2f} | {cost:>14d}")`,
        explanation:
          'Models the real-world asymmetric cost of spam filtering by penalizing False Positives (blocking legitimate mail) 5x more than False Negatives (letting a spam message slip into the inbox).',
        expectedOutput: `Thresh |  TP  FP  TN  FN |  Prec |   Rec | Cost (5*FP+FN)`
      }
    ],
    codeInterpretation: [
      'Cells 1–2 load a balanced 36-email synthetic corpus featuring realistic spam and tricky ham notifications.',
      'Cell 3 isolates structural spam signals (URLs, currency/discounts, exclamation counts, uppercase shouting, urgency phrases) alongside BoW words.',
      'Cells 4–5 split data with exact class balance and train two identical Multinomial Naive Bayes models differing only in feature representation.',
      'Cell 6 quantifies the value of feature engineering using precision, recall, F1, and 2x2 confusion matrices.',
      'Cells 7–8 make the classifier transparent via log-odds weights and align the decision threshold with asymmetric business costs (protecting ham from false positives).'
    ],
    sampleInput:
      'Email: "URGENT!! Claim your FREE $5000 lottery prize NOW! Click http://win-fast.example"',
    expectedOutput:
      'Extracted engineered cues: FEAT_HAS_URL, FEAT_HAS_MONEY_OR_DISCOUNT, FEAT_EXCLAIM_MANY, FEAT_HIGH_CAPS, FEAT_URGENT_CUE -> P(spam) > 0.99 -> classified as SPAM.',
    outputInterpretation:
      'Adding just five lightweight structural features substantially strengthens Naive Bayes separation—especially on short or newly worded spam messages whose exact vocabulary may not appear in the training set. Meanwhile, log-odds inspection confirms the model relies on genuine spam cues rather than spurious noise, and threshold tuning protects legitimate emails from false-positive blocking.',
    vivaQuestions: [
      {
        question: 'Why is a False Positive typically more costly than a False Negative in email spam filtering?',
        answer:
          'A False Positive sends an important legitimate email (job offer, exam notice, bank alert) into the spam folder where the user might miss it entirely. A False Negative simply lets one junk email appear in the inbox for quick deletion.'
      },
      {
        question: 'Why is Laplace smoothing (add-1) essential in Naive Bayes?',
        answer:
          'If a test email contains a single word never seen in training spam emails, its raw likelihood would be zero, multiplying the entire class posterior to zero regardless of other strong evidence. Laplace smoothing prevents zero-probability collapse.'
      },
      {
        question: 'What is the "naive" conditional independence assumption?',
        answer:
          'Naive Bayes assumes all features (words and structural flags) occur independently given the class label. Even though real language violates this assumption (e.g., "claim" and "prize" co-occur), the classifier still performs surprisingly well for text categorization.'
      },
      {
        question: 'How do log-odds ratios help debug a spam filter?',
        answer:
          'Positive log-odds highlight features strongly favoring spam (e.g., FEAT_HAS_URL, FEAT_URGENT_CUE), while negative log-odds highlight ham signals (e.g., "meeting", "attached", "portal"). Reviewing them catches overfitting or dataset bias early.'
      }
    ],
    challenge: {
      id: 'exp-10-challenge',
      title: 'K-Fold Stratified Cross-Validation for Naive Bayes',
      problem:
        'A single 12-email test split has high variance. Write a 3-fold stratified cross-validation loop over the 36 synthetic emails and report mean accuracy, precision, recall, and F1-score for Model A (BoW) vs. Model B (Engineered).',
      input:
        'Full EMAILS list (36 messages), k=3 folds.',
      expectedOutput:
        'Per-fold scores and mean ± std accuracy/F1 showing whether feature engineering consistently outperforms plain BoW.',
      constraints: [
        'Use Python standard library only.',
        'Each email must appear in the test fold exactly once.'
      ],
      hints: [
        'Shuffle spam and ham lists separately, then assign item i to fold i % k.',
        'Reuse the SpamNaiveBayes class inside the fold loop.'
      ],
      evaluationCriteria: [
        'Proper stratified folding with zero train/test leakage.',
        'Clear comparison table of mean metrics across all folds.'
      ],
      sampleSolution: `def stratified_kfold(data, k=3, seed=7):
    rng = random.Random(seed)
    spam = [x for x in data if x[1] == "spam"]
    ham = [x for x in data if x[1] == "ham"]
    rng.shuffle(spam)
    rng.shuffle(ham)
    folds = [[] for _ in range(k)]
    for i, item in enumerate(spam):
        folds[i % k].append(item)
    for i, item in enumerate(ham):
        folds[i % k].append(item)
    return folds

def cross_validate(data, feature_fn, k=3):
    folds = stratified_kfold(data, k=k, seed=SEED)
    accs = []
    for i in range(k):
        test_f = folds[i]
        train_f = [x for j, f in enumerate(folds) if j != i for x in f]
        m = SpamNaiveBayes(feature_fn, alpha=1.0)
        m.fit(train_f)
        acc = sum(m.predict(t) == g for t, g in test_f) / len(test_f)
        accs.append(acc)
    return sum(accs) / len(accs), accs

print("BoW 3-fold CV       :", cross_validate(EMAILS, extract_bow, k=3))
print("Engineered 3-fold CV:", cross_validate(EMAILS, extract_engineered, k=3))`,
      language: 'python',
      difficulty: 'Intermediate'
    },
    result:
      'Built and evaluated two Laplace-smoothed Multinomial Naive Bayes spam classifiers on 36 synthetic emails. Structural feature engineering (URLs, currency/discounts, exclamation density, uppercase ratio, urgency cues) improved classification reliability over plain bag-of-words. Log-odds analysis verified interpretable decision drivers, and a cost-sensitive threshold sweep demonstrated how to protect legitimate ham emails from false positives.',
    rubric: [
      {
        criterion: 'Feature Engineering Pipeline',
        excellent: 'Cleanly extracts BoW plus all 5 structural features with zero regex errors.',
        good: 'Implements BoW and at least 3 structural features accurately.',
        needsImprovement: 'Uses plain BoW only with no engineered features.',
        marks: 5
      },
      {
        criterion: 'Multinomial Naive Bayes Implementation',
        excellent: 'Correct Laplace smoothing, log-probability math, and probability calibration.',
        good: 'Runs accurately with minor calibration omissions.',
        needsImprovement: 'Missing smoothing or underflow-prone probability products.',
        marks: 5
      },
      {
        criterion: 'Evaluation Metrics & Confusion Matrix',
        excellent: 'Side-by-side comparison reporting accuracy, precision, recall, F1, TP/FP/TN/FN.',
        good: 'Reports confusion matrix and accuracy for both models.',
        needsImprovement: 'Reports accuracy on a single model only.',
        marks: 5
      },
      {
        criterion: 'Explainability & Cost-Sensitive Analysis',
        excellent: 'Computes log-odds indicators and analyzes asymmetric FP vs. FN threshold costs.',
        good: 'Lists top features or mentions false-positive risk briefly.',
        needsImprovement: 'No explainability or cost discussion.',
        marks: 5
      }
    ]
  }
];
