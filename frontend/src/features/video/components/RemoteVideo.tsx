import { useEffect, useRef } from "react";

import { useVideo } from "../hooks/useVideo";

export default function RemoteVideo() {

  const {
    remoteStream,
    remoteCameraEnabled,
  } = useVideo();

  const videoRef =
    useRef<HTMLVideoElement>(null);

  useEffect(() => {

  console.log("Remote Stream:", remoteStream);

  if (
    videoRef.current &&
    remoteStream &&
    remoteCameraEnabled
  ) {

    videoRef.current.srcObject =
      remoteStream;

    console.log("Video element updated");

  }

}, [
  remoteStream,
  remoteCameraEnabled,
]);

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
        remoteStream &&
        remoteCameraEnabled ? (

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
                {
                  remoteStream
                    ? "Camera Off"
                    : "Waiting for Partner"
                }
              </h2>

              <p
                className="
                  mt-2
                  text-sm
                  text-white/50
                "
              >
                {
                  remoteStream
                    ? "Your partner has turned off their camera."
                    : "The video will appear once your partner joins."
                }
              </p>

            </div>

          </div>

        )
      }

    </div>

  );

}