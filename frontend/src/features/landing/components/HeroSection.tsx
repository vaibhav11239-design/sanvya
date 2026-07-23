"use client";

import Card from "@/components/ui/Card";

import GlassShine from "./GlassShine";
import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroTitle from "./HeroTitle";
import ScrollIndicator from "./ScrollIndicator";

const floatingWords = [
  { text: "Hackathons", top: "10%", left: "8%" },
  { text: "Study Groups", top: "16%", right: "10%" },
  { text: "Coding", top: "30%", left: "5%" },
  { text: "Nearby", top: "42%", right: "7%" },
  { text: "Basketball", top: "58%", left: "10%" },
  { text: "Gym Buddy", top: "74%", right: "14%" },
  { text: "Campus", top: "84%", left: "20%" },
  { text: "Friends", top: "80%", right: "22%" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        px-5
        pt-28
        pb-20
        sm:px-8
        lg:px-12
      "
    >
      {/* Background Floating Words */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingWords.map((word) => (
          <span
            key={word.text}
            className="
              absolute
              select-none
              text-sm
              font-semibold
              uppercase
              tracking-[0.35em]
              text-cyan-300/[0.05]
              blur-[0.3px]
              animate-pulse
            "
            style={{
              top: word.top,
              left: word.left,
              right: word.right,
            }}
          >
            {word.text}
          </span>
        ))}
      </div>

      <Card
        className="
          hero-card
          relative
          z-10
          w-full
          max-w-6xl
          overflow-hidden
          rounded-[38px]
          border
          border-white/10
          bg-white/[0.04]
          px-8
          py-14
          text-center
          shadow-[0_0_120px_rgba(0,255,255,0.08)]
          backdrop-blur-3xl
          sm:px-12
          sm:py-16
          lg:px-20
          lg:py-20
        "
      >
        <GlassShine />

        <HeroBadge />

        <div className="mt-10">
          <HeroTitle />
        </div>

        <p
          className="
            mt-8
            bg-gradient-to-r
            from-cyan-300
            via-white
            to-violet-300
            bg-clip-text
            text-2xl
            font-semibold
            text-transparent
            sm:text-3xl
          "
        >
          Welcome, Future Infoscions.
        </p>

        <p
          className="
            mt-5
            text-lg
            font-medium
            tracking-wide
            text-slate-300
            sm:text-xl
          "
        >
          Connect • Collaborate • Grow Together
        </p>

        <p
          className="
            mx-auto
            mt-8
            max-w-3xl
            text-base
            leading-9
            text-slate-400
            sm:text-lg
          "
        >
          <span className="font-semibold text-cyan-300">
            SĀNVYA
          </span>{" "}
          is an exclusive networking platform built for{" "}
          <span className="font-semibold text-white">
            Infoscions
          </span>{" "}
          to discover nearby batchmates, build meaningful friendships,
          collaborate during training, and create unforgettable memories
          throughout their Infosys journey while keeping every interaction
          private, meaningful and completely under your control.
        </p>

        <div className="mt-14">
          <HeroButtons />
        </div>

        <div
          className="
            mt-12
            flex
            flex-wrap
            justify-center
            gap-3
          "
        >
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300 backdrop-blur-xl">
            📍 Nearby Batchmates
          </span>

          <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-5 py-2 text-sm text-violet-300 backdrop-blur-xl">
            🔒 Anonymous First
          </span>

          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-2 text-sm text-emerald-300 backdrop-blur-xl">
            🤝 Real Community
          </span>
        </div>

        <div
          className="
            mt-14
            grid
            gap-6
            md:grid-cols-3
          "
        >
                    <div
            className="
              rounded-3xl
              border
              border-cyan-400/15
              bg-gradient-to-br
              from-cyan-400/10
              to-cyan-400/5
              p-7
              text-left
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-cyan-300/30
            "
          >
            <div className="mb-5 text-4xl">📍</div>

            <h3 className="text-xl font-semibold text-cyan-300">
              Nearby Batchmates
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Instantly discover Infoscions around you during training,
              connect naturally, and build friendships that last far
              beyond campus.
            </p>
          </div>

          <div
            className="
              rounded-3xl
              border
              border-violet-400/15
              bg-gradient-to-br
              from-violet-400/10
              to-violet-400/5
              p-7
              text-left
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-violet-300/30
            "
          >
            <div className="mb-5 text-4xl">🔒</div>

            <h3 className="text-xl font-semibold text-violet-300">
              Anonymous First
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Your identity stays private until you decide otherwise,
              creating genuine conversations without pressure or
              unnecessary judgment.
            </p>
          </div>

          <div
            className="
              rounded-3xl
              border
              border-emerald-400/15
              bg-gradient-to-br
              from-emerald-400/10
              to-emerald-400/5
              p-7
              text-left
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-emerald-300/30
            "
          >
            <div className="mb-5 text-4xl">🤝</div>

            <h3 className="text-xl font-semibold text-emerald-300">
              Real Community
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Find study partners, teammates, sports buddies,
              hackathon groups, travel companions, and lifelong
              friends—all in one trusted community.
            </p>
          </div>
        </div>

        <div
          className="
            mt-16
            grid
            grid-cols-2
            gap-8
            border-t
            border-white/10
            pt-10
            text-center
            sm:grid-cols-4
          "
        >
          <div>
            <h3 className="text-3xl font-bold text-cyan-300">
              100%
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Infosys Focused
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-violet-300">
              Private
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Anonymous Identity
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-emerald-300">
              Nearby
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Smart Discovery
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-amber-300">
              24×7
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Community Access
            </p>
          </div>
        </div>
              </Card>

      <ScrollIndicator />
    </section>
  );
}