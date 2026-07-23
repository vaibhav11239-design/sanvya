"use client";

import { RefObject } from "react";
import { Users } from "lucide-react";

import MessageBubble from "./MessageBubble";

interface Message {
  senderId: string;
  content: string;
  timestamp: string;
  type?: string;
}

interface MessagesContainerProps {
  messages: Message[];
  currentUserId?: string;
  strangerLeft: boolean;
  bottomRef: RefObject<HTMLDivElement | null>;
}

export default function MessagesContainer({
  messages,
  currentUserId,
  strangerLeft,
  bottomRef,
}: MessagesContainerProps) {
  const visibleMessages = messages.filter(
    (message) => message.type !== "STRANGER_LEFT"
  );

  return (
    <div
      className="
        relative
        flex-1
        min-h-0
        overflow-y-auto
        scroll-smooth
        px-8
        py-8
      "
    >

      {/* Background Pattern */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.035]
          [background-image:radial-gradient(circle_at_center,white_1px,transparent_1px)]
          [background-size:28px_28px]
        "
      />

      {/* Glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-500/[0.04]
          blur-[150px]
        "
      />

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
            backdrop-blur-lg
          "
        >

          <div
            className="
              w-full
              max-w-xl
              rounded-[32px]
              border
              border-white/10
              bg-[#0B1120]/95
              p-10
              text-center
              shadow-[0_30px_90px_rgba(0,0,0,.45)]
            "
          >

            <div
              className="
                mx-auto
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-red-500/10
              "
            >

              <Users
                size={42}
                className="text-red-400"
              />

            </div>

            <h2
              className="
                mt-8
                text-4xl
                font-bold
                text-white
              "
            >
              Stranger Left
            </h2>

            <p
              className="
                mt-5
                text-lg
                leading-8
                text-slate-400
              "
            >
              Your anonymous conversation has
              ended.
            </p>

            <p
              className="
                mt-3
                text-sm
                leading-7
                text-slate-500
              "
            >
              You can safely leave this chat.
              Support for finding another
              stranger will be added soon.
            </p>

          </div>

        </div>

      )}

      {/* Empty State */}

      {visibleMessages.length === 0 && (

        <div
          className="
            flex
            h-full
            items-center
            justify-center
          "
        >

          <div className="text-center">

            <div
              className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-cyan-500/10
              "
            >

              💬

            </div>

            <h2
              className="
                mt-6
                text-2xl
                font-semibold
                text-white
              "
            >
              Conversation Started
            </h2>

            <p
              className="
                mt-3
                max-w-md
                text-slate-400
                leading-7
              "
            >
              Say hello and start an anonymous
              conversation.
            </p>

          </div>

        </div>

      )}

      {/* Messages */}

      <div
        className="
          relative
          z-10
          space-y-6
        "
      >        {visibleMessages.map((message) => {

          const isMe =
            message.senderId ===
            currentUserId;

          return (

            <MessageBubble
              key={`${message.senderId}-${message.timestamp}`}
              message={message}
              isMe={isMe}
            />

          );

        })}

        <div ref={bottomRef} />

      </div>

    </div>
  );
}