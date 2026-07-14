"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      animate={{ y: [0, 12, 0] }}
      transition={{
        repeat: Infinity,
        duration: 1.5,
      }}
      className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
      "
    >
      <div className="flex h-14 w-8 justify-center rounded-full border border-white/20">
        <motion.div
          animate={{ y: [5, 25, 5] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-2 h-3 w-3 rounded-full bg-cyan-300"
        />
      </div>
    </motion.div>
  );
}