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

  /*
   * Prevent duplicate queue join.
   */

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

    /*
     * Already joined queue.
     */

    if (joinedQueue.current) {
      return;
    }

    joinedQueue.current = true;

    if (!matchmakingWebSocketService.isSubscribed(user.userId)) {

    matchmakingWebSocketService.connect(() => {

        matchmakingWebSocketService.subscribeToMatch(
            user.userId,
            (match) => {
                console.log("🎉 Match callback fired");
                console.log(match);

                joinedQueue.current = false;

                setRoomId(match.roomId);

                console.log("➡ Setting matched");

                setStep("matched");
            }
        );
        console.log("📨 Joining queue...");

        matchmakingWebSocketService.joinQueue(user);

    });

}

    return () => {
        joinedQueue.current = false;

        if (user) {
            matchmakingWebSocketService.leaveQueue(user.userId);
            matchmakingWebSocketService.unsubscribe(user.userId);
        }
    };

  }, [
    user,
    setRoomId,
    setStep,
  ]);

  return (

    <main className="relative z-10 flex min-h-screen items-center justify-center px-6">

      <Card
        className="
          w-full
          max-w-3xl
          overflow-hidden
          rounded-3xl
          p-14
          text-center
        "
      >

        <SearchingAnimation />

        <h2
          className="
            mt-4
            text-5xl
            font-bold
            text-white
          "
        >
          Finding Someone...
        </h2>

        <p
          className="
            mt-5
            h-8
            text-lg
            text-cyan-300
          "
        >
          {messages[messageIndex]}
        </p>

        <div
          className="
            mt-10
            h-2
            overflow-hidden
            rounded-full
            bg-white/10
          "
        >

          <div
            className="
              h-full
              rounded-full
              bg-cyan-400
              transition-all
              duration-700
            "
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </Card>

    </main>

  );

}