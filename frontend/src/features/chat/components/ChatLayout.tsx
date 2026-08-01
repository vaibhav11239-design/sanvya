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
    status,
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

  const strangerLeft =
    status === "STRANGER_LEFT";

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
        <main
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-[#030712]
        px-6
        py-8
      "
    >
      <BackgroundEffects />

      <Card
        className="
          relative
          z-10
          h-[92vh]
          min-h-[760px]
          w-full
          max-w-[1600px]
          overflow-hidden
          rounded-[36px]
          border
          border-white/10
          bg-[#0B1120]/60
          p-0
          shadow-[0_40px_120px_rgba(0,0,0,.55)]
          backdrop-blur-3xl
        "
      >
        <div
          className="
            grid
            h-full
            min-h-0
            grid-cols-[300px_minmax(0,1fr)]
          "
        >
          {/* Sidebar */}

          <ChatSidebar
            strangerLeft={strangerLeft}
            onLeave={handleLeave}
          />

          {/* Chat Area */}

          <section
            className="
              flex
              h-full
              min-h-0
              flex-col
              overflow-hidden
              px-5
            "
          >
            {/* Header */}

            <ChatHeader
              strangerLeft={strangerLeft}
            />

            {/* Messages */}

            <div
              className="
                flex-1
                min-h-0
                overflow-hidden
              "
            >
              <MessagesContainer
                messages={messages}
                currentUserId={user?.userId}
                strangerLeft={strangerLeft}
                bottomRef={bottomRef}
              />
            </div>

            {/* Input */}

            <div
              className="
                shrink-0
                pt-2
                pb-4
              "
            >
              <MessageInput
                value={text}
                disabled={chatDisabled}
                onChange={setText}
                onSend={handleSend}
              />
            </div>
          </section>
        </div>

        <LeaveDialog
          open={showLeaveDialog}
          onCancel={cancelLeave}
          onConfirm={confirmLeave}
        />
      </Card>
          </main>
  );
}