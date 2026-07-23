export type VideoConnectionStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "disconnected";

export interface VideoState {
  status: VideoConnectionStatus;

  localStream: MediaStream | null;
  remoteStream: MediaStream | null;

  peerConnection: RTCPeerConnection | null;

  cameraEnabled: boolean;

  /*
   * Remote user's camera state
   */
  remoteCameraEnabled: boolean;

  microphoneEnabled: boolean;

  speakerEnabled: boolean;
}

export interface VideoContextType extends VideoState {

  setStatus: React.Dispatch<
    React.SetStateAction<VideoConnectionStatus>
  >;

  setLocalStream: React.Dispatch<
    React.SetStateAction<MediaStream | null>
  >;

  setRemoteStream: React.Dispatch<
    React.SetStateAction<MediaStream | null>
  >;

  setPeerConnection: React.Dispatch<
    React.SetStateAction<RTCPeerConnection | null>
  >;

  setCameraEnabled: React.Dispatch<
    React.SetStateAction<boolean>
  >;

  /*
   * Remote camera setter
   */
  setRemoteCameraEnabled: React.Dispatch<
    React.SetStateAction<boolean>
  >;

  setMicrophoneEnabled: React.Dispatch<
    React.SetStateAction<boolean>
  >;

  setSpeakerEnabled: React.Dispatch<
    React.SetStateAction<boolean>
  >;

}