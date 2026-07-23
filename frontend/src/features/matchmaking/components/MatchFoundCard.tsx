"use client";

import { useEffect, useState } from "react";

import Card from "@/components/ui/Card";

import { useMatchmaking } from "../MatchmakingProvider";

export default function MatchFoundCard() {

  const {
    setStep,
    roomId,
    user,
  } = useMatchmaking();

  const [countdown, setCountdown] =
    useState(3);

  useEffect(() => {

    if (!user) return;

    const interval = setInterval(() => {

      setCountdown((value) => {

        if (value <= 1) {

          clearInterval(interval);

          switch (user.chatType) {

            case "Audio":
              setStep("audio");
              break;

            case "Video":
              setStep("video");
              break;

            default:
              setStep("chat");

          }

          return 0;

        }

        return value - 1;

      });

    }, 1000);

    return () => clearInterval(interval);

  }, [user, setStep]);

  return (

    <main
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-[#030712]
        px-6
      "
    >

      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-emerald-500/10
          blur-[180px]
        "
      />

      <Card
        className="
          relative
          z-20
          w-full
          max-w-2xl
          rounded-[34px]
          border
          border-white/10
          bg-black/45
          p-14
          text-center
          shadow-[0_35px_90px_rgba(0,0,0,0.45)]
          backdrop-blur-3xl
        "
      >

        {/* Animated Ring */}

        <div className="relative mx-auto flex h-36 w-36 items-center justify-center">

          <div
            className="
              absolute
              inset-0
              animate-ping
              rounded-full
              bg-emerald-400/20
            "
          />

          <div
            className="
              absolute
              inset-3
              animate-pulse
              rounded-full
              bg-emerald-400/15
            "
          />

          <div
            className="
              relative
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-emerald-500
              text-5xl
              shadow-[0_0_50px_rgba(34,197,94,.7)]
            "
          >
            ✓
          </div>

        </div>

        <p
          className="
            mt-10
            text-sm
            uppercase
            tracking-[0.45em]
            text-emerald-400
          "
        >
          MATCH FOUND
        </p>

        <h1
          className="
            mt-5
            text-5xl
            font-bold
            text-white
          "
        >
          You're Connected!
        </h1>

        <p
          className="
            mx-auto
            mt-6
            max-w-lg
            text-lg
            text-slate-400
          "
        >
          We've successfully found a conversation partner and created a secure room.
        </p>

        <div
          className="
            mt-10
            rounded-3xl
            border
            border-emerald-400/20
            bg-emerald-500/10
            p-6
          "
        >

          <p className="text-sm text-emerald-300">
            Secure Room ID
          </p>

          <p
            className="
              mt-3
              break-all
              font-mono
              text-sm
              text-white
            "
          >
            {roomId}
          </p>

        </div>

        <div className="mt-10">

          <p className="text-white/60">
            Joining conversation in
          </p>

          <div
            className="
              mt-5
              text-7xl
              font-black
              text-emerald-400
            "
          >
            {countdown}
          </div>

        </div>

      </Card>

    </main>

  );

}