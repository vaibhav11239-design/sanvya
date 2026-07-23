"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ChatMessage } from "./chat.types";

import { websocketService } from "@/services/websocket/websocket.service";
import { useMatchmaking } from "../matchmaking/MatchmakingProvider";

import { useChatConnection } from "./hooks/useChatConnection";
import { useChatMessages } from "./hooks/useChatMessages";
import { useLeaveChat } from "./hooks/useLeaveChat";

export type ChatStatus =
  | "CONNECTED"
  | "STRANGER_LEFT";

type Context = {
  messages: ChatMessage[];

  status: ChatStatus;

  sendMessage: (text: string) => void;

  sendSystemMessage: (
    type: "CAMERA_ON" | "CAMERA_OFF"
  ) => void;

  leaveChat: () => void;

  resetChat: () => void;
};

const ChatContext = createContext<Context>({
  messages: [],
  status: "CONNECTED",
  sendMessage: () => {},
  sendSystemMessage: () => {},
  leaveChat: () => {},
  resetChat: () => {},
});

export function ChatProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const {
    roomId,
    user,
    setRoomId,
    setStep,
  } = useMatchmaking();

  const {
    messages,
    addMessage,
    clearMessages,
  } = useChatMessages();

  const [status, setStatus] =
    useState<ChatStatus>("CONNECTED");

  useChatConnection({
    roomId,
    addMessage: (message) => {

      if (
        message.type ===
        "STRANGER_LEFT"
      ) {

        setStatus(
          "STRANGER_LEFT"
        );

        return;
      }

      addMessage(message);

    },
  });

  const leaveChat =
    useLeaveChat({
      roomId: roomId ?? "",
      userId: user?.userId ?? "",
      nickname:
        user?.nickname ?? "",
      clearMessages,
      setRoomId,
      setStep,
    });

  function sendMessage(
    text: string
  ) {

    if (
      !text.trim() ||
      !roomId ||
      !user
    ) {
      return;
    }

    websocketService.send({
      roomId,
      senderId:
        user.userId,
      nickname:
        user.nickname,
      type: "MESSAGE",
      content: text,
      timestamp:
        new Date().toISOString(),
    });

  }
  function sendSystemMessage(
  type: "CAMERA_ON" | "CAMERA_OFF"
) {

  if (!roomId || !user) {
    return;
  }

  websocketService.send({
    roomId,
    senderId: user.userId,
    nickname: user.nickname,
    type,
    content: "",
    timestamp: new Date().toISOString(),
  });

}

  function resetChat() {

    clearMessages();

    setStatus(
      "CONNECTED"
    );

  }

  const value = useMemo(
  () => ({
    messages,

    status,

    sendMessage,

    sendSystemMessage,

    leaveChat,

    resetChat,
  }),
    [
  messages,
  status,
  leaveChat,
  sendSystemMessage,
]
  );

  return (

    <ChatContext.Provider
      value={value}
    >

      {children}

    </ChatContext.Provider>

  );

}

export function useChat() {
  return useContext(
    ChatContext
  );
}