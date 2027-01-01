"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function InteractiveAmbientBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const moveX = gsap.quickTo(glow, "x", {
        duration: 0.75,
        ease: "power3.out",
      });
      const moveY = gsap.quickTo(glow, "y", {
        duration: 0.75,
        ease: "power3.out",
      });

      const handlePointerMove = (event: PointerEvent) => {
        moveX(event.clientX - 240);
        moveY(event.clientY - 240);
      };

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle clinical dot matrix */}
      <div className="absolute inset-0 bg-[radial-gradient(color-mix(in_oklch,var(--foreground)_10%,transparent)_1px,transparent_1px)] bg-size-[28px_28px] opacity-35 dark:opacity-25" />

      {/* Mouse-reactive soft teal aura */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_22%,transparent)_0%,transparent_70%)] blur-3xl will-change-transform"
        style={{ transform: "translate3d(20vw, 10vh, 0)" }}
      />
    </div>
  );
}
