"use client";

import { motion } from "framer-motion";

export default function Particles() {
  return (
    <>
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-cyan-300/40"
          initial={{
            x: Math.random() * 1800,
            y: Math.random() * 1000,
            opacity: Math.random() * 0.6 + 0.2,
          }}
          animate={{
            y: [null, -60],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}
    </>
  );
}