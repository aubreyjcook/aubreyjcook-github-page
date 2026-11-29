import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Quotes' };

export default function QuotesPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Quotes
      </h1>
      <blockquote className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-lg italic leading-relaxed text-slate-200">
        “Computers are like old testament gods. Lots of rules, and no mercy.”
      </blockquote>
    </main>
  );
}
