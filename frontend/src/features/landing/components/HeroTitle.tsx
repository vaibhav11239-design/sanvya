"use client";

const letters = ["S", "Ā", "N", "V", "Y", "A"];

export default function HeroTitle() {
  return (
    <div className="flex justify-center overflow-hidden">
      <h1 className="flex text-7xl font-black tracking-[0.25em] md:text-9xl">
        {letters.map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            className="
              hero-letter
              inline-block
              bg-gradient-to-b
              from-white
              via-cyan-200
              to-cyan-400
              bg-clip-text
              text-transparent
              opacity-0
              will-change-transform
              drop-shadow-[0_0_25px_rgba(34,211,238,.35)]
            "
          >
            {letter}
          </span>
        ))}
      </h1>
    </div>
  );
}