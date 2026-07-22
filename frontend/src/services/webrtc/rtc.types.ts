/*
 * ============================================
 * WebRTC Signalling Event Types
 * ============================================
 */

export type RTCSignalType =
  | "CALL_REQUEST"
  | "CALL_ACCEPTED"
  | "CALL_REJECTED"
  | "OFFER"
  | "ANSWER"
  | "ICE"
  | "CALL_ENDED";

/*
 * ============================================
 * Base Signalling Message
 * ============================================
 */

export interface RTCSignalMessage {
  roomId: string;

  senderId: string;

  receiverId: string;

  type: RTCSignalType;

  timestamp: string;
}

/*
 * ============================================
 * SDP Offer
 * ============================================
 */

export interface RTCOfferMessage
  extends RTCSignalMessage {
  offer: RTCSessionDescriptionInit;
}

/*
 * ============================================
 * SDP Answer
 * ============================================
 */

export interface RTCAnswerMessage
  extends RTCSignalMessage {
  answer: RTCSessionDescriptionInit;
}

/*
 * ============================================
 * ICE Candidate
 * ============================================
 */

export interface RTCIceCandidateMessage
  extends RTCSignalMessage {
  candidate: RTCIceCandidateInit;
}

/*
 * ============================================
 * Call Request
 * ============================================
 */

export interface RTCCallRequestMessage
  extends RTCSignalMessage {}

/*
 * ============================================
 * Call Accepted
 * ============================================
 */

export interface RTCCallAcceptedMessage
  extends RTCSignalMessage {}

/*
 * ============================================
 * Call Rejected
 * ============================================
 */

export interface RTCCallRejectedMessage
  extends RTCSignalMessage {}

/*
 * ============================================
 * Call Ended
 * ============================================
 */

export interface RTCCallEndedMessage
  extends RTCSignalMessage {}