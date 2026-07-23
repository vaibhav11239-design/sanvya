import { stompManager } from "../websocket/stomp";

import type {
  WebRTCOffer,
  WebRTCAnswer,
  IceCandidateMessage,
  CallEndMessage,
  CameraStateMessage,
} from "@/shared/types/webrtc.types";

class SignalingService {

  /*
   * ----------------------------------------
   * Offer
   * ----------------------------------------
   */

  sendOffer(offer: WebRTCOffer) {
    stompManager.publish(
      "/app/webrtc.offer",
      offer
    );
  }

  subscribeOffer(
    roomId: string,
    callback: (offer: WebRTCOffer) => void
  ) {
    return stompManager.subscribe(
      `/topic/webrtc/${roomId}/offer`,
      callback
    );
  }

  /*
   * ----------------------------------------
   * Answer
   * ----------------------------------------
   */

  sendAnswer(answer: WebRTCAnswer) {
    stompManager.publish(
      "/app/webrtc.answer",
      answer
    );
  }

  subscribeAnswer(
    roomId: string,
    callback: (answer: WebRTCAnswer) => void
  ) {
    return stompManager.subscribe(
      `/topic/webrtc/${roomId}/answer`,
      callback
    );
  }

  /*
   * ----------------------------------------
   * ICE
   * ----------------------------------------
   */

  sendIce(candidate: IceCandidateMessage) {
    stompManager.publish(
      "/app/webrtc.ice",
      candidate
    );
  }

  subscribeIce(
    roomId: string,
    callback: (
      candidate: IceCandidateMessage
    ) => void
  ) {
    return stompManager.subscribe(
      `/topic/webrtc/${roomId}/ice`,
      callback
    );
  }

  /*
   * ----------------------------------------
   * Camera State
   * ----------------------------------------
   */

  sendCameraState(
    message: CameraStateMessage
  ) {
    stompManager.publish(
      "/app/webrtc.camera",
      message
    );
  }

  subscribeCameraState(
    roomId: string,
    callback: (
      message: CameraStateMessage
    ) => void
  ) {
    return stompManager.subscribe(
      `/topic/webrtc/${roomId}/camera`,
      callback
    );
  }

  /*
   * ----------------------------------------
   * Call End
   * ----------------------------------------
   */

  sendCallEnd(
    message: CallEndMessage
  ) {
    stompManager.publish(
      "/app/webrtc.end",
      message
    );
  }

  subscribeCallEnd(
    roomId: string,
    callback: (
      message: CallEndMessage
    ) => void
  ) {
    return stompManager.subscribe(
      `/topic/webrtc/${roomId}/end`,
      callback
    );
  }

  /*
   * ----------------------------------------
   * Cleanup
   * ----------------------------------------
   */

  unsubscribe(roomId: string) {

    stompManager.unsubscribe(
      `/topic/webrtc/${roomId}/offer`
    );

    stompManager.unsubscribe(
      `/topic/webrtc/${roomId}/answer`
    );

    stompManager.unsubscribe(
      `/topic/webrtc/${roomId}/ice`
    );

    stompManager.unsubscribe(
      `/topic/webrtc/${roomId}/camera`
    );

    stompManager.unsubscribe(
      `/topic/webrtc/${roomId}/end`
    );
  }
}

export const signalingService =
  new SignalingService();