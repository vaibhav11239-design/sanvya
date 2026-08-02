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
    (message) =>
      message.type !== "STRANGER_LEFT"
  );

  return (

    <div
      className="
        relative
        flex-1
        overflow-y-auto
        px-3
        py-4
        md:px-10
        md:py-8
        scroll-smooth
      "
    >

      {/* Background */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.025]
          [background-image:radial-gradient(circle_at_center,white_1px,transparent_1px)]
          [background-size:28px_28px]
        "
      />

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
          bg-cyan-500/5
          blur-[170px]
        "
      />

      {/* Stranger Left */}

      {strangerLeft && (

        <div
          className="
            absolute
            inset-0
            z-30
            flex
            items-center
            justify-center
            bg-black/70
            backdrop-blur-xl
          "
        >

          <div
            className="
              w-[92%]
              max-w-xl
              rounded-3xl
              border
              border-white/10
              bg-[#0B1120]
              p-6
              md:p-10
              text-center
              shadow-2xl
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
                mt-7
                text-xl
                md:text-2xl
                md:text-4xl
                font-bold
                text-white
              "
            >
              Stranger Left
            </h2>

            <p
              className="
                mt-5
                text-slate-400
                leading-8
              "
            >
              Your anonymous conversation
              has ended.
            </p>

            <p
              className="
                mt-3
                text-sm
                text-slate-500
                leading-7
              "
            >
              You can safely leave this chat.
              Finding another stranger will
              be available soon.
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
                text-3xl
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
            mx-auto
            flex
            w-full
            max-w-4xl
            flex-col
            gap-3
            md:gap-4
          "
      >

        {visibleMessages.map((message) => {

          const isMe =
            message.senderId === currentUserId;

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