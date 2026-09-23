"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import GlowButton from "@/components/GlowButton";
import TerminalLine from "@/components/TerminalLine";
import { site } from "@/data/site";

// The WebGL scene is heavy and browser-only — load it lazily, client-side.
const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const FLOATING_LABELS = [
  { text: "Erxes CMS", className: "left-[6%] top-[26%]", delay: 0 },
  { text: "AI Assistant Gateway", className: "right-[8%] top-[20%]", delay: 0.4 },
  { text: "OpenClaw Runtime", className: "left-[12%] bottom-[26%]", delay: 0.8 },
  { text: "Skills & Plugins", className: "right-[10%] bottom-[30%]", delay: 1.1 },
  { text: "Kubernetes", className: "left-[44%] top-[14%]", delay: 1.4 },
  { text: "Discord", className: "right-[28%] bottom-[16%]", delay: 1.7 },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      {/* 3D node network */}
      <HeroScene />

      {/* depth + grid overlays */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,255,64,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,64,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-void" />

      {/* floating infra labels (hidden on small screens to keep it clean) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {FLOATING_LABELS.map((label) => (
          <motion.span
            key={label.text}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 + label.delay }}
            className={`absolute ${label.className}`}
          >
            <span className="inline-flex animate-float items-center gap-2 rounded-full border border-core-bright/25 bg-black/40 px-3 py-1.5 font-mono text-xs text-neon-soft/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-core-bright shadow-glow" />
              {label.text}
            </span>
          </motion.span>
        ))}
      </div>

      {/* headline block */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-sage-200/80 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-core-bright" />
            {site.role}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Batzorig — Mongolian full-stack developer building SaaS, AI agents,
          and cloud systems that move from{" "}
          <span className="bg-gradient-to-r from-neon-soft via-core-bright to-core-lime bg-clip-text text-transparent">
            idea to production
          </span>
          .
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-sage-200/70 sm:text-lg"
        >
          I&apos;m Batzorig, known as Batuukka — an experienced Mongolian
          developer based in Mongolia, working worldwide. From CMS platforms
          and admin dashboards to Discord AI gateways, OpenClaw runtimes,
          skills/plugins, and Kubernetes deployments — I build full-stack
          systems that actually ship.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <GlowButton href="#projects" variant="solid">
            View Projects
          </GlowButton>
          <GlowButton href="#contact" variant="ghost">
            Contact Me
          </GlowButton>
        </motion.div>

        <motion.div variants={item} className="mt-10">
          <TerminalLine />
        </motion.div>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-core-bright" />
        </div>
      </motion.div>
    </section>
  );
}
