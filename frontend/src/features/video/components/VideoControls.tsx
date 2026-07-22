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
        gap-5
        rounded-full
        bg-black/70
        px-6
        py-4
        backdrop-blur-md
      "
    >

      {/* Camera */}

      <button
        onClick={toggleCamera}
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-zinc-800
          text-white
          transition
          hover:bg-zinc-700
        "
      >
        {
          cameraEnabled
            ? <Video size={24} />
            : <VideoOff size={24} />
        }
      </button>

      {/* Microphone */}

      <button
        onClick={toggleMicrophone}
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-zinc-800
          text-white
          transition
          hover:bg-zinc-700
        "
      >
        {
          microphoneEnabled
            ? <Mic size={24} />
            : <MicOff size={24} />
        }
      </button>

      {/* Speaker */}

      <button
        onClick={toggleSpeaker}
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-zinc-800
          text-white
          transition
          hover:bg-zinc-700
        "
      >
        {
          speakerEnabled
            ? <Volume2 size={24} />
            : <VolumeX size={24} />
        }
      </button>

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
          transition
          hover:bg-red-500
        "
      >
        <PhoneOff size={24} />
      </button>

    </div>

  );

}