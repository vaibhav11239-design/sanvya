"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.25, 1, 0.25],
      }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        absolute
        bottom-10
        left-1/2
        z-30
        flex
        -translate-x-1/2
        flex-col
        items-center
        gap-5
        pointer-events-none
      "
    >
      <span
        className="
          hidden
          text-[11px]
          font-semibold
          uppercase
          tracking-[0.55em]
          text-cyan-300/70
          md:block
        "
      >
        Scroll Down
      </span>

      <div
        className="
          relative
          flex
          h-20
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
            duration: 1.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            h-8
            w-full
            rounded-full
            bg-gradient-to-b
            from-cyan-200
            via-cyan-300
            to-transparent
            shadow-[0_0_24px_rgba(34,211,238,.8)]
          "
        />
      </div>

      <motion.div
        animate={{
          y: [0, 7, 0],
        }}
        transition={{
          duration: 1.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          h-3
          w-3
          rounded-full
          bg-cyan-300
          shadow-[0_0_28px_rgba(34,211,238,.9)]
        "
      />
    </motion.div>
  );
}