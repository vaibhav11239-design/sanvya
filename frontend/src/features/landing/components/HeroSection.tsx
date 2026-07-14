"use client";

import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

import GlassShine from "./GlassShine";
import ScrollIndicator from "./ScrollIndicator";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">

      <motion.div
        whileHover={{
          rotateX: 5,
          rotateY: -5,
          scale: 1.02,
        }}
        transition={{ duration: 0.3 }}
        style={{ perspective: 1200 }}
      >
        <Card className="relative w-full max-w-3xl overflow-hidden p-14 text-center">

          <GlassShine />

          <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-sm text-cyan-300">
            Anonymous • Secure • Meaningful
          </span>

          <h1 className="mt-4 bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-8xl font-black text-transparent">
            SĀNVYA
          </h1>

          <h2 className="mt-3 text-3xl font-bold text-white">
            Where Strangers Become Stories.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Meet people nearby through anonymous conversations designed
            around privacy, trust and meaningful human connection.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <Button>
              Get Started
            </Button>

            <button
              className="
                rounded-2xl
                border
                border-white/15
                px-8
                py-4
                text-white
                transition-all
                duration-300
                hover:bg-white/5
              "
            >
              Learn More
            </button>
          </div>

        </Card>
      </motion.div>

      <ScrollIndicator />

    </section>
  );
}