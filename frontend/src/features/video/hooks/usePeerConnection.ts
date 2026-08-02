"use client";

import {
  useCallback,
  useMemo,
} from "react";

import { useVideoContext } from "../VideoProvider";
import { useMatchmaking } from "@/features/matchmaking/MatchmakingProvider";
import { mediaService } from "@/services/webrtc/media.service";
import { peerService } from "@/services/webrtc/peer.service";
import { signalingService } from "@/services/webrtc/signaling.service";

import type {
  WebRTCOffer,
  WebRTCAnswer,
  IceCandidateMessage,
  CallEndMessage,
  CameraStateMessage,
} from "@/shared/types/webrtc.types";

export function usePeerConnection() {
  const {
  peerConnection,
  setPeerConnection,
  setRemoteStream,
  setLocalStream,
  setStatus,

  setCameraEnabled,
  setRemoteCameraEnabled,

  setMicrophoneEnabled,
  setSpeakerEnabled,
} = useVideoContext();

  const {
  roomId,
  user,
  setRoomId,
  setStep,
  } = useMatchmaking();

  /*
   * ---------------------------------------
   * Create Peer Connection
   * ---------------------------------------
   */

  const createConnection = useCallback(async () => {
    if (peerConnection) {
      return peerConnection;
    }

    const connection =
      await peerService.createPeerConnection();

    setPeerConnection(connection);

return connection;
  },[
  peerConnection,
  setPeerConnection,
]);

  /*
   * ---------------------------------------
   * Register Peer Listeners
   * ---------------------------------------
   */

  const registerListeners =
    useCallback(() => {
      if (!roomId || !user) {
        return;
        }

      peerService.setOnIceCandidate(
        (candidate) => {
          signalingService.sendIce({
            roomId,
            senderId: user.userId,
            candidate,
          });
        }
      );

      peerService.setOnRemoteStream(
        (stream) => {
          console.log(
            "🎧 Remote Stream Received"
          );

          setRemoteStream(stream);

          setStatus("connected");
        }
      );

      peerService.setOnConnectionState(
        (state) => {
          console.log(
            "🟢 Peer:",
            state
          );

          if (
            state === "connected"
          ) {
            setStatus(
             "connected"
            );
          }

          if (state === "failed") {
            setStatus("disconnected");
          }

          if (
            state === "disconnected" ||
          state === "closed"
        ) {
          setStatus("idle");
        }
                }
              );
            }, [
  roomId,
  user,
  setRemoteStream,
  setStatus,
]);

  /*
   * ---------------------------------------
   * Offer
   * ---------------------------------------
   */

  const createOffer =
    useCallback(async () => {
      if (!roomId || !user) {
        return;
      }

      const offer =
        await peerService.createOffer();

      signalingService.sendOffer({
        roomId,
        senderId: user.userId,
        offer,
      });

      console.log(
        "📤 Offer Sent"
      );
    }, [roomId, user]);

  /*
   * ---------------------------------------
   * Receive Offer
   * ---------------------------------------
   */

  const receiveOffer =
    useCallback(
      async (
        message: WebRTCOffer
      ) => {
        if (
          message.senderId ===
          user?.userId
        ) {
          return;
        }

        await createConnection();

        await peerService.setRemoteOffer(
          message.offer
        );

        const answer =
          await peerService.createAnswer();

        signalingService.sendAnswer({
          roomId: message.roomId,
          senderId: user!.userId,
          answer,
        });

        console.log(
          "📤 Answer Sent"
        );
      },
      [
        createConnection,
        user,
      ]
    );

  /*
   * ---------------------------------------
   * Receive Answer
   * ---------------------------------------
   */

  const receiveAnswer = useCallback(
  async (message: WebRTCAnswer) => {

    if (message.senderId === user?.userId) {
      return;
    }

    const pc = peerService.getConnection();

if (!pc) {
  return;
}

if (
  pc.signalingState !== "have-local-offer"
) {
  console.log(
    "Ignoring answer. Current state:",
    pc.signalingState
  );
  return;
}

await peerService.setRemoteAnswer(
  message.answer
);

console.log("✅ Answer Applied");

  },
  [user]
);

  /*
   * ---------------------------------------
   * Receive ICE
   * ---------------------------------------
   */

  const receiveIceCandidate =
    useCallback(
      async (
        message: IceCandidateMessage
      ) => {
        if (
          message.senderId ===
          user?.userId
        ) {
          return;
        }

        await peerService.addIceCandidate(
          message.candidate
        );
      },
      [user]
    );


    /*
 * ---------------------------------------
 * Receive Camera State
 * ---------------------------------------
 */

const receiveCameraState =
  useCallback(
    (message: CameraStateMessage) => {

      if (
        message.senderId === user?.userId
      ) {
        return;
      }

      console.log(
        "📷 Remote Camera:",
        message.enabled
      );

      setRemoteCameraEnabled(
        message.enabled
      );

    },
    [
      user,
      setRemoteCameraEnabled,
    ]
  );
  /*
   * ---------------------------------------
   * Send Call End
   * ---------------------------------------
   */

  const sendCallEnd =
    useCallback(() => {
      if (!roomId || !user) {
        return;
      }

      signalingService.sendCallEnd({
        roomId,
        senderId: user.userId,
      });
    }, [roomId, user]);

  /*
   * ---------------------------------------
   * Receive Call End
   * ---------------------------------------
   */

  const receiveCallEnd = useCallback(
  (message: CallEndMessage) => {

    if (message.senderId === user?.userId) {
      return;
    }

    console.log("📴 Remote user ended call");

    peerService.closeConnection();

    mediaService.stopAll();

    setPeerConnection(null);

    setRemoteStream(null);

    setLocalStream(null);
    setCameraEnabled(true);
    setMicrophoneEnabled(true);
    setSpeakerEnabled(true);

    setStatus("idle");

    setRoomId(null);

    setStep("searching");

  },
  [
  user,
  setPeerConnection,
  setRemoteStream,
  setLocalStream,
  setStatus,
  setRoomId,
  setStep,
  setCameraEnabled,
  setMicrophoneEnabled,
  setSpeakerEnabled,
]
);

  /*
   * ---------------------------------------
   * Close Connection
   * ---------------------------------------
   */

  const closeConnection =
    useCallback(() => {
     if (!peerConnection) {
  return;
}

peerService.closeConnection();

setPeerConnection(null);

setRemoteStream(null);
setLocalStream(null);

mediaService.stopAll();

setCameraEnabled(true);
setMicrophoneEnabled(true);
setSpeakerEnabled(true);

setStatus("idle");
    },[
  peerConnection,
  setPeerConnection,
  setRemoteStream,
  setLocalStream,
  setStatus,
  setCameraEnabled,
  setMicrophoneEnabled,
  setSpeakerEnabled,
]);

  return useMemo(
    () => ({
      createConnection,
      registerListeners,
      createOffer,
      receiveOffer,
      receiveAnswer,
      receiveIceCandidate,
receiveCameraState,
sendCallEnd,
      receiveCallEnd,
      closeConnection,
    }),
    [
      createConnection,
      registerListeners,
      createOffer,
      receiveOffer,
      receiveAnswer,
      receiveIceCandidate,
receiveCameraState,
sendCallEnd,
      receiveCallEnd,
      closeConnection,
    ]
  );
}