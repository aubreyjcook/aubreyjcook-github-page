import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Personal' };

export default function PersonalPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Personal
      </h1>
      <p className="mt-8 leading-relaxed text-slate-300">
        Notes, writing, and other pages that sit beside professional work.
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        <li>
          <Link className="text-cyan-400 hover:underline" href="/favorite-sites/">
            Favorite sites
          </Link>
        </li>
        <li>
          <Link className="text-cyan-400 hover:underline" href="/quotes/">
            Quotes
          </Link>
        </li>
        <li>
          <a
            className="text-cyan-400 hover:underline"
            href="/portfolio/personal/school/school.html"
          >
            School projects
          </a>
        </li>
      </ul>
    </main>
  );
}
