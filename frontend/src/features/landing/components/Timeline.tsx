"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Join SĀNVYA",
    text: "Enter your basic details and become part of the Infoscions community in just a few seconds.",
    icon: "🚀",
  },
  {
    number: "02",
    title: "Find Nearby Infoscions",
    text: "Discover fellow batchmates around the Infosys campus while keeping your identity private.",
    icon: "📍",
  },
  {
    number: "03",
    title: "Connect & Converse",
    text: "Start meaningful anonymous conversations, make friends, build study groups and grow your network.",
    icon: "💬",
  },
  {
    number: "04",
    title: "Reveal When Ready",
    text: "Reveal your identity only when both of you feel comfortable. Your privacy always stays in your hands.",
    icon: "🤝",
  },
];

export default function Timeline() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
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
          transition={{
            duration: 0.8,
          }}
          className="text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              border
              border-cyan-400/30
              bg-cyan-400/10
              px-5
              py-2
              text-sm
              font-medium
              text-cyan-300
            "
          >
            How It Works
          </span>

          <h2
            className="
              mt-8
              text-4xl
              font-black
              text-white
              sm:text-5xl
              lg:text-6xl
            "
          >
            Your Journey as an
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent">
              Infoscion
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-base
              leading-8
              text-slate-400
              sm:text-lg
            "
          >
            From discovering nearby batchmates to building lifelong
            friendships, SĀNVYA makes every interaction inside the Infosys
            campus effortless and memorable.
          </p>
        </motion.div>

        <div className="relative mt-20">
          {/* Desktop Timeline Line */}

          <div
            className="
              absolute
              left-1/2
              hidden
              h-full
              w-[2px]
              -translate-x-1/2
              bg-gradient-to-b
              from-cyan-400
              via-cyan-300/40
              to-transparent
              lg:block
            "
          />

          <div className="space-y-12 lg:space-y-20">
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
                  duration: 0.8,
                }}
                className={`
                  flex
                  items-center
                  ${
                    index % 2 === 0
                      ? "lg:flex-row"
                      : "lg:flex-row-reverse"
                  }
                `}
              >
                {/* Card */}

                <div className="w-full lg:w-1/2">
                  <div
                    className="
                      group
                      relative
                      overflow-hidden
                      rounded-[2rem]
                      border
                      border-white/10
                      bg-white/5
                      p-8
                      backdrop-blur-2xl
                      transition-all
                      duration-500
                      hover:-translate-y-2
                      hover:border-cyan-400/40
                      hover:shadow-[0_0_40px_rgba(34,211,238,.18)]
                    "
                  >
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-br
                        from-cyan-400/5
                        via-transparent
                        to-violet-400/5
                        opacity-0
                        transition-opacity
                        duration-500
                        group-hover:opacity-100
                      "
                    />

                    <div className="relative z-10">
                      <div className="flex items-center gap-4">
                        <div
                          className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-2xl
                            border
                            border-cyan-400/20
                            bg-cyan-400/10
                            text-2xl
                          "
                        >
                          {step.icon}
                        </div>

                        <div>
                          <p className="text-sm tracking-[0.3em] text-cyan-300">
                            STEP {step.number}
                          </p>

                          <h3 className="mt-2 text-2xl font-bold text-white">
                            {step.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-6 leading-8 text-slate-400">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center Dot */}

                <div className="hidden justify-center lg:flex lg:w-20">
                  <div
                    className="
                      h-6
                      w-6
                      rounded-full
                      border-4
                      border-cyan-300
                      bg-[#09090B]
                      shadow-[0_0_20px_rgba(34,211,238,.45)]
                    "
                  />
                </div>

                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}