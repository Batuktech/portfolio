"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

/**
 * Premium case-study card with a pointer-tracked spotlight. We write the cursor
 * position into CSS custom properties so the radial highlight follows the mouse
 * without re-rendering React on every move.
 */
export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-core-bright/30 sm:p-8"
      style={
        {
          "--accent": project.accent,
        } as React.CSSProperties
      }
    >
      {/* cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgba(0,255,64,0.10), transparent 42%)",
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-core-bright/80">
            {project.kicker}
          </span>
          <span className="font-mono text-xs text-sage-200/40">
            0{index + 1}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-sage-200/75">
          {project.description}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-sage-200/50">
          {project.detail}
        </p>

        {/* metrics */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/5 bg-black/30 px-3 py-2.5"
            >
              <p className="text-sm font-semibold text-neon-soft">{m.value}</p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-sage-200/50">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-sage-200/70 transition-colors group-hover:border-core-bright/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* accent corner glow */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-40"
        style={{ background: project.accent }}
      />
    </motion.article>
  );
}
