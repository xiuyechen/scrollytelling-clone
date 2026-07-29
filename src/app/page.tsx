import { Scrollytelling } from "@/components/Scrollytelling";

export default function Home() {
  return (
    <main className="flex-1">
      <header className="mx-auto max-w-6xl px-6 md:px-10 pt-16 pb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Scrollytelling Clone
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)] max-w-2xl">
          A teaching reproduction of the scroll-synced right-rail graphic mechanism used by
          ai-2027.com — sticky CSS column + IntersectionObserver, not scroll-hijacking JS.
          Fictional demo content; not a forecast.
        </p>
      </header>
      <Scrollytelling />
      <footer className="mx-auto max-w-6xl px-6 md:px-10 py-24 text-xs text-[var(--muted)]">
        See <code>HOW-IT-WAS-MADE.md</code> for the build log and what was reused vs. hand-built.
      </footer>
    </main>
  );
}
