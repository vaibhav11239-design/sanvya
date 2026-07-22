"use client";

import { AudioProvider } from "./AudioProvider";

import AudioLayout from "./components/AudioLayout";
import RemoteAudioPlayer from "./components/RemoteAudioPlayer";

export default function AudioPage() {
  return (
    <AudioProvider>

      <RemoteAudioPlayer />

      <AudioLayout />

    </AudioProvider>
  );
}