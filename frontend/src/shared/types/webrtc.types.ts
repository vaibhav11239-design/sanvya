export interface WebRTCOffer {
  roomId: string;
  senderId: string;
  offer: RTCSessionDescriptionInit;
}

export interface WebRTCAnswer {
  roomId: string;
  senderId: string;
  answer: RTCSessionDescriptionInit;
}

export interface IceCandidateMessage {
  roomId: string;
  senderId: string;
  candidate: RTCIceCandidateInit;
}

export interface CallEndMessage {
  roomId: string;
  senderId: string;
}

/*
 * ----------------------------------------
 * Camera State
 * ----------------------------------------
 */

export interface CameraStateMessage {
  roomId: string;
  senderId: string;
  enabled: boolean;
}