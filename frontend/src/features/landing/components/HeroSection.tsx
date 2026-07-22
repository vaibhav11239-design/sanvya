"use client";

import Card from "@/components/ui/Card";

import GlassShine from "./GlassShine";
import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroTitle from "./HeroTitle";
import ScrollIndicator from "./ScrollIndicator";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">

      <Card
        className="
          hero-card
          relative
          w-full
          max-w-4xl
          overflow-hidden
          p-16
          text-center
        "
      >
        <GlassShine />

        <HeroBadge />

        <div className="mt-8">
          <HeroTitle />
        </div>

        <p className="hero-subtitle mt-6 text-2xl font-semibold text-white">
          Where Strangers Become Stories.
        </p>

        <p
          className="
            hero-description
            mx-auto
            mt-6
            max-w-2xl
            text-lg
            leading-8
            text-slate-400
          "
        >
          A premium anonymous communication platform designed for
          meaningful conversations, privacy and authentic human
          connections.
        </p>

        <div className="hero-buttons">
          <HeroButtons />
        </div>

      </Card>

      <ScrollIndicator />

    </section>
  );
}