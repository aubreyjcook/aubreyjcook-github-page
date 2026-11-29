import type { Metadata } from 'next';
import Link from 'next/link';
import PortfolioSubnav from '@/components/PortfolioSubnav';

export const metadata: Metadata = { title: 'Repositories' };

export default function RepositoriesPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 md:py-16"
    >
      <p className="text-sm">
        <Link href="/portfolio/" className="text-cyan-400 hover:underline">
          ← Portfolio
        </Link>
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-100">
        Repositories
      </h1>
      <p className="mt-3 max-w-3xl text-slate-400">
        The code index. Everything here is public on GitHub; entries link
        straight to the source.
      </p>

      <PortfolioSubnav current="repositories" />

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Start here
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-300">
          The coursework is the oldest work in the account and the clearest
          record of where the programming started — a community-college sequence
          running from Processing and C++ in 2016, through a full semester of
          Java and data structures in 2018, to server-side PHP in 2020.
        </p>
        <Link
          href="/student-work/"
          className="mt-5 inline-flex items-center rounded-md border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500/40"
        >
          Student work — 25 course repositories →
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Active development
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Current work in the <code className="text-cyan-400">dev_*</code>{' '}
          namespace — TypeScript and Next.js applications, agent tooling, and a
          Rust static site generator.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/dev_go-kart"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                dev_go-kart
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Development for a go-kart website.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              TypeScript · deployed on Vercel
            </p>
          </article>

          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/ajc.gh.pages.next"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                ajc.gh.pages.next
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Next.js implementation of this personal site.
            </p>
            <p className="mt-3 text-xs text-slate-500">TypeScript · MPL-2.0</p>
          </article>

          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/dev_rust-ssg.ajc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                dev_rust-ssg.ajc
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Static site generator written in Rust.
            </p>
            <p className="mt-3 text-xs text-slate-500">Rust</p>
          </article>

          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/dev_js-agent.ajc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                dev_js-agent.ajc
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Node-based agent.
            </p>
            <p className="mt-3 text-xs text-slate-500">JavaScript</p>
          </article>

          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/dev_rust-agent.ajc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                dev_rust-agent.ajc
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Agent tooling implemented in Rust.
            </p>
            <p className="mt-3 text-xs text-slate-500">Rust</p>
          </article>

          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/dev_2xcook"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                dev_2xcook
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Site project published to GitHub Pages.
            </p>
            <p className="mt-3 text-xs text-slate-500">GitHub Pages</p>
          </article>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Sites & templates
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Reusable UI starting points and deployments of the personal site.
        </p>
        <ul className="mt-6 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="https://github.com/aubreyjcook/dev_UI_Templates.ajc"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                dev_UI_Templates.ajc
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                A place to put templates for various kinds of user interfaces.
                GPL-3.0.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/dev_aubreyjcook.next"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                dev_aubreyjcook.next
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Next.js development of the personal site.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/wp-gh-pages-static"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                wp-gh-pages-static
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Static export pipeline for WordPress content on GitHub Pages.
                MPL-2.0.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/short-term-rental-property"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                short-term-rental-property
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Short-term rental property site.
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Tooling & infrastructure
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Automation, environments, and experiments that support the rest of
          the work.
        </p>
        <ul className="mt-6 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="https://github.com/aubreyjcook/dev_auto-website-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                dev_auto-website-audit
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Automated website auditing.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/git_obsidian.ajc"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                git_obsidian.ajc
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Git-based repo for implementation of the Obsidian git plugin.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/test_wp-docker"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                test_wp-docker
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Docker-based WordPress test environment.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/cursor-sandbox-001"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                cursor-sandbox-001
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Editor sandbox.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/edu_tutorial.ac"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                edu_tutorial.ac
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Tutorial material.
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          This site
        </h2>
        <ul className="mt-6 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="https://github.com/aubreyjcook/aubreyjcook-github-page"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                aubreyjcook-github-page
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Personal website via GitHub Pages. MIT.
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/aubreyjcook"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">aubreyjcook</span>
              <span className="mt-1 block text-sm text-slate-400">
                GitHub profile repository.
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-slate-100">
          Still being catalogued
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The account holds 155 public repositories and this index currently
          covers the ones with enough context to describe accurately. The
          remainder — further coursework, forks, and one-off experiments — is
          linked below and will be folded in here.
        </p>
        <a
          href="https://github.com/aubreyjcook?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
        >
          Browse all 155 repositories
        </a>
      </section>
    </main>
  );
}
