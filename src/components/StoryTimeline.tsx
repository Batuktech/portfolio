"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@/hooks/useGSAP";
import { storySteps } from "@/data/story";
import SectionHeader from "@/components/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned, scroll-scrubbed timeline. The section pins while the user scrolls
 * through a virtual track; progress drives which layer is "active" — each step
 * lifts, brightens and its node fills as it becomes current.
 *
 * Reduced-motion: pinning/scrub is skipped and every step renders fully visible.
 */
export default function StoryTimeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (reduced) => {
      if (reduced || !root.current) return;

      const steps = gsap.utils.toArray<HTMLElement>(".story-step");
      const progressLine = root.current.querySelector<HTMLElement>(
        ".story-progress-fill"
      );

      // Start dimmed; the scrub timeline lights each step in turn.
      gsap.set(steps, { opacity: 0.18, y: 14 });
      gsap.set(steps[0], { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + steps.length * 420,
          pin: ".story-pin",
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      steps.forEach((step, i) => {
        if (i === 0) return;
        tl.to(steps[i - 1], { opacity: 0.18, y: -14, duration: 0.5 }, i);
        tl.to(step, { opacity: 1, y: 0, duration: 0.5 }, i);
      });

      if (progressLine) {
        tl.fromTo(
          progressLine,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", duration: steps.length },
          0
        );
      }
    },
    { scope: root }
  );

  return (
    <section id="story" ref={root} className="relative">
      <div className="story-pin relative flex min-h-[100svh] items-center overflow-hidden py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionHeader
            eyebrow="The build path"
            title="From code to cloud to AI agents"
            description="Every system I ship moves through the same six layers. Scroll to watch an idea become live infrastructure."
          />

          <div className="mt-12 grid gap-10 md:grid-cols-[auto_1fr]">
            {/* progress rail */}
            <div className="relative hidden w-px bg-white/10 md:block">
              <div className="story-progress-fill absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-neon-soft via-core-bright to-forest" />
            </div>

            <ol className="flex flex-col gap-5">
              {storySteps.map((step) => (
                <li
                  key={step.id}
                  className="story-step rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-sm text-core-bright/80">
                      {step.index}
                    </span>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage-200/60">
                        {step.layer}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold text-white sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-sage-200/70">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ambient glow */}
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-core-bright/5 blur-[120px]" />
      </div>
    </section>
  );
}
