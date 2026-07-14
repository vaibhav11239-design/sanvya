"use client";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Anonymous",
    text: "No likes. No followers. No fake identities. Just genuine conversations.",
    icon: "◉",
  },
  {
    title: "Meaningful",
    text: "Every interaction is built around trust, curiosity and real human emotions.",
    icon: "✦",
  },
  {
    title: "Nearby",
    text: "Discover people around you without exposing your personal identity.",
    icon: "◎",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            Why SĀNVYA
          </span>

          <h2 className="mt-8 text-5xl font-bold text-white">
            Real conversations.
            <br />
            No social pressure.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-400">
            SĀNVYA removes followers, likes and appearances from the
            equation so conversations become more authentic.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {cards.map((card, index) => (

            <motion.div
              key={card.title}
              initial={{
                opacity: 0,
                y: 70,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * .2,
                duration: .8,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-10
                backdrop-blur-xl
                transition-all
              "
            >
              <div className="mb-8 text-4xl">
                {card.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white">
                {card.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                {card.text}
              </p>
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}