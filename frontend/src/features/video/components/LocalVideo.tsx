import { useEffect, useRef } from "react";

import { useVideo } from "../hooks/useVideo";

export default function LocalVideo() {

  const {
    localStream,
    cameraEnabled,
  } = useVideo();

  const videoRef =
    useRef<HTMLVideoElement>(null);

  useEffect(() => {

    if (
      videoRef.current &&
      localStream
    ) {

      videoRef.current.srcObject =
        localStream;

    }

  }, [localStream]);

  return (

    <div
      className="
        group
        relative
        h-52
        w-72
        overflow-hidden
        rounded-3xl
        border
        border-white/15
        bg-zinc-900/90
        shadow-[0_25px_60px_rgba(0,0,0,0.45)]
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_35px_70px_rgba(0,0,0,0.55)]
      "
    >

      {/* Gradient Border */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-3xl
          bg-gradient-to-br
          from-white/15
          via-transparent
          to-white/5
        "
      />

      {/* You Badge */}

      <div
        className="
          absolute
          left-4
          top-4
          z-20
          rounded-full
          border
          border-white/10
          bg-black/50
          px-3
          py-1
          text-xs
          font-medium
          tracking-wide
          text-white
          backdrop-blur-xl
        "
      >
        You
      </div>

      {

        localStream && cameraEnabled ? (

          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="
              h-full
              w-full
              scale-x-[-1]
              object-cover
            "
          />

        ) : (

          <div
            className="
              flex
              h-full
              flex-col
              items-center
              justify-center
              gap-4
              bg-gradient-to-br
              from-zinc-900
              via-zinc-800
              to-black
              text-white
            "
          >

            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-white/10
                text-4xl
              "
            >
              📷
            </div>

            <div className="text-center">

              <p className="text-lg font-semibold">
                Camera Off
              </p>

              <p className="mt-1 text-sm text-white/60">
                Your camera is currently disabled
              </p>

            </div>

          </div>

        )

      }

    </div>

  );

}