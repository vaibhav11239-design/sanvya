"use client";

import {
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Volume2,
  VolumeX,
} from "lucide-react";

import { useAudio } from "../hooks/useAudio";

export default function AudioControls() {
  const {
    status,
    isMuted,
    isSpeakerEnabled,
    toggleMute,
    toggleSpeaker,
    startAudio,
    stopAudio,
  } = useAudio();

  const inCall =
    status === "CALLING" ||
    status === "RINGING" ||
    status === "CONNECTED";

  return (
    <div className="flex flex-col items-center gap-8">

      <div className="flex items-center gap-5">

        <button
          onClick={toggleMute}
          disabled={!inCall}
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
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          {isMuted ? (
            <MicOff size={26} />
          ) : (
            <Mic size={26} />
          )}
        </button>

        <button
          onClick={toggleSpeaker}
          disabled={!inCall}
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
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          {isSpeakerEnabled ? (
            <Volume2 size={26} />
          ) : (
            <VolumeX size={26} />
          )}
        </button>

        <button
          onClick={stopAudio}
          disabled={!inCall}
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
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <PhoneOff size={26} />
        </button>

      </div>

      <button
        onClick={startAudio}
        disabled={inCall}
        className="
          flex
          items-center
          justify-center
          gap-3
          rounded-2xl
          bg-cyan-400
          px-8
          py-4
          text-lg
          font-semibold
          text-black
          transition
          hover:scale-105
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <Phone size={22} />
        Start Audio Call
      </button>

    </div>
  );
}