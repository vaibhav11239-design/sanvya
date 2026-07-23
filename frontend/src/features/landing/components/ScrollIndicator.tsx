"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.4, 1, 0.4],
        y: [0, 10, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        absolute
        bottom-6
        left-1/2
        z-20
        flex
        -translate-x-1/2
        flex-col
        items-center
        gap-3
      "
    >
      <span
        className="
          text-xs
          font-medium
          uppercase
          tracking-[0.35em]
          text-cyan-300/80
          hidden
          sm:block
        "
      >
        Scroll Down
      </span>

      <div
        className="
          relative
          flex
          h-14
          w-8
          justify-center
          rounded-full
          border
          border-cyan-300/30
          bg-white/5
          backdrop-blur-xl
          shadow-[0_0_20px_rgba(34,211,238,.15)]
        "
      >
        <motion.div
          animate={{
            y: [6, 28, 6],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            mt-1
            h-3
            w-3
            rounded-full
            bg-cyan-300
            shadow-[0_0_15px_rgba(34,211,238,.8)]
          "
        />

        <motion.div
          animate={{
            opacity: [0.25, 0.7, 0.25],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="
            absolute
            inset-0
            rounded-full
            border
            border-cyan-300/20
          "
        />
      </div>
    </motion.div>
  );
}