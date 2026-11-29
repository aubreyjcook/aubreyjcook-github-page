export default function HomePage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 md:py-16"
    >
      <div data-boot />
      <p className="mt-10 text-sm uppercase tracking-[0.2em] text-cyan-400/90">
        McHenry County, Illinois · Remote
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
        Web programming and software engineering
      </h1>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-300">
        <p>
          Aubrey Cook is a professional programmer with experience in Web
          Programming and Software Engineering. Aubrey&apos;s main areas of
          experience are in the direct usage of programming languages, especially
          Javascript. Aubrey favors TypeScript over plain JavaScript.
        </p>
        <p>
          Aubrey also has practical experience in the usage of frameworks and
          libraries such as React, Next.js, and TailwindCSS. React is the primary
          front-end framework Aubrey uses for building the front end of web
          applications. Next.js is utilized for server-side rendering and static
          site generation. PostgreSQL, SQLite, and GraphQL are combined with
          these technologies to build powerful backends. Outside the JavaScript
          ecosystem, Aubrey mainly has experience in PHP and WordPress
          development.
        </p>
        <p>
          Aubrey&apos;s preferred technologies are TypeScript, React, Next.js,
          and Rust. Aubrey Cook is a powerful resource for those seeking
          services for web development and programming, especially in the
          McHenry County area of Illinois — primarily Crystal Lake, Woodstock,
          and McHenry. Aubrey is also available for remote work.
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2">
        {[
          'TypeScript',
          'JavaScript',
          'React',
          'Next.js',
          'Tailwind CSS',
          'PHP',
          'WordPress',
          'Rust',
        ].map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-slate-300"
          >
            {skill}
          </li>
        ))}
      </ul>

      <section className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="text-lg font-semibold text-slate-100">
          Freelance availability
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          At this time, Aubrey is available for freelance work, contract, and
          remote opportunities.
        </p>
        <a
          href="mailto:aubreyjcook.contact@gmail.com"
          className="mt-5 inline-flex items-center rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
        >
          aubreyjcook.contact@gmail.com
        </a>
      </section>
    </main>
  );
}
