"use client";

import dynamic from "next/dynamic";

import { HeavyEffect } from "./heavy-effect";

const LottiePlayer = dynamic(() => import("lottie-react").then((m) => m.LottieSvg), {
  ssr: false,
});

/** Minimal vector Lottie JSON: cheerful bouncing star/sparkle burst (~1.5 KB). */
const SPARKLE_LOTTIE = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 120,
  h: 120,
  nm: "PlayfulSparkle",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Star",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [18] },
            { t: 30, s: [18], e: [0] },
            { t: 60, s: [0] },
          ],
        },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [92, 92, 100], e: [108, 108, 100] },
            { t: 30, s: [108, 108, 100], e: [92, 92, 100] },
            { t: 60, s: [92, 92, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "sh",
          d: 1,
          ks: {
            a: 0,
            k: {
              i: Array(10).fill([0, 0]),
              o: Array(10).fill([0, 0]),
              v: [
                [0, -42],
                [11, -17],
                [38, -14],
                [17, 5],
                [23, 32],
                [0, 18],
                [-23, 32],
                [-17, 5],
                [-38, -14],
                [-11, -17],
              ],
              c: true,
            },
          },
          nm: "StarShape",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.98, 0.72, 0.15, 1] },
          o: { a: 0, k: 100 },
          r: 1,
          nm: "Fill",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.91, 0.32, 0.18, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 5 },
          lc: 2,
          lj: 2,
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

function StaticStarPoster({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M60 18 L71 43 L98 46 L77 65 L83 92 L60 78 L37 92 L43 65 L22 46 L49 43 Z"
        fill="#fab826"
        stroke="#e8522e"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Playful Lottie badge wrapped in <HeavyEffect>:
 * renders a crisp static SVG star immediately and upgrades to Lottie when active.
 */
export function LottieBadge({
  className = "size-12",
  loop = true,
}: {
  className?: string;
  loop?: boolean;
}) {
  return (
    <HeavyEffect
      className={className}
      fallback={<StaticStarPoster className="size-full" />}
    >
      <LottiePlayer
        src={SPARKLE_LOTTIE}
        autoplay
        loop={loop}
        className="size-full"
        aria-hidden="true"
      />
    </HeavyEffect>
  );
}
