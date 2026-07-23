"use client";

import { motion } from "framer-motion";

export default function HeroBadge() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.6,
        duration: 0.7,
      }}
      className="flex justify-center"
    >
      <div
        className="
          inline-flex
          flex-wrap
          items-center
          justify-center
          gap-2
          rounded-full
          border
          border-cyan-400/20
          bg-cyan-400/10
          px-4
          py-3
          text-center
          text-xs
          font-medium
          tracking-wide
          text-cyan-300
          backdrop-blur-xl
          sm:px-6
          sm:text-sm
        "
      >
        <span>🏢 Infosys Mysore Campus</span>

        <span className="hidden sm:inline text-cyan-500">•</span>

        <span>👥 Nearby Infoscions</span>

        <span className="hidden sm:inline text-cyan-500">•</span>

        <span>🔒 Private & Secure</span>
      </div>
    </motion.div>
  );
}