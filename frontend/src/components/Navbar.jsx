import { ScanSearch } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b border-white/10" aria-label="Main navigation">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="TruthLens home"
        >
          <span className="grid size-9 place-items-center rounded-full border border-white/20 bg-white text-black transition-transform duration-300 group-hover:rotate-6">
            <ScanSearch size={18} strokeWidth={2.2} />
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            TruthLens
          </span>
        </a>

        <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
          AI credibility scan
        </span>
      </div>
    </nav>
  );
}

