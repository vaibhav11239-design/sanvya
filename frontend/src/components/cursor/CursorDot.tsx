"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CursorDot() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 1000,
    damping: 60,
  });

  const y = useSpring(mouseY, {
    stiffness: 1000,
    damping: 60,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 4);
      mouseY.set(e.clientY - 4);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      style={{ x, y }}
      className="
      pointer-events-none
      fixed
      left-0
      top-0
      z-[9999]
      h-[3px]
      w-[3px]
      rounded-full
      bg-cyan-300
      shadow-[0_0_20px_#22d3ee]
      "
    />
  );
}