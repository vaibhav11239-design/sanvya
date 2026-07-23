"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.4, 1, 0.4],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        absolute
        bottom-8
        left-1/2
        z-20
        flex
        -translate-x-1/2
        flex-col
        items-center
        gap-4
      "
    >
      <span
        className="
          hidden
          text-[11px]
          font-medium
          uppercase
          tracking-[0.45em]
          text-cyan-300/80
          sm:block
        "
      >
        Scroll
      </span>

      <div
        className="
          relative
          flex
          h-16
          w-[2px]
          overflow-hidden
          rounded-full
          bg-white/10
        "
      >
        <motion.div
          animate={{
            y: ["-100%", "220%"],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            h-6
            w-full
            rounded-full
            bg-gradient-to-b
            from-cyan-200
            via-cyan-300
            to-transparent
            shadow-[0_0_18px_rgba(34,211,238,.7)]
          "
        />
      </div>

      <motion.div
        animate={{
          y: [0, 6, 0],
        }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          h-2.5
          w-2.5
          rounded-full
          bg-cyan-300
          shadow-[0_0_20px_rgba(34,211,238,.9)]
        "
      />
    </motion.div>
  );
}