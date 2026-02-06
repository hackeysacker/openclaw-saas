"use client";

import { useState } from "react";
import { sections, getModule } from "@/data/modules";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { ModuleContent } from "./module-content";

interface LearnTabProps {
  completedModules: string[];
  onCompleteModule: (moduleId: string) => void;
}

export function LearnTab({ completedModules, onCompleteModule }: LearnTabProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  const totalModules = sections.reduce((t, s) => t + s.modules.length, 0);
  const completedCount = completedModules.length;

  if (selectedModuleId) {
    const selectedMod = getModule(selectedModuleId);
    if (!selectedMod) return null;

    return (
      <div className="p-6">
        <ModuleContent
          module={selectedMod}
          isCompleted={completedModules.includes(selectedModuleId)}
          onComplete={() => {
            onCompleteModule(selectedModuleId);
            setSelectedModuleId(null);
          }}
          onBack={() => setSelectedModuleId(null)}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-surface-50 mb-2">
          Learning Path
        </h2>
        <p className="text-surface-400 mb-4">
          Master OpenClaw from fundamentals to advanced deployment.
          Security-first, hands-on, step-by-step.
        </p>
        <div className="flex items-center gap-4">
          <ProgressBar
            value={completedCount}
            max={totalModules}
            className="flex-1"
          />
          <span className="text-sm text-surface-500 whitespace-nowrap">
            {completedCount}/{totalModules} modules
          </span>
        </div>
      </div>

      <div className="space-y-8">
        {sections.map((section) => {
          const sectionCompleted = section.modules.filter((m) =>
            completedModules.includes(m.id)
          ).length;
          const sectionTotal = section.modules.length;

          return (
            <div
              key={section.id}
              className="rounded-xl border border-surface-800 bg-surface-900/50 overflow-hidden"
            >
              <div className="p-5 border-b border-surface-800">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-lg font-semibold text-surface-100">
                    {section.title}
                  </h3>
                  <span className="text-xs text-surface-500">
                    {sectionCompleted}/{sectionTotal}
                  </span>
                </div>
                <p className="text-sm text-surface-400 mb-3">
                  {section.description}
                </p>
                <ProgressBar
                  value={sectionCompleted}
                  max={sectionTotal}
                  size="sm"
                />
              </div>

              <div className="divide-y divide-surface-800/50">
                {section.modules.map((module, idx) => {
                  const isCompleted = completedModules.includes(module.id);
                  const isLocked =
                    !module.isFree &&
                    module.prerequisites.some(
                      (p) => !completedModules.includes(p)
                    );
                  const hasContent = module.content.length > 0;

                  return (
                    <button
                      key={module.id}
                      onClick={() =>
                        !isLocked && setSelectedModuleId(module.id)
                      }
                      disabled={isLocked}
                      className={`w-full text-left p-4 flex items-center gap-4 transition-colors ${
                        isLocked
                          ? "opacity-50 cursor-not-allowed"
                          : "hover:bg-surface-800/50 cursor-pointer"
                      }`}
                    >
                      <div className="shrink-0">
                        {isCompleted ? (
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-green-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        ) : isLocked ? (
                          <div className="w-8 h-8 rounded-full bg-surface-800 flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-surface-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                              />
                            </svg>
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-surface-800 flex items-center justify-center">
                            <span className="text-xs text-surface-400 font-mono">
                              {idx + 1}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-medium text-surface-200 truncate">
                            {module.title}
                          </h4>
                          {module.isFree && !isCompleted && (
                            <Badge variant="info">Free</Badge>
                          )}
                          {!hasContent && !module.isFree && (
                            <Badge variant="default">Pro</Badge>
                          )}
                        </div>
                        <p className="text-xs text-surface-500 truncate">
                          {module.description}
                        </p>
                      </div>
                      <span className="text-xs text-surface-600 shrink-0">
                        {module.estimatedMinutes} min
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
