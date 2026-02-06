"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-950">
      {/* Nav */}
      <nav className="border-b border-surface-800/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-claw-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">OC</span>
            </div>
            <span className="font-semibold text-surface-100">
              OpenClaw Academy
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/academy"
              className="text-sm text-surface-400 hover:text-surface-200 transition-colors"
            >
              Dashboard
            </Link>
            <Link href="/academy">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-claw-600/10 border border-claw-600/20 text-claw-400 text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-claw-400 animate-pulse" />
            Security-first AI agent education
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-surface-50 leading-tight mb-6">
            Learn to deploy{" "}
            <span className="text-claw-400">OpenClaw</span>
            <br />
            safely and confidently
          </h1>

          <p className="text-lg text-surface-400 max-w-2xl mx-auto mb-10">
            Master the most powerful open-source AI agent through interactive
            lessons, hands-on practice in a safe sandbox, and guided production
            deployment. No more fear of misconfiguration.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link href="/academy">
              <Button size="lg">
                Start Learning Free
              </Button>
            </Link>
            <Link href="/academy">
              <Button variant="outline" size="lg">
                View Curriculum
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-sm text-surface-600">
            First 5 modules + 3 practice scenarios free. No credit card
            required.
          </p>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-16 px-4 border-t border-surface-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-sm font-semibold text-red-400 mb-4 uppercase tracking-wider">
                The Problem
              </h3>
              <ul className="space-y-4">
                {[
                  "OpenClaw is powerful but setup is complex and risky",
                  "One wrong config can expose your entire system",
                  "Official docs assume deep technical expertise",
                  "No safe way to practice before production",
                  "Security incidents from misconfiguration are common",
                  "People want the benefits but fear the risks",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-surface-400"
                  >
                    <svg
                      className="w-5 h-5 text-red-500/60 shrink-0 mt-0.5"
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
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-claw-400 mb-4 uppercase tracking-wider">
                Our Solution
              </h3>
              <ul className="space-y-4">
                {[
                  "Step-by-step guided learning path for all levels",
                  "Safe sandbox environment to practice everything",
                  "AI instructor that prevents dangerous configurations",
                  "Security-first approach built into every lesson",
                  "Real production deployment with safety checkpoints",
                  "Go from intimidated to confident in your deployment",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-surface-300"
                  >
                    <svg
                      className="w-5 h-5 text-claw-500/60 shrink-0 mt-0.5"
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
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Three Tabs Feature */}
      <section className="py-16 px-4 border-t border-surface-800/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-surface-50 text-center mb-4">
            Three-phase learning approach
          </h2>
          <p className="text-surface-400 text-center mb-12 max-w-2xl mx-auto">
            Progress from understanding to practice to real deployment. Each
            phase builds on the last.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "LEARN",
                subtitle: "Interactive Education",
                description:
                  "31 modules covering everything from OpenClaw fundamentals to advanced security hardening. AI-powered teaching with real-world examples and security quizzes.",
                features: [
                  "6 comprehensive sections",
                  "Security quizzes at every checkpoint",
                  "Real incident case studies",
                  "AI instructor adapts to your level",
                ],
                color: "blue",
              },
              {
                title: "PRACTICE",
                subtitle: "Safe Sandbox",
                description:
                  "A fully simulated OpenClaw environment with mock Gmail, Calendar, and GitHub. Practice commands, test security, and make mistakes without consequences.",
                features: [
                  "Realistic OpenClaw simulator",
                  "Mock service integrations",
                  "Real-time security scoring",
                  "Prompt injection defense drills",
                ],
                color: "claw",
              },
              {
                title: "CREATE",
                subtitle: "Guided Deployment",
                description:
                  "Step-by-step production deployment with AI safety reviews. Security checkpoints prevent dangerous configurations before they go live.",
                features: [
                  "7-phase deployment wizard",
                  "Real-time config validation",
                  "Security checkpoint system",
                  "Ongoing monitoring setup",
                ],
                color: "purple",
              },
            ].map((tab) => (
              <div
                key={tab.title}
                className="p-6 rounded-xl bg-surface-900 border border-surface-800 hover:border-surface-700 transition-colors"
              >
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold mb-4 ${
                    tab.color === "blue"
                      ? "bg-blue-500/10 text-blue-400"
                      : tab.color === "claw"
                        ? "bg-claw-500/10 text-claw-400"
                        : "bg-purple-500/10 text-purple-400"
                  }`}
                >
                  {tab.title}
                </div>
                <h3 className="text-lg font-semibold text-surface-100 mb-2">
                  {tab.subtitle}
                </h3>
                <p className="text-sm text-surface-400 mb-4">
                  {tab.description}
                </p>
                <ul className="space-y-2">
                  {tab.features.map((feature, i) => (
                    <li
                      key={i}
                      className="text-xs text-surface-500 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-surface-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4 border-t border-surface-800/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-surface-50 text-center mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-surface-400 text-center mb-12">
            Start free. Upgrade when you&apos;re ready for the full experience.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Free */}
            <div className="p-6 rounded-xl bg-surface-900 border border-surface-800">
              <h3 className="font-semibold text-surface-200 mb-1">Free</h3>
              <p className="text-3xl font-bold text-surface-100 mb-4">
                $0
                <span className="text-sm text-surface-500 font-normal">
                  /forever
                </span>
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "First 5 LEARN modules",
                  "3 PRACTICE scenarios",
                  "Basic security checklist",
                  "Community access",
                ].map((f, i) => (
                  <li
                    key={i}
                    className="text-sm text-surface-400 flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-claw-500 shrink-0"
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
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/academy">
                <Button variant="outline" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Pro */}
            <div className="p-6 rounded-xl bg-surface-900 border-2 border-claw-600/40 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-claw-600 text-white text-xs font-semibold rounded-full">
                Most Popular
              </div>
              <h3 className="font-semibold text-surface-200 mb-1">Pro</h3>
              <p className="text-3xl font-bold text-surface-100 mb-4">
                $49
                <span className="text-sm text-surface-500 font-normal">
                  /month
                </span>
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "All 31 LEARN modules",
                  "Unlimited PRACTICE scenarios",
                  "CREATE tab with AI deployment",
                  "All security guides",
                  "Configuration templates",
                  "Priority support",
                ].map((f, i) => (
                  <li
                    key={i}
                    className="text-sm text-surface-300 flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-claw-500 shrink-0"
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
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/academy">
                <Button className="w-full">Start Pro Trial</Button>
              </Link>
            </div>

            {/* Team */}
            <div className="p-6 rounded-xl bg-surface-900 border border-surface-800">
              <h3 className="font-semibold text-surface-200 mb-1">Team</h3>
              <p className="text-3xl font-bold text-surface-100 mb-4">
                $199
                <span className="text-sm text-surface-500 font-normal">
                  /month
                </span>
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Everything in Pro",
                  "5 team member seats",
                  "Shared deployment templates",
                  "Team security policies",
                  "Admin dashboard",
                  "Monthly training sessions",
                ].map((f, i) => (
                  <li
                    key={i}
                    className="text-sm text-surface-400 flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-claw-500 shrink-0"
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
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 border-t border-surface-800/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-surface-50 mb-4">
            Deploy OpenClaw with confidence
          </h2>
          <p className="text-surface-400 mb-8">
            Join thousands learning to deploy AI agents safely. Start with our
            free modules and practice scenarios today.
          </p>
          <Link href="/academy">
            <Button size="lg">
              Start Learning Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-800/50 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-claw-600 flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">OC</span>
            </div>
            <span className="text-sm text-surface-500">
              OpenClaw Academy
            </span>
          </div>
          <p className="text-xs text-surface-600">
            Not affiliated with OpenClaw core project. Educational platform
            for safe AI agent deployment.
          </p>
        </div>
      </footer>
    </div>
  );
}
