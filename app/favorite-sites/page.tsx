import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Favorite sites' };

export default function FavoriteSitesPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Favorite sites
      </h1>
      <p className="mt-4 text-slate-400">Websites Aubrey likes:</p>
      <ul className="mt-6 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
        <li>
          <a
            href="https://justfuckingusehtml.com"
            className="block px-5 py-4 text-cyan-400 transition hover:bg-zinc-900"
            target="_blank"
            rel="noopener noreferrer"
          >
            Just Fucking Use HTML
          </a>
        </li>
      </ul>
    </main>
  );
}
