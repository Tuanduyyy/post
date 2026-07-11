// Silent Mock Audio Engine to completely bypass Web Audio API
// This resolves all autoplay, context, and loading blockages across all browsers.

class AudioEngine {
  private isMuted: boolean = false;

  constructor() {}

  init() {
    // No-op
  }

  setMute(mute: boolean) {
    this.isMuted = mute;
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  getMutedStatus(): boolean {
    return this.isMuted;
  }

  startBackgroundMusic() {
    // No-op
  }

  stopBackgroundMusic() {
    // No-op
  }

  playHover() {
    // No-op
  }

  playClick() {
    // No-op
  }

  playRibbon() {
    // No-op
  }

  playWaxCrack() {
    // No-op
  }

  playPaperSlide() {
    // No-op
  }

  playFirework() {
    // No-op
  }

  playConfetti() {
    // No-op
  }

  playSuccess() {
    // No-op
  }
}

export const audio = new AudioEngine();
