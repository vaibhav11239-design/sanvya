"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Nearby Batchmates",
    text: "Instantly discover fellow Infoscions around you and build meaningful friendships during your Infosys journey.",
    icon: "👥",
  },
  {
    title: "Privacy First",
    text: "Stay anonymous until you're comfortable. You decide when to reveal your identity—never the platform.",
    icon: "🔒",
  },
  {
    title: "Grow Together",
    text: "Find coding partners, project teammates, gym buddies, study groups and lifelong friends across the campus.",
    icon: "🚀",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-cyan-400/30
              bg-cyan-400/10
              px-5
              py-2
              text-sm
              font-medium
              text-cyan-300
              backdrop-blur-xl
            "
          >
            Why Choose SĀNVYA?
          </span>

          <h2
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
            More Than Chat.
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent">
              A Community For Every Infoscion.
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-base
              leading-8
              text-slate-400
              sm:text-lg
            "
          >
            SĀNVYA is built exclusively to help{" "}
            <span className="font-semibold text-cyan-300">
              Infoscions
            </span>{" "}
            connect naturally inside the Infosys campus. Whether you're
            searching for your batchmates, a coding partner, someone to
            explore the campus with, or simply a meaningful conversation,
            SĀNVYA makes every interaction feel genuine.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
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
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-2xl
                transition-all
                duration-500
                hover:border-cyan-400/40
                hover:shadow-[0_0_45px_rgba(34,211,238,.18)]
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
                <div
                  className="
                    mb-8
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-cyan-400/20
                    bg-cyan-400/10
                    text-3xl
                  "
                >
                  {card.icon}
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {card.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-400">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
            duration: 0.8,
          }}
          className="
            mx-auto
            mt-20
            max-w-5xl
            rounded-[2rem]
            border
            border-cyan-400/20
            bg-gradient-to-r
            from-cyan-500/10
            via-white/5
            to-violet-500/10
            p-8
            text-center
            backdrop-blur-2xl
            sm:p-12
          "
        >
          <h3 className="text-3xl font-bold text-white">
            Designed Around Your Infosys Journey
          </h3>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-300">
            From the very first day of induction to hackathons, training,
            weekend outings, project discussions and unforgettable campus
            memories, SĀNVYA helps every Infoscion discover meaningful
            people—not random profiles.
          </p>
        </motion.div>
      </div>
    </section>
  );
}