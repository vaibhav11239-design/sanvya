"use client";

import { useEffect, useRef } from "react";
import { Send } from "lucide-react";

interface MessageInputProps {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  onSend: () => void;
}

export default function MessageInput({
  value,
  disabled,
  onChange,
  onSend,
}: MessageInputProps) {

  const textareaRef =
    useRef<HTMLTextAreaElement>(null);

  useEffect(() => {

    if (!textareaRef.current) {
      return;
    }

    textareaRef.current.style.height =
      "0px";

    textareaRef.current.style.height =
      `${textareaRef.current.scrollHeight}px`;

  }, [value]);

  return (

    <div
      className="
        border-t
        border-white/10
        bg-white/[0.03]
        p-3
        md:p-5
        backdrop-blur-3xl
      "
    >

      <div
        className="
          flex
          items-end
          gap-2
          md:gap-3
        "
      >

        {/* Input */}

        <div
          className="
            group
            flex-1
            rounded-2xl
            border
            border-white/10
            bg-[#121826]
            transition-all
            duration-300
            focus-within:border-cyan-400
            focus-within:shadow-[0_0_25px_rgba(34,211,238,.18)]
          "
        >

          <textarea
            ref={textareaRef}
            rows={1}
            autoFocus
            value={value}
            disabled={disabled}
            onChange={(e) =>
              onChange(e.target.value)
            }
            onKeyDown={(e) => {

              if (
                e.key === "Enter" &&
                !e.shiftKey
              ) {

                e.preventDefault();

                onSend();

              }

            }}
            placeholder={
              disabled
                ? "Conversation ended"
                : "Type your message..."
            }
            className="
              min-h-[48px]
              md:min-h-[54px]
              max-h-40
              w-full
              resize-none
              overflow-y-auto
              rounded-2xl
              bg-transparent
              px-4
              py-3
              md:px-5
              md:py-[15px]
              text-[14px]
              md:text-[15px]
              leading-6
              text-white
              outline-none
              placeholder:text-slate-600
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          />

        </div>

        {/* Send Button */}
                {/* Send Button */}

        <button
          disabled={
            disabled ||
            !value.trim()
          }
          onClick={onSend}
          className="
            group
            flex
            h-[48px]
            w-[48px]
            md:h-[54px]
            md:w-[54px]
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-br
            from-cyan-500
            via-sky-500
            to-blue-600
            text-black
            shadow-[0_10px_30px_rgba(34,211,238,.35)]
            transition-all
            duration-300
            hover:scale-105
            active:scale-95
            disabled:cursor-not-allowed
            disabled:opacity-40
            disabled:hover:scale-100
          "
        >

          <Send
            size={18}
            className="
              transition-transform
              duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
            "
          />

        </button>

      </div>

      {/* Footer */}

      <div
        className="
          hidden
          md:flex
          mt-3
          items-center
          justify-between
          px-2
          text-xs
          text-slate-500
        "
      >

        <span>

          Press{" "}

          <span
            className="
              font-medium
              text-cyan-300
            "
          >
            Enter
          </span>{" "}

          to send

        </span>

        <span
          className="
            flex
            items-center
            gap-2
          "
        >

          <span
            className="
              h-2
              w-2
              rounded-full
              bg-emerald-400
              animate-pulse
            "
          />

          Secure Connection

        </span>

      </div>

    </div>

  );

}