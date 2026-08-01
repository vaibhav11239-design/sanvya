"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Nearby Batchmates",
    text: "Meet future Infoscions around your hostel, classroom or city before your training even begins.",
    icon: "👥",
    color: "cyan",
  },
  {
    title: "Anonymous by Choice",
    text: "Start conversations freely and reveal your identity only when you feel comfortable.",
    icon: "🔒",
    color: "violet",
  },
  {
    title: "Beyond Networking",
    text: "Find roommates, gym partners, study circles, hackathon teammates and genuine friends.",
    icon: "🚀",
    color: "emerald",
  },
];

const floatingWords = [
  "Hackathons",
  "Projects",
  "Coding",
  "Basketball",
  "Library",
  "Friends",
  "Coffee Chats",
  "Study Groups",
];

export default function About() {
  return (
    <section
      id="about"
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
            h-[550px]
            w-[550px]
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
            h-[350px]
            w-[350px]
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
            h-[350px]
            w-[350px]
            rounded-full
            bg-emerald-400/10
            blur-[150px]
          "
        />

        {floatingWords.map((word, index) => (
          <span
            key={word}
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
              top: `${12 + index * 10}%`,
              left: index % 2 === 0 ? "6%" : "84%",
            }}
          >
            {word}
          </span>
        ))}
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
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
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
            WHY SĀNVYA?
          </span>

          <h2
            className="
              mt-10
              max-w-4xl
              text-5xl
              font-black
              leading-tight
              text-white
              sm:text-6xl
              lg:text-7xl
            "
          >
            More Than Just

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
              A Networking Platform.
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
            <span className="font-semibold text-cyan-300">
              SĀNVYA
            </span>{" "}
            brings future Infoscions together before they arrive on
            campus—helping them discover nearby batchmates, build
            authentic friendships, collaborate on learning and enjoy
            every stage of their Infosys journey.
          </p>
        </motion.div>

        {/* Feature Cards */}

        <div
          className="
            mt-24
            grid
            gap-8
            lg:grid-cols-3
          "
        >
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
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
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
                p-10
                backdrop-blur-3xl
                transition-all
                duration-500
                hover:shadow-[0_25px_70px_rgba(0,0,0,.25)]

                ${
                  card.color === "cyan"
                    ? "border-cyan-400/15 hover:border-cyan-300/35"
                    : card.color === "violet"
                    ? "border-violet-400/15 hover:border-violet-300/35"
                    : "border-emerald-400/15 hover:border-emerald-300/35"
                }
              `}
            >
              <div
                className={`
                  absolute
                  inset-0
                  opacity-0
                  transition-all
                  duration-500
                  group-hover:opacity-100

                  ${
                    card.color === "cyan"
                      ? "bg-gradient-to-br from-cyan-400/10 via-transparent to-cyan-400/5"
                      : card.color === "violet"
                      ? "bg-gradient-to-br from-violet-400/10 via-transparent to-violet-400/5"
                      : "bg-gradient-to-br from-emerald-400/10 via-transparent to-emerald-400/5"
                  }
                `}
              />

              <div className="relative z-10">

                <div
                  className="
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    text-5xl
                    shadow-[0_10px_35px_rgba(0,0,0,.25)]
                  "
                >
                  {card.icon}
                </div>

                <h3
                  className="
                    mt-10
                    text-3xl
                    font-bold
                    text-white
                  "
                >
                  {card.title}
                </h3>

                <p
                  className="
                    mt-6
                    text-lg
                    leading-9
                    text-slate-400
                  "
                >
                  {card.text}
                </p>

                <div
                  className="
                    mt-10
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
                    Community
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
                    Trusted
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infosys Journey */}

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
              BUILT FOR INFOSCIONS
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
              Designed Around Your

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
                Entire Infosys Journey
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
              From receiving your offer letter to your first day on
              campus, SĀNVYA helps you discover people who share your
              interests, location and goals—making every step of your
              journey more connected and memorable.
            </p>
          </div>

          {/* Statistics */}

          <div
            className="
              mt-16
              grid
              gap-6
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
                        {[
              {
                value: "100%",
                label: "Infosys Focused",
                color: "text-cyan-300",
              },
              {
                value: "Private",
                label: "Identity Control",
                color: "text-violet-300",
              },
              {
                value: "Nearby",
                label: "Smart Discovery",
                color: "text-emerald-300",
              },
              {
                value: "24×7",
                label: "Community Access",
                color: "text-amber-300",
              },
            ].map((item) => (
              <motion.div
                key={item.label}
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
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/[0.04]
                  p-8
                  text-center
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-cyan-300/30
                  hover:bg-white/[0.06]
                  hover:shadow-[0_0_45px_rgba(34,211,238,.15)]
                "
              >
                <h4
                  className={`
                    text-5xl
                    font-black
                    ${item.color}
                  `}
                >
                  {item.value}
                </h4>

                <p
                  className="
                    mt-5
                    text-sm
                    font-medium
                    uppercase
                    tracking-[0.18em]
                    text-slate-400
                  "
                >
                  {item.label}
                </p>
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
            Every feature inside SĀNVYA is designed with one goal—
            helping future Infoscions feel connected before they even
            step onto the Infosys campus.
          </p>
        </motion.div>
      </div>
    </section>
  );
}