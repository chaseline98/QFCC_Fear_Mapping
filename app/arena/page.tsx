"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const STORAGE_KEY = "fear-arena";

type Arena = {
  value: string;
  title: string;
  subtitle: string;
};

const arenas: Arena[] = [
  { value: "work", title: "Work", subtitle: "Leadership, visibility, performance" },
  { value: "family", title: "Family", subtitle: "Parents, partners, caregiving" },
  { value: "social", title: "Social", subtitle: "Friends, communities, public spaces" },
  { value: "selftalk", title: "Self-Talk", subtitle: "Inner critic, identity, worthiness" },
  { value: "growth", title: "Growth", subtitle: "Creativity, expansion, new edges" },
];

export default function ArenaPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSelected(stored);
    }
    setMounted(true);
  }, []);

  const handleSelect = (value: string) => {
    localStorage.setItem(STORAGE_KEY, value);
    setSelected(value);
    router.push("/quiz");
  };

  return (
    <main className="flex min-h-screen flex-col bg-slate-950 px-4 py-10 text-white">
      <div
        className={`mx-auto flex w-full max-w-md flex-1 flex-col transition duration-500 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
            Fear Mapping
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Choose Your Arena</h1>
          <p className="mt-2 text-sm text-slate-400">
            Where is fear most active for you right now?
          </p>
        </header>

        <section className="mt-8 space-y-4">
          {arenas.map((arena) => {
            const isActive = selected === arena.value;
            return (
              <button
                key={arena.value}
                type="button"
                onClick={() => handleSelect(arena.value)}
                className={`w-full rounded-2xl border border-slate-800 px-5 py-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/40"
                    : "bg-slate-900/60 text-white/90 hover:bg-slate-900"
                }`}
              >
                <p className="text-lg font-semibold">{arena.title}</p>
                <p
                  className={`mt-1 text-sm ${
                    isActive ? "text-slate-800" : "text-slate-400"
                  }`}
                >
                  {arena.subtitle}
                </p>
              </button>
            );
          })}
        </section>

        <p className="mt-auto pt-10 text-center text-xs text-slate-500">
          Your choice helps tailor the quiz experience.
        </p>
      </div>
    </main>
  );
}
