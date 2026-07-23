import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  PhoneOff,
} from "lucide-react";

import { useVideo } from "../hooks/useVideo";

export default function VideoControls() {

  const {
    cameraEnabled,
    microphoneEnabled,
    speakerEnabled,

    toggleCamera,
    toggleMicrophone,
    toggleSpeaker,

    stopVideo,
  } = useVideo();

  return (

    <div
      className="
        flex
        items-center
        gap-4
        rounded-full
        border
        border-white/10
        bg-black/45
        px-5
        py-4
        shadow-2xl
        backdrop-blur-2xl
      "
    >

      {/* Camera */}

      <button
        onClick={toggleCamera}
        className={`
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          transition-all
          duration-300
          hover:scale-110
          active:scale-95
          ${
            cameraEnabled
              ? "bg-white/10 text-white hover:bg-white/20"
              : "bg-orange-500 text-white shadow-lg shadow-orange-500/40 hover:bg-orange-400"
          }
        `}
      >
        {
          cameraEnabled
            ? <Video size={24} strokeWidth={2.2} />
            : <VideoOff size={24} strokeWidth={2.2} />
        }
      </button>

      {/* Microphone */}

      <button
        onClick={toggleMicrophone}
        className={`
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          transition-all
          duration-300
          hover:scale-110
          active:scale-95
          ${
            microphoneEnabled
              ? "bg-white/10 text-white hover:bg-white/20"
              : "bg-yellow-500 text-white shadow-lg shadow-yellow-500/40 hover:bg-yellow-400"
          }
        `}
      >
        {
          microphoneEnabled
            ? <Mic size={24} strokeWidth={2.2} />
            : <MicOff size={24} strokeWidth={2.2} />
        }
      </button>

      {/* Speaker */}

      <button
        onClick={toggleSpeaker}
        className={`
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          transition-all
          duration-300
          hover:scale-110
          active:scale-95
          ${
            speakerEnabled
              ? "bg-white/10 text-white hover:bg-white/20"
              : "bg-sky-500 text-white shadow-lg shadow-sky-500/40 hover:bg-sky-400"
          }
        `}
      >
        {
          speakerEnabled
            ? <Volume2 size={24} strokeWidth={2.2} />
            : <VolumeX size={24} strokeWidth={2.2} />
        }
      </button>

      {/* Divider */}

      <div className="h-8 w-px bg-white/10" />

      {/* End Call */}

      <button
        onClick={stopVideo}
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-red-600
          text-white
          shadow-lg
          shadow-red-600/40
          transition-all
          duration-300
          hover:scale-110
          hover:bg-red-500
          active:scale-95
        "
      >
        <PhoneOff size={24} strokeWidth={2.4} />
      </button>

    </div>

  );

}