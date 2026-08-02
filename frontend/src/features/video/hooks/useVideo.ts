"use client";

import {
  useCallback,
  useEffect,
  useRef,
} from "react";

import { peerService } from "@/services/webrtc/peer.service";
import { useVideoContext } from "../VideoProvider";
import { usePeerConnection } from "./usePeerConnection";

import { mediaService } from "@/services/webrtc/media.service";
import { signalingService } from "@/services/webrtc/signaling.service";
import { stompManager } from "@/services/websocket/stomp";

import { useMatchmaking } from "@/features/matchmaking/MatchmakingProvider";

export function useVideo() {

  const {

  status,
  setStatus,

  cameraEnabled,
  setCameraEnabled,

  remoteCameraEnabled,
  setRemoteCameraEnabled,

  microphoneEnabled,
  setMicrophoneEnabled,

  speakerEnabled,
  setSpeakerEnabled,

  localStream,
  setLocalStream,

  remoteStream,

  peerConnection,

} = useVideoContext();

  const {

  roomId,
  user,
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
  receiveCameraState,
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

      roomIdChanged:
        previous.current.roomId !== roomId,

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

      signalingService.subscribeCameraState(
  roomId,
  receiveCameraState
);

      signalingService.subscribeCallEnd(
        roomId,
        receiveCallEnd
      );

      registerListeners();

    });

    return () => {

      if (roomId) {

        signalingService.unsubscribe(
          roomId
        );

      }

    };

  }, [

    roomId,

    registerListeners,

    receiveOffer,

    receiveAnswer,

    receiveIceCandidate,

receiveCameraState,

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

      mediaService.stopAll();

      setLocalStream(null);

      setStatus("idle");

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
   * Request Camera + Microphone
   * ----------------------------------------
   */

  const requestCameraAndMicrophone =
    useCallback(async () => {

      const stream =
        await mediaService.requestAudioVideo();

      setLocalStream(stream);

      return stream;

    }, [
      setLocalStream,
    ]);

  /*
   * ----------------------------------------
   * Start Video
   * ----------------------------------------
   */

  const startVideo =
    useCallback(async () => {

      if (
        status === "connecting" ||
        status === "connected"
      ) {
        return;
      }

      try {

        setStatus("connecting");

        await requestCameraAndMicrophone();

        await createConnection();

        await createOffer();

        console.log("🎥 Video Started");

      } catch (error) {

        console.error(
          "Failed to start video:",
          error
        );

        mediaService.stopAll();

        setLocalStream(null);

        setStatus("disconnected");

      }

    }, [

      status,

      requestCameraAndMicrophone,

      createConnection,

      createOffer,

      setStatus,

      setLocalStream,

    ]);

  /*
   * ----------------------------------------
   * Stop Video
   * ----------------------------------------
   */

  const stopVideo =
    useCallback(() => {

      sendCallEnd();

      closeConnection();

      peerService.reset();

      mediaService.stopAll();

      setLocalStream(null);

      setCameraEnabled(true);

      setMicrophoneEnabled(true);

      setSpeakerEnabled(true);

      setStatus("idle");

      setRoomId(null);

      setStep("searching");

      console.log("🔴 Video Ended");

    }, [

      sendCallEnd,

      closeConnection,

      setLocalStream,

      setCameraEnabled,

      setMicrophoneEnabled,

      setSpeakerEnabled,

      setStatus,

      setRoomId,

      setStep,

    ]);

  /*
   * ----------------------------------------
   * Toggle Camera
   * ----------------------------------------
   */

  const toggleCamera =
  useCallback(() => {

    if (!roomId) {
      return;
    }

    const nextState = !cameraEnabled;

    if (nextState) {

      mediaService.enableCamera();

    } else {

      mediaService.disableCamera();

    }

    setCameraEnabled(nextState);

    signalingService.sendCameraState({

      roomId,

      senderId: user!.userId,

      enabled: nextState,

    });

  }, [

    roomId,

    cameraEnabled,

    setCameraEnabled,

  ]);

  /*
   * ----------------------------------------
   * Toggle Microphone
   * ----------------------------------------
   */

  const toggleMicrophone =
    useCallback(() => {

      if (microphoneEnabled) {

        mediaService.mute();

      } else {

        mediaService.unmute();

      }

      setMicrophoneEnabled(
        !microphoneEnabled
      );

    }, [

      microphoneEnabled,

      setMicrophoneEnabled,

    ]);

  /*
   * ----------------------------------------
   * Toggle Speaker
   * ----------------------------------------
   */

  const toggleSpeaker =
    useCallback(() => {

      const nextState =
        !speakerEnabled;

      setSpeakerEnabled(
        nextState
      );

      if (remoteStream) {

        remoteStream
          .getAudioTracks()
          .forEach((track) => {

            track.enabled =
              nextState;

          });

      }

    }, [

      speakerEnabled,

      remoteStream,

      setSpeakerEnabled,

    ]);
      /*
   * ----------------------------------------
   * Auto Start Video
   * ----------------------------------------
   */
useEffect(() => {

  if (!roomId) {
    return;
  }

  if (
    status === "idle" &&
    !localStream
  ) {

    startVideo();

  }

}, [

  roomId,

  status,

  localStream,

  startVideo,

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

    cameraEnabled,

remoteCameraEnabled,

microphoneEnabled,

    speakerEnabled,

    requestCameraAndMicrophone,

    toggleCamera,

    toggleMicrophone,

    toggleSpeaker,

    startVideo,

    stopVideo,

  };

}