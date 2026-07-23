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
          max-w-md
          overflow-hidden
          rounded-[32px]
          border
          border-white/10
          bg-[#0B1120]/95
          p-8
          shadow-[0_35px_100px_rgba(0,0,0,.45)]
          backdrop-blur-3xl
        "
      >
        {/* Background Glow */}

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
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-red-500/10
                "
              >
                <AlertTriangle
                  size={28}
                  className="text-red-400"
                />
              </div>

              <div>

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-[0.35em]
                    text-red-400
                  "
                >
                  Warning
                </p>

                <h2
                  className="
                    mt-2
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
              mt-8
              leading-8
              text-slate-400
            "
          >
            Leaving this conversation will permanently end your
            anonymous session. This action cannot be undone and
            your current messages won't be recoverable.
          </p>

          {/* Info Box */}

          <div
            className="
              mt-8
              rounded-2xl
              border
              border-yellow-500/20
              bg-yellow-500/10
              p-4
            "
          >
            <p
              className="
                text-sm
                leading-7
                text-yellow-200
              "
            >
              Your privacy remains protected even after leaving.
              No chat history or personal identity is stored.
            </p>
          </div>

          {/* Buttons */}

          <div className="mt-10 flex gap-4">

            <button
              onClick={onCancel}
              className="
                flex-1
                rounded-2xl
                border
                border-white/10
                bg-white/[0.05]
                py-3.5
                font-medium
                text-white
                transition-all
                duration-300
                hover:bg-white/10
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
                rounded-2xl
                bg-gradient-to-r
                from-red-500
                to-red-600
                py-3.5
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