"use client";

import Button from "@/components/ui/Button";
import { useAppFlow } from "@/providers/AppFlowProvider";

export default function HeroButtons() {
  const { navigate } = useAppFlow();

  const scrollToAbout = () => {
    document
      .getElementById("about")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <div
      className="
        hero-buttons
        mt-12
        flex
        flex-col
        items-center
        justify-center
        gap-4
        sm:flex-row
      "
    >
      <Button
        className="
          w-full
          sm:w-auto
          px-8
          py-4
          text-base
          font-semibold
        "
        onClick={() => navigate("details")}
      >
        🚀 Find Nearby Infoscions
      </Button>

      <button
        onClick={scrollToAbout}
        className="
          w-full
          sm:w-auto
          rounded-full
          border
          border-white/10
          bg-white/5
          px-8
          py-4
          text-base
          font-medium
          text-white
          backdrop-blur-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-cyan-300
          hover:bg-cyan-400/10
          hover:text-cyan-300
          hover:shadow-[0_0_30px_rgba(34,211,238,.18)]
        "
      >
        Learn More
      </button>
    </div>
  );
}