"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@/hooks/useGSAP";

gsap.registerPlugin(ScrollTrigger);

const LINE = "I don’t only build websites.";
const EMPHASIS = ["deploy", "connect", "route", "automate", "scale"];

/**
 * Dramatic word-by-word reveal. Each word fades/lifts in on scrub as the
 * statement scrolls through the viewport. Reduced-motion shows it all at once.
 */
export default function Philosophy() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (reduced) => {
      if (!root.current) return;
      const words = gsap.utils.toArray<HTMLElement>(".phil-word");
      if (reduced) {
        gsap.set(words, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(words, { opacity: 0.12, y: 0 });
      gsap.to(words, {
        opacity: 1,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.8,
        },
      });
    },
    { scope: root }
  );

  const tail =
    "I build systems that deploy, connect, route, automate, and scale.";

  return (
    <section ref={root} className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-core-bright/70">
          Philosophy
        </p>

        <h2 className="mt-8 text-balance text-3xl font-semibold leading-[1.25] tracking-tight text-white sm:text-5xl">
          <span className="block">
            {LINE.split(" ").map((w, i) => (
              <span key={i} className="phil-word mr-[0.25em] inline-block">
                {w}
              </span>
            ))}
          </span>
          <span className="mt-3 block text-sage-200/60">
            {tail.split(" ").map((w, i) => {
              const clean = w.replace(/[.,]/g, "");
              const isEmphasis = EMPHASIS.includes(clean);
              return (
                <span
                  key={i}
                  className={`phil-word mr-[0.25em] inline-block ${
                    isEmphasis
                      ? "bg-gradient-to-r from-neon-soft to-core-bright bg-clip-text font-semibold text-transparent"
                      : ""
                  }`}
                >
                  {w}
                </span>
              );
            })}
          </span>
        </h2>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-core-bright/5 blur-[140px]" />
    </section>
  );
}
