export type MessageType =
  | "JOIN"
  | "MESSAGE"
  | "LEAVE"
  | "STRANGER_LEFT"
  | "TYPING"
  | "STOP_TYPING"
  | "SYSTEM";

export interface ChatMessage {
  roomId: string;

  senderId: string;

  nickname: string;

  type: MessageType;

  content: string;

  timestamp: string;
}