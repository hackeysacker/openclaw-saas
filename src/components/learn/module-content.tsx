"use client";

import { Module, QuizQuestion } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ModuleContentProps {
  module: Module;
  isCompleted: boolean;
  onComplete: () => void;
  onBack: () => void;
}

export function ModuleContent({
  module,
  isCompleted,
  onComplete,
  onBack,
}: ModuleContentProps) {
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const allQuizCorrect =
    module.quiz.length === 0 ||
    module.quiz.every((q) => quizAnswers[q.id] === q.correctAnswer);

  const canComplete = module.quiz.length === 0 || (quizSubmitted && allQuizCorrect);

  function handleQuizSubmit() {
    setQuizSubmitted(true);
  }

  function handleComplete() {
    onComplete();
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 text-sm text-surface-400 hover:text-surface-200 transition-colors flex items-center gap-1"
      >
        <svg
          className="w-4 h-4"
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
        Back to modules
      </button>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-surface-50">{module.title}</h1>
          {isCompleted && <Badge variant="success">Completed</Badge>}
          {module.isFree && !isCompleted && <Badge variant="info">Free</Badge>}
        </div>
        <p className="text-surface-400">{module.description}</p>
        <div className="flex items-center gap-4 mt-3 text-sm text-surface-500">
          <span>{module.estimatedMinutes} min read</span>
          {module.quiz.length > 0 && (
            <span>{module.quiz.length} quiz questions</span>
          )}
        </div>
      </div>

      {module.objectives.length > 0 && (
        <div className="mb-8 p-4 rounded-lg bg-surface-900 border border-surface-800">
          <h3 className="text-sm font-semibold text-surface-300 mb-2">
            Learning Objectives
          </h3>
          <ul className="space-y-1">
            {module.objectives.map((obj, i) => (
              <li
                key={i}
                className="text-sm text-surface-400 flex items-start gap-2"
              >
                <svg
                  className="w-4 h-4 mt-0.5 text-claw-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {obj}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-6 mb-12">
        {module.content.map((block, i) => (
          <ContentBlock key={i} type={block.type} content={block.content} language={block.language} />
        ))}
      </div>

      {module.content.length === 0 && (
        <div className="mb-12 p-8 rounded-lg bg-surface-900 border border-surface-800 text-center">
          <p className="text-surface-400">
            Full content for this module is available with a Pro subscription.
          </p>
          <Button variant="primary" className="mt-4">
            Upgrade to Pro
          </Button>
        </div>
      )}

      {module.quiz.length > 0 && module.content.length > 0 && (
        <div className="border-t border-surface-800 pt-8 mb-8">
          <h2 className="text-xl font-bold text-surface-50 mb-6">
            Knowledge Check
          </h2>
          <div className="space-y-8">
            {module.quiz.map((question, i) => (
              <QuizQuestionCard
                key={question.id}
                question={question}
                index={i}
                selectedAnswer={quizAnswers[question.id]}
                onSelect={(answer) =>
                  setQuizAnswers((prev) => ({ ...prev, [question.id]: answer }))
                }
                submitted={quizSubmitted}
              />
            ))}
          </div>

          {!quizSubmitted && (
            <Button
              onClick={handleQuizSubmit}
              variant="primary"
              className="mt-6"
              disabled={Object.keys(quizAnswers).length < module.quiz.length}
            >
              Check Answers
            </Button>
          )}

          {quizSubmitted && !allQuizCorrect && (
            <div className="mt-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-red-400 text-sm">
                Some answers are incorrect. Review the explanations and try
                again.
              </p>
              <Button
                onClick={() => {
                  setQuizSubmitted(false);
                  setQuizAnswers({});
                }}
                variant="danger"
                className="mt-2"
                size="sm"
              >
                Retry Quiz
              </Button>
            </div>
          )}
        </div>
      )}

      <div className="border-t border-surface-800 pt-6 flex justify-between items-center">
        <Button onClick={onBack} variant="ghost">
          Back to Modules
        </Button>
        {canComplete && !isCompleted && module.content.length > 0 && (
          <Button onClick={handleComplete} variant="primary">
            Complete & Continue
          </Button>
        )}
        {isCompleted && (
          <span className="text-sm text-green-400 flex items-center gap-1">
            <svg
              className="w-4 h-4"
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
            Module completed
          </span>
        )}
      </div>
    </div>
  );
}

function ContentBlock({
  type,
  content,
  language,
}: {
  type: string;
  content: string;
  language?: string;
}) {
  if (type === "code") {
    return (
      <div className="rounded-lg bg-surface-950 border border-surface-800 overflow-hidden">
        {language && (
          <div className="px-4 py-1.5 bg-surface-900 text-xs text-surface-500 border-b border-surface-800">
            {language}
          </div>
        )}
        <pre className="p-4 overflow-x-auto text-sm font-mono text-surface-300">
          <code>{content}</code>
        </pre>
      </div>
    );
  }

  if (type === "warning") {
    return (
      <div className="p-4 rounded-lg bg-red-500/5 border border-red-500/20">
        <div className="flex items-start gap-3">
          <span className="text-red-400 text-lg mt-0.5">&#9888;</span>
          <div className="text-sm text-red-300 leading-relaxed whitespace-pre-line">
            {content}
          </div>
        </div>
      </div>
    );
  }

  if (type === "tip") {
    return (
      <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
        <div className="flex items-start gap-3">
          <span className="text-blue-400 text-lg mt-0.5">&#128161;</span>
          <div className="text-sm text-blue-300 leading-relaxed whitespace-pre-line">
            {content}
          </div>
        </div>
      </div>
    );
  }

  if (type === "exercise") {
    return (
      <div className="p-4 rounded-lg bg-claw-500/5 border border-claw-500/20">
        <div className="flex items-start gap-3">
          <span className="text-claw-400 text-lg mt-0.5">&#9997;</span>
          <div className="text-sm text-claw-300 leading-relaxed whitespace-pre-line">
            {content}
          </div>
        </div>
      </div>
    );
  }

  // Default: text
  return (
    <div className="text-surface-300 leading-relaxed whitespace-pre-line text-[15px]">
      {content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="text-surface-100 font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </div>
  );
}

function QuizQuestionCard({
  question,
  index,
  selectedAnswer,
  onSelect,
  submitted,
}: {
  question: QuizQuestion;
  index: number;
  selectedAnswer: number | undefined;
  onSelect: (answer: number) => void;
  submitted: boolean;
}) {
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="p-5 rounded-lg bg-surface-900 border border-surface-800">
      <div className="flex items-start gap-2 mb-4">
        <span className="text-sm font-mono text-surface-500">
          Q{index + 1}.
        </span>
        <p className="text-surface-200 text-sm font-medium">
          {question.question}
        </p>
      </div>
      <div className="space-y-2 ml-7">
        {question.options.map((option, i) => {
          const isSelected = selectedAnswer === i;
          const isCorrectOption = i === question.correctAnswer;

          let optionClass =
            "border-surface-700 hover:border-surface-600 text-surface-300";
          if (submitted && isSelected && isCorrect) {
            optionClass =
              "border-green-500/40 bg-green-500/10 text-green-300";
          } else if (submitted && isSelected && !isCorrect) {
            optionClass = "border-red-500/40 bg-red-500/10 text-red-300";
          } else if (submitted && isCorrectOption) {
            optionClass =
              "border-green-500/40 bg-green-500/5 text-green-300";
          } else if (isSelected) {
            optionClass = "border-claw-500/40 bg-claw-500/10 text-claw-300";
          }

          return (
            <button
              key={i}
              onClick={() => !submitted && onSelect(i)}
              disabled={submitted}
              className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${optionClass}`}
            >
              <span className="font-mono text-surface-500 mr-2">
                {String.fromCharCode(65 + i)}.
              </span>
              {option}
            </button>
          );
        })}
      </div>
      {submitted && (
        <div
          className={`mt-3 ml-7 p-3 rounded-lg text-sm ${
            isCorrect
              ? "bg-green-500/5 text-green-300"
              : "bg-red-500/5 text-red-300"
          }`}
        >
          {question.explanation}
        </div>
      )}
      {question.securityRelevant && (
        <div className="mt-2 ml-7">
          <Badge variant="warning">Security Concept</Badge>
        </div>
      )}
    </div>
  );
}
