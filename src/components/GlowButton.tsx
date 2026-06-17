"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";

type GlowButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
  external?: boolean;
};

/** Primary CTA with a neon-green glow and a sweeping hover shine. */
export default function GlowButton({
  href,
  children,
  variant = "solid",
  className,
  external,
}: GlowButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-core-bright/70";

  const styles =
    variant === "solid"
      ? "bg-core-bright/10 text-neon-soft ring-1 ring-core-bright/40 shadow-glow hover:bg-core-bright/20 hover:shadow-glow-lg"
      : "bg-white/[0.02] text-sage-200 ring-1 ring-white/10 hover:ring-core-bright/40 hover:text-neon-soft";

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
      {/* hover shine sweep */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-core-bright/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(base, styles, className)}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, styles, className)}>
      {inner}
    </Link>
  );
}
