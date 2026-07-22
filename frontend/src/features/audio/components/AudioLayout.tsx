"use client";

import {
  Phone,
  Mic,
  MicOff,
  Volume2,
  PhoneOff,
} from "lucide-react";

import Card from "@/components/ui/Card";

import { useAudio } from "../hooks/useAudio";

export default function AudioLayout() {
  const {
    status,
    isMuted,
    toggleMute,
    toggleSpeaker,
    startAudio,
    stopAudio,
  } = useAudio();

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-8">
      <Card
        className="
          w-full
          max-w-3xl
          rounded-3xl
          p-10
          text-center
        "
      >
        <div
          className="
            mx-auto
            flex
            h-36
            w-36
            items-center
            justify-center
            rounded-full
            bg-cyan-400/10
          "
        >
          <Phone
            size={60}
            className="text-cyan-300"
          />
        </div>

        <h1
          className="
            mt-10
            text-4xl
            font-bold
            text-white
          "
        >
          Anonymous Audio Call
        </h1>

        <p
          className="
            mt-4
            text-cyan-300
          "
        >
          {status}
        </p>

        <div
          className="
            mt-12
            flex
            justify-center
            gap-6
          "
        >
          <button
            onClick={toggleMute}
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-white/10
              text-white
              transition
              hover:bg-white/20
            "
          >
            {isMuted ? (
              <MicOff size={24} />
            ) : (
              <Mic size={24} />
            )}
          </button>

          <button
            onClick={toggleSpeaker}
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-white/10
              text-white
              transition
              hover:bg-white/20
            "
          >
            <Volume2 size={24} />
          </button>

          <button
            onClick={stopAudio}
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-red-500
              text-white
              transition
              hover:bg-red-600
            "
          >
            <PhoneOff size={24} />
          </button>
        </div>

        <button
          onClick={startAudio}
          className="
            mt-12
            w-full
            rounded-2xl
            bg-cyan-400
            py-4
            text-lg
            font-semibold
            text-black
            transition
            hover:scale-[1.02]
          "
        >
          Start Audio Call
        </button>
      </Card>
    </main>
  );
}