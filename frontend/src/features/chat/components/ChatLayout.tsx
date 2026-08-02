"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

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

  const [text, setText] =
    useState("");

  const [
    showLeaveDialog,
    setShowLeaveDialog,
  ] = useState(false);

  const [
    sidebarOpen,
    setSidebarOpen,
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
    px-0
    py-0
    md:px-6
    md:py-8
  "
>

  <BackgroundEffects />

  <Card
    className="
      relative
      z-10
      h-screen
      md:h-[92vh]
      w-full
      max-w-[1600px]
      overflow-hidden
      rounded-none
      md:rounded-[36px]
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
        grid-cols-1
        md:grid-cols-[300px_minmax(0,1fr)]
      "
    >

      {/* Desktop Sidebar */}

      <aside className="hidden md:block">

        <ChatSidebar
          strangerLeft={strangerLeft}
          onLeave={handleLeave}
        />

      </aside>

      {/* Mobile Drawer */}

      <div
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          w-[300px]
          bg-[#0B1120]
          transition-transform
          duration-300
          md:hidden
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        <ChatSidebar
          strangerLeft={strangerLeft}
          onLeave={handleLeave}
        />

      </div>

      {/* Overlay */}

      {sidebarOpen && (

        <div
          className="
            fixed
            inset-0
            z-40
            bg-black/70
            md:hidden
          "
          onClick={() =>
            setSidebarOpen(false)
          }
        />

      )}

      {/* Chat */}

      <section
        className="
          flex
          h-full
          min-h-0
          flex-col
          overflow-hidden
          px-3
          md:px-5
        "
      >

        {/* Mobile Header */}

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-white/10
            py-3
            md:hidden
          "
        >

          <button
            onClick={() =>
              setSidebarOpen(true)
            }
            className="
              rounded-lg
              bg-white/10
              p-2
            "
          >

            <Menu size={22} />

          </button>

          <h2
            className="
              text-lg
              font-semibold
              text-white
            "
          >
            SĀNVYA Chat
          </h2>

          <button
            onClick={handleLeave}
            className="
              rounded-lg
              bg-red-500/20
              p-2
            "
          >

            <X size={20} />

          </button>

        </div>

        {/* Header */}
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
    py-2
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
    border-t
    border-white/10
    bg-[#0B1120]/80
    pb-[max(env(safe-area-inset-bottom),12px)]
    pt-3
    backdrop-blur-xl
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