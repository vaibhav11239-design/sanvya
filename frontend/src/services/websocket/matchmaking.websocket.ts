import { stompManager } from "./stomp";

export type MatchmakingRequest = {
  userId: string;
  nickname: string;
  gender: string;
  chatType: string;
};

export type MatchFoundMessage = {
  roomId: string;
  partnerId: string;
  partnerNickname: string;
};

class MatchmakingWebSocketService {

  connect(onConnected?: () => void) {

    stompManager.connect(onConnected);

  }

  subscribeToMatch(
    userId: string,
    onMatch: (match: MatchFoundMessage) => void
  ) {

    const destination =
      `/topic/match/${userId}`;

    console.log(
      "🟢 Match subscription:",
      destination
    );

    return stompManager.subscribe(
      destination,
      onMatch
    );

  }

  joinQueue(
    request: MatchmakingRequest
  ) {

    console.log(
      "📨 Joining matchmaking queue..."
    );

    stompManager.publish(
      "/app/matchmaking.join",
      request
    );

  }

  leaveQueue(userId: string) {

    console.log(
      "👋 Leaving matchmaking queue"
    );

    stompManager.publish(
      "/app/matchmaking.leave",
      {
        userId,
      }
    );

  }

  unsubscribe(userId: string) {

    const destination =
      `/topic/match/${userId}`;

    console.log(
      "🟡 Unsubscribing:",
      destination
    );

    stompManager.unsubscribe(
      destination
    );

  }

  isSubscribed(userId: string) {

    return stompManager.isSubscribed(
      `/topic/match/${userId}`
    );

  }

  disconnect() {

    stompManager.disconnect();

  }

}

export const matchmakingWebSocketService =
  new MatchmakingWebSocketService();