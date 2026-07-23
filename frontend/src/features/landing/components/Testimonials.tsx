"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Aarav",
    role: "Systems Engineer Trainee",
    text: "SĀNVYA helped me connect with people from different batches during induction. It made settling into the Infosys campus much easier.",
    icon: "👨‍💻",
  },
  {
    name: "Priya",
    role: "Digital Specialist Trainee",
    text: "I found amazing study partners and hackathon teammates without worrying about introductions. The anonymous approach feels refreshing.",
    icon: "🚀",
  },
  {
    name: "Rohan",
    role: "Full Stack Enthusiast",
    text: "The best part is meeting nearby Infoscions naturally. It feels like a modern networking platform built specifically for campus life.",
    icon: "🤝",
  },
];

const stats = [
  {
    number: "100%",
    label: "Privacy First",
  },
  {
    number: "24×7",
    label: "Community",
  },
  {
    number: "∞",
    label: "Connections",
  },
];

export default function Testimonials() {
  return (
    <section
      id="community"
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
            Community Experience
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
            Why
            <span className="bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent">
              {" "}
              Infoscions{" "}
            </span>
            Love SĀNVYA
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
            More than an anonymous chat platform, SĀNVYA is designed to
            help every Infosys trainee discover meaningful people,
            collaborate effortlessly and create unforgettable campus
            memories.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="
                rounded-3xl
                border
                border-cyan-400/20
                bg-white/5
                p-6
                text-center
                backdrop-blur-xl
              "
            >
              <h3 className="text-4xl font-black text-cyan-300">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Review Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-3">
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
                duration: 0.8,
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
                rounded-[2rem]
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-2xl
                transition-all
                duration-500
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
                <div
                  className="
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
                  {item.icon}
                </div>

                <div className="mt-6 text-amber-300 text-xl">
                  ★★★★★
                </div>

                <p className="mt-5 leading-8 text-slate-300">
                  "{item.text}"
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <h3 className="text-lg font-semibold text-white">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-sm text-cyan-300">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}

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
            Every Great Friendship Starts With One Conversation.
          </h3>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-300">
            Whether you're looking for your next project partner, gym
            buddy, study group, hackathon teammate or lifelong friend,
            SĀNVYA brings nearby Infoscions together through genuine
            conversations instead of profiles.
          </p>
        </motion.div>
      </div>
    </section>
  );
}