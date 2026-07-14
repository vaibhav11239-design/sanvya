"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Alex",
    text: "I met someone I would never have approached in real life. The anonymity made the conversation genuine.",
  },
  {
    name: "Emma",
    text: "Finally a platform where people aren't judged by photos or followers.",
  },
  {
    name: "Ryan",
    text: "SĀNVYA feels calm, premium and surprisingly human. Every conversation feels intentional.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="safety"
      className="relative min-h-screen flex items-center px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            Community
          </span>

          <h2 className="mt-8 text-5xl font-bold">
            Conversations that matter
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400">
            Built for authentic human connections instead of endless scrolling.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {reviews.map((item, index) => (

            <motion.div
              key={item.name}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: .8,
                delay: index * .2,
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
                p-8
                backdrop-blur-xl
              "
            >

              <div className="mb-6 text-3xl text-cyan-300">
                ★★★★★
              </div>

              <p className="leading-8 text-slate-300">
                {item.text}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">

                <p className="font-semibold text-white">
                  {item.name}
                </p>

                <p className="text-sm text-slate-500">
                  SĀNVYA User
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}