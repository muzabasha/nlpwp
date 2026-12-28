export type UnitId = 'unit-1' | 'unit-2' | 'unit-3' | 'unit-4';

export type CourseOutcomeId = 'CO1' | 'CO2' | 'CO3' | 'CO4' | 'CO5' | 'CO6';

export type BloomLevel =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate'
  | 'Create';

export type CodeLanguage = 'python' | 'java';

export interface CodeCell {
  cellNumber: number;
  title: string;
  language: CodeLanguage;
  code: string;
  explanation: string;
  expectedOutput?: string;
}

export interface ReflexiveQuestion {
  id: string;
  question: string;
  hint: string;
  explanation: string;
  sampleAnswer: string;
}

export interface OpenEndedChallenge {
  id: string;
  title: string;
  problem: string;
  input: string;
  expectedOutput: string;
  constraints: string[];
  hints: string[];
  evaluationCriteria: string[];
  sampleSolution: string;
  language: CodeLanguage;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface DiscussionPrompt {
  prompt: string;
  pairGuidance: string;
  sampleResponses: {
    persona: string;
    response: string;
  }[];
}

export interface PipelineStep {
  stage: string;
  input: string;
  operation: string;
  output: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  highlight?: boolean;
}

export interface DiagramSpec {
  title: string;
  caption: string;
  type: 'flow' | 'architecture' | 'table' | 'tree' | 'matrix';
  nodes?: DiagramNode[];
  tableHeaders?: string[];
  tableRows?: string[][];
}

export interface AnalogyCard {
  title: string;
  everydayExample: string;
  nlpMapping: string;
  keyTakeaway: string;
}

export interface TopicContent {
  id: string;
  unitId: UnitId;
  order: number;
  slug: string;
  title: string;
  subtitle: string;
  track?: 'python' | 'java-oop';
  estimatedMinutes: number;
  coMapping: CourseOutcomeId[];
  bloomLevel: BloomLevel;
  learningObjectives: string[];
  analogy: AnalogyCard;
  relatedPracticals: string[];
  background: {
    summary: string;
    keyPoints: string[];
    terminology: { term: string; definition: string }[];
  };
  motivation: {
    whyItMatters: string;
    realWorldHook: string;
    careerRelevance: string;
  };
  problemStatement: {
    statement: string;
    inputs: string;
    expectedOutput: string;
    keyChallenges: string[];
  };
  reflexiveQuestions: ReflexiveQuestion[];
  methodology: {
    overview: string;
    algorithmSteps: string[];
    mathRepresentation?: {
      formula: string;
      explanation: string;
      variables: { symbol: string; meaning: string }[];
    };
    ipoDemo: PipelineStep[];
    diagram: DiagramSpec;
    javaVsPythonNote?: string;
  };
  realWorldApplications: {
    domain: string;
    application: string;
    impact: string;
  }[];
  colabImplementation: {
    notebookFilename: string;
    primaryLanguage: CodeLanguage;
    overview: string;
    cells: CodeCell[];
  };
  challenge: OpenEndedChallenge;
  reflectionAndDiscussion: DiscussionPrompt;
}

export interface UnitMeta {
  id: UnitId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  hours: string;
  coMapping: CourseOutcomeId[];
  bloomLevels: BloomLevel[];
  colorAccent: string;
  topicCount: number;
  keyThemes: string[];
  relatedPracticals: string[];
  syllabusItems: string[];
}

export interface RubricCriterion {
  criterion: string;
  excellent: string;
  good: string;
  needsImprovement: string;
  marks: number;
}

export interface PracticalExperiment {
  id: string;
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  coMapping: CourseOutcomeId[];
  bloomLevel: BloomLevel;
  unitRefs: UnitId[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  offlineNote: string;
  notebookFilename: string;
  aim: string;
  background: string;
  motivation: string;
  problemStatement: string;
  learningOutcomes: string[];
  algorithm: string[];
  cells: CodeCell[];
  codeInterpretation: string[];
  sampleInput: string;
  expectedOutput: string;
  outputInterpretation: string;
  vivaQuestions: { question: string; answer: string }[];
  challenge: OpenEndedChallenge;
  result: string;
  rubric: RubricCriterion[];
}

export type QuizQuestionType =
  | 'mcq'
  | 'true-false'
  | 'fill-blank'
  | 'match'
  | 'predict-output'
  | 'short-answer'
  | 'conceptual';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  unitId: UnitId;
  topicSlug?: string;
  co: CourseOutcomeId;
  bloomLevel: BloomLevel;
  prompt: string;
  codeSnippet?: string;
  options?: string[];
  correctOptionIndex?: number;
  correctBoolean?: boolean;
  acceptableAnswers?: string[];
  matchPairs?: { left: string; right: string }[];
  sampleAnswer?: string;
  keywords?: string[];
  explanation: string;
  hint?: string;
}

export interface CourseOutcome {
  id: CourseOutcomeId;
  description: string;
  bloomLevel: BloomLevel;
}

export interface CourseInfo {
  title: string;
  platformName: string;
  courseCode: string;
  courseType: string;
  credits: number;
  semester: string;
  program: string;
  institutionNote: string;
  githubRepoUrl: string;
  githubBranch: string;
  philosophy: string[];
  overview: string;
  objectives: string[];
  outcomes: CourseOutcome[];
  assessmentStructure: {
    component: string;
    weightage: number;
    description: string;
    disclaimer: string;
  }[];
  textbooks: {
    title: string;
    authors: string;
    publisher: string;
    note: string;
  }[];
  references: {
    title: string;
    authors: string;
    publisher: string;
    note: string;
  }[];
  roadmap: {
    phase: string;
    weeks: string;
    title: string;
    description: string;
    unitId?: UnitId;
    focus: string;
  }[];
}

export interface QuizAttemptRecord {
  quizId: string;
  label: string;
  unitId?: UnitId;
  score: number;
  total: number;
  percentage: number;
  attemptedAt: string;
}

export interface LearningProgressState {
  viewedTopics: string[];
  completedTopics: string[];
  exploredExperiments: string[];
  completedExperiments: string[];
  reflexiveNotes: Record<string, string>;
  discussionNotes: Record<string, string>;
  challengeCompleted: string[];
  quizAttempts: QuizAttemptRecord[];
  lastVisitedRoute?: string;
  updatedAt: string;
}
