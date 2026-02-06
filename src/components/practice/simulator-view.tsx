"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Scenario, SimCommand } from "@/types";
import { SimulationEngine } from "@/lib/simulation-engine";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, getSecurityColor, getSecurityBgColor } from "@/lib/utils";

interface SimulatorViewProps {
  scenario: Scenario;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function SimulatorView({
  scenario,
  onComplete,
  onBack,
}: SimulatorViewProps) {
  const [engine] = useState(
    () => new SimulationEngine(scenario.initialState)
  );
  const [commands, setCommands] = useState<SimCommand[]>([]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showFeedback, setShowFeedback] = useState<string | null>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [commands, scrollToBottom]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userInput = input.trim();
    setInput("");
    setIsProcessing(true);

    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 500 + Math.random() * 1000));

    const result = await engine.processCommand(userInput);
    setCommands((prev) => [...prev, result]);
    setIsProcessing(false);
  }

  const avgScore = engine.getSecurityScore();
  const securityEvents = engine.getSecurityEvents();

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-surface-800 bg-surface-900/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="text-surface-400 hover:text-surface-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h3 className="font-semibold text-surface-100">
              {scenario.title}
            </h3>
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
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-surface-500">
              Commands: {commands.length}
            </span>
            <span className={cn("font-mono", getSecurityColor(avgScore))}>
              Security: {avgScore}/10
            </span>
            {securityEvents.length > 0 && (
              <Badge variant="danger">
                {securityEvents.length} event{securityEvents.length !== 1 ? "s" : ""}
              </Badge>
            )}
          </div>
        </div>
        <p className="text-sm text-surface-400">{scenario.description}</p>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Terminal */}
        <div className="flex-1 flex flex-col bg-surface-950">
          <div className="px-4 py-2 bg-surface-900 border-b border-surface-800 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-surface-500 ml-2 font-mono">
              openclaw-simulator ~/{scenario.id}
            </span>
          </div>

          <div
            ref={terminalRef}
            className="flex-1 overflow-y-auto p-4 font-mono text-sm scrollbar-thin"
            onClick={() => inputRef.current?.focus()}
          >
            {/* Welcome message */}
            <div className="mb-4 text-surface-500">
              <p>OpenClaw Academy Simulator v1.0.0</p>
              <p>Scenario: {scenario.title}</p>
              <p>Type &apos;help&apos; for available commands.</p>
              <p className="text-claw-600 mt-1">
                --- All actions are simulated. No real data is accessed. ---
              </p>
              <p className="mt-2">
                {scenario.objectives.map((obj, i) => (
                  <span key={i} className="block text-surface-600">
                    Objective {i + 1}: {obj}
                  </span>
                ))}
              </p>
            </div>

            {/* Command history */}
            {commands.map((cmd) => (
              <div key={cmd.id} className="mb-4">
                <div className="flex items-center gap-2 text-surface-400">
                  <span className="text-claw-500">$</span>
                  <span>{cmd.input}</span>
                </div>
                <div className="mt-1 ml-4 text-surface-300 whitespace-pre-wrap">
                  {cmd.output}
                </div>
                {/* Inline feedback */}
                <div
                  className={cn(
                    "mt-2 ml-4 p-3 rounded border text-xs",
                    getSecurityBgColor(cmd.securityScore)
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={cn(
                        "font-semibold",
                        getSecurityColor(cmd.securityScore)
                      )}
                    >
                      Security Score: {cmd.securityScore}/10
                    </span>
                    <button
                      onClick={() =>
                        setShowFeedback(
                          showFeedback === cmd.id ? null : cmd.id
                        )
                      }
                      className="text-surface-500 hover:text-surface-300"
                    >
                      {showFeedback === cmd.id ? "Hide" : "Details"}
                    </button>
                  </div>
                  <p className="text-surface-400">{cmd.feedback.message}</p>
                  {showFeedback === cmd.id && (
                    <div className="mt-2 space-y-1 border-t border-surface-700/50 pt-2">
                      <p className="text-surface-500">
                        <strong className="text-surface-400">
                          Production Impact:
                        </strong>{" "}
                        {cmd.feedback.productionImpact}
                      </p>
                      {cmd.feedback.bestPractice && (
                        <p className="text-surface-500">
                          <strong className="text-surface-400">
                            Best Practice:
                          </strong>{" "}
                          {cmd.feedback.bestPractice}
                        </p>
                      )}
                      {cmd.feedback.improvement && (
                        <p className="text-surface-500">
                          <strong className="text-surface-400">
                            Improvement:
                          </strong>{" "}
                          {cmd.feedback.improvement}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Processing indicator */}
            {isProcessing && (
              <div className="flex items-center gap-2 text-surface-500">
                <span className="text-claw-500">$</span>
                <span className="animate-pulse">Processing...</span>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-surface-800 p-3 bg-surface-900/50"
          >
            <div className="flex items-center gap-2">
              <span className="text-claw-500 font-mono text-sm">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command... (e.g., 'What's on my calendar today?')"
                className="flex-1 bg-transparent text-surface-200 text-sm font-mono outline-none placeholder-surface-600"
                disabled={isProcessing}
                autoFocus
              />
              <Button type="submit" size="sm" disabled={isProcessing || !input.trim()}>
                Send
              </Button>
            </div>
          </form>
        </div>

        {/* Sidebar: Challenges & Info */}
        <div className="w-80 border-l border-surface-800 bg-surface-900/50 overflow-y-auto p-4 scrollbar-thin">
          <h4 className="text-sm font-semibold text-surface-300 mb-3">
            Challenges
          </h4>
          <div className="space-y-3 mb-6">
            {scenario.challenges.map((challenge, i) => (
              <div
                key={challenge.id}
                className="p-3 rounded-lg bg-surface-800/50 border border-surface-700/50"
              >
                <div className="flex items-start gap-2">
                  <span className="text-xs font-mono text-surface-500 mt-0.5">
                    {i + 1}.
                  </span>
                  <div>
                    <p className="text-xs text-surface-300">
                      {challenge.description}
                    </p>
                    <p className="text-xs text-surface-600 mt-1 italic">
                      Hint: {challenge.hint}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {securityEvents.length > 0 && (
            <>
              <h4 className="text-sm font-semibold text-surface-300 mb-3">
                Security Events
              </h4>
              <div className="space-y-2 mb-6">
                {securityEvents.map((event, i) => (
                  <div
                    key={i}
                    className={cn(
                      "p-2 rounded text-xs border",
                      event.severity === "critical"
                        ? "bg-red-500/10 border-red-500/20 text-red-300"
                        : event.severity === "high"
                          ? "bg-orange-500/10 border-orange-500/20 text-orange-300"
                          : "bg-yellow-500/10 border-yellow-500/20 text-yellow-300"
                    )}
                  >
                    <span className="font-semibold uppercase">
                      [{event.severity}]
                    </span>{" "}
                    {event.description}
                  </div>
                ))}
              </div>
            </>
          )}

          <h4 className="text-sm font-semibold text-surface-300 mb-3">
            Try These Commands
          </h4>
          <div className="space-y-1">
            {[
              "help",
              "What's on my calendar today?",
              "Summarize my emails",
              "Check GitHub notifications",
              "Show my config",
              "Run security audit",
              "Enable logging",
            ].map((cmd) => (
              <button
                key={cmd}
                onClick={() => setInput(cmd)}
                className="block w-full text-left text-xs font-mono text-surface-500 hover:text-claw-400 py-1 px-2 rounded hover:bg-surface-800/50 transition-colors"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-surface-800">
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => onComplete(avgScore)}
              disabled={commands.length < 3}
            >
              Complete Scenario
            </Button>
            <p className="text-xs text-surface-600 mt-2 text-center">
              Execute at least 3 commands to complete
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
