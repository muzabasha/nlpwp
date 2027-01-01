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

export interface DualApproachVariant {
  label: string;
  apiUsed: string;
  description: string;
  code: string;
  expectedOutput: string;
  interpretation: string;
  complexity: { time: string; space: string };
  whenToUse: string;
}

export interface DualApproachGuide {
  notebookFilename: string;
  title: string;
  inputs: string;
  outputs: string;
  edgeCases: string[];
  withApi: DualApproachVariant;
  withoutApi: DualApproachVariant;
  comparisonSummary: string;
}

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

export type ActivityLevel = 1 | 2 | 3 | 4;

export interface ActivitySolution {
  summary: string;
  technicalSteps: string[];
  codeOrWorkedExample?: string;
  language?: CodeLanguage;
  expectedOutput?: string;
  keyTakeaway: string;
}

export interface TopicActivity {
  level: ActivityLevel;
  title: string;
  modeLabel: string;
  durationMinutes: number;
  pedagogyFocus: string;
  points: string[];
  communicationPrompt: string;
  solution: ActivitySolution;
}

export interface TopicContent {
  id: string;
  unitId: UnitId;
  moduleTitle?: string;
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
      illustration?: string;
      example?: string;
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
  activities?: TopicActivity[];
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
  theoryRefs?: { unitId: UnitId; slug: string; title: string }[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  tools?: string[];
  offlineNote: string;
  notebookFilename: string;
  aim: string;
  background: string;
  motivation: string;
  problemStatement: string;
  learningOutcomes: string[];
  algorithm: string[];
  flowchart?: DiagramSpec;
  cells: CodeCell[];
  codeInterpretation: string[];
  sampleInput: string;
  expectedOutput: string;
  outputInterpretation: string;
  realWorldApplication?: string;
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
  pos?: string;
  psos?: string;
  bloomLevel: BloomLevel;
  bloomLevels?: BloomLevel[];
}

export interface ArticulationRow {
  co: CourseOutcomeId;
  PO1: number | null;
  PO2: number | null;
  PO3: number | null;
  PO4: number | null;
  PO5: number | null;
  PO6: number | null;
  PO7: number | null;
  PO8: number | null;
  PO9: number | null;
  PO10: number | null;
  PO11: number | null;
  PO12: number | null;
  PSO1: number | null;
  PSO2: number | null;
  PSO3: number | null;
}

export interface CourseInfo {
  title: string;
  platformName: string;
  courseCode: string;
  labCourseCode?: string;
  courseType: string;
  credits: number;
  ltp?: string;
  contactHours?: number;
  totalClasses?: number;
  semester: string;
  program: string;
  institutionNote: string;
  githubRepoUrl: string;
  githubBranch: string;
  philosophy: string[];
  overview: string;
  objectives: string[];
  outcomes: CourseOutcome[];
  articulationMatrix?: ArticulationRow[];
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
  journals?: string[];
  nptelLinks?: { title: string; url: string }[];
  roadmap: {
    phase: string;
    weeks: string;
    title: string;
    description: string;
    unitId?: UnitId;
    focus: string;
  }[];
}

export interface LabCourseInfo {
  title: string;
  courseCode: string;
  courseType: string;
  credits: number;
  ltp: string;
  contactHours: number;
  totalClasses: number;
  semester: string;
  overview: string;
  objectives: string[];
  outcomes: CourseOutcome[];
  articulationMatrix: ArticulationRow[];
  assessmentStructure: {
    component: string;
    weightage: number;
    description: string;
  }[];
}

export interface SelfLearningExercise {
  id: string;
  number: number;
  title: string;
  summary: string;
  keyAlgorithms: string[];
  dataset: string;
  learningGoals: string[];
  colabSnippet: string;
}

export interface SelfLearningData {
  title: string;
  subtitle: string;
  note: string;
  exercises: SelfLearningExercise[];
  bestPractices: {
    stage: string;
    title: string;
    description: string;
    checklist: string[];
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

export interface EvaluationSchemeItem {
  component: string;
  marks: number;
  recommendedMinutes: number;
  examinerExpectation: string;
  highScoreTip: string;
}

export interface HotsScenarioQuestion {
  id: string;
  unitId: UnitId;
  co: CourseOutcomeId;
  bloomLevel: 'Analyze' | 'Evaluate' | 'Create';
  totalMarks: number;
  recommendedMinutes: number;
  title: string;
  scenario: string;
  question: string;
  evaluationScheme: EvaluationSchemeItem[];
  timeManagementPlan: string;
  examinerPitfalls: string[];
  modelAnswerOutline: string[];
}

export interface OpenEndedProject {
  id: string;
  number: number;
  title: string;
  unitId: UnitId;
  co: CourseOutcomeId;
  bloomLevel: 'Analyze' | 'Evaluate' | 'Create';
  domain: string;
  objective: string;
  outcomes: string[];
  guidelines: string[];
  deliverables: string[];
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
