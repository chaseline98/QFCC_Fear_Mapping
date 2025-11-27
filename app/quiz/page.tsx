"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "../../data/questions";

type AnswerMap = Record<string, number>;

const STORAGE_KEY = "fear-answers";
const scaleValues = [1, 2, 3, 4, 5];
const arenaPhrases: Record<string, string> = {
  work: "In your work or leadership life…",
  family: "In your family or close relationships…",
  social: "In social or community situations…",
  selftalk: "In your inner self-talk…",
  growth: "When you're stepping into growth and change…",
};

export default function QuizPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [arena, setArena] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const arena = localStorage.getItem("fear-arena");
    setArena(arena || "");
    if (stored) {
      try {
        const parsed: { id: string; value: number }[] = JSON.parse(stored);
        const map = parsed.reduce<AnswerMap>((acc, item) => {
          acc[item.id] = item.value;
          return acc;
        }, {});
        setAnswers(map);

        const firstUnanswered = questions.findIndex((q) => map[q.id] == null);
        setCurrentIndex(firstUnanswered === -1 ? questions.length - 1 : firstUnanswered);
      } catch {
        // ignore malformed data
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const payload = questions
      .filter((q) => answers[q.id] != null)
      .map((q) => ({
        id: q.id,
        dimension: q.dimension,
        value: answers[q.id],
      }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [answers, hydrated]);

  const currentQuestion = useMemo(() => questions[currentIndex], [currentIndex]);
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleSelect = (value: number) => {
    const question = questions[currentIndex];
    setAnswers((prev) => ({ ...prev, [question.id]: value }));

    if (currentIndex === questions.length - 1) {
      router.push("/results");
    } else {
      setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
    }
  };

  if (!hydrated || !currentQuestion) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-sm text-slate-300">Loading your quiz…</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-slate-950 text-white">
      <section className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-8">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
            Fear Mapping
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Question {currentIndex + 1} of {questions.length} ({progress}%)
          </p>
          <div className="mt-3 h-1 w-full rounded-full bg-slate-800">
            <div
              className="h-1 rounded-full bg-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <article className="flex flex-1 flex-col justify-between rounded-2xl bg-slate-900/60 p-6 shadow-lg shadow-black/30">
          <div>
            {arena && arenaPhrases[arena] && (
              <p className="mb-1 text-sm text-gray-400">{arenaPhrases[arena]}</p>
            )}
            <p className="text-lg font-medium text-white/90">
              {currentQuestion.text}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-slate-500">
              {currentQuestion.dimension}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-5 gap-2 text-center text-sm font-medium">
            {scaleValues.map((value) => (
              <button
                key={value}
                type="button"
                className={`rounded-xl border border-slate-800 px-3 py-4 transition ${
                  answers[currentQuestion.id] === value
                    ? "bg-cyan-400 text-slate-950"
                    : "bg-slate-800/40 text-white/80 hover:bg-slate-800"
                }`}
                onClick={() => handleSelect(value)}
              >
                {value}
              </button>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            1 = low resonance · 5 = high resonance
          </p>
        </article>
      </section>
    </main>
  );
}
