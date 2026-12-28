import type { TopicContent } from '@/types/nlp';

export const unit2OopATopics: TopicContent[] = [
  {
    id: 'u2-11',
    unitId: 'unit-2',
    order: 11,
    slug: 'working-with-objects',
    title: 'Working with Objects',
    subtitle: 'References, heap allocation, aliasing, equality semantics, and null safety with NLP text objects',
    track: 'java-oop',
    estimatedMinutes: 40,
    coMapping: ['CO3'],
    bloomLevel: 'Understand',
    learningObjectives: [
      'Distinguish between a statically typed Java reference variable on the stack and an object instance allocated on the heap via new.',
      'Invoke instance methods and inspect object state safely using dot notation while preventing NullPointerException errors.',
      'Explain object aliasing and predict the effect of mutating a shared TextDocument through two reference variables.',
      'Contrast reference identity (==) with content equality (.equals()) for String and NLP Token comparisons in Java.',
      'Choose between immutable String and mutable StringBuilder when assembling cleaned text in Java NLP pipelines.',
    ],
    analogy: {
      title: 'Library Call-Slip vs. Physical Book',
      everydayExample:
        'A library call-slip written on a desk card is not the book itself — it only holds the shelf address pointing to the physical volume. Two students can hold slips pointing to the exact same book: if one adds a sticky note inside that volume, the other sees it immediately. A blank slip points to no book at all.',
      nlpMapping:
        'In Java, a variable like TextDocument doc is the call-slip (a reference on the stack), while new TextDocument(...) places the actual document data on the heap. Two variables holding the same address create aliasing; a null reference is a blank slip that crashes with NullPointerException if you try to read a page from it.',
      keyTakeaway:
        'Never confuse the label (reference) with the data (object): == checks whether two slips list the same shelf address, while .equals() checks whether two books contain the same text.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Large NLP systems such as Apache OpenNLP, Stanford CoreNLP, and Apache Lucene are engineered in Java because strongly typed objects make huge document graphs predictable and maintainable. Before writing your own classes, you must understand how Java creates, stores, references, compares, mutates, and garbage-collects objects. In Java, variables of class types never hold the object itself — they hold a memory reference (pointer without pointer arithmetic) to an instance on the JVM heap.',
      keyPoints: [
        'Primitive types (int, double, boolean, char) store raw values directly in the stack frame, whereas reference types (String, ArrayList, TextDocument) store a reference pointing to a heap object.',
        'Instantiation uses the new keyword (except string literals), which allocates heap memory, runs a constructor, and returns a reference.',
        'Assigning one object variable to another (docB = docA) copies only the reference, creating an alias to the exact same heap object.',
        'String is immutable in Java: calling text.toLowerCase() returns a new String object and leaves the original unchanged unless reassigned.',
        'Calling a method on a null reference throws a runtime NullPointerException, so production NLP pipelines guard optional fields explicitly.',
      ],
      terminology: [
        {
          term: 'Reference Variable',
          definition: 'A statically typed variable holding the address (or null) of a heap object, rather than the object fields themselves.',
        },
        {
          term: 'Object Aliasing',
          definition: 'Two or more reference variables pointing to the same heap instance, so state changes through one are visible through the other.',
        },
        {
          term: 'String Pool',
          definition: 'A special JVM memory area that interns compile-time String literals so identical literals can share one immutable instance.',
        },
        {
          term: 'Garbage Collection (GC)',
          definition: 'Automatic JVM memory reclamation that frees heap objects once no live reference path can reach them.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Subtle NLP bugs happen when developers assume == compares words, forget that String.replace() does not mutate in place, or accidentally share one mutable token list across two document objects during preprocessing.',
      realWorldHook:
        'A classic production bug in Java search engines occurs when token deduplication checks if (token == "india") instead of if ("india".equals(token)). Tokens parsed from user queries sit on the heap outside the String Pool, so == silently returns false and every search returns zero hits.',
      careerRelevance:
        'Backend engineers working on JVM search platforms (Elasticsearch, Solr, OpenSearch) and enterprise NLP services debug reference aliasing, null safety, and String allocation pressure every week during profiling and code review.',
    },
    problemStatement: {
      statement:
        'Model and manipulate raw NLP documents and tokens as Java objects while preventing silent bugs caused by String immutability, wrong equality checks, unintended reference aliasing, and unguarded null references.',
      inputs:
        'Raw document strings, token strings parsed dynamically from text (e.g., new String("nlp") or split tokens), and potentially missing (null) document metadata.',
      expectedOutput:
        'Deterministic console trace demonstrating object creation, independent vs. aliased document mutation, accurate String content comparison via .equals(), safe null handling, and efficient StringBuilder text normalization.',
      keyChallenges: [
        'Forgetting to reassign the result of immutable String methods such as trim() or toLowerCase().',
        'Confusing reference identity (==) with character-by-character equality (.equals()).',
        'Accidentally mutating a cached corpus document through an aliased reference variable.',
        'Throwing NullPointerException when a nullable title or token field is dereferenced without checking.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-11-rq1',
        question:
          'If you write String raw = "  Hello NLP  "; raw.toLowerCase(); System.out.println(raw); what prints, and why?',
        hint: 'Consider whether Java String objects can change their internal characters after creation.',
        explanation:
          'Java String objects are immutable. Calling raw.toLowerCase() allocates and returns a new lowercase String object, leaving the original object unchanged. Because the returned reference is not assigned back to raw, raw still points to "  Hello NLP  ".',
        sampleAnswer:
          'It prints "  Hello NLP  " unchanged because String is immutable. You must write raw = raw.trim().toLowerCase(); to point raw at the newly created normalized String.',
      },
      {
        id: 'u2-11-rq2',
        question:
          'Why can tokenA == tokenB evaluate to true for two literals "token" and "token", yet evaluate to false when one comes from split() or new String("token")?',
        hint: 'Think about the difference between the JVM String Pool and a freshly allocated heap String.',
        explanation:
          'The compiler interns identical String literals to a single pooled object, so == compares the same reference address and returns true. Strings built at runtime with new String(...) or string parsing occupy separate heap addresses, so == returns false even when their characters match.',
        sampleAnswer:
          '== checks whether two references point to the exact same memory address. Literals share one pooled object, whereas runtime-created strings allocate new heap objects with different addresses. Use tokenA.equals(tokenB) to compare actual characters.',
      },
      {
        id: 'u2-11-rq3',
        question:
          'Suppose docCopy = docOriginal; and then you call docCopy.appendText(" extra"). What happens to docOriginal.getText(), and when does garbage collection reclaim the original object?',
        hint: 'Count how many references still point to the TextDocument instance on the heap.',
        explanation:
          'Assignment copies the reference, not the object. Both docOriginal and docCopy point to the same heap TextDocument, so mutating through docCopy is immediately visible through docOriginal. The heap object is eligible for garbage collection only after BOTH references are reassigned or go out of scope.',
        sampleAnswer:
          'docOriginal.getText() also includes " extra" because both variables alias the same object. The object becomes eligible for GC only when zero live references remain.',
      },
    ],
    methodology: {
      overview:
        'Working safely with Java objects follows a disciplined lifecycle: declare a typed reference, instantiate on the heap with new (or a literal), interact strictly via methods, guard against null before dereferencing, distinguish == from .equals(), and use mutable buffers like StringBuilder for iterative text assembly.',
      algorithmSteps: [
        'Declare typed reference variables (e.g., TextDocument docA;) without assuming an object exists yet.',
        'Allocate instances using new ClassName(...) so the JVM reserves heap memory and initializes fields.',
        'Distinguish reference copying (alias = docA) from creating an independent object (docB = new TextDocument(...)).',
        'Check optional references against null before invoking methods (if (doc != null && doc.getTitle() != null)).',
        'Compare object contents with .equals() (preferring literal-first "nlp".equals(word) to stay null-safe).',
        'Use StringBuilder instead of repeated String concatenation (+) inside loops that clean thousands of tokens.',
      ],
      mathRepresentation: {
        formula: 'r_1 == r_2 \\iff \\text{addr}(r_1) = \\text{addr}(r_2), \\qquad r_1.\\text{equals}(r_2) \\iff \\text{state}(r_1) \\equiv \\text{state}(r_2)',
        explanation:
          'Reference equality tests pointer identity on the heap, whereas value equality tests logical equivalence of object content (such as matching character sequences). Note that value equality is strictly weaker than identity for non-null objects.',
        variables: [
          { symbol: 'r_1, r_2', meaning: 'Java reference variables stored in the current stack frame' },
          { symbol: '\\text{addr}(r)', meaning: 'Heap memory location referenced by variable r (or null)' },
          { symbol: '\\text{state}(r)', meaning: 'Observable field values encapsulated inside the referenced object' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Allocate',
          input: 'new TextDocument("d1", "NLP in Java")',
          operation: 'JVM reserves heap block, sets fields, returns reference',
          output: 'docA -> @0x4A10 { id="d1", text="NLP in Java" }',
        },
        {
          stage: '2. Alias',
          input: 'TextDocument alias = docA;',
          operation: 'Copies stack reference address only (no heap clone)',
          output: 'docA -> @0x4A10, alias -> @0x4A10 (docA == alias is true)',
        },
        {
          stage: '3. Mutate via Alias',
          input: 'alias.append(" is fast");',
          operation: 'Modifies StringBuilder inside heap object @0x4A10',
          output: 'docA.getText() now returns "NLP in Java is fast"',
        },
        {
          stage: '4. Compare Words',
          input: 'String w = new String("java");',
          operation: 'Evaluate w == "java" vs "java".equals(w)',
          output: 'w == "java" -> false | "java".equals(w) -> true',
        },
        {
          stage: '5. Null Guard',
          input: 'TextDocument missing = null;',
          operation: 'Guard check before calling missing.wordCount()',
          output: 'Safely outputs 0 instead of throwing NullPointerException',
        },
      ],
      diagram: {
        title: 'Java Stack References vs. Heap Objects',
        caption: 'Two aliased stack references (docA and alias) share one heap object, whereas docB points to a separate instance and missing holds null.',
        type: 'flow',
        nodes: [
          { id: 'n1', label: 'Stack: docA & alias', sublabel: 'Both hold ref @0x4A10', highlight: true },
          { id: 'n2', label: 'Heap: TextDocument @0x4A10', sublabel: 'id="d1", mutable body' },
          { id: 'n3', label: 'Stack: docB', sublabel: 'Holds separate ref @0x7C20' },
          { id: 'n4', label: 'Heap: TextDocument @0x7C20', sublabel: 'Independent object state' },
          { id: 'n5', label: 'Stack: missing = null', sublabel: 'No heap target (guard before use)', highlight: true },
        ],
      },
      javaVsPythonNote:
        'Java and Python both allocate objects on a garbage-collected heap, but their variable models and equality rules differ sharply. In Java, variables are statically declared with a compile-time type (TextDocument doc;), primitives like int live unboxed on the stack, objects are created with the new keyword, == tests reference identity, and .equals() tests content equality. Calling a method on null raises NullPointerException. In Python, every value (including int and functions) is a heap object; variables are dynamically typed name bindings created without new; is checks identity while == invokes __eq__() for value equality; and dereferencing None raises AttributeError at runtime.',
    },
    realWorldApplications: [
      {
        domain: 'Enterprise Search & Indexing',
        application: 'Apache Lucene reuses mutable Token/CharTermAttribute objects inside a TokenStream pipeline to avoid allocating millions of short-lived heap objects per gigabyte indexed.',
        impact: 'Reduces garbage-collection pauses drastically during high-throughput document ingestion.',
      },
      {
        domain: 'Clinical NLP Pipelines',
        application: 'Null-safe object handling guards optional patient notes, timestamps, and medication attributes when normalizing hospital records in JVM-based healthcare platforms.',
        impact: 'Prevents pipeline crashes on incomplete real-world electronic health records.',
      },
      {
        domain: 'Multilingual Text Cleaning',
        application: 'StringBuilder replaces repeated String concatenation when stripping HTML tags, normalizing whitespace, and reconstructing token streams from web crawls.',
        impact: 'Turns O(n^2) intermediate String copies into O(n) amortized text assembly.',
      },
      {
        domain: 'Deduplication & Lexicon Lookup',
        application: 'Consistent .equals() checks ensure dynamically tokenized query terms match pooled vocabulary entries accurately.',
        impact: 'Eliminates silent zero-match retrieval failures caused by reference-identity comparisons.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-11-java-working-with-objects.ipynb',
      primaryLanguage: 'java',
      overview:
        'Google Colab runs on a Linux VM where we can install the OpenJDK toolchain in one cell, then compile and execute real Java source files alongside Python comparisons. Each Java snippet below shows the standalone class file cleanly (run with javac ClassName.java && java ClassName).',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Setup: Install JDK in Google Colab',
          language: 'python',
          code: `# Install OpenJDK inside the Google Colab Linux VM
!apt-get -qq update && apt-get -qq install -y default-jdk
!java -version
!javac -version`,
          explanation:
            'Installs the default OpenJDK compiler (javac) and runtime (java) on Colab so Java NLP classes can be compiled and executed directly inside the notebook session.',
          expectedOutput: `openjdk version "11.0.x" (or "17.0.x" / "21.0.x")
javac 11.0.x (or 17.0.x / 21.0.x)`,
        },
        {
          cellNumber: 2,
          title: 'Creating and Using a TextDocument Object',
          language: 'java',
          code: `// File: TextDocument.java
public class TextDocument {
    private final String docId;
    private StringBuilder content;

    public TextDocument(String docId, String initialText) {
        this.docId = docId;
        this.content = new StringBuilder(initialText);
    }

    public void appendText(String extra) {
        if (extra != null && !extra.isBlank()) {
            content.append(" ").append(extra.trim());
        }
    }

    public String getDocId() {
        return docId;
    }

    public String getText() {
        return content.toString();
    }

    public int wordCount() {
        String trimmed = content.toString().trim();
        if (trimmed.isEmpty()) {
            return 0;
        }
        return trimmed.split("\\\\s+").length;
    }

    public static void main(String[] args) {
        TextDocument doc = new TextDocument("DOC-01", "Natural Language Processing");
        System.out.println("ID: " + doc.getDocId());
        System.out.println("Initial: " + doc.getText() + " | Words: " + doc.wordCount());

        doc.appendText("uses Java objects");
        System.out.println("Updated: " + doc.getText() + " | Words: " + doc.wordCount());
    }
}`,
          explanation:
            'Allocates a TextDocument object on the heap using new, invokes its methods via dot notation, and stores text inside a mutable StringBuilder.',
          expectedOutput: `ID: DOC-01
Initial: Natural Language Processing | Words: 3
Updated: Natural Language Processing uses Java objects | Words: 6`,
        },
        {
          cellNumber: 3,
          title: 'Object Aliasing vs. Independent Instances',
          language: 'java',
          code: `// File: AliasAndIdentityDemo.java
public class AliasAndIdentityDemo {
    public static void main(String[] args) {
        TextDocument docA = new TextDocument("DOC-A", "Tokenize raw text");
        TextDocument alias = docA; // Copies reference ONLY (alias!)
        TextDocument docB = new TextDocument("DOC-B", "Tokenize raw text");

        System.out.println("docA == alias : " + (docA == alias));
        System.out.println("docA == docB  : " + (docA == docB));

        alias.appendText("safely");
        System.out.println("After alias.appendText(\\"safely\\"):");
        System.out.println("docA  -> " + docA.getText());
        System.out.println("alias -> " + alias.getText());
        System.out.println("docB  -> " + docB.getText());
    }
}`,
          explanation:
            'Demonstrates that alias = docA shares the exact same heap object (docA == alias is true), so modifying alias mutates docA too, while docB stays independent. Compile together with TextDocument.java.',
          expectedOutput: `docA == alias : true
docA == docB  : false
After alias.appendText("safely"):
docA  -> Tokenize raw text safely
alias -> Tokenize raw text safely
docB  -> Tokenize raw text`,
        },
        {
          cellNumber: 4,
          title: 'String Equality (== vs .equals()) for NLP Tokens',
          language: 'java',
          code: `// File: StringEqualityDemo.java
public class StringEqualityDemo {
    public static void main(String[] args) {
        String pooled1 = "corpus";
        String pooled2 = "corpus";
        String runtimeToken = new String("corpus");
        String queryWord = "  Corpus ".trim().toLowerCase();

        System.out.println("pooled1 == pooled2          : " + (pooled1 == pooled2));
        System.out.println("pooled1 == runtimeToken     : " + (pooled1 == runtimeToken));
        System.out.println("pooled1.equals(runtimeToken): " + pooled1.equals(runtimeToken));
        System.out.println("pooled1 == queryWord        : " + (pooled1 == queryWord));
        System.out.println("\\"corpus\\".equals(queryWord) : " + "corpus".equals(queryWord));

        // Immutability check: ignoring return value does nothing
        String raw = "  NLP Lab  ";
        raw.toLowerCase();
        System.out.println("Without reassignment: [" + raw + "]");
        raw = raw.trim().toLowerCase();
        System.out.println("With reassignment   : [" + raw + "]");
    }
}`,
          explanation:
            'Shows why NLP code must never use == on Strings: string literals share the String Pool, whereas runtime-parsed tokens live in distinct heap locations. Literal-first "corpus".equals(queryWord) also avoids NullPointerException if queryWord is null.',
          expectedOutput: `pooled1 == pooled2          : true
pooled1 == runtimeToken     : false
pooled1.equals(runtimeToken): true
pooled1 == queryWord        : false
"corpus".equals(queryWord) : true
Without reassignment: [  NLP Lab  ]
With reassignment   : [nlp lab]`,
        },
        {
          cellNumber: 5,
          title: 'Null Safety & StringBuilder Normalization',
          language: 'java',
          code: `// File: NullSafeTokenDemo.java
public class NullSafeTokenDemo {
    public static int safeWordCount(TextDocument doc) {
        if (doc == null) {
            return 0;
        }
        return doc.wordCount();
    }

    public static String cleanWithBuilder(String[] rawTokens) {
        StringBuilder sb = new StringBuilder();
        for (String tok : rawTokens) {
            if (tok == null) {
                continue;
            }
            String cleaned = tok.trim().toLowerCase();
            if (!cleaned.isEmpty()) {
                if (sb.length() > 0) {
                    sb.append(" ");
                }
                sb.append(cleaned);
            }
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        TextDocument missingDoc = null;
        System.out.println("Null doc word count: " + safeWordCount(missingDoc));

        String[] noisy = { "  Java ", null, " NLP ", "", "Objects!  " };
        System.out.println("Cleaned sentence   : " + cleanWithBuilder(noisy));
    }
}`,
          explanation:
            'Guards both a null TextDocument reference and null entries inside a token array, while assembling normalized tokens cleanly in a single StringBuilder buffer.',
          expectedOutput: `Null doc word count: 0
Cleaned sentence   : java nlp objects!`,
        },
        {
          cellNumber: 6,
          title: 'Comparison Table of Reference Behavior',
          language: 'python',
          code: `# Tabular summary of Java object comparison outcomes observed in Cells 2-5
rows = [
    ("pooled1 == pooled2", "true", "Both literals share JVM String Pool"),
    ("pooled1 == runtimeToken", "false", "new String() forces distinct heap object"),
    ("pooled1.equals(runtimeToken)", "true", "Character content matches"),
    ("docA == alias", "true", "Reference copy points to same TextDocument"),
    ("docA == docB", "false", "Two separate new TextDocument() allocations"),
    ("safeWordCount(null)", "0", "Explicit null guard prevents NPE"),
]

print(f"{'Expression':<30} | {'Result':<6} | Reason")
print("-" * 78)
for expr, res, reason in rows:
    print(f"{expr:<30} | {res:<6} | {reason}")`,
          explanation:
            'Summarizes the exact runtime semantics produced by the Java classes above in a compact review table for lab record verification.',
          expectedOutput: `Expression                     | Result | Reason
------------------------------------------------------------------------------
pooled1 == pooled2             | true   | Both literals share JVM String Pool
pooled1 == runtimeToken        | false  | new String() forces distinct heap object
pooled1.equals(runtimeToken)   | true   | Character content matches
docA == alias                  | true   | Reference copy points to same TextDocument
docA == docB                   | false  | Two separate new TextDocument() allocations
safeWordCount(null)            | 0      | Explicit null guard prevents NPE`,
        },
        {
          cellNumber: 7,
          title: 'Python Contrast: is vs == and Object References',
          language: 'python',
          code: `# Python side-by-side comparison (distinct from Java semantics!)
doc_a = ["Tokenize", "raw", "text"]
alias = doc_a             # Same object binding (like Java reference copy)
doc_b = list(doc_a)       # Separate list copy

print("doc_a is alias :", doc_a is alias)   # identity (like Java == on refs)
print("doc_a is doc_b :", doc_a is doc_b)
print("doc_a == doc_b :", doc_a == doc_b)   # value equality (like Java .equals())

alias.append("safely")
print("doc_a after alias append:", doc_a)
print("doc_b remains separate  :", doc_b)

# Python uses None instead of null (calling .split() on None raises AttributeError)
maybe_text = None
print("Safe None handling:", 0 if maybe_text is None else len(maybe_text.split()))`,
          explanation:
            'Contrasts Java directly with Python: Python reverses the operator intuition by using is for identity and == for value equality, and uses None instead of null.',
          expectedOutput: `doc_a is alias : True
doc_a is doc_b : False
doc_a == doc_b : True
doc_a after alias append: ['Tokenize', 'raw', 'text', 'safely']
doc_b remains separate  : ['Tokenize', 'raw', 'text']
Safe None handling: 0`,
        },
        {
          cellNumber: 8,
          title: 'Experiment: Defensive Copying & Performance Check',
          language: 'java',
          code: `// File: ObjectExperiment.java
public class ObjectExperiment {
    public static void main(String[] args) {
        // TODO 1: Replace String concatenation below with StringBuilder
        //         and increase repeats to 20000 to observe elapsed ms.
        int repeats = 2000;
        long start = System.currentTimeMillis();
        String built = "";
        for (int i = 0; i < repeats; i++) {
            built = built + "token ";
        }
        long concatMs = System.currentTimeMillis() - start;

        start = System.currentTimeMillis();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < repeats; i++) {
            sb.append("token ");
        }
        long builderMs = System.currentTimeMillis() - start;

        System.out.println("String (+) length     : " + built.length() + " in " + concatMs + " ms");
        System.out.println("StringBuilder length  : " + sb.length() + " in " + builderMs + " ms");

        // TODO 2: Create a TextDocument copy with a fresh StringBuilder so
        //         mutating the copy does NOT change the original.
    }
}`,
          explanation:
            'Invites students to benchmark immutable String concatenation versus mutable StringBuilder and implement an independent copy of TextDocument to avoid aliasing.',
          expectedOutput: `String (+) length     : 12000 in <concatMs> ms
StringBuilder length  : 12000 in <builderMs> ms`,
        },
      ],
    },
    challenge: {
      id: 'u2-11-ch',
      title: 'Null-Safe Token Equality & Alias-Free Cloner',
      problem:
        'Implement a Java utility class TokenMatcher with two methods: (1) boolean matchesNormalized(String candidate, String target) that safely returns false if either argument is null, trims whitespace, ignores case, and compares content without using ==; and (2) TextDocument cloneDocument(TextDocument source, String newId) that returns null if source is null, otherwise returns a completely independent TextDocument object so mutating the clone never alters source.',
      input:
        'Candidate strings such as "  Token ", new String("token"), null; source TextDocument("D1", "raw corpus text").',
      expectedOutput:
        'Normalized equality results (true/false with zero NullPointerException) and verification that source == clone is false and mutating clone does not modify source.',
      constraints: [
        'Never use == to compare String content.',
        'Must handle null arguments for both methods without throwing exceptions.',
        'Do not modify the original source TextDocument during cloning.',
        'Use StringBuilder or TextDocument methods properly; keep code Java 11+ compatible.',
      ],
      hints: [
        'Check if (candidate == null || target == null) return false; before calling trim() or toLowerCase().',
        'Call new TextDocument(newId, source.getText()) to allocate a separate heap object with a copied StringBuilder.',
        'Verify independence by appending text to the clone and printing both documents.',
      ],
      evaluationCriteria: [
        'Correct null guards for both candidate/target strings and source document.',
        'Accurate use of .equals() rather than == for content comparison.',
        'Proof that clone != source and mutations are isolated.',
        'Clean, compilable Java formatting and clear output labels.',
      ],
      sampleSolution: `// File: TokenMatcher.java
public class TokenMatcher {
    public static boolean matchesNormalized(String candidate, String target) {
        if (candidate == null || target == null) {
            return false;
        }
        String a = candidate.trim().toLowerCase();
        String b = target.trim().toLowerCase();
        return a.equals(b);
    }

    public static TextDocument cloneDocument(TextDocument source, String newId) {
        if (source == null || newId == null) {
            return null;
        }
        return new TextDocument(newId, source.getText());
    }

    public static void main(String[] args) {
        System.out.println(matchesNormalized("  Token ", new String("token")));
        System.out.println(matchesNormalized(null, "token"));

        TextDocument original = new TextDocument("D1", "raw corpus text");
        TextDocument copy = cloneDocument(original, "D1-COPY");
        copy.appendText("cleaned");

        System.out.println("Same reference? " + (original == copy));
        System.out.println("Original: " + original.getText());
        System.out.println("Copy    : " + copy.getText());
    }
}`,
      language: 'java',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Java chose to make String immutable and separate == from .equals(), while allowing mutable objects like StringBuilder and ArrayList to be aliased freely. In a large NLP preprocessing service processing millions of documents per hour, where does this design protect correctness, and where does it create subtle bugs?',
      pairGuidance:
        'Work in pairs: one student defends immutability/reference semantics from a reliability standpoint, while the other identifies two bug classes (aliasing and == vs .equals()) and proposes coding guidelines to prevent them.',
      sampleResponses: [
        {
          persona: 'Reliability-Focused Student',
          response:
            'Immutable Strings make stopword sets, dictionary keys, and cached tokens completely safe to share across methods — no callee can secretly alter a word after it enters a HashMap.',
        },
        {
          persona: 'Performance-Focused Student',
          response:
            'Immutability can hurt inside tight loops if someone writes sentence = sentence + word. Switching to StringBuilder inside normalization loops preserves safety at API boundaries without wasting heap allocations.',
        },
        {
          persona: 'Code Reviewer Persona',
          response:
            'Our team enforces two rules: always use .equals() (never ==) for Strings, and avoid returning raw mutable buffers so external callers cannot accidentally alias and corrupt internal document state.',
        },
      ],
    },
  },
  {
    id: 'u2-12',
    unitId: 'unit-2',
    order: 12,
    slug: 'implementing-classes',
    title: 'Implementing Classes',
    subtitle: 'Encapsulation, access modifiers, methods, overloading, and invariants in NLP domain classes',
    track: 'java-oop',
    estimatedMinutes: 45,
    coMapping: ['CO2', 'CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Design cohesive Java classes combining private instance fields, validated mutators, and domain-specific NLP methods.',
      'Apply Java’s four access modifiers (private, package-private, protected, public) accurately to enforce encapsulation.',
      'Use the this reference to disambiguate instance fields from method parameters cleanly.',
      'Implement compile-time method overloading (e.g., recordOccurrence() and recordOccurrence(int delta)) and override toString().',
      'Protect internal collections via defensive copying or unmodifiable views so callers cannot corrupt class invariants.',
    ],
    analogy: {
      title: 'Hospital Pharmacy Counter',
      everydayExample:
        'A patient does not walk behind the pharmacy counter to grab random bottles off the shelves. Instead, the counter exposes controlled windows: a clerk validates the prescription, updates the locked inventory ledger, and hands back only the approved dose.',
      nlpMapping:
        'A Java class like LexiconEntry or StopwordFilter keeps its internal fields (count, stopwords Set) private behind the counter. Public methods act as the pharmacy window — validating non-negative counts, normalizing words to lowercase, and returning safe read-only views.',
      keyTakeaway:
        'Encapsulation lets you enforce linguistic invariants (no negative word counts, lowercase normalized stopwords) in one place instead of repeating checks across your entire program.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'When NLP scripts grow beyond a few lines, scattering parallel lists of words, counts, and POS tags quickly becomes unmanageable. Implementing custom Java classes bundles state (fields) and behavior (methods) into self-contained blueprints. Java enforces encapsulation strictly at compile time through explicit access modifiers and requires each public top-level class to reside in a matching .java source file.',
      keyPoints: [
        'Each .java file may contain at most one public top-level class, and its filename must match that class name exactly (case-sensitive).',
        'Marking fields private prevents external code from placing an object into an invalid state (such as a negative token frequency).',
        'Method overloading allows multiple methods with the same name in one class as long as their parameter lists differ in type, count, or order.',
        'The @Override annotation on toString() asks the compiler to verify that you actually matched Object.toString() rather than introducing a typo.',
        'Returning Collections.unmodifiableSet(stopwords) or new ArrayList<>(items) prevents external callers from mutating internal data structures.',
      ],
      terminology: [
        {
          term: 'Encapsulation',
          definition: 'Hiding internal object state behind private fields and exposing controlled operations via public methods.',
        },
        {
          term: 'Access Modifier',
          definition: 'A Java keyword (public, protected, private, or omitted package-private) restricting which classes can access a member.',
        },
        {
          term: 'Method Overloading',
          definition: 'Defining multiple methods with the same name and distinct parameter lists within the same class, resolved at compile time.',
        },
        {
          term: 'Class Invariant',
          definition: 'A condition that must always remain true for every valid instance (e.g., frequency >= 0 and term is trimmed lowercase).',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Clean NLP architectures model words, documents, vocabularies, and filters as independent domain objects rather than fragile dictionaries with magic string keys.',
      realWorldHook:
        'In a sentiment analysis service, if every module directly modifies a shared HashMap<String, Integer>, one team might store "Good" capitalized while another stores "good" lowercase, or accidentally write -1 during smoothing. Encapsulating the vocabulary inside a LexiconEntry class eliminates that entire defect category.',
      careerRelevance:
        'Java API design, strict encapsulation, and defensive copying are core technical interview expectations and everyday practice in production backend and data-engineering teams.',
    },
    problemStatement: {
      statement:
        'Implement encapsulated NLP classes — LexiconEntry, StopwordFilter, and SentenceRecord — that normalize terms, enforce non-negative frequency invariants, expose overloaded update methods, and prevent callers from mutating internal stopword sets.',
      inputs:
        'Unnormalized words (mixed case, surrounding spaces), frequency increments (valid positive and invalid negative values), and raw sentences containing stopwords.',
      expectedOutput:
        'Cleanly formatted vocabulary reports with normalized terms, rejected invalid counts, relative term frequency calculations, filtered content tokens, and type-token ratios.',
      keyChallenges: [
        'Preventing direct external access to mutable internal collections (Set/List).',
        'Choosing the right access modifier so helper logic stays hidden while public APIs stay intuitive.',
        'Validating inputs consistently across setters and overloaded update methods.',
        'Avoiding silent typos when overriding Object.toString().',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-12-rq1',
        question:
          'Suppose StopwordFilter returns its internal HashSet directly from getStopwords(). How could a caller break your filter without touching the StopwordFilter.java file?',
        hint: 'Remember what you learned in Working with Objects about reference aliasing!',
        explanation:
          'Returning the internal Set reference lets any caller run filter.getStopwords().clear(), silently wiping out the entire stopword list. Returning Collections.unmodifiableSet(...) or a new HashSet copy prevents unauthorized mutation.',
        sampleAnswer:
          'A caller could call filter.getStopwords().add("java") or .clear(), mutating the private set through the returned reference alias. Wrap the return value with Collections.unmodifiableSet(stopwords) or return new HashSet<>(stopwords).',
      },
      {
        id: 'u2-12-rq2',
        question:
          'Why can Java have both recordOccurrence() and recordOccurrence(int delta) inside LexiconEntry, yet cannot distinguish two methods that differ only by return type?',
        hint: 'Consider how a caller invokes a method statement when ignoring its return value.',
        explanation:
          'Java resolves overloaded methods strictly by method signature (name + parameter types/arity) at compile time. Because callers are allowed to discard a method’s return value, the compiler could not tell which overload to call if only the return type differed.',
        sampleAnswer:
          'Overload resolution depends only on method name and parameter list (number, order, and types of parameters), not return type, because return values can be ignored at call sites.',
      },
      {
        id: 'u2-12-rq3',
        question:
          'What is the risk of omitting private on a class field like int frequency; in Java?',
        hint: 'Check the visibility of package-private (default) access.',
        explanation:
          'Omitting an access modifier makes the field package-private, meaning every other class in the same package can read and overwrite frequency directly (even setting it to -50), completely bypassing validation logic.',
        sampleAnswer:
          'Any class in the same package could directly mutate frequency to an invalid value like -10, breaking class invariants and making future internal representation changes much harder.',
      },
    ],
    methodology: {
      overview:
        'Implementing a robust Java class proceeds from defining its invariants, declaring private fields, exposing cohesive public methods (with optional overloading), guarding collection boundaries with defensive copies, and implementing toString() for debugging and logging.',
      algorithmSteps: [
        'Identify the linguistic entity’s core state and invariants (e.g., term non-empty lowercase, frequency >= 0).',
        'Declare fields private (and final if immutable after initialization) so callers cannot bypass rules.',
        'Provide public getter/behavior methods using this.field when parameter names match field names.',
        'Overload methods thoughtfully when callers need both a default action and a parameterized variant.',
        'Defend mutable collection fields with Collections.unmodifiableSet/List or fresh copies.',
        'Override toString() with @Override for readable diagnostic and reporting output.',
      ],
      mathRepresentation: {
        formula: '\\text{TF}(w, d) = \\frac{f_{w,d}}{|d|}, \\qquad \\text{TTR}(d) = \\frac{|V_d|}{|d|}',
        explanation:
          'Encapsulated NLP classes turn raw frequency counts into meaningful corpus metrics: Term Frequency measures a word’s share within document d, while Type-Token Ratio captures lexical diversity.',
        variables: [
          { symbol: 'f_{w,d}', meaning: 'Non-negative count of term w recorded in LexiconEntry' },
          { symbol: '|d|', meaning: 'Total token count in the document (guarded for |d| > 0)' },
          { symbol: '|V_d|', meaning: 'Number of unique normalized word types in document d' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Instantiate',
          input: 'new LexiconEntry("  Language ")',
          operation: 'Normalizes input via trim().toLowerCase(), initializes count = 0',
          output: 'LexiconEntry{term="language", count=0}',
        },
        {
          stage: '2. Overload Call #1',
          input: 'entry.recordOccurrence();',
          operation: 'No-arg overload delegates to recordOccurrence(1)',
          output: 'LexiconEntry{term="language", count=1}',
        },
        {
          stage: '3. Overload Call #2',
          input: 'entry.recordOccurrence(4);',
          operation: 'Validates delta > 0, increments private count',
          output: 'LexiconEntry{term="language", count=5}',
        },
        {
          stage: '4. Reject Invalid',
          input: 'entry.recordOccurrence(-2);',
          operation: 'Invariant guard throws IllegalArgumentException',
          output: 'State preserved safely at count=5',
        },
        {
          stage: '5. Compute TF',
          input: 'entry.relativeFrequency(20)',
          operation: 'Computes 5.0 / 20 with divide-by-zero guard',
          output: '0.2500',
        },
      ],
      diagram: {
        title: 'Java Access Modifier Visibility Matrix',
        caption: 'Compile-time access permissions enforced by javac across the four Java visibility levels.',
        type: 'table',
        tableHeaders: ['Modifier', 'Same Class', 'Same Package', 'Subclass (Other Pkg)', 'Other Packages (World)'],
        tableRows: [
          ['public', 'Yes', 'Yes', 'Yes', 'Yes'],
          ['protected', 'Yes', 'Yes', 'Yes (via inheritance)', 'No'],
          ['(default / package-private)', 'Yes', 'Yes', 'No', 'No'],
          ['private', 'Yes', 'No', 'No', 'No'],
        ],
      },
      javaVsPythonNote:
        'Java enforces encapsulation at compile time via explicit access modifiers (private, package-private, protected, public) and restricts each .java file to at most one public top-level class matching its filename. Python has no compiler-enforced private access — it relies on naming conventions (_internal for "please keep private" and __mangled for name mangling), @property decorators instead of getX()/setX() boilerplate, and __str__() instead of @Override toString(). Moreover, Python does NOT support Java-style method overloading by parameter list: defining two def record_occurrence methods in the same Python class silently overwrites the first.',
    },
    realWorldApplications: [
      {
        domain: 'NLP Token & Feature Pipelines',
        application: 'Frameworks like Stanford CoreNLP model CoreLabel and CoreMap classes with strict encapsulation so annotators safely attach lemmas, POS tags, and named-entity labels.',
        impact: 'Lets independent linguistic stages evolve without breaking downstream taggers or parsers.',
      },
      {
        domain: 'Inverted Search Indexes',
        application: 'Lexicon entry classes encapsulate term strings, document frequencies, and offsets while validating non-negative posting counts before writing to disk.',
        impact: 'Prevents index corruption that would otherwise break TF-IDF and BM25 scoring.',
      },
      {
        domain: 'Stopword & Profanity Filtering',
        application: 'Encapsulated filter classes expose case-insensitive match() methods while shielding internal HashSets from accidental runtime modification.',
        impact: 'Guarantees consistent moderation and preprocessing rules across microservices.',
      },
      {
        domain: 'Readability Analytics',
        application: 'Document profile classes wrap token counts, sentence counts, and lexical diversity calculations behind clean reporting methods.',
        impact: 'Allows grading tools and publishing editors to compute standardized readability scores cleanly.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-12-java-implementing-classes.ipynb',
      primaryLanguage: 'java',
      overview:
        'This notebook builds three cohesive NLP domain classes in Java — LexiconEntry, StopwordFilter, and SentenceRecord — demonstrates access modifiers and this disambiguation, and prints an aligned term-frequency report.',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Setup: Install JDK in Google Colab',
          language: 'python',
          code: `# Install OpenJDK inside the Google Colab Linux VM
!apt-get -qq update && apt-get -qq install -y default-jdk
!java -version
!javac -version`,
          explanation:
            'Sets up javac and java inside the Colab environment before writing and compiling the NLP classes.',
          expectedOutput: `openjdk version "11.0.x" (or "17.0.x" / "21.0.x")
javac 11.0.x (or 17.0.x / 21.0.x)`,
        },
        {
          cellNumber: 2,
          title: 'Encapsulated LexiconEntry with Overloaded Methods',
          language: 'java',
          code: `// File: LexiconEntry.java
public class LexiconEntry {
    private String term;
    private int frequency;

    public LexiconEntry(String term) {
        setTerm(term);
        this.frequency = 0;
    }

    public String getTerm() {
        return term;
    }

    public void setTerm(String term) {
        if (term == null || term.trim().isEmpty()) {
            throw new IllegalArgumentException("Term must not be null or blank");
        }
        this.term = term.trim().toLowerCase();
    }

    public int getFrequency() {
        return frequency;
    }

    // Overloaded method #1: default increment of 1
    public void recordOccurrence() {
        recordOccurrence(1);
    }

    // Overloaded method #2: custom positive increment
    public void recordOccurrence(int delta) {
        if (delta <= 0) {
            throw new IllegalArgumentException("Increment delta must be positive: " + delta);
        }
        this.frequency += delta;
    }

    public double relativeFrequency(int totalTokens) {
        if (totalTokens <= 0) {
            return 0.0;
        }
        return (double) frequency / totalTokens;
    }

    @Override
    public String toString() {
        return "LexiconEntry{term='" + term + "', frequency=" + frequency + "}";
    }

    public static void main(String[] args) {
        LexiconEntry entry = new LexiconEntry("  Language ");
        entry.recordOccurrence();
        entry.recordOccurrence(3);
        System.out.println(entry);
        System.out.printf("TF (of 20 tokens): %.4f%n", entry.relativeFrequency(20));
    }
}`,
          explanation:
            'Models a vocabulary word with private fields, validated setters, overloaded recordOccurrence() methods, and an @Override toString() method.',
          expectedOutput: `LexiconEntry{term='language', frequency=4}
TF (of 20 tokens): 0.2000`,
        },
        {
          cellNumber: 3,
          title: 'StopwordFilter with Defensive Collection Exposure',
          language: 'java',
          code: `// File: StopwordFilter.java
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class StopwordFilter {
    private final Set<String> stopwords;

    public StopwordFilter(List<String> words) {
        this.stopwords = new HashSet<>();
        for (String w : words) {
            if (w != null && !w.isBlank()) {
                this.stopwords.add(w.trim().toLowerCase());
            }
        }
    }

    public boolean isStopword(String token) {
        if (token == null) {
            return false;
        }
        return stopwords.contains(token.trim().toLowerCase());
    }

    public List<String> filter(List<String> tokens) {
        List<String> kept = new ArrayList<>();
        for (String tok : tokens) {
            if (tok != null && !tok.isBlank() && !isStopword(tok)) {
                kept.add(tok.trim().toLowerCase());
            }
        }
        return kept;
    }

    // Exposes an unmodifiable view so callers cannot clear/mutate stopwords
    public Set<String> getStopwords() {
        return Collections.unmodifiableSet(stopwords);
    }

    public static void main(String[] args) {
        StopwordFilter sw = new StopwordFilter(List.of("the", "is", "of", "in", "a"));
        List<String> tokens = List.of("The", "study", "of", "NLP", "is", "practical");
        System.out.println("Filtered: " + sw.filter(tokens));
        System.out.println("Read-only size: " + sw.getStopwords().size());
    }
}`,
          explanation:
            'Demonstrates encapsulating a mutable HashSet behind an unmodifiable view while keeping stopword lookup case-insensitive.',
          expectedOutput: `Filtered: [study, nlp, practical]
Read-only size: 5`,
        },
        {
          cellNumber: 4,
          title: 'SentenceRecord: Cohesive NLP Metrics Class',
          language: 'java',
          code: `// File: SentenceRecord.java
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class SentenceRecord {
    private final String rawText;
    private final List<String> tokens;

    public SentenceRecord(String rawText) {
        this.rawText = rawText == null ? "" : rawText.trim();
        String cleaned = this.rawText.toLowerCase().replaceAll("[^a-z0-9\\\\s]", "");
        if (cleaned.isEmpty()) {
            this.tokens = List.of();
        } else {
            this.tokens = Arrays.asList(cleaned.split("\\\\s+"));
        }
    }

    public int tokenCount() {
        return tokens.size();
    }

    public int uniqueTypeCount() {
        Set<String> types = new HashSet<>(tokens);
        return types.size();
    }

    public double typeTokenRatio() {
        if (tokens.isEmpty()) {
            return 0.0;
        }
        return (double) uniqueTypeCount() / tokens.size();
    }

    @Override
    public String toString() {
        return String.format("SentenceRecord{tokens=%d, types=%d, TTR=%.2f}",
                tokenCount(), uniqueTypeCount(), typeTokenRatio());
    }

    public static void main(String[] args) {
        SentenceRecord rec = new SentenceRecord("Clean text makes clean models, and clean features!");
        System.out.println(rec);
    }
}`,
          explanation:
            'Groups tokenization, unique-type counting, and Type-Token Ratio (TTR) inside one cohesive class with zero exposed mutable internals.',
          expectedOutput: `SentenceRecord{tokens=8, types=6, TTR=0.75}`,
        },
        {
          cellNumber: 5,
          title: 'Access Modifiers & this Disambiguation Demo',
          language: 'java',
          code: `// File: AccessModifierDemo.java
class TokenCounter {
    private int count;            // Hidden: only TokenCounter can touch directly
    String label;                 // Package-private: visible inside same package

    TokenCounter(String label) {
        this.label = label;       // 'this.label' refers to field; 'label' to parameter
        this.count = 0;
    }

    public void increment() {
        this.count++;
    }

    public int getCount() {
        return this.count;
    }
}

public class AccessModifierDemo {
    public static void main(String[] args) {
        TokenCounter counter = new TokenCounter("verb");
        counter.increment();
        counter.increment();
        // Package-private field is accessible here (same default package):
        System.out.println("Label: " + counter.label);
        System.out.println("Count via getter: " + counter.getCount());
        // counter.count = -99; // COMPILE ERROR: count has private access in TokenCounter
    }
}`,
          explanation:
            'Illustrates the practical difference between private and package-private access, plus how this resolves field-parameter name shadowing.',
          expectedOutput: `Label: verb
Count via getter: 2`,
        },
        {
          cellNumber: 6,
          title: 'Aligned Console Table: Lexicon & Stopword Report',
          language: 'java',
          code: `// File: LexiconReport.java
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class LexiconReport {
    public static void main(String[] args) {
        List<String> corpus = List.of(
            "the", "model", "learns", "the", "language", "model", "in", "java", "model"
        );
        StopwordFilter sw = new StopwordFilter(List.of("the", "in", "is", "of"));
        Map<String, LexiconEntry> table = new LinkedHashMap<>();

        for (String tok : corpus) {
            LexiconEntry entry = table.computeIfAbsent(tok, LexiconEntry::new);
            entry.recordOccurrence();
        }

        System.out.printf("%-12s | %5s | %8s | %s%n", "Term", "Count", "TF", "Stopword?");
        System.out.println("----------------------------------------------");
        for (LexiconEntry entry : table.values()) {
            System.out.printf("%-12s | %5d | %8.4f | %s%n",
                entry.getTerm(),
                entry.getFrequency(),
                entry.relativeFrequency(corpus.size()),
                sw.isStopword(entry.getTerm()) ? "YES" : "NO");
        }
    }
}`,
          explanation:
            'Combines LexiconEntry and StopwordFilter into a clean Java tabular report showing counts, relative TF, and stopword status. Compile with LexiconEntry.java and StopwordFilter.java.',
          expectedOutput: `Term         | Count |       TF | Stopword?
----------------------------------------------
the          |     2 |   0.2222 | YES
model        |     3 |   0.3333 | NO
learns       |     1 |   0.1111 | NO
language     |     1 |   0.1111 | NO
in           |     1 |   0.1111 | YES
java         |     1 |   0.1111 | NO`,
        },
        {
          cellNumber: 7,
          title: 'Python Contrast: Conventions, @property & No Overloading',
          language: 'python',
          code: `# Python side-by-side comparison (distinct from Java!)
class LexiconEntryPy:
    def __init__(self, term: str):
        self._term = term.strip().lower()  # Single underscore = convention only
        self.__frequency = 0               # Double underscore = name mangling

    @property
    def frequency(self) -> int:
        return self.__frequency

    # Python uses default arguments instead of compile-time method overloading
    def record_occurrence(self, delta: int = 1) -> None:
        if delta <= 0:
            raise ValueError(f"delta must be positive: {delta}")
        self.__frequency += delta

    def __str__(self) -> str:
        return f"LexiconEntryPy(term={self._term!r}, frequency={self.__frequency})"

entry = LexiconEntryPy("  Language ")
entry.record_occurrence()
entry.record_occurrence(3)
print(entry)
print("No hard private lock — _term is still readable:", entry._term)`,
          explanation:
            'Highlights how Python uses naming conventions, @property, __str__, and default arguments in place of Java’s private keyword, getters/setters, @Override toString(), and overloaded methods.',
          expectedOutput: `LexiconEntryPy(term='language', frequency=4)
No hard private lock — _term is still readable: language`,
        },
        {
          cellNumber: 8,
          title: 'Experiment: Extend LexiconEntry with Document Tracking',
          language: 'java',
          code: `// File: ReadabilityClassExperiment.java
public class ReadabilityClassExperiment {
    private final String text;

    public ReadabilityClassExperiment(String text) {
        this.text = text == null ? "" : text.trim();
    }

    public int countWords() {
        if (text.isEmpty()) return 0;
        return text.split("\\\\s+").length;
    }

    // TODO 1: Add countSentences() splitting on [.!?]+
    // TODO 2: Add overloaded averageWordLength() and averageWordLength(boolean ignoreShortWords)
    // TODO 3: Override toString() to print a neat summary card

    public static void main(String[] args) {
        ReadabilityClassExperiment sample =
            new ReadabilityClassExperiment("Java classes keep NLP pipelines modular. Clean code scales!");
        System.out.println("Word count: " + sample.countWords());
    }
}`,
          explanation:
            'Encourages students to practice implementing cohesive methods, overloading, input guards, and toString() overrides inside a single NLP class.',
          expectedOutput: `Word count: 9`,
        },
      ],
    },
    challenge: {
      id: 'u2-12-ch',
      title: 'Encapsulated SentimentWord Class',
      problem:
        'Design a Java class SentimentWord with private fields word (String), polarity (double in [-1.0, +1.0]), and hits (int >= 0). Enforce invariants in setters/methods (throw IllegalArgumentException on blank word, out-of-range polarity, or non-positive hit increments). Provide overloaded recordHit() and recordHit(int count), a weightedScore() method returning polarity * hits, and an @Override toString() summary.',
      input:
        'SentimentWord("excellent", 0.85) with recordHit() and recordHit(4); plus an invalid attempt such as polarity = 1.5.',
      expectedOutput:
        'Valid summary showing normalized word, polarity, total hits = 5, weighted score = 4.25, and an IllegalArgumentException message caught for invalid polarity.',
      constraints: [
        'All fields must be private.',
        'Use this to disambiguate parameters from fields.',
        'Provide compile-time overloading for recordHit().',
        'Must throw IllegalArgumentException for invalid invariants.',
      ],
      hints: [
        'Validate polarity with if (polarity < -1.0 || polarity > 1.0) throw new IllegalArgumentException(...).',
        'Have recordHit() call recordHit(1) to avoid duplicating validation logic.',
        'Use try { ... } catch (IllegalArgumentException e) inside main() to show rejected state.',
      ],
      evaluationCriteria: [
        'Strict private encapsulation with no leaked mutable state.',
        'Accurate invariant enforcement across setters and overloads.',
        'Correct weightedScore() computation and clean toString() override.',
        'Zero compiler warnings or errors on Java 11+.',
      ],
      sampleSolution: `// File: SentimentWord.java
public class SentimentWord {
    private String word;
    private double polarity;
    private int hits;

    public SentimentWord(String word, double polarity) {
        setWord(word);
        setPolarity(polarity);
        this.hits = 0;
    }

    public void setWord(String word) {
        if (word == null || word.trim().isEmpty()) {
            throw new IllegalArgumentException("Word cannot be blank");
        }
        this.word = word.trim().toLowerCase();
    }

    public void setPolarity(double polarity) {
        if (polarity < -1.0 || polarity > 1.0) {
            throw new IllegalArgumentException("Polarity must be in [-1.0, 1.0]: " + polarity);
        }
        this.polarity = polarity;
    }

    public void recordHit() {
        recordHit(1);
    }

    public void recordHit(int count) {
        if (count <= 0) {
            throw new IllegalArgumentException("Hit count must be positive: " + count);
        }
        this.hits += count;
    }

    public double weightedScore() {
        return polarity * hits;
    }

    @Override
    public String toString() {
        return String.format("SentimentWord{word='%s', polarity=%.2f, hits=%d, score=%.2f}",
                word, polarity, hits, weightedScore());
    }

    public static void main(String[] args) {
        SentimentWord pos = new SentimentWord("  Excellent ", 0.85);
        pos.recordHit();
        pos.recordHit(4);
        System.out.println(pos);

        try {
            pos.setPolarity(1.5);
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected invalid polarity: " + e.getMessage());
        }
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'When implementing NLP classes in Java, some developers argue getters and setters add too much boilerplate compared to Python @property or public fields. Under what conditions is strict Java encapsulation worth the extra lines of code?',
      pairGuidance:
        'Compare a quick 30-line classroom regex script with a multi-team hospital NLP service. List two invariants that must never be violated and debate whether Java’s compile-time enforcement helps.',
      sampleResponses: [
        {
          persona: 'Systems Engineer',
          response:
            'In a 10-developer codebase, private fields stop accidental corruption immediately at compile time instead of surfacing hours later as subtle NaN scores in production.',
        },
        {
          persona: 'Prototyping Researcher',
          response:
            'For exploratory Jupyter notebooks, Python’s minimal ceremony speeds up hypothesis testing. Once an NLP prototype becomes a long-lived service, strict Java-style invariants pay off quickly.',
        },
        {
          persona: 'API Maintainer',
          response:
            'Encapsulation also lets you change internal storage — say from ArrayList to HashSet — without forcing every caller to rewrite their code.',
        },
      ],
    },
  },
  {
    id: 'u2-13',
    unitId: 'unit-2',
    order: 13,
    slug: 'object-construction',
    title: 'Object Construction',
    subtitle: 'Constructors, overloading, this() chaining, final fields, copy constructors, and initialization order',
    track: 'java-oop',
    estimatedMinutes: 40,
    coMapping: ['CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Differentiate between Java’s compiler-synthesized default constructor and explicit parameterized constructors.',
      'Design overloaded constructors that delegate cleanly via this(...) constructor chaining without duplicating validation logic.',
      'Use final instance fields (blank finals) to guarantee immutable NLP metadata such as TokenSpan offsets.',
      'Write a copy constructor that performs deep copying of mutable collections like token lists.',
      'Trace Java’s exact object initialization order: static blocks, default values, field/instance initializers, and constructor body.',
    ],
    analogy: {
      title: 'Passport Issuance Desk',
      everydayExample:
        'A passport cannot leave the government office blank — before it is handed to you, officers must stamp the name, date of birth, expiry date, and hologram seal. Some applicants submit a full express packet while others use a standard form that fills in default fields, yet every route runs through the same final validation desk.',
      nlpMapping:
        'A Java constructor is that mandatory issuance step for objects like TokenSpan or TextDocument. Overloaded constructors accept different input forms, chain via this(...) into one canonical constructor so validation runs exactly once, and lock final fields before the reference leaves new.',
      keyTakeaway:
        'A well-written constructor guarantees that no half-built, invalid NLP object can ever exist in memory.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Creating an object with new does more than allocate heap memory: Java executes a strict initialization sequence to ensure every field starts in a known state before your program uses the object. Constructors share the class’s exact name, declare no return type, and can be overloaded to support multiple valid ways of initializing NLP objects such as documents, token spans, and tokenizer configurations.',
      keyPoints: [
        'Java automatically provides a public/package no-arg default constructor ONLY if you write zero explicit constructors in the class.',
        'Constructor chaining with this(...) delegates from convenience constructors to a primary canonical constructor and MUST be the very first statement.',
        'Blank final fields (e.g., private final int start;) must be assigned exactly once before every constructor finishes.',
        'A copy constructor (public TextDocument(TextDocument other)) safely creates an independent object with deep-copied mutable fields.',
        'Instance initialization order is strictly deterministic: zero/null/false defaults -> field initializers & instance initializer blocks in textual order -> constructor body.',
      ],
      terminology: [
        {
          term: 'Constructor Chaining',
          definition: 'Calling one constructor from another inside the same class using this(...), eliminating duplicated initialization logic.',
        },
        {
          term: 'Blank Final Field',
          definition: 'A final instance variable declared without an initial value that must be initialized in every constructor path.',
        },
        {
          term: 'Copy Constructor',
          definition: 'A constructor taking an instance of the same class to produce a fresh independent copy without aliasing mutable lists.',
        },
        {
          term: 'Instance Initializer Block',
          definition: 'An unnamed { ... } block inside a class body that executes before the constructor body on every new instantiation.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Invalid objects (like a TokenSpan with end < start, or a document missing its language code) cause cascading bugs downstream in taggers and feature extractors.',
      realWorldHook:
        'Named Entity Recognition (NER) pipelines store character spans (start, end) pointing into source text. If a span object is constructed with start = 18 and end = 12, substring extraction crashes hours later during batch evaluation — far away from the bug’s origin.',
      careerRelevance:
        'Canonical constructors, immutability with final fields, and defensive copying are foundational patterns in clean Java microservices and concurrent NLP pipelines.',
    },
    problemStatement: {
      statement:
        'Build NLP model classes (TokenSpan, TextDocument, and a deep-copied token container) whose constructors guarantee valid invariants, support flexible overloaded creation via this(...) chaining, lock immutable fields with final, and demonstrate Java’s exact initialization order.',
      inputs:
        'Token character offsets (start, end), document id/text/optional language tags, and existing document instances containing mutable token lists.',
      expectedOutput:
        'Verified immutable TokenSpan objects, overloaded TextDocument instances defaulting to language "en", isolated deep copies where list edits do not leak, and a step-by-step JVM initialization trace.',
      keyChallenges: [
        'Expecting the compiler to keep generating a no-arg constructor after adding a parameterized one.',
        'Forgetting that this(...) must appear strictly as the first statement of a constructor.',
        'Accidentally copying a List reference in a copy constructor instead of creating new ArrayList<>(other.tokens).',
        'Mispredicting whether field initializers run before or after the constructor body.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-13-rq1',
        question:
          'You add public TokenSpan(int start, int end) to TokenSpan, and suddenly code calling new TokenSpan() fails to compile. Why?',
        hint: 'When does javac synthesize the implicit no-argument constructor?',
        explanation:
          'The Java compiler generates a default no-arg constructor only when a class declares NO constructors at all. The moment you write any explicit constructor, you must explicitly add public TokenSpan() { ... } if zero-arg construction still makes sense.',
        sampleAnswer:
          'Adding any explicit constructor suppresses the compiler’s automatic default constructor. You must either pass (start, end) or explicitly define a no-arg constructor that chains via this(0, 0).',
      },
      {
        id: 'u2-13-rq2',
        question:
          'Why does Java require this(...) to be the very first statement inside a constructor body?',
        hint: 'Think about what state the object would be in if code ran before the canonical constructor initialized final fields.',
        explanation:
          'Before your convenience constructor’s body runs logic or reads instance fields, the canonical constructor must finish initializing all fields (including blank final fields) so the object is in a coherent state.',
        sampleAnswer:
          'Java forbids executing statements before this(...) so that the delegated constructor establishes all field initializations and invariants before any extra constructor logic runs.',
      },
      {
        id: 'u2-13-rq3',
        question:
          'If a copy constructor writes this.tokens = other.tokens; instead of this.tokens = new ArrayList<>(other.tokens);, what bug appears?',
        hint: 'Trace what happens when you add a stopword-filtered token to the copy.',
        explanation:
          'Assigning the list reference directly performs a shallow copy, leaving both objects sharing the exact same underlying ArrayList. Mutating one object’s token list silently corrupts the other.',
        sampleAnswer:
          'It creates a shallow copy (aliasing the same ArrayList). Wrapping with new ArrayList<>(other.tokens) creates an independent list copy.',
      },
    ],
    methodology: {
      overview:
        'Effective Java construction funnels all overloaded entry points into a single canonical constructor using this(...), performs defensive copies of mutable inputs, validates invariants immediately, and locks unchanging properties as final.',
      algorithmSteps: [
        'Choose one canonical constructor containing the fullest parameter list and mark unchanging fields final.',
        'Validate all invariants and defensively copy mutable collections inside the canonical constructor.',
        'Add convenience overloaded constructors that supply sensible defaults via this(...).',
        'Provide a copy constructor when callers need isolated duplicates of mutable NLP containers.',
        'Avoid calling overridable methods inside constructors (fields of subclasses may not yet be initialized).',
      ],
      mathRepresentation: {
        formula: '|G_n(T)| = \\max(0,\\; |T| - n + 1), \\qquad \\text{valid}(b, e) \\iff 0 \\le b \\le e',
        explanation:
          'Constructors enforce domain bounds directly at creation time: an N-gram extractor requires order n >= 1, and a TokenSpan requires non-negative ordered character offsets [b, e).',
        variables: [
          { symbol: 'T', meaning: 'Input token sequence of length |T|' },
          { symbol: 'n', meaning: 'N-gram window size enforced in the constructor (n >= 1)' },
          { symbol: 'b, e', meaning: 'Start (inclusive) and end (exclusive) character offsets of TokenSpan' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Allocate',
          input: 'new TextDocument("D2", "Hello world")',
          operation: 'Heap block zero-initialized (null, 0, false)',
          output: 'Unvalidated raw memory slot',
        },
        {
          stage: '2. Chain this(...)',
          input: 'Calls TextDocument("D2", "Hello world", "en")',
          operation: 'Supplies default ISO language code "en"',
          output: 'Enters canonical 3-argument constructor',
        },
        {
          stage: '3. Field Init / Blocks',
          input: 'Field initializers & { ... } blocks',
          operation: 'Executes in textual order before constructor body',
          output: 'Default metadata & trace counters ready',
        },
        {
          stage: '4. Validate & Lock',
          input: 'Assign final docId, rawText, language',
          operation: 'Checks non-null/non-blank invariants',
          output: 'Immutable fields locked permanently',
        },
        {
          stage: '5. Return Ref',
          input: 'Completed object address',
          operation: 'Returns typed reference to caller',
          output: 'Valid TextDocument{id="D2", lang="en"}',
        },
      ],
      diagram: {
        title: 'JVM Object Construction Lifecycle',
        caption: 'Strict execution order whenever new ClassName(...) allocates a Java object (after class loading).',
        type: 'flow',
        nodes: [
          { id: 'c1', label: '1. Heap Allocation', sublabel: 'Fields set to 0 / false / null' },
          { id: 'c2', label: '2. Chained this(...)', sublabel: 'Delegates to canonical constructor', highlight: true },
          { id: 'c3', label: '3. Field & Init Blocks', sublabel: 'Run in top-to-bottom source order' },
          { id: 'c4', label: '4. Constructor Body', sublabel: 'Validate invariants & assign finals', highlight: true },
          { id: 'c5', label: '5. Ready Reference', sublabel: 'Object safe for caller use' },
        ],
      },
      javaVsPythonNote:
        'Java constructors share the class name, declare no return type, are invoked with new, support compile-time overloading by parameter signature, and chain with this(...). Crucially, declaring any constructor cancels the compiler’s implicit no-arg constructor, and blank final fields must be initialized before construction completes. Python splits creation into __new__ (allocation) and __init__ (initialization), permits only ONE __init__ per class (no overloading), and handles alternate creation patterns using default argument values, *args/**kwargs, or @classmethod factories (e.g., TextDocument.from_tokens(...)).',
    },
    realWorldApplications: [
      {
        domain: 'Named Entity Span Annotation',
        application: 'Annotation classes validate character offset bounds [start, end) inside constructors before attaching entity labels such as PERSON or ORG.',
        impact: 'Guarantees zero out-of-bounds substring slices across millions of annotated sentences.',
      },
      {
        domain: 'Tokenizer Configuration Objects',
        application: 'Overloaded constructors let callers create quick default configurations or fully customized rules (lowercasing, punctuation splitting, max length).',
        impact: 'Keeps simple use cases concise while supporting full production tuning.',
      },
      {
        domain: 'Thread-Safe Preprocessing Pipelines',
        application: 'Using final fields initialized inside constructors produces immutable token objects that can be shared safely across worker threads without locks.',
        impact: 'Eliminates race conditions in multi-core corpus indexing.',
      },
      {
        domain: 'Experimental Snapshot Cloning',
        application: 'Copy constructors snapshot a document’s token list before destructive stemming or stopword removal so baseline experiments can compare against untouched tokens.',
        impact: 'Prevents experiment contamination between pipeline branches.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-13-java-object-construction.ipynb',
      primaryLanguage: 'java',
      overview:
        'Demonstrates Java constructors across four NLP classes: immutable TokenSpan, overloaded TextDocument with this(...) chaining, deep copy constructor isolation, and an exact initialization-order trace.',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Setup: Install JDK in Google Colab',
          language: 'python',
          code: `# Install OpenJDK inside the Google Colab Linux VM
!apt-get -qq update && apt-get -qq install -y default-jdk
!java -version
!javac -version`,
          explanation:
            'Installs the OpenJDK toolchain in Colab so every constructor demo can be compiled and executed.',
          expectedOutput: `openjdk version "11.0.x" (or "17.0.x" / "21.0.x")
javac 11.0.x (or 17.0.x / 21.0.x)`,
        },
        {
          cellNumber: 2,
          title: 'TokenSpan: Final Fields & Constructor Invariants',
          language: 'java',
          code: `// File: TokenSpan.java
public class TokenSpan {
    private final int start;
    private final int end;

    // Default constructor delegates via this(...)
    public TokenSpan() {
        this(0, 0);
    }

    // Canonical constructor validates invariants and locks blank final fields
    public TokenSpan(int start, int end) {
        if (start < 0 || end < start) {
            throw new IllegalArgumentException(
                "Invalid span [" + start + ", " + end + ")"
            );
        }
        this.start = start;
        this.end = end;
    }

    public int length() {
        return end - start;
    }

    public String extractFrom(String sentence) {
        return sentence.substring(start, end);
    }

    @Override
    public String toString() {
        return "TokenSpan[" + start + ", " + end + ")";
    }

    public static void main(String[] args) {
        String text = "Java NLP pipeline";
        TokenSpan empty = new TokenSpan();
        TokenSpan word = new TokenSpan(5, 8);
        System.out.println(empty + " length=" + empty.length());
        System.out.println(word + " text='" + word.extractFrom(text) + "'");
    }
}`,
          explanation:
            'Shows blank final fields initialized in the canonical constructor, invariant rejection of negative or inverted offsets, and explicit no-arg constructor chaining via this(0, 0).',
          expectedOutput: `TokenSpan[0, 0] length=0
TokenSpan[5, 8] text='NLP'`,
        },
        {
          cellNumber: 3,
          title: 'Overloaded Constructors & this(...) Chaining',
          language: 'java',
          code: `// File: ConstructedDocument.java
public class ConstructedDocument {
    private final String id;
    private final String text;
    private final String language;

    // Overload 1: only text provided -> chain to Overload 2
    public ConstructedDocument(String text) {
        this("ANON", text);
    }

    // Overload 2: id and text provided -> chain to canonical Overload 3
    public ConstructedDocument(String id, String text) {
        this(id, text, "en");
    }

    // Overload 3 (canonical): single place for validation & initialization
    public ConstructedDocument(String id, String text, String language) {
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("Document id required");
        }
        this.id = id.trim();
        this.text = text == null ? "" : text.trim();
        this.language = (language == null || language.isBlank()) ? "und" : language.trim().toLowerCase();
    }

    @Override
    public String toString() {
        return "Doc{id='" + id + "', lang='" + language + "', text='" + text + "'}";
    }

    public static void main(String[] args) {
        System.out.println(new ConstructedDocument("Corpus sample"));
        System.out.println(new ConstructedDocument("D-10", "Named entity tagging"));
        System.out.println(new ConstructedDocument("D-11", "Namaste Bharat", "HI"));
    }
}`,
          explanation:
            'Funneling three overloaded constructors through one canonical 3-arg constructor keeps validation rules DRY (Don’t Repeat Yourself).',
          expectedOutput: `Doc{id='ANON', lang='en', text='Corpus sample'}
Doc{id='D-10', lang='en', text='Named entity tagging'}
Doc{id='D-11', lang='hi', text='Namaste Bharat'}`,
        },
        {
          cellNumber: 4,
          title: 'Copy Constructor for Deep Copying Token Lists',
          language: 'java',
          code: `// File: CopyConstructorDemo.java
import java.util.ArrayList;
import java.util.List;

public class CopyConstructorDemo {
    private final String label;
    private final List<String> tokens;

    public CopyConstructorDemo(String label, List<String> tokens) {
        this.label = label;
        this.tokens = new ArrayList<>(tokens); // Defensive copy on input
    }

    // Copy constructor: creates a completely independent ArrayList
    public CopyConstructorDemo(CopyConstructorDemo other) {
        this.label = other.label + "-copy";
        this.tokens = new ArrayList<>(other.tokens);
    }

    public void addToken(String token) {
        tokens.add(token);
    }

    @Override
    public String toString() {
        return label + " -> " + tokens;
    }

    public static void main(String[] args) {
        CopyConstructorDemo original = new CopyConstructorDemo("base", List.of("raw", "nlp"));
        CopyConstructorDemo snapshot = new CopyConstructorDemo(original);
        snapshot.addToken("stemmed");

        System.out.println("Original: " + original);
        System.out.println("Snapshot: " + snapshot);
    }
}`,
          explanation:
            'Demonstrates both defensive input copying and a deep copy constructor so modifying snapshot.tokens never mutates original.tokens.',
          expectedOutput: `Original: base -> [raw, nlp]
Snapshot: base-copy -> [raw, nlp, stemmed]`,
        },
        {
          cellNumber: 5,
          title: 'Tracing Exact JVM Initialization Order',
          language: 'java',
          code: `// File: InitOrderDemo.java
public class InitOrderDemo {
    static {
        System.out.println("1. Static initializer block (runs ONCE when class loads)");
    }

    private String stage = logAndReturn("2. Field initializer");

    {
        System.out.println("3. Instance initializer block");
    }

    public InitOrderDemo() {
        this("default");
        System.out.println("5. No-arg constructor body (after this(...) finishes)");
    }

    public InitOrderDemo(String mode) {
        System.out.println("4. Canonical constructor body (mode=" + mode + ", stage=" + stage + ")");
    }

    private static String logAndReturn(String msg) {
        System.out.println(msg);
        return "ready";
    }

    public static void main(String[] args) {
        System.out.println("--- Creating first instance ---");
        new InitOrderDemo();
        System.out.println("--- Creating second instance ---");
        new InitOrderDemo("custom");
    }
}`,
          explanation:
            'Prints the exact order JVM executes static blocks, field initializers, instance initializer blocks, chained constructors, and outer constructor bodies.',
          expectedOutput: `1. Static initializer block (runs ONCE when class loads)
--- Creating first instance ---
2. Field initializer
3. Instance initializer block
4. Canonical constructor body (mode=default, stage=ready)
5. No-arg constructor body (after this(...) finishes)
--- Creating second instance ---
2. Field initializer
3. Instance initializer block
4. Canonical constructor body (mode=custom, stage=ready)`,
        },
        {
          cellNumber: 6,
          title: 'Summary Table of Constructor Signatures',
          language: 'python',
          code: `# Visual summary of the constructor patterns built in Cells 2-5
patterns = [
    ("No-arg default", "new TokenSpan()", "Chains to canonical (0, 0)"),
    ("Overloaded", "new ConstructedDocument(text)", "Supplies default id='ANON', lang='en'"),
    ("Canonical", "new ConstructedDocument(id, text, lang)", "Validates & locks final fields"),
    ("Copy constructor", "new CopyConstructorDemo(other)", "Deep-copies mutable ArrayList"),
]

print(f"{'Pattern':<18} | {'Call Syntax':<40} | Role")
print("-" * 96)
for name, call, role in patterns:
    print(f"{name:<18} | {call:<40} | {role}")`,
          explanation:
            'Organizes the four constructor patterns demonstrated in Java into a quick-reference comparison table.',
          expectedOutput: `Pattern            | Call Syntax                              | Role
------------------------------------------------------------------------------------------------
No-arg default     | new TokenSpan()                          | Chains to canonical (0, 0)
Overloaded         | new ConstructedDocument(text)            | Supplies default id='ANON', lang='en'
Canonical          | new ConstructedDocument(id, text, lang)  | Validates & locks final fields
Copy constructor   | new CopyConstructorDemo(other)           | Deep-copies mutable ArrayList`,
        },
        {
          cellNumber: 7,
          title: 'Python Contrast: __init__ Defaults & @classmethod Factories',
          language: 'python',
          code: `# Python side-by-side comparison (distinct from Java constructor overloading!)
class ConstructedDocPy:
    def __init__(self, doc_id: str = "ANON", text: str = "", language: str = "en"):
        self.doc_id = doc_id
        self.text = text.strip()
        self.language = language.lower()

    @classmethod
    def from_copy(cls, other: "ConstructedDocPy") -> "ConstructedDocPy":
        # Python alternate constructor convention instead of Java copy constructor
        return cls(f"{other.doc_id}-copy", other.text, other.language)

    def __repr__(self) -> str:
        return f"Doc(id={self.doc_id!r}, lang={self.language!r}, text={self.text!r})"

d1 = ConstructedDocPy(text="Corpus sample")
d2 = ConstructedDocPy("D-11", "Namaste Bharat", "HI")
d3 = ConstructedDocPy.from_copy(d2)
print(d1)
print(d2)
print(d3)`,
          explanation:
            'Contrasts Java’s overloaded constructors and this(...) chaining directly with Python’s single __init__ + default arguments + @classmethod alternate constructors.',
          expectedOutput: `Doc(id='ANON', lang='en', text='Corpus sample')
Doc(id='D-11', lang='hi', text='Namaste Bharat')
Doc(id='D-11-copy', lang='hi', text='Namaste Bharat')`,
        },
        {
          cellNumber: 8,
          title: 'Experiment: TokenizerConfig Constructor Chaining',
          language: 'java',
          code: `// File: TokenizerConfigExperiment.java
public class TokenizerConfigExperiment {
    private final boolean lowercase;
    private final boolean stripPunctuation;
    private final int minLength;

    // TODO 1: Add a no-arg constructor chaining to (true, true, 1)
    // TODO 2: Add a 1-arg constructor (int minLength) chaining to canonical constructor
    public TokenizerConfigExperiment(boolean lowercase, boolean stripPunctuation, int minLength) {
        if (minLength < 1) {
            throw new IllegalArgumentException("minLength must be >= 1");
        }
        this.lowercase = lowercase;
        this.stripPunctuation = stripPunctuation;
        this.minLength = minLength;
    }

    @Override
    public String toString() {
        return "Config{lower=" + lowercase + ", stripPunct=" + stripPunctuation + ", minLen=" + minLength + "}";
    }

    public static void main(String[] args) {
        TokenizerConfigExperiment cfg = new TokenizerConfigExperiment(true, false, 2);
        System.out.println(cfg);
    }
}`,
          explanation:
            'Prompts students to implement overloaded constructors using this(...) and test what happens when passing minLength = 0.',
          expectedOutput: `Config{lower=true, stripPunct=false, minLen=2}`,
        },
      ],
    },
    challenge: {
      id: 'u2-13-ch',
      title: 'Immutable Ngram Class with Chained Constructors',
      problem:
        'Implement a Java class Ngram storing final fields List<String> tokens (unmodifiable defensive copy) and int order (must equal tokens.size() and be >= 1). Provide three constructors: (1) Ngram(String unigram) chaining to (2) Ngram(List<String> tokens), plus (3) a copy constructor Ngram(Ngram other). Reject null/empty token lists or blank words with IllegalArgumentException.',
      input:
        'Single word "nlp", list ["natural", "language", "processing"], mutable external list mutated after construction, and copy of an Ngram.',
      expectedOutput:
        'Prints 1-gram, 3-gram (unchanged even after caller mutates original input list), copied Ngram, and caught exception for an empty token list.',
      constraints: [
        'All fields must be private final.',
        'Caller mutating the source List after construction must NOT alter the Ngram.',
        'Chain convenience constructors using this(...).',
        'No external libraries; pure Java 11+.',
      ],
      hints: [
        'Use List.copyOf(cleanedList) or Collections.unmodifiableList(new ArrayList<>(cleanedList)) to lock the internal list.',
        'Have Ngram(String unigram) call this(List.of(unigram)).',
        'Have the copy constructor delegate with this(other.tokens).',
      ],
      evaluationCriteria: [
        'Immutability via final fields and unmodifiable defensive copies.',
        'Proper this(...) constructor chaining across all constructors.',
        'Invariant enforcement rejecting null, empty, or blank tokens.',
        'Clean demonstration proving external mutation isolation.',
      ],
      sampleSolution: `// File: Ngram.java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Ngram {
    private final List<String> tokens;
    private final int order;

    public Ngram(String unigram) {
        this(unigram == null ? List.of() : List.of(unigram));
    }

    public Ngram(Ngram other) {
        this(other == null ? List.of() : other.tokens);
    }

    public Ngram(List<String> rawTokens) {
        if (rawTokens == null || rawTokens.isEmpty()) {
            throw new IllegalArgumentException("Ngram requires at least 1 token");
        }
        List<String> cleaned = new ArrayList<>();
        for (String t : rawTokens) {
            if (t == null || t.isBlank()) {
                throw new IllegalArgumentException("Ngram tokens cannot be null or blank");
            }
            cleaned.add(t.trim().toLowerCase());
        }
        this.tokens = Collections.unmodifiableList(cleaned);
        this.order = this.tokens.size();
    }

    public int getOrder() {
        return order;
    }

    @Override
    public String toString() {
        return order + "-gram(" + String.join(" ", tokens) + ")";
    }

    public static void main(String[] args) {
        Ngram uni = new Ngram("  NLP ");
        List<String> mutable = new ArrayList<>(List.of("Natural", "Language", "Processing"));
        Ngram tri = new Ngram(mutable);
        mutable.add("Tampered");
        Ngram copy = new Ngram(tri);

        System.out.println(uni);
        System.out.println(tri);
        System.out.println("Copy: " + copy);

        try {
            new Ngram(List.of());
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected empty ngram: " + e.getMessage());
        }
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Why do experienced Java engineers prefer failing loudly inside a constructor (throwing IllegalArgumentException) rather than silently fixing bad arguments like negative TokenSpan offsets?',
      pairGuidance:
        'Discuss both perspectives: a library author validating inputs strictly vs. an application ingesting messy scraped web text. Decide which layer should clean bad text and which layer should reject invalid invariants.',
      sampleResponses: [
        {
          persona: 'Library Author',
          response:
            'If TokenSpan(-5, 3) silently clamps -5 to 0, it silently points at the wrong word in the document! Failing loudly in the constructor surfaces the upstream tokenizer bug immediately.',
        },
        {
          persona: 'Web-Scraping Engineer',
          response:
            'Dirty HTML should be sanitized at the ingestion boundary, not deep inside mathematical or model classes. Once data becomes a domain object like Ngram, invariants should be strict.',
        },
        {
          persona: 'Debugging Lead',
          response:
            'Stack traces from constructor guards point directly to the bad call site, saving hours compared to tracking down corrupt metrics generated later in evaluation.',
        },
      ],
    },
  },
  {
    id: 'u2-14',
    unitId: 'unit-2',
    order: 14,
    slug: 'static-variables-and-methods',
    title: 'Static Variables and Methods',
    subtitle: 'Class-level shared state, constants, utility methods, static initializers, and factory methods',
    track: 'java-oop',
    estimatedMinutes: 40,
    coMapping: ['CO2', 'CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Distinguish class-level static fields (one shared copy per class) from instance fields (one copy per object).',
      'Design stateless NLP utility classes with private constructors, public static methods, and public static final constants.',
      'Explain why static methods have no this reference and cannot directly access non-static instance members.',
      'Use static initializer blocks and static factory methods safely for one-time stopword loading and token creation.',
      'Diagnose subtle test-isolation bugs caused by mutable static global counters in NLP pipelines.',
    ],
    analogy: {
      title: 'Shared Classroom Whiteboard vs. Student Notebooks',
      everydayExample:
        'Every student in an NLP lecture has their own notebook for personal answers (instance fields). Meanwhile, the classroom shares exactly one whiteboard at the front (static field) tracking the total number of essays submitted so far and displaying the permanent course code.',
      nlpMapping:
        'Each TextDocument object owns its own docId and word list, while CorpusStats holds static counters (totalDocs, totalTokens) shared across the whole JVM class and static constants (DEFAULT_ENCODING, PUNCT_REGEX) that never change.',
      keyTakeaway:
        'Use static for class-wide constants and stateless helpers — but be cautious with mutable static counters, because every test and thread shares the same whiteboard.',
    },
    relatedPracticals: ['experiment-01'],
    background: {
      summary:
        'Most fields and methods belong to individual objects, but some facts and helpers belong to the class as a whole — such as Math.sqrt(), Collections.sort(), a shared regex constant, or a corpus-wide counter. Java’s static keyword attaches a field, method, or initializer block to the class definition itself rather than to any instance. That is also why Java’s program entry point, public static void main(String[] args), is static: the JVM must invoke it before any object exists.',
      keyPoints: [
        'A static field exists once per loaded class, regardless of whether 0, 1, or 1,000,000 instances are created.',
        'Always reference static members through the class name (CorpusStats.getTotalTokens()), never through an object variable, to keep code crystal clear.',
        'A static method has no this reference, so accessing an instance field directly inside it triggers a compile-time error.',
        'public static final defines class-level constants; naming follows UPPER_SNAKE_CASE by convention.',
        'Stateless utility classes (like TextNormalizer) declare a private constructor to prevent pointless new TextNormalizer() calls.',
      ],
      terminology: [
        {
          term: 'Static Field',
          definition: 'A class-level variable stored once in class metadata memory and shared by all instances.',
        },
        {
          term: 'Utility Class',
          definition: 'A stateless class containing only static methods and constants, usually with a private constructor.',
        },
        {
          term: 'Static Initializer Block',
          definition: 'A static { ... } block executed once automatically when the JVM first loads the class.',
        },
        {
          term: 'Static Factory Method',
          definition: 'A named static method (e.g., Token.normalized(raw)) that creates and returns an instance with clearer semantics than new.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Every Java developer encounters static immediately on line 1 (main) and relies on it for text-cleaning helpers, shared regex patterns, and constants. Misusing mutable static state is also one of the top causes of flaky unit tests and concurrency bugs.',
      realWorldHook:
        'Compiling a regular expression pattern once into a private static final Pattern field makes a Java tokenizer dramatically faster than recompiling the regex inside every tokenize() call across millions of tweets.',
      careerRelevance:
        'Senior Java engineers evaluate whether candidates know when static belongs (immutable constants, pure functions, factories) versus when dependency-injected instances are safer (stateful counters, multi-corpus services).',
    },
    problemStatement: {
      statement:
        'Implement shared corpus statistics (CorpusStats), a stateless TextNormalizer utility class with precompiled static final regex constants, one-time stopword loading via a static initializer block, and a static factory method — while illustrating mutable static state pitfalls.',
      inputs:
        'Multiple noisy documents with punctuation, mixed case, and extra spaces.',
      expectedOutput:
        'Per-document instance metrics alongside shared global static aggregates (total documents, total tokens, mean document length) plus a clear reset-vs-leak experiment.',
      keyChallenges: [
        'Trying to reference instance fields directly from inside static methods (including main).',
        'Forgetting to make utility class constructors private.',
        'Using mutable static counters across two independent corpus runs without resetting them.',
        'Confusing static final reference immutability (cannot reassign the Set variable) with collection contents immutability (Set.of or unmodifiableSet).',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-14-rq1',
        question:
          'Why does private static final Set<String> STOPWORDS = new HashSet<>(); still allow STOPWORDS.add("the") elsewhere in the class?',
        hint: 'Think about what final locks for a reference variable versus the heap object it points to.',
        explanation:
          'final prevents reassigning the STOPWORDS reference variable to point at a different Set object. It does NOT freeze the contents inside a mutable HashSet. To make the contents immutable too, wrap it with Collections.unmodifiableSet(...) or use Set.of(...).',
        sampleAnswer:
          'final locks the reference address, not the internal state of a mutable HashSet. Use Set.of(...) or Collections.unmodifiableSet(...) so neither the reference nor its entries can change.',
      },
      {
        id: 'u2-14-rq2',
        question:
          'Why must public static void main(String[] args) be declared static in Java?',
        hint: 'What exists at the exact moment the JVM launches java CorpusStats?',
        explanation:
          'When you run java CorpusStats, zero CorpusStats objects exist yet on the heap. Declaring main as static lets the JVM call the entry point directly on the class without knowing how to construct an instance first.',
        sampleAnswer:
          'Because no instance of the class exists when the program launches, the JVM invokes main() directly through the class itself.',
      },
      {
        id: 'u2-14-rq3',
        question:
          'Suppose Test A processes 5 documents and Test B runs right after inside the same JVM to test a 2-document corpus. What bug happens if totalDocs is a mutable static int?',
        hint: 'How many copies of a static variable exist inside one JVM class loader?',
        explanation:
          'Because totalDocs persists across the entire JVM run, Test B starts at 5 instead of 0 and reports 7 documents! Mutable static state breaks test isolation unless reset or replaced by an instance of CorpusStats.',
        sampleAnswer:
          'Test B inherits Test A’s leftover count of 5 and reports 7 instead of 2. Encapsulating counters inside an instance object (or calling reset()) prevents cross-test leakage.',
      },
    ],
    methodology: {
      overview:
        'Apply static selectively: put immutable constants and pure stateless transformations on the class for zero-allocation convenience, initialize expensive shared resources once in static blocks, and reserve instance fields for data that varies per document or per independent corpus run.',
      algorithmSteps: [
        'Classify each member as per-object (instance) or shared across the class (static).',
        'Mark compile-time/shared constants as public static final (or private static final for internal compiled Patterns).',
        'Build pure helper methods (normalize, stripPunctuation) as static inside a utility class with a private constructor.',
        'Use a static { ... } block when a shared lookup table needs multi-step one-time initialization.',
        'Prefer instance-scoped accumulators over mutable static counters whenever multiple corpora or tests coexist.',
      ],
      mathRepresentation: {
        formula: '\\bar{L} = \\frac{1}{D}\\sum_{i=1}^{D} |d_i|, \\qquad \\text{Global TTR} = \\frac{|V_{\\text{global}}|}{\\sum_{i=1}^{D} |d_i|}',
        explanation:
          'A CorpusStats class tracks document count D, cumulative token count, and unique vocabulary size across all documents registered in the corpus to compute mean document length and global Type-Token Ratio.',
        variables: [
          { symbol: 'D', meaning: 'Total documents registered (static counter in demo)' },
          { symbol: '|d_i|', meaning: 'Token count of the i-th individual document instance' },
          { symbol: '|V_{\\text{global}}|', meaning: 'Number of distinct normalized token types across the corpus' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Class Load',
          input: 'First reference to CorpusStats / StaticBlockDemo',
          operation: 'JVM allocates single Class Area slot & runs static { ... }',
          output: 'totalDocs=0, STOPWORDS loaded once',
        },
        {
          stage: '2. Normalize Helper',
          input: 'TextNormalizer.clean("  Hello, NLP!  ")',
          operation: 'Invokes static method using static final Pattern (no new object)',
          output: '"hello nlp"',
        },
        {
          stage: '3. Instance #1',
          input: 'new CorpusStats("D1", "hello nlp world")',
          operation: 'Sets instance fields; increments shared static counters',
          output: 'totalDocs=1, totalTokens=3',
        },
        {
          stage: '4. Instance #2',
          input: 'new CorpusStats("D2", "java nlp rocks")',
          operation: 'Sets own instance fields; updates same shared counters',
          output: 'totalDocs=2, totalTokens=6, meanLen=3.0',
        },
        {
          stage: '5. Static Summary',
          input: 'CorpusStats.meanLength()',
          operation: 'Divides totalTokens by totalDocs via class name',
          output: '3.00 tokens/doc',
        },
      ],
      diagram: {
        title: 'Class Area (Shared Static) vs. Heap (Instances)',
        caption: 'All document instances share exactly one copy of static fields and constants stored in the class metadata area.',
        type: 'architecture',
        nodes: [
          { id: 's1', label: 'Class: CorpusStats', sublabel: 'static totalDocs=2 | static totalTokens=6', highlight: true },
          { id: 's2', label: 'Heap Instance d1', sublabel: 'id="D1", tokenCount=3' },
          { id: 's3', label: 'Heap Instance d2', sublabel: 'id="D2", tokenCount=3' },
          { id: 's4', label: 'Class: TextNormalizer', sublabel: 'static final Pattern | private ctor', highlight: true },
        ],
      },
      javaVsPythonNote:
        'Java attaches static fields and methods strictly to the class (called as ClassName.method()) and enforces at compile time that static methods have no this reference and cannot directly touch instance variables. Constants use static final. Python has no static keyword: pure helpers are commonly module-level functions, class attributes can be silently shadowed on an instance if you write self.count = 5, @staticmethod takes neither self nor cls, @classmethod receives cls (ideal for subclass-aware factories), and UPPER_CASE constants are purely a convention with no final enforcement.',
    },
    realWorldApplications: [
      {
        domain: 'High-Speed Regex Tokenization',
        application: 'Compiling token/URL/email patterns into private static final Pattern fields avoids repeated automaton compilation across millions of sentences.',
        impact: 'Often cuts preprocessing CPU time significantly in log and web-text ingestion.',
      },
      {
        domain: 'Standard Text Utility Libraries',
        application: 'Apache Commons StringUtils and Java’s own Character.isLetterOrDigit() expose stateless static helpers with private constructors.',
        impact: 'Zero-allocation, readable calls across every NLP service module.',
      },
      {
        domain: 'Immutable Stopword & Encoding Constants',
        application: 'StandardCharsets.UTF_8 and shared unmodifiable stopword sets loaded once prevent duplicated memory across thousands of worker objects.',
        impact: 'Keeps heap footprint low and guarantees uniform character decoding.',
      },
      {
        domain: 'Readable Factory Methods',
        application: 'Static factories like Token.normalized(raw) or Optional.of(val) communicate intent more clearly than overloaded constructors.',
        impact: 'Improves API readability and enables caching of common tokens.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-14-java-static-members.ipynb',
      primaryLanguage: 'java',
      overview:
        'Covers class-level CorpusStats counters, a stateless TextNormalizer utility class with precompiled Pattern constants, one-time static initializer loading, a static factory method, and the mutable static-state leakage trap.',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Setup: Install JDK in Google Colab',
          language: 'python',
          code: `# Install OpenJDK inside the Google Colab Linux VM
!apt-get -qq update && apt-get -qq install -y default-jdk
!java -version
!javac -version`,
          explanation:
            'Installs OpenJDK on the Colab VM for compiling and running the static member examples.',
          expectedOutput: `openjdk version "11.0.x" (or "17.0.x" / "21.0.x")
javac 11.0.x (or 17.0.x / 21.0.x)`,
        },
        {
          cellNumber: 2,
          title: 'CorpusStats: Shared Static Counters vs. Instance State',
          language: 'java',
          code: `// File: CorpusStats.java
public class CorpusStats {
    // Shared across ALL instances (one copy per class)
    private static int totalDocuments = 0;
    private static int totalTokens = 0;

    // Separate per object instance
    private final String docId;
    private final int docTokenCount;

    public CorpusStats(String docId, String text) {
        this.docId = docId;
        String trimmed = text == null ? "" : text.trim();
        this.docTokenCount = trimmed.isEmpty() ? 0 : trimmed.split("\\\\s+").length;
        totalDocuments++;
        totalTokens += this.docTokenCount;
    }

    public String getDocId() {
        return docId;
    }

    public int getDocTokenCount() {
        return docTokenCount;
    }

    public static int getTotalDocuments() {
        return totalDocuments;
    }

    public static int getTotalTokens() {
        return totalTokens;
    }

    public static double meanDocumentLength() {
        return totalDocuments == 0 ? 0.0 : (double) totalTokens / totalDocuments;
    }

    public static void reset() {
        totalDocuments = 0;
        totalTokens = 0;
    }

    public static void main(String[] args) {
        CorpusStats d1 = new CorpusStats("D1", "Natural language processing");
        CorpusStats d2 = new CorpusStats("D2", "Java static members share state");
        System.out.println(d1.getDocId() + " tokens: " + d1.getDocTokenCount());
        System.out.println(d2.getDocId() + " tokens: " + d2.getDocTokenCount());
        System.out.println("Global docs   : " + CorpusStats.getTotalDocuments());
        System.out.println("Global tokens : " + CorpusStats.getTotalTokens());
        System.out.printf("Mean doc len  : %.2f%n", CorpusStats.meanDocumentLength());
    }
}`,
          explanation:
            'Tracks each document’s own token count as an instance field while aggregating corpus totals inside shared static variables accessed via the class name.',
          expectedOutput: `D1 tokens: 3
D2 tokens: 5
Global docs   : 2
Global tokens : 8
Mean doc len  : 4.00`,
        },
        {
          cellNumber: 3,
          title: 'TextNormalizer: Stateless Utility Class & Constants',
          language: 'java',
          code: `// File: TextNormalizer.java
import java.util.regex.Pattern;

public final class TextNormalizer {
    // Public constant & precompiled private regex patterns
    public static final String DEFAULT_LANG = "en";
    private static final Pattern NON_ALNUM = Pattern.compile("[^a-z0-9\\\\s]");
    private static final Pattern MULTI_SPACE = Pattern.compile("\\\\s+");

    // Private constructor blocks accidental instantiation
    private TextNormalizer() {
        throw new AssertionError("Utility class — do not instantiate");
    }

    public static String clean(String raw) {
        if (raw == null) {
            return "";
        }
        String lower = raw.toLowerCase();
        String noPunct = NON_ALNUM.matcher(lower).replaceAll(" ");
        return MULTI_SPACE.matcher(noPunct).replaceAll(" ").trim();
    }

    public static int countTokens(String raw) {
        String cleaned = clean(raw);
        return cleaned.isEmpty() ? 0 : cleaned.split(" ").length;
    }

    public static void main(String[] args) {
        String messy = "  Hello,   NLP-2026!!  Static   helpers rock. ";
        System.out.println("Lang   : " + TextNormalizer.DEFAULT_LANG);
        System.out.println("Cleaned: '" + TextNormalizer.clean(messy) + "'");
        System.out.println("Tokens : " + TextNormalizer.countTokens(messy));
    }
}`,
          explanation:
            'Shows canonical Java utility-class design: final class, private constructor, static final compiled Pattern constants, and pure static methods.',
          expectedOutput: `Lang   : en
Cleaned: 'hello nlp 2026 static helpers rock'
Tokens : 6`,
        },
        {
          cellNumber: 4,
          title: 'Static Initializer Block for One-Time Resource Loading',
          language: 'java',
          code: `// File: StaticBlockDemo.java
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

public class StaticBlockDemo {
    private static final Set<String> STOPWORDS;

    static {
        System.out.println("[static block] Loading shared stopword lexicon once...");
        Set<String> temp = new HashSet<>();
        Collections.addAll(temp, "a", "an", "the", "is", "are", "of", "in", "to");
        STOPWORDS = Collections.unmodifiableSet(temp);
    }

    public static boolean isStopword(String word) {
        return word != null && STOPWORDS.contains(word.trim().toLowerCase());
    }

    public static int lexiconSize() {
        return STOPWORDS.size();
    }

    public static void main(String[] args) {
        System.out.println("Size: " + StaticBlockDemo.lexiconSize());
        System.out.println("isStopword('The'): " + StaticBlockDemo.isStopword("The"));
        System.out.println("isStopword('NLP'): " + StaticBlockDemo.isStopword("NLP"));
    }
}`,
          explanation:
            'Loads and freezes an unmodifiable stopword set exactly once when the class is first initialized by the JVM.',
          expectedOutput: `[static block] Loading shared stopword lexicon once...
Size: 8
isStopword('The'): true
isStopword('NLP'): false`,
        },
        {
          cellNumber: 5,
          title: 'Static Factory Method & No-this Rule',
          language: 'java',
          code: `// File: StaticFactoryDemo.java
public class StaticFactoryDemo {
    private final String text;
    private final boolean normalized;

    private StaticFactoryDemo(String text, boolean normalized) {
        this.text = text;
        this.normalized = normalized;
    }

    // Named static factory makes creation intent crystal clear
    public static StaticFactoryDemo raw(String text) {
        return new StaticFactoryDemo(text, false);
    }

    public static StaticFactoryDemo normalized(String text) {
        String clean = text == null ? "" : text.trim().toLowerCase();
        return new StaticFactoryDemo(clean, true);
    }

    public static void printRuleNote() {
        // System.out.println(this.text); // COMPILE ERROR: non-static variable cannot be referenced from a static context
        System.out.println("Static methods have no 'this' reference.");
    }

    @Override
    public String toString() {
        return "Token{text='" + text + "', normalized=" + normalized + "}";
    }

    public static void main(String[] args) {
        StaticFactoryDemo t1 = StaticFactoryDemo.raw("  NLP ");
        StaticFactoryDemo t2 = StaticFactoryDemo.normalized("  NLP ");
        System.out.println(t1);
        System.out.println(t2);
        StaticFactoryDemo.printRuleNote();
    }
}`,
          explanation:
            'Contrasts clear static factory methods (raw vs normalized) and highlights the compile-time rule forbidding static methods from referencing instance fields via this.',
          expectedOutput: `Token{text='  NLP ', normalized=false}
Token{text='nlp', normalized=true}
Static methods have no 'this' reference.`,
        },
        {
          cellNumber: 6,
          title: 'Formatted Corpus Summary Table',
          language: 'java',
          code: `// File: CorpusSummaryTable.java
public class CorpusSummaryTable {
    public static void main(String[] args) {
        CorpusStats.reset();
        CorpusStats[] docs = {
            new CorpusStats("NEWS-1", TextNormalizer.clean("AI boosts medical text search!")),
            new CorpusStats("NEWS-2", TextNormalizer.clean("Java & Python power modern NLP pipelines.")),
            new CorpusStats("NEWS-3", TextNormalizer.clean("Static utilities avoid extra allocations."))
        };

        System.out.printf("%-8s | %10s%n", "Doc ID", "Tokens");
        System.out.println("----------------------");
        for (CorpusStats d : docs) {
            System.out.printf("%-8s | %10d%n", d.getDocId(), d.getDocTokenCount());
        }
        System.out.println("----------------------");
        System.out.printf("TOTAL    | %10d (across %d docs, mean=%.2f)%n",
            CorpusStats.getTotalTokens(),
            CorpusStats.getTotalDocuments(),
            CorpusStats.meanDocumentLength());
    }
}`,
          explanation:
            'Combines CorpusStats and TextNormalizer into a neat tabular corpus report. Compile alongside CorpusStats.java and TextNormalizer.java.',
          expectedOutput: `Doc ID   |     Tokens
----------------------
NEWS-1   |          5
NEWS-2   |          6
NEWS-3   |          5
----------------------
TOTAL    |         16 (across 3 docs, mean=5.33)`,
        },
        {
          cellNumber: 7,
          title: 'Python Contrast: Class Attributes, @staticmethod & @classmethod',
          language: 'python',
          code: `# Python side-by-side comparison (distinct from Java static!)
class CorpusStatsPy:
    total_docs = 0   # Class attribute

    def __init__(self, doc_id: str, text: str):
        self.doc_id = doc_id
        self.tokens = len(text.split())
        CorpusStatsPy.total_docs += 1

    @staticmethod
    def clean(raw: str) -> str:      # No self, no cls
        return " ".join(raw.lower().split())

    @classmethod
    def summary(cls) -> str:         # Receives cls (supports subclassing!)
        return f"{cls.__name__}: {cls.total_docs} docs"

a = CorpusStatsPy("D1", CorpusStatsPy.clean("  Hello   NLP "))
b = CorpusStatsPy("D2", "Static vs classmethod")
print(CorpusStatsPy.summary())

# Pitfall: assigning via self shadows the class attribute on instance 'a' only!
a.total_docs = 999
print("a.total_docs:", a.total_docs, "| CorpusStatsPy.total_docs:", CorpusStatsPy.total_docs)`,
          explanation:
            'Shows how Python splits static behavior into module functions, @staticmethod, and @classmethod, and exposes the classic instance-attribute shadowing pitfall that Java prevents.',
          expectedOutput: `CorpusStatsPy: 2 docs
a.total_docs: 999 | CorpusStatsPy.total_docs: 2`,
        },
        {
          cellNumber: 8,
          title: 'Experiment: Diagnose Mutable Static State Leakage',
          language: 'java',
          code: `// File: StaticResetExperiment.java
public class StaticResetExperiment {
    public static void main(String[] args) {
        // Run 1: Corpus A (2 docs)
        CorpusStats.reset();
        new CorpusStats("A1", "first batch one");
        new CorpusStats("A2", "first batch two");
        System.out.println("After Corpus A -> docs=" + CorpusStats.getTotalDocuments());

        // TODO: Comment out reset() below and run again to observe leaked state!
        // CorpusStats.reset();
        new CorpusStats("B1", "second batch");
        System.out.println("After Corpus B (no reset!) -> docs=" + CorpusStats.getTotalDocuments());
    }
}`,
          explanation:
            'Lets students witness why mutable static counters leak between independent runs and discuss refactoring counters into an instance-based CorpusTracker class.',
          expectedOutput: `After Corpus A -> docs=2
After Corpus B (no reset!) -> docs=3`,
        },
      ],
    },
    challenge: {
      id: 'u2-14-ch',
      title: 'Auto-Incrementing DocumentIdGenerator & Pure TextStats Helper',
      problem:
        'Create two Java classes: (1) DocumentIdGenerator using a static counter to issue sequential IDs ("DOC-0001", "DOC-0002", ...) with a static resetCounter() method; and (2) a final utility class TextStats with a private constructor and pure static methods charCountWithoutSpaces(String), lexicalDensity(String[] tokens, Set<String> stopwords), and a public static final String VERSION = "1.0".',
      input:
        'Three generated document IDs, plus sample token array ["the", "quick", "nlp", "engine", "is", "fast"] and stopword set {"the", "is"}.',
      expectedOutput:
        'Sequential IDs DOC-0001..DOC-0003, non-space character count, and lexical density = 0.6667 (4 content words / 6 tokens).',
      constraints: [
        'TextStats must have a private constructor and be declared final.',
        'All TextStats methods must be stateless and static.',
        'Format document IDs with zero-padded 4 digits using String.format("DOC-%04d", ...).',
        'Handle null/empty arrays safely (return 0.0).',
      ],
      hints: [
        'Increment the static nextId counter inside nextId() before or after formatting consistently.',
        'Lexical density = contentTokens / totalTokens.',
        'Compile-time check: ensure TextStats methods never reference any instance field.',
      ],
      evaluationCriteria: [
        'Correct static counter state and reset behavior.',
        'Proper utility-class pattern (final class + private constructor).',
        'Accurate lexical density computation with null/empty guards.',
        'Clean console formatting matching expected output.',
      ],
      sampleSolution: `// File: StaticChallengeDemo.java
import java.util.Set;

class DocumentIdGenerator {
    private static int counter = 0;

    private DocumentIdGenerator() {}

    public static String nextId() {
        counter++;
        return String.format("DOC-%04d", counter);
    }

    public static void resetCounter() {
        counter = 0;
    }
}

final class TextStats {
    public static final String VERSION = "1.0";

    private TextStats() {
        throw new AssertionError("No instances");
    }

    public static int charCountWithoutSpaces(String text) {
        if (text == null) return 0;
        return text.replaceAll("\\\\s+", "").length();
    }

    public static double lexicalDensity(String[] tokens, Set<String> stopwords) {
        if (tokens == null || tokens.length == 0) return 0.0;
        int content = 0;
        for (String tok : tokens) {
            if (tok != null && !tok.isBlank()) {
                String norm = tok.trim().toLowerCase();
                if (stopwords == null || !stopwords.contains(norm)) {
                    content++;
                }
            }
        }
        return (double) content / tokens.length;
    }
}

public class StaticChallengeDemo {
    public static void main(String[] args) {
        System.out.println(DocumentIdGenerator.nextId());
        System.out.println(DocumentIdGenerator.nextId());
        System.out.println(DocumentIdGenerator.nextId());
        System.out.println("TextStats v" + TextStats.VERSION);
        System.out.println("Chars (no spaces): " + TextStats.charCountWithoutSpaces("Java NLP lab"));
        String[] tokens = {"the", "quick", "nlp", "engine", "is", "fast"};
        System.out.printf("Lexical density  : %.4f%n",
            TextStats.lexicalDensity(tokens, Set.of("the", "is")));
    }
}`,
      language: 'java',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'A teammate proposes making every tokenizer, stopword filter, and corpus counter static so any file can call them without creating objects with new. What concrete engineering problems would this cause six months later?',
      pairGuidance:
        'List two legitimate uses of static (pure helpers, immutable constants) and two harmful uses (mutable global corpus counters, hard-coded single-language stopword lists).',
      sampleResponses: [
        {
          persona: 'Test Engineer',
          response:
            'Static mutable counters make parallel unit tests step on each other’s totals, causing flaky CI builds that pass alone but fail together.',
        },
        {
          persona: 'Multilingual Architect',
          response:
            'If stopword sets are hard-coded static globals, our app cannot run English and Kannada NLP pipelines side-by-side inside the same JVM server.',
        },
        {
          persona: 'Java Mentor',
          response:
            'Rule of thumb: stateless pure math/string functions and immutable constants make great static members; anything holding mutable data or configuration belongs in an object instance.',
        },
      ],
    },
  },
  {
    id: 'u2-15',
    unitId: 'unit-2',
    order: 15,
    slug: 'packages',
    title: 'Packages',
    subtitle: 'Namespaces, folder hierarchies, import resolution, classpath, and modular NLP architecture',
    track: 'java-oop',
    estimatedMinutes: 40,
    coMapping: ['CO3'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Organize NLP Java classes into logical hierarchical packages (nlp.model, nlp.preprocess, nlp.stats, nlp.app) matching folder paths.',
      'Write correct package declarations, single-type imports, wildcard imports, and fully qualified names to resolve class-name collisions.',
      'Compile and execute packaged Java projects using javac -d out and java -cp out <fqcn>.',
      'Explain how package boundaries enforce package-private visibility between internal helpers and public APIs.',
      'Compare Java’s directory-coupled package system directly with Python’s module/package import model.',
    ],
    analogy: {
      title: 'University Department Filing Cabinets',
      everydayExample:
        'A university has hundreds of files named "Syllabus.pdf". Without departments, they would collide in one drawer. Filing them under CSE/Semester5/Syllabus.pdf and ECE/Semester5/Syllabus.pdf gives each document a unique address and lets staff keep internal drafts inside the department office.',
      nlpMapping:
        'Java packages give classes unique full addresses (nlp.model.Token vs. java.util.List or another library’s nlp.legacy.Token). Folder paths mirror package names 1-to-1, and package-private classes or methods act like department-only memos hidden from outside packages.',
      keyTakeaway:
        'Packages eliminate naming collisions, clarify architecture layers, and define the exact boundary for Java’s default (package-private) access level.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Real-world NLP applications contain hundreds of classes: tokenizers, normalizers, POS taggers, lexicons, evaluators, and CLI runners. Dumping them all into Java’s unnamed default package causes name clashes and zero architectural separation. Java packages group related classes into lowercase hierarchical namespaces (often reverse-domain, e.g., edu.reva.nlp.preprocess) mapped directly to nested directories on disk.',
      keyPoints: [
        'The package statement must be the first non-comment line in a .java source file.',
        'Package names map strictly to directories: package nlp.preprocess; expects source/compiled files under nlp/preprocess/.',
        'java.lang (String, Math, System, Object) is imported automatically into every Java file; all other packages must be imported or fully qualified.',
        'Wildcard imports (import nlp.preprocess.*;) load only direct classes inside nlp.preprocess — they do NOT recursively import subpackages.',
        'Using -d out with javac automatically generates the matching package directory tree for compiled .class bytecode files.',
      ],
      terminology: [
        {
          term: 'Fully Qualified Class Name (FQCN)',
          definition: 'A class’s complete package path plus name, such as nlp.preprocess.Tokenizer, used to disambiguate colliding names.',
        },
        {
          term: 'Classpath (-cp)',
          definition: 'The list of root directories or JAR files where javac and java search for package directories and .class files.',
        },
        {
          term: 'Wildcard Import',
          definition: 'An import ending in .* (e.g., java.util.*) that imports top-level public types of that single package without subpackages.',
        },
        {
          term: 'Default (Unnamed) Package',
          definition: 'The implicit namespace used when a file omits a package statement; strongly discouraged for multi-file projects because named packages cannot import from it.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Every Java NLP library — OpenNLP (opennlp.tools.tokenize), CoreNLP (edu.stanford.nlp.pipeline), Lucene (org.apache.lucene.analysis) — relies on packages to separate models, algorithms, and applications.',
      realWorldHook:
        'Both java.util and java.awt define a class named List. Without packages and explicit imports (or FQCNs like java.util.List), a Java program displaying token lists inside a GUI window would fail to compile.',
      careerRelevance:
        'Understanding javac -d, classpaths, reverse-domain conventions, and package-private boundaries is essential before working with Maven, Gradle, Spring Boot, or enterprise JAR deployments.',
    },
    problemStatement: {
      statement:
        'Structure a modular NLP pipeline into four Java packages — nlp.model, nlp.preprocess, nlp.stats, and nlp.app — enforcing clean separation of concerns, resolving a potential class-name collision, and compiling/running the packaged bytecode using -d and -cp.',
      inputs:
        'Raw English text string passed into nlp.app.PipelineRunner.',
      expectedOutput:
        'Compiled .class hierarchy under out/nlp/{model,preprocess,stats,app}/ and console output showing tokens created in nlp.model, split in nlp.preprocess, and counted in nlp.stats.',
      keyChallenges: [
        'Forgetting to pass -d out to javac or running java PipelineRunner instead of java -cp out nlp.app.PipelineRunner.',
        'Expecting import nlp.*; to import classes inside nlp.model and nlp.preprocess recursively.',
        'Accidentally leaving helper classes package-private when another package tries to import them.',
        'Confusing two identically named classes imported via wildcards.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-15-rq1',
        question:
          'You write import nlp.*; inside PipelineRunner.java, expecting it to import nlp.model.Token and nlp.preprocess.Tokenizer. Why does javac report "cannot find symbol"?',
        hint: 'Are Java wildcard imports recursive into subpackages?',
        explanation:
          'No. In Java, packages are logically flat namespaces for wildcard imports: import nlp.*; only makes public classes directly inside nlp/ visible, never nested subpackages like nlp.model or nlp.preprocess.',
        sampleAnswer:
          'Wildcard imports are NOT recursive. You must import each subpackage explicitly (import nlp.model.Token; import nlp.preprocess.Tokenizer;).',
      },
      {
        id: 'u2-15-rq2',
        question:
          'Why do professional Java developers write java -cp out nlp.app.PipelineRunner instead of cd out/nlp/app && java PipelineRunner?',
        hint: 'How does the JVM resolve package nlp.app; on disk?',
        explanation:
          'The JVM locates a packaged class by combining the classpath root (out) with the package-to-directory path (nlp/app/PipelineRunner.class). Running inside out/nlp/app without specifying the root breaks package resolution with NoClassDefFoundError.',
        sampleAnswer:
          'The classpath must point to the root directory above the top-level package folder, and the launcher expects the Fully Qualified Class Name (nlp.app.PipelineRunner).',
      },
      {
        id: 'u2-15-rq3',
        question:
          'Does import java.util.ArrayList; copy bytecode into your .class file or slow down runtime execution?',
        hint: 'When does javac actually use import statements?',
        explanation:
          'No! import is purely a compile-time shorthand that saves you from typing java.util.ArrayList everywhere. It does not copy bytecode or bloat your compiled .class file, and wildcard vs. single-type imports produce identical bytecode.',
        sampleAnswer:
          'Imports are purely compile-time naming shortcuts resolved by javac. They never embed library code or change runtime speed.',
      },
    ],
    methodology: {
      overview:
        'Architect modular Java NLP packages by layer (data models, preprocessing, analytics/statistics, application entry point), declare package headers matching folder paths, expose only intentional public classes/methods across package boundaries, and compile with -d into a separate output directory.',
      algorithmSteps: [
        'Create a clean directory tree mirroring your namespaces: src/nlp/model, src/nlp/preprocess, src/nlp/stats, src/nlp/app.',
        'Begin every .java file with its exact lowercase package declaration (e.g., package nlp.preprocess;).',
        'Use single-type imports for clarity and FQCNs whenever two packages define the same class name.',
        'Keep internal helpers package-private inside their layer so callers rely on clean public APIs.',
        'Compile from the project root with javac -d out src/nlp/model/Token.java ... so bytecode lands in matching folders.',
        'Execute via java -cp out nlp.app.PipelineRunner using the Fully Qualified Class Name.',
      ],
      ipoDemo: [
        {
          stage: '1. Source Tree',
          input: 'src/nlp/{model,preprocess,stats,app}/*.java',
          operation: 'Organizes classes by linguistic pipeline responsibility',
          output: '4 isolated namespaces, zero collisions',
        },
        {
          stage: '2. Compile (-d)',
          input: 'javac -d out src/nlp/model/*.java src/nlp/preprocess/*.java ...',
          operation: 'Resolves imports, verifies public vs package-private access',
          output: 'out/nlp/model/Token.class, out/nlp/preprocess/Tokenizer.class, ...',
        },
        {
          stage: '3. Load Main (-cp)',
          input: 'java -cp out nlp.app.PipelineRunner',
          operation: 'JVM searches out/ for nlp/app/PipelineRunner.class',
          output: 'Starts pipeline execution cleanly',
        },
        {
          stage: '4. Cross-Pkg Calls',
          input: 'PipelineRunner -> Tokenizer -> Token -> FrequencyCounter',
          operation: 'Invokes only public APIs across package borders',
          output: 'Frequency map: {nlp=2, java=1, packages=1}',
        },
      ],
      diagram: {
        title: 'Modular NLP Java Package Hierarchy',
        caption: 'One-to-one mapping between Java package declarations and filesystem folders inside src/ (and compiled out/).',
        type: 'tree',
        nodes: [
          { id: 'p0', label: 'nlp/', sublabel: 'Root project namespace', highlight: true },
          { id: 'p1', label: 'nlp.model/Token.java', sublabel: 'Immutable token value object' },
          { id: 'p2', label: 'nlp.preprocess/Tokenizer.java', sublabel: 'Splits raw text into List<Token>' },
          { id: 'p3', label: 'nlp.stats/FrequencyCounter.java', sublabel: 'Counts normalized token frequencies' },
          { id: 'p4', label: 'nlp.app/PipelineRunner.java', sublabel: 'Main entry point wiring all layers', highlight: true },
        ],
      },
      javaVsPythonNote:
        'Java packages are compile-time and runtime namespaces strictly bound to directory structure, compiled via javac -d, loaded via -cp classpaths, and enforced for package-private access control. Java imports are purely syntactic aliases with no code execution. Python modules (.py files) and packages (directories with optional __init__.py or PEP 420 namespace packages) actually EXECUTE module code on first import, cache module objects in sys.modules, support renaming with as (import numpy as np), search sys.path dynamically at runtime, and do NOT enforce Java-style package-private visibility.',
    },
    realWorldApplications: [
      {
        domain: 'Apache OpenNLP',
        application: 'Separates tokenizers (opennlp.tools.tokenize), sentence detectors (opennlp.tools.sentdetect), and POS taggers (opennlp.tools.postag) into distinct packages.',
        impact: 'Lets applications import and upgrade individual linguistic components cleanly.',
      },
      {
        domain: 'Stanford CoreNLP',
        application: 'Reverse-domain packages (edu.stanford.nlp.ling, edu.stanford.nlp.pipeline) prevent clashes with third-party JVM libraries sharing classes like Token or Tree.',
        impact: 'Enables safe integration inside massive enterprise search and analytics stacks.',
      },
      {
        domain: 'Multi-Team Enterprise Software',
        application: 'Package-private helpers inside nlp.preprocess allow internal refactoring without breaking external services depending only on public interfaces.',
        impact: 'Reduces unintended coupling across large engineering organizations.',
      },
      {
        domain: 'Build & JAR Distribution',
        application: 'Packaged bytecode bundles cleanly into versioned .jar archives consumed by Maven or Gradle builds.',
        impact: 'Makes NLP libraries reproducible and portable across cloud servers.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-15-java-packages.ipynb',
      primaryLanguage: 'java',
      overview:
        'Builds a clean 4-package Java NLP project inside Google Colab (nlp.model, nlp.preprocess, nlp.stats, nlp.app). Each Java cell displays its exact file path in line 1; when compiling in Colab, write each file into its matching folder and run javac -d out followed by java -cp out nlp.app.PipelineRunner.',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Setup: Install JDK & Create Package Folders',
          language: 'python',
          code: `# Install OpenJDK inside Google Colab and prepare package directories
!apt-get -qq update && apt-get -qq install -y default-jdk
!mkdir -p src/nlp/model src/nlp/preprocess src/nlp/stats src/nlp/app out
!java -version
!javac -version`,
          explanation:
            'Installs OpenJDK and creates the nested folder tree matching our four Java packages plus the out/ folder for compiled .class bytecode.',
          expectedOutput: `openjdk version "11.0.x" (or "17.0.x" / "21.0.x")
javac 11.0.x (or 17.0.x / 21.0.x)`,
        },
        {
          cellNumber: 2,
          title: 'Package nlp.model — Token Value Class',
          language: 'java',
          code: `// File: src/nlp/model/Token.java
package nlp.model;

public class Token {
    private final String surface;
    private final String normalized;

    public Token(String surface) {
        if (surface == null || surface.isBlank()) {
            throw new IllegalArgumentException("Token cannot be blank");
        }
        this.surface = surface.trim();
        this.normalized = this.surface.toLowerCase();
    }

    public String getSurface() {
        return surface;
    }

    public String getNormalized() {
        return normalized;
    }

    // Package-private helper visible only inside nlp.model
    String debugTag() {
        return surface + "=>" + normalized;
    }

    @Override
    public String toString() {
        return normalized;
    }
}`,
          explanation:
            'Defines Token inside package nlp.model. Notice that debugTag() has default (package-private) access, so nlp.preprocess and nlp.app cannot call it directly.',
          expectedOutput: `(Library class — compiled with javac -d out to out/nlp/model/Token.class)`,
        },
        {
          cellNumber: 3,
          title: 'Package nlp.preprocess — Tokenizer Class',
          language: 'java',
          code: `// File: src/nlp/preprocess/Tokenizer.java
package nlp.preprocess;

import java.util.ArrayList;
import java.util.List;
import nlp.model.Token;

public class Tokenizer {
    public List<Token> tokenize(String rawText) {
        List<Token> tokens = new ArrayList<>();
        if (rawText == null || rawText.isBlank()) {
            return tokens;
        }
        String stripped = rawText.replaceAll("[^a-zA-Z0-9\\\\s]", " ");
        for (String piece : stripped.trim().split("\\\\s+")) {
            if (!piece.isEmpty()) {
                tokens.add(new Token(piece));
            }
        }
        return tokens;
    }
}`,
          explanation:
            'Lives in package nlp.preprocess and uses a single-type import for nlp.model.Token. Only public members of Token are visible across this package boundary.',
          expectedOutput: `(Library class — compiled to out/nlp/preprocess/Tokenizer.class)`,
        },
        {
          cellNumber: 4,
          title: 'Package nlp.stats — FrequencyCounter Class',
          language: 'java',
          code: `// File: src/nlp/stats/FrequencyCounter.java
package nlp.stats;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import nlp.model.Token;

public class FrequencyCounter {
    public Map<String, Integer> count(List<Token> tokens) {
        Map<String, Integer> freqs = new LinkedHashMap<>();
        for (Token tok : tokens) {
            String key = tok.getNormalized();
            freqs.put(key, freqs.getOrDefault(key, 0) + 1);
        }
        return freqs;
    }
}`,
          explanation:
            'Resides in its own nlp.stats layer so frequency counting stays decoupled from tokenization.',
          expectedOutput: `(Library class — compiled to out/nlp/stats/FrequencyCounter.class)`,
        },
        {
          cellNumber: 5,
          title: 'Package nlp.app — PipelineRunner & FQCN Usage',
          language: 'java',
          code: `// File: src/nlp/app/PipelineRunner.java
package nlp.app;

import java.util.List;
import java.util.Map;
import nlp.model.Token;
import nlp.preprocess.Tokenizer;
import nlp.stats.FrequencyCounter;

public class PipelineRunner {
    public static void main(String[] args) {
        String sample = "Java packages organize NLP code! Clean packages scale NLP.";

        Tokenizer tokenizer = new Tokenizer();
        List<Token> tokens = tokenizer.tokenize(sample);

        // Fully Qualified Class Name example (no import needed if used directly)
        FrequencyCounter counter = new nlp.stats.FrequencyCounter();
        Map<String, Integer> counts = counter.count(tokens);

        System.out.println("Token count: " + tokens.size());
        System.out.println("Tokens     : " + tokens);
        System.out.println("Frequencies: " + counts);
    }
}`,
          explanation:
            'Wires all three sibling packages cleanly and demonstrates using a Fully Qualified Class Name (nlp.stats.FrequencyCounter) explicitly.',
          expectedOutput: `Token count: 9
Tokens     : [java, packages, organize, nlp, code, clean, packages, scale, nlp]
Frequencies: {java=1, packages=2, organize=1, nlp=2, code=1, clean=1, scale=1}`,
        },
        {
          cellNumber: 6,
          title: 'Compile Commands & Package Dependency Matrix',
          language: 'python',
          code: `# Exact shell commands to compile and execute the packaged project in Colab:
print("Compile command:")
print("  javac -d out src/nlp/model/Token.java src/nlp/preprocess/Tokenizer.java src/nlp/stats/FrequencyCounter.java src/nlp/app/PipelineRunner.java")
print("Run command:")
print("  java -cp out nlp.app.PipelineRunner\\n")

deps = [
    ("nlp.model", "java.lang (auto)", "Defines Token"),
    ("nlp.preprocess", "nlp.model, java.util", "Splits text -> List<Token>"),
    ("nlp.stats", "nlp.model, java.util", "Counts token frequencies"),
    ("nlp.app", "model, preprocess, stats", "Runs full pipeline"),
]
print(f"{'Package':<16} | {'Imports':<26} | Responsibility")
print("-" * 74)
for pkg, imp, role in deps:
    print(f"{pkg:<16} | {imp:<26} | {role}")`,
          explanation:
            'Provides the exact javac -d and java -cp commands alongside a clean dependency table showing zero circular dependencies between layers.',
          expectedOutput: `Compile command:
  javac -d out src/nlp/model/Token.java src/nlp/preprocess/Tokenizer.java src/nlp/stats/FrequencyCounter.java src/nlp/app/PipelineRunner.java
Run command:
  java -cp out nlp.app.PipelineRunner

Package          | Imports                    | Responsibility
--------------------------------------------------------------------------
nlp.model        | java.lang (auto)           | Defines Token
nlp.preprocess   | nlp.model, java.util       | Splits text -> List<Token>
nlp.stats        | nlp.model, java.util       | Counts token frequencies
nlp.app          | model, preprocess, stats   | Runs full pipeline`,
        },
        {
          cellNumber: 7,
          title: 'Python Contrast: Modules, __init__.py & Runtime Imports',
          language: 'python',
          code: `# Python side-by-side comparison (distinct from Java packages!)
import sys
import collections as col   # Runtime alias ('as'), unlike Java imports

# Python modules are live objects cached in sys.modules
print("collections loaded in sys.modules?", "collections" in sys.modules)
print("Search path entries (first 3):", sys.path[:3])

# Aliased Counter instead of Java FQCN / single-type import
tokens = "java packages organize nlp code clean packages scale nlp".split()
print("Python Counter:", dict(col.Counter(tokens)))`,
          explanation:
            'Contrasts Java’s compile-time import shorthand and directory-bound bytecode with Python’s live runtime module objects, as-aliasing, and sys.path / sys.modules resolution.',
          expectedOutput: `collections loaded in sys.modules? True
Search path entries (first 3): [...]
Python Counter: {'java': 1, 'packages': 2, 'organize': 1, 'nlp': 2, 'code': 1, 'clean': 1, 'scale': 1}`,
        },
        {
          cellNumber: 8,
          title: 'Experiment: Add a Second Class to nlp.preprocess',
          language: 'java',
          code: `// File: src/nlp/preprocess/RegexTokenizer.java
package nlp.preprocess;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import nlp.model.Token;

public class RegexTokenizer {
    // Package-private constant shared ONLY with classes inside nlp.preprocess
    static final Pattern WORD_PATTERN = Pattern.compile("[a-zA-Z0-9']+");

    public List<Token> tokenize(String text) {
        List<Token> out = new ArrayList<>();
        if (text == null) return out;
        Matcher m = WORD_PATTERN.matcher(text);
        while (m.find()) {
            out.add(new Token(m.group()));
        }
        return out;
    }

    // TODO: Try accessing RegexTokenizer.WORD_PATTERN from nlp.app.PipelineRunner
    //       and observe the compile-time access error!
}`,
          explanation:
            'Lets students add another class inside nlp.preprocess and verify experimentally that package-private WORD_PATTERN is visible to Tokenizer.java but blocked from nlp.app.PipelineRunner.',
          expectedOutput: `(Compiling reference to WORD_PATTERN inside nlp.app fails with: WORD_PATTERN is not public in nlp.preprocess.RegexTokenizer)`,
        },
      ],
    },
    challenge: {
      id: 'u2-15-ch',
      title: 'Resolve a Tokenizer Name Collision Across Packages',
      problem:
        'Suppose two teams created classes both named Normalizer: nlp.basic.Normalizer (lowercases and trims) and nlp.strict.Normalizer (lowercases, trims, and strips all punctuation and digits). Write a driver class nlp.app.CollisionDemo that imports neither with wildcard ambiguity, uses both Normalizer classes in the same method via one single-type import and one Fully Qualified Class Name, and prints both outputs on "NLP-2026: Clean Text!".',
      input:
        '"NLP-2026: Clean Text!"',
      expectedOutput:
        'Basic : nlp-2026: clean text!\nStrict: nlp clean text',
      constraints: [
        'Both Normalizer classes must live in separate packages (nlp.basic and nlp.strict).',
        'CollisionDemo must live in package nlp.app.',
        'Must compile cleanly with javac -d out and run with java -cp out nlp.app.CollisionDemo.',
        'No duplicate import conflicts.',
      ],
      hints: [
        'Import nlp.basic.Normalizer; at the top, and refer to the second one as nlp.strict.Normalizer.',
        'Remember: you cannot import both nlp.basic.Normalizer and nlp.strict.Normalizer by simple name in the same file.',
        'Double-check punctuation/digit stripping regex: "[^a-zA-Z\\\\s]".',
      ],
      evaluationCriteria: [
        'Correct package declarations matching folder structure.',
        'Clean disambiguation using FQCN without compiler errors.',
        'Accurate normalization results from both classes.',
        'Clear compilation/run instructions included.',
      ],
      sampleSolution: `// File: src/nlp/basic/Normalizer.java
package nlp.basic;

public class Normalizer {
    public String apply(String text) {
        return text == null ? "" : text.trim().toLowerCase();
    }
}

// File: src/nlp/strict/Normalizer.java
package nlp.strict;

public class Normalizer {
    public String apply(String text) {
        if (text == null) return "";
        return text.toLowerCase().replaceAll("[^a-z\\\\s]", " ").replaceAll("\\\\s+", " ").trim();
    }
}

// File: src/nlp/app/CollisionDemo.java
package nlp.app;

import nlp.basic.Normalizer;

public class CollisionDemo {
    public static void main(String[] args) {
        String raw = "NLP-2026: Clean Text!";
        Normalizer basic = new Normalizer();
        nlp.strict.Normalizer strict = new nlp.strict.Normalizer();

        System.out.println("Basic : " + basic.apply(raw));
        System.out.println("Strict: " + strict.apply(raw));
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Why do Java coding standards strongly prefer explicit single-type imports (import nlp.model.Token;) over wildcard imports (import nlp.model.*;), even though both compile to identical bytecode?',
      pairGuidance:
        'Think about code reviews on GitHub (where there is no IDE hover tooltip) and what happens months later when a library adds a new class whose name collides with yours.',
      sampleResponses: [
        {
          persona: 'PR Reviewer',
          response:
            'In a web-based code review, explicit imports tell you immediately which package every class came from without opening five other files.',
        },
        {
          persona: 'Dependency Maintainer',
          response:
            'Wildcard imports create ticking time bombs: upgrading two JARs can suddenly introduce a same-named class in both packages and break compilation across dozens of files.',
        },
        {
          persona: 'Architecture Lead',
          response:
            'A growing list of single-type imports also acts as an early warning signal that one class is taking on too many responsibilities.',
        },
      ],
    },
  },
  {
    id: 'u2-16',
    unitId: 'unit-2',
    order: 16,
    slug: 'nested-classes',
    title: 'Nested Classes',
    subtitle: 'Static nested classes, non-static inner classes, shadowing, and scoping helpers like Token.Span',
    track: 'java-oop',
    estimatedMinutes: 45,
    coMapping: ['CO3'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Differentiate clearly between Java static nested classes and non-static inner classes in memory layout and outer-member access.',
      'Design tightly scoped helper value types such as Token.Span and InvertedIndex.Posting as static nested classes.',
      'Use non-static inner classes (e.g., DocumentIndex.KWICWindow) when a helper genuinely needs direct access to an enclosing instance’s private fields.',
      'Resolve shadowed fields between an inner class and its enclosing class using OuterClass.this.field.',
      'Explain why static nested classes are preferred by default to avoid unintended memory retention of large outer documents.',
    ],
    analogy: {
      title: 'Detachable Index Card vs. Attached Margin Note',
      everydayExample:
        'A library catalog card referencing pages 12–18 can sit in a completely separate box without dragging the whole heavy encyclopedia along (static nested class). By contrast, a sticky note written in the margin saying "compare this with the paragraph above" makes sense only while physically attached inside that exact book (non-static inner class).',
      nlpMapping:
        'Token.Span(start, end) or InvertedIndex.Posting(docId, freq) only stores tiny numbers — making them static nested classes prevents keeping a massive parent document alive in RAM. A KWICWindow viewer attached to one DocumentIndex can be a non-static inner class so it reads private tokens directly via DocumentIndex.this.',
      keyTakeaway:
        'Default to static nested classes in Java; remove static only when the nested object genuinely requires a live hidden pointer to its enclosing instance.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Sometimes a helper class exists purely to serve one enclosing class — for example, a character offset Span inside Token, a Posting entry inside InvertedIndex, or a Builder inside a configuration class. Placing it at top level pollutes the package namespace; Java lets you nest it inside the enclosing class instead. Java has four kinds of nested classes: static nested classes, non-static inner classes, local classes, and anonymous classes (local and anonymous classes are covered separately in Topic 22).',
      keyPoints: [
        'A static nested class (public static class Span) holds NO hidden reference to an outer instance and is created with new Token.Span(0, 5).',
        'A non-static inner class (public class KWICWindow) holds an implicit synthetic pointer (Outer.this) to an enclosing object and requires outer.new KWICWindow(...).',
        'Non-static inner classes can read and modify even private instance fields of the enclosing class directly.',
        'If an inner class declares a field with the same name as the outer class, qualify the outer one as OuterClass.this.fieldName.',
        'The compiler emits separate bytecode files using a dollar sign: Token$Span.class and DocumentIndex$KWICWindow.class.',
      ],
      terminology: [
        {
          term: 'Static Nested Class',
          definition: 'A class declared static inside another class; logically grouped for namespacing without holding a reference to any outer instance.',
        },
        {
          term: 'Non-Static Inner Class',
          definition: 'A member class without static that captures an implicit reference to a specific enclosing instance (Outer.this).',
        },
        {
          term: 'Outer.this Syntax',
          definition: 'Qualified reference inside an inner class to access the enclosing instance explicitly when field names are shadowed.',
        },
        {
          term: 'Memory Retention Leak',
          definition: 'Accidentally keeping a huge outer object (like a multi-megabyte corpus) alive on the heap because a long-lived inner object secretly holds its reference.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Search indexes, AST nodes, and fluent Builders in Java libraries are built heavily with nested classes. Choosing non-static by mistake silently leaks memory in long-running NLP services.',
      realWorldHook:
        'Imagine caching 100,000 tiny Posting objects extracted from 100 MB raw documents. If Posting is accidentally non-static instead of static class Posting, every tiny 16-byte posting carries a hidden Outer.this pointer, pinning every raw document in RAM until OutOfMemoryError strikes.',
      careerRelevance:
        'Joshua Bloch’s Effective Java ("Favor static member classes over nonstatic") is one of the most frequently tested Java design principles in backend engineering interviews.',
    },
    problemStatement: {
      statement:
        'Implement nested helper classes across three NLP structures — Token.Span (static nested), DocumentIndex.KWICWindow (non-static inner reading enclosing private tokens), and InvertedIndex.Posting (static nested) — while contrasting instantiation syntax, field shadowing, and hidden Outer.this memory retention.',
      inputs:
        'Token text with character offsets [start, end), a sentence token sequence for Key Word In Context (KWIC) windows, and term-document pairs for an inverted index.',
      expectedOutput:
        'Validated Token.Span lengths and overlaps, KWIC concordance windows extracted directly via inner-class access to private outer tokens, inverted-index posting lists, and a comparison table of static nested vs. inner semantics.',
      keyChallenges: [
        'Forgetting to mark pure data helpers like Span or Posting as static.',
        'Attempting new DocumentIndex.KWICWindow(...) without an enclosing DocumentIndex instance.',
        'Shadowing a field name in the inner class and reading this.label instead of Outer.this.label.',
        'Trying to access a non-static outer field from inside a static nested class.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-16-rq1',
        question:
          'Inside InvertedIndex, should Posting(int docId, int termFreq) be static class Posting or a non-static inner class? Why?',
        hint: 'Does a Posting need to inspect the enclosing InvertedIndex’s private HashMap?',
        explanation:
          'Posting only stores docId and termFreq; it never needs an enclosing InvertedIndex reference. Making it static saves one hidden pointer per posting (huge RAM savings across millions of entries) and prevents pinning the entire InvertedIndex in memory if a posting list is returned to a caller.',
        sampleAnswer:
          'static class Posting. It does not need access to InvertedIndex’s instance fields, so static avoids unnecessary hidden Outer.this pointer overhead and memory retention.',
      },
      {
        id: 'u2-16-rq2',
        question:
          'Why does Java reject new DocumentIndex.KWICWindow(2, 1) when KWICWindow is non-static, requiring doc.new KWICWindow(2, 1) instead?',
        hint: 'What must exist on the heap before an inner object can store its hidden Outer.this link?',
        explanation:
          'Every non-static inner instance is tied permanently to a specific enclosing DocumentIndex instance so it can read private fields like tokens. Without an outer object doc, there is no Outer.this address to attach.',
        sampleAnswer:
          'A non-static inner object needs an enclosing instance to supply its implicit Outer.this reference, so you must instantiate it via doc.new KWICWindow(...).',
      },
      {
        id: 'u2-16-rq3',
        question:
          'Both Outer and Inner declare private String label. Inside an Inner method, what do label, this.label, and Outer.this.label refer to?',
        hint: 'Inner scope shadows outer scope by default.',
        explanation:
          'Unqualified label and this.label both resolve to Inner’s own field (shadowing Outer’s field). To reach the enclosing instance’s shadowed field, you must qualify it as Outer.this.label.',
        sampleAnswer:
          'label and this.label refer to Inner’s field; Outer.this.label explicitly reads the enclosing Outer instance’s field.',
      },
    ],
    methodology: {
      overview:
        'Decide between static nested and non-static inner classes based purely on whether the nested type requires an enclosing instance reference. Default to static nested classes for value helpers, postings, spans, and builders; use non-static inner classes only for tight instance-bound views or iterators.',
      algorithmSteps: [
        'Ask: "Can this helper class exist meaningfully without pointing to a live Outer object?"',
        'If YES (e.g., Token.Span, InvertedIndex.Posting, Token.Builder), declare it static class.',
        'If NO (e.g., a KWICWindow view or cursor tied to one document’s private token list), declare it as a non-static inner class.',
        'When shadowing occurs inside an inner class, qualify outer members explicitly with OuterClass.this.member.',
        'Inspect compiled bytecode outputs (Outer$Nested.class) to remember that every nested class compiles into its own JVM class file.',
      ],
      mathRepresentation: {
        formula: '\\text{len}(s) = e - b, \\qquad \\text{overlap}(s_1, s_2) = \\max\\bigl(0,\\; \\min(e_1, e_2) - \\max(b_1, b_2)\\bigr)',
        explanation:
          'Token.Span models half-open character intervals [b, e), making span length and pairwise overlap calculations exact for NER evaluation and tokenization alignment.',
        variables: [
          { symbol: 'b, e', meaning: 'Start (inclusive) and end (exclusive) character offsets' },
          { symbol: 's_1, s_2', meaning: 'Two Token.Span instances being checked for overlap' },
        ],
      },
      ipoDemo: [
        {
          stage: '1. Static Nested',
          input: 'new Token.Span(5, 8)',
          operation: 'Allocates Span independently (no Token instance needed)',
          output: 'Span[5, 8], len=3 (zero hidden Outer.this pointer)',
        },
        {
          stage: '2. Overlap Check',
          input: 's1.overlap(new Token.Span(7, 12))',
          operation: 'Computes max(0, min(8, 12) - max(5, 7))',
          output: 'Overlap = 1 char',
        },
        {
          stage: '3. Outer Index',
          input: 'DocumentIndex doc = new DocumentIndex(...)',
          operation: 'Stores private final List<String> tokens inside doc',
          output: 'Enclosing heap object @doc ready',
        },
        {
          stage: '4. Inner View',
          input: 'doc.new KWICWindow(2, 1)',
          operation: 'Links inner object to @doc via hidden DocumentIndex.this',
          output: 'Reads private tokens directly -> "[raw] NLP [pipeline]"',
        },
        {
          stage: '5. Bytecode Files',
          input: 'javac Token.java DocumentIndex.java',
          operation: 'Generates separate .class files with $ separator',
          output: 'Token$Span.class & DocumentIndex$KWICWindow.class',
        },
      ],
      diagram: {
        title: 'Java Nested Class Taxonomy (Preview Pointer to Topic 22)',
        caption: 'Key compile-time and memory differences across Java nested class forms. Local and anonymous classes are explored deeply in Topic 22.',
        type: 'table',
        tableHeaders: ['Nested Form', 'Hidden Outer.this?', 'Accesses Outer Instance Fields?', 'Instantiation Syntax', 'Bytecode Name'],
        tableRows: [
          ['Static nested class', 'No', 'No (static outer members only)', 'new Outer.Nested()', 'Outer$Nested.class'],
          ['Non-static inner class', 'Yes', 'Yes (including private)', 'outer.new Inner()', 'Outer$Inner.class'],
          ['Local class (Topic 22)', 'If inside instance method', 'Yes + effectively final locals', 'new Local() in method', 'Outer$1Local.class'],
          ['Anonymous class (Topic 22)', 'If inside instance method', 'Yes + effectively final locals', 'new Interface() { ... }', 'Outer$1.class'],
        ],
      },
      javaVsPythonNote:
        'Java draws a strict architectural boundary between static nested classes (no hidden outer pointer, instantiated via new Outer.Nested()) and non-static inner classes (automatic hidden Outer.this pointer, direct access to private outer instance fields, instantiated via outer.new Inner()). Python lets you write class Inner: inside class Outer:, but Python inner classes behave ONLY like namespaced classes — there is NO implicit Outer.this reference, and Inner cannot see self of Outer unless you explicitly pass the outer object into Inner.__init__(self, outer_ref).',
    },
    realWorldApplications: [
      {
        domain: 'Java Maps & Token Entries',
        application: 'java.util.Map.Entry is a classic nested type scoped cleanly inside Map; NLP inverted indexes use InvertedIndex.Posting in the exact same style.',
        impact: 'Prevents top-level package clutter while keeping related types discoverable.',
      },
      {
        domain: 'Fluent Builder Patterns',
        application: 'Immutable NLP request objects (e.g., PipelineConfig.Builder) use a public static class Builder to assemble optional flags cleanly.',
        impact: 'Eliminates confusing 10-argument constructors while preserving immutability.',
      },
      {
        domain: 'Custom Collection Iterators',
        application: 'Non-static inner classes implement token-window or n-gram cursors directly over an enclosing document’s private token buffer.',
        impact: 'Encapsulates traversal logic cleanly without exposing internal arrays.',
      },
      {
        domain: 'Span-Based NER Toolkits',
        application: 'Token.Span keeps character-offset geometry coupled tightly to Token without inflating every Span with an unnecessary outer Token pointer.',
        impact: 'Supports memory-efficient offset tracking across gigabyte corpora.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-16-java-nested-classes.ipynb',
      primaryLanguage: 'java',
      overview:
        'Implements static nested Token.Span and InvertedIndex.Posting, a non-static inner DocumentIndex.KWICWindow reading private outer fields, a shadowing demo using Outer.this, and a Token.Builder experiment.',
      cells: [
        {
          cellNumber: 1,
          title: 'Environment Setup: Install JDK in Google Colab',
          language: 'python',
          code: `# Install OpenJDK inside the Google Colab Linux VM
!apt-get -qq update && apt-get -qq install -y default-jdk
!java -version
!javac -version`,
          explanation:
            'Installs OpenJDK so all nested class files (including Outer$Inner.class bytecode) can be compiled and run inside Colab.',
          expectedOutput: `openjdk version "11.0.x" (or "17.0.x" / "21.0.x")
javac 11.0.x (or 17.0.x / 21.0.x)`,
        },
        {
          cellNumber: 2,
          title: 'Static Nested Class: Token.Span',
          language: 'java',
          code: `// File: Token.java
public class Token {
    private final String text;
    private final Span span;

    // Static nested class: NO hidden reference to outer Token instance!
    public static class Span {
        private final int start;
        private final int end;

        public Span(int start, int end) {
            if (start < 0 || end < start) {
                throw new IllegalArgumentException("Invalid span: [" + start + ", " + end + ")");
            }
            this.start = start;
            this.end = end;
        }

        public int length() {
            return end - start;
        }

        public int overlapWith(Span other) {
            return Math.max(0, Math.min(this.end, other.end) - Math.max(this.start, other.start));
        }

        @Override
        public String toString() {
            return "[" + start + ", " + end + ")";
        }
    }

    public Token(String text, Span span) {
        this.text = text;
        this.span = span;
    }

    @Override
    public String toString() {
        return text + "@" + span;
    }

    public static void main(String[] args) {
        // Instantiated WITHOUT creating a Token object first:
        Token.Span s1 = new Token.Span(5, 13);
        Token.Span s2 = new Token.Span(10, 18);
        Token tok = new Token("language", s1);
        System.out.println("Token  : " + tok);
        System.out.println("Length : " + s1.length());
        System.out.println("Overlap: " + s1.overlapWith(s2) + " chars");
    }
}`,
          explanation:
            'Token.Span is declared static so it can be constructed independently via new Token.Span(...) and carries zero hidden pointer overhead.',
          expectedOutput: `Token  : language@[5, 13)
Length : 8
Overlap: 3 chars`,
        },
        {
          cellNumber: 3,
          title: 'Non-Static Inner Class: DocumentIndex.KWICWindow',
          language: 'java',
          code: `// File: DocumentIndex.java
import java.util.List;

public class DocumentIndex {
    private final String title;
    private final List<String> tokens;

    public DocumentIndex(String title, String sentence) {
        this.title = title;
        this.tokens = List.of(sentence.trim().split("\\\\s+"));
    }

    // Non-static inner class: holds implicit DocumentIndex.this reference!
    public class KWICWindow {
        private final int centerIndex;
        private final int radius;

        public KWICWindow(int centerIndex, int radius) {
            if (centerIndex < 0 || centerIndex >= tokens.size()) {
                throw new IndexOutOfBoundsException("Bad token index: " + centerIndex);
            }
            this.centerIndex = centerIndex;
            this.radius = Math.max(0, radius);
        }

        public String render() {
            // Directly accesses private fields 'title' and 'tokens' of enclosing object
            int from = Math.max(0, centerIndex - radius);
            int to = Math.min(tokens.size() - 1, centerIndex + radius);
            StringBuilder sb = new StringBuilder("[" + DocumentIndex.this.title + "] ");
            for (int i = from; i <= to; i++) {
                String w = tokens.get(i);
                sb.append(i == centerIndex ? "<" + w + ">" : w);
                if (i < to) sb.append(" ");
            }
            return sb.toString();
        }
    }

    public static void main(String[] args) {
        DocumentIndex doc = new DocumentIndex("NLP-Lec", "Build modular Java NLP pipelines cleanly");
        DocumentIndex.KWICWindow kwic = doc.new KWICWindow(3, 1);
        System.out.println(kwic.render());
    }
}`,
          explanation:
            'Demonstrates a non-static inner class reading private enclosing fields directly via implicit Outer.this and instantiated with doc.new KWICWindow(...).',
          expectedOutput: `[NLP-Lec] Java <NLP> pipelines`,
        },
        {
          cellNumber: 4,
          title: 'Outer.this Shadowing & Instantiation Contrast',
          language: 'java',
          code: `// File: StaticVsInnerDemo.java
public class StaticVsInnerDemo {
    private final String label = "OUTER-CORPUS";

    public static class StaticNote {
        private final String label = "STATIC-NOTE";
        public String describe() {
            // Cannot access enclosing instance 'label' because no outer instance exists
            return "StaticNote sees: " + this.label;
        }
    }

    public class InnerNote {
        private final String label = "INNER-VIEW";
        public String describe() {
            return "InnerNote sees: " + this.label
                 + " | shadowed outer: " + StaticVsInnerDemo.this.label;
        }
    }

    public static void main(String[] args) {
        StaticVsInnerDemo.StaticNote sn = new StaticVsInnerDemo.StaticNote();
        System.out.println(sn.describe());

        StaticVsInnerDemo outer = new StaticVsInnerDemo();
        StaticVsInnerDemo.InnerNote in = outer.new InnerNote();
        System.out.println(in.describe());
    }
}`,
          explanation:
            'Shows side-by-side how static nested and non-static inner classes are constructed and how StaticVsInnerDemo.this.label disambiguates shadowed field names.',
          expectedOutput: `StaticNote sees: STATIC-NOTE
InnerNote sees: INNER-VIEW | shadowed outer: OUTER-CORPUS`,
        },
        {
          cellNumber: 5,
          title: 'Real NLP Pattern: InvertedIndex with static class Posting',
          language: 'java',
          code: `// File: InvertedIndex.java
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class InvertedIndex {
    public static class Posting {
        private final int docId;
        private final int termFreq;

        public Posting(int docId, int termFreq) {
            this.docId = docId;
            this.termFreq = termFreq;
        }

        @Override
        public String toString() {
            return "(d" + docId + ":tf=" + termFreq + ")";
        }
    }

    private final Map<String, List<Posting>> index = new LinkedHashMap<>();

    public void addDocument(int docId, String text) {
        Map<String, Integer> counts = new LinkedHashMap<>();
        for (String w : text.toLowerCase().split("\\\\s+")) {
            counts.put(w, counts.getOrDefault(w, 0) + 1);
        }
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            index.computeIfAbsent(entry.getKey(), k -> new ArrayList<>())
                 .add(new Posting(docId, entry.getValue()));
        }
    }

    public void printPostings() {
        for (Map.Entry<String, List<Posting>> entry : index.entrySet()) {
            System.out.printf("%-10s -> %s%n", entry.getKey(), entry.getValue());
        }
    }

    public static void main(String[] args) {
        InvertedIndex idx = new InvertedIndex();
        idx.addDocument(1, "java nlp java");
        idx.addDocument(2, "nlp search engine");
        idx.printPostings();
    }
}`,
          explanation:
            'Models a classic information-retrieval inverted index using static class Posting so millions of lightweight posting records never carry outer-index pointers.',
          expectedOutput: `java       -> [(d1:tf=2)]
nlp        -> [(d1:tf=1), (d2:tf=1)]
search     -> [(d2:tf=1)]
engine     -> [(d2:tf=1)]`,
        },
        {
          cellNumber: 6,
          title: 'Comparison Table: Static Nested vs. Non-Static Inner Memory & Output',
          language: 'python',
          code: `# Side-by-side comparison of bytecode & heap overhead
rows = [
    ("Token.Span", "static nested", "Token$Span.class", "None", "Preferred for value helpers"),
    ("InvertedIndex.Posting", "static nested", "InvertedIndex$Posting.class", "None", "Safe to cache / return externally"),
    ("DocumentIndex.KWICWindow", "non-static inner", "DocumentIndex$KWICWindow.class", "Outer.this", "Needs live private outer tokens"),
]

print(f"{'Class':<26} | {'Kind':<17} | {'Bytecode File':<31} | {'Hidden Ref':<10} | Guidance")
print("-" * 124)
for cls, kind, bc, ref, note in rows:
    print(f"{cls:<26} | {kind:<17} | {bc:<31} | {ref:<10} | {note}")`,
          explanation:
            'Summarizes the exact bytecode filenames and hidden-reference costs of the three nested NLP classes implemented in Cells 2–5.',
          expectedOutput: `Class                      | Kind              | Bytecode File                   | Hidden Ref | Guidance
----------------------------------------------------------------------------------------------------------------------------
Token.Span                 | static nested     | Token$Span.class                | None       | Preferred for value helpers
InvertedIndex.Posting      | static nested     | InvertedIndex$Posting.class     | None       | Safe to cache / return externally
DocumentIndex.KWICWindow   | non-static inner  | DocumentIndex$KWICWindow.class  | Outer.this | Needs live private outer tokens`,
        },
        {
          cellNumber: 7,
          title: 'Python Contrast: Nested Class Has NO Implicit Outer Reference',
          language: 'python',
          code: `# Python side-by-side comparison (distinct from Java inner classes!)
class DocumentIndexPy:
    def __init__(self, title: str, sentence: str):
        self.title = title
        self.tokens = sentence.split()

    class KWICWindow:
        # Python does NOT inject Outer.this! You MUST pass 'outer' explicitly.
        def __init__(self, outer: "DocumentIndexPy", center: int, radius: int):
            self.outer = outer
            self.center = center
            self.radius = radius

        def render(self) -> str:
            lo = max(0, self.center - self.radius)
            hi = min(len(self.outer.tokens), self.center + self.radius + 1)
            parts = [
                f"<{w}>" if i == self.center else w
                for i, w in enumerate(self.outer.tokens[lo:hi], start=lo)
            ]
            return f"[{self.outer.title}] " + " ".join(parts)

doc = DocumentIndexPy("NLP-Lec", "Build modular Java NLP pipelines cleanly")
win = DocumentIndexPy.KWICWindow(doc, 3, 1)
print(win.render())`,
          explanation:
            'Demonstrates the crucial distinction: Python nested classes are merely scoped inside the outer class dictionary and have NO implicit reference to an outer instance — outer must be passed explicitly.',
          expectedOutput: `[NLP-Lec] Java <NLP> pipelines`,
        },
        {
          cellNumber: 8,
          title: 'Experiment: Fluent Token.Builder Static Nested Class',
          language: 'java',
          code: `// File: TokenBuilderExperiment.java
public class TokenBuilderExperiment {
    private final String text;
    private final String lemma;
    private final String posTag;

    private TokenBuilderExperiment(Builder b) {
        this.text = b.text;
        this.lemma = b.lemma;
        this.posTag = b.posTag;
    }

    public static class Builder {
        private final String text;
        private String lemma;
        private String posTag = "UNK";

        public Builder(String text) {
            this.text = text;
            this.lemma = text.toLowerCase();
        }

        public Builder lemma(String lemma) {
            this.lemma = lemma;
            return this;
        }

        public Builder posTag(String posTag) {
            this.posTag = posTag;
            return this;
        }

        // TODO: Add a confidence(double score) optional field and validate [0.0, 1.0]!
        public TokenBuilderExperiment build() {
            return new TokenBuilderExperiment(this);
        }
    }

    @Override
    public String toString() {
        return text + "/" + posTag + " (lemma=" + lemma + ")";
    }

    public static void main(String[] args) {
        TokenBuilderExperiment tok = new TokenBuilderExperiment.Builder("Running")
            .lemma("run")
            .posTag("VBG")
            .build();
        System.out.println(tok);
    }
}`,
          explanation:
            'Showcases the canonical Java static nested Builder pattern for constructing immutable linguistic annotations cleanly.',
          expectedOutput: `Running/VBG (lemma=run)`,
        },
      ],
    },
    challenge: {
      id: 'u2-16-ch',
      title: 'Sentence Class with Static Span & Inner WindowIterator',
      problem:
        'Create a Java class AnnotatedSentence storing private final String text and private final List<String> tokens. Add: (1) a static nested class CharRange(int start, int end) with length() and slice(String source) — requiring no outer instance; and (2) a non-static inner class BigramView(int index) that directly reads enclosing private tokens to return "tokens[index] tokens[index+1]" (throwing IndexOutOfBoundsException if invalid).',
      input:
        'Sentence "Clean token spans simplify evaluation" with CharRange(6, 11) and BigramView(1).',
      expectedOutput:
        'CharRange slice: token (length=5)\nBigramView(1): token spans',
      constraints: [
        'CharRange must be declared public static class.',
        'BigramView must be declared public class (non-static inner).',
        'BigramView must read AnnotatedSentence’s private tokens field directly.',
        'Must validate bounds in both nested constructors.',
      ],
      hints: [
        'Instantiate CharRange directly via new AnnotatedSentence.CharRange(6, 11).',
        'Instantiate BigramView via sentence.new BigramView(1).',
        'Guard index < 0 || index + 1 >= tokens.size() inside BigramView.',
      ],
      evaluationCriteria: [
        'Correct distinction between static nested and non-static inner declarations.',
        'Proper instantiation syntax for both nested forms.',
        'Bounds validation inside both constructors.',
        'Accurate slice and bigram output.',
      ],
      sampleSolution: `// File: AnnotatedSentence.java
import java.util.List;

public class AnnotatedSentence {
    private final String text;
    private final List<String> tokens;

    public static class CharRange {
        private final int start;
        private final int end;

        public CharRange(int start, int end) {
            if (start < 0 || end < start) {
                throw new IllegalArgumentException("Invalid range [" + start + ", " + end + ")");
            }
            this.start = start;
            this.end = end;
        }

        public int length() {
            return end - start;
        }

        public String slice(String source) {
            if (source == null || end > source.length()) {
                throw new IndexOutOfBoundsException("Range exceeds source length");
            }
            return source.substring(start, end);
        }
    }

    public class BigramView {
        private final int index;

        public BigramView(int index) {
            if (index < 0 || index + 1 >= tokens.size()) {
                throw new IndexOutOfBoundsException("Invalid bigram index: " + index);
            }
            this.index = index;
        }

        public String format() {
            return AnnotatedSentence.this.tokens.get(index)
                + " " + AnnotatedSentence.this.tokens.get(index + 1);
        }
    }

    public AnnotatedSentence(String text) {
        this.text = text == null ? "" : text.trim();
        this.tokens = this.text.isEmpty() ? List.of() : List.of(this.text.split("\\\\s+"));
    }

    public String getText() {
        return text;
    }

    public static void main(String[] args) {
        AnnotatedSentence s = new AnnotatedSentence("Clean token spans simplify evaluation");
        AnnotatedSentence.CharRange range = new AnnotatedSentence.CharRange(6, 11);
        AnnotatedSentence.BigramView bg = s.new BigramView(1);

        System.out.println("CharRange slice: " + range.slice(s.getText()) + " (length=" + range.length() + ")");
        System.out.println("BigramView(1): " + bg.format());
    }
}`,
      language: 'java',
      difficulty: 'Advanced',
    },
    reflectionAndDiscussion: {
      prompt:
        'Effective Java advises: "If you declare a member class that does not require access to an enclosing instance, always put the static modifier in its declaration." Why is forgetting that single keyword such a serious bug in production NLP systems?',
      pairGuidance:
        'Walk through a scenario where a batch indexer creates 500,000 tiny Span or Posting objects from large 20 MB text documents and caches those helper objects in memory.',
      sampleResponses: [
        {
          persona: 'Memory-Profiler Engineer',
          response:
            'Every non-static inner object secretly keeps a reference to its enclosing document. Even after the pipeline discards the document variable, the cached Span pins all 20 MB on the heap, causing a classic memory leak.',
        },
        {
          persona: 'Serialization Specialist',
          response:
            'Non-static inner classes can also break JSON/binary serialization because frameworks trip over the hidden synthetic Outer.this field.',
        },
        {
          persona: 'API Designer',
          response:
            'Requiring outer.new Helper() makes callers allocate dummy outer objects just to construct a value pair like Span(0, 5), hurting clarity and testability.',
        },
      ],
    },
  },
];
