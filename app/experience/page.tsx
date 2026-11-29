import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Experience' };

const ENTRIES = [
  {
    label: 'Early years',
    body: "Aubrey's experience with using computers begins at a very early age, starting with memories of using an Apple IIe alone in a basement of a school in the late afterhours. Aubrey never forgot the experience of using the terminal environment on these early personal computers. It shaped the knowledge and understanding Aubrey had about technology for years to come.",
  },
  {
    label: 'Home computing',
    body: 'Growing up, Aubrey had access to a Windows 98 based PC, and later learned to install operating systems with Windows XP and early Linux distributions.',
  },
  {
    label: 'Self-directed study',
    body: "A little while after graduating with a GED, Aubrey became interested in programming languages like C++, but didn't start formal learning yet. Aubrey first assembled a computer from separate components in the era of Windows 7, primarily using it for the purposes of gaming.",
  },
  {
    label: 'Community college',
    body: "After starting to attend McHenry County Community College, Aubrey first began to learn programming formally with C++ and came to understand the fundamentals of Object-Oriented Programming. Over the years, Aubrey began to dabble in web-programming languages, especially PHP and Javascript, and began a long process of self-learning starting in community college.",
  },
  {
    label: 'Professional stack',
    body: 'As Aubrey continued to progress, React.js became the primary framework for front-end development. Aubrey developed a mental model of building primarily with components, and thinking in terms of reusable components as Javascript functions after gaining more experience with React. Towards the later stages of professional skill development, Aubrey began to favor Next.js as an all-encompassing solution for both websites and web apps, and now focuses primarily on this framework to address most web development challenges.',
  },
] as const;

export default function ExperiencePage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Experience
      </h1>
      <ol className="mt-10 space-y-8 border-l border-zinc-800 pl-6">
        {ENTRIES.map((entry) => (
          <li key={entry.label}>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
              {entry.label}
            </p>
            <p className="mt-2 leading-relaxed text-slate-300">{entry.body}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
