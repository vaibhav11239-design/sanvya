"use client";

const letters = ["S", "Ā", "N", "V", "Y", "A"];

export default function HeroTitle() {
  return (
    <div className="overflow-hidden text-center">
      {/* Logo */}

      <div className="flex justify-center">
        <h1
          className="
            flex
            flex-wrap
            justify-center
            leading-none
            font-black
            tracking-[0.10em]
            text-7xl
            sm:text-8xl
            md:text-[7rem]
            lg:text-[8.5rem]
            xl:text-[10rem]
          "
        >
          {letters.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="
                hero-letter
                relative
                inline-block
                bg-gradient-to-b
                from-white
                via-cyan-100
                to-cyan-400
                bg-clip-text
                text-transparent
                opacity-0
                drop-shadow-[0_0_40px_rgba(34,211,238,.55)]
                transition-all
                duration-500
                hover:scale-110
                will-change-transform
              "
            >
              {letter}
            </span>
          ))}
        </h1>
      </div>

      {/* Decorative Glow */}

      <div
        className="
          mx-auto
          mt-5
          h-px
          w-40
          bg-gradient-to-r
          from-transparent
          via-cyan-300/60
          to-transparent
        "
      />

      {/* Subtitle */}

      <div className="mt-8 space-y-4">
        <p
          className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.55em]
            text-cyan-300/90
            sm:text-base
          "
        >
          Built for the Next Generation
        </p>

        <p
          className="
            mx-auto
            max-w-xl
            text-lg
            leading-8
            text-slate-400
            sm:text-xl
          "
        >
          Connecting future Infoscions before they step into
          the Infosys campus.
        </p>
      </div>
    </div>
  );
}