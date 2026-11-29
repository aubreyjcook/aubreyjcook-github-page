import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Templates' };

export default function TemplatesPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <p className="text-sm">
        <Link href="/portfolio/" className="text-cyan-400 hover:underline">
          &larr; Portfolio
        </Link>
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-100">
        Templates
      </h1>
      <p className="mt-3 text-slate-400">
        Starting points for new pages, kept in two flavours: hand-written
        markup, and markup built from Tailwind utilities. The HTML shells below
        are static files you can copy.
      </p>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          From scratch
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Minimal shells. Copy one and add markup.
        </p>
        <ul className="mt-5 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="/templates/from-scratch/template-01.html"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">template-01</span>
              <span className="mt-1 block text-sm text-slate-400">
                Bare header, nav, main, footer. Nothing else.
              </span>
            </a>
          </li>
          <li>
            <a
              href="/templates/from-scratch/template-02.html"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">template-02</span>
              <span className="mt-1 block text-sm text-slate-400">
                Adds the name and title block, and a full primary nav.
              </span>
            </a>
          </li>
          <li>
            <a
              href="/templates/from-scratch/template-03.html"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">template-03</span>
              <span className="mt-1 block text-sm text-slate-400">
                Centred nav variant with the footer quote.
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/90">
          With Tailwind
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          The full page shell used by the live site, including the skip link,
          sticky header, mobile nav, and footer.
        </p>
        <ul className="mt-5 divide-y divide-zinc-800 rounded-xl border border-zinc-800">
          <li>
            <a
              href="/templates/with-tailwind/template-04.html"
              className="block px-5 py-4 transition hover:bg-zinc-900"
            >
              <span className="font-semibold text-slate-100">template-04</span>
              <span className="mt-1 block text-sm text-slate-400">
                Complete shell for a standalone HTML page.
              </span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
