"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * A floating green node network rendered with plain Three.js.
 *
 * Why plain Three.js (not R3F): a single self-contained WebGL scene with a
 * hand-tuned RAF loop keeps the bundle lean, sidesteps reconciler/SSR concerns,
 * and lets us pause rendering when the tab/section is offscreen.
 *
 * Behaviour:
 *  - ~90 nodes scattered in a slab; near-neighbours linked with additive lines.
 *  - Slow autorotation + subtle mouse parallax on the camera.
 *  - Reduced-motion: a single static frame is drawn, no animation loop.
 */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030303, 0.05);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 16);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    mount.appendChild(renderer.domElement);

    // --- Build the node cloud ---------------------------------------------
    const NODE_COUNT = 90;
    const SPREAD_X = 22;
    const SPREAD_Y = 12;
    const SPREAD_Z = 10;
    const positions: THREE.Vector3[] = [];

    // Deterministic pseudo-random so the layout is stable across renders.
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    for (let i = 0; i < NODE_COUNT; i++) {
      positions.push(
        new THREE.Vector3(
          (rand() - 0.5) * SPREAD_X,
          (rand() - 0.5) * SPREAD_Y,
          (rand() - 0.5) * SPREAD_Z
        )
      );
    }

    // Glow sprite texture for the node points.
    const makeGlowTexture = () => {
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      grad.addColorStop(0, "rgba(120,255,160,1)");
      grad.addColorStop(0.25, "rgba(0,255,64,0.85)");
      grad.addColorStop(1, "rgba(0,255,64,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      return new THREE.CanvasTexture(canvas);
    };

    const pointsGeo = new THREE.BufferGeometry().setFromPoints(positions);
    const pointsMat = new THREE.PointsMaterial({
      size: 0.9,
      map: makeGlowTexture(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0x00ff40,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);

    // --- Link near neighbours with additive lines -------------------------
    const linkPositions: number[] = [];
    const MAX_DIST = 6.2;
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (positions[i].distanceTo(positions[j]) < MAX_DIST) {
          linkPositions.push(
            positions[i].x,
            positions[i].y,
            positions[i].z,
            positions[j].x,
            positions[j].y,
            positions[j].z
          );
        }
      }
    }
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linkPositions, 3)
    );
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x008000,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(linesGeo, linesMat);

    const group = new THREE.Group();
    group.add(points);
    group.add(lines);
    scene.add(group);

    // --- Interaction + animation ------------------------------------------
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    const renderFrame = () => renderer.render(scene, camera);

    let raf = 0;
    let running = true;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!running) return;
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y = t * 0.06;
      group.rotation.x = Math.sin(t * 0.18) * 0.08;

      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      camera.position.x = pointer.x * 2.4;
      camera.position.y = -pointer.y * 1.6;
      camera.lookAt(0, 0, 0);

      // Gentle breathing on the link opacity for a "live signal" feel.
      linesMat.opacity = 0.16 + (Math.sin(t * 0.8) + 1) * 0.06;

      renderFrame();
    };

    // Pause rendering when the hero scrolls out of view to save GPU.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting && !running) {
          running = true;
          animate();
        } else if (!entry.isIntersecting) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(mount);

    if (reduced) {
      camera.position.set(2, 1, 16);
      camera.lookAt(0, 0, 0);
      renderFrame();
    } else {
      animate();
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      pointsGeo.dispose();
      linesGeo.dispose();
      pointsMat.map?.dispose();
      pointsMat.dispose();
      linesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" />;
}
