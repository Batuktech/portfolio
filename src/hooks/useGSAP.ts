"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";

type Setup = (reduced: boolean) => void;

/**
 * Minimal GSAP integration hook.
 *
 * Runs `setup` inside a gsap.context scoped to `opts.scope`, so every tween and
 * ScrollTrigger created there is reverted automatically on unmount (or HMR).
 * Passes the user's reduced-motion preference to the callback so animations can
 * be skipped cleanly. We read the media query synchronously here (rather than
 * via state) because the effect only needs the value once, at setup time.
 */
export function useGSAP(
  setup: Setup,
  opts: { scope: RefObject<HTMLElement | null> }
) {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => setup(reduced), opts.scope.current ?? undefined);
    return () => ctx.revert();
    // setup is treated as stable; callers define it inline per-render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
