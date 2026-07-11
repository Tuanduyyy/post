// Procedural Audio Engine using browser's Web Audio API
// Synthesizes emotional ambient music and luxury micro-sound effects.

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private mainVolumeNode: GainNode | null = null;
  private isPlayingMusic: boolean = false;
  private musicSchedulerId: number | null = null;
  
  // Ambient Music State variables
  private nextNoteTime: number = 0;
  private chordIndex: number = 0;
  private noteIndex: number = 0;

  // Emotional progression: Em9 - Cmaj9 - Gmaj7 - Dadd9
  private chords = [
    [164.81, 246.94, 329.63, 392.00, 493.88], // Em9 (E2, B3, E4, G4, B4)
    [130.81, 196.00, 261.63, 329.63, 440.00], // Cmaj9 (C2, G3, C4, E4, A4)
    [196.00, 293.66, 392.00, 440.00, 493.88], // Gmaj7 (G2, D3, G4, A4, B4)
    [146.83, 220.00, 293.66, 369.99, 440.00], // Dadd9 (D2, A3, D4, F#4, A4)
  ];

  constructor() {
    // Lazy initialization of context will happen on user interaction
  }

  init() {
    try {
      if (this.ctx) return;
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      this.ctx = new AudioContextClass();
      this.mainVolumeNode = this.ctx.createGain();
      this.mainVolumeNode.gain.setValueAtTime(0.25, this.ctx.currentTime); // 25% default volume
      this.mainVolumeNode.connect(this.ctx.destination);
    } catch (err) {
      console.warn("Web Audio API context could not be initialized in this environment:", err);
      this.ctx = null;
      this.mainVolumeNode = null;
    }
  }

  setMute(mute: boolean) {
    this.isMuted = mute;
    if (this.mainVolumeNode && this.ctx) {
      const targetGain = mute ? 0 : 0.25;
      this.mainVolumeNode.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.5);
    }
  }

  toggleMute(): boolean {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      try {
        this.ctx.resume();
      } catch (err) {
        console.warn("AudioContext resume failed:", err);
      }
    }
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  getMutedStatus(): boolean {
    return this.isMuted;
  }

  // Starts the procedurally generated ambient piano loop
  startBackgroundMusic() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      try {
        this.ctx.resume();
      } catch (err) {
        console.warn("AudioContext resume failed in background music start:", err);
      }
    }

    if (this.isPlayingMusic) return;
    this.isPlayingMusic = true;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.chordIndex = 0;
    this.noteIndex = 0;
    
    this.scheduleNextNotes();
  }

  stopBackgroundMusic() {
    this.isPlayingMusic = false;
    if (this.musicSchedulerId) {
      clearTimeout(this.musicSchedulerId);
      this.musicSchedulerId = null;
    }
  }

  private scheduleNextNotes() {
    try {
      if (!this.isPlayingMusic || !this.ctx || !this.mainVolumeNode) return;

      const currentTime = this.ctx.currentTime;
      if (typeof currentTime !== "number" || isNaN(currentTime)) {
        return;
      }
      
      // Look-ahead schedule loop (every 100ms, schedule notes for the next 200ms)
      let safetyCount = 0;
      while (this.nextNoteTime < currentTime + 0.2 && safetyCount < 10) {
        this.playAmbientPianoNote(this.nextNoteTime);
        this.advanceNote();
        safetyCount++;
      }

      this.musicSchedulerId = window.setTimeout(() => this.scheduleNextNotes(), 80);
    } catch (err) {
      console.warn("Error scheduling next notes:", err);
      this.stopBackgroundMusic();
    }
  }

  private advanceNote() {
    // Slow cinematic arpeggiator rhythm:
    // Notes play every 0.8s to create a dreamy, spacious feel
    const noteSpacing = 0.8;
    this.nextNoteTime += noteSpacing;

    this.noteIndex++;
    if (this.noteIndex >= 6) { // 6 beats per chord
      this.noteIndex = 0;
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
    }
  }

  private playAmbientPianoNote(time: number) {
    try {
      if (!this.ctx || !this.mainVolumeNode) return;

      const chord = this.chords[this.chordIndex];
      let freq = chord[0]; // Default base root

      if (this.noteIndex === 0) {
        freq = chord[0]; // Deep root
      } else if (this.noteIndex === 1) {
        freq = chord[1]; // Fifth
      } else if (this.noteIndex === 2) {
        freq = chord[2]; // Third/Octave
      } else if (this.noteIndex === 3) {
        freq = chord[3]; // Color note
      } else if (this.noteIndex === 4) {
        freq = chord[4]; // High color note
      } else {
        // Resting beat for phrasing
        return;
      }

      // Synthesize warm analog piano/epiano sound
      // Sine + Triangle + lowpass filter + high-reverb delay
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      const filterNode = this.ctx.createBiquadFilter();

      osc1.type = "triangle";
      osc2.type = "sine";

      // Soft detune to sound lush
      osc1.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq * 1.003, time);

      filterNode.type = "lowpass";
      filterNode.frequency.setValueAtTime(450, time);
      filterNode.frequency.exponentialRampToValueAtTime(120, time + 2.5);

      // Dynamic key velocity gain profile
      const volume = this.noteIndex === 0 ? 0.08 : 0.04; // Bass note slightly louder
      gainNode.gain.setValueAtTime(0, time);
      gainNode.gain.linearRampToValueAtTime(volume, time + 0.08); // Soft attack
      gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 3.0); // Slow release

      // Connect nodes
      osc1.connect(filterNode);
      osc2.connect(filterNode);
      filterNode.connect(gainNode);
      
      // Connect to simple Delay effect to emulate space/reverb
      const delay = this.ctx.createDelay();
      delay.delayTime.setValueAtTime(0.4, time);
      const delayGain = this.ctx.createGain();
      delayGain.gain.setValueAtTime(0.3, time);

      gainNode.connect(this.mainVolumeNode); // Direct sound
      
      gainNode.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(this.mainVolumeNode); // Delayed echoes

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + 3.2);
      osc2.stop(time + 3.2);
    } catch (err) {
      console.warn("Failed to play ambient piano note:", err);
    }
  }

  // --- LUXURY MICRO-SOUND EFFECTS ---

  playHover() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      const baseFreq = 440 + Math.random() * 20;
      osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.008, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.mainVolumeNode);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.2);
    } catch (err) {
      console.warn("Failed to play hover sound:", err);
    }
  }

  playClick() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, this.ctx.currentTime + 0.05); // E5

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.mainVolumeNode);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch (err) {
      console.warn("Failed to play click sound:", err);
    }
  }

  playRibbon() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      // Silk Ribbon friction: filtered white noise sliding upward
      const bufferSize = this.ctx.sampleRate * 0.4; // 0.4s
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1800, this.ctx.currentTime + 0.4);
      filter.Q.setValueAtTime(4, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.mainVolumeNode);

      noise.start();
      noise.stop(this.ctx.currentTime + 0.4);
    } catch (err) {
      console.warn("Failed to play ribbon sound:", err);
    }
  }

  playWaxCrack() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      // Brief crisp snap + wood block sound
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.08);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.mainVolumeNode);

      osc.start();
      osc.stop(now + 0.1);

      // Add crackle using noise
      const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.05, this.ctx.sampleRate);
      const noiseData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseData.length; i++) {
        noiseData[i] = (Math.random() * 2 - 1) * (i < noiseData.length / 2 ? 1 : 0.2);
      }
      const noiseNode = this.ctx.createBufferSource();
      noiseNode.buffer = noiseBuffer;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.02, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      noiseNode.connect(noiseGain);
      noiseGain.connect(this.mainVolumeNode);
      noiseNode.start();
    } catch (err) {
      console.warn("Failed to play wax crack sound:", err);
    }
  }

  playPaperSlide() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      // Smooth paper glide - filtered white noise sliding down
      const bufferSize = this.ctx.sampleRate * 0.8;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1500, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(500, this.ctx.currentTime + 0.8);
      filter.Q.setValueAtTime(2, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.mainVolumeNode);

      noise.start();
      noise.stop(this.ctx.currentTime + 0.8);
    } catch (err) {
      console.warn("Failed to play paper slide sound:", err);
    }
  }

  playFirework() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      // Low-end thud
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.25);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.mainVolumeNode);

      osc.start();
      osc.stop(now + 0.3);

      // Followed by high frequency crackle (sparklers burst)
      const crackleBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.4, this.ctx.sampleRate);
      const crackleData = crackleBuffer.getChannelData(0);
      for (let i = 0; i < crackleData.length; i++) {
        // Crackle spikes
        crackleData[i] = Math.random() > 0.94 ? (Math.random() * 2 - 1) : 0;
      }
      const crackleSource = this.ctx.createBufferSource();
      crackleSource.buffer = crackleBuffer;

      const crackleGain = this.ctx.createGain();
      crackleGain.gain.setValueAtTime(0.03, now + 0.05);
      crackleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      crackleSource.connect(crackleGain);
      crackleGain.connect(this.mainVolumeNode);
      crackleSource.start(now + 0.05);
    } catch (err) {
      console.warn("Failed to play firework sound:", err);
    }
  }

  playConfetti() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      // Crisp high pop
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(350, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.mainVolumeNode);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (err) {
      console.warn("Failed to play confetti sound:", err);
    }
  }

  playSuccess() {
    try {
      this.init();
      if (!this.ctx || !this.mainVolumeNode || this.isMuted) return;

      // Harp-like gold sound: arpeggiator (C5 - E5 - G5 - C6)
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50];
      
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.04, now + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.4);

        osc.connect(gain);
        gain.connect(this.mainVolumeNode!);

        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.5);
      });
    } catch (err) {
      console.warn("Failed to play success sound:", err);
    }
  }
}

export const audio = new AudioEngine();
