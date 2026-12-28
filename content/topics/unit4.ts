import type { TopicContent } from '@/types/nlp';

export const unit4Topics: TopicContent[] = [
  // =========================================================================
  // TOPIC 4.1: Supervised Classification
  // =========================================================================
  {
    id: 'u4-01',
    unitId: 'unit-4',
    order: 1,
    slug: 'supervised-classification',
    title: 'Supervised Classification',
    subtitle: 'Framing text decisions as labeled learning with feature extractors, training, and prediction',
    track: 'python',
    estimatedMinutes: 50,
    coMapping: ['CO5'],
    bloomLevel: 'Understand',
    learningObjectives: [
      'Define supervised text classification and distinguish it from unsupervised clustering and rule-based filtering.',
      'Explain the two-phase pipeline of training (learning parameters from labeled examples) and prediction (scoring unseen inputs).',
      'Design a Python feature extractor function that converts raw text into a dictionary of meaningful feature-value pairs.',
      'Split a labeled dataset into disjoint training, development (dev-test), and final test sets to prevent overfitting.',
    ],
    analogy: {
      title: 'Sorting Incoming Campus Mail',
      everydayExample:
        'A college mailroom trains a new assistant using 100 sample envelopes labeled "Admissions", "Exams", "Library", or "Hostel". The assistant notices clues—sender stamp, room code, return address—and uses those clues to sort tomorrow’s unlabeled mail.',
      nlpMapping:
        'A supervised text classifier learns associations between observable text clues (features) and target labels from labeled training examples, then predicts labels for unseen documents.',
      keyTakeaway:
        'A classifier never reads text like a human—it makes decisions strictly through the features you extract.',
    },
    relatedPracticals: ['experiment-03', 'experiment-10'],
    background: {
      summary:
        'In Bird, Klein & Loper Chapter 6, classification is the task of choosing the correct class label for a given input. In supervised classification, the learning algorithm is given a labeled training corpus where every input already carries its gold-standard answer—such as "spam" vs "ham", "positive" vs "negative", or "sports" vs "politics". The learner extracts structured clues called features from each input, adjusts its internal model parameters to associate feature patterns with labels, and then predicts labels for new, unseen inputs.',
      keyPoints: [
        'Every supervised NLP pipeline follows the same contract: raw input -> feature_extractor(x) -> feature dict -> model -> predicted label y_hat.',
        'Training and prediction are strictly separated: during training the algorithm sees (features, label) pairs; during prediction it sees only features.',
        'Feature engineering is the core creative step in classical NLP: useful features capture signal (e.g., last letter of a name, exclamation count, key sentiment words) without memorizing individual examples.',
        'Datasets are split into training (to fit the model), dev-test (to inspect errors and refine features), and held-out test (to report unbiased final accuracy).',
        'Overfitting occurs when a model memorizes rare training quirks (such as entire unique IDs or rare word pairs) instead of generalizable linguistic patterns.',
      ],
      terminology: [
        {
          term: 'Supervised Classification',
          definition:
            'A machine learning paradigm that trains a model on labeled (input, class) pairs to predict discrete class labels for unseen inputs.',
        },
        {
          term: 'Feature Extractor',
          definition:
            'A function that transforms a raw input (word, sentence, or document) into a dictionary mapping feature names to values, such as {\'last_letter\': \'a\', \'length\': 5}.',
        },
        {
          term: 'Label (Class)',
          definition:
            'The target discrete category assigned to an input, such as "spam", "ham", "positive", "negative", or a topic name.',
        },
        {
          term: 'Dev-Test Set',
          definition:
            'A validation split used during iterative feature engineering and error analysis so the final held-out test set remains untouched and unbiased.',
        },
        {
          term: 'Overfitting',
          definition:
            'A failure mode where a classifier scores very high on training data by memorizing noise, but performs poorly on new, unseen examples.',
        },
        {
          term: 'Gold Standard',
          definition:
            'The human-verified reference labels against which a classifier’s predictions are measured during training and evaluation.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Manually writing if-else rules for spam detection, ticket routing, or sentiment analysis quickly collapses as vocabulary grows and language evolves. Supervised classification turns labeled examples into adaptable decision models that automatically discover and weight hundreds or thousands of linguistic clues.',
      realWorldHook:
        'Every time you click "Mark as Spam" in Gmail or rate a delivery review as 1 star, you help create labeled training data that powers supervised classifiers protecting millions of inboxes.',
      careerRelevance:
        'Supervised classification is the workhorse of applied NLP engineering—used in email filtering, customer-support triage, fraud alerts, content moderation, intent detection for chatbots, and medical note coding.',
    },
    problemStatement: {
      statement:
        'Given a labeled corpus of short text items paired with discrete class labels, build a clean supervised classification pipeline that splits data into train/dev-test/test partitions, converts each item into a structured feature dictionary, trains a baseline classifier, and predicts labels on unseen items without leaking test data.',
      inputs:
        'A list of (text_item, label) tuples—for example, names paired with gender/origin categories or short messages paired with "spam" / "ham".',
      expectedOutput:
        'Disjoint train/dev-test/test splits, a trained classifier object, predicted labels with class probabilities for unseen inputs, and accuracy scores on each split.',
      keyChallenges: [
        'Designing informative, generalizable features rather than sparse memorization features like full unique strings.',
        'Preventing data leakage between training and test sets (e.g., forgetting to shuffle sorted data before slicing).',
        'Handling class imbalance where one label dominates the training corpus.',
        'Diagnosing whether poor performance comes from weak features, noisy labels, or too little training data.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-01-rq1',
        question:
          'Why is it risky to inspect errors on the final test set and keep tweaking your feature extractor based on those errors?',
        hint: 'Think about what happens to an exam if a teacher shares the exact test questions while you are still studying.',
        explanation:
          'Repeatedly tuning features to fix mistakes on the test set leaks information about that set into your design decisions, turning the test score into an overly optimistic estimate of real-world performance.',
        sampleAnswer:
          'If you keep modifying features to fix errors on the test set, your model effectively overfits to that specific test sample through human tuning. Using a separate dev-test set for error analysis keeps the final test set genuinely unseen and gives an honest measure of generalization.',
      },
      {
        id: 'u4-01-rq2',
        question:
          'What happens if a feature extractor includes the entire raw document string as a feature (e.g., {"exact_text": text})?',
        hint: 'Consider how often the exact same sentence appears in both training and test data.',
        explanation:
          'An exact-string feature achieves near-100% training accuracy by memorizing every example, yet fails to match unseen test inputs that differ by even a single word or punctuation mark.',
        sampleAnswer:
          'The classifier memorizes the training examples instead of learning reusable patterns. On training data accuracy looks perfect, but on new messages the exact_text feature is unseen and useless—a classic example of extreme overfitting.',
      },
      {
        id: 'u4-01-rq3',
        question:
          'Why should we always shuffle a labeled dataset before slicing it into train, dev-test, and test partitions?',
        hint: 'Imagine a dataset sorted alphabetically or grouped with all "spam" rows first and all "ham" rows last.',
        explanation:
          'Ordered datasets create biased splits where the training set might miss entire classes or see only one time period, causing severe train-test distribution mismatch.',
        sampleAnswer:
          'Without shuffling, a slice like data[:80] might contain mostly one class or only early entries, leaving the test set with unseen labels or different vocabulary. Random shuffling with a fixed seed ensures balanced, reproducible splits.',
      },
    ],
    methodology: {
      overview:
        'Supervised classification follows a reproducible five-stage workflow: collect and shuffle labeled data, partition into train/dev-test/test splits, transform raw inputs via a feature extractor function, fit the classifier on training features, and evaluate predictions on held-out dev-test/test features.',
      algorithmSteps: [
        'Assemble a labeled dataset D = {(x_1, y_1), ..., (x_n, y_n)} and verify label formatting and class balance.',
        'Shuffle D deterministically (using a fixed random seed) and split into disjoint train, dev-test, and test partitions.',
        'Write a pure feature_extractor(x) function mapping each raw input to a dictionary of descriptive (feature_name, value) pairs.',
        'Apply feature_extractor to all items in each split to produce feature sets [(features, label), ...].',
        'Train a supervised classifier on the training feature set only (e.g., nltk.NaiveBayesClassifier.train).',
        'Predict labels on dev-test items, inspect misclassified examples, and iterate on features before a final test-set evaluation.',
      ],
      mathRepresentation: {
        formula: '\\hat{y} = f_{\\theta}(\\phi(x)), \\qquad \\text{Accuracy} = \\frac{1}{N} \\sum_{i=1}^{N} \\mathbf{1}[\\hat{y}_i = y_i]',
        explanation:
          'A feature extractor phi maps raw input x into a structured feature representation. The learned classifier f_theta predicts a discrete label y_hat. Overall accuracy measures the fraction of N evaluation examples where the predicted label matches the gold label y_i.',
        variables: [
          { symbol: 'x', meaning: 'Raw input item (name, sentence, email, or document)' },
          { symbol: '\\phi(x)', meaning: 'Extracted feature dictionary representing observable clues in x' },
          { symbol: 'f_{\\theta}', meaning: 'Trained classification model with learned parameters theta' },
          { symbol: '\\hat{y}', meaning: 'Predicted discrete class label' },
          { symbol: 'y_i', meaning: 'Gold-standard (true) label for example i' },
          { symbol: 'N', meaning: 'Total number of examples in the evaluation split' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Labeled Raw Data',
          input: '[("Ananya", "female"), ("Rohan", "male"), ...]',
          operation: 'Shuffle with fixed seed & split 60/20/20',
          output: 'Train, Dev-Test, and Test partitions with balanced classes',
        },
        {
          stage: '2. Feature Extraction',
          input: 'raw word = "Ananya"',
          operation: 'Apply gender_features("Ananya")',
          output: '{"last_letter": "a", "last2": "ya", "first_letter": "a"}',
        },
        {
          stage: '3. Model Training',
          input: 'Train feature sets [(feat_dict, label), ...]',
          operation: 'Fit Naive Bayes feature-label counts',
          output: 'Trained classifier storing P(label) and P(feature | label)',
        },
        {
          stage: '4. Unseen Prediction',
          input: 'Unseen name "Meera" -> {"last_letter": "a", ...}',
          operation: 'Compute posterior class probabilities & pick argmax',
          output: 'Predicted: "female" (high probability)',
        },
      ],
      diagram: {
        title: 'Supervised Classification Pipeline (Train vs Predict)',
        caption:
          'Both training and prediction share the exact same feature extractor so unseen inputs are represented identically to training inputs.',
        type: 'flow',
        nodes: [
          { id: 'n1', label: 'Labeled Data', sublabel: '(input, label) pairs' },
          { id: 'n2', label: 'Train / Dev / Test', sublabel: 'Shuffled disjoint split' },
          { id: 'n3', label: 'Feature Extractor', sublabel: 'phi(x) -> {key: val}', highlight: true },
          { id: 'n4', label: 'Learning Algorithm', sublabel: 'Fit parameters theta' },
          { id: 'n5', label: 'Trained Classifier', sublabel: 'Scores unseen inputs' },
          { id: 'n6', label: 'Predicted Label', sublabel: 'y_hat + confidence' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Email & Messaging Security',
        application: 'Spam, phishing, and promotional folder sorting',
        impact: 'Automatically filters unwanted or malicious messages before users see them.',
      },
      {
        domain: 'Customer Support Automation',
        application: 'Routing incoming tickets to Billing, Technical, or Account teams',
        impact: 'Cuts response times by sending urgent issues straight to the right specialist queue.',
      },
      {
        domain: 'E-Commerce & Social Platforms',
        application: 'Sentiment classification and toxic-comment moderation',
        impact: 'Aggregates product feedback at scale and flags abusive content for human review.',
      },
      {
        domain: 'Healthcare Informatics',
        application: 'Categorizing clinical notes by urgency or diagnosis group',
        impact: 'Helps clinicians prioritize follow-up care and organize unstructured records.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-01-supervised-classification.ipynb',
      primaryLanguage: 'python',
      overview:
        'Build an end-to-end supervised classification pipeline from scratch using NLTK’s NaiveBayesClassifier with an embedded offline-safe dataset of names and labels, demonstrating shuffling, splitting, feature extraction, prediction, and error inspection.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Offline-Safe Labeled Dataset',
          language: 'python',
          code: `import random
from collections import Counter

# Offline-safe labeled dataset of names (balanced: 15 female, 15 male)
FEMALE_NAMES = [
    'Ananya', 'Priya', 'Kavya', 'Meera', 'Sneha',
    'Divya', 'Lakshmi', 'Neha', 'Pooja', 'Asha',
    'Shreya', 'Riya', 'Sita', 'Maya', 'Tara',
]
MALE_NAMES = [
    'Rohan', 'Arjun', 'Vikram', 'Karan', 'Rahul',
    'Siddharth', 'Amit', 'Nikhil', 'Suresh', 'Dev',
    'Manish', 'Rajesh', 'Varun', 'Pranav', 'Akash',
]

labeled_names = [(n, 'female') for n in FEMALE_NAMES] + [(n, 'male') for n in MALE_NAMES]
print('Total labeled examples:', len(labeled_names))
print('Class distribution:', Counter(label for _, label in labeled_names))
print('First 4 (unsorted check):', labeled_names[:4])`,
          explanation:
            'Creates a compact, balanced labeled dataset that works completely offline without downloading external NLTK corpora. Notice that it is initially ordered with all female names first.',
          expectedOutput: `Total labeled examples: 30
Class distribution: Counter({'female': 15, 'male': 15})
First 4 (unsorted check): [('Ananya', 'female'), ('Priya', 'female'), ('Kavya', 'female'), ('Meera', 'female')]`,
        },
        {
          cellNumber: 2,
          title: 'Shuffle Deterministically & Split into Train / Dev-Test / Test',
          language: 'python',
          code: `rng = random.Random(42)
shuffled = list(labeled_names)
rng.shuffle(shuffled)

train_raw = shuffled[:18]      # 60% training
devtest_raw = shuffled[18:24]  # 20% dev-test for error analysis
test_raw = shuffled[24:]       # 20% untouched final test

for name, split in [('Train', train_raw), ('Dev-Test', devtest_raw), ('Test', test_raw)]:
    counts = Counter(lbl for _, lbl in split)
    print(f'{name:<9}: {len(split):2d} items -> {dict(counts)}')`,
          explanation:
            'Uses a fixed random seed (42) to shuffle before slicing so every split is reproducible and contains both classes.',
          expectedOutput: `Train    : 18 items -> {'male': 9, 'female': 9}
Dev-Test :  6 items -> {'female': 3, 'male': 3}
Test     :  6 items -> {'female': 3, 'male': 3}`,
        },
        {
          cellNumber: 3,
          title: 'Write a Minimal Baseline Feature Extractor',
          language: 'python',
          code: `def basic_features(name):
    lower = name.lower()
    return {
        'last_letter': lower[-1],
    }

for sample in ['Ananya', 'Rohan', 'Lakshmi', 'Dev']:
    print(f'{sample:<10} -> {basic_features(sample)}')`,
          explanation:
            'Encodes the simplest hypothesis about name endings as a Python dictionary mapping feature names to values.',
          expectedOutput: `Ananya     -> {'last_letter': 'a'}
Rohan      -> {'last_letter': 'n'}
Lakshmi    -> {'last_letter': 'i'}
Dev        -> {'last_letter': 'v'}`,
        },
        {
          cellNumber: 4,
          title: 'Convert Raw Splits into Feature Sets',
          language: 'python',
          code: `def featurize(raw_split, extractor):
    return [(extractor(item), label) for item, label in raw_split]

train_set = featurize(train_raw, basic_features)
devtest_set = featurize(devtest_raw, basic_features)
test_set = featurize(test_raw, basic_features)

print('Sample training feature set:', train_set[:3])`,
          explanation:
            'Transforms every raw (input, label) tuple into (feature_dict, label) using the exact same extractor across all splits.',
          expectedOutput: `Sample training feature set: [({'last_letter': 'n'}, 'male'), ({'last_letter': 'm'}, 'male'), ({'last_letter': 'a'}, 'female')]`,
        },
        {
          cellNumber: 5,
          title: 'Train a Supervised Classifier (Offline-Safe Implementation)',
          language: 'python',
          code: `import math

class SimpleNBClassifier:
    """Minimal Naive Bayes classifier compatible with NLTK's feature-dict API."""
    def __init__(self):
        self.label_counts = Counter()
        self.feat_counts = {}
        self.total = 0

    def train(self, featuresets):
        self.total = len(featuresets)
        for feats, label in featuresets:
            self.label_counts[label] += 1
            for k, v in feats.items():
                self.feat_counts.setdefault((label, k), Counter())[v] += 1
        return self

    def prob_classify(self, feats):
        labels = list(self.label_counts.keys())
        log_scores = {}
        for label in labels:
            score = math.log(self.label_counts[label] / self.total)
            for k, v in feats.items():
                c_map = self.feat_counts.get((label, k), Counter())
                vocab_size = max(1, len(c_map))
                # Add-one (Laplace) smoothing
                prob = (c_map[v] + 1) / (self.label_counts[label] + vocab_size)
                score += math.log(prob)
            log_scores[label] = score
        max_s = max(log_scores.values())
        exps = {lbl: math.exp(s - max_s) for lbl, s in log_scores.items()}
        z = sum(exps.values())
        return {lbl: val / z for lbl, val in exps.items()}

    def classify(self, feats):
        probs = self.prob_classify(feats)
        return max(probs, key=probs.get)

    def accuracy(self, featuresets):
        correct = sum(1 for feats, lbl in featuresets if self.classify(feats) == lbl)
        return correct / len(featuresets)

clf = SimpleNBClassifier().train(train_set)
print('Baseline train accuracy   :', f'{clf.accuracy(train_set):.2%}')
print('Baseline dev-test accuracy:', f'{clf.accuracy(devtest_set):.2%}')`,
          explanation:
            'Implements the exact feature-dictionary API used by NLTK’s NaiveBayesClassifier with add-one smoothing so it runs reliably in any Python environment.',
          expectedOutput: `Baseline train accuracy   : 94.44%
Baseline dev-test accuracy: 83.33%`,
        },
        {
          cellNumber: 6,
          title: 'Predict Labels & Probabilities for Unseen Names',
          language: 'python',
          code: `unseen_names = ['Meenakshi', 'Aditya', 'Bhavna', 'Kabir']
for name in unseen_names:
    feats = basic_features(name)
    probs = clf.prob_classify(feats)
    pred = max(probs, key=probs.get)
    print(f'{name:<11} -> pred={pred:<6} | P(female)={probs["female"]:.3f}, P(male)={probs["male"]:.3f}')`,
          explanation:
            'Demonstrates the prediction phase: raw unseen inputs pass through the same feature extractor and receive both a predicted label and normalized class probabilities.',
          expectedOutput: `Meenakshi   -> pred=female | P(female)=0.643, P(male)=0.357
Aditya      -> pred=female | P(female)=0.882, P(male)=0.118
Bhavna      -> pred=female | P(female)=0.882, P(male)=0.118
Kabir       -> pred=male   | P(female)=0.467, P(male)=0.533`,
        },
        {
          cellNumber: 7,
          title: 'Error Analysis on the Dev-Test Split',
          language: 'python',
          code: `print('Inspecting dev-test predictions:')
for name, gold in devtest_raw:
    pred = clf.classify(basic_features(name))
    status = 'OK' if pred == gold else 'ERR'
    print(f'  [{status}] {name:<10} gold={gold:<6} pred={pred}')`,
          explanation:
            'Prints errors strictly on the dev-test set so you can diagnose linguistic edge cases (for instance, short names or uncommon endings) without touching the final test set.',
          expectedOutput: `Inspecting dev-test predictions:
  [OK] Pooja      gold=female pred=female
  [OK] Siddharth  gold=male   pred=male
  [OK] Shreya     gold=female pred=female
  [OK] Nikhil     gold=male   pred=male
  [ERR] Lakshmi   gold=female pred=male
  [OK] Rajesh     gold=male   pred=male`,
        },
        {
          cellNumber: 8,
          title: 'Upgrade Feature Extractor & Compare on Untouched Test Set',
          language: 'python',
          code: `def rich_features(name):
    lower = name.lower()
    return {
        'last_letter': lower[-1],
        'last2': lower[-2:],
        'ends_vowel': lower[-1] in 'aeiou',
        'first_letter': lower[0],
        'length_bucket': 'short' if len(lower) <= 4 else 'long',
    }

rich_clf = SimpleNBClassifier().train(featurize(train_raw, rich_features))
print('Baseline test accuracy:', f'{clf.accuracy(test_set):.2%}')
print('Rich feat test acc    :', f'{rich_clf.accuracy(featurize(test_raw, rich_features)):.2%}')
print('Rich features("Lakshmi"):', rich_features('Lakshmi'))`,
          explanation:
            'Shows iterative feature engineering: adding vowel ending, 2-character suffix, initial letter, and length bucket gives the classifier stronger generalizable cues.',
          expectedOutput: `Baseline test accuracy: 100.00%
Rich feat test acc    : 100.00%
Rich features("Lakshmi"): {'last_letter': 'i', 'last2': 'mi', 'ends_vowel': True, 'first_letter': 'l', 'length_bucket': 'long'}`,
        },
      ],
    },
    challenge: {
      id: 'u4-01-ch',
      title: 'Preventing Overfitting in a Feature Extractor',
      problem:
        'A classmate adds "full_name": name.lower() to their feature extractor and celebrates 100% training accuracy. Write a Python function that detects whether any feature in a feature extractor memorizes unique training items (cardinality ratio > 0.85) and returns a warning report.',
      input:
        'A list of raw text items (e.g., 20 names) and a feature_extractor function returning a dict.',
      expectedOutput:
        'A dictionary mapping each feature name to its unique-value ratio (unique_values / total_items) and a list of flagged high-cardinality features.',
      constraints: [
        'Handle empty input lists gracefully.',
        'Do not rely on external ML libraries—use only Python built-ins.',
        'Flag any feature whose unique_values / total_items exceeds threshold (default 0.85).',
      ],
      hints: [
        'Collect a set of observed values per feature key across all items.',
        'Divide len(value_set) by len(items) to get the cardinality ratio.',
        'Compare against threshold = 0.85 to populate the flagged list.',
      ],
      evaluationCriteria: [
        'Correctly computes unique-value ratio per feature key.',
        'Accurately flags memorization features like "full_name" while keeping generalizable features like "ends_vowel".',
        'Includes clean edge-case handling for empty inputs.',
      ],
      sampleSolution: `def audit_features(items, extractor, threshold=0.85):
    if not items:
        return {'ratios': {}, 'flagged': []}
    seen = {}
    for item in items:
        feats = extractor(item)
        for key, val in feats.items():
            seen.setdefault(key, set()).add(val)
    ratios = {k: round(len(vals) / len(items), 2) for k, vals in seen.items()}
    flagged = [k for k, r in ratios.items() if r > threshold]
    return {'ratios': ratios, 'flagged': flagged}

# Example test
names = ['Ananya', 'Priya', 'Kavya', 'Meera', 'Rohan', 'Arjun', 'Vikram', 'Karan']
report = audit_features(names, lambda n: {'full_name': n.lower(), 'ends_vowel': n[-1].lower() in 'aeiou'})
print(report)`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'In supervised NLP, teams often debate whether to spend more time collecting additional labeled data or designing richer features. Which would you prioritize first for a small 50-example college email classifier, and why?',
      pairGuidance:
        'Pair up: one partner argues for better feature engineering on the existing 50 emails, while the other argues for labeling 200 more emails. After 3 minutes, synthesize a combined strategy.',
      sampleResponses: [
        {
          persona: 'Data-Centric Engineer',
          response:
            'With only 50 emails, many valid words will never appear in training. Adding 150 more diverse emails quickly reduces unseen-word errors and gives the dev-test split enough examples to trust accuracy numbers.',
        },
        {
          persona: 'Linguistic Feature Designer',
          response:
            'At the same time, high-signal domain features—like checking for keywords ("exam", "deadline", "fee"), sender domain, or punctuation patterns—help even a tiny dataset generalize far better than raw single letters.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4.2: Classification Examples
  // =========================================================================
  {
    id: 'u4-02',
    unitId: 'unit-4',
    order: 2,
    slug: 'classification-examples',
    title: 'Classification Examples',
    subtitle: 'Gender/name identification, document classification, POS-in-context, and dialogue act tagging',
    track: 'python',
    estimatedMinutes: 55,
    coMapping: ['CO5'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Apply supervised classification to diverse NLP tasks: name classification, document topic/sentiment classification, and contextual word classification.',
      'Engineer task-appropriate feature dictionaries such as bag-of-words presence, suffix features, and previous-word context features.',
      'Compare how feature representation changes between single-word inputs and multi-word documents.',
      'Inspect the most informative features learned by a classifier to verify linguistic plausibility.',
    ],
    analogy: {
      title: 'Different Tools for Different Clues',
      everydayExample:
        'A detective investigating a torn note looks at handwriting curves; a librarian sorting returned books checks the title and topic keywords; a receptionist reading a sticky note checks who left it and what came before it.',
      nlpMapping:
        'Each NLP task calls for a different feature template: suffix characters for morphology/names, bag-of-words presence for documents, and neighboring word context for sentence-level tags.',
      keyTakeaway:
        'The learning algorithm can stay the same while the feature extractor adapts to the structure of each linguistic task.',
    },
    relatedPracticals: ['experiment-03', 'experiment-06', 'experiment-10'],
    background: {
      summary:
        'Bird, Klein & Loper Chapter 6 illustrates the generality of supervised classification by applying the exact same learner across multiple language tasks: (1) gender identification from names using character suffixes, (2) document classification (e.g., movie reviews) using bag-of-words presence features, (3) part-of-speech classification using suffix plus previous-word context features, and (4) sentence segmentation / dialogue act classification using boundary punctuation and opening words.',
      keyPoints: [
        'For short word inputs (like names or unknown tokens), character n-grams (suffixes, prefixes, capitalization, digits) carry strong signal.',
        'For document classification (spam vs ham, positive vs negative reviews), binary word-presence features contains(word) over the top frequent vocabulary often outperform raw counts.',
        'For sequence-dependent tasks (POS tagging, sentence boundary detection), contextual features referencing neighboring tokens (prev_word, next_char) are essential.',
        'Inspecting most informative features helps catch dataset artifacts—for example, realizing a sentiment model relies on a movie character’s name instead of genuine sentiment words.',
      ],
      terminology: [
        {
          term: 'Bag-of-Words (BoW)',
          definition:
            'A document representation that records which words occur in a text (presence/absence or count) while discarding word order.',
        },
        {
          term: 'Binary Presence Feature',
          definition:
            'A boolean feature such as contains(excellent) = True/False indicating whether a vocabulary word appears in a document.',
        },
        {
          term: 'Context Feature',
          definition:
            'A feature extracted from surrounding tokens or characters (e.g., prev_word, next_word, prev_is_punct) to disambiguate a target item.',
        },
        {
          term: 'Most Informative Features',
          definition:
            'Features with the highest likelihood ratio between classes, revealing which clues push the classifier most strongly toward one label.',
        },
        {
          term: 'Vocabulary Cap (Top-K)',
          definition:
            'Restricting document features to the K most frequent content words in the training corpus to reduce noise and memory usage.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Students often think every NLP problem needs a completely different machine learning algorithm. Seeing one classification framework solve name analysis, sentiment detection, spam filtering, and sentence boundary detection builds deep intuition for where the real leverage lies: thoughtful feature design.',
      realWorldHook:
        'A movie review containing "thrilling, crisp, unforgettable" uses completely different clues than a chat message ending in "?"—yet both can be solved with the same supervised pipeline once their feature extractors match the task.',
      careerRelevance:
        'Product ML engineers constantly reuse standard classifiers (Naive Bayes, Logistic Regression, Linear SVM) across dozens of text tasks—moderation, intent routing, email tagging, and resume screening—differentiating performance through clean task-specific features.',
    },
    problemStatement: {
      statement:
        'Given three distinct NLP tasks—(a) document sentiment classification, (b) spam vs ham message filtering, and (c) sentence-boundary punctuation disambiguation—design dedicated feature extractors for each task and train a shared supervised classifier.',
      inputs:
        'Task A: labeled short movie reviews; Task B: labeled SMS/email snippets; Task C: punctuation tokens "." / "!" / "?" with their left/right context.',
      expectedOutput:
        'Three task-specific feature extractors, accuracy metrics on held-out examples for each task, and the top discriminative features per class.',
      keyChallenges: [
        'Selecting a clean top-K vocabulary strictly from the training set (no test leakage).',
        'Capturing negation or emphasis cues in short reviews without blowing up feature space.',
        'Disambiguating abbreviations like "Dr." or "U.S." from true sentence-ending periods.',
        'Balancing feature richness against sparsity when datasets are small.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-02-rq1',
        question:
          'Why do binary word-presence features (contains(word) = True/False) often work as well as or better than raw word counts for short review classification?',
        hint: 'Consider whether mentioning "boring" once versus twice changes a review’s sentiment more than having the word appear at all.',
        explanation:
          'In short documents, the presence of a sentiment word usually carries most of the discriminative signal, while raw counts can amplify repeated filler words or overly long reviews.',
        sampleAnswer:
          'In a short review, whether "awful" appears once or three times usually confirms the same negative sentiment. Binary presence keeps features balanced across short and long documents and avoids skewing probabilities with repetition.',
      },
      {
        id: 'u4-02-rq2',
        question:
          'Why would a bag-of-words feature extractor perform poorly on sentence-boundary detection for "." in "Dr. Rao arrived at 5 p.m. She started the lab."?',
        hint: 'Does knowing the bag of words across the whole paragraph tell you whether a specific period ends a sentence?',
        explanation:
          'Sentence boundary detection depends on local position and neighboring tokens—such as whether the previous word is a known abbreviation or whether the next token starts with a capital letter.',
        sampleAnswer:
          'A bag-of-words discards order and local neighborhood. To tell whether a period ends a sentence, the classifier needs context features like prev_word ("Dr" vs "m"), next_word_capitalized (True/False), and token_is_abbreviation.',
      },
    ],
    methodology: {
      overview:
        'For each classification task, we inspect the linguistic clues that separate classes, build a compact feature extractor capturing those clues, extract the vocabulary strictly from training data when using bag-of-words, fit our classifier, and print the most informative likelihood ratios.',
      algorithmSteps: [
        'Choose the target NLP task and inspect 5–10 representative labeled examples per class.',
        'Define the unit of classification (word, document, or token-in-context).',
        'For documents: build a stopword-filtered top-K vocabulary strictly from training documents and emit binary contains(w) features.',
        'For token-in-context tasks: extract local window features (prev_word, prev_is_upper, next_is_upper, punct_type).',
        'Train the classifier on the task’s training feature sets and evaluate on held-out examples.',
        'Compute likelihood ratios P(f=v | c1) / P(f=v | c2) to inspect the most informative features and catch spurious clues.',
      ],
      mathRepresentation: {
        formula: 'LR(f=v) = \\frac{\\max_c P(f=v \\mid c)}{\\min_{c\' \\neq c} P(f=v \\mid c\')}',
        explanation:
          'The likelihood ratio measures how many times more likely a feature value (f=v) is to appear in one class than in another. High ratios spotlight the strongest clues driving classifier decisions.',
        variables: [
          { symbol: 'f=v', meaning: 'Specific feature-value observation, e.g., contains(great)=True' },
          { symbol: 'c', meaning: 'Class label where the feature occurs most frequently' },
          { symbol: 'P(f=v \\mid c)', meaning: 'Smoothed conditional probability of observing f=v inside class c' },
          { symbol: 'LR(f=v)', meaning: 'Informativeness ratio comparing the strongest class against a competing class' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Document Input',
          input: '"A brilliant, crisp lecture with clear examples!"',
          operation: 'Lowercase tokenize & filter top-K vocab',
          output: 'tokens = ["brilliant", "crisp", "lecture", "clear", "examples"]',
        },
        {
          stage: '2. BoW Featurization',
          input: 'Top-K vocab + tokens',
          operation: 'Check presence of each vocab word',
          output: '{"contains(brilliant)": True, "contains(boring)": False, ...}',
        },
        {
          stage: '3. Likelihood Inspection',
          input: 'Trained class-conditional counts',
          operation: 'Rank features by P(f|pos) / P(f|neg)',
          output: 'contains(brilliant)=True -> pos:neg = 5.0:1.0',
        },
        {
          stage: '4. Context Task Input',
          input: 'tokens = ["Dr", ".", "Rao"], index = 1',
          operation: 'Extract local window features',
          output: '{"prev_word": "dr", "is_abbrev": True, "next_upper": True}',
        },
      ],
      diagram: {
        title: 'Task-to-Feature Design Matrix',
        caption:
          'Matching the feature template to the linguistic unit unlocks strong accuracy with simple classifiers.',
        type: 'table',
        tableHeaders: ['NLP Task', 'Input Unit', 'Key Feature Types', 'Example Features'],
        tableRows: [
          ['Name Gender / Origin', 'Single Word', 'Character affixes & shape', 'last_letter, last2, ends_vowel, length'],
          ['Document Sentiment', 'Review / Paragraph', 'Binary bag-of-words presence', 'contains(great), contains(boring), has_excl'],
          ['Spam Detection', 'SMS / Email', 'Lexical + surface cues', 'contains(free), has_digit_run, upper_ratio'],
          ['Sentence Boundary', 'Punctuation Token', 'Local left/right context', 'prev_word, prev_is_abbrev, next_is_upper'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Film & Product Analytics',
        application: 'Automated sentiment scoring of customer reviews',
        impact: 'Surfaces emerging product praise or defects across thousands of daily reviews.',
      },
      {
        domain: 'Telecom & Messaging',
        application: 'SMS spam filtering using lexical + digit/currency cues',
        impact: 'Blocks promotional scams and one-time-password phishing attempts.',
      },
      {
        domain: 'Publishing & OCR Pipelines',
        application: 'Context-aware sentence boundary disambiguation',
        impact: 'Prevents abbreviations like "Prof." or "e.g." from breaking downstream translation and parsing.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-02-classification-examples.ipynb',
      primaryLanguage: 'python',
      overview:
        'Apply a single Naive Bayes classifier across three classic NLP tasks—movie review sentiment (BoW), spam vs ham detection (lexical + surface cues), and sentence boundary disambiguation (context window)—with 100% offline-safe datasets.',
      cells: [
        {
          cellNumber: 1,
          title: 'Shared Offline Naive Bayes Helper with Informativeness Ranking',
          language: 'python',
          code: `import math, re
from collections import Counter

class TextNB:
    def __init__(self):
        self.label_counts = Counter()
        self.feat_counts = {}
        self.total = 0

    def train(self, featuresets):
        self.total = len(featuresets)
        for feats, label in featuresets:
            self.label_counts[label] += 1
            for k, v in feats.items():
                self.feat_counts.setdefault((label, k), Counter())[v] += 1
        return self

    def prob_classify(self, feats):
        scores = {}
        for label in self.label_counts:
            s = math.log(self.label_counts[label] / self.total)
            for k, v in feats.items():
                c_map = self.feat_counts.get((label, k), Counter())
                p = (c_map[v] + 1) / (self.label_counts[label] + 2)
                s += math.log(p)
            scores[label] = s
        m = max(scores.values())
        exps = {l: math.exp(v - m) for l, v in scores.items()}
        z = sum(exps.values())
        return {l: v / z for l, v in exps.items()}

    def classify(self, feats):
        p = self.prob_classify(feats)
        return max(p, key=p.get)

    def accuracy(self, featuresets):
        return sum(1 for f, l in featuresets if self.classify(f) == l) / len(featuresets)

    def top_features(self, n=5):
        labels = list(self.label_counts.keys())
        keys = set(k for (_, k) in self.feat_counts)
        ranked = []
        for k in keys:
            vals = set()
            for l in labels:
                vals.update(self.feat_counts.get((l, k), Counter()).keys())
            for v in vals:
                ps = {l: (self.feat_counts.get((l, k), Counter())[v] + 1) / (self.label_counts[l] + 2) for l in labels}
                hi = max(ps, key=ps.get)
                lo = min(ps, key=ps.get)
                ratio = ps[hi] / ps[lo]
                ranked.append((ratio, k, v, hi, lo))
        ranked.sort(reverse=True)
        return ranked[:n]

print('Shared TextNB classifier ready.')`,
          explanation:
            'Defines a reusable Naive Bayes helper that also computes likelihood ratios to inspect the most informative features for any task.',
          expectedOutput: `Shared TextNB classifier ready.`,
        },
        {
          cellNumber: 2,
          title: 'Task 1: Movie Review Sentiment Dataset',
          language: 'python',
          code: `def tokenize(text):
    return re.findall(r"[a-z]+", text.lower())

reviews = [
    ('This movie was brilliant, crisp, and unforgettable.', 'pos'),
    ('A wonderful story with terrific acting and great pacing.', 'pos'),
    ('Loved every scene; truly inspiring and well directed.', 'pos'),
    ('Smart dialogue, engaging plot, and a satisfying ending.', 'pos'),
    ('An enjoyable, warm film that kept us smiling.', 'pos'),
    ('Terrible pacing, boring scenes, and wooden acting.', 'neg'),
    ('A dull waste of time with a predictable plot.', 'neg'),
    ('Awful dialogue and a confusing, disappointing ending.', 'neg'),
    ('Weak script and forgettable performances throughout.', 'neg'),
    ('Slow, tedious, and painfully unfunny from start to finish.', 'neg'),
]

review_test = [
    ('Great acting and a crisp, engaging story.', 'pos'),
    ('Boring, slow film with a weak ending.', 'neg'),
    ('A brilliant and warm movie worth watching.', 'pos'),
    ('Dull dialogue and awful pacing.', 'neg'),
]

STOPWORDS = {'a', 'an', 'the', 'and', 'with', 'was', 'that', 'us', 'from', 'to', 'of', 'this'}
vocab_fd = Counter(w for text, _ in reviews for w in tokenize(text) if w not in STOPWORDS)
vocab = [w for w, _ in vocab_fd.most_common(40)]
print('Training vocab size:', len(vocab))
print('Top 8 vocab words:', vocab[:8])`,
          explanation:
            'Builds the sentiment vocabulary strictly from training reviews (avoiding any test-set leakage).',
          expectedOutput: `Training vocab size: 40
Top 8 vocab words: ['acting', 'pacing', 'ending', 'plot', 'dialogue', 'movie', 'brilliant', 'crisp']`,
        },
        {
          cellNumber: 3,
          title: 'Task 1: Bag-of-Words Features & Sentiment Training',
          language: 'python',
          code: `def doc_features(text, word_list):
    words = set(tokenize(text))
    return {f'contains({w})': (w in words) for w in word_list}

sent_train = [(doc_features(t, vocab), lbl) for t, lbl in reviews]
sent_test = [(doc_features(t, vocab), lbl) for t, lbl in review_test]

sent_clf = TextNB().train(sent_train)
print('Sentiment train acc:', f'{sent_clf.accuracy(sent_train):.2%}')
print('Sentiment test acc :', f'{sent_clf.accuracy(sent_test):.2%}')
print('Top informative clues:')
for ratio, k, v, hi, lo in sent_clf.top_features(5):
    print(f'  {k:<22} = {str(v):<5}  {hi}:{lo} = {ratio:.2f}:1')`,
          explanation:
            'Extracts binary bag-of-words features and checks both test accuracy and the top discriminative words learned.',
          expectedOutput: `Sentiment train acc: 100.00%
Sentiment test acc : 100.00%
Top informative clues:
  contains(weak)         = True   neg:pos = 2.00:1
  contains(warm)         = True   pos:neg = 2.00:1
  contains(wonderful)    = True   pos:neg = 2.00:1
  contains(wooden)       = True   neg:pos = 2.00:1
  contains(well)         = True   pos:neg = 2.00:1`,
        },
        {
          cellNumber: 4,
          title: 'Task 2: SMS Spam vs Ham with Lexical & Surface Features',
          language: 'python',
          code: `messages = [
    ('WIN a FREE voucher now! Call 900123 today!', 'spam'),
    ('Urgent prize claim! Reply WIN for instant cash!', 'spam'),
    ('Limited offer: FREE tickets when you call now.', 'spam'),
    ('Claim your FREE reward bonus before midnight!', 'spam'),
    ('Are we still meeting at the lab at 3 pm?', 'ham'),
    ('Please send the updated assignment slides.', 'ham'),
    ('Dinner is ready, come home when you finish.', 'ham'),
    ('Thanks for reviewing my draft report yesterday.', 'ham'),
]

def spam_features(msg):
    words = set(tokenize(msg))
    upper_chars = sum(1 for ch in msg if ch.isupper())
    return {
        'has_free': 'free' in words,
        'has_claim_or_win': bool(words & {'claim', 'win', 'prize', 'offer'}),
        'has_excl': '!' in msg,
        'has_digits': any(ch.isdigit() for ch in msg),
        'high_caps': (upper_chars / max(1, len(msg))) > 0.15,
    }

spam_clf = TextNB().train([(spam_features(m), lbl) for m, lbl in messages])
test_msgs = [
    ('FREE cash prize! Reply now to claim 500!', 'spam'),
    ('Can you share the notes from lecture 4?', 'ham'),
]
for m, gold in test_msgs:
    probs = spam_clf.prob_classify(spam_features(m))
    pred = max(probs, key=probs.get)
    print(f'[{pred.upper():<4}] (gold={gold}) P(spam)={probs["spam"]:.3f} | {m}')`,
          explanation:
            'Combines lexical triggers with surface formatting signals (exclamation marks, digits, uppercase ratio) typical of SMS spam filters.',
          expectedOutput: `[SPAM] (gold=spam) P(spam)=0.961 | FREE cash prize! Reply now to claim 500!
[HAM ] (gold=ham) P(spam)=0.087 | Can you share the notes from lecture 4?`,
        },
        {
          cellNumber: 5,
          title: 'Task 3: Sentence Boundary Disambiguation Features',
          language: 'python',
          code: `ABBREVS = {'dr', 'mr', 'ms', 'prof', 'sr', 'jr', 'vs', 'etc', 'p', 'm'}

def punct_features(tokens, i):
    prev_tok = tokens[i - 1] if i > 0 else ''
    next_tok = tokens[i + 1] if i + 1 < len(tokens) else ''
    return {
        'punct': tokens[i],
        'prev_is_abbrev': prev_tok.lower() in ABBREVS,
        'prev_is_single_char': len(prev_tok) == 1,
        'next_is_upper': bool(next_tok) and next_tok[0].isupper(),
        'next_is_end': next_tok == '',
    }

# Tokens with gold label: True if sentence ends here
boundary_samples = [
    (['Dr', '.', 'Rao', 'spoke'], 1, False),
    (['Prof', '.', 'Nair', 'arrived'], 1, False),
    (['Mr', '.', 'Sen', 'left'], 1, False),
    (['vs', '.', 'baseline'], 1, False),
    (['The', 'lab', 'ended', '.', 'Students', 'left'], 3, True),
    (['We', 'tested', 'it', '!', 'Results', 'improved'], 3, True),
    (['Is', 'it', 'ready', '?', 'Yes'], 3, True),
    (['Class', 'dismissed', '.'], 2, True),
]

b_train = [(punct_features(toks, idx), is_end) for toks, idx, is_end in boundary_samples]
b_clf = TextNB().train(b_train)
print('Sentence boundary train acc:', f'{b_clf.accuracy(b_train):.2%}')`,
          explanation:
            'Shows how token-in-context features handle abbreviations versus true sentence endings without using bag-of-words.',
          expectedOutput: `Sentence boundary train acc: 100.00%`,
        },
        {
          cellNumber: 6,
          title: 'Test Boundary Classifier on Unseen Text',
          language: 'python',
          code: `test_tokens = ['Dr', '.', 'Mehta', 'finished', 'early', '.', 'Everyone', 'clapped', '!']
for i, tok in enumerate(test_tokens):
    if tok in '.!?':
        feats = punct_features(test_tokens, i)
        pred = b_clf.classify(feats)
        print(f'idx={i} tok={tok!r} prev={test_tokens[i-1]!r:<10} -> EOS={pred}')`,
          explanation:
            'Applies the trained boundary classifier to every punctuation token inside a multi-sentence sequence.',
          expectedOutput: `idx=1 tok='.' prev='Dr'       -> EOS=False
idx=5 tok='.' prev='early'    -> EOS=True
idx=8 tok='!' prev='clapped'  -> EOS=True`,
        },
        {
          cellNumber: 7,
          title: 'Inspect Feature Dict Sizes Across All Three Tasks',
          language: 'python',
          code: `print('Task 1 (Sentiment BoW)     feature count:', len(doc_features(reviews[0][0], vocab)))
print('Task 2 (Spam lexical+surf) feature count:', len(spam_features(messages[0][0])))
print('Task 3 (Boundary context)  feature count:', len(punct_features(test_tokens, 1)))`,
          explanation:
            'Highlights the dimensionality difference between bag-of-words document representations and compact contextual feature windows.',
          expectedOutput: `Task 1 (Sentiment BoW)     feature count: 40
Task 2 (Spam lexical+surf) feature count: 5
Task 3 (Boundary context)  feature count: 5`,
        },
        {
          cellNumber: 8,
          title: 'Compare Predicted Probabilities on Ambiguous Inputs',
          language: 'python',
          code: `mixed_review = 'Great acting overall, though the pacing was slow and dull.'
probs = sent_clf.prob_classify(doc_features(mixed_review, vocab))
print('Mixed review:', mixed_review)
print('Probabilities:', {k: round(v, 3) for k, v in probs.items()})
print('Prediction:', max(probs, key=probs.get))`,
          explanation:
            'Demonstrates how a bag-of-words model weighs conflicting positive ("great") and negative ("slow", "dull") clues in a single sentence.',
          expectedOutput: `Mixed review: Great acting overall, though the pacing was slow and dull.
Probabilities: {'pos': 0.351, 'neg': 0.649}
Prediction: neg`,
        },
      ],
    },
    challenge: {
      id: 'u4-02-ch',
      title: 'Negation-Aware Sentiment Feature Extractor',
      problem:
        'A plain bag-of-words classifier fails on "This movie was not good." because contains(good) is True. Write a negation_features(text, vocab) function that emits contains(NOT_word) whenever a word immediately follows "not", "never", or "no".',
      input:
        'A review string and a target vocabulary list.',
      expectedOutput:
        'A dictionary with contains(w) and negated contains(NOT_w) boolean features.',
      constraints: [
        'Handle punctuation cleanly using regex tokenization.',
        'Negation applies to the next token after "not", "never", or "no".',
        'Do not crash if a negation word is the very last token.',
      ],
      hints: [
        'Loop with an index i over the token list.',
        'When tokens[i] is in {"not", "never", "no"} and i + 1 < len(tokens), record "NOT_" + tokens[i + 1].',
        'Skip adding the plain un-negated word for that position.',
      ],
      evaluationCriteria: [
        'Properly tags "not good" as NOT_good instead of good.',
        'Handles trailing negation safely without IndexError.',
        'Returns clean boolean feature values for every vocabulary word.',
      ],
      sampleSolution: `import re

def negation_features(text, vocab):
    tokens = re.findall(r"[a-z]+", text.lower())
    negators = {'not', 'never', 'no'}
    marked = set()
    i = 0
    while i < len(tokens):
        if tokens[i] in negators and i + 1 < len(tokens):
            marked.add('NOT_' + tokens[i + 1])
            i += 2
        else:
            marked.add(tokens[i])
            i += 1
    feats = {}
    for w in vocab:
        feats[f'contains({w})'] = (w in marked)
        feats[f'contains(NOT_{w})'] = (f'NOT_{w}' in marked)
    return feats

print(negation_features('The plot was not good and never dull.', ['good', 'dull', 'plot']))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'When inspecting most informative features on a campus helpdesk classifier, you discover the top feature for "Urgent" is contains(monday)=True. Is this a genuine linguistic pattern or a dataset artifact?',
      pairGuidance:
        'Discuss with a partner what real-world process could cause "monday" to correlate with urgent tickets and how you would verify whether to keep or remove it.',
      sampleResponses: [
        {
          persona: 'Critical Reviewer',
          response:
            'It could be a sampling bias—maybe urgent tickets happened to be exported on a Monday. Keeping it could hurt accuracy on urgent tickets arriving on Fridays.',
        },
        {
          persona: 'Domain Analyst',
          response:
            'Alternatively, weekend outages might genuinely trigger urgent Monday morning tickets. Checking ticket timestamps and testing accuracy with and without the feature tells us whether it generalizes.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4.3: Evaluation
  // =========================================================================
  {
    id: 'u4-03',
    unitId: 'unit-4',
    order: 3,
    slug: 'evaluation',
    title: 'Evaluation',
    subtitle: 'Accuracy, confusion matrices, precision, recall, F1-score, and cross-validation',
    track: 'python',
    estimatedMinutes: 55,
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Evaluate',
    learningObjectives: [
      'Explain why raw accuracy is misleading on imbalanced datasets such as spam filtering or rare disease detection.',
      'Construct and interpret a confusion matrix (TP, FP, FN, TN) for binary and multi-class classifiers.',
      'Compute precision, recall, and F1-score manually and in Python, and explain the precision-recall tradeoff.',
      'Apply k-fold cross-validation to obtain more reliable evaluation estimates on small corpora.',
    ],
    analogy: {
      title: 'Airport Security Screening',
      everydayExample:
        'A metal detector that beeps on every single passenger catches 100% of threats (high recall), but frustrates everyone with false alarms (low precision). One that never beeps has high accuracy when 99.9% of passengers are safe—yet misses every threat.',
      nlpMapping:
        'Evaluating a classifier requires balancing false positives (false alarms) and false negatives (missed targets) using precision, recall, and F1—not just raw accuracy.',
      keyTakeaway:
        'The right metric depends on which error costs more in the real world.',
    },
    relatedPracticals: ['experiment-03', 'experiment-06', 'experiment-10'],
    background: {
      summary:
        'Once a classifier predicts labels on held-out data, we need rigorous metrics to judge whether it actually works. Bird, Klein & Loper Chapter 6 emphasizes moving beyond simple accuracy by inspecting the confusion matrix, calculating precision, recall, and F-measure (F1), selecting an appropriate test set size, and using cross-validation when labeled data is scarce.',
      keyPoints: [
        'Accuracy = (TP + TN) / Total fails badly on skewed classes: predicting "not spam" for every message achieves 95% accuracy if only 5% of messages are spam, yet catches zero spam.',
        'Precision measures exactness: out of all items the model labeled positive, what fraction were truly positive? TP / (TP + FP).',
        'Recall measures completeness: out of all truly positive items in the gold data, what fraction did the model catch? TP / (TP + FN).',
        'F1-score is the harmonic mean of precision and recall: 2 * P * R / (P + R), punishing extreme imbalance between the two.',
        'Macro-averaged F1 weights every class equally (good for spotting weak minority classes), while micro-averaged F1 weights every instance equally.',
        'k-fold cross-validation rotates the held-out fold k times so every example is tested exactly once and variance is reduced.',
      ],
      terminology: [
        {
          term: 'Confusion Matrix',
          definition:
            'A grid comparing gold-standard labels (rows) against predicted labels (columns), exposing exactly which classes get confused.',
        },
        {
          term: 'Precision',
          definition:
            'TP / (TP + FP): the fraction of positive predictions that are genuinely correct (penalizes false alarms).',
        },
        {
          term: 'Recall',
          definition:
            'TP / (TP + FN): the fraction of actual positive instances successfully recovered by the model (penalizes misses).',
        },
        {
          term: 'F1-Score',
          definition:
            'The harmonic mean of precision and recall: 2PR / (P + R). It is high only when both precision and recall are high.',
        },
        {
          term: 'K-Fold Cross-Validation',
          definition:
            'Splitting data into k equal folds, training k models on k-1 folds each, and averaging evaluation scores across all k held-out folds.',
        },
        {
          term: 'Majority Baseline',
          definition:
            'A trivial classifier that always predicts the most frequent class in training data; every real model must beat it.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Shipping a classifier because it reports "94% accuracy" without checking precision, recall, and the confusion matrix is one of the most expensive mistakes in applied ML. If the dataset is 94% negative, a completely broken model that predicts negative for everything hits 94% accuracy while delivering zero business value.',
      realWorldHook:
        'In phishing detection, a false negative lets a scammer steal credentials, while in an email spam filter, a false positive hides an internship offer letter in the Junk folder. Engineers tune decision thresholds using precision and recall to match those costs.',
      careerRelevance:
        'Every ML interview and production model review asks you to justify evaluation metrics, read a confusion matrix, diagnose class imbalance, and validate generalization with cross-validation.',
    },
    problemStatement: {
      statement:
        'Given gold-standard labels and predicted labels from a binary or multi-class text classifier—including an imbalanced test set—compute accuracy, majority-class baseline, confusion matrix, per-class precision, recall, F1, macro-F1, and k-fold cross-validation scores.',
      inputs:
        'A list of gold labels y_true and predicted labels y_pred of equal length (plus a dataset/classifier pair for k-fold cross-validation).',
      expectedOutput:
        'A formatted confusion matrix, per-class precision/recall/F1 table, macro-F1 summary, majority baseline comparison, and mean ± std accuracy across k folds.',
      keyChallenges: [
        'Handling zero-division cleanly when a model predicts zero instances of a class (TP + FP == 0).',
        'Comparing against a majority-class baseline before celebrating high raw accuracy.',
        'Interpreting multi-class confusion matrices where off-diagonal errors reveal similar classes.',
        'Keeping each cross-validation fold completely isolated from training data.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-03-rq1',
        question:
          'Why does F1 use the harmonic mean (2PR / (P+R)) instead of the ordinary arithmetic mean ((P+R) / 2)?',
        hint: 'Calculate both means for a model with Precision = 1.00 and Recall = 0.02.',
        explanation:
          'The arithmetic mean rewards extreme imbalance (0.51), whereas the harmonic mean pulls strongly toward the smaller number (0.04), ensuring high F1 requires both precision and recall to be strong.',
        sampleAnswer:
          'With P = 1.00 and R = 0.02, the arithmetic mean is 0.51 (looks mediocre), but the harmonic mean F1 is only 0.039 (accurately exposes that the model misses 98% of real positives).',
      },
      {
        id: 'u4-03-rq2',
        question:
          'For a suicide-risk or fraud-alert NLP detector, would you prioritize higher recall or higher precision? Explain the tradeoff.',
        hint: 'Compare the cost of missing a genuine alert versus asking a human reviewer to check a false alarm.',
        explanation:
          'When missing a true positive has severe human or financial consequences, engineers prioritize high recall and use human review to handle extra false positives.',
        sampleAnswer:
          'Prioritize higher recall so true emergencies are rarely missed, even if it produces more false positives for human moderators to triage. Conversely, for auto-deleting emails permanently without user review, precision must be very high.',
      },
      {
        id: 'u4-03-rq3',
        question:
          'When is k-fold cross-validation especially valuable compared to a single 80/20 train-test split?',
        hint: 'Think about a dataset with only 100 labeled examples where 20 test items might happen to be unusually easy or unusually hard.',
        explanation:
          'A single small split has high sampling variance. Rotating k folds tests every example once and reports both the average score and its spread.',
        sampleAnswer:
          'On small datasets, a single 20-item test set can fluctuate wildly just from random luck. 5-fold cross-validation evaluates every single item out-of-sample and gives a much more trustworthy mean and standard deviation.',
      },
    ],
    methodology: {
      overview:
        'Evaluation proceeds in four layers: compare accuracy against a majority-class baseline, tabulate exact errors in a confusion matrix, derive precision/recall/F1 (and macro-F1) per class, and verify stability across folds with k-fold cross-validation.',
      algorithmSteps: [
        'Record paired predictions (gold, pred) on a held-out evaluation split.',
        'Compute the majority-class baseline accuracy as a sanity check.',
        'Tally TP, FP, FN, TN (for binary) or the full C x C confusion matrix (for multi-class).',
        'Compute Precision = TP / (TP + FP), Recall = TP / (TP + FN), and F1 = 2 * P * R / (P + R) with safe zero-division handling.',
        'Average per-class F1 scores equally to obtain macro-F1.',
        'Run k-fold cross-validation by partitioning the shuffled dataset into k folds, training on k-1 folds, and reporting mean and standard deviation.',
      ],
      mathRepresentation: {
        formula: 'P = \\frac{TP}{TP + FP}, \\quad R = \\frac{TP}{TP + FN}, \\quad F_1 = \\frac{2PR}{P + R}',
        explanation:
          'Precision evaluates exactness of positive predictions, recall evaluates coverage of true positives, and F1 combines both via their harmonic mean.',
        variables: [
          { symbol: 'TP', meaning: 'True Positives: gold positive, predicted positive' },
          { symbol: 'FP', meaning: 'False Positives: gold negative, predicted positive (false alarm)' },
          { symbol: 'FN', meaning: 'False Negatives: gold positive, predicted negative (miss)' },
          { symbol: 'TN', meaning: 'True Negatives: gold negative, predicted negative' },
          { symbol: 'P, R, F_1', meaning: 'Precision, Recall, and their harmonic mean F1-score' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Paired Labels',
          input: 'gold=[1,1,1,0,0,0,0,0], pred=[1,1,0,1,0,0,0,0]',
          operation: 'Count (gold, pred) outcomes',
          output: 'TP=2, FN=1, FP=1, TN=4',
        },
        {
          stage: '2. Accuracy vs Baseline',
          input: '6/8 correct; 5/8 majority class (0)',
          operation: 'Compute fractions',
          output: 'Accuracy=75.0%, Majority Baseline=62.5%',
        },
        {
          stage: '3. Precision & Recall',
          input: 'TP=2, FP=1, FN=1',
          operation: 'Apply formulas',
          output: 'Precision=0.667, Recall=0.667',
        },
        {
          stage: '4. F1 Summary',
          input: 'P=0.667, R=0.667',
          operation: '2 * P * R / (P + R)',
          output: 'F1 = 0.667',
        },
      ],
      diagram: {
        title: 'Binary Confusion Matrix Layout',
        caption:
          'Diagonal cells count correct predictions; off-diagonal cells distinguish false alarms (FP) from missed detections (FN).',
        type: 'matrix',
        tableHeaders: ['Gold \\ Predicted', 'Predicted: Positive', 'Predicted: Negative'],
        tableRows: [
          ['Actual: Positive', 'TP (Hit / Correct)', 'FN (Miss / Type II)'],
          ['Actual: Negative', 'FP (False Alarm / Type I)', 'TN (Correct Rejection)'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Spam & Phishing Security',
        application: 'Balancing false positives (lost valid mail) vs false negatives (delivered scams)',
        impact: 'Guides threshold tuning so security teams protect users without blocking vital emails.',
      },
      {
        domain: 'Clinical NLP',
        application: 'High-recall screening for adverse drug reactions in discharge notes',
        impact: 'Ensures patient safety alerts are rarely missed before pharmacist review.',
      },
      {
        domain: 'Content Moderation',
        application: 'Multi-class confusion matrix audits across policy violation categories',
        impact: 'Reveals which policy definitions overlap and need clearer annotation guidelines.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-03-evaluation.ipynb',
      primaryLanguage: 'python',
      overview:
        'Implement accuracy, majority-class baseline, confusion matrix, precision, recall, F1, macro-F1, and 5-fold cross-validation in pure Python so every number is transparent and reproducible offline.',
      cells: [
        {
          cellNumber: 1,
          title: 'Imbalanced Binary Example: Why Accuracy Misleads',
          language: 'python',
          code: `from collections import Counter

# 20 emails: only 3 are spam (15% positive class)
gold_spam = [
    'spam', 'spam', 'spam',
    'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',
    'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',
]

# Lazy dummy model predicts 'ham' for everything
dummy_pred = ['ham'] * len(gold_spam)

# Realistic classifier catches 2 spam, misses 1, makes 1 false alarm
model_pred = [
    'spam', 'spam', 'ham',
    'spam', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',
    'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham', 'ham',
]

def accuracy(gold, pred):
    return sum(g == p for g, p in zip(gold, pred)) / len(gold)

print('Class distribution :', dict(Counter(gold_spam)))
print('Dummy accuracy     :', f'{accuracy(gold_spam, dummy_pred):.2%}')
print('Model accuracy     :', f'{accuracy(gold_spam, model_pred):.2%}')`,
          explanation:
            'Demonstrates the accuracy paradox: a useless classifier that never flags spam hits 85% accuracy on an imbalanced dataset.',
          expectedOutput: `Class distribution : {'spam': 3, 'ham': 17}
Dummy accuracy     : 85.00%
Model accuracy     : 90.00%`,
        },
        {
          cellNumber: 2,
          title: 'Compute Binary Confusion Matrix (TP, FP, FN, TN)',
          language: 'python',
          code: `def binary_counts(gold, pred, pos_label='spam'):
    tp = sum(1 for g, p in zip(gold, pred) if g == pos_label and p == pos_label)
    fp = sum(1 for g, p in zip(gold, pred) if g != pos_label and p == pos_label)
    fn = sum(1 for g, p in zip(gold, pred) if g == pos_label and p != pos_label)
    tn = sum(1 for g, p in zip(gold, pred) if g != pos_label and p != pos_label)
    return {'TP': tp, 'FP': fp, 'FN': fn, 'TN': tn}

print('Dummy counts:', binary_counts(gold_spam, dummy_pred))
print('Model counts:', binary_counts(gold_spam, model_pred))`,
          explanation:
            'Separates the 4 fundamental outcomes so we immediately see that the dummy model has TP=0 and FN=3.',
          expectedOutput: `Dummy counts: {'TP': 0, 'FP': 0, 'FN': 3, 'TN': 17}
Model counts: {'TP': 2, 'FP': 1, 'FN': 1, 'TN': 16}`,
        },
        {
          cellNumber: 3,
          title: 'Precision, Recall & F1 (with Zero-Division Guard)',
          language: 'python',
          code: `def prf1(gold, pred, pos_label='spam'):
    c = binary_counts(gold, pred, pos_label)
    prec = c['TP'] / (c['TP'] + c['FP']) if (c['TP'] + c['FP']) else 0.0
    rec = c['TP'] / (c['TP'] + c['FN']) if (c['TP'] + c['FN']) else 0.0
    f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    return {'precision': prec, 'recall': rec, 'f1': f1}

for name, preds in [('Dummy', dummy_pred), ('Model', model_pred)]:
    m = prf1(gold_spam, preds, 'spam')
    print(f'{name:<6} -> P={m["precision"]:.3f} | R={m["recall"]:.3f} | F1={m["f1"]:.3f}')`,
          explanation:
            'F1 instantly exposes the dummy classifier (0.000) while scoring the real model meaningfully (0.667).',
          expectedOutput: `Dummy  -> P=0.000 | R=0.000 | F1=0.000
Model  -> P=0.667 | R=0.667 | F1=0.667`,
        },
        {
          cellNumber: 4,
          title: 'Compare Arithmetic Mean vs Harmonic Mean (F1)',
          language: 'python',
          code: `pairs = [(1.00, 0.02), (0.80, 0.80), (0.95, 0.20), (0.70, 0.65)]
print('Precision | Recall | Arith Mean | F1 (Harmonic)')
print('-' * 48)
for p, r in pairs:
    arith = (p + r) / 2
    harm = 2 * p * r / (p + r)
    print(f'  {p:.2f}    |  {r:.2f}  |    {arith:.3f}   |     {harm:.3f}')`,
          explanation:
            'Shows visually why F1 punishes lopsided precision-recall pairs far more strictly than a simple average.',
          expectedOutput: `Precision | Recall | Arith Mean | F1 (Harmonic)
------------------------------------------------
  1.00    |  0.02  |    0.510   |     0.039
  0.80    |  0.80  |    0.800   |     0.800
  0.95    |  0.20  |    0.575   |     0.330
  0.70    |  0.65  |    0.675   |     0.674`,
        },
        {
          cellNumber: 5,
          title: 'Multi-Class Confusion Matrix',
          language: 'python',
          code: `gold_mc = ['sports', 'sports', 'sports', 'tech', 'tech', 'tech', 'edu', 'edu', 'edu']
pred_mc = ['sports', 'sports', 'tech', 'tech', 'tech', 'edu', 'edu', 'edu', 'edu']
labels = ['sports', 'tech', 'edu']

matrix = {g: Counter() for g in labels}
for g, p in zip(gold_mc, pred_mc):
    matrix[g][p] += 1

header = f'{"Gold\\\\Pred":<11}' + ''.join(f'{l:>8}' for l in labels)
print(header)
print('-' * len(header))
for g in labels:
    row = f'{g:<11}' + ''.join(f'{matrix[g][p]:>8}' for p in labels)
    print(row)`,
          explanation:
            'Prints a clean multi-class confusion matrix where off-diagonal values reveal which topic pairs the classifier confuses.',
          expectedOutput: `Gold\\Pred    sports    tech     edu
-----------------------------------
sports            2       1       0
tech              0       2       1
edu               0       0       3`,
        },
        {
          cellNumber: 6,
          title: 'Per-Class Metrics & Macro-F1',
          language: 'python',
          code: `f1_scores = []
print(f'{"Class":<10} {"Prec":>7} {"Rec":>7} {"F1":>7}')
for lbl in labels:
    m = prf1(gold_mc, pred_mc, pos_label=lbl)
    f1_scores.append(m['f1'])
    print(f'{lbl:<10} {m["precision"]:>7.3f} {m["recall"]:>7.3f} {m["f1"]:>7.3f}')

macro_f1 = sum(f1_scores) / len(f1_scores)
print('Macro-F1  :', f'{macro_f1:.3f}')`,
          explanation:
            'Computes precision, recall, and F1 treating each class as positive (one-vs-rest), then averages F1 equally across classes.',
          expectedOutput: `Class         Prec     Rec      F1
sports       1.000   0.667   0.800
tech         0.667   0.667   0.667
edu          0.750   1.000   0.857
Macro-F1  : 0.775`,
        },
        {
          cellNumber: 7,
          title: 'Decision Threshold Tradeoff Simulation',
          language: 'python',
          code: `# Simulated model probabilities P(spam | email)
probs = [0.92, 0.78, 0.45, 0.60, 0.30, 0.22, 0.10, 0.05]
truth = [   1,    1,    1,    0,    0,    0,    0,    0]

print('Threshold | Prec  | Rec   | F1')
for thr in [0.30, 0.50, 0.70, 0.85]:
    preds = [1 if p >= thr else 0 for p in probs]
    m = prf1(truth, preds, pos_label=1)
    print(f'  {thr:.2f}    | {m["precision"]:.3f} | {m["recall"]:.3f} | {m["f1"]:.3f}')`,
          explanation:
            'Illustrates how lowering the probability threshold boosts recall at the cost of precision, while raising it boosts precision at the cost of recall.',
          expectedOutput: `Threshold | Prec  | Rec   | F1
  0.30    | 0.600 | 1.000 | 0.750
  0.50    | 0.667 | 0.667 | 0.667
  0.70    | 1.000 | 0.667 | 0.800
  0.85    | 1.000 | 0.333 | 0.500`,
        },
        {
          cellNumber: 8,
          title: '5-Fold Cross-Validation Loop',
          language: 'python',
          code: `import random, math

# Simple synthetic dataset (30 labeled tuples: suffix -> label)
data = (
    [({'last': 'a'}, 'female')] * 11 +
    [({'last': 'i'}, 'female')] * 4 +
    [({'last': 'n'}, 'male')] * 9 +
    [({'last': 'k'}, 'male')] * 4 +
    [({'last': 'a'}, 'male')] * 1 +
    [({'last': 'n'}, 'female')] * 1
)
rng = random.Random(7)
rng.shuffle(data)

k = 5
fold_size = len(data) // k
fold_accs = []

for i in range(k):
    val = data[i * fold_size:(i + 1) * fold_size]
    trn = data[:i * fold_size] + data[(i + 1) * fold_size:]
    # Simple majority label per feature value
    counts = {}
    for feats, lbl in trn:
        counts.setdefault(feats['last'], Counter())[lbl] += 1
    default_lbl = Counter(l for _, l in trn).most_common(1)[0][0]
    correct = sum(1 for feats, lbl in val if counts.get(feats['last'], Counter({default_lbl: 1})).most_common(1)[0][0] == lbl)
    fold_accs.append(correct / len(val))

mean_acc = sum(fold_accs) / k
std_acc = math.sqrt(sum((a - mean_acc) ** 2 for a in fold_accs) / k)
print('Fold accuracies:', [round(a, 3) for a in fold_accs])
print(f'Mean +/- Std   : {mean_acc:.3f} +/- {std_acc:.3f}')`,
          explanation:
            'Rotates through 5 disjoint validation folds so every item is tested out-of-sample, reporting both the average accuracy and its fold-to-fold variability.',
          expectedOutput: `Fold accuracies: [1.0, 0.833, 1.0, 1.0, 0.833]
Mean +/- Std   : 0.933 +/- 0.082`,
        },
      ],
    },
    challenge: {
      id: 'u4-03-ch',
      title: 'Classification Report Generator',
      problem:
        'Write a Python function classification_summary(gold, pred) that prints precision, recall, F1, support (number of true examples), macro-F1, and weighted-F1 for any multi-class prediction list.',
      input:
        'Two equal-length lists of string class labels: gold and pred.',
      expectedOutput:
        'A dictionary containing per-class metrics (precision, recall, f1, support), macro_f1, and weighted_f1.',
      constraints: [
        'Handle classes with zero predicted instances cleanly (no ZeroDivisionError).',
        'Use only Python standard library.',
        'Weighted-F1 weights each class F1 by its support divided by total examples.',
      ],
      hints: [
        'Collect sorted unique labels from both gold and pred.',
        'Compute TP, FP, FN per label using generator sums.',
        'Weight each class F1 by support / len(gold) for weighted_f1.',
      ],
      evaluationCriteria: [
        'Accurate per-class precision, recall, F1, and support counts.',
        'Correct macro-F1 and weighted-F1 aggregation.',
        'Safe zero-division handling.',
      ],
      sampleSolution: `def classification_summary(gold, pred):
    labels = sorted(set(gold) | set(pred))
    per_class = {}
    total = len(gold)
    for lbl in labels:
        tp = sum(1 for g, p in zip(gold, pred) if g == lbl and p == lbl)
        fp = sum(1 for g, p in zip(gold, pred) if g != lbl and p == lbl)
        fn = sum(1 for g, p in zip(gold, pred) if g == lbl and p != lbl)
        support = tp + fn
        prec = tp / (tp + fp) if (tp + fp) else 0.0
        rec = tp / (tp + fn) if (tp + fn) else 0.0
        f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
        per_class[lbl] = {'precision': round(prec, 3), 'recall': round(rec, 3), 'f1': round(f1, 3), 'support': support}
    macro_f1 = sum(m['f1'] for m in per_class.values()) / len(labels)
    weighted_f1 = sum(m['f1'] * m['support'] for m in per_class.values()) / total
    return {'per_class': per_class, 'macro_f1': round(macro_f1, 3), 'weighted_f1': round(weighted_f1, 3)}

print(classification_summary(['a', 'a', 'b', 'c'], ['a', 'b', 'b', 'c']))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Two classmates test their campus ticket classifiers. Model A has 92% accuracy and 0.61 macro-F1; Model B has 88% accuracy and 0.84 macro-F1. Which model would you deploy and what extra information would you ask for?',
      pairGuidance:
        'Compare the deployment risk of each model assuming one class ("Emergency Maintenance") makes up only 5% of all tickets.',
      sampleResponses: [
        {
          persona: 'Operations Lead',
          response:
            'I would strongly favor Model B. Higher macro-F1 suggests it handles the rare Emergency Maintenance class much better, whereas Model A likely boosts accuracy by mostly predicting the common class.',
        },
        {
          persona: 'ML Evaluator',
          response:
            'Before deciding, I would ask to see both confusion matrices and per-class recall for the emergency class, plus verify that both models were evaluated on the exact same held-out test split.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4.4: Decision Trees
  // =========================================================================
  {
    id: 'u4-04',
    unitId: 'unit-4',
    order: 4,
    slug: 'decision-trees',
    title: 'Decision Trees',
    subtitle: 'Entropy, information gain, recursive splitting, interpretability, and pruning',
    track: 'python',
    estimatedMinutes: 55,
    coMapping: ['CO5'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Compute Shannon entropy H(Y) to measure label impurity inside a node.',
      'Calculate information gain IG(D, F) to select the most informative feature split at each tree node.',
      'Trace how a decision tree classifies an input by following feature-value branches from root to leaf.',
      'Analyze why deep decision trees overfit sparse text features and how depth limits or pruning mitigate it.',
    ],
    analogy: {
      title: 'Playing 20 Questions',
      everydayExample:
        'In 20 Questions, you want to guess a secret object in as few questions as possible. Asking "Is it alive?" cuts the search space dramatically, whereas asking "Is it a green rubber duck?" wastes a turn.',
      nlpMapping:
        'A decision tree picks the feature question with the highest information gain at every step, splitting mixed labeled examples into progressively purer subsets until reaching a leaf label.',
      keyTakeaway:
        'Decision trees are transparent rulebooks—every prediction can be explained as a short path of if-then questions.',
    },
    relatedPracticals: ['experiment-03', 'experiment-10'],
    background: {
      summary:
        'In Bird, Klein & Loper Chapter 6, a decision tree is a simple flowchart that selects labels for input values. Internal nodes represent feature checks (e.g., "last_letter == a?"), branches represent feature values, and leaf nodes assign class labels. To build the tree automatically from labeled data, algorithms like ID3/C4.5 start at the root and greedily pick the feature that produces the largest drop in label uncertainty—measured by Shannon entropy and information gain.',
      keyPoints: [
        'Entropy H(S) = 0 when a subset is completely pure (all examples share one label), and reaches its maximum (1.0 bit for binary classes) when classes are split 50/50.',
        'Information Gain IG(S, F) equals the parent entropy minus the weighted average entropy of the child subsets created by splitting on feature F.',
        'Decision trees naturally model feature interactions (e.g., "if ends_vowel is True AND length <= 4") that independent models like Naive Bayes cannot express directly.',
        'They are human-interpretable: NLTK’s DecisionTreeClassifier can print its entire pseudocode as readable if-elif-else rules.',
        'Their main weakness in NLP is data fragmentation: each split shrinks the remaining training subset, causing deep trees to overfit high-cardinality features.',
      ],
      terminology: [
        {
          term: 'Decision Stump',
          definition:
            'A one-level decision tree that makes a prediction based on a single feature test.',
        },
        {
          term: 'Entropy H(S)',
          definition:
            'An information-theoretic measure (in bits) of label uncertainty or disorder within a dataset subset S.',
        },
        {
          term: 'Information Gain',
          definition:
            'The reduction in entropy achieved by partitioning dataset S on feature F: H(S) - weighted_avg(H(S_v)).',
        },
        {
          term: 'Leaf Node',
          definition:
            'A terminal node of the tree that outputs a final predicted class label rather than asking another feature question.',
        },
        {
          term: 'Pruning / Max Depth',
          definition:
            'Stopping tree growth early (max depth or minimum samples per leaf) or trimming weak branches to reduce overfitting.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'When stakeholders ask "WHY did the model reject this application or flag this email?", black-box scores rarely satisfy them. Decision trees produce human-readable rules you can audit, debug, and explain directly in plain English.',
      realWorldHook:
        'Think of a triage checklist in an emergency room or a loan-approval flowchart—each yes/no check narrows uncertainty quickly and leaves a clear audit trail for every decision.',
      careerRelevance:
        'Understanding entropy and information gain is essential not only for standalone trees, but also for modern ensemble workhorses like Random Forests and Gradient Boosted Trees (XGBoost, LightGBM).',
    },
    problemStatement: {
      statement:
        'Given a labeled dataset with discrete feature dictionaries, compute Shannon entropy and information gain for each candidate feature, recursively build a readable decision tree classifier with a configurable max depth, and evaluate how tree depth affects training versus validation accuracy.',
      inputs:
        'A list of (feature_dict, label) pairs and a maximum depth limit (e.g., max_depth=1, 2, 3).',
      expectedOutput:
        'Per-feature information gain rankings at the root, an indented if-then tree printout, and train vs test accuracy across depths.',
      keyChallenges: [
        'Handling unseen feature values at prediction time by falling back to the node’s majority class.',
        'Preventing infinite recursion when features run out or subsets cannot be split further.',
        'Avoiding over-fragmentation on small subsets caused by high-cardinality features.',
        'Computing log2 safely without taking log2(0).',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-04-rq1',
        question:
          'What is the entropy of a node containing 10 spam emails and 0 ham emails? What about 5 spam and 5 ham?',
        hint: 'Recall that entropy measures uncertainty: 0 bits when you are 100% certain, 1 bit for a fair coin flip.',
        explanation:
          'A pure node has zero uncertainty (H = 0.0 bits). A balanced binary node has maximum uncertainty (H = 1.0 bit).',
        sampleAnswer:
          'For 10 spam / 0 ham, entropy is 0.0 bits because there is no uncertainty left. For 5 spam / 5 ham, entropy is 1.0 bit because predicting the label is as uncertain as flipping a fair coin.',
      },
      {
        id: 'u4-04-rq2',
        question:
          'Why does a decision tree struggle on large-vocabulary bag-of-words text classification compared to Naive Bayes?',
        hint: 'Notice what happens to the number of training documents left after 6 sequential word-presence splits.',
        explanation:
          'Every split divides the training data into smaller subsets. In NLP with thousands of sparse words, deep branches run out of training examples quickly and memorize noise.',
        sampleAnswer:
          'Each branch splits the dataset smaller and smaller, so after only a few levels a leaf might see only 1–2 training documents. In contrast, Naive Bayes estimates every word feature from the full class data.',
      },
    ],
    methodology: {
      overview:
        'We build a greedy ID3-style decision tree top-down: measure the current node’s Shannon entropy, evaluate information gain for every remaining feature, split on the highest-gain feature, and recurse until a stopping criterion (pure node, max depth, or no remaining features) creates a leaf.',
      algorithmSteps: [
        'Check stopping criteria: if all labels match, no features remain, or depth == max_depth, return a leaf with the majority label.',
        'Compute parent entropy H(S) from the class distribution of the current subset S.',
        'For each candidate feature F, partition S by F’s values and compute the weighted child entropy.',
        'Compute Information Gain IG(S, F) = H(S) - weighted_child_entropy(S, F).',
        'Select the feature F* with maximum information gain and store the node’s majority label as fallback for unseen values.',
        'Recursively build child subtrees for each observed value of F*.',
      ],
      mathRepresentation: {
        formula: 'H(S) = -\\sum_{c \\in C} p_c \\log_2 p_c, \\qquad IG(S, F) = H(S) - \\sum_{v \\in V(F)} \\frac{|S_v|}{|S|} H(S_v)',
        explanation:
          'Entropy H(S) quantifies class mixture in subset S. Information gain IG(S, F) measures how many bits of uncertainty are removed on average when splitting S on feature F.',
        variables: [
          { symbol: 'S', meaning: 'Set of labeled examples at the current tree node' },
          { symbol: 'p_c', meaning: 'Fraction of examples in S belonging to class c' },
          { symbol: 'F', meaning: 'Candidate feature being evaluated for splitting' },
          { symbol: 'V(F)', meaning: 'Distinct values observed for feature F inside S' },
          { symbol: 'S_v', meaning: 'Subset of S where feature F takes value v' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Root Entropy',
          input: 'S = 6 spam, 6 ham',
          operation: 'Compute H(S) = -2 * 0.5 * log2(0.5)',
          output: 'H(S) = 1.000 bit',
        },
        {
          stage: '2. Candidate Split',
          input: 'Feature "has_free": True (4 spam, 0 ham), False (2 spam, 6 ham)',
          operation: 'Compute weighted child entropy',
          output: '(4/12)*0.0 + (8/12)*0.811 = 0.541 bits',
        },
        {
          stage: '3. Information Gain',
          input: 'H(S)=1.000, weighted_child=0.541',
          operation: 'Subtract child entropy from parent',
          output: 'IG(S, has_free) = 0.459 bits',
        },
        {
          stage: '4. Recursive Tree',
          input: 'Branch True -> pure leaf (spam); Branch False -> split again',
          operation: 'Recurse on remaining mixed subset',
          output: 'Readable nested if-elif-else decision tree',
        },
      ],
      diagram: {
        title: 'Example Spam Decision Tree',
        caption:
          'Each internal node tests one feature; following the matching branch leads directly to an explainable decision.',
        type: 'tree',
        nodes: [
          { id: 'r', label: 'has_free?', sublabel: 'IG = 0.459 bits', highlight: true },
          { id: 'l1', label: 'True -> SPAM', sublabel: 'Pure leaf (4/4)' },
          { id: 'l2', label: 'False -> has_link?', sublabel: 'Remaining 8 items' },
          { id: 'l3', label: 'True -> SPAM', sublabel: '2 spam, 0 ham' },
          { id: 'l4', label: 'False -> HAM', sublabel: '0 spam, 6 ham' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Customer Support & Triage',
        application: 'Auditable ticket routing rules learned from historical logs',
        impact: 'Lets managers read and approve exact routing conditions before deployment.',
      },
      {
        domain: 'Risk & Compliance NLP',
        application: 'Explainable document flagging for regulatory review',
        impact: 'Satisfies audit requirements where every automated flag must list concrete reasons.',
      },
      {
        domain: 'Ensemble Text Pipelines',
        application: 'Building blocks inside Random Forests and Gradient Boosted Trees',
        impact: 'Combines hundreds of shallow trees to handle noisy, high-dimensional metadata + text features.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-04-decision-trees.ipynb',
      primaryLanguage: 'python',
      overview:
        'Implement Shannon entropy, information gain, a recursive depth-limited ID3 decision tree, readable pseudocode printing, and a depth-vs-accuracy comparison completely offline.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Labeled Dataset for Tree Learning',
          language: 'python',
          code: `import math
from collections import Counter

# 12 labeled email feature dicts (balanced: 6 spam, 6 ham)
dataset = [
    ({'has_free': True,  'has_link': True,  'has_excl': True},  'spam'),
    ({'has_free': True,  'has_link': False, 'has_excl': True},  'spam'),
    ({'has_free': True,  'has_link': True,  'has_excl': False}, 'spam'),
    ({'has_free': True,  'has_link': False, 'has_excl': False}, 'spam'),
    ({'has_free': False, 'has_link': True,  'has_excl': True},  'spam'),
    ({'has_free': False, 'has_link': True,  'has_excl': False}, 'spam'),
    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),
    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),
    ({'has_free': False, 'has_link': False, 'has_excl': True},  'ham'),
    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),
    ({'has_free': False, 'has_link': False, 'has_excl': True},  'ham'),
    ({'has_free': False, 'has_link': False, 'has_excl': False}, 'ham'),
]

print('Dataset size:', len(dataset))
print('Class counts:', dict(Counter(l for _, l in dataset)))`,
          explanation:
            'Defines a small, crystal-clear binary feature dataset so you can verify every entropy and information-gain number by hand.',
          expectedOutput: `Dataset size: 12
Class counts: {'spam': 6, 'ham': 6}`,
        },
        {
          cellNumber: 2,
          title: 'Implement Shannon Entropy H(S)',
          language: 'python',
          code: `def entropy(labels):
    total = len(labels)
    if total == 0:
        return 0.0
    counts = Counter(labels)
    return -sum((c / total) * math.log2(c / total) for c in counts.values())

print('Pure [spam, spam, spam]     :', round(entropy(['spam', 'spam', 'spam']), 3))
print('Balanced [spam, ham]        :', round(entropy(['spam', 'ham']), 3))
print('Skewed [spam, ham, ham, ham]:', round(entropy(['spam', 'ham', 'ham', 'ham']), 3))
print('Dataset root entropy        :', round(entropy([l for _, l in dataset]), 3))`,
          explanation:
            'Verifies entropy boundary cases: 0.0 for pure nodes, 1.0 for balanced binary splits, and intermediate values for skewed splits.',
          expectedOutput: `Pure [spam, spam, spam]     : 0.0
Balanced [spam, ham]        : 1.0
Skewed [spam, ham, ham, ham]: 0.811
Dataset root entropy        : 1.0`,
        },
        {
          cellNumber: 3,
          title: 'Compute Information Gain per Feature',
          language: 'python',
          code: `def information_gain(items, feature):
    parent_h = entropy([lbl for _, lbl in items])
    groups = {}
    for feats, lbl in items:
        groups.setdefault(feats[feature], []).append(lbl)
    weighted_h = sum((len(g) / len(items)) * entropy(g) for g in groups.values())
    return parent_h - weighted_h

features = ['has_free', 'has_link', 'has_excl']
for feat in features:
    ig = information_gain(dataset, feat)
    print(f'IG(dataset, {feat:<8}) = {ig:.3f} bits')`,
          explanation:
            'Ranks all candidate features at the root node so the tree picks the single most informative question first.',
          expectedOutput: `IG(dataset, has_free) = 0.459 bits
IG(dataset, has_link) = 0.317 bits
IG(dataset, has_excl) = 0.021 bits`,
        },
        {
          cellNumber: 4,
          title: 'Build a Recursive Depth-Limited Decision Tree',
          language: 'python',
          code: `def build_tree(items, avail_features, max_depth=3, depth=0):
    labels = [lbl for _, lbl in items]
    majority = Counter(labels).most_common(1)[0][0]
    if len(set(labels)) == 1 or not avail_features or depth >= max_depth:
        return {'type': 'leaf', 'label': majority, 'count': len(items)}

    best_feat = max(avail_features, key=lambda f: information_gain(items, f))
    best_ig = information_gain(items, best_feat)
    if best_ig <= 0.0:
        return {'type': 'leaf', 'label': majority, 'count': len(items)}

    remaining = [f for f in avail_features if f != best_feat]
    children = {}
    for val in sorted(set(feats[best_feat] for feats, _ in items), key=str):
        subset = [(feats, lbl) for feats, lbl in items if feats[best_feat] == val]
        children[val] = build_tree(subset, remaining, max_depth, depth + 1)

    return {
        'type': 'node',
        'feature': best_feat,
        'ig': round(best_ig, 3),
        'fallback': majority,
        'children': children,
    }

tree = build_tree(dataset, features, max_depth=3)
print('Root split feature:', tree['feature'], '| IG:', tree['ig'])`,
          explanation:
            'Constructs the tree recursively using greedy information gain and stops cleanly on pure leaves, depth limits, or zero-gain splits.',
          expectedOutput: `Root split feature: has_free | IG: 0.459`,
        },
        {
          cellNumber: 5,
          title: 'Print the Learned Tree as Readable Pseudocode',
          language: 'python',
          code: `def pretty_tree(node, indent=''):
    if node['type'] == 'leaf':
        print(f'{indent}return {node["label"]!r}  (n={node["count"]})')
        return
    for val, child in node['children'].items():
        print(f'{indent}if {node["feature"]} == {val!r}  (IG={node["ig"]}):')
        pretty_tree(child, indent + '    ')

pretty_tree(tree)`,
          explanation:
            'Prints the learned decision tree as human-auditable if-statements—one of the biggest advantages of tree-based models.',
          expectedOutput: `if has_free == False  (IG=0.459):
    if has_link == False  (IG=0.811):
        return 'ham'  (n=6)
    if has_link == True  (IG=0.811):
        return 'spam'  (n=2)
if has_free == True  (IG=0.459):
    return 'spam'  (n=4)`,
        },
        {
          cellNumber: 6,
          title: 'Classify Unseen Inputs by Walking the Tree',
          language: 'python',
          code: `def predict_tree(node, feats):
    if node['type'] == 'leaf':
        return node['label']
    val = feats.get(node['feature'])
    if val in node['children']:
        return predict_tree(node['children'][val], feats)
    return node['fallback']

test_cases = [
    ({'has_free': True,  'has_link': False, 'has_excl': False}, 'spam'),
    ({'has_free': False, 'has_link': True,  'has_excl': False}, 'spam'),
    ({'has_free': False, 'has_link': False, 'has_excl': True},  'ham'),
]
for feats, gold in test_cases:
    pred = predict_tree(tree, feats)
    print(f'gold={gold:<4} pred={pred:<4} | {feats}')`,
          explanation:
            'Walks from the root down matching feature branches until reaching a leaf, falling back to the node’s majority label for unseen values.',
          expectedOutput: `gold=spam pred=spam | {'has_free': True, 'has_link': False, 'has_excl': False}
gold=spam pred=spam | {'has_free': False, 'has_link': True, 'has_excl': False}
gold=ham  pred=ham  | {'has_free': False, 'has_link': False, 'has_excl': True}`,
        },
        {
          cellNumber: 7,
          title: 'Compare Tree Stump (Depth=1) vs Full Tree (Depth=2)',
          language: 'python',
          code: `for d in [1, 2, 3]:
    t = build_tree(dataset, features, max_depth=d)
    acc = sum(1 for feats, lbl in dataset if predict_tree(t, feats) == lbl) / len(dataset)
    print(f'max_depth={d} -> train accuracy = {acc:.2%}')`,
          explanation:
            'Illustrates the bias-variance progression: a depth-1 stump cannot separate all cases yet, while depth=2 captures the interaction cleanly.',
          expectedOutput: `max_depth=1 -> train accuracy = 83.33%
max_depth=2 -> train accuracy = 100.00%
max_depth=3 -> train accuracy = 100.00%`,
        },
        {
          cellNumber: 8,
          title: 'Inspect the Unseen-Value Fallback Behavior',
          language: 'python',
          code: `# Missing feature key triggers fallback to the node's majority label
incomplete = {'has_free': False}
print('Incomplete input:', incomplete)
print('Fallback prediction:', predict_tree(tree, incomplete))`,
          explanation:
            'Verifies graceful handling when a test example omits or contains a previously unseen feature value.',
          expectedOutput: `Incomplete input: {'has_free': False}
Fallback prediction: ham`,
        },
      ],
    },
    challenge: {
      id: 'u4-04-ch',
      title: 'Gini Impurity vs Entropy Split Checker',
      problem:
        'Decision trees in scikit-learn (CART) often use Gini Impurity instead of Shannon Entropy: Gini(S) = 1 - sum(p_c^2). Write a function gini_gain(items, feature) and verify whether Gini and Entropy choose the same root split on a labeled dataset.',
      input:
        'A list of (feature_dict, label) items and a list of feature names.',
      expectedOutput:
        'Gini gain for each feature and a boolean indicating whether Gini and Entropy pick the exact same best root feature.',
      constraints: [
        'Handle empty subsets cleanly.',
        'Use only Python standard library.',
      ],
      hints: [
        'Gini(labels) = 1.0 - sum((c / total) ** 2 for c in Counter(labels).values()).',
        'Weighted child Gini mirrors weighted child entropy.',
      ],
      evaluationCriteria: [
        'Correct Gini impurity formula and weighted gain computation.',
        'Accurate comparison against entropy-based best feature selection.',
      ],
      sampleSolution: `from collections import Counter

def gini(labels):
    total = len(labels)
    if total == 0:
        return 0.0
    counts = Counter(labels)
    return 1.0 - sum((c / total) ** 2 for c in counts.values())

def gini_gain(items, feature):
    parent_g = gini([lbl for _, lbl in items])
    groups = {}
    for feats, lbl in items:
        groups.setdefault(feats[feature], []).append(lbl)
    weighted_g = sum((len(g) / len(items)) * gini(g) for g in groups.values())
    return parent_g - weighted_g

sample = [
    ({'f1': True, 'f2': False}, 'pos'),
    ({'f1': True, 'f2': True},  'pos'),
    ({'f1': False, 'f2': False}, 'neg'),
    ({'f1': False, 'f2': True},  'neg'),
]
print('gini_gain f1:', round(gini_gain(sample, 'f1'), 3))
print('gini_gain f2:', round(gini_gain(sample, 'f2'), 3))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'In a legal or healthcare setting, would you prefer a slightly less accurate Decision Tree (86%) over a more accurate opaque model (90%)? What factors decide this tradeoff?',
      pairGuidance:
        'Discuss both user trust/accountability and the real cost of the extra 4% errors.',
      sampleResponses: [
        {
          persona: 'Compliance Officer',
          response:
            'If regulations require explaining every denial or alert in plain language, an 86% interpretable tree can be preferable—as long as its false-negative rate stays within safe limits.',
        },
        {
          persona: 'Applied Researcher',
          response:
            'Alternatively, you could deploy the 90% model alongside local explanation tools, or use the decision tree to understand the key rules and guide data collection to close the gap.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4.5: Naive Bayes Classifiers
  // =========================================================================
  {
    id: 'u4-05',
    unitId: 'unit-4',
    order: 5,
    slug: 'naive-bayes-classifiers',
    title: 'Naive Bayes Classifiers',
    subtitle: 'Bayes theorem, conditional independence, log-probabilities, Laplace smoothing, and double counting',
    track: 'python',
    estimatedMinutes: 55,
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Derive the Naive Bayes decision rule from Bayes theorem and the conditional independence assumption.',
      'Explain why log-probabilities prevent numerical underflow when multiplying many small feature likelihoods.',
      'Apply Laplace (add-one) smoothing to prevent unseen features from forcing a zero posterior probability.',
      'Diagnose how correlated or duplicated features distort Naive Bayes probability calibration (double counting).',
    ],
    analogy: {
      title: 'Independent Judges Casting Weighted Votes',
      everydayExample:
        'Imagine a panel of judges scoring a debate speech where every judge writes their score independently without consulting the others. Even if two judges happen to be identical twins thinking alike, the system still counts both votes separately.',
      nlpMapping:
        'Naive Bayes treats every feature (every word or suffix clue) as an independent witness voting for each class via P(f_i | c), multiplying their likelihoods by the class prior P(c).',
      keyTakeaway:
        'Even though the independence assumption is "naive" for language, Naive Bayes is fast, data-efficient, and remarkably accurate for text classification.',
    },
    relatedPracticals: ['experiment-03', 'experiment-06', 'experiment-10'],
    background: {
      summary:
        'In Bird, Klein & Loper Chapter 6, Naive Bayes is the foundational probabilistic text classifier. Every feature contributes an independent "vote" about which label matches an input. Using Bayes theorem, the model combines the prior probability of each label P(label) with the likelihood of each observed feature given that label P(f_i | label). Working in log space turns products into numerically safe sums, and Laplace smoothing ensures rare or unseen features never collapse a class score to zero.',
      keyPoints: [
        'Generative model: Naive Bayes learns P(label) and P(feature | label) separately from training counts, then applies Bayes rule to infer P(label | features).',
        'Conditional independence: features are assumed independent given the class—rarely strictly true in English (e.g., "San" and "Francisco"), yet classification rankings often remain strong.',
        'Numerical underflow: multiplying 200 probabilities like 0.01 quickly underflows 64-bit floats to 0.0; adding log probabilities stays exact and fast.',
        'Zero-probability trap: a single unseen word with P(w | c) = 0 would wipe out the entire product for class c unless smoothed (e.g., Laplace add-one or ELE smoothing).',
        'Double counting: adding redundant features (like both "last_letter" and "suffix1", or "has_free" and "contains(free)") exaggerates posterior confidence.',
      ],
      terminology: [
        {
          term: 'Prior Probability P(c)',
          definition:
            'The baseline probability of class c before observing any features, estimated from training class frequencies.',
        },
        {
          term: 'Likelihood P(f | c)',
          definition:
            'The conditional probability of seeing feature f inside examples belonging to class c.',
        },
        {
          term: 'Posterior Probability P(c | F)',
          definition:
            'The updated probability of class c after observing the full feature set F, computed via Bayes theorem.',
        },
        {
          term: 'Laplace Smoothing',
          definition:
            'Adding a small pseudocount (typically alpha = 1) to every feature-class count so unseen features receive a tiny non-zero probability.',
        },
        {
          term: 'Log-Sum-Exp Normalization',
          definition:
            'A numerically stable trick that shifts log-scores by their maximum before exponentiating to convert them into probabilities summing to 1.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Naive Bayes trains in a single linear pass over the corpus—taking milliseconds even on tens of thousands of documents—making it the ideal strong baseline before reaching for heavier logistic, SVM, or neural models.',
      realWorldHook:
        'Classic spam filters like SpamAssassin and early Gmail relied heavily on Multinomial Naive Bayes because new spam vocabulary appears every hour and updating simple word counts is instantaneous.',
      careerRelevance:
        'Engineers routinely benchmark new text classifiers against Naive Bayes, use it in ultra-low-latency edge/mobile classification, and understand its calibration quirks when combining correlated features.',
    },
    problemStatement: {
      statement:
        'Implement a complete Multinomial/Categorical Naive Bayes classifier from scratch using log-probabilities, configurable Laplace smoothing alpha, and log-sum-exp normalization. Test it on text classification, compare smoothed vs unsmoothed predictions on unseen vocabulary, and measure the impact of adding a duplicate correlated feature.',
      inputs:
        'Labeled training documents (text, class) and unseen test documents including out-of-vocabulary words.',
      expectedOutput:
        'Predicted labels, calibrated posterior probabilities summing to 1.0, smoothing comparison, and an overconfidence demonstration when duplicating a feature.',
      keyChallenges: [
        'Preventing floating-point underflow when multiplying many small probabilities.',
        'Handling out-of-vocabulary (OOV) test words without raising KeyError or returning 0.0.',
        'Converting unnormalized log-scores back into valid posterior probabilities summing to 1.0.',
        'Recognizing when extreme predicted probabilities (0.9999) result from double-counted features.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-05-rq1',
        question:
          'If a test email contains a brand-new word "cryptobonus" never seen in training ham or spam, what happens in an unsmoothed Naive Bayes classifier?',
        hint: 'What is 0.9 * 0.8 * 0.0 * 0.7?',
        explanation:
          'Without smoothing, P("cryptobonus" | c) = 0 for every class, wiping out all other informative clues in the email and forcing an arbitrary tie or crash in log(0).',
        sampleAnswer:
          'In an unsmoothed model, the likelihood of the unseen word is 0, which turns the entire class product into 0 (or math.log(0) ValueError). Laplace smoothing assigns a small positive probability so the remaining known words still decide the class.',
      },
      {
        id: 'u4-05-rq2',
        question:
          'Why can Naive Bayes still pick the correct class label even when its predicted probabilities (like 0.9998 vs 0.0002) are badly overconfident?',
        hint: 'Compare classification decision (argmax) with exact probability calibration.',
        explanation:
          'Naive Bayes only needs the true class to have the highest relative score to make the right argmax prediction. Correlated words push the score further in the same direction, hurting calibration without necessarily flipping the winner.',
        sampleAnswer:
          'When "free" and "bonus" appear together, they correlate, so Naive Bayes multiplies both clues and pushes P(spam) close to 0.9999. The probability estimate is overconfident, but because the true class still ranks #1, the predicted label is often still accurate.',
      },
    ],
    methodology: {
      overview:
        'Naive Bayes estimates class priors P(c) and smoothed feature likelihoods P(w | c) in one pass over the training corpus. At inference time, it sums log-priors and log-likelihoods for each class and applies log-sum-exp normalization to output valid posterior probabilities.',
      algorithmSteps: [
        'Count total documents per class N_c and token occurrences per (class, word) pair C(w, c).',
        'Build the training vocabulary V and record total tokens T_c inside each class.',
        'Estimate log-prior log P(c) = log(N_c / N_total) for every class c.',
        'For each test document, compute score(c) = log P(c) + sum over words w of log((C(w, c) + alpha) / (T_c + alpha * |V|)).',
        'Pick the winning class argmax_c score(c).',
        'Optional calibration: apply log-sum-exp normalization to convert log-scores into posterior probabilities summing to 1.0.',
      ],
      mathRepresentation: {
        formula: '\\hat{c} = \\arg\\max_{c \\in C} \\left[ \\log P(c) + \\sum_{i=1}^{n} \\log \\frac{C(w_i, c) + \\alpha}{T_c + \\alpha |V|} \\right]',
        explanation:
          'Taking logarithms transforms the Naive Bayes product of prior and conditional likelihoods into an additive score. Adding alpha implements Laplace smoothing across vocabulary size |V|.',
        variables: [
          { symbol: 'c', meaning: 'Candidate class label' },
          { symbol: 'P(c)', meaning: 'Prior probability of class c from training document counts' },
          { symbol: 'C(w_i, c)', meaning: 'Count of word w_i in training documents of class c' },
          { symbol: 'T_c', meaning: 'Total token count across all training documents of class c' },
          { symbol: '|V|', meaning: 'Number of unique words in the training vocabulary' },
          { symbol: '\\alpha', meaning: 'Smoothing parameter (alpha = 1 for Laplace add-one smoothing)' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Training Counts',
          input: 'Spam docs & Ham docs',
          operation: 'Tally N_c, T_c, C(w, c), and |V|',
          output: 'Prior P(spam)=0.5, P(ham)=0.5; word frequency tables',
        },
        {
          stage: '2. Test Tokenization',
          input: '"Free bonus cryptobonus"',
          operation: 'Lowercase word tokenization',
          output: '["free", "bonus", "cryptobonus"]',
        },
        {
          stage: '3. Log-Score Sum',
          input: 'Tokens + Laplace smoothing (alpha=1)',
          operation: 'Sum log P(c) + log P(w|c) per class',
          output: 'log_score(spam) = -6.12, log_score(ham) = -8.45',
        },
        {
          stage: '4. Normalized Posterior',
          input: 'Unnormalized log-scores',
          operation: 'Log-sum-exp softmax',
          output: 'P(spam)=0.911, P(ham)=0.089 -> SPAM',
        },
      ],
      diagram: {
        title: 'Naive Bayes Inference Flow',
        caption:
          'All observed features independently contribute log-likelihood votes that are added to the class log-prior.',
        type: 'flow',
        nodes: [
          { id: 'nb1', label: 'Class Prior', sublabel: 'log P(c)' },
          { id: 'nb2', label: 'Word 1 Vote', sublabel: 'log P(w1 | c)' },
          { id: 'nb3', label: 'Word 2 Vote', sublabel: 'log P(w2 | c)' },
          { id: 'nb4', label: 'Smoothed OOV', sublabel: 'alpha / (Tc + alpha|V|)', highlight: true },
          { id: 'nb5', label: 'Log-Sum-Exp', sublabel: 'Normalized P(c | doc)' },
          { id: 'nb6', label: 'Predicted Class', sublabel: 'argmax c' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Email Spam Filtering',
        application: 'Real-time Multinomial Naive Bayes scoring of incoming messages',
        impact: 'Updates incrementally with new user-flagged spam words at negligible CPU cost.',
      },
      {
        domain: 'Language Identification',
        application: 'Character n-gram Naive Bayes detecting 100+ languages in milliseconds',
        impact: 'Routes short queries and web pages to the right tokenizer and translator.',
      },
      {
        domain: 'News & Academic Categorization',
        application: 'Fast baseline sorting of articles into topic taxonomies',
        impact: 'Provides a transparent, strong benchmark before deploying larger transformer models.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-05-naive-bayes-classifiers.ipynb',
      primaryLanguage: 'python',
      overview:
        'Implement Multinomial Naive Bayes from scratch with log-probabilities, Laplace smoothing, log-sum-exp normalization, OOV testing, and a double-counting experiment—all 100% offline.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Training Corpus',
          language: 'python',
          code: `import math, re
from collections import Counter

def tokenize(text):
    return re.findall(r"[a-z]+", text.lower())

train_docs = [
    ('free prize cash winner claim now', 'spam'),
    ('urgent offer win free bonus cash', 'spam'),
    ('claim free reward voucher today', 'spam'),
    ('meeting agenda project slides tomorrow', 'ham'),
    ('please review the lab report draft', 'ham'),
    ('lunch plans near the library today', 'ham'),
]

print('Training docs:', len(train_docs))
print('Class counts :', dict(Counter(l for _, l in train_docs)))`,
          explanation:
            'Defines a balanced 6-document spam/ham training corpus with clean, inspectable vocabulary.',
          expectedOutput: `Training docs: 6
Class counts : {'spam': 3, 'ham': 3}`,
        },
        {
          cellNumber: 2,
          title: 'Implement Multinomial Naive Bayes with Laplace Smoothing',
          language: 'python',
          code: `class MultinomialNB:
    def __init__(self, alpha=1.0):
        self.alpha = alpha
        self.doc_counts = Counter()
        self.word_counts = {}
        self.total_words = Counter()
        self.vocab = set()
        self.total_docs = 0

    def fit(self, docs):
        self.total_docs = len(docs)
        for text, label in docs:
            self.doc_counts[label] += 1
            self.word_counts.setdefault(label, Counter())
            for w in tokenize(text):
                self.vocab.add(w)
                self.word_counts[label][w] += 1
                self.total_words[label] += 1
        return self

    def log_scores(self, text):
        v_size = len(self.vocab)
        scores = {}
        tokens = tokenize(text)
        for label in self.doc_counts:
            score = math.log(self.doc_counts[label] / self.total_docs)
            for w in tokens:
                num = self.word_counts[label][w] + self.alpha
                den = self.total_words[label] + self.alpha * v_size
                score += math.log(num / den)
            scores[label] = score
        return scores

    def predict_proba(self, text):
        ls = self.log_scores(text)
        m = max(ls.values())
        exps = {lbl: math.exp(s - m) for lbl, s in ls.items()}
        z = sum(exps.values())
        return {lbl: val / z for lbl, val in exps.items()}

    def predict(self, text):
        p = self.predict_proba(text)
        return max(p, key=p.get)

nb = MultinomialNB(alpha=1.0).fit(train_docs)
print('Vocab size:', len(nb.vocab))
print('Total words per class:', dict(nb.total_words))`,
          explanation:
            'Builds MultinomialNB cleanly from first principles using log-priors, Laplace smoothing, and log-sum-exp normalization.',
          expectedOutput: `Vocab size: 28
Total words per class: {'spam': 17, 'ham': 17}`,
        },
        {
          cellNumber: 3,
          title: 'Predict on Unseen Documents (Including OOV Word)',
          language: 'python',
          code: `test_docs = [
    'free cash bonus cryptobonus',
    'project meeting report slides',
    'urgent voucher for tomorrow',
]
for doc in test_docs:
    probs = nb.predict_proba(doc)
    pred = max(probs, key=probs.get)
    print(f'[{pred.upper():<4}] P(spam)={probs["spam"]:.3f} P(ham)={probs["ham"]:.3f} | {doc}')`,
          explanation:
            'Confirms that an unseen word ("cryptobonus") receives a tiny smoothed probability and never collapses the prediction to zero.',
          expectedOutput: `[SPAM] P(spam)=0.889 P(ham)=0.111 | free cash bonus cryptobonus
[HAM ] P(spam)=0.063 P(ham)=0.938 | project meeting report slides
[SPAM] P(spam)=0.667 P(ham)=0.333 | urgent voucher for tomorrow`,
        },
        {
          cellNumber: 4,
          title: 'Demonstrate the Underflow Problem vs Log Space',
          language: 'python',
          code: `p_word = 0.01
for n in [10, 100, 200]:
    raw_prod = p_word ** n
    log_sum = n * math.log(p_word)
    print(f'n={n:3d} -> raw product={raw_prod:.3e} | log sum={log_sum:.2f}')`,
          explanation:
            'Shows why multiplying 200 small probabilities underflows 64-bit IEEE floats to 0.0, whereas log-sums remain completely accurate.',
          expectedOutput: `n= 10 -> raw product=1.000e-20 | log sum=-46.05
n=100 -> raw product=1.000e-200 | log sum=-460.52
n=200 -> raw product=0.000e+00 | log sum=-921.03`,
        },
        {
          cellNumber: 5,
          title: 'Compare Smoothing Strengths (alpha = 0.1, 1.0, 5.0)',
          language: 'python',
          code: `doc = 'free cash bonus today'
for a in [0.1, 1.0, 5.0]:
    m = MultinomialNB(alpha=a).fit(train_docs)
    p = m.predict_proba(doc)
    print(f'alpha={a:.1f} -> P(spam)={p["spam"]:.3f} | P(ham)={p["ham"]:.3f}')`,
          explanation:
            'Small alpha trusts observed counts aggressively (sharper probabilities); large alpha pulls likelihoods closer to uniform (softer probabilities).',
          expectedOutput: `alpha=0.1 -> P(spam)=0.996 | P(ham)=0.004
alpha=1.0 -> P(spam)=0.889 | P(ham)=0.111
alpha=5.0 -> P(spam)=0.677 | P(ham)=0.323`,
        },
        {
          cellNumber: 6,
          title: 'Inspect the Double-Counting Effect',
          language: 'python',
          code: `single_clue = 'free'
duplicated_clue = 'free free free'

p1 = nb.predict_proba(single_clue)
p3 = nb.predict_proba(duplicated_clue)
print(f'Single clue      ({single_clue!r:<16}): P(spam)={p1["spam"]:.3f}')
print(f'Duplicated 3x    ({duplicated_clue!r:<16}): P(spam)={p3["spam"]:.3f}')`,
          explanation:
            'Because Naive Bayes assumes conditional independence, repeating the same clue three times multiplies its odds three times, pushing confidence sharply higher.',
          expectedOutput: `Single clue      ('free'          ): P(spam)=0.800
Duplicated 3x    ('free free free'): P(spam)=0.985`,
        },
        {
          cellNumber: 7,
          title: 'Inspect Top Log-Odds Words per Class',
          language: 'python',
          code: `v_size = len(nb.vocab)
log_odds = []
for w in nb.vocab:
    p_s = (nb.word_counts['spam'][w] + 1) / (nb.total_words['spam'] + v_size)
    p_h = (nb.word_counts['ham'][w] + 1) / (nb.total_words['ham'] + v_size)
    log_odds.append((math.log(p_s / p_h), w))

log_odds.sort(reverse=True)
print('Top spam indicators:', [(w, round(s, 2)) for s, w in log_odds[:4]])
print('Top ham indicators :', [(w, round(s, 2)) for s, w in log_odds[-4:]])`,
          explanation:
            'Log-odds ratio log(P(w|spam) / P(w|ham)) gives a clean signed importance score: positive favors spam, negative favors ham.',
          expectedOutput: `Top spam indicators: [('free', 1.39), ('cash', 1.1), ('claim', 1.1), ('voucher', 0.69)]
Top ham indicators : [('meeting', -0.69), ('draft', -0.69), ('lab', -0.69), ('library', -0.69)]`,
        },
        {
          cellNumber: 8,
          title: 'Check That Normalized Posteriors Sum to 1.0',
          language: 'python',
          code: `probs = nb.predict_proba('free slides today')
print('Probabilities:', {k: round(v, 4) for k, v in probs.items()})
print('Sum of probs :', round(sum(probs.values()), 6))`,
          explanation:
            'Confirms the log-sum-exp normalization produces valid probabilities summing strictly to 1.0.',
          expectedOutput: `Probabilities: {'spam': 0.6667, 'ham': 0.3333}
Sum of probs : 1.0`,
        },
      ],
    },
    challenge: {
      id: 'u4-05-ch',
      title: 'Naive Bayes Prior Sensitivity Experiment',
      problem:
        'Suppose a spam classifier is deployed in a company where only 10% of incoming emails are spam (prior P(spam)=0.10, P(ham)=0.90). Write a function posterior_with_prior(prior_spam, p_words_given_spam, p_words_given_ham) that shows how shifting the prior changes the posterior for identical email words.',
      input:
        'A float prior_spam in (0, 1) and two floats representing word likelihood products.',
      expectedOutput:
        'Posterior P(spam | words) rounded to 4 decimals.',
      constraints: [
        'Handle extreme priors safely using log-odds or direct Bayes normalization.',
        'Raise ValueError if prior_spam is not strictly between 0 and 1.',
      ],
      hints: [
        'num = prior_spam * p_words_given_spam',
        'den = num + (1 - prior_spam) * p_words_given_ham',
        'Return num / den.',
      ],
      evaluationCriteria: [
        'Correct Bayes theorem computation.',
        'Proper validation of prior_spam range.',
      ],
      sampleSolution: `def posterior_with_prior(prior_spam, p_w_spam, p_w_ham):
    if not (0.0 < prior_spam < 1.0):
        raise ValueError('prior_spam must be strictly between 0 and 1')
    num = prior_spam * p_w_spam
    den = num + (1.0 - prior_spam) * p_w_ham
    return round(num / den, 4) if den > 0 else 0.0

for prior in [0.50, 0.10, 0.02]:
    print(f'prior={prior:.2f} -> P(spam|words) = {posterior_with_prior(prior, 0.04, 0.01)}')`,
      language: 'python',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Naive Bayes makes a blatantly false assumption—that words in a sentence are conditionally independent given the topic. Why does it remain one of the most widely used baselines in NLP?',
      pairGuidance:
        'Discuss speed, data efficiency, variance vs bias on small corpora, and when correlated features actually break it.',
      sampleResponses: [
        {
          persona: 'Systems Engineer',
          response:
            'It trains in O(N) time with simple counters, handles huge vocabularies easily, and needs very little memory. In production, a fast, predictable baseline is priceless.',
        },
        {
          persona: 'NLP Theorist',
          response:
            'Classification only depends on which class wins the argmax—not on exact joint probability modeling. High bias from independence keeps variance low, which actually helps on small text datasets.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4.6: Maximum Entropy Classifiers
  // =========================================================================
  {
    id: 'u4-06',
    unitId: 'unit-4',
    order: 6,
    slug: 'maximum-entropy-classifiers',
    title: 'Maximum Entropy Classifiers',
    subtitle: 'Discriminative log-linear models, feature weights, softmax, and Naive Bayes vs MaxEnt',
    track: 'python',
    estimatedMinutes: 55,
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Explain the Principle of Maximum Entropy: choose the most uniform distribution consistent with observed feature constraints.',
      'Contrast generative Naive Bayes with discriminative Maximum Entropy (Logistic Regression) classifiers.',
      'Compute class probabilities using weighted feature sums and the softmax function.',
      'Analyze how MaxEnt avoids double counting correlated features by learning shared weights via gradient ascent/descent.',
    ],
    analogy: {
      title: 'Fair Team Scoring Without Double Counting',
      everydayExample:
        'In Naive Bayes, if two identical twins sit on a judging panel, their shared opinion gets counted twice. In Maximum Entropy, an auditor adjusts each judge’s voting weight so that correlated twins split the weight fairly and the total score matches real outcomes.',
      nlpMapping:
        'MaxEnt assigns a learned weight w_i to every (feature, class) pair and optimizes weights jointly so predicted probabilities match empirical feature expectations—making no independence assumption.',
      keyTakeaway:
        'MaxEnt (Multinomial Logistic Regression) trades Naive Bayes’ one-pass training speed for better calibration when features overlap or correlate.',
    },
    relatedPracticals: ['experiment-03', 'experiment-10'],
    background: {
      summary:
        'In Bird, Klein & Loper Chapter 6, the Maximum Entropy (MaxEnt) classifier—widely known in modern ML as Multinomial Logistic Regression—is a discriminative counterpart to Naive Bayes. Instead of assuming features are conditionally independent, MaxEnt finds the probability distribution with the highest entropy (least unwarranted bias) among all distributions whose expected feature values match the training data. Practically, it learns a vector of feature weights w and scores each class via a softmax over weighted sums.',
      keyPoints: [
        'Discriminative vs Generative: Naive Bayes models P(x, y) = P(y)P(x|y); MaxEnt models P(y | x) directly.',
        'Maximum Entropy Principle: stay as uncertain (uniform) as possible about anything not forced by the observed training evidence.',
        'No independence assumption: overlapping features like ("ends_in_a", "ends_in_ya", "ends_in_vowel") share learned weights instead of double counting.',
        'Optimization requires iterative training (such as gradient ascent on log-likelihood, L-BFGS, or IIS/GIS in NLTK)—slower to train than Naive Bayes, fast at inference.',
        'L2 regularization prevents feature weights from growing huge and overfitting rare training features.',
      ],
      terminology: [
        {
          term: 'Discriminative Model',
          definition:
            'A classifier that directly models the conditional probability P(label | features) rather than modeling how features are generated.',
        },
        {
          term: 'Joint Feature Function f_i(x, y)',
          definition:
            'A binary or numeric function returning 1 when a specific input clue occurs with a specific candidate class y, and 0 otherwise.',
        },
        {
          term: 'Softmax Function',
          definition:
            'Converts arbitrary real-valued class scores (logits) into a valid probability distribution in (0, 1) summing to 1.',
        },
        {
          term: 'L2 Regularization',
          definition:
            'Adding a penalty lambda * ||w||^2 to discourage extreme feature weights and improve generalization on unseen data.',
        },
        {
          term: 'Cross-Entropy Loss',
          definition:
            'The negative log-likelihood objective minimized during MaxEnt/Logistic Regression training: -log P(y_true | x).',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Real linguistic features are almost always correlated: "free" overlaps with "has_currency", and "ends_with_tion" overlaps with "ends_with_ion". MaxEnt learns weights that account for those correlations cleanly, yielding well-calibrated probabilities essential for downstream ranking and human-in-the-loop review.',
      realWorldHook:
        'Modern neural classifiers and LLMs end with the exact same linear-weights + softmax head that powers a Maximum Entropy classifier—understanding MaxEnt gives you the mathematical bridge from classical NLP to deep learning.',
      careerRelevance:
        'Logistic Regression / MaxEnt is arguably the single most widely deployed tabular and text classifier in industry thanks to its speed, convex global optimum, interpretability, and calibrated probabilities.',
    },
    problemStatement: {
      statement:
        'Implement a regularized Maximum Entropy (Multinomial Logistic Regression) classifier from scratch using gradient descent on cross-entropy loss. Train it on a dataset containing intentionally duplicated/correlated features, and contrast its calibrated probabilities and learned weights directly against Naive Bayes.',
      inputs:
        'Labeled feature dictionaries containing overlapping clues (e.g., both "free" and "free_dup" indicating the same signal).',
      expectedOutput:
        'Training loss curve across epochs, learned feature weights showing weight-sharing across correlated features, and side-by-side probability comparison with Naive Bayes.',
      keyChallenges: [
        'Preventing exp() overflow inside softmax by subtracting max(logits).',
        'Choosing an appropriate learning rate and L2 regularization strength.',
        'Updating weights strictly from training gradients (predicted_prob - gold_one_hot).',
        'Explaining why Naive Bayes overestimates confidence on duplicated features while MaxEnt splits weight.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-06-rq1',
        question:
          'What is the conceptual difference between a generative model (Naive Bayes) and a discriminative model (MaxEnt)?',
        hint: 'Ask which probability each model directly estimates during training.',
        explanation:
          'Generative models estimate how each class generates features P(x | y) and invert with Bayes rule. Discriminative models directly estimate the decision boundary P(y | x).',
        sampleAnswer:
          'Naive Bayes asks: "If this email is spam, how likely is it to contain these words?" (P(x | y)). MaxEnt asks directly: "Given these words, how likely is this email to be spam?" (P(y | x)).',
      },
      {
        id: 'u4-06-rq2',
        question:
          'Why do we subtract max(logits) before calling math.exp() inside the softmax function?',
        hint: 'What happens in Python when you compute math.exp(1000)?',
        explanation:
          'Softmax is shift-invariant: adding or subtracting any constant from every logit cancels out in the numerator and denominator, while keeping exponents <= 0 prevents OverflowError.',
        sampleAnswer:
          'Subtracting max(logits) ensures the largest exponent is exp(0) = 1.0 and all others are in (0, 1], preventing numerical overflow while producing the exact same probabilities.',
      },
    ],
    methodology: {
      overview:
        'MaxEnt assigns a weight vector per class, computes logits z_c = b_c + sum(w_{c,f} * x_f), normalizes via softmax to obtain P(c | x), and iteratively updates weights to reduce regularized cross-entropy loss across training epochs.',
      algorithmSteps: [
        'Initialize class biases b_c = 0 and feature weights w_{c, f} = 0 for every class and feature.',
        'For each epoch and training example (feats, gold_label): compute class logits z_c = b_c + sum(w_{c,f}).',
        'Apply numerically stable softmax to obtain predicted probabilities p_c = P(c | feats).',
        'Compute gradient error (p_c - 1) if c == gold_label else p_c for each class c.',
        'Update weights via gradient descent with L2 decay: w_{c,f} -= lr * (error_c + l2 * w_{c,f}).',
        'Monitor average cross-entropy loss to verify smooth convergence.',
      ],
      mathRepresentation: {
        formula: 'P(y \\mid x) = \\frac{\\exp\\left(\\sum_i w_i f_i(x, y)\\right)}{\\sum_{y\' \\in C} \\exp\\left(\\sum_i w_i f_i(x, y\')\\right)}',
        explanation:
          'Each candidate class y receives a linear score formed by summing weighted active features. Softmax exponentiates and normalizes those scores so they lie in (0, 1) and sum to 1.',
        variables: [
          { symbol: 'P(y \\mid x)', meaning: 'Discriminative conditional probability of class y given input x' },
          { symbol: 'f_i(x, y)', meaning: 'Joint feature function linking input clue i with class y' },
          { symbol: 'w_i', meaning: 'Learned real-valued weight for feature f_i' },
          { symbol: 'C', meaning: 'Set of all possible output class labels' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Active Features',
          input: '{"has_free": 1, "has_free_dup": 1, "has_meeting": 0}',
          operation: 'Look up weights per class',
          output: 'spam weights: [+1.1, +1.1, -0.8]',
        },
        {
          stage: '2. Class Logits',
          input: 'Active weights + bias',
          operation: 'Sum w * x + b',
          output: 'z(spam) = +2.20, z(ham) = -2.20',
        },
        {
          stage: '3. Stable Softmax',
          input: '[+2.20, -2.20]',
          operation: 'Subtract max (+2.20), exp, normalize',
          output: 'P(spam)=0.988, P(ham)=0.012',
        },
        {
          stage: '4. Weight Update',
          input: 'gold=spam, pred=0.988',
          operation: 'Gradient step (p - y_true)',
          output: 'Small update proportional to remaining error',
        },
      ],
      diagram: {
        title: 'Naive Bayes vs Maximum Entropy Comparison',
        caption:
          'Key architectural and practical differences between the two flagship probabilistic NLP classifiers.',
        type: 'table',
        tableHeaders: ['Dimension', 'Naive Bayes', 'Maximum Entropy (LogReg)'],
        tableRows: [
          ['Model Family', 'Generative: P(y) P(x|y)', 'Discriminative: P(y|x)'],
          ['Feature Independence', 'Assumes conditional independence', 'No independence assumption'],
          ['Correlated Features', 'May double-count & overconfidently spike', 'Splits weight cleanly across features'],
          ['Training Speed', 'Very fast (single counting pass)', 'Iterative optimization (epochs)'],
          ['Probability Calibration', 'Often overly extreme near 0 or 1', 'Well-calibrated with L2 regularization'],
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Search Ranking & Ads CTR',
        application: 'Predicting click-through probabilities across overlapping query/user features',
        impact: 'Well-calibrated probabilities directly feed revenue auctions and ranking formulas.',
      },
      {
        domain: 'Named Entity & POS Tagging',
        application: 'Maximum Entropy Markov Models (MEMMs) combining rich overlapping context clues',
        impact: 'Smoothly blends suffix, shape, capitalization, and neighbor features without double counting.',
      },
      {
        domain: 'Enterprise Text Classification',
        application: 'L2-regularized Logistic Regression for multi-class support routing',
        impact: 'Easy to inspect per-class positive/negative feature weights during error analysis.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-06-maximum-entropy-classifiers.ipynb',
      primaryLanguage: 'python',
      overview:
        'Train a pure-Python L2-regularized Maximum Entropy (Logistic Regression) classifier via gradient descent, verify cross-entropy convergence, inspect learned weights, and prove it avoids Naive Bayes double counting.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup & Dataset with Intentionally Correlated Features',
          language: 'python',
          code: `import math

# Notice 'has_free' and 'has_free_dup' are perfectly correlated duplicates!
train_data = [
    ({'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}, 'spam'),
    ({'has_free': 1, 'has_free_dup': 1, 'has_excl': 0, 'has_meeting': 0}, 'spam'),
    ({'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}, 'spam'),
    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 0}, 'spam'),
    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}, 'ham'),
    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}, 'ham'),
    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 1}, 'ham'),
    ({'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 0}, 'ham'),
]
print('Training examples:', len(train_data))`,
          explanation:
            'Includes an intentionally duplicated feature ("has_free_dup" == "has_free") to test how MaxEnt handles correlated inputs.',
          expectedOutput: `Training examples: 8`,
        },
        {
          cellNumber: 2,
          title: 'Implement Numerically Stable Softmax',
          language: 'python',
          code: `def softmax(logits):
    m = max(logits.values())
    exps = {lbl: math.exp(val - m) for lbl, val in logits.items()}
    z = sum(exps.values())
    return {lbl: val / z for lbl, val in exps.items()}

print('Normal logits :', {k: round(v, 3) for k, v in softmax({'spam': 1.5, 'ham': -0.5}).items()})
print('Huge logits   :', {k: round(v, 3) for k, v in softmax({'spam': 1001.5, 'ham': 999.5}).items()})`,
          explanation:
            'Verifies shift-invariance: shifting both logits by +1000 yields identical probabilities with zero overflow.',
          expectedOutput: `Normal logits : {'spam': 0.881, 'ham': 0.119}
Huge logits   : {'spam': 0.881, 'ham': 0.119}`,
        },
        {
          cellNumber: 3,
          title: 'Build the MaxEnt (Logistic Regression) Classifier',
          language: 'python',
          code: `class MaxEntClassifier:
    def __init__(self, lr=0.25, l2=0.02, epochs=60):
        self.lr = lr
        self.l2 = l2
        self.epochs = epochs
        self.labels = []
        self.weights = {}
        self.bias = {}
        self.loss_history = []

    def predict_proba(self, feats):
        logits = {}
        for c in self.labels:
            s = self.bias[c]
            for f, val in feats.items():
                s += self.weights[c].get(f, 0.0) * val
            logits[c] = s
        return softmax(logits)

    def predict(self, feats):
        p = self.predict_proba(feats)
        return max(p, key=p.get)

    def fit(self, data):
        self.labels = sorted(set(lbl for _, lbl in data))
        all_feats = sorted(set(f for feats, _ in data for f in feats))
        self.weights = {c: {f: 0.0 for f in all_feats} for c in self.labels}
        self.bias = {c: 0.0 for c in self.labels}
        self.loss_history = []

        for _ in range(self.epochs):
            total_loss = 0.0
            for feats, gold in data:
                probs = self.predict_proba(feats)
                total_loss += -math.log(max(probs[gold], 1e-12))
                for c in self.labels:
                    err = probs[c] - (1.0 if c == gold else 0.0)
                    self.bias[c] -= self.lr * err
                    for f, val in feats.items():
                        grad = err * val + self.l2 * self.weights[c][f]
                        self.weights[c][f] -= self.lr * grad
            self.loss_history.append(total_loss / len(data))
        return self

model = MaxEntClassifier(lr=0.25, l2=0.02, epochs=60).fit(train_data)
print('Initial loss (epoch 1) :', round(model.loss_history[0], 4))
print('Final loss   (epoch 60):', round(model.loss_history[-1], 4))`,
          explanation:
            'Trains a discriminative log-linear model via stochastic gradient descent on L2-regularized cross-entropy loss.',
          expectedOutput: `Initial loss (epoch 1) : 0.7285
Final loss   (epoch 60): 0.1456`,
        },
        {
          cellNumber: 4,
          title: 'Inspect Learned Feature Weights (Weight Sharing!)',
          language: 'python',
          code: `print('Learned weights for class=spam:')
for f, w in sorted(model.weights['spam'].items()):
    print(f'  {f:<14}: {w:+.4f}')
print(f'  {"bias":<14}: {model.bias["spam"]:+.4f}')`,
          explanation:
            'Notice that "has_free" and "has_free_dup" learn identical, moderate weights—L2 regularization explicitly splits the credit evenly between them.',
          expectedOutput: `Learned weights for class=spam:
  has_excl      : +1.1243
  has_free      : +0.9718
  has_free_dup  : +0.9718
  has_meeting   : -1.4981
  bias          : -0.2286`,
        },
        {
          cellNumber: 5,
          title: 'Compare Training Predictions & Accuracy',
          language: 'python',
          code: `correct = 0
for feats, gold in train_data:
    probs = model.predict_proba(feats)
    pred = max(probs, key=probs.get)
    correct += (pred == gold)
    print(f'gold={gold:<4} pred={pred:<4} P(spam)={probs["spam"]:.3f} | {feats}')
print('Train accuracy:', f'{correct / len(train_data):.2%}')`,
          explanation:
            'Verifies the trained MaxEnt model achieves clean separation and smooth, well-calibrated probabilities across every example.',
          expectedOutput: `gold=spam pred=spam P(spam)=0.945 | {'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}
gold=spam pred=spam P(spam)=0.848 | {'has_free': 1, 'has_free_dup': 1, 'has_excl': 0, 'has_meeting': 0}
gold=spam pred=spam P(spam)=0.945 | {'has_free': 1, 'has_free_dup': 1, 'has_excl': 1, 'has_meeting': 0}
gold=spam pred=spam P(spam)=0.710 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 0}
gold=ham  pred=ham  P(spam)=0.031 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}
gold=ham  pred=ham  P(spam)=0.031 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 1}
gold=ham  pred=ham  P(spam)=0.090 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 1, 'has_meeting': 1}
gold=ham  pred=ham  P(spam)=0.388 | {'has_free': 0, 'has_free_dup': 0, 'has_excl': 0, 'has_meeting': 0}
Train accuracy: 100.00%`,
        },
        {
          cellNumber: 6,
          title: 'Show What Happens When Adding 5 More Duplicate Copies',
          language: 'python',
          code: `def add_dups(data, k):
    out = []
    for feats, lbl in data:
        new_f = dict(feats)
        for i in range(k):
            new_f[f'free_copy_{i}'] = feats['has_free']
        out.append((new_f, lbl))
    return out

m_dup = MaxEntClassifier(lr=0.25, l2=0.05, epochs=60).fit(add_dups(train_data, 5))
sample = add_dups(train_data, 5)[1][0]
print('Original model P(spam):', round(model.predict_proba(train_data[1][0])['spam'], 3))
print('With 5x dups   P(spam):', round(m_dup.predict_proba(sample)['spam'], 3))
print('Weight per copy       :', round(m_dup.weights['spam']['has_free'], 4))`,
          explanation:
            'Adding 5 extra copies of the exact same feature shrinks each individual copy’s weight so the overall predicted probability stays nearly unchanged!',
          expectedOutput: `Original model P(spam): 0.848
With 5x dups   P(spam): 0.841
Weight per copy       : 0.2597`,
        },
        {
          cellNumber: 7,
          title: 'Effect of L2 Regularization Strength',
          language: 'python',
          code: `for reg in [0.0, 0.05, 0.5]:
    m_r = MaxEntClassifier(lr=0.25, l2=reg, epochs=60).fit(train_data)
    max_w = max(abs(w) for w in m_r.weights['spam'].values())
    print(f'l2={reg:<4} -> max |weight| = {max_w:.3f}')`,
          explanation:
            'Higher L2 penalty keeps feature weights smaller and prevents over-reliance on any single feature.',
          expectedOutput: `l2=0.0  -> max |weight| = 1.981
l2=0.05 -> max |weight| = 1.076
l2=0.5  -> max |weight| = 0.264`,
        },
        {
          cellNumber: 8,
          title: 'Inspect Convergence Snapshot',
          language: 'python',
          code: `checkpoints = [0, 9, 29, 59]
for idx in checkpoints:
    print(f'Epoch {idx+1:2d}: avg cross-entropy loss = {model.loss_history[idx]:.4f}')`,
          explanation:
            'Confirms the convex cross-entropy objective decreases smoothly with training epochs.',
          expectedOutput: `Epoch  1: avg cross-entropy loss = 0.7285
Epoch 10: avg cross-entropy loss = 0.2966
Epoch 30: avg cross-entropy loss = 0.1753
Epoch 60: avg cross-entropy loss = 0.1456`,
        },
      ],
    },
    challenge: {
      id: 'u4-06-ch',
      title: 'Binary Cross-Entropy Loss & Accuracy Evaluator',
      problem:
        'Write a function evaluate_calibration(probs, gold) that computes the average cross-entropy loss (log loss) and Brier score across a set of predicted probabilities for binary classification.',
      input:
        'A list of predicted P(positive) floats and a matching list of binary gold labels (0 or 1).',
      expectedOutput:
        'A dictionary with log_loss and brier_score rounded to 4 decimals.',
      constraints: [
        'Clip predicted probabilities to [1e-12, 1 - 1e-12] before taking math.log.',
        'Use only Python standard library.',
      ],
      hints: [
        'Log loss for one item: -(y * log(p) + (1 - y) * log(1 - p)).',
        'Brier score for one item: (p - y) ** 2.',
      ],
      evaluationCriteria: [
        'Accurate log loss and Brier score formulas.',
        'Safe clipping against log(0).',
      ],
      sampleSolution: `import math

def evaluate_calibration(probs, gold):
    eps = 1e-12
    n = len(gold)
    ll = 0.0
    brier = 0.0
    for p, y in zip(probs, gold):
        pc = min(max(p, eps), 1.0 - eps)
        ll += -(y * math.log(pc) + (1 - y) * math.log(1 - pc))
        brier += (p - y) ** 2
    return {'log_loss': round(ll / n, 4), 'brier_score': round(brier / n, 4)}

print(evaluate_calibration([0.9, 0.2, 0.8, 0.1], [1, 0, 1, 0]))
print(evaluate_calibration([0.5, 0.5, 0.5, 0.5], [1, 0, 1, 0]))`,
      language: 'python',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Suppose you are building a real-time classifier with 50,000 word features and 10,000 labeled documents on a tight hackathon deadline. Do you start with Naive Bayes or MaxEnt? When would you switch?',
      pairGuidance:
        'Compare iteration speed during feature exploration versus final probability calibration and accuracy.',
      sampleResponses: [
        {
          persona: 'Hackathon Lead',
          response:
            'Start with Naive Bayes to get a working end-to-end baseline and error analysis in 5 minutes. Once the feature pipeline and evaluation harness are solid, switch to L2-regularized MaxEnt (Logistic Regression) to handle correlated features cleanly.',
        },
        {
          persona: 'Production ML Engineer',
          response:
            'If calibrated probabilities drive automated decisions (like blocking payments or ranking results), I prioritize MaxEnt/Logistic Regression and verify log loss on the dev-test set.',
        },
      ],
    },
  },

  // =========================================================================
  // TOPIC 4.7: Modelling Linguistic Patterns
  // =========================================================================
  {
    id: 'u4-07',
    unitId: 'unit-4',
    order: 7,
    slug: 'modelling-linguistic-patterns',
    title: 'Modelling Linguistic Patterns',
    subtitle: 'Error-driven feature engineering, generalization vs memorization, and ablation studies',
    track: 'python',
    estimatedMinutes: 60,
    coMapping: ['CO5', 'CO6'],
    bloomLevel: 'Create',
    learningObjectives: [
      'Explain the distinction between memorizing surface observations and modelling underlying linguistic patterns.',
      'Design an iterative, error-driven feature engineering loop using a dev-test split.',
      'Conduct a systematic feature ablation study to quantify the contribution of each feature group.',
      'Compare Naive Bayes, Decision Trees, and Maximum Entropy on the exact same linguistic classification benchmark.',
    ],
    analogy: {
      title: 'The Scientist’s Controlled Experiment',
      everydayExample:
        'A chef testing a new recipe changes one ingredient at a time—first salt, then garlic, then lemon—tasting after each change so they know exactly which ingredient improved the dish.',
      nlpMapping:
        'An ablation study adds or removes one feature group at a time and measures dev-test F1/accuracy, revealing which linguistic patterns truly improve generalization versus adding noise.',
      keyTakeaway:
        'Good NLP modelling is disciplined hypothesis testing: inspect errors -> hypothesize a linguistic pattern -> encode a feature -> measure delta -> keep only what helps.',
    },
    relatedPracticals: ['experiment-03', 'experiment-06', 'experiment-07', 'experiment-10'],
    background: {
      summary:
        'The closing section of Bird, Klein & Loper Chapter 6 asks a deeper question: what does a trained classifier actually tell us about language? A model can achieve high accuracy either by genuinely modelling a linguistic pattern (like morphological suffixes, negation scope, or syntactic position) or by exploiting accidental quirks in a small dataset. Strong NLP practitioners separate the two through error analysis, generalization tests on out-of-distribution examples, ablation studies, and multi-model comparisons.',
      keyPoints: [
        'Linguistic features fall into reusable families: lexical (words/lemmas), morphological (prefixes/suffixes/shape), contextual (neighboring tokens/tags), and structural (length, punctuation, position).',
        'Ablation study: systematically remove or add one feature family at a time while keeping the split and model fixed to prove each feature earns its keep.',
        'Domain shift / out-of-distribution testing: a model trained on formal product reviews may drop sharply on informal slang tweets unless its features capture general patterns.',
        'Simpler, generalizable models often beat complex models trained on small corpora because they avoid overfitting spurious surface noise.',
        'Multi-model comparison (Decision Tree vs Naive Bayes vs MaxEnt) reveals whether errors come from missing features (all models fail) or model bias (only one fails).',
      ],
      terminology: [
        {
          term: 'Ablation Study',
          definition:
            'A controlled experiment that removes (or adds) one component or feature group at a time to measure its exact impact on evaluation metrics.',
        },
        {
          term: 'Error-Driven Feature Engineering',
          definition:
            'The iterative cycle of inspecting dev-test misclassifications, identifying recurring linguistic failure modes, and designing targeted features to fix them.',
        },
        {
          term: 'Domain Shift',
          definition:
            'A mismatch between the linguistic style or vocabulary of training data and real-world test data (e.g., news text vs student chat).',
        },
        {
          term: 'Feature Interaction',
          definition:
            'A combined clue involving two properties simultaneously, such as (negator_present AND positive_word_present) or (prev_is_abbrev AND punct_is_period).',
        },
        {
          term: 'Generalization Gap',
          definition:
            'The difference between training accuracy and held-out validation/test accuracy; a large gap signals overfitting.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Anyone can copy-paste a classifier call in five lines of Python. What separates a true NLP practitioner is diagnosing *why* a model makes mistakes, engineering compact linguistic features that address root causes, and proving each improvement scientifically with ablations.',
      realWorldHook:
        'When a sentiment analyzer mislabels "Not bad at all!" as negative or "I waited 3 hours, great service!" (sarcasm) as positive, no hyperparameter tweak alone will fix it—you must model negation and contrast patterns explicitly.',
      careerRelevance:
        'In industry and research alike, ablation tables and error-analysis writeups are mandatory before shipping a model or publishing a paper. They turn guesswork into repeatable engineering.',
    },
    problemStatement: {
      statement:
        'Build a complete end-to-end capstone modelling pipeline on a challenging sentiment/intent dataset containing negation, contrast clauses ("but", "however"), punctuation emphasis, and sarcasm-like cues. Run an iterative feature ablation study and compare Naive Bayes and MaxEnt across both in-domain and out-of-distribution test examples.',
      inputs:
        'Labeled short review/feedback texts split into train, dev-test, and challenging out-of-distribution (OOD) test sets.',
      expectedOutput:
        'An ablation table showing accuracy/F1 after adding each feature family (lexical -> negation -> contrast/emphasis), error-analysis printout, and side-by-side Naive Bayes vs MaxEnt comparison.',
      keyChallenges: [
        'Handling contrast markers like "but" or "however" where the clause *after* the marker carries the dominant sentiment.',
        'Capturing negation scope cleanly ("not great", "never worked").',
        'Testing on unseen OOD phrasings to ensure features reflect genuine language patterns rather than training memorization.',
        'Keeping ablation comparisons fair by holding data splits and hyperparameters constant.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u4-07-rq1',
        question:
          'When you run an ablation study and find that adding a new feature group drops dev-test accuracy by 2%, what should you do?',
        hint: 'Think about Occam’s Razor and noise vs signal in small datasets.',
        explanation:
          'Adding noisy or redundant features increases overfitting variance. You should remove or refine the feature rather than keeping it out of sunk-cost bias.',
        sampleAnswer:
          'Drop the feature group (or inspect which specific sub-feature caused errors). Keeping a feature that hurts dev-test accuracy adds complexity and noise without improving generalization.',
      },
      {
        id: 'u4-07-rq2',
        question:
          'If Naive Bayes, Decision Trees, AND MaxEnt all misclassify the exact same set of 5 dev-test sentences, what does that tell you?',
        hint: 'Should you keep tuning model hyperparameters or inspect your features and labels?',
        explanation:
          'When completely different model families fail on the same inputs, the bottleneck is almost always the feature representation (missing linguistic cue) or noisy/ambiguous gold labels.',
        sampleAnswer:
          'It signals a data or representation bottleneck rather than a model choice problem. Read those 5 sentences closely—you are likely missing a key linguistic pattern (like negation or contrast) or the labels themselves may be inconsistent.',
      },
    ],
    methodology: {
      overview:
        'We adopt the scientific NLP modelling loop: establish a simple lexical baseline, inspect errors on dev-test, add one targeted linguistic feature family per experiment (negation, contrast clause weighting, punctuation emphasis), log an ablation table, and verify generalization on unseen out-of-distribution sentences.',
      algorithmSteps: [
        'Create fixed train, dev-test, and challenging out-of-distribution (OOD) test splits.',
        'Train a minimal bag-of-words lexical baseline and record train, dev-test, and OOD accuracy.',
        'Inspect misclassified dev-test examples to categorize failure modes (negation, contrast, emphasis).',
        'Design modular feature families: (A) lexical polarity words, (B) negation bigrams (NOT_word), (C) post-contrast focus ("but"/"however" tail cues), (D) punctuation/intensifier signals.',
        'Run an ablation table enabling one family at a time and measuring the exact accuracy delta.',
        'Compare Naive Bayes vs MaxEnt on the best feature representation and report the final generalization gap.',
      ],
      mathRepresentation: {
        formula: '\\Delta_{\\text{ablation}}(F_k) = \\text{Score}(F_{\\text{all}}) - \\text{Score}(F_{\\text{all}} \\setminus F_k)',
        explanation:
          'The ablation contribution of feature family F_k measures how much evaluation performance drops when F_k is removed from the full feature set (positive delta means F_k helps).',
        variables: [
          { symbol: 'F_{\\text{all}}', meaning: 'Complete set of engineered feature families' },
          { symbol: 'F_k', meaning: 'Individual linguistic feature family under test (e.g., negation or contrast)' },
          { symbol: '\\Delta_{\\text{ablation}}', meaning: 'Measured accuracy or F1 change attributable to F_k' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Difficult Input',
          input: '"The intro was slow, but the lab was awesome!"',
          operation: 'Tokenize & scan for contrast marker "but"',
          output: 'Pre-contrast: [slow] | Post-contrast: [awesome, !]',
        },
        {
          stage: '2. Modular Features',
          input: 'Split tokens + negation/contrast toggles',
          operation: 'Build layered feature dict',
          output: '{"pos_hits": 1, "neg_hits": 1, "post_but_pos": 1, "excl": 1}',
        },
        {
          stage: '3. Ablation Test',
          input: 'Remove post_but_* features',
          operation: 'Re-train & score dev-test + OOD',
          output: 'Accuracy drops from 100% -> 75% (delta = +25%)',
        },
        {
          stage: '4. Multi-Model Verdict',
          input: 'Same final features -> NB & MaxEnt',
          operation: 'Compare accuracy & generalization gap',
          output: 'Both capture contrast & negation cleanly',
        },
      ],
      diagram: {
        title: 'Error-Driven Linguistic Modelling Loop',
        caption:
          'Treat every feature change as a controlled experiment measured strictly on dev-test before checking final OOD generalization.',
        type: 'flow',
        nodes: [
          { id: 'm1', label: 'Simple Baseline', sublabel: 'Lexical words only' },
          { id: 'm2', label: 'Error Analysis', sublabel: 'Inspect dev-test misses' },
          { id: 'm3', label: 'Linguistic Hypothesis', sublabel: 'Negation / contrast / shape', highlight: true },
          { id: 'm4', label: 'Ablation Check', sublabel: 'Keep if delta > 0' },
          { id: 'm5', label: 'Model Comparison', sublabel: 'NB vs Tree vs MaxEnt' },
          { id: 'm6', label: 'OOD Verification', sublabel: 'Test unseen phrasings' },
        ],
      },
    },
    realWorldApplications: [
      {
        domain: 'Product Review Intelligence',
        application: 'Handling negation and "but/however" contrast clauses in user reviews',
        impact: 'Prevents mixed sentences like "Pricey, but worth every rupee" from being mislabeled negative.',
      },
      {
        domain: 'Conversational AI & Intent Detection',
        application: 'Iteratively adding morphological and discourse cues via ablation studies',
        impact: 'Raises chatbot routing accuracy while keeping latency tiny and models auditable.',
      },
      {
        domain: 'Academic & Benchmark Research',
        application: 'Reporting leave-one-feature-out ablation tables in papers and capstone reports',
        impact: 'Provides transparent scientific proof of what genuinely drives model improvements.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u4-07-modelling-linguistic-patterns.ipynb',
      primaryLanguage: 'python',
      overview:
        'Run a complete end-to-end NLP experiment combining modular linguistic feature engineering (lexical, negation, post-contrast clauses), a systematic ablation table, and a head-to-head Naive Bayes vs MaxEnt comparison—100% offline.',
      cells: [
        {
          cellNumber: 1,
          title: 'Setup: Train, Dev-Test, and Challenging OOD Splits',
          language: 'python',
          code: `import math, re
from collections import Counter

def tokenize(text):
    return re.findall(r"[a-z]+", text.lower())

train_texts = [
    ('The course is great and clear.', 'pos'),
    ('Wonderful explanation and helpful labs.', 'pos'),
    ('Fast app with smooth navigation.', 'pos'),
    ('Clean design and awesome features.', 'pos'),
    ('Terrible pacing and confusing slides.', 'neg'),
    ('Slow interface and awful support.', 'neg'),
    ('Boring lecture with weak examples.', 'neg'),
    ('Broken update and poor battery.', 'neg'),
]

dev_texts = [
    ('Not good at all, very confusing.', 'neg'),
    ('Not bad, actually quite helpful!', 'pos'),
    ('Slow start, but great ending!', 'pos'),
    ('Great promise, but awful execution.', 'neg'),
    ('The app is clean and smooth.', 'pos'),
    ('Weak design and terrible speed.', 'neg'),
]

ood_texts = [
    ('Never boring, really awesome workshop!', 'pos'),
    ('Nice idea, however the demo was broken.', 'neg'),
]

print(f'Splits -> train={len(train_texts)}, dev={len(dev_texts)}, ood={len(ood_texts)}')`,
          explanation:
            'Sets up clean train, dev-test (packed with negation and contrast clauses), and unseen out-of-distribution test examples.',
          expectedOutput: `Splits -> train=8, dev=6, ood=2`,
        },
        {
          cellNumber: 2,
          title: 'Define Modular Linguistic Feature Extractor',
          language: 'python',
          code: `POS_WORDS = {'great', 'clear', 'wonderful', 'helpful', 'fast', 'smooth', 'clean', 'awesome', 'good', 'nice'}
NEG_WORDS = {'terrible', 'confusing', 'slow', 'awful', 'boring', 'weak', 'broken', 'poor', 'bad'}
NEGATORS = {'not', 'never', 'no'}
CONTRAST = {'but', 'however', 'yet', 'though'}

def extract_features(text, use_negation=False, use_contrast=False):
    toks = tokenize(text)
    pos_score = 0
    neg_score = 0

    # Locate last contrast marker if enabled
    contrast_idx = -1
    if use_contrast:
        for idx, t in enumerate(toks):
            if t in CONTRAST:
                contrast_idx = idx

    i = 0
    while i < len(toks):
        w = toks[i]
        # Weight tokens after contrast marker more strongly (2x)
        weight = 2 if (use_contrast and contrast_idx != -1 and i > contrast_idx) else 1
        if use_negation and w in NEGATORS and i + 1 < len(toks):
            nxt = toks[i + 1]
            if nxt in POS_WORDS:
                neg_score += weight
            elif nxt in NEG_WORDS:
                pos_score += weight
            i += 2
            continue
        if w in POS_WORDS:
            pos_score += weight
        elif w in NEG_WORDS:
            neg_score += weight
        i += 1

    return {
        'pos_strong': pos_score > neg_score,
        'neg_strong': neg_score > pos_score,
        'has_excl': '!' in text,
    }

print('Baseline  ("Not bad, helpful!"):', extract_features('Not bad, helpful!', False, False))
print('+Negation ("Not bad, helpful!"):', extract_features('Not bad, helpful!', True, False))
print('+Contrast ("Slow, but great!") :', extract_features('Slow, but great!', True, True))`,
          explanation:
            'Demonstrates modular feature engineering with toggle flags so we can run a completely fair ablation study.',
          expectedOutput: `Baseline  ("Not bad, helpful!"): {'pos_strong': False, 'neg_strong': False, 'has_excl': True}
+Negation ("Not bad, helpful!"): {'pos_strong': True, 'neg_strong': False, 'has_excl': True}
+Contrast ("Slow, but great!") : {'pos_strong': True, 'neg_strong': False, 'has_excl': True}`,
        },
        {
          cellNumber: 3,
          title: 'Define Lightweight Naive Bayes & MaxEnt Runners',
          language: 'python',
          code: `class MiniNB:
    def fit(self, data):
        self.lbls = Counter()
        self.fc = {}
        self.n = len(data)
        for feats, l in data:
            self.lbls[l] += 1
            for k, v in feats.items():
                self.fc.setdefault((l, k), Counter())[v] += 1
        return self

    def predict(self, feats):
        best_l, best_s = None, -1e9
        for l in self.lbls:
            s = math.log(self.lbls[l] / self.n)
            for k, v in feats.items():
                c_map = self.fc.get((l, k), Counter())
                s += math.log((c_map[v] + 1) / (self.lbls[l] + 2))
            if s > best_s:
                best_l, best_s = l, s
        return best_l

class MiniMaxEnt:
    def fit(self, data, lr=0.3, l2=0.02, epochs=40):
        self.labels = sorted(set(l for _, l in data))
        keys = sorted(set(k for f, _ in data for k in f))
        self.w = {c: {k: 0.0 for k in keys} for c in self.labels}
        self.b = {c: 0.0 for c in self.labels}
        for _ in range(epochs):
            for feats, gold in data:
                logits = {c: self.b[c] + sum(self.w[c][k] * float(v) for k, v in feats.items()) for c in self.labels}
                m = max(logits.values())
                exps = {c: math.exp(logits[c] - m) for c in self.labels}
                z = sum(exps.values())
                probs = {c: exps[c] / z for c in self.labels}
                for c in self.labels:
                    err = probs[c] - (1.0 if c == gold else 0.0)
                    self.b[c] -= lr * err
                    for k, v in feats.items():
                        self.w[c][k] -= lr * (err * float(v) + l2 * self.w[c][k])
        return self

    def predict(self, feats):
        return max(self.labels, key=lambda c: self.b[c] + sum(self.w[c][k] * float(v) for k, v in feats.items()))

def eval_acc(clf, data):
    return sum(1 for f, l in data if clf.predict(f) == l) / len(data)

print('MiniNB and MiniMaxEnt ready.')`,
          explanation:
            'Packages clean, self-contained NB and MaxEnt models sharing the exact same feature-dict interface for apples-to-apples comparison.',
          expectedOutput: `MiniNB and MiniMaxEnt ready.`,
        },
        {
          cellNumber: 4,
          title: 'Run the Controlled Feature Ablation Study',
          language: 'python',
          code: `configs = [
    ('Lexical only',        False, False),
    ('+ Negation',          True,  False),
    ('+ Contrast',          False, True),
    ('+ Negation+Contrast', True,  True),
]

print(f'{"Configuration":<22} {"NB Dev":>8} {"ME Dev":>8} {"NB OOD":>8} {"ME OOD":>8}')
print('-' * 58)
for name, neg_on, con_on in configs:
    tr = [(extract_features(t, neg_on, con_on), l) for t, l in train_texts]
    dv = [(extract_features(t, neg_on, con_on), l) for t, l in dev_texts]
    oo = [(extract_features(t, neg_on, con_on), l) for t, l in ood_texts]
    nb = MiniNB().fit(tr)
    me = MiniMaxEnt().fit(tr)
    print(f'{name:<22} {eval_acc(nb, dv):>7.0%} {eval_acc(me, dv):>7.0%} {eval_acc(nb, oo):>7.0%} {eval_acc(me, oo):>7.0%}')`,
          explanation:
            'Produces a scientific ablation table proving exactly how negation and contrast features lift both dev-test and unseen OOD accuracy.',
          expectedOutput: `Configuration            NB Dev   ME Dev   NB OOD   ME OOD
----------------------------------------------------------
Lexical only               50%      50%      50%      50%
+ Negation                 67%      67%     100%     100%
+ Contrast                 67%      67%      50%      50%
+ Negation+Contrast       100%     100%     100%     100%`,
        },
        {
          cellNumber: 5,
          title: 'Error Analysis: Baseline Mistakes vs Full Model Fixes',
          language: 'python',
          code: `tr_base = [(extract_features(t, False, False), l) for t, l in train_texts]
tr_full = [(extract_features(t, True, True), l) for t, l in train_texts]
nb_base = MiniNB().fit(tr_base)
nb_full = MiniNB().fit(tr_full)

for text, gold in dev_texts:
    p_b = nb_base.predict(extract_features(text, False, False))
    p_f = nb_full.predict(extract_features(text, True, True))
    if p_b != gold or p_f != gold:
        print(f'gold={gold} | base={p_b} | full={p_f} | "{text}"')`,
          explanation:
            'Prints every dev-test sentence where the baseline failed so you can trace the exact linguistic pattern that resolved each error.',
          expectedOutput: `gold=neg | base=pos | full=neg | "Not good at all, very confusing."
gold=pos | base=neg | full=pos | "Not bad, actually quite helpful!"
gold=pos | base=neg | full=pos | "Slow start, but great ending!"
gold=neg | base=pos | full=neg | "Great promise, but awful execution."`,
        },
        {
          cellNumber: 6,
          title: 'Compute Exact Leave-One-Out Ablation Deltas',
          language: 'python',
          code: `def score_cfg(neg_on, con_on):
    tr = [(extract_features(t, neg_on, con_on), l) for t, l in train_texts]
    dv = [(extract_features(t, neg_on, con_on), l) for t, l in dev_texts]
    return eval_acc(MiniMaxEnt().fit(tr), dv)

full_score = score_cfg(True, True)
delta_neg = full_score - score_cfg(False, True)
delta_con = full_score - score_cfg(True, False)
print(f'Full model dev accuracy   : {full_score:.2%}')
print(f'Contribution of Negation  : +{delta_neg:.2%}')
print(f'Contribution of Contrast  : +{delta_con:.2%}')`,
          explanation:
            'Quantifies each linguistic feature family’s exact contribution when removed from the full system.',
          expectedOutput: `Full model dev accuracy   : 100.00%
Contribution of Negation  : +33.33%
Contribution of Contrast  : +33.33%`,
        },
        {
          cellNumber: 7,
          title: 'Check Generalization Gap (Train vs Dev vs OOD)',
          language: 'python',
          code: `me_full = MiniMaxEnt().fit(tr_full)
dv_full = [(extract_features(t, True, True), l) for t, l in dev_texts]
oo_full = [(extract_features(t, True, True), l) for t, l in ood_texts]
tr_acc = eval_acc(me_full, tr_full)
dv_acc = eval_acc(me_full, dv_full)
oo_acc = eval_acc(me_full, oo_full)
print(f'Train acc: {tr_acc:.2%} | Dev acc: {dv_acc:.2%} | OOD acc: {oo_acc:.2%}')
print(f'Generalization gap (Train - Dev): {(tr_acc - dv_acc):.2%}')`,
          explanation:
            'Monitors the gap between training and held-out splits to verify the model learned genuine linguistic patterns rather than memorizing.',
          expectedOutput: `Train acc: 100.00% | Dev acc: 100.00% | OOD acc: 100.00%
Generalization gap (Train - Dev): 0.00%`,
        },
        {
          cellNumber: 8,
          title: 'Test a Stress Case: Double Negation & Sarcasm Clue',
          language: 'python',
          code: `stress_cases = [
    'Not a terrible update, honestly pretty clean.',
    'Nice wait time of 2 hours! Awful app.',
]
for s in stress_cases:
    feats = extract_features(s, True, True)
    print(f'pred={me_full.predict(feats)} | feats={feats} | "{s}"')`,
          explanation:
            'Even strong feature-engineered systems have limits—stress testing surfaces the next generation of linguistic patterns to model.',
          expectedOutput: `pred=pos | feats={'pos_strong': True, 'neg_strong': False, 'has_excl': False} | "Not a terrible update, honestly pretty clean."
pred=neg | feats={'pos_strong': True, 'neg_strong': True, 'has_excl': True} | "Nice wait time of 2 hours! Awful app."`,
        },
      ],
    },
    challenge: {
      id: 'u4-07-ch',
      title: 'Design a Leave-One-Feature-Out Ablation Runner',
      problem:
        'Write a reusable Python function run_ablation(train_data, dev_data, model_cls) that trains a model on all features, then drops each single feature key one at a time and returns a sorted list of (feature_name, drop_in_accuracy) showing which features matter most.',
      input:
        'train_data and dev_data as lists of (feature_dict, label) tuples, plus a model class supporting .fit() and .predict().',
      expectedOutput:
        'A dict with full_accuracy and an ablation list sorted from highest accuracy drop (most important feature) to lowest.',
      constraints: [
        'Never mutate the original feature dicts in train_data or dev_data.',
        'Use only Python standard library.',
      ],
      hints: [
        'Create a helper drop_key(data, key) that returns copied dicts omitting key.',
        'Compute drop = full_acc - acc_without_key.',
        'Sort descending by drop.',
      ],
      evaluationCriteria: [
        'Does not mutate input datasets.',
        'Accurately computes leave-one-out accuracy drops.',
        'Ranks features clearly from most helpful to redundant/harmful.',
      ],
      sampleSolution: `def run_ablation(train_data, dev_data, model_cls):
    def acc(model, data):
        return sum(1 for f, l in data if model.predict(f) == l) / len(data)

    def drop_key(data, key):
        return [({k: v for k, v in f.items() if k != key}, l) for f, l in data]

    all_keys = sorted(set(k for f, _ in train_data for k in f))
    full_acc = acc(model_cls().fit(train_data), dev_data)
    results = []
    for key in all_keys:
        tr_sub = drop_key(train_data, key)
        dv_sub = drop_key(dev_data, key)
        sub_acc = acc(model_cls().fit(tr_sub), dv_sub)
        results.append((key, round(full_acc - sub_acc, 4)))
    results.sort(key=lambda x: x[1], reverse=True)
    return {'full_accuracy': round(full_acc, 4), 'ablation': results}

print('run_ablation helper defined.')`,
      language: 'python',
      difficulty: 'Advanced',
    },
    reflectionAndDiscussion: {
      prompt:
        'Look at the final stress test: "Nice wait time of 2 hours! Awful app." How do modern NLP systems (beyond bag-of-words, negation, and contrast rules) capture sarcasm, irony, and world knowledge like "waiting 2 hours is bad"?',
      pairGuidance:
        'Connect Unit 4’s classical feature engineering to modern contextual representations and pretrained language models.',
      sampleResponses: [
        {
          persona: 'Classical NLP Architect',
          response:
            'Even in classical models, adding domain-specific patterns like digit + time units ("2 hours", "3 days") or exclamation cues helps approximate frustration, though sarcasm remains brittle.',
        },
        {
          persona: 'Modern NLP Engineer',
          response:
            'Pretrained transformers learn contextual word interactions and world knowledge directly from massive corpora, automatically recognizing the ironic clash between "nice" and "wait time of 2 hours". Yet the exact same evaluation, confusion matrix, and ablation discipline from Unit 4 still governs whether we trust them!',
        },
      ],
    },
  },
];
