"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import Card from "@/components/ui/Card";
import SearchingAnimation from "./SearchingAnimation";

import { useMatchmaking } from "../MatchmakingProvider";
import { matchmakingWebSocketService } from "@/services/websocket/matchmaking.websocket";

const messages = [
  "Scanning nearby users...",
  "Looking for compatible personalities...",
  "Creating anonymous connection...",
  "Finding meaningful conversations...",
  "Preparing secure channel...",
];

export default function SearchingScreen() {

  const {
    user,
    setRoomId,
    setStep,
  } = useMatchmaking();

  const [messageIndex, setMessageIndex] =
    useState(0);

  const joinedQueue =
    useRef(false);

  const progress = useMemo(
    () =>
      ((messageIndex + 1) /
        messages.length) *
      100,
    [messageIndex]
  );

  useEffect(() => {

    const timer = setInterval(() => {

      setMessageIndex((current) =>
        current >= messages.length - 1
          ? current
          : current + 1
      );

    }, 1200);

    return () => clearInterval(timer);

  }, []);

  useEffect(() => {

    if (!user) {
      return;
    }

    if (joinedQueue.current) {
      return;
    }

    joinedQueue.current = true;

    if (
      !matchmakingWebSocketService.isSubscribed(
        user.userId
      )
    ) {

      matchmakingWebSocketService.connect(() => {

        matchmakingWebSocketService.subscribeToMatch(
          user.userId,
          (match) => {

            joinedQueue.current = false;

            setRoomId(match.roomId);

            setStep("matched");

          }
        );

        matchmakingWebSocketService.joinQueue(user);

      });

    }

    return () => {

      joinedQueue.current = false;

      matchmakingWebSocketService.leaveQueue(
        user.userId
      );

      matchmakingWebSocketService.unsubscribe(
        user.userId
      );

    };

  }, [
    user,
    setRoomId,
    setStep,
  ]);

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
          h-[650px]
          w-[650px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-500/10
          blur-[160px]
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
          bg-black/40
          p-14
          text-center
          shadow-[0_35px_90px_rgba(0,0,0,0.45)]
          backdrop-blur-3xl
        "
      >

        <SearchingAnimation />

        <div className="mt-8">

          <p
            className="
              text-sm
              uppercase
              tracking-[0.35em]
              text-cyan-400
            "
          >
            SANVYA
          </p>

          <h1
            className="
              mt-3
              text-5xl
              font-bold
              leading-tight
              text-white
            "
          >
            Finding your next conversation
          </h1>

          <p
            className="
              mt-5
              h-7
              text-lg
              text-cyan-300
            "
          >
            {messages[messageIndex]}
          </p>

        </div>

        {/* Progress */}

        <div className="mt-12">

          <div
            className="
              mb-3
              flex
              items-center
              justify-between
              text-sm
              text-white/60
            "
          >
            <span>Matching</span>

            <span>
              {Math.round(progress)}%
            </span>
          </div>

          <div
            className="
              h-2.5
              overflow-hidden
              rounded-full
              bg-white/10
            "
          >

            <div
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                via-sky-400
                to-indigo-500
                transition-all
                duration-700
              "
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        {/* Bottom Info */}

        <div
          className="
            mt-10
            flex
            justify-center
            gap-8
            text-sm
            text-white/55
          "
        >

          <div>🔒 End-to-End Secure</div>

          <div>⚡ Instant Matchmaking</div>

          <div>🌍 Anonymous</div>

        </div>

      </Card>

    </main>

  );

}