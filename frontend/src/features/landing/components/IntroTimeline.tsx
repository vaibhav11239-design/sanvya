"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useIntro } from "./IntroContext";

gsap.registerPlugin(useGSAP);

export default function IntroTimeline() {
  const scope = useRef<HTMLDivElement | null>(null);
  const { setStage } = useIntro();

  useGSAP(
    () => {
      const tl = gsap.timeline({
  defaults: {
    ease: "power3.out",
  },
});

tl.call(() => setStage("words"));

tl.fromTo(
  ".engineering-word",
  {
    opacity: 0,
    y: 40,
    scale: 0.75,
    filter: "blur(12px)",
  },
  {
    opacity: 0.9,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    stagger: 0.18,
    duration: 0.8,
  }
);

tl.to(".engineering-word", {
  opacity: 0.08,
  y: -25,
  scale: 0.96,
  filter: "blur(5px)",
  stagger: 0.06,
  duration: 1.3,
});

tl.call(() => setStage("hero"));

tl.from(
  ".hero-card",
  {
    opacity: 0,
    y: 90,
    scale: 0.96,
    duration: 1,
    ease: "power4.out",
  },
  "-=0.5"
);

tl.to(
  ".hero-letter",
  {
    opacity: 1,
    y: 0,
    stagger: 0.08,
    duration: 0.6,
    ease: "back.out(1.7)",
  },
  "-=0.35"
);
tl.from(
  ".hero-card p",
  {
    opacity: 0,
    y: 24,
    stagger: 0.12,
    duration: 0.6,
  },
  "-=0.15"
);

tl.from(
  ".hero-buttons",
  {
    opacity: 0,
    y: 25,
    duration: 0.55,
  },
  "-=0.15"
);

tl.from(
  ".hero-card .rounded-full",
  {
    opacity: 0,
    scale: 0.9,
    stagger: 0.05,
    duration: 0.45,
  },
  "-=0.2"
);

tl.call(() => setStage("complete"));
    },
    {
      scope,
      dependencies: [],
    }
  );

  return <div ref={scope} />;
}