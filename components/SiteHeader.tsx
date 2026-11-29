'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { PRIMARY_NAV, isActivePath } from './nav';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    isActivePath(pathname, href)
      ? 'text-cyan-400'
      : 'text-slate-400 transition hover:text-slate-100';

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="min-w-0">
          <span className="block text-lg font-bold tracking-tight text-slate-100">
            Aubrey J Cook
          </span>
          <span className="block text-[11px] uppercase tracking-[0.22em] text-slate-500">
            Programmer
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Primary">
          {PRIMARY_NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={linkClass(href)}
              aria-current={isActivePath(pathname, href) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          id="nav-toggle"
          className="inline-flex items-center justify-center rounded-md border border-zinc-700 p-2 text-slate-300 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M4 7h16M4 12h16M4 17h16"
            />
          </svg>
        </button>
      </div>
      <nav
        id="mobile-nav"
        className={`${open ? '' : 'hidden'} border-t border-zinc-800 px-4 py-3 md:hidden`}
        aria-label="Mobile"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-3 text-sm">
          {PRIMARY_NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                isActivePath(pathname, href) ? 'text-cyan-400' : 'text-slate-400'
              }
              aria-current={isActivePath(pathname, href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
