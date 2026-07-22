/*
 * ============================================
 * Audio Status
 * ============================================
 */

export const AUDIO_STATUS = {
  IDLE: "IDLE",

  REQUESTING_PERMISSION:
    "REQUESTING_PERMISSION",

  READY: "READY",

  CALLING: "CALLING",

  RINGING: "RINGING",

  CONNECTED: "CONNECTED",

  ENDED: "ENDED",

  FAILED: "FAILED",
} as const;

/*
 * ============================================
 * Media Constraints
 * ============================================
 */

export const AUDIO_CONSTRAINTS: MediaStreamConstraints =
  {
    audio: {
      echoCancellation: true,

      noiseSuppression: true,

      autoGainControl: true,
    },

    video: false,
  };

/*
 * ============================================
 * WebRTC Configuration
 * ============================================
 */

export const RTC_CONFIGURATION: RTCConfiguration =
  {
    iceServers: [
      {
        urls: "stun:stun.l.google.com:19302",
      },
      {
        urls: "stun:stun1.l.google.com:19302",
      },
    ],
  };

/*
 * ============================================
 * Audio Defaults
 * ============================================
 */

export const DEFAULT_AUDIO_SETTINGS = {
  muted: false,

  speakerEnabled: true,
};

/*
 * ============================================
 * Future Features
 * ============================================
 */

export const AUDIO_EVENTS = {
  OFFER: "OFFER",

  ANSWER: "ANSWER",

  ICE: "ICE",

  CALL_REQUEST: "CALL_REQUEST",

  CALL_ACCEPTED: "CALL_ACCEPTED",

  CALL_REJECTED: "CALL_REJECTED",

  CALL_ENDED: "CALL_ENDED",
} as const;