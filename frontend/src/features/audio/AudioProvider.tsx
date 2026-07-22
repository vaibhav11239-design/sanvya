"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import type {
  AudioContextType,
  AudioStatus,
} from "./audio.types";

const AudioContext =
  createContext<AudioContextType>({
    status: "IDLE",
    setStatus: () => {},

    isMuted: false,
    setMuted: () => {},

    isSpeakerEnabled: true,
    setSpeakerEnabled: () => {},

    localStream: null,
    setLocalStream: () => {},

    remoteStream: null,
    setRemoteStream: () => {},

    peerConnection: null,
    setPeerConnection: () => {},
  });

export function AudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [status, setStatus] =
    useState<AudioStatus>("IDLE");

  const [isMuted, setMuted] =
    useState(false);

  const [
    isSpeakerEnabled,
    setSpeakerEnabled,
  ] = useState(true);

  const [localStream, setLocalStream] =
    useState<MediaStream | null>(null);

  const [remoteStream, setRemoteStream] =
    useState<MediaStream | null>(null);

  const [
    peerConnection,
    setPeerConnection,
  ] =
    useState<RTCPeerConnection | null>(
      null
    );

  const value = useMemo(
    () => ({
      status,
      setStatus,

      isMuted,
      setMuted,

      isSpeakerEnabled,
      setSpeakerEnabled,

      localStream,
      setLocalStream,

      remoteStream,
      setRemoteStream,

      peerConnection,
      setPeerConnection,
    }),
    [
      status,
      isMuted,
      isSpeakerEnabled,
      localStream,
      remoteStream,
      peerConnection,
    ]
  );

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}