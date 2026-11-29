import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">About</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-slate-300">
        <p>
          Aubrey Cook is a programmer based in McHenry County, Illinois, with a
          focus on TypeScript, React, Next.js, and Tailwind CSS. Additional
          experience includes PHP and WordPress, plus an interest in Rust.
        </p>
        <p>
          This site is a statically exported Next.js project deployed to GitHub
          Pages, styled with Tailwind and terminal chrome.
        </p>
      </div>
    </main>
  );
}
