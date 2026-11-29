import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TerminalChrome from '@/components/TerminalChrome';
import './globals.css';
import '../styles/site.css';

export const metadata: Metadata = {
  title: {
    default: 'Aubrey J Cook — Programmer',
    template: '%s — Aubrey J Cook',
  },
  description:
    'Aubrey Cook is a programmer based in McHenry County, Illinois, focused on TypeScript, React, Next.js, and Tailwind CSS.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-zinc-950 font-sans text-slate-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-cyan-400 focus:px-3 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <TerminalChrome />
      </body>
    </html>
  );
}
