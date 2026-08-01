"use client";

import Card from "@/components/ui/Card";

import GlassShine from "./GlassShine";
import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroTitle from "./HeroTitle";
import ScrollIndicator from "./ScrollIndicator";

const floatingWords = [
  { text: "Hackathons", top: "10%", left: "7%" },
  { text: "Study Groups", top: "14%", right: "8%" },
  { text: "Nearby", top: "28%", left: "3%" },
  { text: "Basketball", top: "44%", right: "5%" },
  { text: "Gym Buddy", top: "63%", left: "8%" },
  { text: "Campus", top: "78%", right: "12%" },
  { text: "Friends", top: "86%", left: "22%" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="
        relative
        overflow-hidden
        px-5
        pt-36
        pb-28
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
            top-24
            h-[620px]
            w-[620px]
            -translate-x-1/2
            rounded-full
            bg-cyan-400/10
            blur-[170px]
        "
        />

        <div
          className="
            absolute
            right-0
            top-1/3
            h-[420px]
            w-[420px]
            rounded-full
            bg-violet-500/10
            blur-[170px]
        "
        />

        <div
          className="
            absolute
            bottom-0
            left-0
            h-[420px]
            w-[420px]
            rounded-full
            bg-emerald-400/10
            blur-[170px]
        "
        />

        {floatingWords.map((word) => (
          <span
            key={word.text}
            style={{
              top: word.top,
              left: word.left,
              right: word.right,
            }}
            className="
              absolute
              select-none
              text-xs
              font-semibold
              uppercase
              tracking-[0.45em]
              text-cyan-300/[0.06]
              animate-pulse
            "
          >
            {word.text}
          </span>
        ))}
      </div>

      <div
  className="
    relative
    z-10
    mx-auto
    flex
    justify-center
  "
>
        <Card
            className="
              relative
              mx-auto
              w-full
              max-w-[1080px]
              overflow-hidden
              rounded-[42px]
              border-white/10
              bg-white/[0.04]
              px-8
              py-16
              shadow-[0_40px_120px_rgba(0,0,0,.30)]
              backdrop-blur-3xl
              sm:px-12
              lg:px-16
              lg:py-20
            "
          >
          <GlassShine />

          <div
            className="
              mx-auto
              flex
              max-w-4xl
              flex-col
              items-center
              text-center
            "
          >
            <HeroBadge />

            <div className="mt-10">
              <HeroTitle />
            </div>

            <h2
              className="
                mt-10
                max-w-4xl
                bg-gradient-to-r
                from-cyan-300
                via-white
                to-violet-300
                bg-clip-text
                text-3xl
                font-bold
                leading-tight
                text-transparent
                sm:text-5xl
              "
            >
              Meet Your Infosys Batch Before Training Begins.
            </h2>

            <p
              className="
                mt-8
                max-w-3xl
                text-lg
                leading-9
                text-slate-400
              "
            >
              <span className="font-semibold text-cyan-300">
                SĀNVYA
              </span>{" "}
              is an exclusive community built for future Infoscions to
              discover nearby batchmates, make genuine friendships,
              create study circles, find travel partners, and stay
              anonymous until they choose to reveal themselves.
            </p>

            <div className="mt-14">
              <HeroButtons />
            </div>
          </div>

          {/* Premium Feature Cards */}

          <div
            className="
              mt-24
              grid
              gap-8
              lg:grid-cols-3
            "
          >
                        <div
              className="
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-cyan-400/15
                bg-gradient-to-br
                from-cyan-400/10
                via-cyan-400/5
                to-transparent
                p-9
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-cyan-300/35
                hover:shadow-[0_25px_70px_rgba(34,211,238,.18)]
              "
            >
              <div className="mb-8 text-6xl">📍</div>

              <h3 className="text-2xl font-bold text-cyan-300">
                Nearby Batchmates
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Discover fellow Infoscions around your hostel,
                classroom, city or campus and start conversations
                before training even begins.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                  GPS Based
                </span>

                <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
                  Smart Match
                </span>
              </div>
            </div>

            <div
              className="
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-violet-400/15
                bg-gradient-to-br
                from-violet-400/10
                via-violet-400/5
                to-transparent
                p-9
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-violet-300/35
                hover:shadow-[0_25px_70px_rgba(168,85,247,.18)]
              "
            >
              <div className="mb-8 text-6xl">🔒</div>

              <h3 className="text-2xl font-bold text-violet-300">
                Anonymous First
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Interact freely without revealing your identity.
                Build trust first, then decide when to introduce
                yourself.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-violet-400/10 px-4 py-2 text-sm text-violet-200">
                  Privacy
                </span>

                <span className="rounded-full bg-violet-400/10 px-4 py-2 text-sm text-violet-200">
                  Safe Space
                </span>
              </div>
            </div>

            <div
              className="
                group
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-emerald-400/15
                bg-gradient-to-br
                from-emerald-400/10
                via-emerald-400/5
                to-transparent
                p-9
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-emerald-300/35
                hover:shadow-[0_25px_70px_rgba(16,185,129,.18)]
              "
            >
              <div className="mb-8 text-6xl">🤝</div>

              <h3 className="text-2xl font-bold text-emerald-300">
                Real Community
              </h3>

              <p className="mt-5 leading-8 text-slate-400">
                Find roommates, travel partners, gym buddies,
                hackathon teammates and lifelong friends inside one
                exclusive Infosys community.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                  Groups
                </span>

                <span className="rounded-full bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                  Networking
                </span>
              </div>
            </div>
          </div>

          {/* Statistics */}

          <div
            className="
              mt-24
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.03]
              p-8
              backdrop-blur-xl
            "
          >
            <div
              className="
                grid
                grid-cols-2
                gap-8
                text-center
                md:grid-cols-4
              "
            >
              <div>
                <h3 className="text-5xl font-black text-cyan-300">
                  100%
                </h3>

                <p className="mt-3 text-sm tracking-wide text-slate-400">
                  Infosys Focused
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-violet-300">
                  Private
                </h3>

                <p className="mt-3 text-sm tracking-wide text-slate-400">
                  Anonymous Identity
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-emerald-300">
                  Nearby
                </h3>

                <p className="mt-3 text-sm tracking-wide text-slate-400">
                  Smart Discovery
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-amber-300">
                  24×7
                </h3>

                <p className="mt-3 text-sm tracking-wide text-slate-400">
                  Community Access
                </p>
              </div>
            </div>
          </div>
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

          <div
            className="
              mt-10
              flex
              flex-col
              items-center
              justify-center
              text-center
            "
          >
            <p
              className="
                max-w-2xl
                text-base
                leading-8
                text-slate-500
              "
            >
              Join thousands of future Infoscions preparing for one of
              the most exciting phases of their careers. Build
              friendships, collaborate on learning, and become part of
              a trusted community before you even step into the Mysore
              campus.
            </p>
          </div>
        </Card>
      </div>

      <ScrollIndicator />
    </section>
  );
}