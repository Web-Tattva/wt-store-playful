"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

type NetworkInformation = { saveData?: boolean };

/**
 * Gates heavy client-side effects (Lottie, video, 3D, scroll scrub):
 * - Always renders `fallback` on the server and initially on the client (zero CLS, fast LCP).
 * - Only mounts `children` when near the viewport AND `features.lite` is false,
 *   `prefers-reduced-motion` is off, and `navigator.connection.saveData` is off.
 */
export function HeavyEffect({
  fallback,
  children,
  className,
}: {
  fallback: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const { lite } = useMotionSettings();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (lite || reduceMotion) return;
    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (conn?.saveData) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [lite, reduceMotion]);

  return (
    <div ref={ref} className={className}>
      {active ? children : fallback}
    </div>
  );
}
