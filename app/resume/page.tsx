import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Resume' };

const SKILLS = [
  'TypeScript',
  'JavaScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'PHP',
  'WordPress',
  'Gatsby',
  'Rust',
] as const;

export default function ResumePage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Resume
      </h1>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Work experience
        </h2>
        <article className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold text-slate-100">
              Center for Inquiry
            </h3>
            <p className="text-sm text-slate-500">May 2022 — Present</p>
          </div>
          <p className="mt-1 text-sm text-cyan-400/90">Web Developer</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Web programming and content work across WordPress multisite
            properties and related static sites, including Center for Inquiry,
            Skeptical Inquirer, and CSI Conference.
          </p>
        </article>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Education
        </h2>
        <ul className="mt-6 space-y-4 text-sm text-slate-300">
          <li className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-4">
            Associate&apos;s degree in General Education — McHenry County
            College
          </li>
          <li className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-4">
            Computer Science coursework — University of Illinois Springfield
          </li>
          <li className="rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-4">
            GED — Illinois, 2006
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Skills
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-slate-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
