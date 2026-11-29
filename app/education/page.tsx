import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Education' };

export default function EducationPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Education
      </h1>
      <div className="mt-10 space-y-6">
        <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
            2006
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">GED</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Aubrey obtained a GED at the age of 16, in the year 2006, scoring in
            the top first percentile of those obtaining one in Illinois that
            year.
          </p>
        </article>
        <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
            2006
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">
            Lincoln&apos;s Challenge Academy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Aubrey attended Lincoln&apos;s Challenge Academy in 2006, a
            specialized educational institution for at-risk students. At the
            academy, Aubrey excelled as a cadet, and earned recognition as the
            Valedictorian of the graduating class. This period of Aubrey&apos;s
            early life shaped academic and personal development strongly.
          </p>
        </article>
        <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
          <h2 className="text-lg font-semibold text-slate-100">
            McHenry County College
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Aubrey later attended McHenry County College, beginning with a
            declaration in an Associate&apos;s of Science, before eventually
            graduating with an Associate&apos;s degree in General Education.
          </p>
        </article>
        <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
          <h2 className="text-lg font-semibold text-slate-100">
            University of Illinois Springfield
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Aubrey eventually attended the University of Illinois Springfield,
            working on a Bachelor&apos;s degree in Computer Science.
          </p>
        </article>
      </div>
    </main>
  );
}
