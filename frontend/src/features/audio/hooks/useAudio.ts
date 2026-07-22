"use client";

import {
  useCallback,
  useEffect,
  useRef,
} from "react";
import { useAudio as useAudioContext } from "../AudioProvider";
import { usePeerConnection } from "./usePeerConnection";
import { mediaService } from "@/services/webrtc/media.service";
import { signalingService } from "@/services/webrtc/signaling.service";
import { stompManager } from "@/services/websocket/stomp";

import { useMatchmaking } from "@/features/matchmaking/MatchmakingProvider";

export function useAudio() {

  const {
    status,
    setStatus,

    isMuted,
    setMuted,

    isSpeakerEnabled,
    setSpeakerEnabled,

    localStream,
    setLocalStream,

    remoteStream,
    peerConnection,
  } = useAudioContext();

  const {
  roomId,
  setRoomId,
  setStep,
} = useMatchmaking();

  const {
  createConnection,
  registerListeners,
  createOffer,
  receiveOffer,
  receiveAnswer,
  receiveIceCandidate,
  receiveCallEnd,
  sendCallEnd,
  closeConnection,
} = usePeerConnection();

  /*
   * ----------------------------------------
   * STOMP Connection
   * ----------------------------------------
   */

  const previous = useRef({
  roomId,
  registerListeners,
  receiveOffer,
  receiveAnswer,
  receiveIceCandidate,
  receiveCallEnd,
});

useEffect(() => {
  console.log({
    roomIdChanged: previous.current.roomId !== roomId,
    registerListenersChanged:
      previous.current.registerListeners !== registerListeners,
    receiveOfferChanged:
      previous.current.receiveOffer !== receiveOffer,
    receiveAnswerChanged:
      previous.current.receiveAnswer !== receiveAnswer,
    receiveIceChanged:
      previous.current.receiveIceCandidate !== receiveIceCandidate,
    receiveCallEndChanged:
      previous.current.receiveCallEnd !== receiveCallEnd,
  });

  previous.current = {
    roomId,
    registerListeners,
    receiveOffer,
    receiveAnswer,
    receiveIceCandidate,
    receiveCallEnd,
  };
});
  useEffect(() => {

    if (!roomId) {
      return;
    }

    stompManager.connect(() => {

      signalingService.subscribeOffer(
        roomId,
        receiveOffer
      );

      signalingService.subscribeAnswer(
        roomId,
        receiveAnswer
      );

      signalingService.subscribeIce(
        roomId,
        receiveIceCandidate
      );

      signalingService.subscribeCallEnd(
        roomId,
       receiveCallEnd
      );

      registerListeners()

    });

    return () => {

  if (roomId) {
    signalingService.unsubscribe(roomId);
  }

};

  }, [
  roomId,
  registerListeners,
  receiveOffer,
  receiveAnswer,
  receiveIceCandidate,
  receiveCallEnd,
]);

  /*
   * ----------------------------------------
   * Browser Cleanup
   * ----------------------------------------
   */

  useEffect(() => {

    const cleanup = () => {

      sendCallEnd();

      closeConnection();

      mediaService.reset();

      setLocalStream(null);

      setStatus("IDLE");
      setRoomId(null);

    };

    window.addEventListener(
      "beforeunload",
      cleanup
    );

    return () => {

      window.removeEventListener(
        "beforeunload",
        cleanup
      );

    };

  }, [
  sendCallEnd,
  closeConnection,
  setLocalStream,
  setStatus,
  setRoomId,
]);

  /*
   * ----------------------------------------
   * Request Microphone
   * ----------------------------------------
   */

  const requestMicrophone =
    useCallback(async () => {

      const stream =
        await mediaService.requestMicrophone();

      setLocalStream(stream);

      return stream;

    }, [
      setLocalStream,
    ]);

  /*
   * ----------------------------------------
   * Start Audio
   * ----------------------------------------
   */

  const startAudio = useCallback(async () => {

  if (status === "CALLING" || status === "CONNECTED") {
    return;
  }

  try {

    setStatus("CALLING");

    await requestMicrophone();

    await createConnection();

    registerListeners();

    await createOffer();

    console.log("🎤 Audio Started");

  } catch (error) {

    console.error("Failed to start audio:", error);

    mediaService.reset();

    setLocalStream(null);

    setStatus("FAILED");

  }

}, [
  status,
  requestMicrophone,
  createConnection,
  registerListeners,
  createOffer,
  setStatus,
  setLocalStream,
]);

  /*
   * ----------------------------------------
   * Stop Audio
   * ----------------------------------------
   */

 const stopAudio = useCallback(() => {

  sendCallEnd();

  closeConnection();

  mediaService.reset();

  setLocalStream(null);

  setSpeakerEnabled(true);

  setMuted(false);

  setStatus("IDLE");

setRoomId(null);

setStep("searching");

console.log("🔴 Audio Ended");

}, [
  sendCallEnd,
  closeConnection,
  setLocalStream,
  setSpeakerEnabled,
  setMuted,
  setStatus,
  setRoomId,
  setStep,
]);
  /*
   * ----------------------------------------
   * Toggle Mute
   * ----------------------------------------
   */

  const toggleMute =
    useCallback(() => {

      if (isMuted) {

        mediaService.unmute();

      } else {

        mediaService.mute();

      }

      setMuted(
        !isMuted
      );

    }, [
      isMuted,
      setMuted,
    ]);
/*
 * ----------------------------------------
 * Toggle Speaker
 * ----------------------------------------
 */

const toggleSpeaker = useCallback(() => {

  const nextState = !isSpeakerEnabled;

  setSpeakerEnabled(nextState);

  if (remoteStream) {

    remoteStream
      .getAudioTracks()
      .forEach((track) => {
        track.enabled = nextState;
      });

  }

}, [
  isSpeakerEnabled,
  remoteStream,
  setSpeakerEnabled,
]);

  /*
   * ----------------------------------------
   * Return
   * ----------------------------------------
   */

  return {

    status,

    localStream,

    remoteStream,

    peerConnection,

    isMuted,

    isSpeakerEnabled,

    requestMicrophone,

    toggleMute,

    toggleSpeaker,

    startAudio,

    stopAudio,

  };

}