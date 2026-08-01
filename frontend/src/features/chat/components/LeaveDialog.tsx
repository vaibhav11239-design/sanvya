"use client";

import { X, LogOut, AlertTriangle } from "lucide-react";

interface LeaveDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function LeaveDialog({
  open,
  onCancel,
  onConfirm,
}: LeaveDialogProps) {
  if (!open) return null;

  return (
    <div
      className="
        absolute
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        backdrop-blur-md
        animate-in
        fade-in
        duration-300
      "
    >
      <div
        className="
          relative
          w-full
          max-w-[430px]
          overflow-hidden
          rounded-[34px]
          border
          border-white/10
          bg-[#0B1120]/95
          p-8
          shadow-[0_35px_100px_rgba(0,0,0,.45)]
          backdrop-blur-3xl"
        >
        {/* Ambient Glow */}

        <div
          className="
            absolute
            -top-20
            -right-20
            h-48
            w-48
            rounded-full
            bg-red-500/10
            blur-[100px]
          "
        />

        <div
          className="
            absolute
            -bottom-20
            -left-20
            h-48
            w-48
            rounded-full
            bg-cyan-500/10
            blur-[100px]
          "
        />

        <div className="relative z-10">

          {/* Header */}

          <div className="flex items-start justify-between">

            <div className="flex items-center gap-4">

              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  bg-red-500/10
                "
              >
                <AlertTriangle
                  size={30}
                  className="text-red-400"
                />
              </div>

              <div>

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.35em]
                    text-red-400
                  "
                >
                  Warning
                </p>

                <h2
                  className="
                    mt-1
                    text-3xl
                    font-bold
                    text-white
                  "
                >
                  Leave Chat?
                </h2>

              </div>

            </div>

            <button
              onClick={onCancel}
              className="
                rounded-full
                border
                border-white/10
                bg-white/5
                p-2.5
                text-slate-400
                transition-all
                duration-300
                hover:rotate-90
                hover:bg-white/10
                hover:text-white
              "
            >
              <X size={18} />
            </button>

          </div>

          {/* Description */}

          <p
            className="
              mt-7
              leading-7
              text-slate-400
            "
          >
            Leaving will immediately end this anonymous conversation.
            Once you leave, you won't be able to reconnect with this stranger.
          </p>

          {/* Features */}

          <div className="mt-7 space-y-4">

            {[
              "Your identity always remains anonymous.",
              "Messages cannot be recovered later.",
              "You can start a new conversation anytime.",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3"
              >

                <div
                  className="
                    h-2
                    w-2
                    rounded-full
                    bg-cyan-300
                  "
                />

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

          {/* Divider */}

          <div
            className="
              mt-8
              h-px
              bg-white/10
            "
          />

          {/* Buttons */}

          <div className="mt-8 flex gap-4">

            <button
              onClick={onCancel}
              className="
                flex-1
                rounded-3xl
                border
                border-white/10
                bg-white/[0.05]
                py-4
                font-medium
                text-white
                transition-all
                duration-300
                hover:bg-white/10
                hover:border-cyan-300/20
              "
            >
              Stay Here
            </button>

            <button
              onClick={onConfirm}
              className="
                flex
                flex-1
                items-center
                justify-center
                gap-2
                rounded-3xl
                bg-gradient-to-r
                from-red-500
                to-red-600
                py-4
                font-semibold
                text-white
                shadow-[0_12px_35px_rgba(239,68,68,.35)]
                transition-all
                duration-300
                hover:scale-[1.03]
                hover:shadow-[0_18px_40px_rgba(239,68,68,.45)]
                active:scale-95
              "
            >
              <LogOut size={18} />

              Leave Chat

            </button>

          </div>

        </div>

      </div>

    </div>
  );
}