"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { whatIBuild } from "@/data/expertise";

/** Overview grid of capability cards — the "what" before the detailed cases. */
export default function WhatIBuild() {
  return (
    <section id="build" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeader
          eyebrow="What I actually build"
          title="Full systems, not just screens"
          description="Across product, agents and infrastructure — the building blocks I ship most."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whatIBuild.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-core-bright/30"
            >
              <span className="font-mono text-xs text-core-bright/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-base font-semibold text-white sm:text-lg">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sage-200/65">
                {card.blurb}
              </p>
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-core-bright/5 blur-2xl transition-opacity duration-300 group-hover:bg-core-bright/10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
