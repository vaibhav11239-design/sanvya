import { ChatMessage } from "@/features/chat/chat.types";
import { stompManager } from "./stomp";

class WebSocketService {

  connect(
    roomId: string,
    onMessage: (message: ChatMessage) => void
  ) {

    console.log(
      "🟢 Connecting to room:",
      roomId
    );

    stompManager.connect(() => {

      stompManager.subscribe(
        `/topic/room/${roomId}`,
        onMessage
      );

    });

  }

  send(message: ChatMessage) {

    console.log("📤 Chat Message");

    stompManager.publish(
      "/app/chat.sendMessage",
      message
    );

  }

  leave(message: ChatMessage) {

    console.log("👋 Leave Chat");

    stompManager.publish(
      "/app/chat.leave",
      message
    );

  }

  typing(message: ChatMessage) {

    stompManager.publish(
      "/app/chat.typing",
      message
    );

  }

  stopTyping(message: ChatMessage) {

    stompManager.publish(
      "/app/chat.stopTyping",
      message
    );

  }

  unsubscribe(roomId: string) {

    console.log(
      "🟡 Unsubscribing:",
      roomId
    );

    stompManager.unsubscribe(
      `/topic/room/${roomId}`
    );

  }

  isSubscribed(roomId: string) {

    return stompManager.isSubscribed(
      `/topic/room/${roomId}`
    );

  }

  disconnect() {

    console.log(
      "🔴 Disconnecting STOMP"
    );

    stompManager.disconnect();

  }

  /*
   * -------------------------
   * Future WebRTC Signalling
   * -------------------------
   */

  sendOffer(data: unknown) {

    stompManager.publish(
      "/app/webrtc.offer",
      data
    );

  }

  sendAnswer(data: unknown) {

    stompManager.publish(
      "/app/webrtc.answer",
      data
    );

  }

  sendIceCandidate(data: unknown) {

    stompManager.publish(
      "/app/webrtc.ice",
      data
    );

  }

}

export const websocketService =
  new WebSocketService();