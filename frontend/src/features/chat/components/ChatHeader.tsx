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
        bg-[#0B1220]/70
        px-8
        py-5
        backdrop-blur-3xl
      "
    >
      {/* Left */}

      <div className="flex items-center gap-4">

        {/* Avatar */}

        <div
          className="
            relative
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-cyan-400
            via-sky-400
            to-blue-500
            text-lg
            font-bold
            text-black
            shadow-[0_0_25px_rgba(34,211,238,.30)]
          "
        >
          A

          {!strangerLeft && (
            <span
              className="
                absolute
                bottom-0.5
                right-0.5
                h-3.5
                w-3.5
                rounded-full
                border-2
                border-[#0B1220]
                bg-emerald-400
                animate-pulse
              "
            />
          )}
        </div>

        {/* User Info */}

        <div>

          <h2
            className="
              text-[30px]
              font-semibold
              leading-none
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
              font-medium
              ${
                strangerLeft
                  ? "text-red-400"
                  : "text-emerald-400"
              }
            `}
          >
            {strangerLeft ? (
              <WifiOff size={15} />
            ) : (
              <Wifi size={15} />
            )}

            {strangerLeft
              ? "Offline"
              : "Online"}
          </div>

        </div>

      </div>

      {/* Encryption Badge */}

      <div
        className="
          flex
          items-center
          gap-3
          rounded-xl
          border
          border-cyan-500/20
          bg-cyan-500/10
          px-4
          py-2.5
          backdrop-blur-xl
        "
      >

        <Shield
          size={18}
          className="text-cyan-300"
        />

        <div>

          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.25em]
              text-cyan-300
            "
          >
            Protected
          </p>

          <p
            className="
              text-sm
              font-medium
              text-white
            "
          >
            End-to-End Encrypted
          </p>

        </div>

      </div>

    </header>
  );
}