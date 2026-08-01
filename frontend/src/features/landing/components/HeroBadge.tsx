"use client";

import { motion } from "framer-motion";

const badges = [
  {
    icon: "🏢",
    label: "Infosys Mysore",
  },
  {
    icon: "👥",
    label: "Nearby Infoscions",
  },
  {
    icon: "🔒",
    label: "Anonymous First",
  },
];

export default function HeroBadge() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
        delay: 0.35,
      }}
      className="
        flex
        flex-wrap
        items-center
        justify-center
        gap-4
      "
    >
      {badges.map((badge) => (
        <motion.div
          key={badge.label}
          whileHover={{
            y: -5,
            scale: 1.03,
          }}
          transition={{
            duration: 0.25,
          }}
          className="
            group
            relative
            overflow-hidden
            rounded-full
            border
            border-white/10
            bg-white/[0.05]
            px-6
            py-3
            backdrop-blur-3xl
            transition-all
            duration-300
            hover:border-cyan-300/40
            hover:shadow-[0_0_35px_rgba(34,211,238,.18)]
          "
        >
          {/* Glow */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-cyan-400/0
              via-cyan-400/[0.08]
              to-violet-400/0
              opacity-0
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
          />

          <span
            className="
              relative
              flex
              items-center
              gap-3
              text-[15px]
              font-medium
              tracking-wide
              text-cyan-100
            "
          >
            <span className="text-xl">
              {badge.icon}
            </span>

            {badge.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}