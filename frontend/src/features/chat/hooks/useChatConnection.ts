import { useEffect } from "react";

import type { ChatMessage } from "../chat.types";
import { websocketService } from "@/services/websocket/websocket.service";

type Props = {
  roomId: string | null;
  addMessage: (message: ChatMessage) => void;
};

export function useChatConnection({
  roomId,
  addMessage,
}: Props) {

  useEffect(() => {

    if (!roomId) {
      return;
    }

    console.log(
      "🟢 Connecting to room:",
      roomId
    );

    websocketService.connect(
      roomId,
      (message: ChatMessage) => {

        console.log(
          "📨 Incoming message:",
          message
        );

        switch (message.type) {

          case "MESSAGE":
          case "JOIN":
          case "LEAVE":
          case "STRANGER_LEFT":
          case "SYSTEM":
            addMessage(message);
            break;

          case "TYPING":
          case "STOP_TYPING":
            // Future feature
            break;

          case "STOP_TYPING":
            // Future feature
            break;

          default:
            console.warn(
              "Unknown message:",
              message.type
            );
        }

      }
    );

    return () => {

      // Only unsubscribe when this effect is actually
      // being disposed for this room.

      if (
        websocketService.isSubscribed(roomId)
      ) {

        console.log(
          "🔴 Room cleanup:",
          roomId
        );

        websocketService.unsubscribe(roomId);

      }

    };

  }, [roomId, addMessage]);

}