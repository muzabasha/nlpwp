"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { LearningProgressState, QuizAttemptRecord } from "@/types/nlp";
import {
  addUnique,
  appendQuizAttempt,
  clearProgress,
  createEmptyProgress,
  loadProgress,
  saveProgress,
  toggleItem,
} from "@/lib/storage";

interface LearningProgressContextValue {
  progress: LearningProgressState;
  hydrated: boolean;
  markTopicViewed: (topicId: string) => void;
  toggleTopicCompleted: (topicId: string) => void;
  markExperimentExplored: (expId: string) => void;
  toggleExperimentCompleted: (expId: string) => void;
  toggleChallengeCompleted: (challengeId: string) => void;
  saveReflexiveNote: (questionId: string, note: string) => void;
  saveDiscussionNote: (topicId: string, note: string) => void;
  recordQuizAttempt: (attempt: QuizAttemptRecord) => void;
  resetAllProgress: () => void;
  setLastVisitedRoute: (route: string) => void;
}

const LearningProgressContext = createContext<LearningProgressContextValue | null>(null);

export function LearningProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<LearningProgressState>(() => createEmptyProgress());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const update = useCallback(
    (updater: (prev: LearningProgressState) => LearningProgressState) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const markTopicViewed = useCallback(
    (topicId: string) => {
      update((prev) =>
        prev.viewedTopics.includes(topicId)
          ? prev
          : { ...prev, viewedTopics: addUnique(prev.viewedTopics, topicId) }
      );
    },
    [update]
  );

  const toggleTopicCompleted = useCallback(
    (topicId: string) => {
      update((prev) => ({
        ...prev,
        viewedTopics: addUnique(prev.viewedTopics, topicId),
        completedTopics: toggleItem(prev.completedTopics, topicId),
      }));
    },
    [update]
  );

  const markExperimentExplored = useCallback(
    (expId: string) => {
      update((prev) =>
        prev.exploredExperiments.includes(expId)
          ? prev
          : { ...prev, exploredExperiments: addUnique(prev.exploredExperiments, expId) }
      );
    },
    [update]
  );

  const toggleExperimentCompleted = useCallback(
    (expId: string) => {
      update((prev) => ({
        ...prev,
        exploredExperiments: addUnique(prev.exploredExperiments, expId),
        completedExperiments: toggleItem(prev.completedExperiments, expId),
      }));
    },
    [update]
  );

  const toggleChallengeCompleted = useCallback(
    (challengeId: string) => {
      update((prev) => ({
        ...prev,
        challengeCompleted: toggleItem(prev.challengeCompleted, challengeId),
      }));
    },
    [update]
  );

  const saveReflexiveNote = useCallback(
    (questionId: string, note: string) => {
      update((prev) => ({
        ...prev,
        reflexiveNotes: { ...prev.reflexiveNotes, [questionId]: note },
      }));
    },
    [update]
  );

  const saveDiscussionNote = useCallback(
    (topicId: string, note: string) => {
      update((prev) => ({
        ...prev,
        discussionNotes: { ...prev.discussionNotes, [topicId]: note },
      }));
    },
    [update]
  );

  const recordQuizAttempt = useCallback(
    (attempt: QuizAttemptRecord) => {
      update((prev) => appendQuizAttempt(prev, attempt));
    },
    [update]
  );

  const resetAllProgress = useCallback(() => {
    setProgress(clearProgress());
  }, []);

  const setLastVisitedRoute = useCallback(
    (route: string) => {
      update((prev) =>
        prev.lastVisitedRoute === route ? prev : { ...prev, lastVisitedRoute: route }
      );
    },
    [update]
  );

  return (
    <LearningProgressContext.Provider
      value={{
        progress,
        hydrated,
        markTopicViewed,
        toggleTopicCompleted,
        markExperimentExplored,
        toggleExperimentCompleted,
        toggleChallengeCompleted,
        saveReflexiveNote,
        saveDiscussionNote,
        recordQuizAttempt,
        resetAllProgress,
        setLastVisitedRoute,
      }}
    >
      {children}
    </LearningProgressContext.Provider>
  );
}

export function useLearningProgress(): LearningProgressContextValue {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error("useLearningProgress must be used inside LearningProgressProvider");
  }
  return ctx;
}
