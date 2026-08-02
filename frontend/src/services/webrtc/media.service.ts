import { AUDIO_CONSTRAINTS } from "@/features/audio/utils/audio.constants";

class MediaService {
  private localStream: MediaStream | null = null;

  /*
   * ----------------------------------------
   * Request Microphone
   * ----------------------------------------
   */

  async requestMicrophone() {

    if (this.localStream) {
      return this.localStream;
    }

    this.localStream =
      await navigator.mediaDevices.getUserMedia(
        AUDIO_CONSTRAINTS
      );

    console.log("🎤 Microphone Ready");

    return this.localStream;

  }

  /*
   * ----------------------------------------
   * Request Camera
   * ----------------------------------------
   */

  async requestCamera() {

    if (this.localStream) {
      return this.localStream;
    }

    this.localStream =
      await navigator.mediaDevices.getUserMedia({

        video: true,

        audio: false,

      });

    console.log("📷 Camera Ready");

    return this.localStream;

  }

  /*
   * ----------------------------------------
   * Request Camera + Microphone
   * ----------------------------------------
   */

  async requestAudioVideo() {

    if (this.localStream) {
      return this.localStream;
    }

    this.localStream =
      await navigator.mediaDevices.getUserMedia({

        video: true,

        audio: true,

      });

    console.log("🎥 Camera & Microphone Ready");

    return this.localStream;

  }

  /*
   * ----------------------------------------
   * Get Local Stream
   * ----------------------------------------
   */

  getLocalStream() {

    return this.localStream;

  }

  /*
   * ----------------------------------------
   * Stop Microphone
   * ----------------------------------------
   */

  stopMicrophone() {

    if (!this.localStream) {
      return;
    }

    this.localStream
      .getAudioTracks()
      .forEach((track) => track.stop());

    if (this.localStream.getTracks().length === 0) {
      this.localStream = null;
    }

    console.log("🔴 Microphone Stopped");

  }

  /*
   * ----------------------------------------
   * Stop Camera
   * ----------------------------------------
   */

  stopCamera() {

    if (!this.localStream) {
      return;
    }

    this.localStream
      .getVideoTracks()
      .forEach((track) => track.stop());

    if (this.localStream.getTracks().length === 0) {
      this.localStream = null;
    }

    console.log("📷 Camera Stopped");

  }

  /*
   * ----------------------------------------
   * Stop All Media
   * ----------------------------------------
   */

  stopAll() {

  if (!this.localStream) {
    return;
  }

  this.localStream.getTracks().forEach((track) => {

    if (track.readyState !== "ended") {
      track.stop();
    }

  });

  this.localStream = null;

  console.log("🛑 All Media Stopped");

}

  /*
   * ----------------------------------------
   * Mute
   * ----------------------------------------
   */

  mute() {

    this.localStream
      ?.getAudioTracks()
      .forEach((track) => {

        track.enabled = false;

      });

  }

  /*
   * ----------------------------------------
   * Unmute
   * ----------------------------------------
   */

  unmute() {

    this.localStream
      ?.getAudioTracks()
      .forEach((track) => {

        track.enabled = true;

      });

  }

  /*
   * ----------------------------------------
   * Disable Camera
   * ----------------------------------------
   */

  disableCamera() {
  this.localStream
    ?.getVideoTracks()
    .forEach((track) => {
      track.enabled = false;
      console.log(
        "Video Track:",
        track.enabled,
        track.readyState
      );
    });
}

  /*
   * ----------------------------------------
   * Enable Camera
   * ----------------------------------------
   */

  enableCamera() {

    this.localStream
      ?.getVideoTracks()
      .forEach((track) => {

        track.enabled = true;

      });

  }

  /*
   * ----------------------------------------
   * Reset
   * ----------------------------------------
   */

  reset() {

    this.stopAll();

  }

}

export const mediaService =
  new MediaService();