import Link from 'next/link';

type Section = 'overview' | 'student-work' | 'repositories';

export default function PortfolioSubnav({ current }: { current: Section }) {
  const item = (section: Section, href: string, label: string) =>
    current === section ? (
      <span className="text-cyan-400" aria-current="page">
        {label}
      </span>
    ) : (
      <Link
        href={href}
        className="text-slate-400 transition hover:text-cyan-400"
      >
        {label}
      </Link>
    );

  return (
    <nav
      className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-y border-zinc-800 py-3 text-sm"
      aria-label="Portfolio sections"
    >
      {item('overview', '/portfolio/', 'Overview')}
      {item('student-work', '/student-work/', 'Student work')}
      {item('repositories', '/repositories/', 'Repositories')}
      <a
        href="/portfolio/personal/reactjs/reactjs.html"
        className="text-slate-400 transition hover:text-cyan-400"
      >
        React.js
      </a>
      <a
        href="/js-terminal/js-sandbox-terminal.html"
        className="text-slate-400 transition hover:text-cyan-400"
      >
        JS terminal
      </a>
    </nav>
  );
}
