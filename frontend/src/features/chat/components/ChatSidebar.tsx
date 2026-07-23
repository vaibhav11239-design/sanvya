"use client";

import {
  LogOut,
  Shield,
  Users,
  Sparkles,
  Lock,
  MessageCircle,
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
        bg-white/[0.03]
        backdrop-blur-3xl
      "
    >
      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            -top-28
            -left-24
            h-72
            w-72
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
            h-60
            w-60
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
          p-8
        "
      >

        <div className="flex items-center gap-5">

          <div
            className="
              relative
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-gradient-to-br
              from-cyan-400
              via-sky-400
              to-blue-500
              text-3xl
              font-bold
              text-black
              shadow-[0_0_45px_rgba(34,211,238,.35)]
            "
          >
            A

            {!strangerLeft && (
              <span
                className="
                  absolute
                  bottom-1
                  right-1
                  h-5
                  w-5
                  rounded-full
                  border-4
                  border-[#08101C]
                  bg-emerald-400
                  animate-pulse
                "
              />
            )}
          </div>

          <div>

            <p
              className="
                text-xs
                uppercase
                tracking-[0.35em]
                text-cyan-300
              "
            >
              Anonymous
            </p>

            <h2
              className="
                mt-2
                text-3xl
                font-bold
                text-white
              "
            >
              Stranger
            </h2>

            <div
              className={`
                mt-3
                inline-flex
                items-center
                gap-2
                rounded-full
                px-3
                py-1
                text-xs
                font-semibold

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
                : "Secure Connection"}

            </div>

          </div>

        </div>

      </div>

      {/* Feature Cards */}

      <div
        className="
          relative
          z-10
          flex-1
          space-y-5
          overflow-y-auto
          p-6
        "
      >

        {/* Privacy */}

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            p-5
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:border-cyan-400/30
            hover:bg-cyan-500/[0.05]
          "
        >

          <div className="flex items-center gap-3">

            <Shield
              size={20}
              className="text-cyan-400"
            />

            <h3
              className="
                font-semibold
                text-white
              "
            >
              Privacy
            </h3>

          </div>

          <p
            className="
              mt-4
              text-sm
              leading-7
              text-slate-400
            "
          >
            Your identity is never shared.
            Every session stays completely
            anonymous.
          </p>

        </div>

        {/* Encryption */}

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            p-5
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:border-cyan-400/30
            hover:bg-cyan-500/[0.05]
          "
        >

          <div className="flex items-center gap-3">

            <Lock
              size={20}
              className="text-cyan-400"
            />

            <h3
              className="
                font-semibold
                text-white
              "
            >
              Encryption
            </h3>

          </div>

          <p
            className="
              mt-4
              text-sm
              leading-7
              text-slate-400
            "
          >
            Messages travel through a secure
            encrypted channel for private
            conversations.
          </p>

        </div>
                {/* Community */}

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.04]
            p-5
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:border-cyan-400/30
            hover:bg-cyan-500/[0.05]
          "
        >

          <div className="flex items-center gap-3">

            <Users
              size={20}
              className="text-cyan-400"
            />

            <h3
              className="
                font-semibold
                text-white
              "
            >
              Community
            </h3>

          </div>

          <p
            className="
              mt-4
              text-sm
              leading-7
              text-slate-400
            "
          >
            Meet people from around the world,
            start meaningful conversations,
            and leave whenever you wish.
          </p>

        </div>

        {/* SANVYA */}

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
              -top-10
              -right-10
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
                size={20}
                className="text-cyan-300"
              />

              <span
                className="
                  text-xs
                  font-semibold
                  tracking-[0.3em]
                  text-cyan-300
                "
              >
                SANVYA
              </span>

            </div>

            <h3
              className="
                mt-4
                text-xl
                font-bold
                text-white
              "
            >
              Premium Anonymous Chat
            </h3>

            <p
              className="
                mt-4
                text-sm
                leading-7
                text-slate-300
              "
            >
              Secure conversations powered
              with real-time messaging,
              modern design and complete
              anonymity.
            </p>

            <div
              className="
                mt-6
                flex
                items-center
                gap-2
                text-cyan-300
              "
            >

              <MessageCircle size={18} />

              <span className="text-sm">
                Chat Freely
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
          p-6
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
            rounded-2xl
            border
            border-red-500/20
            bg-red-500/10
            px-5
            py-4
            font-medium
            text-red-300
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:border-red-400/40
            hover:bg-red-500/20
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

      </div>

    </aside>

  );
}