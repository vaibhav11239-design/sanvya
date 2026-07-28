"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Nearby Batchmates",
    text: "Meet nearby Infoscions and build meaningful friendships from your very first day.",
    icon: "👥",
  },
  {
    title: "Anonymous by Choice",
    text: "Stay anonymous until you're ready to reveal yourself and connect with confidence.",
    icon: "🔒",
  },
  {
    title: "Beyond Networking",
    text: "Find teammates, study partners, gym buddies and people who truly share your interests.",
    icon: "🚀",
  },
];

const floatingWords = [
  "Hackathons",
  "Study Groups",
  "Coffee Chats",
  "Weekend Trips",
  "Coding",
  "Basketball",
  "Library",
  "Projects",
];

export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        px-5
        py-36
        sm:px-8
        lg:px-12
      "
    >
      {/* Background Floating Words */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingWords.map((word, index) => (
          <span
            key={word}
            className="
              absolute
              select-none
              text-sm
              font-semibold
              uppercase
              tracking-[0.35em]
              text-cyan-300/[0.08]
              blur-[0.3px]
            "
            style={{
              top: `${10 + index * 10}%`,
              left: index % 2 === 0 ? "6%" : "80%",
            }}
          >
            {word}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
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
            Why SĀNVYA?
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
            Your Campus.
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
              Your Community.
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
            SĀNVYA brings together
            <span className="font-semibold text-cyan-300">
              {" "}Infoscions{" "}
            </span>
            through meaningful conversations, shared interests, and genuine
            friendships—making your Infosys journey memorable from day one.
          </p>
        </motion.div>
                <div
          className="
            mt-28
            grid
            gap-10
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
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
                delay: index * 0.15,
              }}
              whileHover={{
                y: -8,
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

              <div className="relative z-10 flex h-full flex-col">
                <div
                  className="
                    mb-8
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
                  "
                >
                  {card.icon}
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {card.title}
                </h3>

                <p
                  className="
                    mt-5
                    flex-1
                    text-lg
                    leading-8
                    text-slate-400
                  "
                >
                  {card.text}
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
            text-center
            backdrop-blur-3xl
            sm:p-14
            lg:p-16
          "
        >
          <h3
            className="
              text-3xl
              font-black
              text-white
              sm:text-4xl
            "
          >
            Built Around the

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
              Infosys Journey
            </span>
          </h3>

          <p
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-lg
              leading-9
              text-slate-300
            "
          >
            Whether you're attending induction, preparing for
            assessments, joining hackathons, exploring the campus,
            or simply looking for meaningful friendships,

            <span className="font-semibold text-cyan-300">
              {" "}
              SĀNVYA{" "}
            </span>

            helps every Infoscion find the right people at the
            right time.
          </p>
                    <div
            className="
              mt-16
              grid
              gap-8
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {[
              {
                value: "100%",
                label: "Infosys Focused",
              },
              {
                value: "Private",
                label: "Identity Control",
              },
              {
                value: "Nearby",
                label: "Smart Discovery",
              },
              {
                value: "24×7",
                label: "Community Access",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.04]
                  p-7
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-cyan-300/25
                "
              >
                <h4 className="text-4xl font-black text-cyan-300">
                  {item.value}
                </h4>

                <p className="mt-3 text-sm text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}