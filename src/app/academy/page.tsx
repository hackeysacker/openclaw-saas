"use client";

import { useState } from "react";
import { TabId } from "@/types";
import { useProgress } from "@/lib/hooks/use-progress";
import { LearnTab } from "@/components/learn/learn-tab";
import { PracticeTab } from "@/components/practice/practice-tab";
import { CreateTab } from "@/components/create/create-tab";
import { cn } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/progress-bar";
import { sections } from "@/data/modules";

const tabs: { id: TabId; label: string; description: string }[] = [
  { id: "learn", label: "LEARN", description: "Interactive education" },
  { id: "practice", label: "PRACTICE", description: "Hands-on sandbox" },
  { id: "create", label: "CREATE", description: "Real deployment" },
];

export default function AcademyPage() {
  const {
    progress,
    isHydrated,
    completeModule,
    completeScenario,
  } = useProgress();
  const [activeTab, setActiveTab] = useState<TabId>("learn");

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-surface-950 flex items-center justify-center">
        <div className="animate-pulse text-surface-500">Loading...</div>
      </div>
    );
  }

  const totalModules = sections.reduce((t, s) => t + s.modules.length, 0);

  return (
    <div className="min-h-screen bg-surface-950 flex flex-col">
      {/* Top Navigation */}
      <header className="border-b border-surface-800 bg-surface-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <a href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-claw-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">OC</span>
                </div>
                <span className="font-semibold text-surface-100 hidden sm:inline">
                  OpenClaw Academy
                </span>
              </a>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-surface-500">Progress:</span>
                <ProgressBar
                  value={progress.completedModules.length}
                  max={totalModules}
                  className="w-24"
                  size="sm"
                />
                <span className="text-surface-400 text-xs">
                  {progress.completedModules.length}/{totalModules}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-800 flex items-center justify-center">
                  <span className="text-xs text-surface-400">U</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Bar */}
      <div className="border-b border-surface-800 bg-surface-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative px-6 py-3 text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "text-claw-400"
                    : "text-surface-500 hover:text-surface-300"
                )}
              >
                <span>{tab.label}</span>
                <span className="hidden sm:inline text-xs ml-1.5 opacity-60">
                  {tab.description}
                </span>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-claw-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <main className="flex-1">
        {activeTab === "learn" && (
          <LearnTab
            completedModules={progress.completedModules}
            onCompleteModule={completeModule}
          />
        )}
        {activeTab === "practice" && (
          <PracticeTab
            completedScenarios={progress.completedScenarios}
            onCompleteScenario={completeScenario}
          />
        )}
        {activeTab === "create" && (
          <CreateTab
            completedModules={progress.completedModules}
            completedScenarios={progress.completedScenarios}
          />
        )}
      </main>
    </div>
  );
}
