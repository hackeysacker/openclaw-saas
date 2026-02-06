"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreatePhase } from "@/types";

interface CreateTabProps {
  completedModules: string[];
  completedScenarios: string[];
}

const phases: {
  id: CreatePhase;
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    id: "planning",
    title: "Use Case Definition",
    description: "Define what you want OpenClaw to help with",
    icon: "1",
  },
  {
    id: "hardware",
    title: "Hardware Decision",
    description: "Choose where OpenClaw will run",
    icon: "2",
  },
  {
    id: "security",
    title: "Security Architecture",
    description: "Design your security layers",
    icon: "3",
  },
  {
    id: "integration",
    title: "Integration Strategy",
    description: "Plan service connections safely",
    icon: "4",
  },
  {
    id: "installation",
    title: "Guided Installation",
    description: "Step-by-step installation with safety checks",
    icon: "5",
  },
  {
    id: "testing",
    title: "First Commands & Verification",
    description: "Test your deployment safely",
    icon: "6",
  },
  {
    id: "monitoring",
    title: "Ongoing Monitoring",
    description: "Set up alerts and regular reviews",
    icon: "7",
  },
];

export function CreateTab({
  completedModules,
  completedScenarios,
}: CreateTabProps) {
  const [activePhase, setActivePhase] = useState<CreatePhase | null>(null);
  const [chatMessages, setChatMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [chatInput, setChatInput] = useState("");

  const hasMinimumPrereqs =
    completedModules.length >= 3 && completedScenarios.length >= 1;

  function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatInput("");

    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);

    // Simulate AI response based on active phase
    setTimeout(() => {
      const response = generatePhaseResponse(activePhase, userMsg);
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: response },
      ]);
    }, 1000);
  }

  if (!hasMinimumPrereqs) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-surface-800 flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-surface-500"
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
          <h2 className="text-2xl font-bold text-surface-100 mb-3">
            Complete Prerequisites First
          </h2>
          <p className="text-surface-400 mb-6 max-w-md mx-auto">
            Before deploying a real OpenClaw instance, you need to complete the
            fundamentals. This ensures you understand the security implications
            of every decision.
          </p>
          <div className="space-y-3 max-w-sm mx-auto text-left">
            <RequirementItem
              met={completedModules.length >= 3}
              label={`Complete at least 3 LEARN modules (${completedModules.length}/3)`}
            />
            <RequirementItem
              met={completedScenarios.length >= 1}
              label={`Complete at least 1 PRACTICE scenario (${completedScenarios.length}/1)`}
            />
          </div>
          <p className="text-xs text-surface-600 mt-8">
            These requirements exist to protect you. A misconfigured deployment
            can expose your data.
          </p>
        </div>
      </div>
    );
  }

  if (activePhase) {
    const phase = phases.find((p) => p.id === activePhase)!;

    return (
      <div className="h-full flex flex-col">
        <div className="p-4 border-b border-surface-800 bg-surface-900/50">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActivePhase(null);
                setChatMessages([]);
              }}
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
            <div>
              <h3 className="font-semibold text-surface-100">
                Phase {phase.icon}: {phase.title}
              </h3>
              <p className="text-sm text-surface-400">{phase.description}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
          {chatMessages.length === 0 && (
            <div className="p-4 rounded-lg bg-claw-500/5 border border-claw-500/20">
              <p className="text-sm text-claw-300">
                {getPhaseIntro(activePhase)}
              </p>
            </div>
          )}
          {chatMessages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === "user"
                    ? "bg-claw-600/20 text-claw-100 border border-claw-600/30"
                    : "bg-surface-800 text-surface-200 border border-surface-700"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSendMessage}
          className="border-t border-surface-800 p-4 bg-surface-900/50"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Describe your use case or ask a question..."
              className="flex-1 bg-surface-800 text-surface-200 text-sm rounded-lg px-4 py-2.5 outline-none border border-surface-700 focus:border-claw-500/50 placeholder-surface-600"
              autoFocus
            />
            <Button type="submit" disabled={!chatInput.trim()}>
              Send
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-surface-50 mb-2">
          Deploy OpenClaw
        </h2>
        <p className="text-surface-400">
          Guided production deployment with AI safety reviews at every step.
          Your AI instructor will walk you through each phase.
        </p>
        <div className="mt-4 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
          <p className="text-sm text-yellow-300">
            This is real deployment guidance. Every step includes security
            checkpoints. Take your time and don&apos;t skip steps.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {phases.map((phase, i) => (
          <button
            key={phase.id}
            onClick={() => {
              setActivePhase(phase.id);
              setChatMessages([]);
            }}
            className="w-full text-left p-5 rounded-lg bg-surface-900 border border-surface-800 hover:border-surface-700 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-800 flex items-center justify-center shrink-0 group-hover:bg-claw-600/20 transition-colors">
                <span className="text-sm font-mono text-surface-400 group-hover:text-claw-400">
                  {phase.icon}
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-surface-200 group-hover:text-surface-100">
                  {phase.title}
                </h4>
                <p className="text-sm text-surface-500">
                  {phase.description}
                </p>
              </div>
              <svg
                className="w-5 h-5 text-surface-600 group-hover:text-surface-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function RequirementItem({ met, label }: { met: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-900 border border-surface-800">
      {met ? (
        <svg
          className="w-5 h-5 text-green-400 shrink-0"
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
      ) : (
        <svg
          className="w-5 h-5 text-surface-600 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      )}
      <span
        className={`text-sm ${met ? "text-surface-300" : "text-surface-500"}`}
      >
        {label}
      </span>
    </div>
  );
}

function getPhaseIntro(phase: CreatePhase): string {
  switch (phase) {
    case "planning":
      return "Let's plan your OpenClaw deployment carefully. What do you want your agent to help with? Common use cases include: morning briefings, email management, GitHub monitoring, calendar automation, or content creation. Describe your ideal workflow and I'll help you plan the permissions and security needed.";
    case "hardware":
      return "Now let's decide where OpenClaw will run. You have several options:\n\n- Dedicated Machine (RECOMMENDED): Old laptop, Mac mini, Raspberry Pi, or VPS. Isolated from your main work.\n- Your Main Computer: Easier setup but higher risk.\n- Docker Container: Good isolation, requires Docker knowledge.\n- Cloud VPS: Professional-grade, runs 24/7.\n\nWhat hardware do you have available?";
    case "security":
      return "Let's design your security layers. We'll configure:\n\n1. Credential Management - How you'll store API keys\n2. Network Isolation - Firewall and access rules\n3. Permission Scoping - Minimum necessary permissions\n4. Monitoring - Logging and alerts\n\nWhich aspect would you like to configure first?";
    case "integration":
      return "Time to plan which services to connect. For each service, we'll:\n1. Evaluate the risk level\n2. Choose minimum permission scopes\n3. Decide on dedicated accounts vs. your main accounts\n4. Configure security boundaries\n\nWhich services do you want to connect? (Gmail, Calendar, GitHub, Slack, etc.)";
    case "installation":
      return "Let's install OpenClaw step by step. I'll guide each command and verify each output.\n\nFirst, let's check your environment:\n- Do you have Node.js installed? (Run: node --version)\n- What operating system are you using?\n- Do you have a terminal open and ready?\n\nTell me your setup and we'll begin.";
    case "testing":
      return "Your OpenClaw is running! Let's test it carefully.\n\nWe'll run 3 types of tests:\n1. Basic Response - Verify it responds correctly\n2. Safe Read Operations - Test reading data\n3. Boundary Testing - Verify security limits work\n\nAre you ready to send your first command?";
    case "monitoring":
      return "Congratulations on getting this far! Now let's set up ongoing monitoring:\n\n1. Command logging review schedule\n2. Anomaly detection alerts\n3. Regular security audit cadence\n4. Cost monitoring and caps\n\nLet's make sure your deployment stays secure long-term. What's your biggest concern about ongoing maintenance?";
    default:
      return "Let's get started with this phase.";
  }
}

function generatePhaseResponse(phase: CreatePhase | null, userInput: string): string {
  const lower = userInput.toLowerCase();

  if (lower.includes("email") || lower.includes("gmail")) {
    return "Email integration is one of the most useful but also highest-risk integrations. Here's what I recommend:\n\n1. Create a DEDICATED Google account for your agent\n2. Forward specific emails or share labels to that account\n3. Start with READ-ONLY access (gmail.readonly scope)\n4. Never grant send permissions initially\n\nThis way, even if the agent is compromised, it can only read emails in the dedicated account, not your main inbox.\n\nDo you want to proceed with this approach, or do you need to use your main account?";
  }

  if (lower.includes("calendar")) {
    return "Calendar integration is relatively low-risk when configured properly:\n\n1. Grant read-only access first (calendar.events.readonly)\n2. Create a shared calendar where the agent can write\n3. Keep your personal calendar as read-only\n4. Enable logging for all calendar operations\n\nRisk level: MEDIUM\n- Read: Your schedule is visible (meeting topics, attendees)\n- Write (shared calendar only): Agent can create events\n\nShall I walk you through the configuration?";
  }

  if (lower.includes("github")) {
    return "GitHub integration configuration:\n\n1. Use a GitHub token with minimum scopes\n2. For monitoring only: 'repo:status' and 'notifications' scopes\n3. For PR reviews: add 'pull_request' scope\n4. NEVER grant 'admin' or 'delete' scopes\n\nRecommended approach:\n- Create a machine user account\n- Grant access only to specific repositories\n- Use webhook integration for real-time updates\n\nWhat level of GitHub access do you need?";
  }

  if (
    lower.includes("briefing") ||
    lower.includes("summary") ||
    lower.includes("morning")
  ) {
    return "A morning briefing is an excellent first workflow. Here's the plan:\n\nRequired Permissions:\n- Calendar: read (events for today)\n- Gmail: read (unread emails)\n- GitHub: read (notifications) [optional]\n\nWorkflow:\n1. Runs at 7:00 AM weekdays (cron)\n2. Reads calendar for the day\n3. Summarizes unread emails by priority\n4. Checks GitHub notifications\n5. Sends consolidated message via WhatsApp\n\nSecurity measures:\n- Set max execution time (60 seconds)\n- Set API cost cap ($0.50 per run)\n- Enable logging for the cron job\n- Alert if it takes longer than usual\n\nThis is a great, low-risk starting workflow. Ready to configure it?";
  }

  // Generic helpful response
  return `I understand you want to work on: "${userInput}"\n\nLet me help you think through the security implications:\n\n1. What permissions would this require?\n2. What's the risk if something goes wrong?\n3. What's the minimum access needed?\n4. How should we monitor this?\n\nCan you tell me more specifically what you'd like the agent to do? The more detail, the better I can help you configure it safely.`;
}
