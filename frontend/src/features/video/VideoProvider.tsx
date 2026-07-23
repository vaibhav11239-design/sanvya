import {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  VideoConnectionStatus,
  VideoContextType,
} from "./video.types";

const VideoContext =
  createContext<VideoContextType | null>(null);

type VideoProviderProps = {
  children: ReactNode;
};

export function VideoProvider({
  children,
}: VideoProviderProps) {

  const [status, setStatus] =
    useState<VideoConnectionStatus>("idle");

  const [localStream, setLocalStream] =
    useState<MediaStream | null>(null);

  const [remoteStream, setRemoteStream] =
    useState<MediaStream | null>(null);

  const [peerConnection, setPeerConnection] =
    useState<RTCPeerConnection | null>(null);

  const [cameraEnabled, setCameraEnabled] =
    useState(true);

  /*
   * Remote user's camera state
   */
  const [remoteCameraEnabled, setRemoteCameraEnabled] =
    useState(true);

  const [microphoneEnabled, setMicrophoneEnabled] =
    useState(true);

  const [speakerEnabled, setSpeakerEnabled] =
    useState(true);

  const value = useMemo(
    () => ({

      status,
      localStream,
      remoteStream,
      peerConnection,

      cameraEnabled,
      remoteCameraEnabled,
      microphoneEnabled,
      speakerEnabled,

      setStatus,

      setLocalStream,
      setRemoteStream,
      setPeerConnection,

      setCameraEnabled,
      setRemoteCameraEnabled,
      setMicrophoneEnabled,
      setSpeakerEnabled,

    }),
    [

      status,

      localStream,
      remoteStream,
      peerConnection,

      cameraEnabled,
      remoteCameraEnabled,
      microphoneEnabled,
      speakerEnabled,

    ]
  );

  return (

    <VideoContext.Provider value={value}>

      {children}

    </VideoContext.Provider>

  );

}

export function useVideoContext() {

  const context =
    useContext(VideoContext);

  if (!context) {

    throw new Error(
      "useVideoContext must be used within VideoProvider"
    );

  }

  return context;

}