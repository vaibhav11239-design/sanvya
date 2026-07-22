export interface SendMessageRequest {
  roomId: string;
  message: string;
}

export interface ReceiveMessage {
  id: string;
  sender: "me" | "stranger";
  text: string;
  timestamp: Date;
}

class ChatService {
  async send(_: SendMessageRequest): Promise<void> {
    // TODO: Spring Boot WebSocket
  }

  connect() {
    // TODO: STOMP/WebSocket
  }

  disconnect() {
    // TODO
  }
}

export const chatService = new ChatService();