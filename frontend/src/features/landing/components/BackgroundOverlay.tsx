"use client";

import { motion } from "framer-motion";
import { useIntro } from "./IntroContext";

export default function BackgroundOverlay() {
  const { stage } = useIntro();

  return (
    <motion.div
      animate={{
        opacity:
          stage === "loading"
            ? 1
            : stage === "words"
            ? 0.45
            : 0,
      }}
      transition={{
        duration: 1,
      }}
      className="
        pointer-events-none
        fixed
        inset-0
        z-[3]
        bg-[#09090B]
      "
    />
  );
}