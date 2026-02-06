"use client";

import { useState } from "react";
import { scenarios } from "@/data/scenarios";
import { Scenario } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SimulatorView } from "./simulator-view";

interface PracticeTabProps {
  completedScenarios: string[];
  onCompleteScenario: (scenarioId: string, score: number) => void;
}

export function PracticeTab({
  completedScenarios,
  onCompleteScenario,
}: PracticeTabProps) {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);

  if (activeScenario) {
    return (
      <SimulatorView
        scenario={activeScenario}
        onComplete={(score) => {
          onCompleteScenario(activeScenario.id, score);
          setActiveScenario(null);
        }}
        onBack={() => setActiveScenario(null)}
      />
    );
  }

  const categories = [
    { id: "basic-config", label: "Basic Configuration", icon: "&#9881;" },
    { id: "security", label: "Security Scenarios", icon: "&#128737;" },
    { id: "integration", label: "Integration Practice", icon: "&#128279;" },
    { id: "workflow", label: "Workflow Building", icon: "&#9881;" },
    { id: "incident-response", label: "Incident Response", icon: "&#128680;" },
    { id: "advanced", label: "Advanced Scenarios", icon: "&#9889;" },
  ] as const;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-surface-50 mb-2">
          Practice Sandbox
        </h2>
        <p className="text-surface-400">
          Hands-on practice with a simulated OpenClaw environment. Experiment
          freely — mistakes here are learning opportunities, not disasters.
        </p>
        <div className="mt-4 p-3 rounded-lg bg-claw-500/5 border border-claw-500/20">
          <p className="text-sm text-claw-300">
            Everything here is simulated. No real data is accessed, no real
            commands are executed. This is your safe space to learn.
          </p>
        </div>
      </div>

      <div className="grid gap-4 mb-8">
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-surface-900 border border-surface-800 text-center">
            <p className="text-2xl font-bold text-claw-400">
              {completedScenarios.length}
            </p>
            <p className="text-xs text-surface-500 mt-1">
              Scenarios Completed
            </p>
          </div>
          <div className="p-4 rounded-lg bg-surface-900 border border-surface-800 text-center">
            <p className="text-2xl font-bold text-surface-200">
              {scenarios.length}
            </p>
            <p className="text-xs text-surface-500 mt-1">Total Scenarios</p>
          </div>
          <div className="p-4 rounded-lg bg-surface-900 border border-surface-800 text-center">
            <p className="text-2xl font-bold text-green-400">
              {scenarios.filter((s) => s.isFree).length}
            </p>
            <p className="text-xs text-surface-500 mt-1">Free Scenarios</p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {categories.map((category) => {
          const categoryScenarios = scenarios.filter(
            (s) => s.category === category.id
          );
          if (categoryScenarios.length === 0) return null;

          return (
            <div key={category.id}>
              <h3 className="text-lg font-semibold text-surface-200 mb-3 flex items-center gap-2">
                <span dangerouslySetInnerHTML={{ __html: category.icon }} />
                {category.label}
              </h3>
              <div className="grid gap-3">
                {categoryScenarios.map((scenario) => {
                  const isCompleted = completedScenarios.includes(scenario.id);

                  return (
                    <div
                      key={scenario.id}
                      className="p-4 rounded-lg bg-surface-900 border border-surface-800 hover:border-surface-700 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-surface-200">
                              {scenario.title}
                            </h4>
                            {isCompleted && (
                              <Badge variant="success">Completed</Badge>
                            )}
                            {scenario.isFree && !isCompleted && (
                              <Badge variant="info">Free</Badge>
                            )}
                            {!scenario.isFree && (
                              <Badge variant="default">Pro</Badge>
                            )}
                          </div>
                          <p className="text-sm text-surface-400 mb-3">
                            {scenario.description}
                          </p>
                          <div className="flex items-center gap-3">
                            <Badge
                              variant={
                                scenario.difficulty === "beginner"
                                  ? "success"
                                  : scenario.difficulty === "intermediate"
                                    ? "warning"
                                    : "danger"
                              }
                            >
                              {scenario.difficulty}
                            </Badge>
                            <span className="text-xs text-surface-500">
                              {scenario.challenges.length} challenges
                            </span>
                          </div>
                        </div>
                        <Button
                          variant={isCompleted ? "secondary" : "primary"}
                          size="sm"
                          onClick={() => setActiveScenario(scenario)}
                        >
                          {isCompleted ? "Replay" : "Start"}
                        </Button>
                      </div>
                    </div>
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
