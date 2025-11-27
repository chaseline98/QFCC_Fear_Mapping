import Image from "next/image";
import SoulWare from "./components/SoulWare";
import DiagnosticTile from "./components/DiagnosticTile";
import RecognitionPatch from "./components/RecognitionPatch";
import CTAButton from "./components/CTAButton";

export default function Home() {
  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-6 py-16">
        <header className="flex flex-col items-center text-center animate-fadeIn">
          <div className="relative mb-6 flex h-40 w-40 items-center justify-center logo-drift">
            <div className="absolute inset-0 rounded-full bg-[var(--orange-soul)]/15 blur-3xl" />
            <Image
              src="/images/jenn-yugen-jukanji-logo-red.png"
              alt="Jenn Yūgen Jukanji mark"
              width={180}
              height={180}
              className="relative z-10 drop-shadow-[0_15px_35px_rgba(204,26,26,0.3)]"
              priority
            />
          </div>

          <p className="font-oswald uppercase tracking-[0.35em] text-xs text-[var(--text-secondary)]">
            Mission 1 // Awareness Patch v1.0
          </p>

          <h1 className="mt-3 font-spaceGrotesk text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
            <SoulWare /> OS // Quack for Courage Diagnostic
          </h1>

          <p className="mt-4 max-w-2xl font-inter text-[var(--text-primary)]/80">
            Welcome to The Circle — the activation space for upgrading the code
            running your day.
          </p>
        </header>

        <section
          className="
            rounded-[30px]
            border-[3px]
            border-[var(--card-border)]
            bg-white/95
            p-10
            shadow-[0_20px_60px_rgba(171,181,160,0.25)]
            animate-slideUp
          "
        >
          <div className="space-y-6 font-inter leading-relaxed text-[var(--text-primary)]/90">
            <p>
              You are inside <strong><SoulWare /> OS</strong>, the internal
              operating system written through talent, time, and experience.
              Some of that code was built for a world that no longer exists.
              Today begins the upgrade.
            </p>
            <p>
              Mission 1 is not about control — it is about exposure. You will
              trace your reflexes, meet the autopilot that has been steering
              your choices, and reclaim authorship of your next move.
            </p>
          </div>

          <h2 className="mt-12 mb-3 font-oswald uppercase tracking-[0.35em] text-[var(--text-secondary)] text-sm">
            SoulWare OS Diagnostic Flow
          </h2>
          <div className="h-[2px] w-full bg-[var(--warm-stone)]/40 rounded-full mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <DiagnosticTile
              title="Arena Identifier"
              description="Lock onto the environment that activates your reflexes so the system can narrow its scan."
            />
            <DiagnosticTile
              title="Reflex Loop Scan"
              description="Surface the automatic reactions that fire before you even realize you have a choice."
            />
            <DiagnosticTile
              title="Pattern Recognition"
              description="Map repeating behaviors and emotional signatures that keep looping in the background."
            />
            <DiagnosticTile
              title="Insight Summary"
              description="Translate the scan into a focused brief you can act on when entering your Arena."
            />
          </div>

          <RecognitionPatch />

          <div className="mt-12 text-center">
            <p className="mb-3 font-inter text-sm text-[var(--text-primary)]/70">
              Run your first Override Sequence — a 2-minute scan detecting your
              primary reflex loop. This isn’t a quiz — it’s a code log.
            </p>
            <CTAButton href="/arena" label="Enter Arena Selection" />
          </div>
        </section>

        <footer className="flex flex-col items-center gap-4 text-center text-xs uppercase tracking-[0.35em] text-[var(--text-secondary)]">
          <Image
            src="/images/jenn-yugen-jukanji-logo-red.png"
            alt="Jenn Yūgen Jukanji mark"
            width={50}
            height={50}
            className="opacity-85 drop-shadow-[0_8px_18px_rgba(204,26,26,0.25)]"
          />
          <p>The Circle — A Jenn Yūgen Community</p>
        </footer>
      </main>
    </div>
  );
}
