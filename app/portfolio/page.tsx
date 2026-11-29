import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Portfolio' };

export default function PortfolioPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Portfolio
      </h1>
      <p className="mt-3 max-w-2xl text-slate-400">
        Professional work, personal projects, and the coursework this all
        started with.
      </p>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Professional work
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Production WordPress multisite and static site work delivered as Web
          Content Coordinator at the Center for Inquiry.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 transition hover:border-cyan-500/40">
            <a href="https://csiconference.org/" className="block">
              <img
                src="/images/CSICon-Landing-Page.png"
                alt="CSI Conference landing page"
                className="h-40 w-full object-cover object-top"
              />
              <div className="p-4">
                <h3 className="text-base font-semibold text-slate-100 group-hover:text-cyan-400">
                  CSIConference.org
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Gatsby-based static site.
                </p>
              </div>
            </a>
          </article>
          <article className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 transition hover:border-cyan-500/40">
            <a href="https://centerforinquiry.org/" className="block">
              <img
                src="/images/CFI-LandingPage.png"
                alt="Center for Inquiry landing page"
                className="h-40 w-full object-cover object-top"
              />
              <div className="p-4">
                <h3 className="text-base font-semibold text-slate-100 group-hover:text-cyan-400">
                  centerforinquiry.org
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  WordPress multisite with custom themes and plugins.
                </p>
              </div>
            </a>
          </article>
          <article className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40 transition hover:border-cyan-500/40">
            <a href="https://skepticalinquirer.org/" className="block">
              <img
                src="/images/SI-LandingPage.png"
                alt="Skeptical Inquirer landing page"
                className="h-40 w-full object-cover object-top"
              />
              <div className="p-4">
                <h3 className="text-base font-semibold text-slate-100 group-hover:text-cyan-400">
                  skepticalinquirer.org
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  WordPress multisite with custom themes and plugins.
                </p>
              </div>
            </a>
          </article>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Browse by section
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Link
            href="/student-work/"
            className="block rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40"
          >
            <h3 className="text-base font-semibold text-slate-100">
              Student work — 2016 onward
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Course repositories from McHenry County College: Processing, C++,
              Java, PHP, and the HTML/CSS/JavaScript sequence. The oldest work
              in the account, preserved unedited.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-500">
              25 repositories · 7 courses
            </p>
          </Link>
          <Link
            href="/repositories/"
            className="block rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40"
          >
            <h3 className="text-base font-semibold text-slate-100">
              All repositories
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              The complete code index by area — web apps, tooling and agents,
              systems, and archived experiments.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-500">
              github.com/aubreyjcook
            </p>
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Personal projects
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="/portfolio/personal/school/school.html"
                className="hover:text-cyan-400"
              >
                School work
              </a>
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Course projects, including the eighteen PRG 147 JavaScript
              exercises.
            </p>
          </article>
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="/portfolio/personal/reactjs/reactjs.html"
                className="hover:text-cyan-400"
              >
                React.js
              </a>
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Personal React experiments and component-based projects.
            </p>
          </article>
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="/js-terminal/js-sandbox-terminal.html"
                className="hover:text-cyan-400"
              >
                Sandbox terminal
              </a>
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              A terminal that runs real JavaScript and compiled TypeScript demos
              in the page.
            </p>
          </article>
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <Link href="/templates/" className="hover:text-cyan-400">
                Page templates
              </Link>
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Four starting points for new pages, with and without Tailwind
              utilities.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-slate-100">Source</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Everything above is public. Repositories are linked individually
          throughout this section, and the whole account is browsable at once.
        </p>
        <a
          href="https://github.com/aubreyjcook?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
        >
          github.com/aubreyjcook
        </a>
      </section>
    </main>
  );
}
