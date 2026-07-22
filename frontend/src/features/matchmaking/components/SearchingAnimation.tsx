"use client";

import { useMemo } from "react";

export default function SearchingAnimation() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        angle: (360 / 18) * i,
        delay: i * 0.15,
        duration: 6 + (i % 4),
      })),
    []
  );

  return (
    <div className="relative flex h-72 w-72 items-center justify-center">

      <div className="absolute h-52 w-52 animate-ping rounded-full bg-cyan-400/10" />

      <div className="absolute h-36 w-36 rounded-full border border-cyan-400/20" />

      <div className="absolute h-24 w-24 rounded-full border border-cyan-300/50" />

      <div className="absolute h-5 w-5 rounded-full bg-cyan-300 shadow-[0_0_40px_rgba(34,211,238,.8)]" />

      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute h-full w-full animate-spin"
          style={{
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          <div
            style={{
              transform: `rotate(${particle.angle}deg) translateY(-132px)`,
              transformOrigin: "center",
            }}
            className="flex justify-center"
          >
            <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,.9)]" />
          </div>
        </div>
      ))}

    </div>
  );
}