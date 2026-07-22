"use client";

import { useEffect } from "react";

import Card from "@/components/ui/Card";

import { useMatchmaking } from "../MatchmakingProvider";

export default function MatchFoundCard() {
  const {
    setStep,
    roomId,
    user,
  } = useMatchmaking();

  useEffect(() => {
    if (!user) return;

    const timer = setTimeout(() => {
      switch (user.chatType) {
        case "Audio":
          setStep("audio");
          break;

        case "Video":
          // TODO: Replace when VideoPage is implemented
          setStep("video");
          break;

        default:
          setStep("chat");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [user, setStep]);

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-6">
      <Card
        className="
          w-full
          max-w-2xl
          rounded-3xl
          p-14
          text-center
        "
      >
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-cyan-400/15">
          <div className="h-8 w-8 rounded-full bg-cyan-300 shadow-[0_0_40px_rgba(34,211,238,.9)]" />
        </div>

        <p className="mt-10 text-sm uppercase tracking-[0.45em] text-cyan-300">
          MATCH FOUND
        </p>

        <h2 className="mt-5 text-5xl font-bold text-white">
          Someone is waiting.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-lg text-slate-400">
          Secure room created successfully.
        </p>

        <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
          <p className="text-sm text-cyan-300">
            Room ID
          </p>

          <p className="mt-2 break-all font-mono text-white">
            {roomId}
          </p>
        </div>

        <p className="mt-8 text-slate-400">
          Entering conversation...
        </p>
      </Card>
    </main>
  );
}