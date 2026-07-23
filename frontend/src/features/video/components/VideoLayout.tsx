import LocalVideo from "./LocalVideo";
import RemoteVideo from "./RemoteVideo";
import VideoControls from "./VideoControls";
import ConnectionStatus from "./ConnectionStatus";

export default function VideoLayout() {

  return (

    <div className="relative h-screen w-screen overflow-hidden bg-black">

      {/* Remote Video */}
      <RemoteVideo />

      {/* Top Gradient */}
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-0
          z-10
          h-40
          bg-gradient-to-b
          from-black/70
          via-black/20
          to-transparent
        "
      />

      {/* Bottom Gradient */}
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-0
          z-10
          h-56
          bg-gradient-to-t
          from-black/80
          via-black/30
          to-transparent
        "
      />

      {/* Top Bar */}
      <div
        className="
          absolute
          top-5
          left-5
          right-5
          z-30
          flex
          items-center
          justify-between
        "
      >

        <ConnectionStatus />

        <div
          className="
            rounded-full
            border
            border-white/10
            bg-black/40
            px-5
            py-2
            backdrop-blur-xl
            text-sm
            font-medium
            tracking-wide
            text-white/80
            shadow-xl
          "
        >
          SĀNVYA
        </div>

      </div>

      {/* Local Video */}
      <div
        className="
          absolute
          right-6
          top-20
          z-30
          transition-all
          duration-300
        "
      >
        <LocalVideo />
      </div>

      {/* Controls */}
      <div
        className="
          absolute
          bottom-8
          left-1/2
          z-30
          -translate-x-1/2
        "
      >
        <VideoControls />
      </div>

    </div>

  );

}