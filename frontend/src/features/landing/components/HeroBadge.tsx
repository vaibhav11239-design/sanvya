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
        y: -25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        delay: 0.5,
      }}
      className="
        flex
        flex-wrap
        items-center
        justify-center
        gap-3
      "
    >
      {badges.map((badge) => (
        <div
          key={badge.label}
          className="
            rounded-full
            border
            border-cyan-400/20
            bg-white/[0.04]
            px-5
            py-2.5
            backdrop-blur-2xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-cyan-300/40
            hover:bg-cyan-400/10
            hover:shadow-[0_0_25px_rgba(34,211,238,0.18)]
          "
        >
          <span
            className="
              flex
              items-center
              gap-2
              text-sm
              font-medium
              text-cyan-200
              sm:text-[15px]
            "
          >
            <span className="text-base">{badge.icon}</span>
            {badge.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}