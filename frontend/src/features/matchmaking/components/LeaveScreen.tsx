"use client";

import Card from "@/components/ui/Card";
import { useMatchmaking } from "../MatchmakingProvider";

export default function LeaveScreen() {
  const {
    user,
    setStep,
    setRoomId,
  } = useMatchmaking();

  function handleFindAnother() {
    if (!user) {
      setStep("details");
      return;
    }

    setRoomId(null);

    setStep("searching");
  }

  function handleHome() {
    setRoomId(null);

    setStep("details");
  }

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-6">

      <Card
        className="
          w-full
          max-w-xl
          rounded-3xl
          p-12
          text-center
        "
      >

        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">
          Conversation Ended
        </p>

        <h1 className="mt-4 text-5xl font-bold text-white">
          You left the chat
        </h1>

        <p className="mt-6 text-slate-400">
          Would you like to meet someone new or return to home?
        </p>

        <div className="mt-12 flex gap-5">

          <button
            onClick={handleFindAnother}
            className="
              flex-1
              rounded-2xl
              bg-cyan-400
              py-4
              font-semibold
              text-black
              transition
              hover:scale-[1.02]
            "
          >
            Find New Stranger
          </button>

          <button
            onClick={handleHome}
            className="
              flex-1
              rounded-2xl
              border
              border-white/10
              bg-white/5
              py-4
              text-white
              transition
              hover:bg-white/10
            "
          >
            Back Home
          </button>

        </div>

      </Card>

    </main>
  );
}