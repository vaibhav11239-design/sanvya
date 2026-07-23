"use client";

import {
  Shield,
  Wifi,
  WifiOff,
} from "lucide-react";

interface ChatHeaderProps {
  strangerLeft: boolean;
}

export default function ChatHeader({
  strangerLeft,
}: ChatHeaderProps) {
  return (
    <header
      className="
        relative
        flex
        items-center
        justify-between
        border-b
        border-white/10
        bg-white/[0.03]
        px-8
        py-6
        backdrop-blur-3xl
      "
    >
      {/* Left */}

      <div className="flex items-center gap-5">

        <div
          className="
            relative
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-cyan-400
            via-sky-400
            to-blue-500
            text-xl
            font-bold
            text-black
            shadow-[0_0_35px_rgba(34,211,238,.35)]
          "
        >
          A

          {!strangerLeft && (
            <span
              className="
                absolute
                bottom-1
                right-1
                h-4
                w-4
                rounded-full
                border-2
                border-[#08101C]
                bg-emerald-400
                animate-pulse
              "
            />
          )}

        </div>

        <div>

          <h2
            className="
              text-2xl
              font-bold
              text-white
            "
          >
            Stranger
          </h2>

          <div
            className={`
              mt-2
              flex
              items-center
              gap-2
              text-sm
              ${
                strangerLeft
                  ? "text-red-400"
                  : "text-emerald-400"
              }
            `}
          >

            {strangerLeft ? (
              <WifiOff size={16} />
            ) : (
              <Wifi size={16} />
            )}

            {strangerLeft
              ? "Offline"
              : "Online"}

          </div>

        </div>

      </div>

      {/* Right */}

      <div
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-cyan-400/20
          bg-cyan-500/10
          px-5
          py-3
          text-cyan-300
          backdrop-blur-xl
        "
      >

        <Shield size={18} />

        <div>

          <p
            className="
              text-xs
              uppercase
              tracking-[0.25em]
            "
          >
            Protected
          </p>

          <p
            className="
              text-sm
              font-medium
            "
          >
            End-to-End Encrypted
          </p>

        </div>

      </div>

    </header>
  );
}