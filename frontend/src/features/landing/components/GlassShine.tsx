"use client";

import { motion } from "framer-motion";

export default function GlassShine() {
  return (
    <>
      {/* Main sweeping shine */}
      <motion.div
        initial={{ left: "-40%" }}
        animate={{ left: "140%" }}
        transition={{
          duration: 3.8,
          ease: "linear",
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="
          pointer-events-none
          absolute
          top-0
          h-full
          w-56
          -skew-x-12
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          blur-md
        "
      />

      {/* Soft ambient glow */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_60%)]
        "
      />

      {/* Bottom glow */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          h-44
          w-[70%]
          -translate-x-1/2
          rounded-full
          bg-cyan-400/10
          blur-3xl
        "
      />
        </>
  );
}