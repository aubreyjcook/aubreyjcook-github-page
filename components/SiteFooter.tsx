export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-8 text-center">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-slate-400">
          <a
            className="transition hover:text-cyan-400"
            href="https://github.com/aubreyjcook"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="transition hover:text-cyan-400"
            href="https://www.linkedin.com/in/aubrey-cook-9b6922152/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="transition hover:text-cyan-400"
            href="mailto:aubreyjcook.contact@gmail.com"
          >
            Send Email
          </a>
        </div>
        <p className="text-xs italic text-slate-500">
          “Computers are like old testament gods. Lots of rules, and no mercy.”
        </p>
      </div>
    </footer>
  );
}
