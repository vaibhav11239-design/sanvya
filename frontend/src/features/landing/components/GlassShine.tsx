"use client";

import { motion } from "framer-motion";

export default function GlassShine() {
  return (
    <motion.div
      initial={{ left: "-35%" }}
      animate={{ left: "135%" }}
      transition={{
        duration: 2.8,
        ease: "linear",
        repeat: Infinity,
      }}
      className="
        absolute
        top-0
        h-full
        w-44
        -skew-x-12
        bg-gradient-to-r
        from-transparent
        via-white/25
        to-transparent
        blur-sm
        pointer-events-none
      "
    />
  );
}