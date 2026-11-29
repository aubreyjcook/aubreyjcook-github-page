import type { Metadata } from 'next';
import Link from 'next/link';
import PortfolioSubnav from '@/components/PortfolioSubnav';

export const metadata: Metadata = { title: 'Student work' };

export default function StudentWorkPage() {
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
        Student work
      </h1>
      <p className="mt-3 max-w-3xl text-slate-400">
        Course repositories from 2016 onward, preserved as written. These are
        the oldest commits in the account and the record of learning the
        fundamentals in order: procedural code, then object orientation, then
        the web stack.
      </p>

      <PortfolioSubnav current="student-work" />

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          The courses, in order
        </h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-xs uppercase tracking-[0.14em] text-slate-500">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Term
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Course
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Subject
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Language
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Repos
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 text-slate-300">
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  Spring 2016
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  PRG 105
                </td>
                <td className="px-4 py-3">
                  Programming fundamentals via Processing
                </td>
                <td className="px-4 py-3 text-slate-400">Processing / Java</td>
                <td className="px-4 py-3 text-slate-400">1</td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  Spring 2016
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  PRG 110
                </td>
                <td className="px-4 py-3">
                  Programming fundamentals in C++
                </td>
                <td className="px-4 py-3 text-slate-400">C++</td>
                <td className="px-4 py-3 text-slate-400">1</td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  Spring 2016
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  WEB 105
                </td>
                <td className="px-4 py-3">
                  Intro to web development, HTML/CSS and WordPress
                </td>
                <td className="px-4 py-3 text-slate-400">HTML</td>
                <td className="px-4 py-3 text-slate-400">1</td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  Summer 2016
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  WEB 115
                </td>
                <td className="px-4 py-3">Advanced front-end web development</td>
                <td className="px-4 py-3 text-slate-400">HTML / CSS</td>
                <td className="px-4 py-3 text-slate-400">9</td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  2016
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  PRG 147
                </td>
                <td className="px-4 py-3">JavaScript, start to jQuery UI</td>
                <td className="px-4 py-3 text-slate-400">JavaScript</td>
                <td className="px-4 py-3 text-slate-400">18 exercises</td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  Spring 2018
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  CSC 275
                </td>
                <td className="px-4 py-3">
                  Object-oriented programming and data structures
                </td>
                <td className="px-4 py-3 text-slate-400">Java</td>
                <td className="px-4 py-3 text-slate-400">15</td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                  Spring 2020
                </td>
                <td className="px-4 py-3 font-semibold text-slate-100">
                  CSC 453
                </td>
                <td className="px-4 py-3">Server-side web programming</td>
                <td className="px-4 py-3 text-slate-400">PHP</td>
                <td className="px-4 py-3 text-slate-400">2</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Programming fundamentals — spring 2016
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Where the code starts. Two introductory courses run in parallel, one
          through Processing and one in C++, covering variables, control flow,
          functions, and the first objects.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/prg105"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                prg105
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Processing class (Java), spring 2016. Creative-coding exercises:
              drawing, animation, and interaction in a visual sketch
              environment.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Processing · Java · 2016
            </p>
          </article>
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/prg110"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                prg110
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              C++ class, spring 2016. Compiled-language fundamentals: types,
              arrays, functions, and the beginnings of object orientation.
            </p>
            <p className="mt-3 text-xs text-slate-500">C++ · 2016</p>
          </article>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Web development sequence — 2016
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Three courses building the front end from bare markup upward. This is
          the stack the current site is still written in, and the first
          appearance of the WordPress work that later became professional.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/web105"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                web105
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Intro to web development — HTML, CSS, and WordPress, spring 2016.
            </p>
            <p className="mt-3 text-xs text-slate-500">HTML · 2016</p>
          </article>
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="https://github.com/aubreyjcook/web115"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400"
              >
                web115
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Advanced front-end web development — HTML and CSS, summer 2016.
            </p>
            <p className="mt-3 text-xs text-slate-500">HTML · 2016</p>
          </article>
        </div>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Layout and front-end craft
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Self-contained exercises where the markup and stylesheet are the
          whole point.
        </p>
        <ul className="mt-5 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="https://github.com/aubreyjcook/semantic"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">semantic</span>
              <span className="mt-1 block text-sm text-slate-400">
                Semantic markup exercise — choosing elements for meaning rather
                than appearance.
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                HTML · 2016
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/photoGallery"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">photoGallery</span>
              <span className="mt-1 block text-sm text-slate-400">
                Photo gallery layout.
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                HTML · 2016
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/CSSMenu"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">CSSMenu</span>
              <span className="mt-1 block text-sm text-slate-400">
                Pure-CSS drop-down menu project.
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                CSS · 2016
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/JavaScriptLab"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                JavaScriptLab
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                JavaScript laboratory work — scripting behaviour onto static
                pages.
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                JavaScript · 2016
              </span>
            </a>
          </li>
        </ul>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Server side
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          PHP coursework. Server-side work is the through-line from here to the
          WordPress multisite development done professionally later.
        </p>
        <ul className="mt-5 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="https://github.com/aubreyjcook/PHPLab"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">PHPLab</span>
              <span className="mt-1 block text-sm text-slate-400">
                PHP laboratory exercises.
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                PHP · 2016
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/aubreyjcook/ProductShowcase"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">
                ProductShowcase
              </span>
              <span className="mt-1 block text-sm text-slate-400">
                Product showcase built with PHP.
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                PHP · 2016
              </span>
            </a>
          </li>
        </ul>

        <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
          <h3 className="text-base font-semibold text-slate-100">
            <a
              href="/portfolio/personal/school/school.html"
              className="hover:text-cyan-400"
            >
              PRG 147 — JavaScript, in full
            </a>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Eighteen assignments are hosted here on the site as working pages,
            not just source: variables and math, functions, events, forms,
            dates, string formatting, a hangman game, loops, timers,
            optimization, validation, the DOM, jQuery, jQuery animations,
            jQuery HTML/CSS manipulation, and jQuery UI.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            18 exercises · browsable and runnable in place
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Object orientation & data structures — CSC 275, spring 2018
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          A full semester of Java across fifteen repositories: weekly labs,
          graded assignments, a midterm, and a final. This is the largest
          single block of coursework in the account, and where classes,
          collections, and inheritance were worked through properly.
        </p>

        <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Labs
        </h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-ACookLab04StudentArrayList"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 04 — Student ArrayList
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-ACookLab05"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 05
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-ACookLab06"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 06
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Lab07"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 07
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Lab08"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 08
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Lab09"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 09
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Lab10"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 10
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Lab11"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lab 11
            </a>
          </li>
        </ul>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Assignments and exams
        </h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-ACookAssignment03"
              target="_blank"
              rel="noopener noreferrer"
            >
              Assignment 03
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Assignment04"
              target="_blank"
              rel="noopener noreferrer"
            >
              Assignment 04
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Assignment05"
              target="_blank"
              rel="noopener noreferrer"
            >
              Assignment 05
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Midterm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Midterm
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC275-Final"
              target="_blank"
              rel="noopener noreferrer"
            >
              Final
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Server side, continued — CSC 453, spring 2020
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Later coursework returning to the server: PHP and the LAMP stack,
          taken after the professional WordPress work had already begun.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC453-Assignment03"
              target="_blank"
              rel="noopener noreferrer"
            >
              CSC 453 — Assignment 03
            </a>
          </li>
          <li>
            <a
              className="block rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500/40"
              href="https://github.com/aubreyjcook/-CSC453-Assignment04"
              target="_blank"
              rel="noopener noreferrer"
            >
              CSC 453 — Assignment 04
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          Where the coursework led
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Two threads from this period turn up again later in the account.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <a
                href="/portfolio/personal/reactjs/reactjs.html"
                className="hover:text-cyan-400"
              >
                From jQuery to React
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              PRG 147 ends at jQuery UI. The component model that replaced it
              is where the front-end work sits now — see the personal projects
              for the React and Next.js material.
            </p>
          </article>
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-cyan-500/40">
            <h3 className="text-base font-semibold text-slate-100">
              <Link href="/repositories/" className="hover:text-cyan-400">
                From PHP to production
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              The PHP and WordPress exercises became professional multisite
              work at the Center for Inquiry, and later the static-export
              pipeline for WordPress content on GitHub Pages.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-semibold text-slate-100">Coverage note</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          This page catalogues the course repositories described so far. The
          account holds further student work — additional course folders,
          exercise sets, and practice repositories — that has not been written
          up here yet, and more of the 2018–2020 coursework exists than is
          listed above. Nothing here is edited from the original commits.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://github.com/aubreyjcook?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
          >
            All repositories
          </a>
          <Link
            href="/repositories/"
            className="inline-flex items-center rounded-md border border-zinc-800 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500/40"
          >
            Full code index →
          </Link>
        </div>
      </section>
    </main>
  );
}
