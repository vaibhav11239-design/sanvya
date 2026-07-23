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
        gap-5
        sm:flex-row
      "
    >
      <Button
        onClick={() => navigate("details")}
        className="
          group
          flex
          w-full
          items-center
          justify-center
          gap-3
          rounded-full
          px-10
          py-4
          text-base
          font-semibold
          shadow-[0_0_35px_rgba(34,211,238,0.22)]
          transition-all
          duration-300
          hover:-translate-y-1
          sm:w-auto
        "
      >
        Find Nearby Infoscions

        <ArrowRight
          size={18}
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </Button>

      <button
        onClick={scrollToAbout}
        className="
          group
          flex
          w-full
          items-center
          justify-center
          gap-3
          rounded-full
          border
          border-white/10
          bg-white/[0.05]
          px-10
          py-4
          text-base
          font-medium
          text-white
          backdrop-blur-2xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-cyan-300/40
          hover:bg-cyan-400/10
          hover:text-cyan-300
          hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]
          sm:w-auto
        "
      >
        <Compass
          size={18}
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