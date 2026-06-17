"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { technicalDepth } from "@/data/expertise";

/**
 * "Technical Depth" — a spec-sheet style grid signalling the work runs past the
 * UI layer. Each row is a capability with a one-line of concrete substance.
 */
export default function TechnicalDepth() {
  return (
    <section id="depth" className="relative py-24 sm:py-32">
      {/* faint command-center grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,255,64,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,64,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(80%_60%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <SectionHeader
          eyebrow="Technical depth"
          title="It’s not only UI"
          description="The work underneath — auth, routing, runtimes, and the deployment path to production."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-2">
          {technicalDepth.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.05 }}
              className="group flex items-start gap-3 bg-carbon/90 p-5 transition-colors hover:bg-core-bright/[0.04]"
            >
              <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-core-bright/70 shadow-glow transition-colors group-hover:bg-core-bright" />
              <div>
                <p className="font-mono text-sm font-medium text-neon-soft">
                  {item.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-sage-200/60">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
