"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { useAppFlow } from "@/providers/AppFlowProvider";

export default function Navbar() {

  const { navigate } = useAppFlow();

  return (
    <motion.header
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed left-0 right-0 top-0 z-50 flex justify-center pt-6"
    >
      <nav
        className="
          flex
          w-[92%]
          max-w-7xl
          items-center
          justify-between
          rounded-full
          border
          border-white/10
          bg-white/5
          px-8
          py-4
          backdrop-blur-xl
          shadow-[0_0_40px_rgba(255,255,255,.04)]
        "
      >
        <div className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-2xl font-bold tracking-wider text-transparent">
          SĀNVYA
        </div>

        <div className="hidden items-center gap-10 md:flex">
          {["Home", "About", "Features", "Safety"].map((item) => (
            <a
              key={item}
              href="#"
              className="
                text-sm
                text-slate-300
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:text-cyan-300
              "
            >
              {item}
            </a>
          ))}
        </div>

        <Button
          className="px-6 py-3"
          onClick={() => navigate("details")}
        >
          Join Beta
        </Button>
      </nav>
    </motion.header>
  );
}