"use client";

import { useAudio } from "./useAudio";

export function useMicrophone() {
  const {
    status,
    localStream,
    isMuted,
    requestMicrophone,
    toggleMute,
  } = useAudio();

  return {
    status,

    localStream,

    isMuted,

    requestMicrophone,

    toggleMute,

    hasMicrophone:
      localStream !== null,
  };
}