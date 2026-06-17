"use client";

import { motion } from "framer-motion";
import GlowButton from "@/components/GlowButton";
import { site } from "@/data/site";

const CONTACTS = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "/batuukka", href: site.socials.github },
  { label: "LinkedIn", value: "/batuukka", href: site.socials.linkedin },
  { label: "Discord", value: "@batuukka", href: site.socials.discord },
];

export default function ContactCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-40">
      {/* cinematic backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-core-bright/40 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-core-bright/8 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-core-bright/80"
        >
          Let’s build
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl"
        >
          Have an idea that needs{" "}
          <span className="bg-gradient-to-r from-neon-soft via-core-bright to-core-lime bg-clip-text text-transparent">
            product, agents, and infrastructure
          </span>{" "}
          behind it? Let’s build it.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <GlowButton href={`mailto:${site.email}`} variant="solid" external>
            Email me
          </GlowButton>
          <GlowButton href={site.socials.github} variant="ghost" external>
            GitHub
          </GlowButton>
        </motion.div>

        {/* contact grid */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition-colors hover:border-core-bright/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage-200/50">
                {c.label}
              </p>
              <p className="mt-1 truncate text-sm text-sage-200/90 transition-colors group-hover:text-neon-soft">
                {c.value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
