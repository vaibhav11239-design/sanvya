"use client";

import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <>

      {/* Base */}

      <div className="absolute inset-0 -z-20 bg-[#030712]" />

      {/* Main Cyan Glow */}

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-1/2
          top-1/2
          -z-10
          h-[900px]
          w-[900px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-500/8
          blur-[220px]
        "
      />

      {/* Top Right */}

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 25, 0],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -right-40
          -top-40
          -z-10
          h-[650px]
          w-[650px]
          rounded-full
          bg-blue-500/10
          blur-[190px]
        "
      />

      {/* Bottom Left */}

      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, -20, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -bottom-44
          -left-40
          -z-10
          h-[650px]
          w-[650px]
          rounded-full
          bg-violet-500/10
          blur-[190px]
        "
      />

      {/* Soft Top Gradient */}

      <div
        className="
          absolute
          inset-0
          -z-10
          bg-gradient-to-b
          from-cyan-500/5
          via-transparent
          to-transparent
        "
      />

      {/* Light Grid */}

      <div
        className="
          absolute
          inset-0
          -z-10
          opacity-[0.025]
          [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
          [background-size:48px_48px]
        "
      />

      {/* Radial Fade */}

      <div
        className="
          absolute
          inset-0
          -z-10
          bg-[radial-gradient(circle_at_center,transparent_22%,#030712_90%)]
        "
      />

      {/* Floating Accent */}

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[12%]
          top-[14%]
          h-44
          w-44
          rounded-full
          bg-cyan-400/10
          blur-[90px]
        "
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[12%]
          bottom-[10%]
          h-52
          w-52
          rounded-full
          bg-sky-500/10
          blur-[100px]
        "
      />

      <motion.div
        animate={{
          x: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[25%]
          top-[34%]
          h-36
          w-36
          rounded-full
          bg-violet-500/10
          blur-[80px]
        "
      />

      {/* Top Highlight */}

      <div
        className="
          absolute
          left-0
          right-0
          top-0
          h-64
          bg-gradient-to-b
          from-white/[0.04]
          to-transparent
        "
      />

      {/* Bottom Fade */}

      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          h-44
          bg-gradient-to-t
          from-black/45
          to-transparent
        "
      />

    </>
  );
}