"use client";

import Button from "@/components/ui/Button";
import { useAppFlow } from "@/providers/AppFlowProvider";

export default function HeroButtons() {
  const { navigate } = useAppFlow();

  return (
    <div className="hero-buttons mt-12 flex justify-center gap-5">
      <Button
        onClick={() => navigate("details")}
      >
        Get Started
      </Button>

      <button
        className="
          rounded-full
          border
          border-white/10
          px-8
          py-4
          text-white
          transition-all
          duration-300
          hover:border-cyan-300
          hover:bg-white/5
        "
      >
        Learn More
      </button>
    </div>
  );
}