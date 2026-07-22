import { useEffect, useRef } from "react";

import { useVideo } from "../hooks/useVideo";

export default function LocalVideo() {

  const {
    localStream,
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
        h-48
        w-36
        overflow-hidden
        rounded-2xl
        border
        border-white/20
        bg-zinc-900
        shadow-2xl
      "
    >

      {
        localStream ? (

          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="
              h-full
              w-full
              object-cover
            "
          />

        ) : (

          <div
            className="
              flex
              h-full
              items-center
              justify-center
              text-sm
              text-white/60
            "
          >
            Camera Preview
          </div>

        )
      }

    </div>

  );

}