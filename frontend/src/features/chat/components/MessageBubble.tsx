"use client";

interface Message {
  senderId: string;
  content: string;
  timestamp: string;
  type?: string;
}

interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
}

export default function MessageBubble({
  message,
  isMe,
}: MessageBubbleProps) {
  return (
    <div
      className={`flex ${
        isMe
          ? "justify-end"
          : "justify-start"
      } animate-[fadeIn_.25s_ease]`}
    >
      <div
        className="
          flex
          max-w-[72%]
          flex-col
        "
      >
        {/* Sender */}

        <span
          className={`mb-2 text-xs font-medium tracking-wide ${
            isMe
              ? "text-right text-cyan-300"
              : "text-slate-400"
          }`}
        >
          {isMe ? "You" : "Anonymous"}
        </span>

        {/* Bubble */}

        <div
          className={`
            relative
            overflow-hidden
            rounded-3xl
            px-6
            py-4
            shadow-xl
            transition-all
            duration-300
            hover:scale-[1.015]

            ${
              isMe
                ? `
                  rounded-br-lg
                  bg-gradient-to-br
                  from-cyan-400
                  via-sky-400
                  to-blue-500
                  text-black
                  shadow-[0_12px_35px_rgba(34,211,238,.35)]
                `
                : `
                  rounded-bl-lg
                  border
                  border-white/10
                  bg-white/[0.05]
                  text-white
                  backdrop-blur-xl
                `
            }
          `}
        >
          {/* Shine */}

          <div
            className={`
              pointer-events-none
              absolute
              inset-0
              opacity-20

              ${
                isMe
                  ? "bg-gradient-to-br from-white/40 via-transparent to-transparent"
                  : "bg-gradient-to-br from-white/10 via-transparent to-transparent"
              }
            `}
          />

          <div className="relative z-10">

            <p
              className="
                whitespace-pre-wrap
                break-words
                leading-7
              "
            >
              {message.content}
            </p>

            <div
              className="
                mt-4
                flex
                justify-end
              "
            >
              <span
                className="
                  text-[11px]
                  font-medium
                  opacity-60
                "
              >
                {new Date(
                  message.timestamp
                ).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}