import { RTC_CONFIGURATION } from "@/features/audio/utils/audio.constants";
import { mediaService } from "./media.service";

class PeerService {
  private peerConnection: RTCPeerConnection | null =
    null;

  private onIceCandidateCallback?: (
    candidate: RTCIceCandidate
  ) => void;

  private onRemoteStreamCallback?: (
    stream: MediaStream
  ) => void;

  private onConnectionStateCallback?: (
    state: RTCPeerConnectionState
  ) => void;

  /*
   * ----------------------------------------
   * Create Peer Connection
   * ----------------------------------------
   */

  async createPeerConnection() {
    if (this.peerConnection) {
      return this.peerConnection;
    }

    this.peerConnection =
      new RTCPeerConnection(
        RTC_CONFIGURATION
      );

    const localStream =
      mediaService.getLocalStream();

    if (localStream) {
      localStream
        .getTracks()
        .forEach((track) => {
          this.peerConnection?.addTrack(
            track,
            localStream
          );
        });
    }

    /*
     * ICE Candidate
     */

    this.peerConnection.onicecandidate =
      (event) => {
        if (!event.candidate) {
          return;
        }

        console.log(
          "🧊 ICE Candidate Generated"
        );

        this.onIceCandidateCallback?.(
          event.candidate
        );
      };

    /*
     * Remote Stream
     */

    this.peerConnection.ontrack = (event) => {

  console.log("🎧 Remote Stream Received");

  console.log("Tracks:", event.streams[0].getTracks());

  console.log("Video Tracks:",
    event.streams[0].getVideoTracks().length
  );

  console.log("Audio Tracks:",
    event.streams[0].getAudioTracks().length
  );

  this.onRemoteStreamCallback?.(
    event.streams[0]
  );

};

    /*
     * Connection State
     */

    this.peerConnection.onconnectionstatechange =
      () => {
        const state =
          this.peerConnection!
            .connectionState;

        console.log(
          "🟢 Connection:",
          state
        );

        this.onConnectionStateCallback?.(
          state
        );
      };

    /*
     * ICE Connection State
     */

    this.peerConnection.oniceconnectionstatechange =
      () => {
        console.log(
          "🧊 ICE State:",
          this.peerConnection
            ?.iceConnectionState
        );
      };

    /*
     * ICE Gathering State
     */

    this.peerConnection.onicegatheringstatechange =
      () => {
        console.log(
          "📡 ICE Gathering:",
          this.peerConnection
            ?.iceGatheringState
        );
      };

    /*
     * Signaling State
     */

    this.peerConnection.onsignalingstatechange =
      () => {
        console.log(
          "📶 Signaling:",
          this.peerConnection
            ?.signalingState
        );
      };

    console.log(
      "✅ Peer Connection Created"
    );

    return this.peerConnection;
  }

  /*
   * ----------------------------------------
   * Offer
   * ----------------------------------------
   */

  async createOffer() {
  if (!this.peerConnection) {
    throw new Error(
      "PeerConnection not initialized."
    );
  }

  console.log("📝 Creating Offer");

  const offer =
    await this.peerConnection.createOffer();

  await this.peerConnection.setLocalDescription(
    offer
  );

  console.log("✅ Local Offer Set");

  return offer;
}

  /*
   * ----------------------------------------
   * Remote Offer
   * ----------------------------------------
   */

  async setRemoteOffer(
  offer: RTCSessionDescriptionInit
) {
  if (!this.peerConnection) {
    throw new Error(
      "PeerConnection not initialized."
    );
  }

  console.log("📥 Setting Remote Offer");

  await this.peerConnection.setRemoteDescription(
    offer
  );

  console.log("✅ Remote Offer Set");
}

  /*
   * ----------------------------------------
   * Answer
   * ----------------------------------------
   */

  async createAnswer() {
  if (!this.peerConnection) {
    throw new Error(
      "PeerConnection not initialized."
    );
  }

  console.log("📝 Creating Answer");

  const answer =
    await this.peerConnection.createAnswer();

  await this.peerConnection.setLocalDescription(
    answer
  );

  console.log("✅ Local Answer Set");

  return answer;
}

  /*
   * ----------------------------------------
   * Remote Answer
   * ----------------------------------------
   */

  async setRemoteAnswer(
  answer: RTCSessionDescriptionInit
) {
  if (!this.peerConnection) {
    throw new Error(
      "PeerConnection not initialized."
    );
  }

  console.log("📥 Setting Remote Answer");

  await this.peerConnection.setRemoteDescription(
    answer
  );

  console.log("✅ Remote Answer Set");
}

  /*
   * ----------------------------------------
   * ICE Candidate
   * ----------------------------------------
   */

  async addIceCandidate(
    candidate: RTCIceCandidateInit
  ) {
    if (!this.peerConnection) {
      return;
    }

    await this.peerConnection.addIceCandidate(
      new RTCIceCandidate(candidate)
    );

    console.log(
      "🧊 ICE Candidate Added"
    );
  }

  /*
   * ----------------------------------------
   * Event Listeners
   * ----------------------------------------
   */

  setOnIceCandidate(
    callback: (
      candidate: RTCIceCandidate
    ) => void
  ) {
    this.onIceCandidateCallback =
      callback;
  }

  setOnRemoteStream(
    callback: (
      stream: MediaStream
    ) => void
  ) {
    this.onRemoteStreamCallback =
      callback;
  }

  setOnConnectionState(
    callback: (
      state: RTCPeerConnectionState
    ) => void
  ) {
    this.onConnectionStateCallback =
      callback;
  }

  /*
   * ----------------------------------------
   * Get Connection
   * ----------------------------------------
   */

  getConnection() {
    return this.peerConnection;
  }

/*
 * ----------------------------------------
 * Close
 * ----------------------------------------
 */

closeConnection() {
  if (!this.peerConnection) {
    return;
  }

  this.peerConnection.onicecandidate = null;
  this.peerConnection.ontrack = null;
  this.peerConnection.onconnectionstatechange = null;
  this.peerConnection.oniceconnectionstatechange = null;
  this.peerConnection.onicegatheringstatechange = null;
  this.peerConnection.onsignalingstatechange = null;

  this.peerConnection.close();

  this.peerConnection = null;

  this.onIceCandidateCallback = undefined;
  this.onRemoteStreamCallback = undefined;
  this.onConnectionStateCallback = undefined;

  console.log("🔴 Peer Connection Closed");
}
  /*
   * ----------------------------------------
   * Reset
   * ----------------------------------------
   */

  reset() {
    this.closeConnection();
  }
}

export const peerService =
  new PeerService();