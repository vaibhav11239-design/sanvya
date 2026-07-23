"use client";

import { useEffect, useRef, useState } from "react";

import Card from "@/components/ui/Card";

import { useChat } from "../ChatProvider";
import { useMatchmaking } from "@/features/matchmaking/MatchmakingProvider";

import BackgroundEffects from "./BackgroundEffects";
import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";
import MessagesContainer from "./MessagesContainer";
import MessageInput from "./MessageInput";
import LeaveDialog from "./LeaveDialog";

export default function ChatLayout() {
  const {
    messages,
    sendMessage,
    leaveChat,
  } = useChat();

  const { user } = useMatchmaking();

  const [text, setText] = useState("");

  const [
    showLeaveDialog,
    setShowLeaveDialog,
  ] = useState(false);

  const bottomRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior:
        messages.length < 2
          ? "auto"
          : "smooth",
      block: "end",
    });
  }, [messages]);

  const strangerLeft = messages.some(
    (message) =>
      message.type ===
      "STRANGER_LEFT"
  );

  const chatDisabled =
    strangerLeft;

  function handleSend() {
    if (chatDisabled) return;

    if (!text.trim()) return;

    sendMessage(text);

    setText("");
  }

  function handleLeave() {
    setShowLeaveDialog(true);
  }

  function cancelLeave() {
    setShowLeaveDialog(false);
  }

  function confirmLeave() {
    setShowLeaveDialog(false);

    leaveChat();
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030712] px-6 py-8">

      <BackgroundEffects />

      <Card
        className="
          relative
          z-10
          h-[90vh]
          w-full
          max-w-7xl
          overflow-hidden
          rounded-[34px]
          border
          border-white/10
          bg-black/30
          p-0
          shadow-[0_35px_100px_rgba(0,0,0,.45)]
          backdrop-blur-3xl
        "
      >

        <div
          className="
            grid
            h-full
            min-h-0
            grid-cols-[330px_1fr]
          "
        >

          <ChatSidebar
            strangerLeft={strangerLeft}
            onLeave={handleLeave}
          />

          <section
            className="
              flex
              h-full
              min-h-0
              flex-col
            "
          >

            <ChatHeader
              strangerLeft={
                strangerLeft
              }
            />

            <MessagesContainer
              messages={messages}
              currentUserId={
                user?.userId
              }
              strangerLeft={
                strangerLeft
              }
              bottomRef={
                bottomRef
              }
            />

            <MessageInput
              value={text}
              disabled={
                chatDisabled
              }
              onChange={
                setText
              }
              onSend={
                handleSend
              }
            />

          </section>

        </div>

        <LeaveDialog
          open={
            showLeaveDialog
          }
          onCancel={
            cancelLeave
          }
          onConfirm={
            confirmLeave
          }
        />

      </Card>

    </main>
  );
}