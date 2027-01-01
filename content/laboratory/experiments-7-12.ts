import type { PracticalExperiment } from "@/types/nlp";

export const experimentsPart2: PracticalExperiment[] = [
  {
    "id": "experiment-06",
    "number": 6,
    "slug": "experiment-06",
    "title": "Named Entity Recognition",
    "shortTitle": "Rule-Based NER",
    "coMapping": [
      "CO5"
    ],
    "bloomLevel": "Apply",
    "unitRefs": [
      "unit-4"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-4",
        "slug": "named-entity-recognition",
        "title": "Named Entity Recognition"
      }
    ],
    "difficulty": "Beginner",
    "estimatedMinutes": 35,
    "tools": [
      "Python",
      "NLTK",
      "Regular Expressions"
    ],
    "offlineNote": "Pure Python + regex + gazetteer + optional NLTK RegexpParser chunking.",
    "notebookFilename": "experiment-06.ipynb",
    "aim": "Develop a rule-based Named Entity Recognition (NER) program to identify person names and locations from text.",
    "background": "Rule-based NER uses curated gazetteers (lists of known cities/countries), title prefixes ('Dr.', 'Mr.', 'Prof.'), and regular expression patterns over capitalized words or POS-tagged chunks to extract PERSON and LOCATION entities.",
    "motivation": "Rule-based NER requires zero training data and works predictably on structured templates like resumes, invoices, and campus notices.",
    "problemStatement": "Build a rule-based NER extractor that identifies PERSON and LOCATION entities in multi-sentence text, and demonstrate its failure modes on ambiguous capitalized words.",
    "learningOutcomes": [
      "Write regex rules for title-anchored and multi-word PERSON names.",
      "Combine preposition cues ('in/from/at <City>') with a LOCATION gazetteer.",
      "Explain key limitations of rule-based NER compared to statistical/neural NER."
    ],
    "algorithm": [
      "Define a city/country gazetteer set and person title prefixes.",
      "Write regex patterns for PERSON (title + Capitalized Name) and LOCATION (preposition + Capitalized Place or gazetteer match).",
      "Also demonstrate NLTK RegexpParser chunking over POS-tagged tokens.",
      "Test on clean sentences and tricky edge cases ('Apple', sentence-initial nouns)."
    ],
    "flowchart": {
      "title": "Experiment 8: Rule-Based NER",
      "caption": "Pattern matching and gazetteer lookup for PERSON and LOCATION.",
      "type": "flow",
      "nodes": [
        {
          "id": "in",
          "label": "Input Text",
          "sublabel": "Raw sentences"
        },
        {
          "id": "per",
          "label": "Person Rules",
          "sublabel": "Titles + Cap pairs",
          "highlight": true
        },
        {
          "id": "loc",
          "label": "Location Rules",
          "sublabel": "Gazetteer + Prep cues",
          "highlight": true
        },
        {
          "id": "lim",
          "label": "Edge-Case Audit",
          "sublabel": "False positives"
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Define Input Text & Gazetteers",
        "language": "python",
        "code": "import re\n\ntext = (\n    'Dr. Priya Nair travelled from Bengaluru to Mumbai yesterday. '\n    'She met Mr. Arjun Mehta and Prof. Kavita Rao in Hyderabad.'\n)\nLOC_GAZETTEER = {'Bengaluru', 'Mumbai', 'Hyderabad', 'Delhi', 'Chennai', 'London'}\nprint('Text loaded!')",
        "explanation": "Set up sample text and a location gazetteer.",
        "expectedOutput": "Text loaded!"
      },
      {
        "cellNumber": 2,
        "title": "Extract PERSON Entities via Regex",
        "language": "python",
        "code": "person_pattern = r'\\b(?:Dr|Mr|Ms|Mrs|Prof)\\.\\s+[A-Z][a-z]+(?:\\s+[A-Z][a-z]+)?'\npersons = re.findall(person_pattern, text)\nprint('PERSON:', persons)",
        "explanation": "Match honorific titles followed by capitalized first/last names.",
        "expectedOutput": "['Dr. Priya Nair', 'Mr. Arjun Mehta', 'Prof. Kavita Rao']"
      },
      {
        "cellNumber": 3,
        "title": "Extract LOCATION Entities (Gazetteer + Context)",
        "language": "python",
        "code": "gaz_locs = [w for w in re.findall(r'\\b[A-Z][a-z]+\\b', text) if w in LOC_GAZETTEER]\nprep_locs = re.findall(r'\\b(?:in|from|to|at)\\s+([A-Z][a-z]+)\\b', text)\nlocations = sorted(set(gaz_locs) | set(prep_locs))\nprint('LOCATION:', locations)",
        "explanation": "Combine gazetteer hits with preposition-context patterns.",
        "expectedOutput": "['Bengaluru', 'Hyderabad', 'Mumbai']"
      },
      {
        "cellNumber": 4,
        "title": "NLTK RegexpParser Noun-Phrase NER",
        "language": "python",
        "code": "import nltk\nfor res in ['punkt', 'punkt_tab', 'averaged_perceptron_tagger', 'averaged_perceptron_tagger_eng']:\n    try: nltk.download(res, quiet=True)\n    except Exception: pass\ntagged = nltk.pos_tag(nltk.word_tokenize(text))\nchunker = nltk.RegexpParser('ENTITY: {<NNP>+}')\ntree = chunker.parse(tagged)\nentities = [' '.join(w for w, _ in sub.leaves()) for sub in tree if hasattr(sub, 'label')]\nprint('Proper-noun chunks:', entities)",
        "explanation": "Use NLTK RegexpParser to group consecutive NNP (Proper Noun) tokens.",
        "expectedOutput": "Grouped proper-noun entities"
      },
      {
        "cellNumber": 5,
        "title": "Demonstrate Rule-Based Limitations",
        "language": "python",
        "code": "tricky = 'Monday morning, Apple fell in Paris while Rohan visited New York.'\nnaive_caps = re.findall(r'\\b[A-Z][a-z]+\\b', tricky)\nprint('Naive capitalized words:', naive_caps)\nprint('Notice \"Monday\" and \"Apple\" are false positives for PERSON!')",
        "explanation": "Highlight why naive capitalization fails on days of week, fruits, and multi-word cities.",
        "expectedOutput": "False positives demonstrated"
      },
      {
        "cellNumber": 6,
        "title": "Multi-Word Location Rule",
        "language": "python",
        "code": "multi_locs = re.findall(r'\\b(?:in|visited|near)\\s+([A-Z][a-z]+(?:\\s+[A-Z][a-z]+)?)', tricky)\nprint('Multi-word locations:', multi_locs)",
        "explanation": "Extend regex to capture two-word places like 'New York'.",
        "expectedOutput": "['Paris', 'New York']"
      },
      {
        "cellNumber": 7,
        "title": "Structured JSON Output",
        "language": "python",
        "code": "output = {'PERSON': persons, 'LOCATION': locations}\nprint('Extracted Entities:', output)",
        "explanation": "Package extracted entities cleanly.",
        "expectedOutput": "Dictionary of PERSON and LOCATION"
      },
      {
        "cellNumber": 8,
        "title": "Summary",
        "language": "python",
        "code": "print('Rule-based NER complete!')",
        "explanation": "Confirmation.",
        "expectedOutput": "Completion message"
      }
    ],
    "codeInterpretation": [
      "Combining title-anchored regex with preposition cues ('in/from/to <Place>') gives high precision on structured prose.",
      "Rule-based NER cannot easily handle lowercase social-media text or distinguish 'Apple' (fruit) from 'Apple' (company)."
    ],
    "sampleInput": "\"Dr. Priya Nair travelled from Bengaluru to Mumbai yesterday.\"",
    "expectedOutput": "PERSON: ['Dr. Priya Nair'], LOCATION: ['Bengaluru', 'Mumbai']",
    "outputInterpretation": "Both person names and cities are extracted cleanly, while the tricky test illustrates false positives on 'Monday'.",
    "realWorldApplication": "Used for fast PII redaction (names/addresses), resume parsing, and compliance document screening.",
    "vivaQuestions": [
      {
        "question": "What is a gazetteer in NER?",
        "answer": "A predefined list of known entity names (e.g., cities, countries, organizations)."
      },
      {
        "question": "Give two limitations of rule-based NER.",
        "answer": "1) Fails on uncapitalized/noisy text; 2) Cannot resolve ambiguous names like 'Apple' or 'Washington' (person vs place)."
      },
      {
        "question": "How does NLTK RegexpParser help in entity extraction?",
        "answer": "It groups consecutive POS tags like <NNP>+ into multi-word proper noun chunks."
      },
      {
        "question": "When is rule-based NER preferred over deep learning?",
        "answer": "When labeled data is unavailable and patterns follow strict templates (IDs, dates, titles)."
      }
    ],
    "challenge": {
      "id": "exp-08-ch",
      "title": "Add DATE & EMAIL Rules",
      "problem": "Extend the rule-based NER function to also extract DATE (e.g. '15-08-2026') and EMAIL entities.",
      "input": "\"Contact Dr. Rao in Bengaluru on 15-08-2026 at rao@example.edu.\"",
      "expectedOutput": "PERSON, LOCATION, DATE, EMAIL extracted.",
      "constraints": [
        "Use re.findall."
      ],
      "hints": [
        "Email: r'[\\w.+-]+@[\\w-]+\\.[\\w.-]+'."
      ],
      "evaluationCriteria": [
        "Extracts all 4 entity types"
      ],
      "sampleSolution": "dates = re.findall(r'\\b\\d{2}-\\d{2}-\\d{4}\\b', s); emails = re.findall(r'[\\w.+-]+@[\\w-]+\\.[\\w.-]+', s)",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully developed and evaluated a rule-based NER system for PERSON and LOCATION entities.",
    "rubric": [
      {
        "criterion": "Regex & Gazetteer Rules",
        "excellent": "Accurate PERSON & LOCATION extraction",
        "good": "Only one entity type",
        "needsImprovement": "Broken regex",
        "marks": 4
      },
      {
        "criterion": "Limitation Analysis",
        "excellent": "Demonstrates & explains false positives",
        "good": "Brief note",
        "needsImprovement": "No analysis",
        "marks": 3
      },
      {
        "criterion": "Viva & Challenge",
        "excellent": "Complete",
        "good": "Partial",
        "needsImprovement": "Missing",
        "marks": 3
      }
    ]
  },
  {
    "id": "experiment-07",
    "number": 7,
    "slug": "experiment-07",
    "title": "Document Similarity",
    "shortTitle": "Document Similarity",
    "coMapping": [
      "CO4",
      "CO5"
    ],
    "bloomLevel": "Analyze",
    "unitRefs": [
      "unit-3"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-3",
        "slug": "analysing-document-similarity",
        "title": "Analysing Document Similarity"
      },
      {
        "unitId": "unit-3",
        "slug": "cosine-similarity",
        "title": "Cosine Similarity"
      }
    ],
    "difficulty": "Intermediate",
    "estimatedMinutes": 45,
    "tools": [
      "Python",
      "scikit-learn"
    ],
    "offlineNote": "Runs completely offline using scikit-learn and NumPy.",
    "notebookFilename": "experiment-07.ipynb",
    "aim": "Implement document similarity using TF-IDF vector representation and Cosine Similarity to measure, rank, and interpret topical similarity across text documents.",
    "background": "Comparing documents numerically requires mapping text into a vector space. TF-IDF weights down common words while amplifying distinctive terms, and Cosine Similarity measures the angle between document vectors independent of length.",
    "motivation": "Powers search engines, duplicate detection, RAG retrieval, and campus library book recommendation.",
    "problemStatement": "Given a student query and a collection of candidate book descriptions, construct TF-IDF vectors, calculate pairwise cosine similarity scores, and interpret the ranked results.",
    "learningOutcomes": [
      "Construct TF-IDF document-term matrices using scikit-learn.",
      "Compute pairwise and query-to-document cosine similarity scores.",
      "Interpret similarity scores and identify vocabulary-mismatch limitations."
    ],
    "algorithm": [
      "Load the student query and candidate documents.",
      "Vectorize text with TfidfVectorizer (removing stopwords).",
      "Compute the cosine similarity matrix.",
      "Rank documents descending against the query vector.",
      "Interpret high vs low/zero similarity pairs."
    ],
    "cells": [
      {
        "cellNumber": 1,
        "title": "Import Libraries",
        "language": "python",
        "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nprint('scikit-learn ready!')",
        "explanation": "Import TF-IDF, cosine similarity, NumPy, and Matplotlib.",
        "expectedOutput": "scikit-learn ready!"
      },
      {
        "cellNumber": 2,
        "title": "Define Query & Library Documents",
        "language": "python",
        "code": "query = 'Find me books about AI and NLP, please!'\ndocs = [\n    'Practical guide to AI, NLP, and Python text mining books.',\n    'Deep learning and artificial intelligence neural networks.',\n    'Modern natural language processing with NLTK and transformers.',\n    'Introduction to organic chemistry and laboratory reactions.'\n]\nlabels = ['Query'] + [f'Doc {i+1}' for i in range(len(docs))]\nprint('Total items:', len(labels))",
        "explanation": "Create our continuous story query and 4 candidate book abstracts.",
        "expectedOutput": "Total items: 5"
      },
      {
        "cellNumber": 3,
        "title": "Build TF-IDF Matrix",
        "language": "python",
        "code": "vectorizer = TfidfVectorizer(stop_words='english')\nX = vectorizer.fit_transform([query] + docs)\nprint('TF-IDF shape:', X.shape)\nprint('Vocabulary sample:', vectorizer.get_feature_names_out()[:12])",
        "explanation": "Transform text into L2-normalized TF-IDF vectors.",
        "expectedOutput": "Shape (5, V) and sample terms"
      },
      {
        "cellNumber": 4,
        "title": "Compute Cosine Similarity Matrix",
        "language": "python",
        "code": "sim_matrix = cosine_similarity(X)\nprint(np.round(sim_matrix, 3))",
        "explanation": "Calculate pairwise cosine similarity across all documents.",
        "expectedOutput": "5×5 symmetric matrix"
      },
      {
        "cellNumber": 5,
        "title": "Rank Documents Against Query",
        "language": "python",
        "code": "q_scores = sim_matrix[0, 1:]\nfor idx in np.argsort(q_scores)[::-1]:\n    print(f'Doc {idx+1} | score={q_scores[idx]:.4f} | {docs[idx]}')",
        "explanation": "Sort candidate books from most similar to least similar.",
        "expectedOutput": "Doc 1 highest, Doc 4 lowest (0.0)"
      },
      {
        "cellNumber": 6,
        "title": "Interpret Top Terms Driving Match",
        "language": "python",
        "code": "terms = vectorizer.get_feature_names_out()\nq_arr = X[0].toarray()[0]\nd1_arr = X[1].toarray()[0]\nshared = [(terms[i], round(q_arr[i]*d1_arr[i], 3)) for i in range(len(terms)) if q_arr[i]*d1_arr[i] > 0]\nprint('Shared weighted terms (Query vs Doc 1):', sorted(shared, key=lambda x: x[1], reverse=True))",
        "explanation": "Explain exactly which terms contributed to the top similarity score.",
        "expectedOutput": "List of shared terms with product weights"
      },
      {
        "cellNumber": 7,
        "title": "Visualize Similarity Heatmap",
        "language": "python",
        "code": "plt.figure(figsize=(5.5, 4.5))\nplt.imshow(sim_matrix, cmap='Blues', vmin=0, vmax=1)\nplt.colorbar(label='Cosine Similarity')\nplt.xticks(range(len(labels)), labels)\nplt.yticks(range(len(labels)), labels)\nplt.title('Document Cosine Similarity Heatmap')\nplt.tight_layout()\nplt.show()",
        "explanation": "Plot pairwise similarity scores as a heatmap.",
        "expectedOutput": "5×5 blue heatmap"
      },
      {
        "cellNumber": 8,
        "title": "Check Vocabulary Mismatch Edge Case",
        "language": "python",
        "code": "print('Notice Doc 2 mentions \"artificial intelligence\" instead of \"AI\", so exact TF-IDF under-scores it!')",
        "explanation": "Highlight why semantic methods (LSI/WordNet/embeddings) complement TF-IDF.",
        "expectedOutput": "Interpretation note"
      }
    ],
    "codeInterpretation": [
      "TfidfVectorizer automatically applies L2 normalization, so dot products equal cosine similarity.",
      "Doc 1 matches 'ai', 'nlp', and 'books' directly; Doc 4 (chemistry) shares zero terms and scores 0.0."
    ],
    "sampleInput": "Query: 'Find me books about AI and NLP, please!' + 4 book blurbs.",
    "expectedOutput": "Pairwise cosine similarity matrix, ranked recommendations, and heatmap.",
    "outputInterpretation": "Scores close to 1.0 indicate strong topical overlap; 0.0 indicates orthogonal vocabularies.",
    "realWorldApplication": "Information retrieval, plagiarism checks, duplicate support-ticket detection, and RAG chunk ranking.",
    "vivaQuestions": [
      {
        "question": "Why use cosine similarity instead of Euclidean distance for text?",
        "answer": "Cosine measures angle (topic mix) rather than magnitude (document length)."
      },
      {
        "question": "What is the range of cosine similarity for TF-IDF vectors?",
        "answer": "[0, 1] because TF-IDF entries are non-negative."
      },
      {
        "question": "What does IDF do to a word appearing in every document?",
        "answer": "IDF shrinks its weight close to 0 so uninformative words don't dominate similarity."
      },
      {
        "question": "How can two synonymous sentences score 0 in TF-IDF cosine similarity?",
        "answer": "If they share zero exact word tokens (vocabulary mismatch)."
      }
    ],
    "challenge": {
      "id": "exp-07-ch1",
      "title": "Add Bigrams to TF-IDF",
      "problem": "Re-run TfidfVectorizer with ngram_range=(1, 2) and check how similarity scores change.",
      "input": "Same query and 4 library documents.",
      "expectedOutput": "Updated similarity scores reflecting phrase matches.",
      "constraints": [
        "Keep stop_words='english'."
      ],
      "hints": [
        "Pass `ngram_range=(1, 2)` to TfidfVectorizer."
      ],
      "evaluationCriteria": [
        "Correct ngram_range usage",
        "Interpretation of phrase effect"
      ],
      "sampleSolution": "v2 = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))\nX2 = v2.fit_transform([query] + docs)\nprint(np.round(cosine_similarity(X2[0:1], X2[1:])[0], 3))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully built TF-IDF vectors, computed cosine similarity scores, ranked matching documents, and visualized the similarity matrix.",
    "rubric": [
      {
        "criterion": "Algorithm & Setup",
        "excellent": "Clean Colab setup, handles missing resources & imports gracefully.",
        "good": "Runs with minor manual steps.",
        "needsImprovement": "Missing dependencies or broken setup.",
        "marks": 5
      },
      {
        "criterion": "Implementation Correctness",
        "excellent": "Complete working code producing accurate expected outputs.",
        "good": "Mostly works with minor edge-case issues.",
        "needsImprovement": "Incomplete or incorrect logic.",
        "marks": 10
      },
      {
        "criterion": "Interpretation & Viva",
        "excellent": "Insightful output analysis, math intuition, and confident viva answers.",
        "good": "Basic explanation of results.",
        "needsImprovement": "Unable to explain output.",
        "marks": 5
      }
    ]
  },
  {
    "id": "experiment-08",
    "number": 8,
    "slug": "experiment-08",
    "title": "Topic Modelling Using LDA",
    "shortTitle": "LDA Topic Modelling",
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "unitRefs": [
      "unit-3"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-3",
        "slug": "topic-modelling",
        "title": "Topic Modelling"
      },
      {
        "unitId": "unit-3",
        "slug": "latent-dirichlet-allocation-lda",
        "title": "Latent Dirichlet Allocation (LDA)"
      }
    ],
    "difficulty": "Intermediate",
    "estimatedMinutes": 50,
    "tools": [
      "Python",
      "Gensim",
      "NLTK"
    ],
    "offlineNote": "Uses Gensim in Google Colab (`!pip install -q gensim`).",
    "notebookFilename": "experiment-08.ipynb",
    "aim": "Implement topic modelling on a collection of text documents using Latent Dirichlet Allocation (LDA) with Gensim.",
    "background": "LDA discovers hidden thematic mixtures across unlabeled document collections by modelling each document as a probability distribution over topics and each topic as a distribution over words.",
    "motivation": "Automates tagging, browsing, and insight discovery over large collections of research papers, reviews, and library catalogs.",
    "problemStatement": "Follow the mandatory 6-step Gensim LDA workflow: preprocess text, construct a dictionary, generate a Bag-of-Words corpus, train an LDA model, display dominant topics, and interpret extracted themes.",
    "learningOutcomes": [
      "Preprocess multi-document corpora for topic modelling.",
      "Construct a Gensim Dictionary and doc2bow corpus.",
      "Train and interpret an LDA model's dominant topics."
    ],
    "algorithm": [
      "1. Preprocess input text (lowercase, strip punctuation, remove stopwords).",
      "2. Construct a word-to-ID Dictionary.",
      "3. Generate Bag-of-Words corpus using doc2bow.",
      "4. Train an LDA model using Gensim LdaModel.",
      "5. Display top keywords and dominant topic per document.",
      "6. Interpret the extracted themes in human terms."
    ],
    "cells": [
      {
        "cellNumber": 1,
        "title": "Install & Import Gensim",
        "language": "python",
        "code": "# Uncomment in Google Colab if gensim is not installed:\n# !pip install -q gensim\nimport re\nfrom gensim import corpora\nfrom gensim.models import LdaModel\nprint('Gensim LDA ready!')",
        "explanation": "Install/import Gensim dictionary and LDA model classes.",
        "expectedOutput": "Gensim LDA ready!"
      },
      {
        "cellNumber": 2,
        "title": "Step 1: Input Corpus & Preprocessing",
        "language": "python",
        "code": "raw_docs = [\n    'AI machine learning neural networks deep learning models',\n    'NLP natural language processing tokenization text mining',\n    'Find me books about AI and NLP chatbots in the library',\n    'Organic chemistry molecules chemical bonds lab experiments',\n    'Thermodynamics heat entropy energy physics engines',\n    'Classical mechanics motion forces gravity physics'\n]\nstop = {'me', 'about', 'and', 'in', 'the', 'of', 'to', 'a'}\ntokenized = [[w for w in re.findall(r'[a-z]+', d.lower()) if w not in stop and len(w) > 1] for d in raw_docs]\nprint('Tokenized sample:', tokenized[0])",
        "explanation": "Clean, tokenize, and filter stopwords across all documents.",
        "expectedOutput": "Clean token list for doc 0"
      },
      {
        "cellNumber": 3,
        "title": "Step 2: Construct Dictionary",
        "language": "python",
        "code": "dictionary = corpora.Dictionary(tokenized)\nprint('Unique terms in dictionary:', len(dictionary))\nprint('Sample mapping:', list(dictionary.token2id.items())[:8])",
        "explanation": "Map each unique token to an integer ID.",
        "expectedOutput": "Vocabulary size and sample IDs"
      },
      {
        "cellNumber": 4,
        "title": "Step 3: Generate Bag-of-Words Corpus",
        "language": "python",
        "code": "bow_corpus = [dictionary.doc2bow(doc) for doc in tokenized]\nprint('Doc 0 BoW:', bow_corpus[0])",
        "explanation": "Represent each document as sparse (word_id, frequency) tuples.",
        "expectedOutput": "Sparse BoW list"
      },
      {
        "cellNumber": 5,
        "title": "Step 4: Train Gensim LDA Model",
        "language": "python",
        "code": "lda_model = LdaModel(\n    corpus=bow_corpus,\n    id2word=dictionary,\n    num_topics=2,\n    random_state=42,\n    passes=25\n)\nprint('Model trained successfully!')",
        "explanation": "Fit a 2-topic LDA model with fixed seed for reproducibility.",
        "expectedOutput": "Model trained successfully!"
      },
      {
        "cellNumber": 6,
        "title": "Step 5: Display Extracted Topics",
        "language": "python",
        "code": "for idx, topic in lda_model.print_topics(num_words=6):\n    print(f'Topic {idx}: {topic}')",
        "explanation": "Inspect the highest-probability words defining each latent topic.",
        "expectedOutput": "Weighted keyword strings for Topic 0 and Topic 1"
      },
      {
        "cellNumber": 7,
        "title": "Step 6: Dominant Topic per Document",
        "language": "python",
        "code": "for i, bow in enumerate(bow_corpus, 1):\n    dist = lda_model.get_document_topics(bow)\n    dom_topic, prob = max(dist, key=lambda x: x[1])\n    print(f'Doc {i} -> Dominant Topic {dom_topic} (prob={prob:.2f}) | {raw_docs[i-1][:45]}...')",
        "explanation": "Assign and interpret each document's strongest topic mixture.",
        "expectedOutput": "Dominant topic and confidence per doc"
      },
      {
        "cellNumber": 8,
        "title": "Interpret & Query New Text",
        "language": "python",
        "code": "new_q = 'books about ai and nlp'\nnew_bow = dictionary.doc2bow(new_q.split())\nprint('Query topic distribution:', lda_model.get_document_topics(new_bow))",
        "explanation": "Classify our unseen student library query into learned topics.",
        "expectedOutput": "Strong probability on AI/NLP topic"
      }
    ],
    "codeInterpretation": [
      "Dictionary assigns integer IDs required by Gensim's doc2bow format.",
      "Higher `passes` helps LDA converge cleanly on small corpora."
    ],
    "sampleInput": "6 campus library documents spanning AI/NLP and Chemistry/Physics.",
    "expectedOutput": "2 interpretable topics with word weights and dominant document assignments.",
    "outputInterpretation": "Documents group cleanly into AI/NLP vs Physical Sciences topics without any manual labels.",
    "realWorldApplication": "Organizing news archives, customer support logs, and academic literature repositories.",
    "vivaQuestions": [
      {
        "question": "What does doc2bow produce?",
        "answer": "A list of (token_id, count) tuples representing a document as Bag-of-Words."
      },
      {
        "question": "Why must stopwords be removed before LDA?",
        "answer": "Otherwise common words like 'the' dominate every topic equally."
      },
      {
        "question": "How does LDA differ from K-Means?",
        "answer": "LDA gives soft probability mixtures over multiple topics; K-Means assigns one hard cluster."
      },
      {
        "question": "What is the role of the `passes` parameter in Gensim?",
        "answer": "Number of training epochs through the corpus to improve convergence."
      }
    ],
    "challenge": {
      "id": "exp-08-ch1",
      "title": "Experiment With num_topics=3",
      "problem": "Re-train LdaModel with num_topics=3 and print the top 5 words per topic.",
      "input": "Same bow_corpus and dictionary.",
      "expectedOutput": "3 distinct topic descriptions.",
      "constraints": [
        "Keep random_state=42."
      ],
      "hints": [
        "Set `num_topics=3` in LdaModel."
      ],
      "evaluationCriteria": [
        "Correct training",
        "Honest interpretation of whether 2 or 3 topics is cleaner"
      ],
      "sampleSolution": "m3 = LdaModel(corpus=bow_corpus, id2word=dictionary, num_topics=3, random_state=42, passes=25)\nfor t in m3.print_topics(num_words=5):\n    print(t)",
      "language": "python",
      "difficulty": "Intermediate"
    },
    "result": "Successfully executed the 6-step Gensim LDA workflow, displaying and interpreting dominant topics across the corpus.",
    "rubric": [
      {
        "criterion": "Algorithm & Setup",
        "excellent": "Clean Colab setup, handles missing resources & imports gracefully.",
        "good": "Runs with minor manual steps.",
        "needsImprovement": "Missing dependencies or broken setup.",
        "marks": 5
      },
      {
        "criterion": "Implementation Correctness",
        "excellent": "Complete working code producing accurate expected outputs.",
        "good": "Mostly works with minor edge-case issues.",
        "needsImprovement": "Incomplete or incorrect logic.",
        "marks": 10
      },
      {
        "criterion": "Interpretation & Viva",
        "excellent": "Insightful output analysis, math intuition, and confident viva answers.",
        "good": "Basic explanation of results.",
        "needsImprovement": "Unable to explain output.",
        "marks": 5
      }
    ]
  },
  {
    "id": "experiment-09",
    "number": 9,
    "slug": "experiment-09",
    "title": "Extractive Text Summarization",
    "shortTitle": "TextRank Summarization",
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Analyze",
    "unitRefs": [
      "unit-3"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-3",
        "slug": "automated-document-summarization",
        "title": "Automated Document Summarization"
      },
      {
        "unitId": "unit-3",
        "slug": "textrank-algorithm",
        "title": "TextRank Algorithm"
      }
    ],
    "difficulty": "Intermediate",
    "estimatedMinutes": 45,
    "tools": [
      "Python",
      "NLTK",
      "NumPy",
      "scikit-learn"
    ],
    "offlineNote": "Runs cleanly using NLTK, NumPy, and scikit-learn without deprecated Gensim summarize APIs.",
    "notebookFilename": "experiment-09.ipynb",
    "aim": "Implement an extractive text summarization system using the graph-based TextRank algorithm.",
    "background": "TextRank treats sentences as nodes in a graph weighted by similarity. Applying iterative PageRank scoring surfaces the most central, informative sentences verbatim.",
    "motivation": "Extractive summaries condense long reports, research abstracts, and library blurbs accurately without hallucinating facts.",
    "problemStatement": "Segment an input document into sentences, vectorize sentences with TF-IDF, build a cosine similarity graph, compute TextRank scores, generate the top-N summary in original reading order, and interpret the output.",
    "learningOutcomes": [
      "Segment documents and represent sentences with TF-IDF.",
      "Construct a similarity graph and compute PageRank/TextRank centrality.",
      "Generate and interpret extractive summaries in chronological order."
    ],
    "algorithm": [
      "1. Load input document and segment into sentences.",
      "2. Represent sentences as TF-IDF vectors.",
      "3. Construct symmetric cosine similarity matrix (zero diagonal).",
      "4. Normalize rows and iterate PageRank scoring (d = 0.85).",
      "5. Select top-K sentences and restore original reading order.",
      "6. Interpret summary coherence and noise rejection."
    ],
    "cells": [
      {
        "cellNumber": 1,
        "title": "Setup & Imports",
        "language": "python",
        "code": "import numpy as np\nimport nltk\nfor res in ['punkt', 'punkt_tab']:\n    try:\n        nltk.data.find(f'tokenizers/{res}')\n    except LookupError:\n        nltk.download(res, quiet=True)\nfrom nltk.tokenize import sent_tokenize\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nprint('TextRank ready!')",
        "explanation": "Import NLTK sentence tokenizer, NumPy, and scikit-learn.",
        "expectedOutput": "TextRank ready!"
      },
      {
        "cellNumber": 2,
        "title": "Input Document",
        "language": "python",
        "code": "doc = \"\"\"\nNatural Language Processing enables computers to process and understand human language.\nOur intelligent campus library assistant uses NLP and AI to help students find books quickly.\nText preprocessing cleans student queries using tokenization, stemming, and lemmatization.\nWhen a student asks to find books about AI and NLP, the system ranks relevant titles using similarity.\nThe library parking lot closes at nine pm on Sundays.\n\"\"\"\nsentences = sent_tokenize(doc.strip())\nprint(f'Segmented into {len(sentences)} sentences.')",
        "explanation": "Include 4 core sentences and 1 irrelevant distractor sentence.",
        "expectedOutput": "Segmented into 5 sentences."
      },
      {
        "cellNumber": 3,
        "title": "Sentence Vector Representation",
        "language": "python",
        "code": "vec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(sentences)\nprint('TF-IDF matrix shape:', X.shape)",
        "explanation": "Map each sentence to a TF-IDF vector.",
        "expectedOutput": "Shape (5, V)"
      },
      {
        "cellNumber": 4,
        "title": "Similarity Graph Matrix",
        "language": "python",
        "code": "sim = cosine_similarity(X)\nnp.fill_diagonal(sim, 0.0)\nprint(np.round(sim, 2))",
        "explanation": "Build weighted undirected edges and remove self-loops.",
        "expectedOutput": "5×5 symmetric matrix"
      },
      {
        "cellNumber": 5,
        "title": "Normalize Edge Weights",
        "language": "python",
        "code": "row_sums = sim.sum(axis=1, keepdims=True)\nP = np.divide(sim, row_sums, out=np.zeros_like(sim), where=row_sums != 0)\nprint('Transition matrix ready:', P.shape)",
        "explanation": "Convert raw similarities into random-walk transition probabilities.",
        "expectedOutput": "Transition matrix ready: (5, 5)"
      },
      {
        "cellNumber": 6,
        "title": "Graph-Based TextRank Scoring",
        "language": "python",
        "code": "n = len(sentences)\nd = 0.85\nscores = np.ones(n) / n\nfor _ in range(40):\n    scores = (1 - d) / n + d * P.T.dot(scores)\nfor i, sc in enumerate(scores):\n    print(f'S{i} ({sc:.4f}): {sentences[i]}')",
        "explanation": "Run 40 PageRank iterations to converge on sentence importance.",
        "expectedOutput": "Scores per sentence; distractor lowest"
      },
      {
        "cellNumber": 7,
        "title": "Generate Top-2 Summary",
        "language": "python",
        "code": "k = 2\ntop_indices = sorted(np.argsort(scores)[-k:])\nsummary = ' '.join(sentences[i] for i in top_indices)\nprint('=== EXTRACTIVE SUMMARY ===')\nprint(summary)",
        "explanation": "Pick top-2 sentences and sort by original order for natural flow.",
        "expectedOutput": "Crisp 2-sentence summary"
      },
      {
        "cellNumber": 8,
        "title": "Compression & Interpretation",
        "language": "python",
        "code": "orig_w = len(doc.split())\nsum_w = len(summary.split())\nprint(f'Compressed from {orig_w} words to {sum_w} words ({sum_w/orig_w:.0%} of original)')\nprint('Lowest-scored (rejected) sentence:', sentences[np.argmin(scores)])",
        "explanation": "Quantify compression ratio and confirm noise rejection.",
        "expectedOutput": "Compression % and rejected sentence"
      }
    ],
    "codeInterpretation": [
      "Zeroing the diagonal prevents a sentence from voting for itself.",
      "Sorting selected indices preserves original discourse order."
    ],
    "sampleInput": "5-sentence campus library assistant description including 1 off-topic sentence.",
    "expectedOutput": "Sentence scores, 2-sentence summary, and compression statistics.",
    "outputInterpretation": "Core AI/NLP library sentences receive the highest votes; the parking lot sentence is cleanly discarded.",
    "realWorldApplication": "Executive briefings, academic abstract previews, and automated news digests.",
    "vivaQuestions": [
      {
        "question": "Why zero the diagonal of the similarity matrix?",
        "answer": "To prevent self-loops where every sentence gives itself similarity 1.0."
      },
      {
        "question": "What is the standard damping factor d in TextRank?",
        "answer": "0.85, matching PageRank's random-surfer probability."
      },
      {
        "question": "How does extractive summarization differ from abstractive?",
        "answer": "Extractive copies original sentences; abstractive generates new paraphrased text."
      },
      {
        "question": "Why restore original sentence order after ranking?",
        "answer": "To maintain readable logical flow."
      }
    ],
    "challenge": {
      "id": "exp-09-ch1",
      "title": "Vary Summary Length K",
      "problem": "Run the extractor for k=1, 2, and 3 and print the compression ratio for each.",
      "input": "Same scores array and sentences list.",
      "expectedOutput": "Three summaries with decreasing compression.",
      "constraints": [
        "Keep original sentence order."
      ],
      "hints": [
        "Loop `for k in [1, 2, 3]:`."
      ],
      "evaluationCriteria": [
        "Accurate summaries",
        "Compression % computed"
      ],
      "sampleSolution": "for k in [1, 2, 3]:\n    idx = sorted(np.argsort(scores)[-k:])\n    s = ' '.join(sentences[i] for i in idx)\n    print(f'k={k} ({len(s.split())}/{len(doc.split())} words): {s}')",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully implemented extractive summarization using TextRank, achieving clear compression and accurate noise rejection.",
    "rubric": [
      {
        "criterion": "Algorithm & Setup",
        "excellent": "Clean Colab setup, handles missing resources & imports gracefully.",
        "good": "Runs with minor manual steps.",
        "needsImprovement": "Missing dependencies or broken setup.",
        "marks": 5
      },
      {
        "criterion": "Implementation Correctness",
        "excellent": "Complete working code producing accurate expected outputs.",
        "good": "Mostly works with minor edge-case issues.",
        "needsImprovement": "Incomplete or incorrect logic.",
        "marks": 10
      },
      {
        "criterion": "Interpretation & Viva",
        "excellent": "Insightful output analysis, math intuition, and confident viva answers.",
        "good": "Basic explanation of results.",
        "needsImprovement": "Unable to explain output.",
        "marks": 5
      }
    ]
  },
  {
    "id": "experiment-10",
    "number": 10,
    "slug": "experiment-10",
    "title": "Sentiment Analysis",
    "shortTitle": "VADER Sentiment (IMDb)",
    "coMapping": [
      "CO4",
      "CO5",
      "CO6"
    ],
    "bloomLevel": "Evaluate",
    "unitRefs": [
      "unit-4"
    ],
    "theoryRefs": [
      {
        "unitId": "unit-4",
        "slug": "sentiment-analysis",
        "title": "Sentiment Analysis"
      },
      {
        "unitId": "unit-4",
        "slug": "sentiment-analysis-imdb-movie-reviews",
        "title": "Sentiment Analysis of IMDb Movie Reviews"
      }
    ],
    "difficulty": "Beginner",
    "estimatedMinutes": 40,
    "tools": [
      "Python",
      "NLTK",
      "VADER"
    ],
    "offlineNote": "Auto-downloads vader_lexicon and evaluates on a self-contained movie review dataset.",
    "notebookFilename": "experiment-10.ipynb",
    "aim": "Implement sentiment analysis of IMDb movie reviews using NLTK VADER to compute positive, negative, neutral, and compound scores and interpret classifications.",
    "background": "VADER (Valence Aware Dictionary and sEntiment Reasoner) is a lexicon and rule-based sentiment analysis tool specifically attuned to social media and movie reviews. It outputs neg, neu, pos proportions and a normalized compound score in [-1, +1].",
    "motivation": "Studios, streaming platforms, and brands need fast sentiment polarity tracking without training massive models from scratch.",
    "problemStatement": "Classify 10 labeled movie reviews into Positive, Neutral, and Negative using VADER compound thresholds, and compute accuracy and confusion counts.",
    "learningOutcomes": [
      "Use nltk.sentiment.vader.SentimentIntensityAnalyzer.",
      "Interpret neg, neu, pos, and compound scores.",
      "Evaluate VADER predictions against ground-truth labels and analyze errors."
    ],
    "algorithm": [
      "Download vader_lexicon and instantiate SentimentIntensityAnalyzer().",
      "Load 10 labeled movie reviews (Positive, Negative, Neutral).",
      "Compute polarity_scores(review) for each review.",
      "Classify: compound >= 0.05 -> Positive, <= -0.05 -> Negative, else Neutral.",
      "Compute accuracy and inspect any misclassified sarcastic or subtle reviews."
    ],
    "flowchart": {
      "title": "Experiment 11: VADER Sentiment Pipeline",
      "caption": "From raw movie review to compound score and polarity classification.",
      "type": "flow",
      "nodes": [
        {
          "id": "r",
          "label": "Movie Reviews",
          "sublabel": "Labeled test set"
        },
        {
          "id": "v",
          "label": "VADER Analyzer",
          "sublabel": "Lexicon + Booster rules",
          "highlight": true
        },
        {
          "id": "th",
          "label": "Compound Threshold",
          "sublabel": ">=0.05 / <=-0.05",
          "highlight": true
        },
        {
          "id": "ev",
          "label": "Accuracy & Review",
          "sublabel": "Confusion analysis"
        }
      ]
    },
    "cells": [
      {
        "cellNumber": 1,
        "title": "Setup NLTK VADER",
        "language": "python",
        "code": "import nltk\ntry:\n    nltk.data.find('sentiment/vader_lexicon.zip')\nexcept LookupError:\n    nltk.download('vader_lexicon', quiet=True)\nfrom nltk.sentiment.vader import SentimentIntensityAnalyzer\nsia = SentimentIntensityAnalyzer()\nprint('VADER SentimentIntensityAnalyzer ready!')",
        "explanation": "Download vader_lexicon safely.",
        "expectedOutput": "VADER SentimentIntensityAnalyzer ready!"
      },
      {
        "cellNumber": 2,
        "title": "Load Labeled Movie Reviews",
        "language": "python",
        "code": "reviews = [\n    ('An absolute masterpiece with breathtaking visuals and acting!', 'Positive'),\n    ('Loved every minute of this thrilling sci-fi adventure.', 'Positive'),\n    ('Heartwarming story and a brilliant musical score.', 'Positive'),\n    ('Terrible pacing, boring dialogue, and a complete waste of time.', 'Negative'),\n    ('I hated the ending; the plot made zero sense.', 'Negative'),\n    ('Awful cinematography and unconvincing performances.', 'Negative'),\n    ('The movie was released on Friday in three languages.', 'Neutral'),\n    ('It is a two-hour documentary about ocean currents.', 'Neutral'),\n    ('Not bad at all, actually quite enjoyable!', 'Positive'),\n    ('The soundtrack was good, but the story was painfully dull.', 'Negative')\n]\nprint('Total reviews:', len(reviews))",
        "explanation": "Create a balanced 10-review dataset including negation and mixed sentiment.",
        "expectedOutput": "Total reviews: 10"
      },
      {
        "cellNumber": 3,
        "title": "Score & Classify Reviews",
        "language": "python",
        "code": "def classify_vader(text):\n    sc = sia.polarity_scores(text)\n    c = sc['compound']\n    lbl = 'Positive' if c >= 0.05 else ('Negative' if c <= -0.05 else 'Neutral')\n    return lbl, sc\n\ncorrect = 0\nfor txt, true_lbl in reviews:\n    pred, sc = classify_vader(txt)\n    correct += int(pred == true_lbl)\n    print(f'True={true_lbl:8s} Pred={pred:8s} comp={sc[\"compound\"]:+.3f} | {txt[:45]}...')",
        "explanation": "Run VADER and print true vs predicted labels with compound scores.",
        "expectedOutput": "10 scored reviews"
      },
      {
        "cellNumber": 4,
        "title": "Compute Overall Accuracy",
        "language": "python",
        "code": "print(f'VADER Accuracy: {correct}/{len(reviews)} = {correct/len(reviews):.1%}')",
        "explanation": "Report classification accuracy.",
        "expectedOutput": "Accuracy percentage"
      },
      {
        "cellNumber": 5,
        "title": "Inspect Full Score Breakdown",
        "language": "python",
        "code": "sample = 'The soundtrack was good, but the story was painfully dull.'\nprint('Breakdown:', sia.polarity_scores(sample))",
        "explanation": "Examine neg, neu, pos, and compound on a mixed review.",
        "expectedOutput": "{'neg': ..., 'neu': ..., 'pos': ..., 'compound': ...}"
      },
      {
        "cellNumber": 6,
        "title": "Punctuation & Capitalization Boosters",
        "language": "python",
        "code": "for s in ['great movie', 'GREAT movie', 'GREAT movie!!!']:\n    print(f'{s:18s} ->', sia.polarity_scores(s)['compound'])",
        "explanation": "Show how VADER amplifies caps and exclamation marks.",
        "expectedOutput": "Increasing compound scores"
      },
      {
        "cellNumber": 7,
        "title": "Error Analysis on Sarcasm",
        "language": "python",
        "code": "sarc = 'Yeah right, best 3 hours of staring at a blank screen ever.'\nprint('Sarcasm:', classify_vader(sarc)[0], sia.polarity_scores(sarc)['compound'])",
        "explanation": "Demonstrate why lexicon analyzers struggle with sarcasm.",
        "expectedOutput": "Sarcasm misclassified as Positive"
      },
      {
        "cellNumber": 8,
        "title": "Summary",
        "language": "python",
        "code": "print('VADER Sentiment Analysis experiment complete!')",
        "explanation": "Confirmation.",
        "expectedOutput": "Completion message"
      }
    ],
    "codeInterpretation": [
      "VADER uses heuristic rules for 'but' (magnifying post-'but' clauses), negation ('not bad'), and intensity boosters.",
      "Compound >= 0.05 and <= -0.05 are the standard thresholds recommended by VADER's authors."
    ],
    "sampleInput": "\"Not bad at all, actually quite enjoyable!\"",
    "expectedOutput": "Positive (compound > 0.05)",
    "outputInterpretation": "VADER correctly flips 'not bad' into positive sentiment instead of penalizing 'bad'.",
    "realWorldApplication": "Real-time movie review aggregation, social brand monitoring, and student feedback analysis.",
    "vivaQuestions": [
      {
        "question": "What is the range of VADER's compound score?",
        "answer": "From -1.0 (most extreme negative) to +1.0 (most extreme positive)."
      },
      {
        "question": "What are the standard VADER classification thresholds?",
        "answer": "Positive: compound >= 0.05; Negative: compound <= -0.05; Neutral: between -0.05 and 0.05."
      },
      {
        "question": "How does VADER handle 'The movie was good, but the ending was terrible'?",
        "answer": "VADER gives extra weight to the clause after 'but'."
      },
      {
        "question": "When should you prefer supervised ML over VADER?",
        "answer": "When domain-specific jargon, sarcasm, or aspect-level sentiment dominates."
      }
    ],
    "challenge": {
      "id": "exp-11-ch",
      "title": "Confusion Matrix & Per-Class F1",
      "problem": "Using sklearn.metrics.classification_report, print precision, recall, and F1 for Positive, Negative, and Neutral on the 10-review dataset.",
      "input": "True and predicted label lists.",
      "expectedOutput": "Precision, Recall, F1 table.",
      "constraints": [
        "Use sklearn.metrics.classification_report."
      ],
      "hints": [
        "Collect y_true and y_pred in lists during the loop."
      ],
      "evaluationCriteria": [
        "Displays classification_report cleanly"
      ],
      "sampleSolution": "from sklearn.metrics import classification_report\nprint(classification_report(y_true, y_pred))",
      "language": "python",
      "difficulty": "Beginner"
    },
    "result": "Successfully implemented VADER sentiment analysis on movie reviews and evaluated compound score classification.",
    "rubric": [
      {
        "criterion": "VADER Implementation",
        "excellent": "Clean scoring & 3-class thresholding",
        "good": "Missing Neutral class",
        "needsImprovement": "Errors",
        "marks": 4
      },
      {
        "criterion": "Interpretation & Edge Cases",
        "excellent": "Analyzes negation, 'but', and sarcasm",
        "good": "Basic accuracy only",
        "needsImprovement": "No analysis",
        "marks": 3
      },
      {
        "criterion": "Viva & Challenge",
        "excellent": "Complete",
        "good": "Partial",
        "needsImprovement": "Missing",
        "marks": 3
      }
    ]
  }
];
