"use client";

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
  return (
    <div
      className="
        border-t
        border-white/10
        bg-white/[0.03]
        p-5
        backdrop-blur-3xl
      "
    >
      <div className="flex items-end gap-3">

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
            rows={1}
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
              min-h-[54px]
              max-h-40
              w-full
              resize-none
              rounded-2xl
              bg-transparent
              px-5
              py-[15px]
              text-[15px]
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

        <button
          disabled={disabled}
          onClick={onSend}
          className="
            group
            flex
            h-[54px]
            w-[54px]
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
            size={20}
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
          mt-3
          flex
          items-center
          justify-between
          px-2
          text-xs
          text-slate-500
        "
      >

        <span>
          Press{" "}
          <span className="font-medium text-cyan-300">
            Enter
          </span>{" "}
          to send
        </span>

        <span className="flex items-center gap-2">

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