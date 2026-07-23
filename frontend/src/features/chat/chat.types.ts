export type MessageType =
  | "JOIN"
  | "MESSAGE"
  | "LEAVE"
  | "STRANGER_LEFT"
  | "TYPING"
  | "STOP_TYPING"
  | "CAMERA_ON"
  | "CAMERA_OFF"
  | "SYSTEM";

export interface ChatMessage {
  roomId: string;

  senderId: string;

  nickname: string;

  type: MessageType;

  content: string;

  timestamp: string;
}