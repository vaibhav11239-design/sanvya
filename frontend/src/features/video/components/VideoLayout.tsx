import LocalVideo from "./LocalVideo";
import RemoteVideo from "./RemoteVideo";
import VideoControls from "./VideoControls";
import ConnectionStatus from "./ConnectionStatus";

export default function VideoLayout() {

  return (

    <div className="relative h-screen w-screen overflow-hidden bg-black">

      {/* Remote Video */}
      <RemoteVideo />

      {/* Local Video Preview */}
      <div className="absolute top-6 right-6 z-20">
        <LocalVideo />
      </div>

      {/* Connection Status */}
      <div className="absolute top-6 left-6 z-20">
        <ConnectionStatus />
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
        <VideoControls />
      </div>

    </div>

  );

}