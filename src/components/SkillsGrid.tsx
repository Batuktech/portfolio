"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { skillGroups } from "@/data/skills";

export default function SkillsGrid() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeader
          eyebrow="Capabilities"
          title="The full stack, from interface to infrastructure"
          description="I work end-to-end — the UI people touch and the orchestration that keeps it alive."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-core-bright/30"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <span className="font-mono text-xs text-core-bright/70">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-sage-200/60">{group.blurb}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-xs text-sage-200/80 transition-colors group-hover:border-core-bright/20 group-hover:text-neon-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-core-bright/5 blur-2xl transition-opacity duration-300 group-hover:bg-core-bright/10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
