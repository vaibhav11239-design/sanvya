import type { ChatMessage } from "../chat.types";
import type { MatchmakingStep } from "@/features/matchmaking/matchmaking.types";

import { websocketService } from "@/services/websocket/websocket.service";

type Props = {
  roomId: string;
  userId: string;
  nickname: string;

  clearMessages: () => void;

  setRoomId: (roomId: string | null) => void;

  setStep: (step: MatchmakingStep) => void;
};

export function useLeaveChat({
  roomId,
  userId,
  nickname,
  clearMessages,
  setRoomId,
  setStep,
}: Props) {
  function leaveChat() {
    if (!roomId || !userId) {
      return;
    }

    console.log("👋 Leaving room:", roomId);

    /*
     * Stop receiving room events.
     */

    websocketService.unsubscribe(roomId);

    /*
     * Notify backend.
     */

    const leaveMessage: ChatMessage = {
      roomId,
      senderId: userId,
      nickname,
      type: "LEAVE",
      content: "",
      timestamp: new Date().toISOString(),
    };

    websocketService.leave(leaveMessage);

    /*
     * Reset local state.
     */

    clearMessages();

    setRoomId(null);

    /*
     * Navigate to leave screen.
     */

    setStep("leave");

    console.log("✅ Leave flow completed.");
  }

  return leaveChat;
}