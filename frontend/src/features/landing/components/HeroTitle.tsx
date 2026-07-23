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
            text-6xl
            font-black
            tracking-[0.08em]
            sm:text-7xl
            md:text-8xl
            lg:text-[8rem]
            xl:text-[9rem]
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
                drop-shadow-[0_0_35px_rgba(34,211,238,.45)]
                will-change-transform
              "
            >
              {letter}
            </span>
          ))}
        </h1>
      </div>

      <div className="mt-8 space-y-2 text-center">
        <p
          className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.45em]
            text-cyan-300/90
            sm:text-base
          "
        >
          Built for the Next Generation
        </p>

        <p
          className="
            text-lg
            font-medium
            text-slate-400
            sm:text-xl
          "
        >
          of Infoscions
        </p>
      </div>
    </div>
  );
}