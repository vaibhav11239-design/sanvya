"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function MouseGlow() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

 const x = useSpring(mouseX, {
    stiffness: 900,
    damping: 60,
    mass: 0.05,
    });

    const y = useSpring(mouseY, {
    stiffness: 900,
    damping: 60,
    mass: 0.05,
    });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 75);
      mouseY.set(e.clientY - 75);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-0
        h-[150px]
        w-[150px]
        rounded-full
        bg-cyan-400/20
        blur-[60px]
      "
    />
  );
}