"use client";

import { ChatProvider } from "./ChatProvider";
import ChatLayout from "./components/ChatLayout";

export default function ChatPage() {
  return (
    <ChatProvider>
      <ChatLayout />
    </ChatProvider>
  );
}