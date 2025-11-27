"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { calculateScores } from "../../lib/scoring";

type Answer = {
  id: string;
  dimension: string;
  value: number;
};

const STORAGE_KEY = "fear-answers";
const ARENA_KEY = "fear-arena";

const arenaInsights: Record<string, string> = {
  work:
    "This tends to show up for you in work or leadership settings—where expectations and visibility heighten internal pressure.",
  family:
    "This tends to show up in family or intimate relationships—where history, attachment, and emotional closeness amplify reactions.",
  social:
    "This tends to show up in social or community spaces—where belonging and comparison subtly influence your behavior.",
  selftalk:
    "This tends to show up in your inner narrative—where your self-talk drives pressure, self-judgment, or doubt.",
  growth:
    "This tends to show up when you're stepping into change—where uncertainty, reinvention, and risk activate old patterns.",
};

const formatDimension = (label: string) =>
  label
    .split(/[_\s]/)
    .map((segment) =>
      segment.length ? segment[0].toUpperCase() + segment.slice(1) : ""
    )
    .join(" ");

export default function ResultsPage() {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [arena, setArena] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const arenaValue = localStorage.getItem(ARENA_KEY);
    setArena(arenaValue || "");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setAnswers(parsed);
        }
      } catch {
        // ignore malformed localStorage payloads
      }
    }
    setHydrated(true);
  }, []);

  const scores = useMemo(
    () => (answers.length ? calculateScores(answers) : null),
    [answers]
  );

  const sortedDimensions = useMemo(() => {
    if (!scores) return [];
    return Object.entries(scores).sort((a, b) => b[1] - a[1]);
  }, [scores]);

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-sm text-slate-300">Preparing your insights…</p>
      </main>
    );
  }

  if (!scores || !sortedDimensions.length) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
        <p className="text-lg font-semibold">No answers found</p>
        <p className="mt-2 text-sm text-slate-400">
          Take the quiz to unlock your personalized fear profile.
        </p>
        <Link
          href="/quiz"
          className="mt-6 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Start the quiz
        </Link>
      </main>
    );
  }

  const [topDimension, topScore] = sortedDimensions[0];

  return (
    <main className="flex min-h-screen flex-col bg-slate-950 text-white">
      <section className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-4 py-8">
        <header className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
            Fear Mapping Results
          </p>
          <h1 className="text-2xl font-semibold">
            Your strongest pattern is{" "}
            <span className="text-cyan-400">{formatDimension(topDimension)}</span>
          </h1>
          <p className="text-sm text-slate-400">
            Explore how each dimension shows up for you and what to do next.
          </p>
        </header>

        <div className="rounded-3xl bg-slate-900/70 p-6 shadow-xl shadow-black/30">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
            Spotlight
          </p>
          <p className="mt-2 text-base text-white/90">
            {formatDimension(topDimension)} scored{" "}
            <span className="font-semibold">{topScore}</span> out of 100 — this
            dimension may deserve extra attention.
          </p>
          {arena && arenaInsights[arena] && (
            <p className="mt-2 text-sm text-gray-600">
              {arenaInsights[arena]}
            </p>
          )}
        </div>

        <div className="rounded-3xl bg-slate-900/50 p-6">
          <p className="text-sm font-semibold text-white/90">Dimension scores</p>
          <p className="text-xs text-slate-500">
            Each bar reflects how strongly a pattern showed up.
          </p>

          <div className="mt-6 space-y-4">
            {sortedDimensions.map(([dimension, score]) => (
              <div key={dimension}>
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-500">
                  <span>{formatDimension(dimension)}</span>
                  <span className="text-white/80">{score}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-cyan-400"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 p-[1px]">
          <div className="rounded-3xl bg-slate-950 p-6 text-center">
            <p className="text-base font-semibold text-white">
              Ready to move through your top fear?
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Get practical steps tailored to your dominant pattern.
            </p>
            <button
              type="button"
              className="mt-4 w-full rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Get guidance
            </button>
          </div>
        </div>

        <Link
          href="/quiz"
          className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 underline underline-offset-8"
        >
          Retake Quiz
        </Link>
      </section>
    </main>
  );
}
