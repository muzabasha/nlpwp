import type { TopicContent } from '@/types/nlp';

export const unit2OopBTopics: TopicContent[] = [
  // =========================================================================
  // Topic 17: Documentation Comments (Javadoc)
  // =========================================================================
  {
    id: 'u2-17',
    unitId: 'unit-2',
    order: 17,
    slug: 'documentation-comments',
    title: 'Documentation Comments',
    subtitle: 'Writing machine-readable Javadoc contracts for modular Java NLP libraries',
    track: 'java-oop',
    estimatedMinutes: 30,
    coMapping: ['CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Distinguish Javadoc comments (/** ... */) from single-line (//) and block (/* ... */) comments and place them accurately on Java declarations.',
      'Apply standard block tags (@param, @return, @throws, @author, @version, @since, @deprecated, @see) and inline tags ({@code}, {@link}) to document NLP classes.',
      'Generate and lint HTML API documentation using the JDK javadoc tool with -Xdoclint:all.',
      'Contrast Java compile-time Javadoc extraction with Python runtime docstrings (__doc__ and help()).',
    ],
    analogy: {
      title: 'Medicine Leaflet Inside Every API Box',
      everydayExample:
        'Before prescribing or swallowing a tablet, a pharmacist reads the standardized leaflet: active ingredient, exact dosage, expected effect, side effects, and when not to take it.',
      nlpMapping:
        'Javadoc is the standardized leaflet attached to every Java NLP class and method — spelling out inputs (@param), outputs (@return), failure conditions (@throws), and deprecation replacements (@deprecated) in a uniform format.',
      keyTakeaway:
        'Good code comments explain why a line exists for the author; Javadoc specifies how everyone else can safely call your API without opening the source file.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'In Java, Documentation Comments — universally called Javadoc comments — are specially delimited comments starting with /** and ending with */. Unlike ordinary comments ignored by all tools, Javadoc comments are parsed by the JDK javadoc utility directly from .java source files to generate browsable, hyperlinked HTML API reference sites (the exact format used by the official Java SE documentation).',
      keyPoints: [
        'Three Java comment forms exist: // (single-line), /* ... */ (implementation block comment), and /** ... */ (Javadoc API comment). Only /** ... */ placed immediately before a package, class, interface, enum, constructor, field, or method is recognized.',
        'Every Javadoc comment has two optional parts: a main description (starting with a crisp summary sentence ending at the first period) followed by structured block tags beginning with @.',
        'Common block tags include @param (parameter meaning, never its type — Java already knows the static type), @return (return value semantics), @throws (exception condition), @author, @version, @since, @deprecated, and @see.',
        'Inline tags sit inside braces within prose: {@code text} renders monospace code safely without HTML escaping headaches, while {@link Class#method()} creates clickable cross-references.',
        'Javadoc comments are stripped during compilation into .class bytecode; they are source-level documentation artifacts rather than runtime objects inside the JVM.',
      ],
      terminology: [
        {
          term: 'Javadoc',
          definition:
            'Both the /** ... */ comment specification and the JDK command-line tool that parses those comments into HTML API documentation.',
        },
        {
          term: 'Block Tag',
          definition:
            'A line-leading metadata marker such as @param, @return, or @throws placed after the main Javadoc description.',
        },
        {
          term: 'Inline Tag',
          definition:
            'A brace-enclosed directive such as {@code ...} or {@link ...} embedded inside description sentences.',
        },
        {
          term: 'Doclint',
          definition:
            'JDK validation checker (-Xdoclint:all) that flags missing @param tags, broken {@link} targets, or invalid HTML inside Javadoc.',
        },
        {
          term: 'Summary Sentence',
          definition:
            'The first sentence of a Javadoc comment (up to the first period followed by whitespace), extracted into overview tables.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'NLP preprocessing modules are shared across data engineers, evaluators, and backend services. An undocumented tokenizer hides critical assumptions: Does it lowercase Unicode? Does it strip apostrophes inside contractions? Does it throw an exception on null input? Javadoc turns those implicit assumptions into an explicit, browsable contract.',
      realWorldHook:
        'Enterprise Java NLP frameworks such as Apache OpenNLP, Stanford CoreNLP, and Apache Lucene ship thousands of classes whose usability depends on accurate Javadoc pages showing exact tokenization rules, thread-safety guarantees, and exception behavior.',
      careerRelevance:
        'Pull requests in production Java repositories routinely fail CI checks if public classes or methods lack valid Javadoc or trigger -Xdoclint warnings. Mastering Javadoc prepares you for SDK engineering, open-source contribution, and clean API handoffs.',
    },
    problemStatement: {
      statement:
        'A team is building a reusable Java NLP preprocessing library containing TextCleaner, TokenFrequencyDoc, and SentimentRule. Currently, callers must inspect implementation bodies to discover how null inputs, punctuation stripping, empty documents, and deprecated normalizers behave. Document the public API using strict, valid Javadoc comments and verify it with doclint rules.',
      inputs:
        'Raw Java 17 NLP source files (InvalidTextInputException.java, TextCleaner.java, TokenFrequencyDoc.java, SentimentRule.java) with raw strings, stopword sets, and sample reviews.',
      expectedOutput:
        'Compilable Java 17 classes with complete Javadoc comments (@param, @return, @throws, @since, @deprecated, {@code}, {@link}) that pass javadoc -Xdoclint:all cleanly and produce accurate runtime NLP outputs.',
      keyChallenges: [
        'Keeping documentation synchronized with static signatures (e.g., documenting every parameter and checked/unchecked exception condition).',
        'Avoiding redundant restatements like "@param text the text" in favor of actionable preconditions, normalization rules, and edge-case behavior.',
        'Escaping HTML entities or wrapping literal regex/code tokens inside {@code ...} so the javadoc parser does not reject characters like < or >.',
        'Placing annotations carefully and never interposing stray statements or block comments between a Javadoc comment and its target declaration.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-17-rq1',
        question:
          'Why does a Javadoc @param tag omit the parameter data type (unlike some Python docstring styles)?',
        hint: 'Consider what the Java compiler and javadoc parser already extract from a method signature.',
        explanation:
          'Because Java is statically typed, the javadoc tool reads exact parameter and return types directly from the compiled declaration signature (e.g., public List<String> tokenize(String text)). Repeating the type in prose invites drift whenever a signature changes.',
        sampleAnswer:
          'Java declares static types directly in the method signature, so javadoc renders them automatically in the HTML header. Repeating the type in @param is redundant and can become outdated if the signature is refactored.',
      },
      {
        id: 'u2-17-rq2',
        question:
          'What happens if a developer places a /** ... */ comment inside a method body or right before a local variable?',
        hint: 'Think about what API surface the javadoc tool publishes.',
        explanation:
          'The javadoc tool only generates documentation for declarations (packages, classes, interfaces, enums, constructors, fields, and methods). A /** ... */ placed inside a method body is syntactically ignored as an ordinary comment and never appears in generated HTML.',
        sampleAnswer:
          'Inside a method body, /** ... */ is treated just like a normal /* ... */ comment and ignored by the javadoc tool because local variables are internal implementation details, not part of the public API.',
      },
      {
        id: 'u2-17-rq3',
        question:
          'When deprecating an older NLP normalizer method, why should @deprecated always be paired with @Deprecated annotation and {@link}?',
        hint: 'Think about both compile-time warnings and human migration.',
        explanation:
          'The @Deprecated annotation makes javac emit compiler warnings to callers, while the @deprecated Javadoc tag explains why the method is obsolete and uses {@link} to point developers directly to the replacement method.',
        sampleAnswer:
          'The @Deprecated annotation triggers compiler warnings during builds, while the @deprecated Javadoc tag with {@link} tells developers the reason for removal and guides them immediately to the preferred replacement API.',
      },
    ],
    methodology: {
      overview:
        'Authoring professional Javadoc follows a disciplined contract-first workflow: place the doc comment directly above the declaration, write a concise summary sentence, elaborate on behavior/edge cases using safe inline tags, list all block tags in canonical order (@param, @return, @throws, @see, @since, @deprecated), and validate with the JDK javadoc tool.',
      algorithmSteps: [
        'Identify the target API element (class, interface, constructor, field, or method) and choose appropriate visibility (-public, -protected, or -private).',
        'Open a /** ... */ comment immediately above the declaration (with no blank code or regular comment between them; annotations may sit below the Javadoc).',
        'Write a crisp, third-person summary sentence ending with a period (e.g., "Normalizes raw text by lowercasing and collapsing whitespace.").',
        'Add optional detail paragraphs using HTML <p> tags, {@code ...} for literal strings/tokens, and {@link ...} for cross-references.',
        'Document every parameter with @param name description, return semantics with @return description (omit for void), and failure triggers with @throws ExceptionType condition.',
        'Run javadoc -d docs -Xdoclint:all *.java to generate static HTML documentation and fix every reported warning or broken tag.',
      ],
      ipoDemo: [
        {
          stage: 'Source Parsing',
          input: 'TextCleaner.java containing /** ... */ comments & Java signatures',
          operation: 'JDK javadoc parser pairs each doc comment with its AST declaration',
          output: 'Structured doc tree of classes, methods, signatures, and tags',
        },
        {
          stage: 'Tag Validation',
          input: 'Parsed @param, @return, @throws, {@link} tags',
          operation: 'Doclint checks parameter names, link targets, and HTML validity',
          output: 'Zero warnings/errors report (or exact line numbers to fix)',
        },
        {
          stage: 'HTML Generation',
          input: 'Validated doc tree + JDK standard doclet',
          operation: 'Renders summary tables, cross-links, and deprecated index',
          output: 'docs/index.html and per-class API pages',
        },
        {
          stage: 'Bytecode Compilation',
          input: 'Same TextCleaner.java source file',
          operation: 'javac compiles executable logic and strips all comments',
          output: 'Compact TextCleaner.class (zero doc text stored at runtime)',
        },
      ],
      diagram: {
        title: 'Anatomy of a Java Javadoc Comment',
        caption:
          'Standard top-to-bottom structure parsed by the JDK javadoc utility into HTML API docs.',
        type: 'flow',
        nodes: [
          { id: 'open', label: '/** Delimiter', sublabel: 'Starts doc comment', highlight: true },
          { id: 'summary', label: 'Summary Sentence', sublabel: 'Ends at first period' },
          { id: 'detail', label: 'Detail + Inline Tags', sublabel: '{@code} and {@link}' },
          { id: 'tags', label: 'Block Tags', sublabel: '@param, @return, @throws' },
          { id: 'tool', label: 'javadoc -Xdoclint:all', sublabel: 'Static HTML output', highlight: true },
        ],
      },
      javaVsPythonNote:
        'Java Javadoc vs. Python Docstrings (strictly separate mechanisms): In Java, documentation uses /** ... */ placed BEFORE the declaration, uses structured tags (@param, @return, @throws, @see, {@link}, {@code}), omits types from @param because signatures are statically typed, and is STRIPPED by javac — Javadoc exists only in source files and generated HTML docs (not at runtime in the JVM). In Python, a docstring is a string literal ("""...""") placed as the FIRST statement INSIDE a module, class, or def body; Python stores it directly in memory as the __doc__ attribute, making it inspectable at runtime via help(func) or inspect.getdoc(func). Because Python is dynamically typed, teams rely on conventions (Google, NumPy, or reST docstrings) paired with optional PEP 484 type hints rather than a single compiler-checked tag grammar.',
    },
    realWorldApplications: [
      {
        domain: 'Open-Source NLP Libraries',
        application:
          'Apache OpenNLP, Stanford CoreNLP, and Apache Lucene publish full Javadoc portals for tokenizers, stemmers, analyzers, and taggers.',
        impact:
          'Enables thousands of developers to integrate linguistic pipelines accurately without digging through complex source implementations.',
      },
      {
        domain: 'Enterprise Search SDKs',
        application:
          'Elasticsearch and Solr Java clients document analyzer chains, exception contracts, and thread-safety rules via Javadoc.',
        impact:
          'Prevents silent production bugs such as passing unescaped text or mutating non-thread-safe tokenizers across threads.',
      },
      {
        domain: 'IDE Developer Productivity',
        application:
          'IntelliJ IDEA, VS Code, and Eclipse render Javadoc popups on hover and auto-complete @link targets and deprecation strikethroughs.',
        impact:
          'Cuts onboarding time and catches API misuse (such as deprecated normalizers) directly while typing.',
      },
      {
        domain: 'CI/CD Quality Gates',
        application:
          'Maven and Gradle builds run javadoc -Xdoclint:all on every release artifact published to Maven Central.',
        impact:
          'Guarantees that published libraries ship complete, syntactically valid HTML documentation alongside .jar binaries.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-17-java-javadoc.ipynb',
      primaryLanguage: 'java',
      overview:
        'Install OpenJDK on Google Colab, write NLP Java classes documented with complete Javadoc tags, compile and run them, inspect the contrast with Python docstrings in Cell 7, and verify contract-driven sentiment evaluation.',
      cells: [
        {
          cellNumber: 1,
          title: 'Install JDK and Javadoc Tool on Colab',
          language: 'python',
          code: `# Install OpenJDK (includes javac, java, and javadoc)
!apt-get update -qq && apt-get install -y -qq default-jdk
!javac -version
!javadoc --version`,
          explanation:
            'Google Colab defaults to a Python runtime. This cell installs default-jdk quietly so you can compile Java 17 source files and run the javadoc generator.',
          expectedOutput: `javac 17.0.x
javadoc 17.0.x`,
        },
        {
          cellNumber: 2,
          title: 'Documenting a Custom NLP Checked Exception',
          language: 'java',
          code: `// File: InvalidTextInputException.java
/**
 * Signals that raw text supplied to an NLP preprocessor is null or blank.
 *
 * <p>Callers should validate user-submitted documents before invoking
 * tokenization or normalization routines, or catch this exception to
 * apply a fallback strategy.
 *
 * @author NLP Course Team
 * @version 1.0
 * @since 2026-01
 */
public class InvalidTextInputException extends Exception {

    /**
     * Creates a new exception describing why the input text was rejected.
     *
     * @param message concise explanation of the validation failure
     */
    public InvalidTextInputException(String message) {
        super(message);
    }
}`,
          explanation:
            'Shows class-level and constructor-level Javadoc using <p>, @author, @version, @since, and @param. Notice the parameter type String is omitted in @param because javac already knows it.',
          expectedOutput:
            'Compiles cleanly with: javac InvalidTextInputException.java (no runtime output).',
        },
        {
          cellNumber: 3,
          title: 'Documenting an NLP TextCleaner Utility with All Core Tags',
          language: 'java',
          code: `// File: TextCleaner.java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

/**
 * Normalizes and tokenizes noisy English text for downstream NLP tasks.
 *
 * <p>Provides Unicode-safe lowercasing using {@link Locale#ROOT}, whitespace
 * collapsing, and punctuation stripping. Instances are stateless and safe to
 * reuse across documents.
 *
 * @author NLP Course Team
 * @version 1.2
 * @since 2026-01
 */
public class TextCleaner {

    /** Default regular expression matching non-letter, non-digit delimiters. */
    public static final String DEFAULT_SPLIT_REGEX = "[^A-Za-z0-9']+";

    /**
     * Creates a default {@code TextCleaner} instance.
     */
    public TextCleaner() {
        // No mutable configuration required
    }

    /**
     * Normalizes raw input text by trimming edges, lowercasing, and collapsing runs of whitespace.
     *
     * <p>Example: {@code "  Hello,   NLP!  "} becomes {@code "hello, nlp!"}.
     *
     * @param rawText untrusted input document to normalize; must not be {@code null} or blank
     * @return lowercased text with internal whitespace collapsed to single spaces
     * @throws InvalidTextInputException if {@code rawText} is {@code null} or whitespace-only
     */
    public String normalize(String rawText) throws InvalidTextInputException {
        if (rawText == null || rawText.trim().isEmpty()) {
            throw new InvalidTextInputException("Input text must not be null or blank.");
        }
        return rawText.trim().toLowerCase(Locale.ROOT).replaceAll("\\\\s+", " ");
    }

    /**
     * Splits normalized text into non-empty word tokens using {@value #DEFAULT_SPLIT_REGEX}.
     *
     * @param rawText input sentence or paragraph to tokenize
     * @return ordered list of lowercase word tokens; never {@code null}
     * @throws InvalidTextInputException if {@code rawText} is {@code null} or blank
     * @see #normalize(String)
     */
    public List<String> tokenize(String rawText) throws InvalidTextInputException {
        String cleaned = normalize(rawText);
        List<String> tokens = new ArrayList<>();
        for (String piece : cleaned.split(DEFAULT_SPLIT_REGEX)) {
            if (!piece.isEmpty()) {
                tokens.add(piece);
            }
        }
        return tokens;
    }

    /**
     * Splits text strictly on single spaces without stripping punctuation.
     *
     * @param text input line to split
     * @return list of whitespace-delimited chunks
     * @deprecated Use {@link #tokenize(String)} for robust punctuation handling.
     */
    @Deprecated
    public List<String> legacySplit(String text) {
        return Arrays.asList(text.trim().split(" "));
    }
}`,
          explanation:
            'Demonstrates Javadoc on a class, constant field, constructor, active methods, and a deprecated method. Notice inline tags {@link Locale#ROOT}, {@code ...}, {@value #DEFAULT_SPLIT_REGEX}, plus @see and @Deprecated paired with @deprecated.',
          expectedOutput:
            'Compiles cleanly with: javac InvalidTextInputException.java TextCleaner.java',
        },
        {
          cellNumber: 4,
          title: 'Cross-Referencing Classes and Documenting Generics',
          language: 'java',
          code: `// File: TokenFrequencyDoc.java
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Computes lexical frequency statistics over tokens produced by {@link TextCleaner}.
 *
 * @since 2026-01
 * @see TextCleaner#tokenize(String)
 */
public class TokenFrequencyDoc {

    /**
     * Builds an insertion-ordered frequency map for the supplied token list.
     *
     * @param tokens list of normalized tokens; must not be {@code null}
     * @return map from each unique token type to its occurrence count
     * @throws IllegalArgumentException if {@code tokens} is {@code null}
     */
    public Map<String, Integer> countFrequencies(List<String> tokens) {
        if (tokens == null) {
            throw new IllegalArgumentException("Token list must not be null.");
        }
        Map<String, Integer> freq = new LinkedHashMap<>();
        for (String token : tokens) {
            freq.put(token, freq.getOrDefault(token, 0) + 1);
        }
        return freq;
    }

    /**
     * Computes the Type-Token Ratio (unique vocabulary size divided by total token count).
     *
     * @param tokens token sequence to measure; may be empty
     * @return value in {@code [0.0, 1.0]}, or {@code 0.0} when {@code tokens} is empty
     * @throws IllegalArgumentException if {@code tokens} is {@code null}
     */
    public double typeTokenRatio(List<String> tokens) {
        if (tokens == null) {
            throw new IllegalArgumentException("Token list must not be null.");
        }
        if (tokens.isEmpty()) {
            return 0.0;
        }
        return (double) countFrequencies(tokens).size() / tokens.size();
    }
}`,
          explanation:
            'Shows how to document generic collections (Map<String, Integer>), range guarantees like [0.0, 1.0], unchecked exceptions (@throws IllegalArgumentException), and cross-class {@link TextCleaner} references.',
          expectedOutput:
            'Compiles cleanly with: javac InvalidTextInputException.java TextCleaner.java TokenFrequencyDoc.java',
        },
        {
          cellNumber: 5,
          title: 'Executing the Documented NLP Classes',
          language: 'java',
          code: `// File: JavadocDemo.java
import java.util.List;
import java.util.Map;

/**
 * Driver program exercising {@link TextCleaner} and {@link TokenFrequencyDoc}.
 */
public class JavadocDemo {

    /**
     * Runs sample normalization, tokenization, frequency counting, and error handling.
     *
     * @param args command-line arguments (unused)
     */
    public static void main(String[] args) {
        TextCleaner cleaner = new TextCleaner();
        TokenFrequencyDoc stats = new TokenFrequencyDoc();

        String sample = "  NLP makes Java APIs readable; clean APIs make NLP reliable!  ";
        try {
            String normalized = cleaner.normalize(sample);
            List<String> tokens = cleaner.tokenize(sample);
            Map<String, Integer> freq = stats.countFrequencies(tokens);
            double ttr = stats.typeTokenRatio(tokens);

            System.out.println("Normalized : " + normalized);
            System.out.println("Tokens     : " + tokens);
            System.out.println("Count      : " + tokens.size() + " | Unique: " + freq.size());
            System.out.printf("TTR        : %.2f%n", ttr);
            System.out.println("Frequencies: " + freq);

            // Trigger documented checked exception
            cleaner.normalize("   ");
        } catch (InvalidTextInputException ex) {
            System.out.println("Caught documented exception: " + ex.getMessage());
        }
    }
}`,
          explanation:
            'Verifies that the runtime behavior matches every Javadoc guarantee: whitespace collapse, punctuation removal, TTR calculation, and InvalidTextInputException on blank input.',
          expectedOutput: `Normalized : nlp makes java apis readable; clean apis make nlp reliable!
Tokens     : [nlp, makes, java, apis, readable, clean, apis, make, nlp, reliable]
Count      : 10 | Unique: 8
TTR        : 0.80
Frequencies: {nlp=2, makes=1, java=1, apis=2, readable=1, clean=1, make=1, reliable=1}
Caught documented exception: Input text must not be null or blank.`,
        },
        {
          cellNumber: 6,
          title: 'Comment Forms & Doclint Discipline Demo',
          language: 'java',
          code: `// File: DocLintExample.java
/**
 * Contrasts Javadoc comments with implementation comments inside an NLP helper.
 *
 * <p>Run {@code javadoc -d docs -Xdoclint:all DocLintExample.java} to verify
 * that zero Javadoc errors or warnings are emitted.
 */
public class DocLintExample {

    /* Block comment: explains internal design, ignored by javadoc tool. */
    private static final double MIN_CONFIDENCE = 0.5;

    /**
     * Converts a raw logit score into a coarse label.
     *
     * @param score signed rule score where positive values indicate positive sentiment
     * @return {@code "POSITIVE"} if {@code score >= 0.5}, {@code "NEGATIVE"} if
     *         {@code score <= -0.5}, otherwise {@code "NEUTRAL"}
     */
    public static String classifyScore(double score) {
        // Single-line comment: explains threshold check inside body
        if (score >= MIN_CONFIDENCE) {
            return "POSITIVE";
        }
        if (score <= -MIN_CONFIDENCE) {
            return "NEGATIVE";
        }
        return "NEUTRAL";
    }

    /**
     * Prints classification results for three boundary scores.
     *
     * @param args command-line arguments (unused)
     */
    public static void main(String[] args) {
        /** This comment is inside a method body, so javadoc ignores it. */
        double[] scores = {1.2, 0.1, -0.8};
        for (double s : scores) {
            System.out.println(s + " -> " + classifyScore(s));
        }
    }
}`,
          explanation:
            'Shows all three Java comment styles in one file and reminds you that running javadoc -d docs -Xdoclint:all catches mismatched @param names, unescaped HTML, or broken links.',
          expectedOutput: `1.2 -> POSITIVE
0.1 -> NEUTRAL
-0.8 -> NEGATIVE`,
        },
        {
          cellNumber: 7,
          title: 'Python Conceptual Equivalent: Runtime Docstrings vs. Javadoc',
          language: 'python',
          code: `import inspect

def normalize_text(raw_text: str) -> str:
    """Normalize raw text by trimming, lowercasing, and collapsing whitespace.

    Args:
        raw_text: Untrusted input document to normalize; must not be blank.

    Returns:
        Lowercased text with single-space separators.

    Raises:
        ValueError: If raw_text is empty or whitespace-only.
    """
    if not raw_text or not raw_text.strip():
        raise ValueError("Input text must not be empty or blank.")
    return " ".join(raw_text.lower().split())

print("Result :", normalize_text("  Hello,   Python NLP!  "))
print("--- Runtime __doc__ (impossible on Java .class bytecode) ---")
print(inspect.getdoc(normalize_text))`,
          explanation:
            'Unlike Java Javadoc (stripped by javac and turned into static HTML by the javadoc CLI), Python docstrings are live runtime strings stored in __doc__ and readable with help() or inspect.getdoc().',
          expectedOutput: `Result : hello, python nlp!
--- Runtime __doc__ (impossible on Java .class bytecode) ---
Normalize raw text by trimming, lowercasing, and collapsing whitespace.

Args:
    raw_text: Untrusted input document to normalize; must not be blank.

Returns:
    Lowercased text with single-space separators.

Raises:
    ValueError: If raw_text is empty or whitespace-only.`,
        },
        {
          cellNumber: 8,
          title: 'Documented SentimentRule Contract Verification',
          language: 'java',
          code: `// File: NlpApiSummary.java
import java.util.Locale;
import java.util.Set;

/**
 * Evaluates a lexicon-based sentiment rule and demonstrates contract verification.
 */
public class NlpApiSummary {

    private final Set<String> positiveTerms;
    private final Set<String> negativeTerms;

    /**
     * Constructs a rule with immutable sentiment lexicons.
     *
     * @param positiveTerms lowercase words carrying positive polarity
     * @param negativeTerms lowercase words carrying negative polarity
     * @throws IllegalArgumentException if either lexicon is {@code null}
     */
    public NlpApiSummary(Set<String> positiveTerms, Set<String> negativeTerms) {
        if (positiveTerms == null || negativeTerms == null) {
            throw new IllegalArgumentException("Lexicon sets must not be null.");
        }
        this.positiveTerms = Set.copyOf(positiveTerms);
        this.negativeTerms = Set.copyOf(negativeTerms);
    }

    /**
     * Scores a review by subtracting negative keyword hits from positive hits.
     *
     * @param review raw customer review text
     * @return integer polarity score (positive minus negative match count)
     * @throws IllegalArgumentException if {@code review} is {@code null}
     */
    public int evaluate(String review) {
        if (review == null) {
            throw new IllegalArgumentException("Review text must not be null.");
        }
        int score = 0;
        String[] words = review.toLowerCase(Locale.ROOT).split("[^a-z]+");
        for (String w : words) {
            if (positiveTerms.contains(w)) score++;
            if (negativeTerms.contains(w)) score--;
        }
        return score;
    }

    /**
     * Runs the documented rule over three sample reviews.
     *
     * @param args command-line arguments (unused)
     */
    public static void main(String[] args) {
        NlpApiSummary rule = new NlpApiSummary(
            Set.of("fast", "clear", "helpful", "accurate"),
            Set.of("slow", "confusing", "broken")
        );
        String[] reviews = {
            "Fast and accurate tokenizer with helpful docs!",
            "Confusing setup and slow processing.",
            "Standard library release."
        };
        for (String r : reviews) {
            System.out.println("Score=" + rule.evaluate(r) + " | " + r);
        }
    }
}`,
          explanation:
            'Brings Javadoc contracts and defensive implementation together in a SentimentRule-style class: immutable copies with Set.copyOf, explicit null checks matching @throws, and predictable polarity scoring.',
          expectedOutput: `Score=3 | Fast and accurate tokenizer with helpful docs!
Score=-2 | Confusing setup and slow processing.
Score=0 | Standard library release.`,
        },
      ],
    },
    challenge: {
      id: 'u2-17-ch1',
      title: 'Document a Complete StopwordFilter API',
      problem:
        'Write a Java 17 class named StopwordFilter that removes configured stopwords from a list of tokens and supports case-insensitive matching. Every public class, constructor, constant, and method must have valid Javadoc passing javadoc -Xdoclint:all with zero warnings.',
      input:
        'Stopwords: {"the", "is", "a", "and"}; Tokens: ["The", "NLP", "Pipeline", "is", "Clean", "and", "Fast"]',
      expectedOutput: 'Filtered tokens: [NLP, Pipeline, Clean, Fast] (removed: 3)',
      constraints: [
        'Use /** ... */ Javadoc on the class, constant, constructor, and every public method.',
        'Include @param, @return, @throws, @since, and at least one {@code} and {@link} tag.',
        'Do not repeat parameter types inside @param descriptions.',
        'Ensure javadoc -d docs -Xdoclint:all StopwordFilter.java reports zero warnings.',
      ],
      hints: [
        'Store lowercased copies of stopwords inside a Set<String> during construction.',
        'Document null-input behavior explicitly with @throws IllegalArgumentException.',
        'Keep the first sentence of each doc comment concise and period-terminated.',
      ],
      evaluationCriteria: [
        'Correct Java 17 syntax and accurate filtering output.',
        'Zero missing or mismatched Javadoc tags under -Xdoclint:all.',
        'Meaningful preconditions, edge cases, and return guarantees rather than trivial comments.',
        'Proper use of inline {@code} and {@link} tags.',
      ],
      sampleSolution: `// File: StopwordFilter.java
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Removes configured stopwords from token sequences using case-insensitive matching.
 *
 * @author Student Solution
 * @version 1.0
 * @since 2026-01
 */
public class StopwordFilter {

    /** Default minimum token length retained when callers request length info. */
    public static final int DEFAULT_MIN_LENGTH = 1;

    private final Set<String> stopwords;

    /**
     * Constructs a filter from a collection of stopwords.
     *
     * @param stopwords words to remove regardless of letter casing; must not be {@code null}
     * @throws IllegalArgumentException if {@code stopwords} is {@code null}
     */
    public StopwordFilter(Set<String> stopwords) {
        if (stopwords == null) {
            throw new IllegalArgumentException("Stopword set must not be null.");
        }
        this.stopwords = new HashSet<>();
        for (String w : stopwords) {
            if (w != null) {
                this.stopwords.add(w.toLowerCase(Locale.ROOT));
            }
        }
    }

    /**
     * Filters stopwords out of {@code tokens} while preserving original casing and order.
     *
     * @param tokens input token list; must not be {@code null}
     * @return new list containing only non-stopword tokens
     * @throws IllegalArgumentException if {@code tokens} is {@code null}
     * @see #isStopword(String)
     */
    public List<String> apply(List<String> tokens) {
        if (tokens == null) {
            throw new IllegalArgumentException("Tokens must not be null.");
        }
        List<String> kept = new ArrayList<>();
        for (String token : tokens) {
            if (token != null && !isStopword(token)) {
                kept.add(token);
            }
        }
        return kept;
    }

    /**
     * Checks whether a single token matches the configured stopword set.
     *
     * @param token word to inspect; must not be {@code null}
     * @return {@code true} if the lowercased token is a stopword, {@code false} otherwise
     * @throws IllegalArgumentException if {@code token} is {@code null}
     */
    public boolean isStopword(String token) {
        if (token == null) {
            throw new IllegalArgumentException("Token must not be null.");
        }
        return stopwords.contains(token.toLowerCase(Locale.ROOT));
    }

    /**
     * Demonstrates {@link #apply(List)} on a sample sentence.
     *
     * @param args command-line arguments (unused)
     */
    public static void main(String[] args) {
        StopwordFilter filter = new StopwordFilter(Set.of("the", "is", "a", "and"));
        List<String> tokens = List.of("The", "NLP", "Pipeline", "is", "Clean", "and", "Fast");
        List<String> kept = filter.apply(tokens);
        System.out.println("Filtered tokens: " + kept + " (removed: " + (tokens.size() - kept.size()) + ")");
    }
}`,
      language: 'java',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Suppose a startup replaces all Javadoc comments with AI-generated summaries right before shipping. What risks remain, and which details should a human NLP engineer still verify personally?',
      pairGuidance:
        'Think individually for 2 minutes about edge cases (null handling, Unicode locale, thread safety). Pair up to compare Javadoc vs. Python __doc__ tradeoffs. Share one concrete contract rule that tests and docstrings must agree on.',
      sampleResponses: [
        {
          persona: 'API Architect',
          response:
            'AI can describe the happy path easily, but humans must verify subtle guarantees like Locale.ROOT lowercasing, immutability of returned lists, and whether regex splitting preserves hyphenated words or contractions.',
        },
        {
          persona: 'Python-to-Java Learner',
          response:
            'Coming from Python, I assumed I could read Javadoc at runtime via reflection like __doc__. Realizing Javadoc is source-only taught me to run -Xdoclint:all in CI and write runtime exception messages that are just as clear.',
        },
      ],
    },
  },

  // =========================================================================
  // Topic 18: Interfaces
  // =========================================================================
  {
    id: 'u2-18',
    unitId: 'unit-2',
    order: 18,
    slug: 'interfaces',
    title: 'Interfaces',
    subtitle: 'Designing swappable NLP contracts using Java interfaces and multiple inheritance of type',
    track: 'java-oop',
    estimatedMinutes: 35,
    coMapping: ['CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Declare Java interfaces with implicit public abstract methods and public static final constants.',
      'Implement single and multiple interfaces with implements and @Override, and extend interfaces using extends.',
      'Build decoupled NLP pipelines (TokenizerStrategy, TextFilter, TokenPipeline) by programming to interfaces rather than concrete classes.',
      'Contrast Java nominal interfaces against Python abc.ABC and typing.Protocol.',
    ],
    analogy: {
      title: 'Universal USB-C Port on a Laptop',
      everydayExample:
        'A laptop does not care whether you plug in a keyboard, storage drive, or microphone — as long as the device conforms to the USB-C physical and electrical specification, it works seamlessly.',
      nlpMapping:
        'A Java TokenPipeline is the laptop port, TokenizerStrategy is the USB-C specification, and WhitespaceTokenizer or RegexWordTokenizer are interchangeable devices that implement the contract.',
      keyTakeaway:
        'Program to the interface (what a component can do), not the concrete class (how it internally does it).',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'In Java, an interface defines a pure behavioral contract — specifying method signatures and constants that implementing classes promise to fulfill using the implements keyword. Because Java classes allow only single inheritance (one extends superclass) to avoid diamond state ambiguity, interfaces serve as Java’s mechanism for multiple inheritance of type: a single class can implement any number of interfaces simultaneously.',
      keyPoints: [
        'Every abstract method declared in an interface is implicitly public and abstract, even if you omit those keywords.',
        'Every field declared in an interface is implicitly public, static, and final — making it a compile-time constant rather than per-object mutable state.',
        'Interfaces cannot be instantiated directly with new InterfaceName() (unless you create an anonymous class implementing them).',
        'A class can extend at most one superclass, yet implement multiple interfaces: class KeywordRule extends BaseRule implements SentimentScorer, Auditable.',
        'Interfaces themselves support multiple inheritance via extends: interface DetailedTokenizer extends TokenizerStrategy, Reportable.',
        'Java uses nominal typing: a class satisfies an interface ONLY if it explicitly declares implements InterfaceName — having matching method names by coincidence does not count.',
      ],
      terminology: [
        {
          term: 'Interface',
          definition:
            'A Java reference type specifying a contract of methods (and constants) that implementing classes agree to provide.',
        },
        {
          term: 'Nominal Typing',
          definition:
            'Type compatibility determined by explicit declaration (implements TokenizerStrategy) rather than matching method shapes alone.',
        },
        {
          term: 'Programming to an Interface',
          definition:
            'Declaring variables, fields, and parameters with the interface type so concrete implementations can be swapped without modifying callers.',
        },
        {
          term: 'Multiple Inheritance of Type',
          definition:
            'Allowing a single class to promise several independent behavioral contracts by implementing multiple interfaces.',
        },
        {
          term: 'Marker Interface',
          definition:
            'An interface with no methods (e.g., java.io.Serializable) used to tag a class with metadata checked by frameworks or the JVM.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Real NLP systems evolve constantly: week one uses whitespace splitting, week three switches to regex tokenization for punctuation and contractions, and week ten plugs in a subword tokenizer. Without interfaces, swapping strategies forces edits across every pipeline class and test suite.',
      realWorldHook:
        'The Java Collections Framework itself relies on interfaces (List, Set, Map, Queue, Comparable). Similarly, Apache OpenNLP exposes Tokenizer and SentenceDetector interfaces so domain-specific models drop into production search engines with zero caller rewrites.',
      careerRelevance:
        'Dependency inversion via interfaces is the backbone of Spring Boot services, unit testing with mocks/fakes, and maintainable enterprise NLP microservices.',
    },
    problemStatement: {
      statement:
        'Design a modular Java NLP TokenPipeline that tokenizes raw sentences and filters out noisy tokens without hardcoding a specific tokenizer or filter class. Allow callers to swap WhitespaceTokenizer for RegexWordTokenizer and compose different TextFilter implementations seamlessly.',
      inputs:
        'Raw English sentence such as "Don\'t wait! NLP 101 builds clean, modular Java pipelines." plus interchangeable TokenizerStrategy and TextFilter objects.',
      expectedOutput:
        'Two distinct token streams produced by the exact same TokenPipeline code simply by passing different interface implementations, plus a multi-interface SentimentScorer demonstration.',
      keyChallenges: [
        'Remembering that interface methods are implicitly public — omitting public on an implementing method fails to compile with "attempting to assign weaker access privileges".',
        'Distinguishing interface constants (public static final) from instance state, which interfaces cannot hold.',
        'Ensuring callers reference TokenizerStrategy and TextFilter types rather than concrete class names inside TokenPipeline.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-18-rq1',
        question:
          'Why does a class implementing TokenizerStrategy fail to compile if it writes List<String> tokenize(String text) without the public keyword?',
        hint: 'Think about implicit visibility inside an interface versus inside a class.',
        explanation:
          'Inside an interface, abstract methods are implicitly public. Inside a class, omitting an access modifier yields package-private visibility. Java forbids overriding or implementing a method with weaker visibility than the contract declares.',
        sampleAnswer:
          'Because interface methods are implicitly public, omitting public in the implementing class makes it package-private, which illegally narrows access privileges.',
      },
      {
        id: 'u2-18-rq2',
        question:
          'Why does Java permit implementing multiple interfaces even though it forbids extending multiple classes?',
        hint: 'Compare state (instance fields) with pure behavior contracts.',
        explanation:
          'Multiple class inheritance creates ambiguity around duplicated instance fields, constructor ordering, and hidden mutable state (the classic diamond state problem). Traditional interfaces carry no instance fields or constructors, allowing safe multiple inheritance of type.',
        sampleAnswer:
          'Classes carry instance fields and constructors whose inheritance order would conflict in a diamond hierarchy; interfaces define contracts without instance state, so implementing several is safe and unambiguous.',
      },
      {
        id: 'u2-18-rq3',
        question:
          'If a Java class defines public List<String> tokenize(String text) with the exact right signature but forgets implements TokenizerStrategy, can it be passed to TokenPipeline?',
        hint: 'Think nominal typing versus Python duck typing.',
        explanation:
          'No. Java enforces nominal subtyping at compile time. Even when signatures match character-for-character, the compiler rejects the call unless the class explicitly declares implements TokenizerStrategy.',
        sampleAnswer:
          'No — Java is nominally typed. Without explicitly declaring implements TokenizerStrategy, the compiler treats the class as unrelated to the interface.',
      },
    ],
    methodology: {
      overview:
        'Apply interface-driven NLP architecture by defining narrow, single-purpose contracts (TokenizerStrategy, TextFilter), implementing each algorithm in its own focused class with @Override, and injecting those contracts into an orchestrating TokenPipeline.',
      algorithmSteps: [
        'Define TokenizerStrategy with a constant version tag and abstract tokenize(String) + strategyName() signatures.',
        'Define TextFilter with abstract boolean keep(String token).',
        'Implement concrete strategies (RegexWordTokenizer, StopwordAndLengthFilter, package-private WhitespaceTokenizer) using implements and @Override.',
        'Design TokenPipeline so its constructor and fields store ONLY interface types (TokenizerStrategy and List<TextFilter>).',
        'Execute the exact same pipeline logic with two different TokenizerStrategy implementations to verify polymorphism.',
        'Compose multiple interfaces (SentimentScorer, RuleMetadata) on a single rule class and extend interfaces using extends.',
      ],
      ipoDemo: [
        {
          stage: 'Raw Input',
          input: '"Don\'t wait! NLP 101 builds clean pipelines."',
          operation: 'Passed into TokenPipeline.process(text)',
          output: 'Unprocessed String',
        },
        {
          stage: 'Contract Dispatch',
          input: 'TokenizerStrategy reference',
          operation: 'JVM dispatches dynamically to RegexWordTokenizer.tokenize()',
          output: '["Don\'t", "wait", "NLP", "101", "builds", "clean", "pipelines"]',
        },
        {
          stage: 'Filter Loop',
          input: 'Each token + List<TextFilter>',
          operation: 'Calls filter.keep(token) polymorphically across all registered filters',
          output: '["Don\'t", "wait", "NLP", "builds", "clean", "pipelines"]',
        },
        {
          stage: 'Swapped Strategy',
          input: 'WhitespaceTokenizer injected instead',
          operation: 'Zero edits to TokenPipeline; punctuation stays attached',
          output: '["Don\'t", "wait!", "NLP", "101", "builds", "clean,", "pipelines."]',
        },
      ],
      diagram: {
        title: 'Decoupled NLP Pipeline Architecture via Interfaces',
        caption:
          'TokenPipeline depends only on interface contracts; concrete strategies plug in interchangeably.',
        type: 'architecture',
        nodes: [
          { id: 'pipe', label: 'TokenPipeline', sublabel: 'Uses contracts only', highlight: true },
          { id: 'itok', label: '<<interface>> TokenizerStrategy', sublabel: 'tokenize(String)' },
          { id: 'iflt', label: '<<interface>> TextFilter', sublabel: 'keep(String)' },
          { id: 'ws', label: 'WhitespaceTokenizer', sublabel: 'implements TokenizerStrategy' },
          { id: 'rx', label: 'RegexWordTokenizer', sublabel: 'implements TokenizerStrategy' },
          { id: 'sw', label: 'StopwordAndLengthFilter', sublabel: 'implements TextFilter' },
        ],
      },
      javaVsPythonNote:
        'Java interface vs. Python abc.ABC & typing.Protocol (strictly separate): Java interfaces use NOMINAL typing enforced by javac — a class must explicitly write implements TokenizerStrategy, methods are implicitly public abstract, fields are implicitly public static final, and a class may implement multiple interfaces while extending only one superclass. Python offers two distinct alternatives: (1) abc.ABC with @abstractmethod (nominal abstract base class supporting multiple class inheritance via MRO and raising TypeError only at runtime instantiation if a method is missing), and (2) typing.Protocol (structural subtyping / formal duck typing — if a class defines tokenize(self, text: str), static checkers like mypy accept it with NO inheritance required!).',
    },
    realWorldApplications: [
      {
        domain: 'Search & Indexing Engines',
        application:
          'Apache Lucene defines pluggable Tokenizer and TokenFilter contracts so English, Hindi, or code analyzers share one indexing pipeline.',
        impact:
          'Allows domain-specific linguistics to evolve independently of storage and ranking code.',
      },
      {
        domain: 'Automated Testing & Mocking',
        application:
          'Unit tests inject lightweight fake NLP classifiers or tokenizers implementing the same interface as production ML services.',
        impact:
          'Runs thousands of deterministic tests in milliseconds without calling external APIs or GPUs.',
      },
      {
        domain: 'Plugin & Microservice SDKs',
        application:
          'Java frameworks load custom SentimentRule or EntityExtractor plugins dynamically via ServiceLoader keyed to a public interface.',
        impact:
          'Customers add custom domain rules as separate JARs without recompiling the core engine.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-18-java-interfaces.ipynb',
      primaryLanguage: 'java',
      overview:
        'Create TokenizerStrategy and TextFilter interfaces, build concrete implementations, inject them into a polymorphic TokenPipeline, compare with Python abc.ABC and typing.Protocol in Cell 7, and finish with multiple interface implementation and interface inheritance.',
      cells: [
        {
          cellNumber: 1,
          title: 'Install JDK on Google Colab',
          language: 'python',
          code: `!apt-get update -qq && apt-get install -y -qq default-jdk
!javac -version`,
          explanation:
            'Installs OpenJDK 17 so every Java interface and implementing class compiles cleanly in Colab.',
          expectedOutput: 'javac 17.0.x',
        },
        {
          cellNumber: 2,
          title: 'Defining the TokenizerStrategy Contract',
          language: 'java',
          code: `// File: TokenizerStrategy.java
import java.util.List;

/**
 * Contract for splitting raw text into discrete linguistic tokens.
 * Fields are implicitly public static final; methods are implicitly public abstract.
 */
public interface TokenizerStrategy {

    String CONTRACT_VERSION = "1.0";

    List<String> tokenize(String text);

    String strategyName();
}`,
          explanation:
            'Declares an interface with one constant (implicitly public static final) and two abstract methods (implicitly public abstract). Any concrete class implementing it must provide public implementations of both.',
          expectedOutput: 'Compiles cleanly with: javac TokenizerStrategy.java',
        },
        {
          cellNumber: 3,
          title: 'Defining the TextFilter Contract',
          language: 'java',
          code: `// File: TextFilter.java
/**
 * Predicate contract deciding whether a candidate token remains in a pipeline.
 */
public interface TextFilter {

    boolean keep(String token);
}`,
          explanation:
            'Separating tokenization from filtering follows the Single Responsibility Principle and keeps each interface narrow and composable.',
          expectedOutput: 'Compiles cleanly with: javac TextFilter.java',
        },
        {
          cellNumber: 4,
          title: 'Implementing RegexWordTokenizer',
          language: 'java',
          code: `// File: RegexWordTokenizer.java
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Extracts alphanumeric tokens (preserving internal apostrophes) via regex.
 */
public class RegexWordTokenizer implements TokenizerStrategy {

    private static final Pattern WORD_PATTERN = Pattern.compile("[A-Za-z0-9']+");

    @Override
    public List<String> tokenize(String text) {
        List<String> tokens = new ArrayList<>();
        if (text == null || text.isBlank()) {
            return tokens;
        }
        Matcher matcher = WORD_PATTERN.matcher(text);
        while (matcher.find()) {
            tokens.add(matcher.group());
        }
        return tokens;
    }

    @Override
    public String strategyName() {
        return "RegexWordTokenizer (v" + CONTRACT_VERSION + ")";
    }
}`,
          explanation:
            'Implements TokenizerStrategy using explicit public methods annotated with @Override and directly references the inherited interface constant CONTRACT_VERSION.',
          expectedOutput:
            'Compiles cleanly with: javac TokenizerStrategy.java RegexWordTokenizer.java',
        },
        {
          cellNumber: 5,
          title: 'Implementing StopwordAndLengthFilter',
          language: 'java',
          code: `// File: StopwordAndLengthFilter.java
import java.util.Locale;
import java.util.Set;

/**
 * Retains tokens meeting a minimum length and absent from a stopword set.
 */
public class StopwordAndLengthFilter implements TextFilter {

    private final Set<String> stopwords;
    private final int minLength;

    public StopwordAndLengthFilter(Set<String> stopwords, int minLength) {
        this.stopwords = Set.copyOf(stopwords);
        this.minLength = minLength;
    }

    @Override
    public boolean keep(String token) {
        if (token == null || token.length() < minLength) {
            return false;
        }
        return !stopwords.contains(token.toLowerCase(Locale.ROOT));
    }
}`,
          explanation:
            'Implements TextFilter with encapsulated immutable state (private final fields) — remember, state belongs in the implementing class, not in the interface.',
          expectedOutput:
            'Compiles cleanly with: javac TextFilter.java StopwordAndLengthFilter.java',
        },
        {
          cellNumber: 6,
          title: 'Polymorphic TokenPipeline Swapping Strategies',
          language: 'java',
          code: `// File: TokenPipeline.java
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

class WhitespaceTokenizer implements TokenizerStrategy {
    @Override
    public List<String> tokenize(String text) {
        List<String> out = new ArrayList<>();
        if (text == null || text.isBlank()) {
            return out;
        }
        for (String piece : text.trim().split("\\\\s+")) {
            out.add(piece);
        }
        return out;
    }

    @Override
    public String strategyName() {
        return "WhitespaceTokenizer";
    }
}

public class TokenPipeline {

    private final TokenizerStrategy tokenizer;
    private final List<TextFilter> filters;

    public TokenPipeline(TokenizerStrategy tokenizer, List<TextFilter> filters) {
        this.tokenizer = tokenizer;
        this.filters = List.copyOf(filters);
    }

    public List<String> process(String rawText) {
        List<String> result = new ArrayList<>();
        for (String token : tokenizer.tokenize(rawText)) {
            boolean keepAll = true;
            for (TextFilter filter : filters) {
                if (!filter.keep(token)) {
                    keepAll = false;
                    break;
                }
            }
            if (keepAll) {
                result.add(token);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        String sample = "Don't wait! The NLP 101 pipeline is clean, fast.";
        List<TextFilter> filters = List.of(
            new StopwordAndLengthFilter(Set.of("the", "is", "a"), 3)
        );

        TokenPipeline wsPipeline = new TokenPipeline(new WhitespaceTokenizer(), filters);
        TokenPipeline regexPipeline = new TokenPipeline(new RegexWordTokenizer(), filters);

        System.out.println("Whitespace : " + wsPipeline.process(sample));
        System.out.println("Regex      : " + regexPipeline.process(sample));
    }
}`,
          explanation:
            'TokenPipeline depends ONLY on TokenizerStrategy and TextFilter. Passing WhitespaceTokenizer vs RegexWordTokenizer changes tokenization behavior with zero changes to TokenPipeline itself.',
          expectedOutput: `Whitespace : [Don't, wait!, NLP, 101, pipeline, clean,, fast.]
Regex      : [Don't, wait, NLP, 101, pipeline, clean, fast]`,
        },
        {
          cellNumber: 7,
          title: 'Python Conceptual Equivalent: abc.ABC vs. typing.Protocol',
          language: 'python',
          code: `from abc import ABC, abstractmethod
from typing import Protocol

# 1. Nominal abstract contract (closest to Java abstract class/interface)
class TokenizerABC(ABC):
    @abstractmethod
    def tokenize(self, text: str) -> list[str]:
        ...

# 2. Structural Protocol (duck typing: NO explicit inheritance required!)
class TokenizerProtocol(Protocol):
    def tokenize(self, text: str) -> list[str]:
        ...

class SimpleWhitespace:  # Does NOT inherit TokenizerProtocol or TokenizerABC!
    def tokenize(self, text: str) -> list[str]:
        return text.split()

def run_pipeline(strategy: TokenizerProtocol, sentence: str) -> list[str]:
    return strategy.tokenize(sentence)

print("Duck-typed Protocol output:", run_pipeline(SimpleWhitespace(), "Hello NLP world"))`,
          explanation:
            'Python separates nominal contracts (abc.ABC, enforced at instantiation time) from structural contracts (typing.Protocol, satisfied implicitly by matching methods). Java requires explicit implements for compile-time contract checking.',
          expectedOutput: `Duck-typed Protocol output: ['Hello', 'NLP', 'world']`,
        },
        {
          cellNumber: 8,
          title: 'Multiple Interface Implementation & Interface Inheritance',
          language: 'java',
          code: `// File: MultipleInterfacesDemo.java
import java.util.Locale;

interface SentimentScorer {
    int score(String text);
}

interface RuleMetadata {
    String ruleId();
    String description();
}

// Interface extending multiple parent interfaces
interface DocumentedScorer extends SentimentScorer, RuleMetadata {
    String summary(String text);
}

class KeywordSentimentRule implements DocumentedScorer {
    private final String id;
    private final String positiveWord;
    private final String negativeWord;

    KeywordSentimentRule(String id, String positiveWord, String negativeWord) {
        this.id = id;
        this.positiveWord = positiveWord;
        this.negativeWord = negativeWord;
    }

    @Override
    public int score(String text) {
        String lower = text.toLowerCase(Locale.ROOT);
        int s = 0;
        if (lower.contains(positiveWord)) s++;
        if (lower.contains(negativeWord)) s--;
        return s;
    }

    @Override
    public String ruleId() {
        return id;
    }

    @Override
    public String description() {
        return "Counts '" + positiveWord + "' (+) vs '" + negativeWord + "' (-)";
    }

    @Override
    public String summary(String text) {
        return "[" + ruleId() + "] score=" + score(text) + " (" + description() + ")";
    }
}

public class MultipleInterfacesDemo {
    public static void main(String[] args) {
        DocumentedScorer rule = new KeywordSentimentRule("SR-01", "great", "poor");
        SentimentScorer asScorer = rule;     // Upcast to first contract
        RuleMetadata asMeta = rule;          // Upcast to second contract

        System.out.println("As SentimentScorer : " + asScorer.score("Great accuracy, not poor!"));
        System.out.println("As RuleMetadata    : " + asMeta.ruleId());
        System.out.println("As DocumentedScorer: " + rule.summary("Great documentation!"));
    }
}`,
          explanation:
            'Demonstrates both interface inheritance (DocumentedScorer extends SentimentScorer, RuleMetadata) and viewing one object through multiple interface reference types.',
          expectedOutput: `As SentimentScorer : 0
As RuleMetadata    : SR-01
As DocumentedScorer: [SR-01] score=1 (Counts 'great' (+) vs 'poor' (-))`,
        },
      ],
    },
    challenge: {
      id: 'u2-18-ch1',
      title: 'Pluggable Bigram Extractor via Interfaces',
      problem:
        'Design an interface NgramExtractor with method List<String> extract(List<String> tokens) and implement two concrete classes: UnigramExtractor and BigramExtractor. Pass both polymorphically into an NgramReport class that never references concrete extractor classes directly.',
      input: 'Tokens: ["natural", "language", "processing", "rocks"]',
      expectedOutput:
        'Unigrams: [natural, language, processing, rocks]\nBigrams : [natural language, language processing, processing rocks]',
      constraints: [
        'Use explicit public interface NgramExtractor and @Override on every implemented method.',
        'NgramReport must store only the NgramExtractor interface type.',
        'Handle token lists shorter than 2 gracefully in BigramExtractor (return an empty list).',
      ],
      hints: [
        'Loop from i = 0 to i < tokens.size() - 1 for bigrams.',
        'Return List.copyOf(...) or a new ArrayList<> so callers cannot accidentally mutate internal state.',
      ],
      evaluationCriteria: [
        'Clean interface design with zero leakage of concrete types into NgramReport.',
        'Correct edge-case handling for empty or 1-token inputs.',
        'Accurate unigram and bigram output matching specification.',
      ],
      sampleSolution: `// File: NgramInterfaceChallenge.java
import java.util.ArrayList;
import java.util.List;

interface NgramExtractor {
    String label();
    List<String> extract(List<String> tokens);
}

class UnigramExtractor implements NgramExtractor {
    @Override
    public String label() { return "Unigrams"; }

    @Override
    public List<String> extract(List<String> tokens) {
        return List.copyOf(tokens);
    }
}

class BigramExtractor implements NgramExtractor {
    @Override
    public String label() { return "Bigrams"; }

    @Override
    public List<String> extract(List<String> tokens) {
        List<String> bigrams = new ArrayList<>();
        for (int i = 0; i < tokens.size() - 1; i++) {
            bigrams.add(tokens.get(i) + " " + tokens.get(i + 1));
        }
        return bigrams;
    }
}

public class NgramInterfaceChallenge {
    private final NgramExtractor extractor;

    public NgramInterfaceChallenge(NgramExtractor extractor) {
        this.extractor = extractor;
    }

    public void printReport(List<String> tokens) {
        System.out.println(extractor.label() + " : " + extractor.extract(tokens));
    }

    public static void main(String[] args) {
        List<String> tokens = List.of("natural", "language", "processing", "rocks");
        new NgramInterfaceChallenge(new UnigramExtractor()).printReport(tokens);
        new NgramInterfaceChallenge(new BigramExtractor()).printReport(tokens);
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'When designing a Java NLP library, how do you choose between an interface and an abstract class (e.g., for SentimentRule or TokenizerStrategy)?',
      pairGuidance:
        'Compare what your type needs: shared mutable fields and constructors (abstract class) vs. a pure swappable role implemented by unrelated classes (interface). Share one example of each from NLP.',
      sampleResponses: [
        {
          persona: 'Java Systems Engineer',
          response:
            'I pick an interface whenever unrelated classes may adopt the role (like TextFilter). I reach for an abstract class only when subclasses genuinely share instance fields, invariants, and constructor initialization.',
        },
        {
          persona: 'NLP Researcher',
          response:
            'In Python I just rely on duck typing and pass any object with a .tokenize method. In Java, declaring TokenizerStrategy explicitly caught a mismatched return type before I ever ran my corpus script.',
        },
      ],
    },
  },

  // =========================================================================
  // Topic 19: Static, Default and Private Interface Methods
  // =========================================================================
  {
    id: 'u2-19',
    unitId: 'unit-2',
    order: 19,
    slug: 'interface-methods',
    title: 'Static, Default and Private Interface Methods',
    subtitle: 'Evolving Java interfaces safely across Java 8 and Java 9 without breaking NLP implementations',
    track: 'java-oop',
    estimatedMinutes: 40,
    coMapping: ['CO3'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Use Java 8 default methods to evolve NLP interfaces backward-compatibly and override them selectively in implementing classes.',
      'Write Java 8 static interface factory/helper methods and invoke them strictly through InterfaceName.method().',
      'Encapsulate shared logic inside Java 9 private and private static interface methods without polluting the public API.',
      'Resolve default-method diamond conflicts using Java’s three precedence rules, including InterfaceName.super.method().',
    ],
    analogy: {
      title: 'Standard Power Strip With Built-In Surge Protection',
      everydayExample:
        'Modern power strips keep the exact same wall plug shape as 1990s models so old appliances still fit — yet add built-in default surge protection, factory test buttons, and internal hidden wiring you never touch directly.',
      nlpMapping:
        'A Java interface keeps old implementations compiling via default methods, supplies convenient constructors/helpers via static methods (e.g., TextFilter.minLength(3)), and hides shared validation/normalization wiring inside private interface methods.',
      keyTakeaway:
        'Modern Java interfaces are no longer empty lists of abstract signatures — they provide safe evolution (default), namespaced factories (static), and clean internal reuse (private).',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Before Java 8, adding even one abstract method to a published interface broke every single class implementing it. Java 8 introduced default methods (overridable instance implementations) and static methods (utility/factory methods bound strictly to the interface type). Java 9 completed the picture with private and private static interface methods so default and static methods can share helper logic cleanly without exposing internal helpers to callers.',
      keyPoints: [
        'default methods (Java 8) carry a method body inside an interface, are implicitly public, can be inherited as-is or overridden, and enable backward-compatible API evolution (just like Collection.stream() and Predicate.and()).',
        'static interface methods (Java 8) belong strictly to the interface type itself — they are NOT inherited by implementing classes and must be invoked via TextFilter.minLength(3), never filter.minLength(3).',
        'private interface methods (Java 9) let multiple default methods share non-public instance logic. private static methods (Java 9) let static, default, and private methods share non-public stateless helpers.',
        'Default-method diamond conflict rules: (1) Class wins — a concrete method in a superclass always beats an interface default method. (2) Most specific interface wins — a sub-interface overriding the default beats its super-interface. (3) Explicit disambiguation — if two unrelated interfaces conflict, the implementing class MUST override the method and may delegate with InterfaceName.super.method().',
      ],
      terminology: [
        {
          term: 'Default Method (Java 8)',
          definition:
            'A concrete, implicitly public instance method in an interface marked with default, providing fallback behavior that implementers may inherit or override.',
        },
        {
          term: 'Static Interface Method (Java 8)',
          definition:
            'A class-level factory or helper method declared in an interface that is not inherited by implementing classes and must be called on the interface name.',
        },
        {
          term: 'Private Interface Method (Java 9)',
          definition:
            'An encapsulated helper method (instance or static) callable only inside the same interface to eliminate duplication across default or static methods.',
        },
        {
          term: 'Diamond Conflict',
          definition:
            'A compile-time ambiguity occurring when a class implements two unrelated interfaces that supply default methods with the exact same signature.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Imagine maintaining an NLP library with 40 customer TextFilter classes. Adding combinators like and(), or(), and negate() as abstract methods would break every customer build. Implementing them as default methods upgrades all 40 filters automatically in one release.',
      realWorldHook:
        'java.util.function.Predicate uses default methods (and, or, negate) and static helpers (isEqual, not), while java.util.Comparator offers dozens of default and static combinators — the exact design pattern behind clean Java NLP pipelines.',
      careerRelevance:
        'Understanding the three diamond-resolution rules and Java 9 private helpers separates developers who merely copy interface syntax from engineers who design resilient, zero-duplication SDKs.',
    },
    problemStatement: {
      statement:
        'Evolve the TextFilter and TokenNormalizer NLP interfaces so callers can compose filters fluently (and, or, negate), create common filters via static factories (minLength, excludeSet), share validation logic inside private/private static helpers, and cleanly resolve conflicting default clean(String) methods inherited from two text-policy interfaces.',
      inputs:
        'Noisy tokens ["  The ", "NLP", "123", "Pipeline!", "a", "JAVA"] plus two conflicting policy interfaces (LowercasePolicy and UnicodeFoldPolicy).',
      expectedOutput:
        'Composed filter outputs, normalized tokens sharing private interface helpers, and deterministic diamond-conflict resolution output following Java’s three precedence rules.',
      keyChallenges: [
        'Avoiding accidental calls to static interface methods on an implementing instance (which fails to compile in Java).',
        'Deciding correctly between private (callable by default/private methods) and private static (callable by static, default, and private methods).',
        'Resolving two unrelated conflicting default methods explicitly using InterfaceName.super.clean(text).',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-19-rq1',
        question:
          'Why can a static method in an interface call a private static helper, but NOT a non-static private helper?',
        hint: 'Think about whether a static method has a this instance.',
        explanation:
          'A static interface method runs without an implementing object instance (no this reference). A non-static private method implicitly requires an instance, so calling it from a static context fails to compile.',
        sampleAnswer:
          'A static interface method has no implementing object instance (no this), so it can only call private static helpers, whereas default methods can call both private and private static helpers.',
      },
      {
        id: 'u2-19-rq2',
        question:
          'If a class implements both LowercasePolicy and UnicodeFoldPolicy, and both define default String clean(String s), what happens if the class does NOT override clean?',
        hint: 'Does Java pick the first interface listed after implements?',
        explanation:
          'No! Unlike Python’s left-to-right MRO, Java refuses to guess based on interface listing order. The compiler immediately rejects the class until it explicitly overrides clean(String) and chooses behavior (often via LowercasePolicy.super.clean(s)).',
        sampleAnswer:
          'Compilation fails due to unrelated defaults conflict. Java never breaks ties by interface declaration order — the class must override clean(String) explicitly and may invoke InterfaceName.super.clean(s).',
      },
      {
        id: 'u2-19-rq3',
        question:
          'Why aren’t static interface methods inherited by implementing classes in Java?',
        hint: 'Think about two interfaces both declaring a static helper named create().',
        explanation:
          'If static methods were inherited onto implementing classes, a class implementing two interfaces with same-named static helpers would face unnecessary collisions and misleading call sites. Requiring InterfaceName.method() keeps ownership explicit.',
        sampleAnswer:
          'Keeping static methods strictly namespaced to the interface prevents ambiguity across multiple implemented interfaces and makes it unmistakable that the method belongs to the contract itself, not an instance.',
      },
    ],
    methodology: {
      overview:
        'Design modern Java interfaces in four layers: core abstract contract (what implementers must supply), default methods (composable behavior built on the abstract contract), static methods (factories/constants tied to the interface namespace), and private/private static helpers (shared internals hidden from callers).',
      algorithmSteps: [
        'Keep the core abstract method minimal (e.g., boolean accept(String token) in TextFilter).',
        'Add default combinators (and, or, negate) calling the abstract method and validating non-null arguments via private helpers.',
        'Add static factory methods (minLength, excludeSet, alwaysTrue) reusing private static normalization helpers.',
        'Test calling static factories strictly through the interface name (TextFilter.minLength(3)).',
        'Construct two conflicting interfaces with default clean(String) and verify all three precedence rules (class wins, sub-interface wins, explicit InterfaceName.super).',
      ],
      ipoDemo: [
        {
          stage: 'Factory Construction',
          input: 'TextFilter.minLength(3).and(TextFilter.excludeSet(Set.of("the")))',
          operation: 'Static factory builds base filter; default and() composes second filter',
          output: 'Composite TextFilter instance',
        },
        {
          stage: 'Internal Validation',
          input: 'Candidate token "  NLP "',
          operation: 'Private static helper checks null & trims before filter predicate runs',
          output: 'Clean token "NLP" passed to accept()',
        },
        {
          stage: 'Default Composition',
          input: 'Token "the" vs "NLP"',
          operation: 'and() short-circuits when either filter rejects the token',
          output: '"the" -> false, "NLP" -> true',
        },
        {
          stage: 'Conflict Resolution',
          input: 'LowercasePolicy & UnicodeFoldPolicy',
          operation: 'Class overrides clean() chaining LowercasePolicy.super & UnicodeFoldPolicy.super',
          output: 'Deterministic combined normalization',
        },
      ],
      diagram: {
        title: 'Java 8 & Java 9 Interface Method Accessibility Matrix',
        caption: 'Exact visibility, inheritance, and invocation rules enforced by javac.',
        type: 'table',
        tableHeaders: ['Method Kind', 'Introduced', 'Has Body?', 'Inherited by Class?', 'Callable Via'],
        tableRows: [
          ['abstract (implicit)', 'Java 1.0', 'No', 'Must override', 'instance.m()'],
          ['default', 'Java 8', 'Yes', 'Yes (overridable)', 'instance.m() / Ifc.super.m()'],
          ['static', 'Java 8', 'Yes', 'No', 'InterfaceName.m() only'],
          ['private', 'Java 9', 'Yes', 'No', 'default / private in same interface'],
          ['private static', 'Java 9', 'Yes', 'No', 'static / default / private in same interface'],
        ],
      },
      javaVsPythonNote:
        'Java 8/9 interface methods vs. Python ABCs/mixins (strictly separate): Java distinguishes default (overridable), static (NOT inherited by implementing classes — must use InterfaceName.m()), and compiler-enforced private / private static helpers (truly inaccessible outside the interface). For diamond conflicts, Java NEVER guesses using listing order; it enforces class-wins, most-specific-interface-wins, or mandatory override with InterfaceName.super.method(). In Python, ABCs and mixin classes can hold concrete methods and mutable state freely, @staticmethod IS accessible on both classes and instances, leading underscore helpers (_normalize) are merely naming convention (still callable externally!), and diamond conflicts are resolved automatically left-to-right using C3 linearization (MRO) via super().',
    },
    realWorldApplications: [
      {
        domain: 'Fluent Functional APIs',
        application:
          'Predicate.and/or/negate and Comparator.comparing/thenComparing let Java NLP apps chain ranking and filtering rules declaratively.',
        impact:
          'Eliminates nested boilerplate loops while maintaining strict compile-time type safety.',
      },
      {
        domain: 'Zero-Breakage SDK Evolution',
        application:
          'Adding default batch-scoring methods (e.g., scoreAll(List<String>)) to an existing SentimentRule interface upgrades legacy plugins automatically.',
        impact:
          'Protects enterprise consumers from expensive breaking upgrades across library versions.',
      },
      {
        domain: 'Encapsulated Validation',
        application:
          'Java 9 private static helpers share null/Unicode guards across multiple default and static interface factories.',
        impact:
          'Removes copy-pasted guard logic without leaking internal helper methods into generated Javadoc APIs.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-19-java-interface-methods.ipynb',
      primaryLanguage: 'java',
      overview:
        'Build a Java 9+ TextFilter interface with abstract, default, static, private, and private static methods; test overriding and static invocation; construct TokenNormalizer; resolve diamond conflicts; compare against Python mixins/MRO; and assemble a SentimentRuleEngine.',
      cells: [
        {
          cellNumber: 1,
          title: 'Install JDK 17 on Google Colab',
          language: 'python',
          code: `!apt-get update -qq && apt-get install -y -qq default-jdk
!javac -version`,
          explanation:
            'JDK 17 supports all Java 8 default/static interface methods and Java 9 private/private static interface methods.',
          expectedOutput: 'javac 17.0.x',
        },
        {
          cellNumber: 2,
          title: 'TextFilter with Abstract, Default, Static & Private Methods',
          language: 'java',
          code: `// File: TextFilter.java
import java.util.Locale;
import java.util.Objects;
import java.util.Set;

public interface TextFilter {

    // Core abstract contract
    boolean accept(String token);

    // Java 8 default combinators
    default TextFilter and(TextFilter other) {
        requireFilter(other);
        return token -> this.accept(token) && other.accept(token);
    }

    default TextFilter or(TextFilter other) {
        requireFilter(other);
        return token -> this.accept(token) || other.accept(token);
    }

    default TextFilter negate() {
        return token -> !this.accept(token);
    }

    // Java 8 static factory methods (NOT inherited by implementing classes)
    static TextFilter minLength(int minLen) {
        if (minLen < 0) {
            throw new IllegalArgumentException("minLen must be >= 0");
        }
        return token -> isNonBlank(token) && token.trim().length() >= minLen;
    }

    static TextFilter excludeSet(Set<String> stopwords) {
        Objects.requireNonNull(stopwords, "stopwords must not be null");
        Set<String> normalized = stopwords.stream()
            .map(TextFilter::normalizeForCheck)
            .collect(java.util.stream.Collectors.toUnmodifiableSet());
        return token -> isNonBlank(token) && !normalized.contains(normalizeForCheck(token));
    }

    // Java 9 private instance helper (callable from default/private methods)
    private void requireFilter(TextFilter other) {
        Objects.requireNonNull(other, "Combined TextFilter must not be null");
    }

    // Java 9 private static helpers (callable from static, default, or private methods)
    private static boolean isNonBlank(String token) {
        return token != null && !token.trim().isEmpty();
    }

    private static String normalizeForCheck(String token) {
        return token.trim().toLowerCase(Locale.ROOT);
    }
}`,
          explanation:
            'Showcases all five interface method kinds together: abstract accept(), default combinators (and/or/negate), static factories (minLength/excludeSet), private instance helper (requireFilter), and private static helpers (isNonBlank/normalizeForCheck).',
          expectedOutput: 'Compiles cleanly with: javac TextFilter.java',
        },
        {
          cellNumber: 3,
          title: 'Overriding Default Methods & Calling Static Methods Correctly',
          language: 'java',
          code: `// File: DefaultMethodOverrideDemo.java
import java.util.List;
import java.util.Set;

class AlphaOnlyFilter implements TextFilter {
    @Override
    public boolean accept(String token) {
        return token != null && token.matches("[A-Za-z]+");
    }

    // Custom override of default negate() to log debug note
    @Override
    public TextFilter negate() {
        System.out.println("Negating AlphaOnlyFilter");
        return TextFilter.super.negate();
    }
}

public class DefaultMethodOverrideDemo {
    public static void main(String[] args) {
        // Static interface methods MUST be invoked via TextFilter., NOT instance.
        TextFilter min3 = TextFilter.minLength(3);
        TextFilter noStop = TextFilter.excludeSet(Set.of("the", "and"));
        AlphaOnlyFilter alpha = new AlphaOnlyFilter();

        TextFilter combined = alpha.and(min3).and(noStop);
        TextFilter rejected = alpha.negate();

        List<String> tokens = List.of("The", "NLP", "123", "Java", "ai", "and", "clean");
        System.out.println("Accepted : " + tokens.stream().filter(combined::accept).toList());
        System.out.println("NonAlpha : " + tokens.stream().filter(rejected::accept).toList());
    }
}`,
          explanation:
            'Demonstrates calling static factories strictly via TextFilter.minLength(3), chaining default and() methods, and overriding default negate() while delegating back with TextFilter.super.negate().',
          expectedOutput: `Negating AlphaOnlyFilter
Accepted : [NLP, Java, clean]
NonAlpha : [123]`,
        },
        {
          cellNumber: 4,
          title: 'Java 9 Private Helpers Inside TokenNormalizer',
          language: 'java',
          code: `// File: TokenNormalizer.java
import java.util.List;
import java.util.Locale;

public interface TokenNormalizer {

    String normalize(String token);

    default List<String> normalizeAll(List<String> tokens) {
        validateBatch(tokens);
        return tokens.stream()
            .map(this::normalize)
            .filter(s -> !s.isEmpty())
            .toList();
    }

    default String normalizeSummary(List<String> tokens) {
        validateBatch(tokens);
        List<String> out = normalizeAll(tokens);
        return "Kept " + out.size() + " of " + tokens.size() + " tokens: " + out;
    }

    // Shared internal guard hidden from public API
    private void validateBatch(List<String> tokens) {
        if (tokens == null) {
            throw new IllegalArgumentException("Batch token list must not be null.");
        }
    }

    // Shared private static cleanup usable by static factory AND default implementations
    private static String stripOuterPunct(String raw) {
        return raw == null ? "" : raw.trim().replaceAll("^[^A-Za-z0-9]+|[^A-Za-z0-9]+$", "");
    }

    static TokenNormalizer standard() {
        return raw -> stripOuterPunct(raw).toLowerCase(Locale.ROOT);
    }

    static void main(String[] args) {
        TokenNormalizer norm = TokenNormalizer.standard();
        System.out.println(norm.normalizeSummary(List.of("  Hello! ", "...", "NLP.", "  Java-17  ")));
    }
}`,
          explanation:
            'Even main() can be a static method inside a Java interface! Here validateBatch (private) avoids duplicating null checks across two default methods, and stripOuterPunct (private static) supports the static factory.',
          expectedOutput: `Kept 3 of 4 tokens: [hello, nlp, java-17]`,
        },
        {
          cellNumber: 5,
          title: 'Resolving Default-Method Diamond Conflicts (All 3 Rules)',
          language: 'java',
          code: `// File: DiamondConflictDemo.java
import java.util.Locale;

interface LowercasePolicy {
    default String clean(String text) {
        return text.toLowerCase(Locale.ROOT);
    }
}

interface TrimCollapsePolicy {
    default String clean(String text) {
        return text.trim().replaceAll("\\\\s+", " ");
    }
}

// Rule 2: Sub-interface overriding parent default wins over parent
interface StrictLowerPolicy extends LowercasePolicy {
    @Override
    default String clean(String text) {
        return "[" + LowercasePolicy.super.clean(text) + "]";
    }
}

// Rule 1: Concrete class method beats any interface default
class BaseCleaner {
    public String clean(String text) {
        return text.strip();
    }
}

class Rule1Winner extends BaseCleaner implements LowercasePolicy {
    // Inherits BaseCleaner.clean(), NOT LowercasePolicy.clean()
}

class Rule2Winner implements LowercasePolicy, StrictLowerPolicy {
    // Inherits StrictLowerPolicy.clean() because it is more specific
}

// Rule 3: Unrelated conflicting defaults -> MUST override explicitly
class Rule3Explicit implements LowercasePolicy, TrimCollapsePolicy {
    @Override
    public String clean(String text) {
        String collapsed = TrimCollapsePolicy.super.clean(text);
        return LowercasePolicy.super.clean(collapsed);
    }
}

public class DiamondConflictDemo {
    public static void main(String[] args) {
        String raw = "   Hello   JAVA  ";
        System.out.println("Rule 1 (class wins)        : '" + new Rule1Winner().clean(raw) + "'");
        System.out.println("Rule 2 (sub-interface wins): '" + new Rule2Winner().clean(raw) + "'");
        System.out.println("Rule 3 (explicit super)    : '" + new Rule3Explicit().clean(raw) + "'");
    }
}`,
          explanation:
            'Proves all three Java diamond conflict rules side by side: (1) superclass wins, (2) more specific sub-interface wins, (3) explicit override using InterfaceName.super.method().',
          expectedOutput: `Rule 1 (class wins)        : 'Hello   JAVA'
Rule 2 (sub-interface wins): '[   hello   java  ]'
Rule 3 (explicit super)    : 'hello java'`,
        },
        {
          cellNumber: 6,
          title: 'Running Combined TextFilter + TokenNormalizer Pipeline',
          language: 'java',
          code: `// File: InterfacePipelineRunner.java
import java.util.Arrays;
import java.util.List;
import java.util.Set;

public class InterfacePipelineRunner {
    public static void main(String[] args) {
        String sentence = "  The   quick,   NLP!   pipeline  is  clean  and  FAST.  ";
        TokenNormalizer normalizer = TokenNormalizer.standard();
        TextFilter filter = TextFilter.minLength(3)
            .and(TextFilter.excludeSet(Set.of("the", "and")));

        List<String> rawChunks = Arrays.asList(sentence.trim().split("\\\\s+"));
        List<String> normalized = normalizer.normalizeAll(rawChunks);
        List<String> kept = normalized.stream().filter(filter::accept).toList();

        System.out.println("Normalized : " + normalized);
        System.out.println("Filtered   : " + kept);
    }
}`,
          explanation:
            'Combines TextFilter (static factories + default and()) and TokenNormalizer (static factory + default normalizeAll()) into a readable two-stage NLP preprocessor.',
          expectedOutput: `Normalized : [the, quick, nlp, pipeline, is, clean, and, fast]
Filtered   : [quick, nlp, pipeline, clean, fast]`,
        },
        {
          cellNumber: 7,
          title: 'Python Conceptual Equivalent: Mixins, _helper & MRO',
          language: 'python',
          code: `class LowercasePolicy:
    def _validate(self, text: str) -> str:  # Convention only, NOT enforced private!
        return text if text is not None else ""

    def clean(self, text: str) -> str:
        return self._validate(text).lower()

class TrimCollapsePolicy:
    def clean(self, text: str) -> str:
        return " ".join(text.split())

# Python does NOT fail on diamond conflict — C3 MRO picks the leftmost parent!
class CombinedCleaner(TrimCollapsePolicy, LowercasePolicy):
    @staticmethod
    def label() -> str:
        return "Python MRO Cleaner"

c = CombinedCleaner()
print("MRO order:", [cls.__name__ for cls in CombinedCleaner.__mro__])
print("Result   :", repr(c.clean("   Hello   PYTHON   ")))
print("Static via instance (allowed in Python):", c.label())`,
          explanation:
            'Contrasts three sharp differences from Java: Python resolves diamond conflicts silently via C3 MRO, allows calling @staticmethod on an instance, and treats _validate as a naming convention rather than enforcing private access.',
          expectedOutput: `MRO order: ['CombinedCleaner', 'TrimCollapsePolicy', 'LowercasePolicy', 'object']
Result   : 'Hello PYTHON'
Static via instance (allowed in Python): Python MRO Cleaner`,
        },
        {
          cellNumber: 8,
          title: 'SentimentRule Engine Using All Modern Interface Methods',
          language: 'java',
          code: `// File: SentimentRuleEngine.java
import java.util.Locale;
import java.util.Set;

interface SentimentRule {
    int score(String text);

    default String label(String text) {
        int s = score(text);
        if (s > 0) return "POSITIVE";
        if (s < 0) return "NEGATIVE";
        return "NEUTRAL";
    }

    default SentimentRule combineWith(SentimentRule other) {
        return text -> this.score(text) + other.score(text);
    }

    static SentimentRule keywordRule(Set<String> terms, int weight) {
        Set<String> lower = terms.stream()
            .map(t -> t.toLowerCase(Locale.ROOT))
            .collect(java.util.stream.Collectors.toUnmodifiableSet());
        return text -> countMatches(text, lower) * weight;
    }

    private static int countMatches(String text, Set<String> lexicon) {
        int hits = 0;
        for (String token : text.toLowerCase(Locale.ROOT).split("[^a-z]+")) {
            if (lexicon.contains(token)) hits++;
        }
        return hits;
    }
}

public class SentimentRuleEngine {
    public static void main(String[] args) {
        SentimentRule pos = SentimentRule.keywordRule(Set.of("fast", "clear", "accurate"), 1);
        SentimentRule neg = SentimentRule.keywordRule(Set.of("slow", "buggy", "unclear"), -1);
        SentimentRule combined = pos.combineWith(neg);

        String[] samples = {
            "Fast and accurate parser with clear errors.",
            "Slow, buggy, and unclear output.",
            "Fast prototype but slightly buggy."
        };
        for (String s : samples) {
            System.out.println(combined.label(s) + " (" + combined.score(s) + ") | " + s);
        }
    }
}`,
          explanation:
            'A complete standalone NLP rule engine where static factories build polarity rules, a private static helper counts lexicon hits cleanly, and default methods compose rules and derive string labels.',
          expectedOutput: `POSITIVE (3) | Fast and accurate parser with clear errors.
NEGATIVE (-3) | Slow, buggy, and unclear output.
NEUTRAL (0) | Fast prototype but slightly buggy.`,
        },
      ],
    },
    challenge: {
      id: 'u2-19-ch1',
      title: 'Evolve a TokenPipeline Scorer Without Breaking Legacy Rules',
      problem:
        'Start with interface QualityRule { boolean passes(String text); }. Add a default method default String verdict(String text) returning "PASS" or "FAIL", a static factory static QualityRule maxWordCount(int limit), and a private static int wordCount(String text) helper used by the factory. Keep a legacy class NonEmptyRule untouched inside its body (only implementing passes).',
      input: 'Texts: ["clean java code", "   ", "one two three four five six"], maxWordCount(4)',
      expectedOutput:
        'clean java code -> PASS\n(blank) -> FAIL\none two three four five six -> FAIL',
      constraints: [
        'NonEmptyRule must override ONLY passes(String text).',
        'Use a Java 9 private static helper wordCount(String text) inside QualityRule.',
        'Compose NonEmptyRule with QualityRule.maxWordCount(4) using a default and(QualityRule) method.',
      ],
      hints: [
        'Guard against null/blank inside wordCount so it returns 0 rather than 1.',
        'Invoke QualityRule.maxWordCount(4) strictly via the interface name.',
      ],
      evaluationCriteria: [
        'Legacy class requires zero edits to gain verdict() and and().',
        'Correct separation of default, static, and private static interface methods.',
        'Accurate handling of blank string edge case.',
      ],
      sampleSolution: `// File: QualityRuleChallenge.java
interface QualityRule {
    boolean passes(String text);

    default String verdict(String text) {
        return passes(text) ? "PASS" : "FAIL";
    }

    default QualityRule and(QualityRule other) {
        return text -> this.passes(text) && other.passes(text);
    }

    static QualityRule maxWordCount(int limit) {
        return text -> wordCount(text) <= limit;
    }

    private static int wordCount(String text) {
        if (text == null || text.trim().isEmpty()) {
            return 0;
        }
        return text.trim().split("\\\\s+").length;
    }
}

class NonEmptyRule implements QualityRule {
    @Override
    public boolean passes(String text) {
        return text != null && !text.trim().isEmpty();
    }
}

public class QualityRuleChallenge {
    public static void main(String[] args) {
        QualityRule combined = new NonEmptyRule().and(QualityRule.maxWordCount(4));
        String[] texts = {"clean java code", "   ", "one two three four five six"};
        for (String t : texts) {
            String display = t.trim().isEmpty() ? "(blank)" : t;
            System.out.println(display + " -> " + combined.verdict(t));
        }
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Python resolves diamond conflicts automatically via C3 MRO while Java forces an explicit override when two unrelated default methods clash. Which design philosophy do you prefer for a team of 20 engineers building an NLP platform?',
      pairGuidance:
        'One partner argues for Python’s flexibility and concise mixins; the other argues for Java’s explicit compile-time conflict errors. Then agree on one situation where each shines.',
      sampleResponses: [
        {
          persona: 'Large-Team Tech Lead',
          response:
            'Explicit errors in Java save hours of debugging: reordering two mixins after a refactor can silently alter tokenization in Python, whereas javac stops the build immediately until someone consciously decides.',
        },
        {
          persona: 'Rapid Prototyper',
          response:
            'For quick NLP notebooks, Python’s mixins and MRO keep experiments short and fluid — though for long-lived shared SDKs, Java’s private interface helpers and explicit super calls feel much safer.',
        },
      ],
    },
  },

  // =========================================================================
  // Topic 20: Lambda Expressions
  // =========================================================================
  {
    id: 'u2-20',
    unitId: 'unit-2',
    order: 20,
    slug: 'lambda-expressions',
    title: 'Lambda Expressions',
    subtitle: 'Passing concise behavior into Java NLP pipelines with functional interfaces',
    track: 'java-oop',
    estimatedMinutes: 35,
    coMapping: ['CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Explain how @FunctionalInterface enables lambda expressions using a single abstract method (SAM) contract.',
      'Write Java lambdas with inferred parameter types, single-expression bodies, and multi-statement block bodies.',
      'Apply built-in java.util.function interfaces (Predicate, Function, Consumer, Supplier) to token filtering and normalization.',
      'Enforce the effectively final rule when capturing local variables inside a lambda closure.',
    ],
    analogy: {
      title: 'Sticky-Note Instruction on a Sorting Tray',
      everydayExample:
        'When asking a mailroom clerk to filter envelopes, you do not print a whole manual and invent a new job title — you just stick a short note on the tray: "keep urgent items only".',
      nlpMapping:
        'A lambda expression is that sticky-note rule passed straight into a pipeline method like filter(tok -> tok.length() > 3) instead of writing a whole named class just to hold one line of logic.',
      keyTakeaway:
        'Lambdas turn one-off behavior into lightweight values that slot cleanly into reusable NLP pipeline stages.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Before Java 8, passing a small rule — such as "drop stopwords" or "lowercase tokens" — required defining a separate class or a verbose anonymous inner class. Lambda expressions solve that ceremony by letting you pass an implementation of any functional interface (an interface with exactly one abstract method) inline as parameters -> body. Combined with java.util.function and the Streams API, lambdas make Java NLP preprocessing expressive, modular, and readable.',
      keyPoints: [
        'A functional interface has exactly one abstract method (SAM); @FunctionalInterface makes the compiler enforce that contract.',
        'Lambda syntax omits boilerplate: (String s) -> s.toLowerCase() can shrink to s -> s.toLowerCase() when types are inferred.',
        'Built-in functional interfaces cover most NLP needs: Predicate<T> (filter), Function<T,R> (transform), Consumer<T> (sink), Supplier<T> (factory).',
        'Variables captured from the enclosing scope must be final or effectively final because lambdas capture values, not mutable stack slots.',
      ],
      terminology: [
        {
          term: 'Functional Interface',
          definition: 'An interface with exactly one abstract method (SAM) that can serve as the target type of a lambda expression.',
        },
        {
          term: 'Target Typing',
          definition: 'Compiler inference of a lambda’s parameter and return types from the context (variable, parameter, or return) where it is used.',
        },
        {
          term: 'Effectively Final',
          definition: 'A local variable whose value is never reassigned after initialization, allowing safe capture inside a lambda.',
        },
        {
          term: 'Behavior Parameterization',
          definition: 'Passing executable logic as a method argument so a single pipeline method supports many configurable rules.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Real NLP pipelines mix hundreds of tiny rules: remove punctuation, skip tokens shorter than two characters, normalize accents, score bigrams, and sort vocabulary entries by frequency. Writing a dedicated class file for every micro-rule buries the algorithm in boilerplate. Lambdas let engineers read the data flow top-to-bottom while keeping strong compile-time typing.',
      realWorldHook:
        'In JVM NLP libraries such as OpenNLP, Lucene analyzers, and Apache Spark MLlib, lambdas configure tokenizers, custom comparators, stream filters, and distributed map/reduce stages in a single line.',
      careerRelevance:
        'Technical interviews and backend NLP roles routinely test Predicate/Function composition, Stream pipelines, and why mutating a local counter inside a lambda fails to compile.',
    },
    problemStatement: {
      statement:
        'Build a configurable Java token-processing pipeline that accepts filtering predicates, normalization functions, and sorting comparators as lambda expressions without creating a separate named class per rule.',
      inputs:
        'A list of raw token strings (for example: ["The", "NLP", "Pipeline!", "is", "fast,", "clean", "and", "NLP"]) plus configurable length thresholds and stopword sets.',
      expectedOutput:
        'A deduplicated, normalized, filtered, and frequency-sorted list of tokens produced by composing Predicate, Function, and Comparator lambdas.',
      keyChallenges: [
        'Choosing the right functional interface (Predicate vs Function vs UnaryOperator vs Consumer).',
        'Handling multi-statement block lambdas with explicit return statements and clean error handling.',
        'Respecting the effectively final rule when referencing configuration values such as minLength.',
        'Avoiding hidden side effects inside stream pipelines (preferring collect over mutating external lists).',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-20-q1',
        question: 'Can an interface with one abstract method AND two default methods still be annotated with @FunctionalInterface?',
        hint: 'Check what "SAM" (Single Abstract Method) actually counts.',
        explanation:
          'Default and static methods already have implementations, so they do not add to the count of abstract methods a lambda must implement.',
        sampleAnswer:
          'Yes. @FunctionalInterface counts only abstract methods (excluding Object methods like toString). Because default methods provide concrete bodies, a lambda only needs to implement the single abstract method.',
      },
      {
        id: 'u2-20-q2',
        question: 'Why does Java forbid modifying a local int counter inside a lambda while allowing AtomicInteger.incrementAndGet()?',
        hint: 'Think about stack frame lifetime and thread safety.',
        explanation:
          'Local primitives live on the stack and may disappear when the method returns; Java copies their value into the lambda. Mutating a copy would be misleading and unsafe across threads.',
        sampleAnswer:
          'A lambda captures the value of a local variable, which must be effectively final so the copy stays consistent. With AtomicInteger, the reference itself never changes (effectively final), while its internal heap state is safely mutated.',
      },
      {
        id: 'u2-20-q3',
        question: 'How does composing Predicate.and()/or()/negate() improve readability over one giant lambda condition?',
        hint: 'Think about naming and reusing individual NLP rules.',
        explanation:
          'Small named predicates self-document each check and can be mixed and matched across different corpora without duplicating boolean logic.',
        sampleAnswer:
          'Instead of one brittle condition like s -> s.length() >= 3 && !stops.contains(s) && s.chars().allMatch(Character::isLetter), you combine clear named predicates such as isAlpha.and(minLen).and(notStop).',
      },
    ],
    methodology: {
      overview:
        'Start by identifying the single-method contract a pipeline stage needs — either a custom @FunctionalInterface or a standard interface from java.util.function. Pass concise lambdas directly to the pipeline, chain them with default combinators (andThen, compose, and, negate), and verify captured variables remain effectively final.',
      algorithmSteps: [
        'Define or select the functional interface matching your input and output types (e.g., Function<String, String> for normalization).',
        'Replace single-method boilerplate classes with concise lambda expressions (param -> expr).',
        'Compose smaller rules using default helper methods such as Predicate.and() or Function.andThen().',
        'Capture only final or effectively final local variables inside the lambda body.',
        'Execute the composed lambdas inside a loop or Stream pipeline to process tokens cleanly.',
      ],
      ipoDemo: [
        {
          stage: 'Input',
          input: '["The", "NLP!", "is", "fast", "and", "clean"]',
          operation: 'Token list enters pipeline with minLength = 3',
          output: 'Stream<String> of 6 raw tokens',
        },
        {
          stage: 'Normalize',
          input: 'Raw tokens',
          operation: 'Apply Function lambda: s -> s.toLowerCase().replaceAll("[^a-z]", "")',
          output: '["the", "nlp", "is", "fast", "and", "clean"]',
        },
        {
          stage: 'Filter',
          input: 'Normalized tokens',
          operation: 'Apply composed Predicate: minLen.and(notStop)',
          output: '["nlp", "fast", "clean"]',
        },
        {
          stage: 'Sort',
          input: 'Filtered tokens',
          operation: 'Apply Comparator lambda: (a, b) -> Integer.compare(b.length(), a.length())',
          output: '["clean", "fast", "nlp"]',
        },
      ],
      diagram: {
        title: 'Lambda Pipeline Stage Composition',
        caption: 'Each functional interface supplies one pluggable rule to the Java NLP stream.',
        type: 'flow',
        nodes: [
          { id: 'raw', label: 'Raw Tokens', sublabel: 'List<String>' },
          { id: 'fn', label: 'Function', sublabel: 's -> normalize(s)', highlight: true },
          { id: 'pred', label: 'Predicate', sublabel: 's -> keep(s)', highlight: true },
          { id: 'cmp', label: 'Comparator', sublabel: '(a,b) -> compare' },
          { id: 'out', label: 'Clean Output', sublabel: 'List<String>' },
        ],
      },
      javaVsPythonNote:
        'Python lambdas (lambda s: s.lower()) are restricted to a single expression and cannot contain statements. Java lambdas support both single expressions and full multi-statement { ... } blocks, and are statically type-checked against a functional interface.',
    },
    realWorldApplications: [
      {
        domain: 'Search Indexing',
        application: 'Configurable token filter chains',
        impact: 'Lets teams toggle lowercasing, stopword removal, and length guards without writing new filter subclasses.',
      },
      {
        domain: 'Distributed NLP',
        application: 'Spark/Flink map and filter transformations',
        impact: 'Expresses per-document preprocessing stages concisely with compile-time type safety.',
      },
      {
        domain: 'Evaluation Harnesses',
        application: 'Custom scoring and sorting comparators',
        impact: 'Ranks candidate predictions by F1, confidence, or length tie-breakers in one line.',
      },
      {
        domain: 'Event-Driven Chatbots',
        application: 'Intent handler registration',
        impact: 'Maps intent labels directly to small lambda callbacks inside a dispatch table.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-20-java-lambda-expressions.ipynb',
      primaryLanguage: 'java',
      overview:
        'Eight progressive Java programs demonstrating custom functional interfaces, syntax forms, built-in java.util.function interfaces, predicate/function composition, comparator sorting, effectively final closures, and a complete NLP preprocessing pipeline.',
      cells: [
        {
          cellNumber: 1,
          title: 'Custom @FunctionalInterface for Token Normalization',
          language: 'java',
          code: `// File: CustomFunctionalInterfaceDemo.java
@FunctionalInterface
interface TextRule {
    String apply(String token);

    default String label() {
        return "TextRule";
    }
}

public class CustomFunctionalInterfaceDemo {
    public static void main(String[] args) {
        TextRule lower = s -> s.toLowerCase();
        TextRule stripPunct = s -> s.replaceAll("[^a-zA-Z0-9]", "");
        String raw = "NLP-Toolkit!";
        System.out.println("Original : " + raw);
        System.out.println("Lower    : " + lower.apply(raw));
        System.out.println("Stripped : " + stripPunct.apply(lower.apply(raw)));
    }
}`,
          explanation:
            'Defines a custom @FunctionalInterface with one abstract method apply() and implements it with two concise lambda expressions.',
          expectedOutput: `Original : NLP-Toolkit!
Lower    : nlp-toolkit!
Stripped : nlptoolkit`,
        },
        {
          cellNumber: 2,
          title: 'Lambda Syntax Forms: Zero, One, and Two Parameters',
          language: 'java',
          code: `// File: LambdaSyntaxFormsDemo.java
import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.Supplier;

public class LambdaSyntaxFormsDemo {
    public static void main(String[] args) {
        Supplier<String> defaultTag = () -> "NN";
        Function<String, Integer> tokenLength = s -> s.length();
        BiFunction<String, String, String> tagPair = (word, tag) -> word + "/" + tag;

        System.out.println("Default tag : " + defaultTag.get());
        System.out.println("Length      : " + tokenLength.apply("tokenization"));
        System.out.println("Tagged pair : " + tagPair.apply("model", defaultTag.get()));
    }
}`,
          explanation:
            'Compares empty parentheses () ->, single inferred parameter s ->, and multiple parameters (word, tag) ->.',
          expectedOutput: `Default tag : NN
Length      : 12
Tagged pair : model/NN`,
        },
        {
          cellNumber: 3,
          title: 'Multi-Statement Block Lambda for Token Categorization',
          language: 'java',
          code: `// File: BlockLambdaDemo.java
import java.util.function.Function;

public class BlockLambdaDemo {
    public static void main(String[] args) {
        Function<String, String> classify = token -> {
            if (token == null || token.trim().isEmpty()) {
                return "EMPTY";
            }
            if (token.matches("\\\\d+")) {
                return "NUMBER";
            }
            if (token.matches("[.,!?;:]+")) {
                return "PUNCT";
            }
            return "WORD";
        };

        String[] tokens = {"Python", "2026", "!", "  ", "NLP"};
        for (String t : tokens) {
            System.out.println("[" + t + "] -> " + classify.apply(t));
        }
    }
}`,
          explanation:
            'Uses curly braces and explicit return statements when a lambda needs branching or validation logic.',
          expectedOutput: `[Python] -> WORD
[2026] -> NUMBER
[!] -> PUNCT
[  ] -> EMPTY
[NLP] -> WORD`,
        },
        {
          cellNumber: 4,
          title: 'Predicate Composition for Stopword and Length Filtering',
          language: 'java',
          code: `// File: PredicateCompositionDemo.java
import java.util.List;
import java.util.Set;
import java.util.function.Predicate;

public class PredicateCompositionDemo {
    public static void main(String[] args) {
        Set<String> stopwords = Set.of("the", "is", "and", "of", "in");
        Predicate<String> minLen = s -> s.length() >= 3;
        Predicate<String> notStop = s -> !stopwords.contains(s);
        Predicate<String> alphaOnly = s -> s.matches("[a-z]+");

        Predicate<String> keepToken = minLen.and(notStop).and(alphaOnly);
        List<String> tokens = List.of("the", "nlp", "is", "42", "pipeline", "and", "ai", "works");

        for (String t : tokens) {
            if (keepToken.test(t)) {
                System.out.println("KEEP: " + t);
            }
        }
    }
}`,
          explanation:
            'Builds reusable filtering rules and combines them declaratively with Predicate.and().',
          expectedOutput: `KEEP: nlp
KEEP: pipeline
KEEP: works`,
        },
        {
          cellNumber: 5,
          title: 'Function Chaining with andThen() and compose()',
          language: 'java',
          code: `// File: FunctionChainingDemo.java
import java.util.function.Function;

public class FunctionChainingDemo {
    public static void main(String[] args) {
        Function<String, String> trim = s -> s.trim();
        Function<String, String> lower = s -> s.toLowerCase();
        Function<String, String> strip = s -> s.replaceAll("[^a-z0-9 ]", "");
        Function<String, String> normalize = trim.andThen(lower).andThen(strip);

        String sample = "   Hello, NLP 101!!  ";
        System.out.println("Normalized: [" + normalize.apply(sample) + "]");

        Function<String, Integer> wordCount = s -> s.split("\\\\s+").length;
        int count = normalize.andThen(wordCount).apply(sample);
        System.out.println("Word count: " + count);
    }
}`,
          explanation:
            'Chains small single-purpose transformations into one end-to-end normalization function.',
          expectedOutput: `Normalized: [hello nlp 101]
Word count: 3`,
        },
        {
          cellNumber: 6,
          title: 'Sorting Vocabulary Entries with Comparator Lambdas',
          language: 'java',
          code: `// File: ComparatorLambdaDemo.java
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class ComparatorLambdaDemo {
    public static void main(String[] args) {
        Map<String, Integer> freqs = Map.of("nlp", 5, "java", 3, "token", 5, "lambda", 2);
        List<Map.Entry<String, Integer>> entries = new ArrayList<>(freqs.entrySet());

        entries.sort((a, b) -> {
            int cmp = Integer.compare(b.getValue(), a.getValue());
            return cmp != 0 ? cmp : a.getKey().compareTo(b.getKey());
        });

        for (Map.Entry<String, Integer> e : entries) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
    }
}`,
          explanation:
            'Passes a Comparator lambda that orders tokens by descending frequency and breaks ties alphabetically.',
          expectedOutput: `nlp -> 5
token -> 5
java -> 3
lambda -> 2`,
        },
        {
          cellNumber: 7,
          title: 'Effectively Final Captures and AtomicInteger Counter',
          language: 'java',
          code: `// File: EffectivelyFinalDemo.java
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Consumer;

public class EffectivelyFinalDemo {
    public static void main(String[] args) {
        int minLength = 4; // effectively final
        AtomicInteger keptCount = new AtomicInteger(0);

        Consumer<String> reporter = tok -> {
            if (tok.length() >= minLength) {
                keptCount.incrementAndGet();
                System.out.println("Accepted: " + tok);
            }
        };

        List.of("hi", "text", "nlp", "corpus", "syntax").forEach(reporter);
        System.out.println("Total kept: " + keptCount.get());
    }
}`,
          explanation:
            'Illustrates reading an effectively final primitive threshold and safely tracking a count via AtomicInteger.',
          expectedOutput: `Accepted: text
Accepted: corpus
Accepted: syntax
Total kept: 3`,
        },
        {
          cellNumber: 8,
          title: 'Mini End-to-End Lambda Token Pipeline',
          language: 'java',
          code: `// File: LambdaNlpPipeline.java
import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

public class LambdaNlpPipeline {
    public static void main(String[] args) {
        String text = "The NLP pipeline is fast, clean, and the pipeline works!";
        Set<String> stops = Set.of("the", "is", "and");

        List<String> result = Arrays.stream(text.split("\\\\s+"))
            .map(tok -> tok.toLowerCase().replaceAll("[^a-z]", ""))
            .filter(tok -> tok.length() >= 3 && !stops.contains(tok))
            .distinct()
            .sorted((a, b) -> a.compareTo(b))
            .collect(Collectors.toList());

        System.out.println("Clean vocab: " + result);
    }
}`,
          explanation:
            'Combines map, filter, distinct, sorted, and collect with lambdas into a compact, readable NLP vocabulary builder.',
          expectedOutput: `Clean vocab: [clean, fast, nlp, pipeline, works]`,
        },
      ],
    },
    challenge: {
      id: 'u2-20-challenge',
      title: 'Composable Lambda Filter Engine',
      problem:
        'Write a Java method applyFilters(List<String> tokens, List<Predicate<String>> rules) that combines an arbitrary list of predicates with logical AND and returns only the tokens that satisfy every rule.',
      input:
        'Tokens: ["The", "API", "123", "tokenization", "is", "solid!"], Rules: length >= 3, not a stopword, matches alphabetic characters after lowercasing.',
      expectedOutput: 'Filtered tokens: [api, tokenization]',
      constraints: [
        'Use Predicate<String> and reduce/compose with Predicate::and without modifying the input list.',
        'Handle an empty rules list gracefully by keeping all tokens.',
      ],
      hints: [
        'Start the combined predicate with t -> true so an empty rules list passes everything.',
        'Normalize tokens before testing or pass normalized copies to the predicate chain.',
      ],
      evaluationCriteria: [
        'Correct predicate composition for any number of rules (including 0 rules).',
        'No mutation of the caller’s original token list.',
        'Clear demonstration of at least 3 distinct lambda rules.',
      ],
      sampleSolution: `import java.util.List;
import java.util.Set;
import java.util.function.Predicate;
import java.util.stream.Collectors;

public class LambdaFilterEngineChallenge {
    public static List<String> applyFilters(List<String> tokens, List<Predicate<String>> rules) {
        Predicate<String> combined = rules.stream().reduce(t -> true, Predicate::and);
        return tokens.stream()
            .map(s -> s.toLowerCase().replaceAll("[^a-z0-9]", ""))
            .filter(combined)
            .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        Set<String> stops = Set.of("the", "is", "and");
        List<Predicate<String>> rules = List.of(
            s -> s.length() >= 3,
            s -> !stops.contains(s),
            s -> s.matches("[a-z]+")
        );
        List<String> input = List.of("The", "API", "123", "tokenization", "is", "solid!");
        System.out.println("Filtered tokens: " + applyFilters(input, rules));
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Java lambdas require a functional interface target type, while Python lambdas are untyped expressions limited to one line. Which design catches bugs earlier in a large NLP codebase?',
      pairGuidance:
        'Compare a wrong-argument bug (passing a Predicate where a Function is expected). Explain when each language discovers the mistake and how that affects refactoring.',
      sampleResponses: [
        {
          persona: 'Static-Typing Advocate',
          response:
            'In Java, passing a lambda with the wrong return type or parameter count fails immediately at compile time with clear type diagnostics, making refactoring shared NLP pipelines much safer.',
        },
        {
          persona: 'Exploratory Researcher',
          response:
            'Python’s lightweight lambda is great for quick pandas or NLTK one-liners, but once a lambda grows past one expression, Java’s block lambdas or a regular named def function are much easier to read and maintain.',
        },
      ],
    },
  },

  // =========================================================================
  // Topic 21: Method and Constructor References
  // =========================================================================
  {
    id: 'u2-21',
    unitId: 'unit-2',
    order: 21,
    slug: 'method-and-constructor-references',
    title: 'Method and Constructor References',
    subtitle: 'Replacing pass-through lambdas with expressive :: references in Java NLP code',
    track: 'java-oop',
    estimatedMinutes: 30,
    coMapping: ['CO3'],
    bloomLevel: 'Apply',
    learningObjectives: [
      'Identify when a pass-through lambda can be simplified into a :: method or constructor reference.',
      'Differentiate all four reference forms: static method, bound instance method, unbound instance method, and constructor reference.',
      'Use ClassName::new with Supplier, Function, and BiFunction to instantiate NLP data objects cleanly.',
      'Recognize cases where an explicit lambda is clearer than a method reference (such as argument transformation or multi-step logic).',
    ],
    analogy: {
      title: 'Speed-Dial Button vs Reading Out a Phone Number',
      everydayExample:
        'If your team already knows the exact office extension for the printer room, saying "call extension 404" is faster and clearer than repeating every instruction needed to place the call.',
      nlpMapping:
        'When a lambda does nothing except forward its parameter straight to an existing method — like s -> s.toLowerCase() — writing String::toLowerCase is the speed-dial shorthand that points directly to that method.',
      keyTakeaway:
        'Method references remove wrapper noise when a named method already matches the functional interface signature.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'After writing a few lambdas, you quickly notice a recurring pattern: x -> ExistingClass.helper(x) or s -> s.trim(). These pass-through lambdas merely delegate to a method that already exists. Java’s double-colon operator (::) turns those into method references and constructor references, making stream pipelines read like clean English sentences.',
      keyPoints: [
        'Static method reference: ClassName::staticMethod (replaces x -> ClassName.staticMethod(x)).',
        'Bound instance reference: object::instanceMethod (replaces x -> object.instanceMethod(x)).',
        'Unbound instance reference: ClassName::instanceMethod (replaces (obj, x) -> obj.instanceMethod(x) or obj -> obj.instanceMethod()).',
        'Constructor reference: ClassName::new (replaces () -> new ClassName() or x -> new ClassName(x)).',
      ],
      terminology: [
        {
          term: 'Method Reference',
          definition: 'Shorthand syntax (::) that passes an existing method as an implementation of a functional interface.',
        },
        {
          term: 'Bound Instance Reference',
          definition: 'A reference tied to one specific object instance, such as System.out::println or stopSet::contains.',
        },
        {
          term: 'Unbound Instance Reference',
          definition: 'A reference on a class name whose receiver object becomes the first parameter of the functional interface, e.g., String::toLowerCase.',
        },
        {
          term: 'Constructor Reference',
          definition: 'ClassName::new syntax that delegates object creation to a matching constructor signature.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'Modern Java NLP code relies heavily on Stream pipelines. Writing .map(String::trim).map(String::toLowerCase).filter(stopSet::contains) reads directly as a specification without repetitive parameter names (s -> s.) cluttering every stage.',
      realWorldHook:
        'Enterprise search services, Spring Boot NLP microservices, and Jackson/Stream mappers routinely use String::trim, Objects::nonNull, Token::new, and Token[]::new for concise, zero-boilerplate data pipelines.',
      careerRelevance:
        'Code reviews and Java certifications frequently ask candidates to classify all four :: forms and predict overload resolution ambiguities.',
    },
    problemStatement: {
      statement:
        'Refactor a verbose lambda-based NLP preprocessing pipeline into clean static, bound, unbound, and constructor references while keeping exact output equivalence and avoiding over-clever unreadable code.',
      inputs:
        'A list of raw string tokens (some null or blank), a stopword set, and a Token record/class storing text and length.',
      expectedOutput:
        'A list of validated Token objects and a Token[] array produced by chaining :: references inside a Stream pipeline.',
      keyChallenges: [
        'Distinguishing bound (stopSet::contains) vs unbound (String::compareToIgnoreCase) receiver semantics.',
        'Selecting the right constructor overload when multiple constructors exist (Token::new).',
        'Knowing when NOT to use :: (e.g., when you need to mutate an argument or log extra context).',
        'Using array constructor references (Token[]::new) with Stream.toArray().',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-21-q1',
        question: 'In .filter(stopSet::contains), is this a bound or unbound instance method reference? Why?',
        hint: 'Ask yourself whether stopSet already exists before the stream runs.',
        explanation:
          'Because stopSet is a specific existing object instance, every stream element is passed as the argument to stopSet.contains(element).',
        sampleAnswer:
          'It is a bound instance method reference. The receiver (stopSet) is already fixed, so the lambda equivalent is s -> stopSet.contains(s).',
      },
      {
        id: 'u2-21-q2',
        question: 'Why does String::toLowerCase match Function<String, String> even though toLowerCase() takes zero arguments?',
        hint: 'Think about where the target String object comes from in an unbound reference.',
        explanation:
          'In an unbound instance reference, the first parameter of the functional interface becomes the receiver object on which the method is called.',
        sampleAnswer:
          'Because String::toLowerCase is unbound, the single String argument passed to Function.apply(s) becomes the receiver s in s.toLowerCase().',
      },
      {
        id: 'u2-21-q3',
        question: 'When should you keep an explicit lambda instead of switching to a method reference?',
        hint: 'Think about readability when multiple transformations or conditionals are needed.',
        explanation:
          'Method references shine only for direct pass-through calls; complex logic or overloaded ambiguity can actually hurt clarity.',
        sampleAnswer:
          'Keep an explicit lambda when you pass constants/extra expressions (s -> s.substring(0, 3)), handle exceptions, add logging, or when an overloaded method name makes the reader guess which signature is picked.',
      },
    ],
    methodology: {
      overview:
        'Scan each lambda in your pipeline and check whether its body simply calls a single existing method or constructor with the exact parameters received. Replace each pass-through lambda with the matching :: form and verify the target functional interface resolves the intended overload.',
      algorithmSteps: [
        'Inspect each lambda parameter list and body.',
        'If it calls Class.staticMethod(x), rewrite as Class::staticMethod.',
        'If it calls existingObj.method(x), rewrite as existingObj::method.',
        'If it calls firstArg.method(restArgs), rewrite as ClassName::method.',
        'If it calls new ClassName(args), rewrite as ClassName::new.',
      ],
      ipoDemo: [
        {
          stage: 'Non-null filter',
          input: '["  NLP ", null, "Java", ""]',
          operation: 'filter(Objects::nonNull)',
          output: '["  NLP ", "Java", ""]',
        },
        {
          stage: 'Trim & lower',
          input: 'Non-null tokens',
          operation: 'map(String::trim).map(String::toLowerCase)',
          output: '["nlp", "java", ""]',
        },
        {
          stage: 'Instantiate',
          input: '["nlp", "java"]',
          operation: 'map(Token::new)',
          output: '[Token(nlp,3), Token(java,4)]',
        },
        {
          stage: 'Collect array',
          input: 'Stream<Token>',
          operation: 'toArray(Token[]::new)',
          output: 'Token[2] array',
        },
      ],
      diagram: {
        title: 'Four Forms of Java Method & Constructor References',
        caption: 'Reference form compared with its exact lambda equivalent.',
        type: 'table',
        tableHeaders: ['Form', 'Reference Syntax', 'Lambda Equivalent', 'NLP Example'],
        tableRows: [
          ['Static', 'Class::staticMethod', 'x -> Class.staticMethod(x)', 'Objects::nonNull'],
          ['Bound Instance', 'obj::method', 'x -> obj.method(x)', 'System.out::println'],
          ['Unbound Instance', 'Class::method', '(a, b) -> a.method(b)', 'String::compareToIgnoreCase'],
          ['Constructor', 'Class::new', 'x -> new Class(x)', 'Token::new / Token[]::new'],
        ],
      },
      javaVsPythonNote:
        'In Python, functions are already first-class objects, so you pass str.lower, len, or Token directly without any :: operator (e.g., map(str.lower, tokens)). Java needs :: because methods are not standalone first-class objects.',
    },
    realWorldApplications: [
      {
        domain: 'Text Cleaning',
        application: 'Null-safe trim/normalize pipelines',
        impact: 'Chains Objects::nonNull, String::trim, and String::toLowerCase cleanly across millions of log lines.',
      },
      {
        domain: 'DTO & Entity Mapping',
        application: 'Converting raw strings into Token/Document objects',
        impact: 'Uses Token::new and Document::new with Stream.map() to eliminate repetitive factory loops.',
      },
      {
        domain: 'Lexicon Sorting',
        application: 'Case-insensitive alphabetical ordering',
        impact: 'Uses String::compareToIgnoreCase directly inside List.sort() or TreeSet.',
      },
      {
        domain: 'Diagnostics & Logging',
        application: 'Printing or collecting processed streams',
        impact: 'Uses System.out::println or logger::info as concise Consumer references.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-21-java-method-constructor-references.ipynb',
      primaryLanguage: 'java',
      overview:
        'Eight focused Java examples covering all four :: reference forms, overloaded constructor selection, array constructor references, custom NLP normalizer objects, and readability comparisons.',
      cells: [
        {
          cellNumber: 1,
          title: 'Static Method References in Token Cleaning',
          language: 'java',
          code: `// File: StaticMethodRefDemo.java
import java.util.Arrays;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

public class StaticMethodRefDemo {
    static String normalize(String s) {
        return s.trim().toLowerCase();
    }

    public static void main(String[] args) {
        List<String> raw = Arrays.asList("  NLP ", null, " Java", null, "Tokens  ");
        List<String> clean = raw.stream()
            .filter(Objects::nonNull)
            .map(StaticMethodRefDemo::normalize)
            .collect(Collectors.toList());
        System.out.println("Clean: " + clean);
    }
}`,
          explanation:
            'Replaces x -> Objects.nonNull(x) and x -> StaticMethodRefDemo.normalize(x) with static method references.',
          expectedOutput: `Clean: [nlp, java, tokens]`,
        },
        {
          cellNumber: 2,
          title: 'Bound Instance Method Reference with Stopword Filter',
          language: 'java',
          code: `// File: BoundInstanceRefDemo.java
import java.util.List;
import java.util.Set;
import java.util.function.Predicate;

public class BoundInstanceRefDemo {
    public static void main(String[] args) {
        Set<String> stopwords = Set.of("the", "is", "and", "of");
        Predicate<String> isStop = stopwords::contains;

        List<String> tokens = List.of("the", "model", "is", "accurate", "and", "fast");
        tokens.stream()
            .filter(isStop.negate())
            .forEach(System.out::println);
    }
}`,
          explanation:
            'Uses two bound instance references: stopwords::contains for testing membership and System.out::println for output.',
          expectedOutput: `model
accurate
fast`,
        },
        {
          cellNumber: 3,
          title: 'Unbound Instance Method Reference on String',
          language: 'java',
          code: `// File: UnboundInstanceRefDemo.java
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class UnboundInstanceRefDemo {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(List.of("  Syntax ", "nlp", "Grammar", "Corpus "));
        List<String> normalized = words.stream()
            .map(String::trim)
            .map(String::toLowerCase)
            .sorted(String::compareToIgnoreCase)
            .collect(Collectors.toList());
        System.out.println("Sorted: " + normalized);
    }
}`,
          explanation:
            'Demonstrates unbound references where each stream element becomes the receiver of trim(), toLowerCase(), and compareToIgnoreCase().',
          expectedOutput: `Sorted: [corpus, grammar, nlp, syntax]`,
        },
        {
          cellNumber: 4,
          title: 'Constructor Reference for NLP Token Objects',
          language: 'java',
          code: `// File: ConstructorRefDemo.java
import java.util.List;
import java.util.stream.Collectors;

class TokenItem {
    final String text;
    final int length;

    TokenItem(String text) {
        this.text = text;
        this.length = text.length();
    }

    @Override
    public String toString() {
        return text + "(" + length + ")";
    }
}

public class ConstructorRefDemo {
    public static void main(String[] args) {
        List<String> raw = List.of("token", "lemma", "stem");
        List<TokenItem> items = raw.stream()
            .map(TokenItem::new)
            .collect(Collectors.toList());
        System.out.println(items);
    }
}`,
          explanation:
            'Uses TokenItem::new inside map() to match Function<String, TokenItem> and construct one object per word.',
          expectedOutput: `[token(5), lemma(5), stem(4)]`,
        },
        {
          cellNumber: 5,
          title: 'Overloaded Constructor Resolution with Functional Targets',
          language: 'java',
          code: `// File: OverloadedConstructorRefDemo.java
import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.Supplier;

class TaggedWord {
    final String word;
    final String tag;

    TaggedWord() { this("UNK", "X"); }
    TaggedWord(String word) { this(word, "NN"); }
    TaggedWord(String word, String tag) { this.word = word; this.tag = tag; }

    @Override
    public String toString() { return word + "/" + tag; }
}

public class OverloadedConstructorRefDemo {
    public static void main(String[] args) {
        Supplier<TaggedWord> empty = TaggedWord::new;
        Function<String, TaggedWord> defaultTag = TaggedWord::new;
        BiFunction<String, String, TaggedWord> exact = TaggedWord::new;

        System.out.println(empty.get());
        System.out.println(defaultTag.apply("corpus"));
        System.out.println(exact.apply("parse", "VB"));
    }
}`,
          explanation:
            'Shows how target typing picks the 0-arg, 1-arg, or 2-arg constructor from the exact same TaggedWord::new expression.',
          expectedOutput: `UNK/X
corpus/NN
parse/VB`,
        },
        {
          cellNumber: 6,
          title: 'Array Constructor Reference with Stream.toArray()',
          language: 'java',
          code: `// File: ArrayConstructorRefDemo.java
import java.util.Arrays;
import java.util.List;

public class ArrayConstructorRefDemo {
    public static void main(String[] args) {
        List<String> tokens = List.of("java", "method", "reference");
        String[] upperArray = tokens.stream()
            .map(String::toUpperCase)
            .toArray(String[]::new);

        System.out.println("Array length: " + upperArray.length);
        System.out.println("Contents    : " + Arrays.toString(upperArray));
    }
}`,
          explanation:
            'Uses String[]::new so toArray() returns a strongly typed String[] instead of Object[].',
          expectedOutput: `Array length: 3
Contents    : [JAVA, METHOD, REFERENCE]`,
        },
        {
          cellNumber: 7,
          title: 'Bound Reference to a Stateful Custom Prefix Filter',
          language: 'java',
          code: `// File: PrefixFilterRefDemo.java
import java.util.List;

class PrefixMatcher {
    private final String prefix;

    PrefixMatcher(String prefix) {
        this.prefix = prefix;
    }

    boolean matches(String token) {
        return token.startsWith(prefix);
    }
}

public class PrefixFilterRefDemo {
    public static void main(String[] args) {
        PrefixMatcher unFilter = new PrefixMatcher("un");
        List<String> words = List.of("undo", "model", "unknown", "token", "unique");
        words.stream()
            .filter(unFilter::matches)
            .forEach(System.out::println);
    }
}`,
          explanation:
            'Binds a configured helper object (unFilter::matches) so its internal prefix state is reused across the stream.',
          expectedOutput: `undo
unknown
unique`,
        },
        {
          cellNumber: 8,
          title: 'End-to-End Pipeline Combining All Four :: Forms',
          language: 'java',
          code: `// File: AllFourRefsPipeline.java
import java.util.Arrays;
import java.util.List;
import java.util.Objects;
import java.util.Set;

class VocabEntry {
    final String word;
    VocabEntry(String word) { this.word = word; }
    @Override public String toString() { return "V<" + word + ">"; }
}

public class AllFourRefsPipeline {
    static boolean isNonBlank(String s) {
        return !s.isEmpty();
    }

    public static void main(String[] args) {
        Set<String> stops = Set.of("the", "and");
        List<String> raw = Arrays.asList("  The ", null, "NLP", "  ", "Java", "and", "streams");

        VocabEntry[] entries = raw.stream()
            .filter(Objects::nonNull)              // Static
            .map(String::trim)                     // Unbound instance
            .map(String::toLowerCase)              // Unbound instance
            .filter(AllFourRefsPipeline::isNonBlank) // Static
            .filter(((java.util.function.Predicate<String>) stops::contains).negate()) // Bound
            .sorted(String::compareTo)             // Unbound instance
            .map(VocabEntry::new)                  // Constructor
            .toArray(VocabEntry[]::new);           // Array constructor

        System.out.println(Arrays.toString(entries));
    }
}`,
          explanation:
            'Brings together static, bound instance, unbound instance, constructor, and array constructor references in one pipeline.',
          expectedOutput: `[V<java>, V<nlp>, V<streams>]`,
        },
      ],
    },
    challenge: {
      id: 'u2-21-challenge',
      title: 'Refactor Verbose Lambdas to :: References',
      problem:
        'Rewrite a lambda-heavy NLP sentence normalizer so every pass-through lambda uses the appropriate method or constructor reference, while converting words into immutable Pair(word, length) objects.',
      input: '["  Hello ", null, "WORLD", "", "Java  "]',
      expectedOutput: '[hello:5, java:4, world:5]',
      constraints: [
        'Use at least one static, one unbound instance, one bound instance, and one constructor reference.',
        'Sort alphabetically before creating the final output array.',
      ],
      hints: [
        'Filter nulls with Objects::nonNull, clean with String::trim and String::toLowerCase.',
        'Use a custom class constructor reference WordStat::new and toArray(WordStat[]::new).',
      ],
      evaluationCriteria: [
        'All four reference forms correctly used.',
        'Identical semantic output on null, blank, and mixed-case inputs.',
        'Clean, readable stream order.',
      ],
      sampleSolution: `import java.util.Arrays;
import java.util.List;
import java.util.Objects;

class WordStat {
    final String word;
    WordStat(String word) { this.word = word; }
    @Override public String toString() { return word + ":" + word.length(); }
}

public class MethodRefRefactorChallenge {
    static boolean nonEmpty(String s) { return !s.isEmpty(); }

    public static void main(String[] args) {
        List<String> input = Arrays.asList("  Hello ", null, "WORLD", "", "Java  ");
        WordStat[] out = input.stream()
            .filter(Objects::nonNull)
            .map(String::trim)
            .map(String::toLowerCase)
            .filter(MethodRefRefactorChallenge::nonEmpty)
            .sorted(String::compareTo)
            .map(WordStat::new)
            .toArray(WordStat[]::new);
        System.out.println(Arrays.toString(out));
    }
}`,
      language: 'java',
      difficulty: 'Beginner',
    },
    reflectionAndDiscussion: {
      prompt:
        'Method references make pipelines shorter, but Python simply passes function objects directly (map(str.lower, tokens)). Does Java’s :: syntax improve clarity, or can overusing it hide what arguments flow into a method?',
      pairGuidance:
        'Pick one example where :: is unmistakably clearer than a lambda and one example where an explicit lambda helps a newcomer understand the parameter types faster.',
      sampleResponses: [
        {
          persona: 'Pipeline Architect',
          response:
            'In .filter(Objects::nonNull).map(String::trim).map(String::toLowerCase), :: removes pure noise and lets you scan the whole preprocessing recipe in one second.',
        },
        {
          persona: 'Newcomer Mentor',
          response:
            'Overloaded references like TaggedWord::new can confuse readers when three constructors exist. In those spots, naming the parameters or adding a clear variable type keeps onboarding painless.',
        },
      ],
    },
  },

  // =========================================================================
  // Topic 22: Local and Anonymous Classes
  // =========================================================================
  {
    id: 'u2-22',
    unitId: 'unit-2',
    order: 22,
    slug: 'local-and-anonymous-classes',
    title: 'Local and Anonymous Classes',
    subtitle: 'Scoping one-off helper classes and comparing them with lambdas in Java NLP',
    track: 'java-oop',
    estimatedMinutes: 35,
    coMapping: ['CO3'],
    bloomLevel: 'Analyze',
    learningObjectives: [
      'Define a local class inside a method to encapsulate multi-field state or helper logic needed only in that scope.',
      'Write anonymous inner classes that implement multi-method interfaces or extend abstract classes inline.',
      'Analyze key differences between anonymous inner classes and lambdas (this binding, state fields, multi-method support, bytecode).',
      'Choose the right tool — top-level class, local class, anonymous class, or lambda — for a given NLP component.',
    ],
    analogy: {
      title: 'Pop-Up Booth Inside a Conference Hall',
      everydayExample:
        'For a single workshop session, organizers sometimes set up a small pop-up desk right inside that room — either labeled for the afternoon (local class) or unlabeled for a single quick task (anonymous class) — instead of building a permanent office on campus.',
      nlpMapping:
        'A local class lives strictly inside one method when you need named helper structure for that algorithm alone. An anonymous class defines and instantiates a one-off subclass or multi-method interface right at the call site.',
      keyTakeaway:
        'Keep one-off helper logic as close as possible to where it is used — and prefer lambdas when a single abstract method is enough.',
    },
    relatedPracticals: ['experiment-09'],
    background: {
      summary:
        'Not every helper type deserves its own .java file at the package level. Java supports two method-scoped class forms: local classes (named classes declared inside a method or block) and anonymous classes (unnamed expressions that extend a class or implement an interface inline). Even after Java 8 introduced lambdas, local and anonymous classes remain essential whenever you need multiple methods, instance fields, or an abstract superclass.',
      keyPoints: [
        'Local classes are declared inside a method, can have constructors, fields, and multiple methods, and are invisible outside that method.',
        'Anonymous classes have no name, declare and instantiate in a single expression, and can extend abstract/concrete classes or implement multi-method interfaces.',
        'Both forms can read final or effectively final local variables from the enclosing method.',
        'Crucial difference from lambdas: inside an anonymous class, `this` refers to the anonymous class instance; inside a lambda, `this` refers to the enclosing class instance.',
      ],
      terminology: [
        {
          term: 'Local Class',
          definition: 'A named class declared inside a method, constructor, or initializer block, scoped strictly to that block.',
        },
        {
          term: 'Anonymous Class',
          definition: 'An unnamed class declared and instantiated inline in a single new SuperType(...) { ... } expression.',
        },
        {
          term: 'Lexical this',
          definition: 'In a lambda, `this` refers to the surrounding class; in an anonymous class, `this` refers to the anonymous object itself.',
        },
        {
          term: 'Shadowing',
          definition: 'When a parameter or field declared inside a local or anonymous class hides an identically named variable from the enclosing scope.',
        },
      ],
    },
    motivation: {
      whyItMatters:
        'While lambdas handle single-method callbacks gracefully, real NLP tools still encounter multi-method interfaces (like TokenizerListener with onStart, onToken, and onEnd), stateful accumulators inside one method, and abstract base classes (like Java’s AbstractList or custom BaseAnalyzer). Knowing all three forms lets you choose the cleanest abstraction.',
      realWorldHook:
        'Legacy Java NLP frameworks, Swing/JavaFX text-inspection UIs, SAX XML corpus parsers, and JUnit custom extensions use anonymous and local classes extensively.',
      careerRelevance:
        'Senior Java interviews frequently ask "When can you NOT replace an anonymous class with a lambda?" — testing `this` binding, abstract classes, multi-method interfaces, and mutable instance fields.',
    },
    problemStatement: {
      statement:
        'Design a Java corpus scanner that uses a local class to track method-scoped token statistics, an anonymous class to implement a multi-method ScanListener callback, and a lambda for a simple single-method filter — and analyze the trade-offs between all three.',
      inputs:
        'A list of sentences to tokenize and count, plus a minimum token length threshold.',
      expectedOutput:
        'Structured callback events (start, token count, end), a method-scoped summary object from the local class, and a clear comparison of `this` binding between anonymous classes and lambdas.',
      keyChallenges: [
        'Keeping local class visibility clean without leaking implementation details into the enclosing package.',
        'Implementing all abstract methods of a multi-method interface in an anonymous class.',
        'Handling `this` correctly inside an anonymous class vs a lambda (using OuterClass.this when needed).',
        'Deciding when a local class should be promoted to a top-level class for reuse and testing.',
      ],
    },
    reflexiveQuestions: [
      {
        id: 'u2-22-q1',
        question: 'List three things an anonymous class can do that a Java lambda cannot.',
        hint: 'Think about inheritance, method count, and instance state.',
        explanation:
          'Lambdas only target single-abstract-method interfaces and have no own identity or instance fields.',
        sampleAnswer:
          '(1) Extend an abstract or concrete class, (2) implement an interface with two or more abstract methods, and (3) declare mutable instance fields with its own `this` reference.',
      },
      {
        id: 'u2-22-q2',
        question: 'Why does a local class declared inside analyzeText() improve encapsulation compared to a public helper class?',
        hint: 'Think about who else in the codebase can see or depend on it.',
        explanation:
          'Limiting scope to one method keeps the package API clean and signals that the helper exists solely to support that algorithm.',
        sampleAnswer:
          'No other class or method can import or accidentally couple to a local class, preventing API bloat while still letting you organize state and helper methods cleanly inside analyzeText().',
      },
      {
        id: 'u2-22-q3',
        question: 'Inside an anonymous class, what does `this` refer to compared to inside a lambda inside the same outer method?',
        hint: 'One introduces a new object scope; the other shares the outer object scope.',
        explanation:
          'Understanding `this` prevents subtle bugs when calling outer helper methods or inspecting class names during logging.',
        sampleAnswer:
          'Inside an anonymous class, `this` refers to the anonymous class instance (use Outer.this for the outer object). Inside a lambda, `this` refers lexically to the enclosing outer class instance.',
      },
    ],
    methodology: {
      overview:
        'Evaluate the shape of your one-off NLP component: use a lambda for a single abstract method without extra fields; use an anonymous class for a one-time abstract subclass or multi-method listener; use a local class when one method needs a named helper with constructors or multiple helper methods.',
      algorithmSteps: [
        'Check whether the target is a functional interface with no needed instance state -> choose a lambda.',
        'If you need to extend an abstract class or implement 2+ abstract methods once -> choose an anonymous class.',
        'If a single method needs a reusable named helper (multiple instances or a constructor) -> choose a local class.',
        'Verify any captured outer local variables are final or effectively final.',
        'Promote the class to a static nested or top-level class if a second method or unit test needs direct access.',
      ],
      ipoDemo: [
        {
          stage: 'Single rule',
          input: 'filter(t -> t.length() >= 3)',
          operation: 'Lambda expression',
          output: 'Clean, zero-ceremony SAM filter',
        },
        {
          stage: 'Multi-method listener',
          input: 'ScanListener (onStart, onToken, onEnd)',
          operation: 'Anonymous class expression',
          output: 'Tracks start, per-token count, and summary inline',
        },
        {
          stage: 'Method-scoped stats',
          input: 'Local class TokenStats inside scan()',
          operation: 'Encapsulates word, count, and formatted summary',
          output: 'Named helper invisible outside scan()',
        },
      ],
      diagram: {
        title: 'Decision Matrix: Local Class vs Anonymous Class vs Lambda',
        caption: 'Choosing the right scoped Java construct for NLP helpers.',
        type: 'table',
        tableHeaders: ['Feature', 'Local Class', 'Anonymous Class', 'Lambda'],
        tableRows: [
          ['Has a name', 'Yes', 'No', 'No'],
          ['Extends abstract class', 'Yes', 'Yes', 'No (SAM interface only)'],
          ['Multiple abstract methods', 'Yes', 'Yes', 'No (exactly 1)'],
          ['Instance fields / state', 'Yes', 'Yes', 'No'],
          ['Meaning of `this`', 'Local class instance', 'Anonymous instance', 'Enclosing outer instance'],
        ],
      },
      javaVsPythonNote:
        'Python allows declaring a nested `class Helper:` directly inside any `def` function (similar to Java’s local class), and uses `type(...)` or closures instead of Java’s anonymous inner classes.',
    },
    realWorldApplications: [
      {
        domain: 'Corpus Parsing',
        application: 'Multi-method event listeners (onStart/onToken/onEnd)',
        impact: 'Implements streaming callbacks inline without polluting packages with tiny single-use classes.',
      },
      {
        domain: 'Algorithm Internals',
        application: 'Method-local state carriers (Pair, Candidate, Span)',
        impact: 'Keeps internal beam-search or Viterbi helper structs strictly scoped inside the decoding method.',
      },
      {
        domain: 'Text Tooling',
        application: 'One-off subclasses of abstract analyzers',
        impact: 'Overrides template-method hooks directly at the call site for quick experiments.',
      },
      {
        domain: 'Testing & Diagnostics',
        application: 'Inline stub implementations of NLP services',
        impact: 'Creates lightweight fake tokenizers or listeners inside a single test method.',
      },
    ],
    colabImplementation: {
      notebookFilename: 'u2-22-java-local-anonymous-classes.ipynb',
      primaryLanguage: 'java',
      overview:
        'Eight hands-on Java programs demonstrating local classes, constructor/field usage, anonymous classes implementing multi-method interfaces, extending abstract classes, `this` binding vs lambdas, and a complete NLP corpus scanner.',
      cells: [
        {
          cellNumber: 1,
          title: 'Local Class Inside a Token Analysis Method',
          language: 'java',
          code: `// File: LocalClassDemo.java
public class LocalClassDemo {
    static void summarize(String sentence) {
        class TokenStats {
            final int total;
            final int longWords;

            TokenStats(String text) {
                String[] parts = text.trim().split("\\\\s+");
                this.total = parts.length;
                int count = 0;
                for (String p : parts) {
                    if (p.length() >= 4) count++;
                }
                this.longWords = count;
            }

            void print() {
                System.out.println("Total tokens: " + total + ", Long (>=4): " + longWords);
            }
        }

        TokenStats stats = new TokenStats(sentence);
        stats.print();
    }

    public static void main(String[] args) {
        summarize("Local classes organize helper logic cleanly");
    }
}`,
          explanation:
            'Declares a named local class TokenStats strictly inside summarize() with its own fields, constructor, and print() method.',
          expectedOutput: `Total tokens: 6, Long (>=4): 6`,
        },
        {
          cellNumber: 2,
          title: 'Local Class Accessing Effectively Final Outer Variable',
          language: 'java',
          code: `// File: LocalClassCaptureDemo.java
public class LocalClassCaptureDemo {
    static void filterWords(String[] words, int minLen) {
        class LengthChecker {
            boolean accepts(String w) {
                return w.length() >= minLen; // reads effectively final minLen
            }
        }

        LengthChecker checker = new LengthChecker();
        for (String w : words) {
            if (checker.accepts(w)) {
                System.out.println("PASS: " + w);
            }
        }
    }

    public static void main(String[] args) {
        filterWords(new String[]{"ai", "nlp", "syntax", "token", "is"}, 4);
    }
}`,
          explanation:
            'Shows how a local class reads the effectively final parameter minLen from its enclosing method.',
          expectedOutput: `PASS: syntax
PASS: token`,
        },
        {
          cellNumber: 3,
          title: 'Anonymous Class Implementing a Multi-Method Interface',
          language: 'java',
          code: `// File: AnonymousInterfaceDemo.java
interface ScanListener {
    void onStart(String label);
    void onToken(String token);
    void onEnd();
}

public class AnonymousInterfaceDemo {
    static void scan(String label, String[] tokens, ScanListener listener) {
        listener.onStart(label);
        for (String t : tokens) listener.onToken(t);
        listener.onEnd();
    }

    public static void main(String[] args) {
        scan("Demo", new String[]{"java", "nlp", "rules"}, new ScanListener() {
            private int count = 0;

            @Override
            public void onStart(String label) {
                System.out.println("Start: " + label);
            }

            @Override
            public void onToken(String token) {
                count++;
                System.out.println("  Token #" + count + ": " + token);
            }

            @Override
            public void onEnd() {
                System.out.println("End (total=" + count + ")");
            }
        });
    }
}`,
          explanation:
            'Uses an anonymous class because ScanListener has three abstract methods and needs a mutable count field — impossible with a lambda.',
          expectedOutput: `Start: Demo
  Token #1: java
  Token #2: nlp
  Token #3: rules
End (total=3)`,
        },
        {
          cellNumber: 4,
          title: 'Anonymous Subclass of an Abstract Base Class',
          language: 'java',
          code: `// File: AnonymousAbstractDemo.java
abstract class BaseNormalizer {
    abstract String transform(String token);

    String run(String token) {
        return transform(token.trim());
    }
}

public class AnonymousAbstractDemo {
    public static void main(String[] args) {
        BaseNormalizer upperNoPunct = new BaseNormalizer() {
            @Override
            String transform(String token) {
                return token.toUpperCase().replaceAll("[^A-Z]", "");
            }
        };

        System.out.println(upperNoPunct.run("  nlp-toolkit!  "));
    }
}`,
          explanation:
            'Extends an abstract class inline without creating a named subclass file.',
          expectedOutput: `NLPTOOLKIT`,
        },
        {
          cellNumber: 5,
          title: 'Comparing `this` Binding: Anonymous Class vs Lambda',
          language: 'java',
          code: `// File: ThisBindingComparison.java
public class ThisBindingComparison {
    private final String label = "OuterPipeline";

    void test() {
        Runnable anon = new Runnable() {
            private final String label = "AnonymousClass";

            @Override
            public void run() {
                System.out.println("Anon this.label   : " + this.label);
                System.out.println("Anon Outer.label  : " + ThisBindingComparison.this.label);
            }
        };

        Runnable lambda = () -> {
            System.out.println("Lambda this.label : " + this.label);
        };

        anon.run();
        lambda.run();
    }

    public static void main(String[] args) {
        new ThisBindingComparison().test();
    }
}`,
          explanation:
            'Highlights the classic scope difference: `this` inside an anonymous class points to itself, while `this` inside a lambda points to the enclosing object.',
          expectedOutput: `Anon this.label   : AnonymousClass
Anon Outer.label  : OuterPipeline
Lambda this.label : OuterPipeline`,
        },
        {
          cellNumber: 6,
          title: 'Stateful Anonymous Comparator Counting Comparisons',
          language: 'java',
          code: `// File: StatefulAnonComparator.java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class StatefulAnonComparator {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(List.of("syntax", "ai", "corpus", "nlp"));
        final int[] calls = {0};

        words.sort(new Comparator<String>() {
            @Override
            public int compare(String a, String b) {
                calls[0]++;
                return Integer.compare(a.length(), b.length());
            }
        });

        System.out.println("Sorted: " + words);
        System.out.println("Comparisons: " + calls[0]);
    }
}`,
          explanation:
            'Sorts tokens by length using an anonymous Comparator while tracking comparison counts in a single-element array wrapper.',
          expectedOutput: `Sorted: [ai, nlp, syntax, corpus]
Comparisons: 4`,
        },
        {
          cellNumber: 7,
          title: 'Local Class Implementing an Interface for Beam Candidates',
          language: 'java',
          code: `// File: LocalInterfaceImplDemo.java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class LocalInterfaceImplDemo {
    static void rankCandidates(String[] words, double[] scores) {
        class Candidate implements Comparable<Candidate> {
            final String word;
            final double score;

            Candidate(String word, double score) {
                this.word = word;
                this.score = score;
            }

            @Override
            public int compareTo(Candidate other) {
                return Double.compare(other.score, this.score);
            }

            @Override
            public String toString() {
                return word + "(" + score + ")";
            }
        }

        List<Candidate> list = new ArrayList<>();
        for (int i = 0; i < words.length; i++) {
            list.add(new Candidate(words[i], scores[i]));
        }
        Collections.sort(list);
        System.out.println("Ranked: " + list);
    }

    public static void main(String[] args) {
        rankCandidates(new String[]{"noun", "verb", "adj"}, new double[]{0.72, 0.91, 0.45});
    }
}`,
          explanation:
            'Uses a local class implementing Comparable to rank NLP tag candidates inside one method without exposing Candidate globally.',
          expectedOutput: `Ranked: [verb(0.91), noun(0.72), adj(0.45)]`,
        },
        {
          cellNumber: 8,
          title: 'Combined Scanner: Local Class + Anonymous Listener + Lambda',
          language: 'java',
          code: `// File: CombinedScopingDemo.java
import java.util.Arrays;
import java.util.function.Predicate;

interface EventSink {
    void onAccept(String token);
    void onFinish(int accepted);
}

public class CombinedScopingDemo {
    static void runPipeline(String text, Predicate<String> keep, EventSink sink) {
        class Counter {
            int n = 0;
            void inc() { n++; }
        }
        Counter counter = new Counter();

        Arrays.stream(text.split("\\\\s+"))
            .map(String::toLowerCase)
            .filter(keep)
            .forEach(tok -> {
                counter.inc();
                sink.onAccept(tok);
            });

        sink.onFinish(counter.n);
    }

    public static void main(String[] args) {
        runPipeline(
            "Java OOP scopes helper classes cleanly",
            w -> w.length() >= 4,
            new EventSink() {
                @Override public void onAccept(String tok) { System.out.println("ACCEPT: " + tok); }
                @Override public void onFinish(int n) { System.out.println("TOTAL : " + n); }
            }
        );
    }
}`,
          explanation:
            'Shows each construct in its sweet spot: local class Counter for method-scoped state, lambda for Predicate filter, and anonymous class for multi-method EventSink.',
          expectedOutput: `ACCEPT: java
ACCEPT: scopes
ACCEPT: helper
ACCEPT: classes
ACCEPT: cleanly
TOTAL : 5`,
        },
      ],
    },
    challenge: {
      id: 'u2-22-challenge',
      title: 'Design a Multi-Method Corpus Reporter',
      problem:
        'Implement a method inspectCorpus(String[] sentences) using (1) a local class SentenceInfo to hold index and word count, (2) a lambda to skip blank sentences, and (3) an anonymous ReportCallback class with onSentence and onSummary methods.',
      input: '["NLP is fun", "   ", "Java OOP models pipelines cleanly", "Tokens matter"]',
      expectedOutput:
        'Prints each non-blank sentence index with its word count, then prints the total sentences and total words.',
      constraints: [
        'SentenceInfo must be declared strictly inside inspectCorpus.',
        'ReportCallback must have at least two abstract methods implemented anonymously.',
      ],
      hints: [
        'Use Predicate<String> notBlank = s -> s != null && !s.trim().isEmpty();',
        'Keep running totals as fields inside the anonymous ReportCallback.',
      ],
      evaluationCriteria: [
        'Correct local class encapsulation inside the method.',
        'Proper anonymous class implementation with internal state.',
        'Clean lambda filtering of blank lines.',
      ],
      sampleSolution: `import java.util.function.Predicate;

interface ReportCallback {
    void onSentence(int index, int words);
    void onSummary(int sentences, int totalWords);
}

public class CorpusReporterChallenge {
    static void inspectCorpus(String[] sentences) {
        class SentenceInfo {
            final int index;
            final int wordCount;
            SentenceInfo(int index, String text) {
                this.index = index;
                this.wordCount = text.trim().split("\\\\s+").length;
            }
        }

        Predicate<String> notBlank = s -> s != null && !s.trim().isEmpty();
        ReportCallback callback = new ReportCallback() {
            int seen = 0;
            int sumWords = 0;

            @Override
            public void onSentence(int index, int words) {
                seen++;
                sumWords += words;
                System.out.println("S" + index + ": " + words + " words");
            }

            @Override
            public void onSummary(int sentences, int totalWords) {
                System.out.println("Summary -> " + sentences + " sentences, " + totalWords + " words");
            }
        };

        int sentCount = 0;
        int totalWords = 0;
        for (int i = 0; i < sentences.length; i++) {
            if (notBlank.test(sentences[i])) {
                SentenceInfo info = new SentenceInfo(i, sentences[i]);
                callback.onSentence(info.index, info.wordCount);
                sentCount++;
                totalWords += info.wordCount;
            }
        }
        callback.onSummary(sentCount, totalWords);
    }

    public static void main(String[] args) {
        inspectCorpus(new String[]{"NLP is fun", "   ", "Java OOP models pipelines cleanly", "Tokens matter"});
    }
}`,
      language: 'java',
      difficulty: 'Intermediate',
    },
    reflectionAndDiscussion: {
      prompt:
        'Suppose a local class inside your method grows from 15 lines to 80 lines with five helper methods. At what point should you extract it into a package-level or static nested class, and what risks arise if you leave it buried inside the method?',
      pairGuidance:
        'Think about unit testing, code reuse by another module, and stack-trace readability. Contrast keeping scope minimal vs keeping functions short.',
      sampleResponses: [
        {
          persona: 'Testability Engineer',
          response:
            'Once a helper class has non-trivial branching or needs its own unit tests, leaving it as a local class forces indirect testing through the outer method. Promoting it to a package-private or static nested class unlocks direct tests immediately.',
        },
        {
          persona: 'Clean-Code Reviewer',
          response:
            'Short 5–15 line local classes make an algorithm self-contained, but an 80-line class inside a method destroys readability — the outer method should read like an outline, not a file inside a file.',
        },
      ],
    },
  },
];

