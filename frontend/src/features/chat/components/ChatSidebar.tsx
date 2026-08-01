"use client";

import {
  LogOut,
  Shield,
  Sparkles,
  MessageCircle,
  Check,
} from "lucide-react";

interface ChatSidebarProps {
  strangerLeft: boolean;
  onLeave: () => void;
}

export default function ChatSidebar({
  strangerLeft,
  onLeave,
}: ChatSidebarProps) {
  return (
    <aside
      className="
        relative
        flex
        flex-col
        border-r
        border-white/10
        bg-[#0B1220]/65
        backdrop-blur-3xl
      "
    >
      {/* Ambient Glow */}

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            -top-24
            -left-24
            h-64
            w-64
            rounded-full
            bg-cyan-500/10
            blur-[120px]
          "
        />

        <div
          className="
            absolute
            bottom-0
            right-0
            h-56
            w-56
            rounded-full
            bg-blue-600/10
            blur-[120px]
          "
        />

      </div>

      {/* Profile */}

      <div
        className="
          relative
          z-10
          border-b
          border-white/10
          p-6
        "
      >

        <div className="flex items-center gap-4">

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
              shadow-[0_0_30px_rgba(34,211,238,.35)]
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

          <div>

            <p
              className="
                text-[11px]
                uppercase
                tracking-[0.3em]
                text-cyan-300
              "
            >
              Anonymous
            </p>

            <h2
              className="
                mt-1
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
                inline-flex
                items-center
                gap-2
                rounded-full
                px-3
                py-1
                text-xs
                font-medium

                ${
                  strangerLeft
                    ? "bg-red-500/10 text-red-400"
                    : "bg-emerald-500/10 text-emerald-400"
                }
              `}
            >

              <span
                className={`
                  h-2
                  w-2
                  rounded-full

                  ${
                    strangerLeft
                      ? "bg-red-400"
                      : "bg-emerald-400 animate-pulse"
                  }
                `}
              />

              {strangerLeft
                ? "Disconnected"
                : "Connected"}

            </div>

          </div>

        </div>

      </div>
            {/* Middle Section */}

      <div
        className="
          relative
          z-10
          flex-1
          overflow-y-auto
          p-5
          space-y-5
        "
      >

        {/* Secure Chat Card */}

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            p-6
            backdrop-blur-xl
          "
        >

          <div className="flex items-center gap-3">

            <Shield
              size={20}
              className="text-cyan-300"
            />

            <h3
              className="
                text-lg
                font-semibold
                text-white
              "
            >
              Secure Chat
            </h3>

          </div>

          <p
            className="
              mt-2
              text-sm
              text-slate-400
            "
          >
            Your conversation is protected at every step.
          </p>

          <div className="mt-6 space-y-4">

            {[
              "Anonymous Identity",
              "End-to-End Encryption",
              "Real-time Messaging",
              "Instant Matching",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3"
              >

                <div
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-full
                    bg-cyan-500/10
                  "
                >

                  <Check
                    size={15}
                    className="text-cyan-300"
                  />

                </div>

                <span
                  className="
                    text-sm
                    text-slate-300
                  "
                >
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* SANVYA Card */}

        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-cyan-400/20
            bg-gradient-to-br
            from-cyan-500/10
            via-sky-500/5
            to-transparent
            p-6
          "
        >

          <div
            className="
              absolute
              -right-12
              -top-12
              h-36
              w-36
              rounded-full
              bg-cyan-400/10
              blur-[70px]
            "
          />

          <div className="relative z-10">

            <div className="flex items-center gap-3">

              <Sparkles
                size={18}
                className="text-cyan-300"
              />

              <span
                className="
                  text-xs
                  font-semibold
                  tracking-[0.30em]
                  text-cyan-300
                "
              >
                SĀNVYA
              </span>

            </div>

            <h3
              className="
                mt-5
                text-2xl
                font-bold
                text-white
              "
            >
              Anonymous Chat Platform
            </h3>

            <div
              className="
                mt-6
                space-y-3
              "
            >

              <div className="flex items-center gap-3">

                <Check
                  size={16}
                  className="text-cyan-300"
                />

                <span className="text-sm text-slate-300">
                  Privacy First
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Check
                  size={16}
                  className="text-cyan-300"
                />

                <span className="text-sm text-slate-300">
                  Secure Messaging
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Check
                  size={16}
                  className="text-cyan-300"
                />

                <span className="text-sm text-slate-300">
                  Instant Matching
                </span>

              </div>

            </div>

            <div
              className="
                mt-8
                flex
                items-center
                gap-3
                text-cyan-300
              "
            >

              <MessageCircle size={18} />

              <span
                className="
                  text-sm
                  font-medium
                "
              >
                Chat Freely →
              </span>

            </div>

          </div>

        </div>

      </div>
            {/* Leave Button */}

      <div
        className="
          relative
          z-10
          border-t
          border-white/10
          p-5
        "
      >

        <button
          onClick={onLeave}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-3xl
            border
            border-red-500/20
            bg-gradient-to-r
            from-red-500/10
            to-red-400/10
            px-5
            py-5
            font-semibold
            text-red-300
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:border-red-400/40
            hover:bg-red-500/20
            hover:shadow-[0_0_25px_rgba(239,68,68,.18)]
            active:scale-95
          "
        >

          <LogOut
            size={18}
            className="
              transition-transform
              duration-300
              group-hover:-translate-x-1
            "
          />

          Leave Conversation

        </button>

        <p
          className="
            mt-4
            text-center
            text-xs
            leading-6
            text-slate-500
          "
        >
          Leaving will permanently end this anonymous conversation.
        </p>

      </div>

    </aside>
  );
}