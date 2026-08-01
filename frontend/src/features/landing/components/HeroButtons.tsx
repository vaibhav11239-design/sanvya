"use client";

import Button from "@/components/ui/Button";
import { ArrowRight, Compass } from "lucide-react";
import { useAppFlow } from "@/providers/AppFlowProvider";

export default function HeroButtons() {
  const { navigate } = useAppFlow();

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      className="
        hero-buttons
        flex
        flex-col
        items-center
        justify-center
        gap-6
        sm:flex-row
      "
    >
      {/* Primary CTA */}

      <Button
        onClick={() => navigate("details")}
        className="
          group
          flex
          min-h-[68px]
          w-full
          min-w-[320px]
          items-center
          justify-center
          gap-4
          rounded-full
          px-12
          text-lg
          font-semibold
          tracking-wide
          shadow-[0_0_45px_rgba(34,211,238,.35)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:scale-[1.03]
          sm:w-auto
        "
      >
        Find Nearby Infoscions

        <ArrowRight
          size={20}
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1.5
          "
        />
      </Button>

      {/* Secondary CTA */}

      <button
        onClick={scrollToAbout}
        className="
          group
          flex
          min-h-[68px]
          w-full
          min-w-[280px]
          items-center
          justify-center
          gap-4
          rounded-full
          border
          border-white/10
          bg-white/[0.05]
          px-12
          text-lg
          font-medium
          text-white
          backdrop-blur-2xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-cyan-300/40
          hover:bg-cyan-400/10
          hover:text-cyan-300
          hover:shadow-[0_0_35px_rgba(34,211,238,.22)]
          sm:w-auto
        "
      >
        <Compass
          size={20}
          className="
            transition-transform
            duration-300
            group-hover:rotate-12
          "
        />

        Explore Community
      </button>
    </div>
  );
}