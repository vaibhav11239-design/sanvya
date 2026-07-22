"use client";

import { useEffect, useRef } from "react";

import { useAudio } from "../AudioProvider";

export default function RemoteAudioPlayer() {

  const audioRef =
    useRef<HTMLAudioElement>(null);

  const {
    remoteStream,
    isSpeakerEnabled,
  } = useAudio();

  /*
   * ----------------------------------------
   * Attach Remote Stream
   * ----------------------------------------
   */

  useEffect(() => {

    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (remoteStream) {

      audio.srcObject = remoteStream;

      audio
        .play()
        .catch((error) => {

          console.error(
            "Failed to play remote audio",
            error
          );

        });

    } else {

      audio.srcObject = null;

    }

  }, [remoteStream]);

  /*
   * ----------------------------------------
   * Speaker Toggle
   * ----------------------------------------
   */

  useEffect(() => {

    if (!audioRef.current) {
      return;
    }

    audioRef.current.muted =
      !isSpeakerEnabled;

  }, [isSpeakerEnabled]);

  return (

    <audio
      ref={audioRef}
      autoPlay
      playsInline
    />

  );

}