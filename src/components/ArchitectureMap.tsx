"use client";

import { useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@/hooks/useGSAP";
import { archEdges, archNodes } from "@/data/architecture";
import SectionHeader from "@/components/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const VIEW_W = 1000;
const VIEW_H = 520;

/**
 * Interactive infrastructure diagram. Edges are drawn with two stacked paths:
 * a faint static track and a bright dash that animates along it (the "pulse"),
 * giving the sense of live signals routing user → gateway → runtime → tools.
 */
export default function ArchitectureMap() {
  const root = useRef<HTMLDivElement>(null);

  const nodeById = useMemo(
    () => Object.fromEntries(archNodes.map((n) => [n.id, n])),
    []
  );

  // Build slightly curved paths between nodes for an organic routed look.
  const paths = useMemo(
    () =>
      archEdges.map((e) => {
        const a = nodeById[e.from];
        const b = nodeById[e.to];
        const mx = (a.x + b.x) / 2;
        const d = `M ${a.x} ${a.y} Q ${mx} ${a.y} ${mx} ${(a.y + b.y) / 2} T ${b.x} ${b.y}`;
        return { id: `${e.from}-${e.to}`, d };
      }),
    [nodeById]
  );

  useGSAP(
    (reduced) => {
      if (!root.current) return;

      const reveal = gsap.utils.toArray<HTMLElement>(".arch-node");
      if (reduced) {
        gsap.set(reveal, { opacity: 1, scale: 1 });
        return;
      }

      gsap.fromTo(
        reveal,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        }
      );

      // Draw each track in, then loop a pulse dash along it.
      const tracks = gsap.utils.toArray<SVGPathElement>(".arch-track");
      tracks.forEach((track, i) => {
        const len = track.getTotalLength();
        gsap.set(track, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(track, {
          strokeDashoffset: 0,
          duration: 1,
          delay: i * 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
      });

      const pulses = gsap.utils.toArray<SVGPathElement>(".arch-pulse");
      pulses.forEach((pulse, i) => {
        const len = pulse.getTotalLength();
        gsap.set(pulse, { strokeDasharray: `${len * 0.12} ${len}` });
        gsap.fromTo(
          pulse,
          { strokeDashoffset: len },
          {
            strokeDashoffset: -len * 0.12,
            duration: 2.4,
            ease: "none",
            repeat: -1,
            delay: i * 0.35,
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="architecture" ref={root} className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeader
          eyebrow="System map"
          title="How a request finds its runtime"
          description="From a single user action to the right assistant runtime — every hop is mapped, secured and observable."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-2 backdrop-blur-sm sm:p-4">
          <div className="relative overflow-x-auto">
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="h-auto w-full min-w-[760px]"
              role="img"
              aria-label="Infrastructure diagram: User to Discord or Web UI to Erxes AI Assistant Gateway to Tenant Mapping to OpenClaw Runtime to Skills, Plugins and Tools"
            >
              <defs>
                <linearGradient id="pulseGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00FF40" stopOpacity="0" />
                  <stop offset="50%" stopColor="#66FF66" stopOpacity="1" />
                  <stop offset="100%" stopColor="#00FF40" stopOpacity="0" />
                </linearGradient>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* edges: faint track + animated pulse */}
              {paths.map((p) => (
                <g key={p.id}>
                  <path
                    className="arch-track"
                    d={p.d}
                    fill="none"
                    stroke="rgba(0,255,64,0.18)"
                    strokeWidth={1.5}
                  />
                  <path
                    className="arch-pulse"
                    d={p.d}
                    fill="none"
                    stroke="url(#pulseGrad)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                </g>
              ))}

              {/* nodes */}
              {archNodes.map((n) => {
                const isHub = n.id === "gateway";
                const w = isHub ? 180 : 150;
                const h = 54;
                return (
                  <g
                    key={n.id}
                    className="arch-node"
                    transform={`translate(${n.x - w / 2}, ${n.y - h / 2})`}
                  >
                    <rect
                      width={w}
                      height={h}
                      rx={12}
                      fill={isHub ? "rgba(0,255,64,0.10)" : "rgba(10,10,10,0.9)"}
                      stroke={
                        isHub ? "rgba(0,255,64,0.6)" : "rgba(0,255,64,0.25)"
                      }
                      strokeWidth={isHub ? 1.5 : 1}
                      filter={isHub ? "url(#glow)" : undefined}
                    />
                    <circle
                      cx={16}
                      cy={h / 2}
                      r={4}
                      fill="#00FF40"
                      filter="url(#glow)"
                    />
                    <text
                      x={30}
                      y={h / 2 - 4}
                      fill="#ffffff"
                      fontSize={14}
                      fontWeight={600}
                      fontFamily="ui-sans-serif, system-ui"
                    >
                      {n.label}
                    </text>
                    <text
                      x={30}
                      y={h / 2 + 13}
                      fill="rgba(144,238,144,0.55)"
                      fontSize={10}
                      fontFamily="ui-monospace, monospace"
                      letterSpacing={1}
                    >
                      {n.sub.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-xs text-sage-200/40">
          user → discord / web ui → gateway → tenant mapping → openclaw runtime →
          skills · plugins · tools
        </p>
      </div>
    </section>
  );
}
