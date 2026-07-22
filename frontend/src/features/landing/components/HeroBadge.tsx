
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
        rounded-full
        border
        border-cyan-400/20
        bg-cyan-400/10
        px-5
        py-2
        text-sm
        tracking-wide
        text-cyan-300
        backdrop-blur-xl
        "
      >
        Anonymous • Nearby • Secure
      </div>
    </motion.div>
  );
}