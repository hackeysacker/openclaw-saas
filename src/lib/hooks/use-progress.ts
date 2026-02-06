"use client";

import { useLocalStorage } from "./use-local-storage";
import { UserProgress, TabId } from "@/types";
import { useCallback } from "react";

const defaultProgress: UserProgress = {
  userId: "local-user",
  completedModules: [],
  completedScenarios: [],
  securityScore: 0,
  currentModule: null,
  currentTab: "learn",
  practiceStats: {
    scenariosCompleted: 0,
    securityMistakes: 0,
    bestPracticesFollowed: 0,
    commandsExecuted: 0,
    totalSecurityScore: 0,
  },
  createPhase: null,
};

export function useProgress() {
  const [progress, setProgress, isHydrated] = useLocalStorage<UserProgress>(
    "openclaw-academy-progress",
    defaultProgress
  );

  const completeModule = useCallback(
    (moduleId: string) => {
      setProgress((prev) => ({
        ...prev,
        completedModules: prev.completedModules.includes(moduleId)
          ? prev.completedModules
          : [...prev.completedModules, moduleId],
      }));
    },
    [setProgress]
  );

  const completeScenario = useCallback(
    (scenarioId: string, securityScore: number) => {
      setProgress((prev) => ({
        ...prev,
        completedScenarios: prev.completedScenarios.includes(scenarioId)
          ? prev.completedScenarios
          : [...prev.completedScenarios, scenarioId],
        securityScore: Math.max(prev.securityScore, securityScore),
        practiceStats: {
          ...prev.practiceStats,
          scenariosCompleted: prev.practiceStats.scenariosCompleted + 1,
          totalSecurityScore: prev.practiceStats.totalSecurityScore + securityScore,
        },
      }));
    },
    [setProgress]
  );

  const setCurrentTab = useCallback(
    (tab: TabId) => {
      setProgress((prev) => ({ ...prev, currentTab: tab }));
    },
    [setProgress]
  );

  const setCurrentModule = useCallback(
    (moduleId: string | null) => {
      setProgress((prev) => ({ ...prev, currentModule: moduleId }));
    },
    [setProgress]
  );

  const incrementCommands = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      practiceStats: {
        ...prev.practiceStats,
        commandsExecuted: prev.practiceStats.commandsExecuted + 1,
      },
    }));
  }, [setProgress]);

  const incrementMistakes = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      practiceStats: {
        ...prev.practiceStats,
        securityMistakes: prev.practiceStats.securityMistakes + 1,
      },
    }));
  }, [setProgress]);

  const incrementBestPractices = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      practiceStats: {
        ...prev.practiceStats,
        bestPracticesFollowed: prev.practiceStats.bestPracticesFollowed + 1,
      },
    }));
  }, [setProgress]);

  return {
    progress,
    isHydrated,
    completeModule,
    completeScenario,
    setCurrentTab,
    setCurrentModule,
    incrementCommands,
    incrementMistakes,
    incrementBestPractices,
  };
}
