import { LearningProgressState, QuizAttemptRecord } from "@/types/nlp";
import { STORAGE_KEY } from "./constants";

export function createEmptyProgress(): LearningProgressState {
  return {
    viewedTopics: [],
    completedTopics: [],
    exploredExperiments: [],
    completedExperiments: [],
    reflexiveNotes: {},
    discussionNotes: {},
    challengeCompleted: [],
    quizAttempts: [],
    updatedAt: new Date().toISOString(),
  };
}

export function loadProgress(): LearningProgressState {
  if (typeof window === "undefined") return createEmptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      viewedTopics: Array.isArray(parsed.viewedTopics) ? parsed.viewedTopics : [],
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      exploredExperiments: Array.isArray(parsed.exploredExperiments) ? parsed.exploredExperiments : [],
      completedExperiments: Array.isArray(parsed.completedExperiments) ? parsed.completedExperiments : [],
      reflexiveNotes: parsed.reflexiveNotes && typeof parsed.reflexiveNotes === "object" ? parsed.reflexiveNotes : {},
      discussionNotes: parsed.discussionNotes && typeof parsed.discussionNotes === "object" ? parsed.discussionNotes : {},
      challengeCompleted: Array.isArray(parsed.challengeCompleted) ? parsed.challengeCompleted : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      lastVisitedRoute: typeof parsed.lastVisitedRoute === "string" ? parsed.lastVisitedRoute : undefined,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(state: LearningProgressState): void {
  if (typeof window === "undefined") return;
  try {
    const next: LearningProgressState = {
      ...state,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function clearProgress(): LearningProgressState {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return createEmptyProgress();
}

export function addUnique(arr: string[], item: string): string[] {
  return arr.includes(item) ? arr : [...arr, item];
}

export function toggleItem(arr: string[], item: string): string[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}

export function appendQuizAttempt(
  state: LearningProgressState,
  attempt: QuizAttemptRecord
): LearningProgressState {
  return {
    ...state,
    quizAttempts: [attempt, ...state.quizAttempts].slice(0, 50),
    updatedAt: new Date().toISOString(),
  };
}
