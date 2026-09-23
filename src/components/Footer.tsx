import Link from "next/link";
import { navLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-core-bright/40 bg-core-bright/10 font-mono text-xs font-bold text-neon-soft">
            B
          </span>
          <span className="font-mono text-sm text-sage-200/70">
            {site.handle}
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs text-sage-200/50 transition-colors hover:text-neon-soft"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <p className="font-mono text-xs text-sage-200/40">
          Batzorig (Batuukka) — Mongolian full-stack developer · Mongolia →
          worldwide.
        </p>
      </div>
    </footer>
  );
}
