"use client";

import { Shield, MessageCircleMore, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Shield,
    title: "Privacy First",
    desc: "No personal details shared unless you choose.",
  },
  {
    icon: MessageCircleMore,
    title: "Anonymous Chat",
    desc: "Meaningful conversations without judgement.",
  },
  {
    icon: Sparkles,
    title: "AI Matchmaking",
    desc: "Find the right people through intelligent matching.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-8 py-32"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center text-5xl font-black"
      >
        Why SĀNVYA?
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-3">
        {features.map((feature, i) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.05]
                p-10
                backdrop-blur-xl
                transition-all
              "
            >
              <Icon
                size={44}
                className="mb-6 text-cyan-300"
              />

              <h3 className="mb-3 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}