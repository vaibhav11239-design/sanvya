export type AudioStatus =
  | "IDLE"
  | "REQUESTING_PERMISSION"
  | "READY"
  | "CALLING"
  | "RINGING"
  | "CONNECTED"
  | "ENDED"
  | "FAILED";

export type AudioContextType = {
  status: AudioStatus;
  setStatus: React.Dispatch<
    React.SetStateAction<AudioStatus>
  >;

  isMuted: boolean;
  setMuted: React.Dispatch<
    React.SetStateAction<boolean>
  >;

  isSpeakerEnabled: boolean;
  setSpeakerEnabled: React.Dispatch<
    React.SetStateAction<boolean>
  >;

  localStream: MediaStream | null;
  setLocalStream: React.Dispatch<
    React.SetStateAction<MediaStream | null>
  >;

  remoteStream: MediaStream | null;
  setRemoteStream: React.Dispatch<
    React.SetStateAction<MediaStream | null>
  >;

  peerConnection: RTCPeerConnection | null;
  setPeerConnection: React.Dispatch<
    React.SetStateAction<RTCPeerConnection | null>
  >;
};