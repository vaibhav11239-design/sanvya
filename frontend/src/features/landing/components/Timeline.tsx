"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Join SĀNVYA",
    text: "Create your profile in seconds and become part of an exclusive community built only for future Infoscions.",
    icon: "🚀",
  },
  {
    number: "02",
    title: "Discover Nearby",
    text: "Find people from your city, hostel, batch or training location while staying completely anonymous.",
    icon: "📍",
  },
  {
    number: "03",
    title: "Build Connections",
    text: "Start conversations, create study groups, discover roommates and make meaningful friendships.",
    icon: "💬",
  },
  {
    number: "04",
    title: "Reveal Yourself",
    text: "When you're comfortable, reveal your identity and continue your journey with trusted connections.",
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
        px-6
        py-36
        sm:px-8
        lg:px-12
      "
    >
      {/* Ambient Background */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            left-1/2
            top-0
            h-[520px]
            w-[520px]
            -translate-x-1/2
            rounded-full
            bg-cyan-400/10
            blur-[180px]
          "
        />

        <div
          className="
            absolute
            right-0
            top-1/3
            h-[320px]
            w-[320px]
            rounded-full
            bg-violet-500/10
            blur-[150px]
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-0
            h-[320px]
            w-[320px]
            rounded-full
            bg-emerald-400/10
            blur-[150px]
          "
        />

      </div>

      <div
  className="
    relative
    z-10
    mx-auto
    w-full
    max-w-[1180px]
  "
>

        {/* Header */}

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
            duration: .8,
          }}
          className="
            mx-auto
            flex
            max-w-4xl
            flex-col
            items-center
            text-center
          "
        >
          <span
            className="
              rounded-full
              border
              border-cyan-300/20
              bg-cyan-400/10
              px-6
              py-2.5
              text-sm
              font-semibold
              tracking-wide
              text-cyan-300
              backdrop-blur-xl
            "
          >
            HOW IT WORKS
          </span>

          <h2
            className="
              mt-10
              text-5xl
              font-black
              max-w-4xl
              mx-auto
              leading-tight
              text-white
              sm:text-6xl
              lg:text-7xl
            "
          >
            Four Steps To

            <span
              className="
                block
                bg-gradient-to-r
                from-cyan-300
                via-white
                to-violet-300
                bg-clip-text
                text-transparent
              "
            >
              Build Your Community
            </span>
          </h2>

          <p
            className="
              mt-10
              max-w-2xl
              text-lg
              leading-9
              text-slate-400
            "
          >
            Join SĀNVYA, discover nearby Infoscions,
            connect anonymously and create genuine
            friendships before your Infosys journey begins.
          </p>
        </motion.div>

        {/* Timeline */}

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
              from-cyan-300
              via-cyan-300/40
              to-transparent
              lg:block
            "
          />

          <div className="space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -70 : 70,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: .8,
                  delay: index * .15,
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
                <div className="w-full lg:w-[calc(50%-60px)]">
                                    <motion.div
                    whileHover={{
                      y: -10,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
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
                      hover:border-cyan-300/30
                      hover:bg-white/[0.05]
                      hover:shadow-[0_25px_70px_rgba(34,211,238,.15)]
                    "
                  >
                    {/* Hover Glow */}

                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-br
                        from-cyan-400/10
                        via-transparent
                        to-violet-400/10
                        opacity-0
                        transition-all
                        duration-500
                        group-hover:opacity-100
                      "
                    />

                    {/* Step Number */}

                    <div
                      className="
                        absolute
                        right-8
                        top-8
                        text-6xl
                        font-black
                        text-white/[0.05]
                        transition-all
                        duration-500
                        group-hover:scale-110
                        group-hover:text-cyan-300/[0.08]
                      "
                    >
                      {step.number}
                    </div>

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
                            border-cyan-300/20
                            bg-cyan-400/10
                            text-5xl
                            shadow-[0_0_35px_rgba(34,211,238,.15)]
                          "
                        >
                          {step.icon}
                        </div>

                        <div>

                          <p
                            className="
                              text-xs
                              font-semibold
                              uppercase
                              tracking-[0.35em]
                              text-cyan-300
                            "
                          >
                            Step {step.number}
                          </p>

                          <h3
                            className="
                              mt-2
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

                      <div
                        className="
                          mt-8
                          flex
                          flex-wrap
                          gap-3
                        "
                      >
                        <span
                          className="
                            rounded-full
                            border
                            border-white/10
                            bg-white/5
                            px-4
                            py-2
                            text-sm
                            text-slate-300
                          "
                        >
                          Secure
                        </span>

                        <span
                          className="
                            rounded-full
                            border
                            border-white/10
                            bg-white/5
                            px-4
                            py-2
                            text-sm
                            text-slate-300
                          "
                        >
                          Simple
                        </span>

                        <span
                          className="
                            rounded-full
                            border
                            border-white/10
                            bg-white/5
                            px-4
                            py-2
                            text-sm
                            text-slate-300
                          "
                        >
                          Community
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Node */}

                <div className="hidden lg:flex lg:w-[120px] justify-center">

                  <div
                    className="
                      relative
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      border-4
                      border-cyan-300
                      bg-[#09090B]
                      shadow-[0_0_40px_rgba(34,211,238,.45)]
                    "
                  >
                    <div
                      className="
                        h-3
                        w-3
                        rounded-full
                        bg-cyan-300
                      "
                    />

                    <div
                      className="
                        absolute
                        h-12
                        w-12
                        animate-ping
                        rounded-full
                        bg-cyan-300/20
                      "
                    />
                  </div>

                </div>

                <div className="hidden lg:block lg:w-[calc(50%-60px)]" />

              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}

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
            duration: .8,
            delay: .2,
          }}
          className="
            mt-28
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/[0.04]
            p-10
            backdrop-blur-3xl
            sm:p-14
            lg:p-20
          "
        >
          <div
            className="
              flex
              flex-col
              gap-14
              lg:flex-row
              lg:items-center
              lg:justify-center
            "
          >
            <div
                className="
                  w-full
                  lg:w-1/2
                  text-center
                  lg:text-left
                "
              >
                            <span
                className="
                  inline-flex
                  rounded-full
                  border
                  border-cyan-300/20
                  bg-cyan-400/10
                  px-5
                  py-2
                  text-sm
                  font-semibold
                  tracking-wide
                  text-cyan-300
                "
              >
                READY TO BEGIN?
              </span>

              <h3
                className="
                  mt-8
                  text-4xl
                  font-black
                  leading-tight
                  text-white
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                Meet Your Future

                <span
                  className="
                    block
                    bg-gradient-to-r
                    from-cyan-300
                    via-white
                    to-violet-300
                    bg-clip-text
                    text-transparent
                  "
                >
                  Infoscions
                </span>
              </h3>

              <p
                className="
                  mt-8
                  max-w-2xl
                  text-lg
                  leading-9
                  text-slate-400
                "
              >
                Whether you're looking for roommates,
                coding partners, hackathon teammates,
                study circles or lifelong friends,
                <span className="font-semibold text-cyan-300">
                  {" "}SĀNVYA{" "}
                </span>
                helps you discover the right people before your
                Infosys journey even begins.
              </p>
            </div>

            {/* Feature Grid */}

            <div
                className="
                  w-full
                  lg:w-1/2
                  grid
                  grid-cols-2
                  gap-6
                "
              >
              {[
                {
                  icon: "🔒",
                  title: "Private",
                },
                {
                  icon: "📍",
                  title: "Nearby",
                },
                {
                  icon: "🤝",
                  title: "Trusted",
                },
                {
                  icon: "⚡",
                  title: "Instant",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="
                    group
                    flex
                    min-h-[180px]
                    flex-col
                    items-center
                    justify-center
                    rounded-[28px]
                    border
                    border-white/10
                    bg-white/[0.05]
                    p-8
                    text-center
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-cyan-300/30
                    hover:bg-white/[0.07]
                    hover:shadow-[0_0_45px_rgba(34,211,238,.15)]
                  "
                >
                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/5
                      text-4xl
                      transition-transform
                      duration-300
                      group-hover:scale-110
                    "
                  >
                    {item.icon}
                  </div>

                  <h4
                    className="
                      mt-6
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    {item.title}
                  </h4>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Divider */}

          <div
            className="
              mt-20
              flex
              justify-center
            "
          >
            <div
              className="
                h-px
                w-40
                bg-gradient-to-r
                from-transparent
                via-cyan-300/40
                to-transparent
              "
            />
          </div>

          <p
            className="
              mx-auto
              mt-10
              max-w-2xl
              text-center
              text-base
              leading-8
              text-slate-500
            "
          >
            Four simple steps. One trusted community.
            Start anonymously, build meaningful connections,
            and make your Infosys experience unforgettable with
            SĀNVYA.
          </p>
        </motion.div>
      </div>
    </section>
  );
}