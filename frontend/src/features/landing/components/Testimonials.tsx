"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "100%",
    title: "Privacy First",
    description:
      "Stay anonymous until you're ready to reveal your identity.",
    icon: "🔒",
    color: "cyan",
  },
  {
    value: "Nearby",
    title: "Smart Discovery",
    description:
      "Instantly discover future Infoscions around your campus and city.",
    icon: "📍",
    color: "violet",
  },
  {
    value: "24×7",
    title: "Always Connected",
    description:
      "Build friendships, study circles and communities anytime.",
    icon: "🌐",
    color: "emerald",
  },
  {
    value: "∞",
    title: "Meaningful Connections",
    description:
      "Create friendships that continue long after training ends.",
    icon: "🤝",
    color: "amber",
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
            h-[340px]
            w-[340px]
            rounded-full
            bg-violet-500/10
            blur-[160px]
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-0
            h-[340px]
            w-[340px]
            rounded-full
            bg-emerald-400/10
            blur-[160px]
          "
        />

        {highlights.map((item, index) => (
          <span
            key={item}
            className="
              absolute
              select-none
              text-xs
              font-semibold
              uppercase
              tracking-[0.45em]
              text-cyan-300/[0.05]
            "
            style={{
              top: `${10 + index * 10}%`,
              left: index % 2 === 0 ? "6%" : "84%",
            }}
          >
            {item}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px]">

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
            max-w-5xl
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
            COMMUNITY HIGHLIGHTS
          </span>

          <h2
            className="
              mt-10
              text-5xl
              font-black
              leading-tight
              text-white
              sm:text-6xl
              lg:text-7xl
            "
          >
            Built Around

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
              Real Campus Life
            </span>
          </h2>

          <p
            className="
              mt-10
              max-w-3xl
              text-lg
              leading-9
              text-slate-400
            "
          >
            SĀNVYA isn't just another platform.
            It's a private community where future
            Infoscions discover meaningful friendships,
            collaborate on shared interests and create
            unforgettable memories together.
          </p>
        </motion.div>

        {/* Community Stats */}

        <div
          className="
            mt-24
            grid
            gap-8
            md:grid-cols-2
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
                duration: .7,
                delay: index * .1,
              }}
              whileHover={{
                y: -10,
              }}
              className={`
                group
                relative
                overflow-hidden
                rounded-[34px]
                border
                bg-white/[0.04]
                p-8
                backdrop-blur-3xl
                transition-all
                duration-500
                hover:bg-white/[0.05]
                hover:shadow-[0_25px_70px_rgba(0,0,0,.25)]

                ${
                  item.color === "cyan"
                    ? "border-cyan-400/15 hover:border-cyan-300/35"
                    : item.color === "violet"
                    ? "border-violet-400/15 hover:border-violet-300/35"
                    : item.color === "emerald"
                    ? "border-emerald-400/15 hover:border-emerald-300/35"
                    : "border-amber-400/15 hover:border-amber-300/35"
                }
              `}
            >
              {/* Hover Glow */}

              <div
                className={`
                  absolute
                  inset-0
                  opacity-0
                  transition-all
                  duration-500
                  group-hover:opacity-100

                  ${
                    item.color === "cyan"
                      ? "bg-gradient-to-br from-cyan-400/10 via-transparent to-cyan-400/5"
                      : item.color === "violet"
                      ? "bg-gradient-to-br from-violet-400/10 via-transparent to-violet-400/5"
                      : item.color === "emerald"
                      ? "bg-gradient-to-br from-emerald-400/10 via-transparent to-emerald-400/5"
                      : "bg-gradient-to-br from-amber-400/10 via-transparent to-amber-400/5"
                  }
                `}
              />

              {/* Ghost Icon */}

              <div
                className="
                  absolute
                  right-6
                  top-4
                  text-7xl
                  opacity-[0.05]
                  transition-all
                  duration-500
                  group-hover:scale-110
                  group-hover:opacity-[0.08]
                "
              >
                {item.icon}
              </div>

              <div className="relative z-10">

                <div
                  className="
                    flex
                    h-18
                    w-18
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    text-4xl
                    shadow-[0_10px_35px_rgba(0,0,0,.25)]
                  "
                >
                  {item.icon}
                </div>

                <h3
                  className={`
                    mt-8
                    text-5xl
                    font-black

                    ${
                      item.color === "cyan"
                        ? "text-cyan-300"
                        : item.color === "violet"
                        ? "text-violet-300"
                        : item.color === "emerald"
                        ? "text-emerald-300"
                        : "text-amber-300"
                    }
                  `}
                >
                  {item.value}
                </h3>

                <h4
                  className="
                    mt-5
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {item.title}
                </h4>

                <p
                  className="
                    mt-5
                    text-base
                    leading-8
                    text-slate-400
                  "
                >
                  {item.description}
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
                    Premium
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
                    Secure
                  </span>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Showcase */}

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
              mx-auto
              max-w-4xl
              text-center
            "
          >
            <span
              className="
                rounded-full
                border
                border-cyan-300/20
                bg-cyan-400/10
                px-5
                py-2
                text-sm
                font-semibold
                text-cyan-300
              "
            >
              MORE THAN AN APP
            </span>

            <h3
              className="
                mt-8
                text-4xl
                font-black
                leading-tight
                text-white
                sm:text-5xl
              "
            >
              A Community That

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
                Grows Together
              </span>
            </h3>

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
              Every interaction inside SĀNVYA is designed to
              make your Infosys journey more social, more
              collaborative and more memorable—from day one
              through every milestone ahead.
            </p>
          </div>

          {/* Highlight Pills */}

          <div
            className="
              mt-16
              flex
              flex-wrap
              justify-center
              gap-4
            "
          >
                        {highlights.map((item, index) => (
              <motion.div
                key={item}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                whileHover={{
                  y: -6,
                  scale: 1.05,
                }}
                className="
                  group
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.05]
                  px-6
                  py-3
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-cyan-300/30
                  hover:bg-cyan-400/10
                  hover:shadow-[0_0_30px_rgba(34,211,238,.12)]
                "
              >
                <span
                  className="
                    text-sm
                    font-medium
                    tracking-wide
                    text-slate-200
                    transition-colors
                    duration-300
                    group-hover:text-cyan-300
                  "
                >
                  {item}
                </span>
              </motion.div>
            ))}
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
            Whether you're preparing for assessments,
            joining hackathons, exploring campus,
            building project teams or simply making
            lifelong friends, SĀNVYA helps every
            future Infoscion find the right people at
            the right time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}