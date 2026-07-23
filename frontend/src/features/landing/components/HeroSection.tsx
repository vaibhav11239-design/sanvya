"use client";

import Card from "@/components/ui/Card";

import GlassShine from "./GlassShine";
import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroTitle from "./HeroTitle";
import ScrollIndicator from "./ScrollIndicator";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-28 pb-16 sm:px-6 md:px-10"
    >
      <Card
        className="
          hero-card
          relative
          w-full
          max-w-5xl
          overflow-hidden
          rounded-[2rem]
          border
          border-white/10
          bg-white/[0.04]
          px-6
          py-12
          text-center
          shadow-[0_0_80px_rgba(0,255,255,0.06)]
          backdrop-blur-2xl
          sm:px-10
          sm:py-14
          md:px-16
          md:py-16
        "
      >
        <GlassShine />

        <HeroBadge />

        <div className="mt-8">
          <HeroTitle />
        </div>

        <p
          className="
            mt-6
            bg-gradient-to-r
            from-cyan-300
            via-white
            to-violet-300
            bg-clip-text
            text-xl
            font-semibold
            text-transparent
            sm:text-2xl
            md:text-3xl
          "
        >
          Welcome, Future Infoscions.
        </p>

        <p
          className="
            mt-4
            text-lg
            font-medium
            text-slate-300
            sm:text-xl
          "
        >
          Connect. Collaborate. Grow Together.
        </p>

        <p
          className="
            mx-auto
            mt-7
            max-w-3xl
            text-base
            leading-8
            text-slate-400
            sm:text-lg
          "
        >
          <span className="font-semibold text-cyan-300">
            SĀNVYA
          </span>{" "}
          is a premium networking platform crafted for{" "}
          <span className="font-semibold text-white">
            Infoscions
          </span>{" "}
          to discover nearby batchmates, build meaningful friendships,
          collaborate during training, and create unforgettable memories
          throughout their Infosys journey—all while staying comfortable,
          secure, and in control of their privacy.
        </p>

        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4
            text-left
            sm:grid-cols-3
          "
        >
          <div
            className="
              rounded-2xl
              border
              border-cyan-400/20
              bg-cyan-400/5
              p-5
            "
          >
            <h3 className="text-lg font-semibold text-cyan-300">
              Nearby Batchmates
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Meet fellow Infoscions around you and expand your campus
              network naturally.
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-violet-400/20
              bg-violet-400/5
              p-5
            "
          >
            <h3 className="text-lg font-semibold text-violet-300">
              Privacy First
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Stay anonymous until you're comfortable revealing your
              identity.
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-emerald-400/20
              bg-emerald-400/5
              p-5
            "
          >
            <h3 className="text-lg font-semibold text-emerald-300">
              Campus Community
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              From friendships to study groups and hackathons—find your
              people effortlessly.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <HeroButtons />
        </div>
      </Card>

      <ScrollIndicator />
    </section>
  );
}