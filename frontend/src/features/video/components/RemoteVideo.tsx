import { useEffect, useRef } from "react";

import { useVideo } from "../hooks/useVideo";

export default function RemoteVideo() {

  const {
    remoteStream,
  } = useVideo();

  const videoRef =
    useRef<HTMLVideoElement>(null);

  useEffect(() => {

    if (
      videoRef.current &&
      remoteStream
    ) {

      videoRef.current.srcObject =
        remoteStream;

    }

  }, [remoteStream]);

  return (

    <div
      className="
        flex
        h-full
        w-full
        items-center
        justify-center
        bg-black
      "
    >

      {
        remoteStream ? (

          <video
            ref={videoRef}
            autoPlay
            playsInline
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
              flex-col
              items-center
              justify-center
              gap-4
              text-center
              text-white/70
            "
          >

            <div
              className="
                flex
                h-28
                w-28
                items-center
                justify-center
                rounded-full
                bg-zinc-800
                text-5xl
              "
            >
              👤
            </div>

            <div>

              <h2
                className="
                  text-xl
                  font-semibold
                "
              >
                Waiting for Partner
              </h2>

              <p
                className="
                  mt-2
                  text-sm
                  text-white/50
                "
              >
                The video will appear once your partner joins.
              </p>

            </div>

          </div>

        )
      }

    </div>

  );

}