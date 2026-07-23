"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "100%",
    title: "Privacy First",
    description:
      "Stay anonymous until you choose to reveal your identity.",
    icon: "🔒",
  },
  {
    value: "Nearby",
    title: "Smart Discovery",
    description:
      "Find Infoscions around your campus effortlessly.",
    icon: "📍",
  },
  {
    value: "24×7",
    title: "Always Connected",
    description:
      "Build friendships and communities anytime.",
    icon: "🌐",
  },
  {
    value: "∞",
    title: "Meaningful Connections",
    description:
      "Create memories that extend beyond training.",
    icon: "🤝",
  },
];

const highlights = [
  "Hackathons",
  "Study Groups",
  "Weekend Trips",
  "Project Teams",
  "Coffee Chats",
  "Basketball",
  "Gym Buddies",
  "Campus Events",
];

export default function Testimonials() {
  return (
    <section
      id="community"
      className="
        relative
        overflow-hidden
        px-5
        py-32
        sm:px-8
        lg:px-12
      "
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {highlights.map((item, index) => (
          <span
            key={item}
            className="
              absolute
              select-none
              text-sm
              font-medium
              uppercase
              tracking-[0.35em]
              text-cyan-300/[0.05]
            "
            style={{
              top: `${8 + index * 10}%`,
              left: index % 2 === 0 ? "8%" : "78%",
            }}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span
            className="
              inline-flex
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-6
              py-2
              text-sm
              font-medium
              text-cyan-300
            "
          >
            Community Highlights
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
            Built Around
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
              Real Campus Life
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-lg
              leading-9
              text-slate-400
            "
          >
            SĀNVYA isn't another social network. It's a community created
            exclusively for Infoscions to build meaningful relationships,
            collaborate and experience campus life together.
          </p>
        </motion.div>

        <div
          className="
            mt-24
            grid
            gap-8
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {stats.map((item, index) => (
            <motion.div
              key={item.title}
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
                duration: 0.7,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.04]
                p-8
                backdrop-blur-3xl
                transition-all
                duration-500
                hover:border-cyan-300/30
                hover:shadow-[0_0_60px_rgba(34,211,238,.15)]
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
                  transition
                  duration-500
                  group-hover:opacity-100
                "
              />

              <div className="relative z-10">
                <div className="text-4xl">{item.icon}</div>

                <h3 className="mt-6 text-4xl font-black text-cyan-300">
                  {item.value}
                </h3>

                <h4 className="mt-4 text-xl font-bold text-white">
                  {item.title}
                </h4>

                <p className="mt-5 leading-8 text-slate-400">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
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
            mt-28
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-gradient-to-r
            from-cyan-500/10
            via-white/[0.04]
            to-violet-500/10
            p-8
            backdrop-blur-3xl
            sm:p-12
            lg:p-16
          "
        >
          <div className="text-center">
            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.35em]
                text-cyan-300
              "
            >
              More Than an App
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
              A Community That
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
                {" "}Grows Together
              </span>
            </h3>

            <p
              className="
                mx-auto
                mt-8
                max-w-4xl
                text-lg
                leading-9
                text-slate-300
              "
            >
              Whether you're preparing for assessments, participating in
              hackathons, exploring the Infosys campus, searching for a
              coding partner, joining weekend activities, or simply making
              lifelong friends, <span className="font-semibold text-cyan-300">SĀNVYA</span> helps every
              Infoscion connect with the right people at the right moment.
            </p>
          </div>

          <div
            className="
              mt-14
              flex
              flex-wrap
              items-center
              justify-center
              gap-4
            "
          >
            {highlights.map((item) => (
              <div
                key={item}
                className="
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.05]
                  px-6
                  py-3
                  text-sm
                  font-medium
                  text-slate-200
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-cyan-300/30
                  hover:bg-cyan-400/10
                  hover:text-cyan-300
                "
              >
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}