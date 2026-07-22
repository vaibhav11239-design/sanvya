"use client";

import ChatPage from "@/features/chat/ChatPage";

import UserDetailsCard from "./components/UserDetailsCard";
import SearchingScreen from "./components/SearchingScreen";
import MatchFoundCard from "./components/MatchFoundCard";
import VideoPage from "@/features/video/VideoPage";
import AudioPage from "@/features/audio/AudioPage";
import {
  MatchmakingProvider,
  useMatchmaking,
} from "./MatchmakingProvider";

function MatchmakingContent() {
  const { step } = useMatchmaking();

  switch (step) {
    case "searching":
      return <SearchingScreen />;

    case "matched":
      return <MatchFoundCard />;

    case "chat":
  return <ChatPage />;

case "audio":
  return <AudioPage />;
  
  case "video":
  return <VideoPage />;

    case "details":
    default:
      return (
        <main className="relative z-10 flex min-h-screen items-center justify-center px-6">
          <UserDetailsCard />
        </main>
      );
  }
}

export default function MatchmakingPage() {
  return (
    <MatchmakingProvider>
      <MatchmakingContent />
    </MatchmakingProvider>
  );
}