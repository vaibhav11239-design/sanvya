"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Join SĀNVYA",
    text: "Create your profile in seconds and become part of the exclusive Infoscions community.",
    icon: "🚀",
  },
  {
    number: "02",
    title: "Discover People",
    text: "Find nearby batchmates based on your campus location while staying completely anonymous.",
    icon: "📍",
  },
  {
    number: "03",
    title: "Start Conversations",
    text: "Build friendships, coding circles, study groups and meaningful campus connections.",
    icon: "💬",
  },
  {
    number: "04",
    title: "Reveal When Ready",
    text: "Reveal your identity only when both people are comfortable. Your privacy always comes first.",
    icon: "🤝",
  },
];

export default function Timeline() {
  return (
    <section
      id="features"
      className="
        relative
        overflow-hidden
        px-5
        py-36
        sm:px-8
        lg:px-12
      "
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
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-center"
        >
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-6
              py-2
              text-sm
              font-medium
              text-cyan-300
              backdrop-blur-xl
            "
          >
            How It Works
          </span>

          <h2
            className="
              mt-10
              text-4xl
              font-black
              leading-tight
              text-white
              sm:text-5xl
              lg:text-6xl
            "
          >
            Your Journey

            <br />

            <span
              className="
                bg-gradient-to-r
                from-cyan-300
                via-white
                to-violet-300
                bg-clip-text
                text-transparent
              "
            >
              Starts Here
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-10
              max-w-2xl
              text-lg
              leading-9
              text-slate-400
            "
          >
            Four simple steps are all it takes to discover nearby
            Infoscions, build meaningful friendships and make your
            Infosys experience unforgettable.
          </p>
        </motion.div>

        <div className="relative mt-32">

          {/* Timeline Line */}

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
              from-cyan-300
              via-cyan-300/40
              to-transparent
              lg:block
            "
          />

          <div className="space-y-24">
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
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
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
              <div className="w-full lg:w-[calc(50%-52px)]">
                <div
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-[36px]
                    border
                    border-white/10
                    bg-white/[0.04]
                    p-10
                    backdrop-blur-3xl
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:border-cyan-300/30
                    hover:shadow-[0_0_70px_rgba(34,211,238,0.18)]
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
                    <div className="flex items-center gap-6">
                      <div
                        className="
                          flex
                          h-20
                          w-20
                          items-center
                          justify-center
                          rounded-3xl
                          border
                          border-cyan-400/20
                          bg-cyan-400/10
                          text-4xl
                        "
                      >
                        {step.icon}
                      </div>

                      <div>
                        <p
                          className="
                            text-sm
                            font-medium
                            tracking-[0.35em]
                            text-cyan-300
                          "
                        >
                          STEP {step.number}
                        </p>

                        <h3
                          className="
                            mt-3
                            text-3xl
                            font-bold
                            text-white
                          "
                        >
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <p
                      className="
                        mt-8
                        text-lg
                        leading-9
                        text-slate-400
                      "
                    >
                      {step.text}
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex lg:w-24 justify-center">
                <div
                  className="
                    relative
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    border-[5px]
                    border-cyan-300
                    bg-[#09090B]
                    shadow-[0_0_30px_rgba(34,211,238,0.45)]
                  "
                >
                  <div className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                </div>
              </div>

              <div className="hidden lg:block lg:w-[calc(50%-52px)]" />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
          delay: 0.2,
        }}
        className="
          mt-32
          overflow-hidden
          rounded-[44px]
          border
          border-white/10
          bg-gradient-to-r
          from-cyan-500/10
          via-white/[0.04]
          to-violet-500/10
          p-10
          backdrop-blur-3xl
          sm:p-14
          lg:p-16
        "
      >
                  <div
            className="
              flex
              flex-col
              items-center
              justify-between
              gap-12
              lg:flex-row
            "
          >
            <div className="max-w-2xl">
              <p
                className="
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.35em]
                  text-cyan-300
                "
              >
                Ready to Begin?
              </p>

              <h3
                className="
                  mt-5
                  text-3xl
                  font-black
                  leading-tight
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Meet Your Future

                <span
                  className="
                    bg-gradient-to-r
                    from-cyan-300
                    via-white
                    to-violet-300
                    bg-clip-text
                    text-transparent
                  "
                >
                  {" "}
                  Infoscions
                </span>
              </h3>

              <p
                className="
                  mt-8
                  max-w-xl
                  text-lg
                  leading-9
                  text-slate-300
                "
              >
                Discover meaningful friendships, build your campus
                network, collaborate during training, and experience
                Infosys in a completely new way with

                <span className="font-semibold text-cyan-300">
                  {" "}
                  SĀNVYA
                </span>.
              </p>
            </div>

            <div
              className="
                grid
                w-full
                max-w-lg
                grid-cols-2
                gap-6
              "
            >
              {[
                ["🔒", "Private"],
                ["📍", "Nearby"],
                ["🤝", "Trusted"],
                ["⚡", "Instant"],
              ].map(([icon, text]) => (
                <div
                  key={text}
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.05]
                    p-7
                    text-center
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-cyan-300/25
                  "
                >
                  <div className="text-4xl">
                    {icon}
                  </div>

                  <p
                    className="
                      mt-4
                      text-base
                      font-semibold
                      text-white
                    "
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}