"use client";

const letters = ["S", "Ā", "N", "V", "Y", "A"];

export default function HeroTitle() {
  return (
    <div className="overflow-hidden">
      <div className="flex justify-center">
        <h1
          className="
            flex
            flex-wrap
            justify-center
            text-5xl
            font-black
            tracking-[0.12em]
            sm:text-6xl
            md:text-8xl
            lg:text-9xl
            md:tracking-[0.22em]
          "
        >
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
                drop-shadow-[0_0_30px_rgba(34,211,238,.45)]
              "
            >
              {letter}
            </span>
          ))}
        </h1>
      </div>

      <p
        className="
          mt-5
          text-center
          text-sm
          font-medium
          uppercase
          tracking-[0.35em]
          text-cyan-300/90
          sm:text-base
        "
      >
        Built for the Next Generation of Infoscions
      </p>
    </div>
  );
}