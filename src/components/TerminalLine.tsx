"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PHRASES = [
  "routing tenants...",
  "provisioning agents...",
  "installing skills...",
  "scaling pods...",
  "cms → gateway → runtime → skills → cloud",
];

/**
 * A looping terminal typewriter. Types each phrase, holds, deletes, advances.
 * Reduced-motion users get the static phrases joined instead of animation.
 */
export default function TerminalLine() {
  const reduced = useReducedMotion();
  const [text, setText] = useState("");
  const [phrase, setPhrase] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const current = PHRASES[phrase];
    let delay = deleting ? 35 : 70;

    if (!deleting && text === current) {
      delay = 1300; // hold before deleting
    } else if (deleting && text === "") {
      setDeleting(false);
      setPhrase((p) => (p + 1) % PHRASES.length);
      delay = 280;
    }

    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else {
        setText((prev) =>
          deleting
            ? current.slice(0, prev.length - 1)
            : current.slice(0, prev.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, phrase, reduced]);

  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-2 font-mono text-xs text-neon-soft/90 backdrop-blur-md sm:text-sm">
      <span className="text-core-bright">$</span>
      {reduced ? (
        <span>routing tenants · provisioning agents · installing skills · scaling pods</span>
      ) : (
        <span>
          {text}
          <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-core-bright animate-blink-caret" />
        </span>
      )}
    </div>
  );
}
