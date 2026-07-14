"use client";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Join",
    text: "Create your anonymous presence in seconds.",
  },
  {
    number: "02",
    title: "Discover",
    text: "Nearby people appear without revealing identities.",
  },
  {
    number: "03",
    title: "Connect",
    text: "Start anonymous conversations driven by curiosity.",
  },
  {
    number: "04",
    title: "Reveal",
    text: "Reveal your identity only when both people truly trust each other.",
  },
];

export default function Timeline() {
  return (
    <section
      id="features"
      className="relative min-h-screen px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            Journey
          </span>

          <h2 className="mt-8 text-5xl font-bold">
            Four simple steps
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400">
            Designed to make every connection feel intentional instead of random.
          </p>
        </motion.div>

        <div className="relative mt-24">

          <div
            className="
              absolute
              left-1/2
              top-0
              hidden
              h-full
              w-px
              -translate-x-1/2
              bg-gradient-to-b
              from-cyan-400
              via-cyan-300/30
              to-transparent
              md:block
            "
          />

          <div className="space-y-20">

            {steps.map((step, index) => (

              <motion.div
                key={step.number}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -80 : 80,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: .8,
                }}
                className={`
                  flex
                  items-center
                  ${
                    index % 2 === 0
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }
                `}
              >

                <div className="w-full md:w-1/2">

                  <div
                    className="
                      rounded-3xl
                      border
                      border-white/10
                      bg-white/5
                      p-8
                      backdrop-blur-xl
                    "
                  >
                    <span className="text-sm tracking-[4px] text-cyan-300">
                      {step.number}
                    </span>

                    <h3 className="mt-4 text-3xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-400">
                      {step.text}
                    </p>
                  </div>

                </div>

                <div className="hidden justify-center md:flex md:w-12">

                  <div
                    className="
                      h-5
                      w-5
                      rounded-full
                      border-4
                      border-cyan-300
                      bg-[#09090B]
                    "
                  />

                </div>

                <div className="hidden md:block md:w-1/2" />

              </motion.div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}