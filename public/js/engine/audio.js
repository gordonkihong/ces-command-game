// Retro 8-bit / 16-bit Chiptune Web Audio Synthesizer (zero external audio files needed)

const MUTE_KEY = "ces_command_muted_v1";

class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem(MUTE_KEY) === "1";
    this.lastCombatSfx = 0;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem(MUTE_KEY, this.muted ? "1" : "0");
    return this.muted;
  }

  tone(freq, dur, type = "square", vol = 0.08, delay = 0, freqEnd = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
    }
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  noise(dur, vol = 0.06, delay = 0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();
    const now = ctx.currentTime + delay;
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  play(name) {
    if (this.muted) return;
    // Throttle high-frequency combat SFX so big 12v10 battles sound crisp, not noisy
    const combatSet = new Set(["sword", "bow", "fire", "ice", "lightning", "cannon", "magic", "heal"]);
    if (combatSet.has(name)) {
      const nowMs = performance.now();
      if (nowMs - this.lastCombatSfx < 95) return;
      this.lastCombatSfx = nowMs;
    }

    switch (name) {
      case "click":
        this.tone(620, 0.05, "square", 0.05, 0, 820);
        break;
      case "tick":
        this.tone(880, 0.04, "square", 0.04);
        break;
      case "correct":
        this.tone(523.25, 0.09, "square", 0.07, 0);
        this.tone(659.25, 0.09, "square", 0.07, 0.08);
        this.tone(783.99, 0.16, "square", 0.08, 0.16);
        break;
      case "wrong":
        this.tone(240, 0.12, "sawtooth", 0.07, 0, 170);
        this.tone(160, 0.2, "sawtooth", 0.07, 0.11, 110);
        break;
      case "recruit":
        this.tone(440, 0.07, "triangle", 0.09, 0);
        this.tone(587.33, 0.08, "triangle", 0.09, 0.07);
        this.tone(880, 0.16, "square", 0.06, 0.14);
        break;
      case "merge":
        this.tone(523.25, 0.08, "square", 0.08, 0);
        this.tone(659.25, 0.08, "square", 0.08, 0.08);
        this.tone(783.99, 0.08, "square", 0.08, 0.16);
        this.tone(1046.5, 0.28, "square", 0.09, 0.24);
        break;
      case "sword":
        this.noise(0.06, 0.05);
        this.tone(480, 0.06, "sawtooth", 0.05, 0, 190);
        break;
      case "bow":
        this.tone(740, 0.07, "triangle", 0.05, 0, 340);
        break;
      case "fire":
        this.noise(0.14, 0.06);
        this.tone(220, 0.14, "sawtooth", 0.06, 0, 75);
        break;
      case "ice":
        this.tone(1200, 0.08, "sine", 0.05, 0, 780);
        this.tone(920, 0.08, "triangle", 0.04, 0.04, 1400);
        break;
      case "lightning":
        this.noise(0.09, 0.07);
        this.tone(1100, 0.11, "sawtooth", 0.06, 0, 180);
        break;
      case "cannon":
        this.noise(0.2, 0.09);
        this.tone(130, 0.2, "sawtooth", 0.08, 0, 42);
        break;
      case "magic":
        this.tone(660, 0.12, "triangle", 0.06, 0, 990);
        break;
      case "heal":
        this.tone(587, 0.08, "sine", 0.06, 0, 880);
        this.tone(880, 0.1, "sine", 0.05, 0.06, 1174);
        break;
      case "victory":
        this.tone(523.25, 0.1, "square", 0.08, 0);
        this.tone(659.25, 0.1, "square", 0.08, 0.1);
        this.tone(783.99, 0.1, "square", 0.08, 0.2);
        this.tone(1046.5, 0.3, "square", 0.09, 0.3);
        break;
      case "defeat":
      case "gameover":
        this.tone(392, 0.15, "sawtooth", 0.07, 0);
        this.tone(349.23, 0.15, "sawtooth", 0.07, 0.15);
        this.tone(311.13, 0.15, "sawtooth", 0.07, 0.3);
        this.tone(261.63, 0.35, "sawtooth", 0.08, 0.45);
        break;
      default:
        break;
    }
  }
}

export const audio = new RetroAudio();
