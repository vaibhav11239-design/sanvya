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
        pt-36
        pb-32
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
              text-cyan-300/[0.08]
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
          max-w-7xl
          overflow-hidden
          rounded-[42px]
          border
          border-white/10
          bg-white/[0.04]
          px-10
          py-24
          text-center
          shadow-[0_0_120px_rgba(0,255,255,0.08)]
          backdrop-blur-3xl
          sm:px-16
          sm:py-24
          lg:px-20
          lg:py-28
        "
      >
        <GlassShine />

        <HeroBadge />

        <div className="mt-14">
          <HeroTitle />
        </div>

        <p
          className="
            mt-10
            bg-gradient-to-r
            from-cyan-300
            via-white
            to-violet-300
            bg-clip-text
            text-2xl
            font-semibold
            text-transparent
            sm:text-4xl
          "
        >
          Welcome, Future Infoscions.
        </p>

        <p
  className="
    mx-auto
    mt-10
    max-w-3xl
    text-lg
    leading-9
    text-slate-400
  "
>
  <span className="font-semibold text-cyan-300">
    SĀNVYA
  </span>{" "}
  helps Infoscions discover nearby batchmates, build genuine
  friendships, collaborate during training, and stay anonymous
  until they're ready.
</p>

       <div className="mt-16">
          <HeroButtons />
        </div>

        <div
          className="
            mt-24
            grid
            items-stretch
            gap-8
            md:grid-cols-3
          "
        >
                    <div
                      className="
                        flex
                        min-h-[240px]
                        flex-col
                        justify-between
                        rounded-3xl
                        border
                        border-cyan-400/15
                        bg-gradient-to-br
                        from-cyan-400/10
                        to-cyan-400/5
                        p-8
                        text-left
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:border-cyan-300/30
                      "
                    >
            <div className="mb-5 text-5xl">📍</div>

            <h3 className="text-xl font-semibold text-cyan-300">
              Nearby Batchmates
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Meet nearby Infoscions and
              build lasting friendships.
            </p>
          </div>

          <div
                className="
                  flex
                  min-h-[240px]
                  flex-col
                  justify-between
                  rounded-3xl
                  border
                  border-violet-400/15
                  bg-gradient-to-br
                  from-violet-400/10
                  to-violet-400/5
                  p-8
                  text-left
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-violet-300/30
                "
              >
            <div className="mb-5 text-5xl">🔒</div>

            <h3 className="text-xl font-semibold text-violet-300">
              Anonymous First
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Meet teammates, study partners
              and lifelong friends.
            </p>
          </div>

          <div
            className="
              flex
              min-h-[240px]
              flex-col
              justify-between
              rounded-3xl
              border
              border-emerald-400/15
              bg-gradient-to-br
              from-emerald-400/10
              to-emerald-400/5
              p-8
              text-left
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-emerald-300/30
            "
          >
            <div className="mb-5 text-5xl">🤝</div>

            <h3 className="text-xl font-semibold text-emerald-300">
              Real Community
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Meet teammates, study partners
              and lifelong friends.
            </p>
          </div>
        </div>

        <div
          className="
            mt-32
            grid
            grid-cols-2
            gap-12
            border-t
            border-white/5
            pt-14
            text-center
            sm:grid-cols-4
          "
        >
          <div>
            <h3 className="text-4xl font-bold text-cyan-300">
              100%
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Infosys Focused
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-violet-300">
              Private
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Anonymous Identity
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-emerald-300">
              Nearby
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Smart Discovery
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-amber-300">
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