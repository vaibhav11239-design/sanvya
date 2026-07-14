"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "50K+", label: "Anonymous Chats" },
  { number: "10K+", label: "Verified Users" },
  { number: "98%", label: "Meaningful Matches" },
  { number: "24/7", label: "Privacy Protection" },
];

export default function Stats() {
  return (
    <section className="relative py-32">

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">

        {stats.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: i * 0.15,
            }}
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/[0.04]
              p-8
              text-center
              backdrop-blur-xl
            "
          >
            <h2 className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-5xl font-black text-transparent">
              {item.number}
            </h2>

            <p className="mt-3 text-slate-400">
              {item.label}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}