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
      }`}
    >

      <div
        className="
          flex
          max-w-[88%]
          sm:max-w-[82%]
          md:max-w-[68%]
          lg:max-w-[60%]
          xl:max-w-[52%]
          flex-col
        "
      >

        {/* Sender */}

        <span
          className={`mb-1 px-2 text-[10px] md:text-[11px] font-medium ${
            isMe
              ? "text-right text-cyan-300"
              : "text-slate-500"
          }`}
        >
          {isMe ? "You" : "Anonymous"}
        </span>

        {/* Bubble */}

        <div
          className={`relative overflow-hidden transition-all duration-200 ${
            isMe
              ? `
                rounded-[20px]
                md:rounded-[24px]
                rounded-br-md
                bg-gradient-to-br
                from-cyan-500
                via-sky-500
                to-blue-600
                text-white
                shadow-[0_10px_24px_rgba(34,211,238,.22)]
              `
              : `
                rounded-[24px]
                rounded-bl-md
                border
                border-white/10
                bg-[#161E2A]
                text-slate-100
                shadow-[0_8px_18px_rgba(0,0,0,.20)]
              `
          }`}
        >

          {/* Shine */}

          <div
            className={`
              pointer-events-none
              absolute
              inset-0
              ${
                isMe
                  ? "bg-gradient-to-br from-white/15 via-transparent to-transparent"
                  : "bg-gradient-to-br from-white/5 via-transparent to-transparent"
              }
            `}
          />

          <div
            className="
              relative
              z-10
              px-4
              py-3
              md:px-5
              md:pt-4
              md:pb-3
            "
          >

            {/* Message */}

            <p
              className="
                whitespace-pre-wrap
                break-words
                text-[14px]
                md:text-[15px]
                leading-6
                md:leading-7
                font-normal
                tracking-[0.01em]
              "
              style={{
                overflowWrap: "anywhere",
              }}
            >
              {message.content}
            </p>
                        {/* Footer */}

            <div
              className="
                mt-3
                flex
                justify-end
              "
            >

              <span
                className={`
                  text-[10px]
                  md:text-[11px]
                  ${
                    isMe
                      ? "text-cyan-100/80"
                      : "text-slate-400"
                  }
                `}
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