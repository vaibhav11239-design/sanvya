"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  Send,
  Shield,
  Users,
  LogOut,
  X,
} from "lucide-react";

import Card from "@/components/ui/Card";

import { useChat } from "../ChatProvider";
import { useMatchmaking } from "@/features/matchmaking/MatchmakingProvider";

export default function ChatLayout() {
  const {
    messages,
    sendMessage,
    leaveChat,
  } = useChat();

  const { user } =
    useMatchmaking();

  const [text, setText] =
    useState("");

  const [
    showLeaveDialog,
    setShowLeaveDialog,
  ] = useState(false);

  const bottomRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
  behavior: messages.length < 2 ? "auto" : "smooth",
  block: "end",
});
  }, [messages]);

  const strangerLeft = messages.some(
  (message) => message.type === "STRANGER_LEFT"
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

  function confirmLeave() {
    setShowLeaveDialog(false);

    leaveChat();
  }

  function cancelLeave() {
    setShowLeaveDialog(false);
  }

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-8">

      <Card
        className="
          relative
          h-[88vh]
          w-full
          max-w-7xl
          overflow-hidden
          rounded-3xl
          p-0
        "
      >

        <div className="grid h-full min-h-0 grid-cols-[320px_1fr]">
                    {/* =========================
                SIDEBAR
          ========================== */}

          <aside
            className="
              flex
              flex-col
              border-r
              border-white/10
              bg-white/5
            "
          >

            <div
              className="
                border-b
                border-white/10
                p-8
              "
            >

              <p
                className={`
                  text-xs
                  uppercase
                  tracking-[0.35em]

                  ${
                    strangerLeft
                      ? "text-red-400"
                      : "text-cyan-300"
                  }
                `}
              >
                {strangerLeft
                  ? "Disconnected"
                  : "Connected"}
              </p>

              <h2
                className="
                  mt-2
                  text-3xl
                  font-bold
                  text-white
                "
              >
                Stranger
              </h2>

              <p
                className="
                  mt-2
                  text-slate-400
                "
              >
                {strangerLeft
                  ? "Conversation ended"
                  : "Anonymous conversation"}
              </p>

            </div>

            <div
              className="
                flex-1
                space-y-5
                p-8
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-4
                "
              >

                <Shield
                  size={20}
                  className="text-cyan-300"
                />

                <span
                  className="text-slate-300"
                >
                  End-to-end encrypted
                </span>

              </div>

              <div
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-4
                "
              >

                <Users
                  size={20}
                  className="text-cyan-300"
                />

                <span
                  className="text-slate-300"
                >
                  Anonymous Identity
                </span>

              </div>

            </div>

            <div
              className="
                border-t
                border-white/10
                p-6
              "
            >

              <button
                onClick={handleLeave}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  border
                  border-red-500/30
                  bg-red-500/10
                  px-5
                  py-4
                  text-red-300
                  transition-all
                  duration-300
                  hover:bg-red-500/20
                  hover:scale-[1.02]
                "
              >

                <LogOut size={18} />

                Leave Chat

              </button>

            </div>

          </aside>

          {/* =========================
                  CHAT
          ========================== */}
<section className="flex h-full min-h-0 flex-col">

            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-white/10
                px-8
                py-6
              "
            >

              <div>

                <h3
                  className="
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  Stranger
                </h3>

                <p
                  className={`
                    mt-1
                    text-sm

                    ${
                      strangerLeft
                        ? "text-red-400"
                        : "text-cyan-300"
                    }
                  `}
                >
                  {strangerLeft
                    ? "Offline"
                    : "Online"}
                </p>

              </div>

            </div>
                        {/* =========================
                    MESSAGES
            ========================== */}

              <div
                  className="
                    relative
                    flex-1
                    overflow-y-auto
                    p-8
                    min-h-0
                    scroll-smooth
                  "
                >

              {/* Stranger Left Overlay */}

              {strangerLeft && (

                <div
                  className="
                    absolute
                    inset-0
                    z-20
                    flex
                    items-center
                    justify-center
                    bg-black/70
                    backdrop-blur-md
                  "
                >

                  <div
                    className="
                      w-full
                      max-w-lg
                      rounded-3xl
                      border
                      border-white/10
                      bg-[#0E1117]/95
                      p-10
                      text-center
                      shadow-2xl
                    "
                  >

                    <div
                      className="
                        mx-auto
                        flex
                        h-20
                        w-20
                        items-center
                        justify-center
                        rounded-full
                        bg-red-500/10
                      "
                    >

                      <Users
                        size={34}
                        className="text-red-400"
                      />

                    </div>

                    <h2
                      className="
                        mt-8
                        text-3xl
                        font-bold
                        text-white
                      "
                    >
                      Stranger Left
                    </h2>

                    <p
                      className="
                        mt-4
                        text-slate-400
                      "
                    >
                      The conversation has ended.
                    </p>

                    <p
                      className="
                        mt-2
                        text-sm
                        text-slate-500
                      "
                    >
                      You can safely return home
                      or wait for the upcoming
                      "Find New Stranger"
                      feature.
                    </p>

                  </div>

                </div>

              )}

              {/* Messages */}

              <div
                className="
                  space-y-5
                "
              >

                {messages.map(
                  (message, index) => {

                    /*
                     * Skip system events.
                     */

                    if (
                      message.type ===
                      "STRANGER_LEFT"
                    ) {
                      return null;
                    }

                    const isMe =
                      message.senderId ===
                      user?.userId;

                    return (

                      <div
                        key={`${message.senderId}-${message.timestamp}`}
                        className={`flex ${
                          isMe
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >

                        <div
                          className={`

                            max-w-[70%]

                            rounded-3xl

                            px-6

                            py-4

                            shadow-lg

                            transition-all

                            duration-300

                            ${
                              isMe

                                ? `
                                    rounded-br-md
                                    bg-cyan-400
                                    text-black
                                  `

                                : `
                                    rounded-bl-md
                                    bg-white/10
                                    text-white
                                  `
                            }

                          `}
                        >

                          <p
                            className="
                              whitespace-pre-wrap
                              break-words
                              leading-relaxed
                            "
                          >
                            {message.content}
                          </p>

                          <p
                            className="
                              mt-3
                              text-right
                              text-xs
                              opacity-60
                            "
                          >
                            {new Date(
                              message.timestamp
                            ).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </p>

                        </div>

                      </div>

                    );

                  }
                )}

                <div ref={bottomRef} />

              </div>

            </div>
                        {/* =========================
                    INPUT
            ========================== */}

            <div
              className="
                border-t
                border-white/10
                p-6
              "
            >

              <div
                className="
                  flex
                  gap-4
                "
              >

                <input
                disabled={chatDisabled}
                  value={text}
                  onChange={(e) =>
                    setText(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      !e.shiftKey
                    ) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={
                    chatDisabled
                      ? "Conversation ended"
                      : "Type your message..."
                  }
                  className="
                    flex-1
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-6
                    py-4
                    text-white
                    outline-none
                    transition-all
                    duration-300
                    placeholder:text-slate-500
                    focus:border-cyan-400
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />

                <button
                  disabled={chatDisabled}
                  onClick={handleSend}
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-cyan-400
                    text-black
                    transition-all
                    duration-300
                    hover:scale-105
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                    disabled:hover:scale-100
                  "
                >

                  <Send size={20} />

                </button>

              </div>

            </div>

          </section>

        </div>

        {/* =========================
              LEAVE DIALOG
        ========================== */}

        {showLeaveDialog && (

          <div
            className="
              absolute
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-black/70
              backdrop-blur-md
            "
          >

            <div
              className="
                w-full
                max-w-md
                rounded-3xl
                border
                border-white/10
                bg-[#111827]
                p-8
                shadow-2xl
              "
            >

              <div
                className="
                  flex
                  items-center
                  justify-between
                "
              >

                <h2
                  className="
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  Leave Chat?
                </h2>

                <button
                  onClick={cancelLeave}
                  className="
                    rounded-full
                    p-2
                    text-slate-400
                    transition
                    hover:bg-white/10
                    hover:text-white
                  "
                >

                  <X size={18} />

                </button>

              </div>

              <p
                className="
                  mt-4
                  leading-relaxed
                  text-slate-400
                "
              >
                Are you sure you want to leave this
                conversation?
              </p>

              <div
                className="
                  mt-8
                  flex
                  gap-4
                "
              >

                <button
                  onClick={cancelLeave}
                  className="
                    flex-1
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    py-3
                    text-white
                    transition
                    hover:bg-white/10
                  "
                >
                  Cancel
                </button>

                <button
                  onClick={confirmLeave}
                  className="
                    flex-1
                    rounded-2xl
                    bg-red-500
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-red-600
                  "
                >
                  Leave Chat
                </button>

              </div>

            </div>

          </div>

        )}

      </Card>

    </main>
  );
}