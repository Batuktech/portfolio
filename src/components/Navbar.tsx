"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/cn";

/** Responsive glass navbar that condenses on scroll, with a mobile sheet. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled
            ? "border-white/10 bg-black/60 shadow-glow backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <Link
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Batzorig Batuukka — Mongolian full-stack developer, home"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-core-bright/40 bg-core-bright/10 font-mono text-sm font-bold text-neon-soft shadow-glow">
            B
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse rounded-full bg-core-bright" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-wide text-white">
            {site.handle}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 text-sm text-sage-200/70 transition-colors hover:text-neon-soft"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-core-bright/40 bg-core-bright/10 px-4 py-2 text-sm font-medium text-neon-soft shadow-glow transition-colors hover:bg-core-bright/20"
          >
            Let&apos;s talk
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-sage-200 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="flex flex-col gap-1">
            <span
              className={cn(
                "h-0.5 w-5 bg-current transition-transform",
                open && "translate-y-1.5 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-current transition-opacity",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-5 bg-current transition-transform",
                open && "-translate-y-1.5 -rotate-45"
              )}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-4 top-20 z-40 rounded-2xl border border-white/10 bg-black/80 p-3 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-sage-200/80 transition-colors hover:bg-white/5 hover:text-neon-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-xl bg-core-bright/10 px-4 py-3 text-sm font-medium text-neon-soft"
                >
                  Let&apos;s talk
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
