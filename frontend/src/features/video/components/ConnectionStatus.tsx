import { Wifi } from "lucide-react";

import { useVideo } from "../hooks/useVideo";

export default function ConnectionStatus() {

  const {
    status,
  } = useVideo();

  const getStatus = () => {

    switch (status) {

      case "connected":
        return {
          color: "bg-emerald-500",
          text: "Connected",
        };

      case "connecting":
        return {
          color: "bg-amber-400 animate-pulse",
          text: "Connecting",
        };

      case "disconnected":
        return {
          color: "bg-red-500",
          text: "Disconnected",
        };

      default:
        return {
          color: "bg-zinc-500",
          text: "Waiting",
        };

    }

  };

  const current =
    getStatus();

  return (

    <div
      className="
        flex
        items-center
        gap-3
        rounded-full
        border
        border-white/10
        bg-black/45
        px-5
        py-3
        text-white
        shadow-xl
        backdrop-blur-2xl
      "
    >

      <div
        className={`
          h-3
          w-3
          rounded-full
          shadow-lg
          ${current.color}
        `}
      />

      <Wifi
        size={16}
        className="text-white/70"
      />

      <span
        className="
          text-sm
          font-medium
          tracking-wide
        "
      >
        {current.text}
      </span>

    </div>

  );

}