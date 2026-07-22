"use client";

import { useMemo } from "react";

import { useAudio } from "../hooks/useAudio";

export default function AudioStatus() {
  const { status } = useAudio();

  const config = useMemo(() => {
    switch (status) {
      case "IDLE":
        return {
          text: "Idle",
          color: "bg-gray-500",
        };

      case "REQUESTING_PERMISSION":
        return {
          text: "Requesting Microphone...",
          color: "bg-yellow-500",
        };

      case "READY":
        return {
          text: "Ready",
          color: "bg-blue-500",
        };

      case "CALLING":
        return {
          text: "Searching for Partner...",
          color: "bg-cyan-500 animate-pulse",
        };

      case "RINGING":
        return {
          text: "Connecting...",
          color: "bg-indigo-500 animate-pulse",
        };

      case "CONNECTED":
        return {
          text: "Connected",
          color: "bg-green-500",
        };

      case "ENDED":
        return {
          text: "Call Ended",
          color: "bg-red-500",
        };

      case "FAILED":
        return {
          text: "Connection Failed",
          color: "bg-red-700",
        };

      default:
        return {
          text: status,
          color: "bg-gray-500",
        };
    }
  }, [status]);

  return (
    <div className="flex justify-center">
      <div
        className={`
          inline-flex
          items-center
          gap-2
          rounded-full
          px-4
          py-2
          text-sm
          font-medium
          text-white
          ${config.color}
        `}
      >
        <span className="h-2 w-2 rounded-full bg-white" />
        {config.text}
      </div>
    </div>
  );
}