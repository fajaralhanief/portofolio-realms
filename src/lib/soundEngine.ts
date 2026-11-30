"use client";

/**
 * Adaptive Studio Music & Interactive SFX Engine
 * Zero external audio URLs — built 100% on native Web Audio API,
 * with optional same-origin `/audio/custom-theme.mp3` support if placed locally.
 */

export interface SoundState {
  hasEntered: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  activeRealm: number;
}

type Listener = (state: SoundState) => void;

interface RealmHarmonic {
  /** Chord frequencies in Hz for lush studio pad */
  chord: number[];
  /** Pentatonic scale frequencies for harp/celesta shimmer notes */
  scale: number[];
  /** Warm lowpass filter cutoff in Hz */
  cutoff: number;
  /** Ambient breeze/water texture gain (0..0.06) */
  breezeGain: number;
  /** Note cadence interval in ms */
  arpIntervalMs: number;
}

const REALM_HARMONICS: Record<number, RealmHarmonic> = {
  // Realm 00: Sanctuary — airy Dmaj9 Lydian open fifths + celesta chime
  0: {
    chord: [146.83, 220.0, 293.66, 369.99],
    scale: [587.33, 659.25, 739.99, 880.0, 1174.66],
    cutoff: 760,
    breezeGain: 0.018,
    arpIntervalMs: 2800,
  },
  // Realm 01: Samudera Maritime — deep D Dorian maritime swell + distant harbor bell
  1: {
    chord: [110.0, 146.83, 174.61, 261.63],
    scale: [293.66, 349.23, 440.0, 523.25, 659.25],
    cutoff: 560,
    breezeGain: 0.036,
    arpIntervalMs: 3200,
  },
  // Realm 02: Shape Up Citadel — crystalline Gmaj9 modular arpeggio
  2: {
    chord: [196.0, 246.94, 293.66, 369.99],
    scale: [493.88, 587.33, 739.99, 783.99, 987.77],
    cutoff: 920,
    breezeGain: 0.015,
    arpIntervalMs: 1950,
  },
  // Realm 03: BOSNET Archipelago — kinetic Am9 energetic pulse
  3: {
    chord: [110.0, 164.81, 246.94, 329.63],
    scale: [440.0, 523.25, 659.25, 783.99, 880.0],
    cutoff: 1020,
    breezeGain: 0.022,
    arpIntervalMs: 1450,
  },
  // Editorial Sanctum (below depth portal) — serene warm reading pad
  4: {
    chord: [146.83, 220.0, 277.18, 329.63],
    scale: [440.0, 554.37, 659.25, 880.0],
    cutoff: 520,
    breezeGain: 0.01,
    arpIntervalMs: 4200,
  },
};

class StudioSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private padOscs: OscillatorNode[] = [];
  private padGains: GainNode[] = [];
  private breezeGainNode: GainNode | null = null;
  private customAudioEl: HTMLAudioElement | null = null;
  private arpTimer: ReturnType<typeof setInterval> | null = null;
  private arpStep = 0;
  private initialized = false;
  private listeners = new Set<Listener>();

  private state: SoundState = {
    hasEntered: false,
    isPlaying: false,
    isMuted: true,
    volume: 0.55,
    activeRealm: 0,
  };

  constructor() {
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this.handleVisibilityChange);
    }
  }

  private handleVisibilityChange = () => {
    if (!this.ctx) return;
    if (document.hidden) {
      if (this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {});
      }
      if (this.customAudioEl && !this.customAudioEl.paused) {
        this.customAudioEl.pause();
      }
    } else if (!this.state.isMuted && this.state.isPlaying) {
      this.ctx.resume().catch(() => {});
      if (this.customAudioEl) {
        this.customAudioEl.play().catch(() => {});
      }
    }
  };

  public getState(): SoundState {
    return { ...this.state };
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  private ensureAudioGraph() {
    if (this.initialized || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Master chain
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Subtle stereo-like delay space bus for lush studio reverb tail
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.36;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.34;
    const delayDamp = ctx.createBiquadFilter();
    delayDamp.type = "lowpass";
    delayDamp.frequency.value = 1850;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.32;

    delay.connect(delayDamp);
    delayDamp.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayDamp.connect(delayWet);
    delayWet.connect(master);
    this.delayNode = delay;

    // Music bus & SFX bus
    const musicBus = ctx.createGain();
    musicBus.gain.value = 0.62;
    musicBus.connect(master);
    musicBus.connect(delay);
    this.musicBus = musicBus;

    const sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.85;
    sfxBus.connect(master);
    sfxBus.connect(delay);
    this.sfxBus = sfxBus;

    // Warm pad filter with slow breathing LFO
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = REALM_HARMONICS[0].cutoff;
    padFilter.Q.value = 0.8;
    padFilter.connect(musicBus);
    this.padFilter = padFilter;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 0.11;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start();

    // 4 lush detuned studio pad voices
    const initialChord = REALM_HARMONICS[0].chord;
    initialChord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1.5) * 4.5;
      gain.gain.value = idx === 0 ? 0.12 : 0.085;
      osc.connect(gain);
      gain.connect(padFilter);
      osc.start();
      this.padOscs.push(osc);
      this.padGains.push(gain);
    });

    // Soft filtered pink-noise breeze / maritime swell bed
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.018) * 0.45;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    noiseSrc.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = "bandpass";
    breezeFilter.frequency.value = 340;
    breezeFilter.Q.value = 0.65;

    const breezeGain = ctx.createGain();
    breezeGain.gain.value = REALM_HARMONICS[0].breezeGain;
    noiseSrc.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(musicBus);
    noiseSrc.start();
    this.breezeGainNode = breezeGain;

    this.initialized = true;
    this.probeOptionalLocalTheme();
  }

  private async probeOptionalLocalTheme() {
    if (typeof window === "undefined" || !this.ctx || !this.musicBus) return;
    try {
      const res = await fetch("/api/audio-check", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { available?: boolean };
      if (!data.available) return;

      const audio = new Audio("/audio/custom-theme.mp3");
      audio.loop = true;
      audio.crossOrigin = "anonymous";
      const src = this.ctx.createMediaElementSource(audio);
      const gain = this.ctx.createGain();
      gain.gain.value = 0.55;
      src.connect(gain);
      gain.connect(this.musicBus);
      this.customAudioEl = audio;
      if (!this.state.isMuted && this.state.isPlaying) {
        audio.play().catch(() => {});
      }
    } catch {
      // Optional local track not present — procedural score handles everything cleanly.
    }
  }

  private startArpeggioLoop() {
    this.stopArpeggioLoop();
    const harmonic = REALM_HARMONICS[this.state.activeRealm] ?? REALM_HARMONICS[0];
    this.arpTimer = setInterval(() => {
      if (this.state.isMuted || !this.state.isPlaying || document.hidden) return;
      this.playAmbientShimmerNote();
    }, harmonic.arpIntervalMs);
  }

  private stopArpeggioLoop() {
    if (this.arpTimer) {
      clearInterval(this.arpTimer);
      this.arpTimer = null;
    }
  }

  private playAmbientShimmerNote() {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;
    const harmonic = REALM_HARMONICS[this.state.activeRealm] ?? REALM_HARMONICS[0];
    const scale = harmonic.scale;
    const freq = scale[this.arpStep % scale.length];
    this.arpStep = (this.arpStep + (this.state.activeRealm === 3 ? 2 : 1)) % scale.length;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Realm 01 adds a gentle maritime bell overtone; Realm 02/03 use harp pluck
    osc.type = this.state.activeRealm === 1 ? "sine" : "triangle";
    overtone.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    const peak = this.state.activeRealm === 3 ? 0.055 : 0.042;
    const decay = this.state.activeRealm === 1 ? 2.4 : 1.5;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.18;

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.musicBus);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + decay + 0.08);
    overtone.stop(now + decay + 0.08);
  }

  public enterWithSound() {
    this.ensureAudioGraph();
    this.state.hasEntered = true;
    this.state.isMuted = false;
    this.state.isPlaying = true;

    if (this.ctx && this.masterGain) {
      this.ctx.resume().catch(() => {});
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(
        Math.max(0.02, this.state.volume * 0.48),
        now + 1.15
      );
      this.startArpeggioLoop();
      this.playEntranceBloom();
    }
    if (this.customAudioEl) {
      this.customAudioEl.play().catch(() => {});
    }
    this.emit();
  }

  public enterSilently() {
    this.state.hasEntered = true;
    this.state.isMuted = true;
    this.state.isPlaying = false;
    this.emit();
  }

  public toggleMute() {
    if (!this.initialized) {
      this.enterWithSound();
      return;
    }
    const nextMuted = !this.state.isMuted;
    this.state.isMuted = nextMuted;
    this.state.isPlaying = !nextMuted;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      if (nextMuted) {
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);
        this.stopArpeggioLoop();
        if (this.customAudioEl) this.customAudioEl.pause();
      } else {
        this.ctx.resume().catch(() => {});
        this.masterGain.gain.setTargetAtTime(
          Math.max(0.02, this.state.volume * 0.48),
          now,
          0.2
        );
        this.startArpeggioLoop();
        if (this.customAudioEl) this.customAudioEl.play().catch(() => {});
        this.playPinPluck(2);
      }
    }
    this.emit();
  }

  public setVolume(nextVolume: number) {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    this.state.volume = clamped;
    if (this.ctx && this.masterGain && !this.state.isMuted) {
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.0001, clamped * 0.48),
        this.ctx.currentTime,
        0.08
      );
    }
    this.emit();
  }

  public setRealm(realmIndex: number) {
    const clamped = Math.max(0, Math.min(4, realmIndex));
    if (this.state.activeRealm === clamped) return;
    const direction = clamped > this.state.activeRealm ? 1 : -1;
    this.state.activeRealm = clamped;

    if (this.ctx && this.initialized) {
      const now = this.ctx.currentTime;
      const harmonic = REALM_HARMONICS[clamped] ?? REALM_HARMONICS[0];

      this.padOscs.forEach((osc, i) => {
        const targetFreq = harmonic.chord[i] ?? harmonic.chord[0];
        osc.frequency.setTargetAtTime(targetFreq, now, 0.65);
      });
      if (this.padFilter) {
        this.padFilter.frequency.setTargetAtTime(harmonic.cutoff, now, 0.55);
      }
      if (this.breezeGainNode) {
        this.breezeGainNode.gain.setTargetAtTime(harmonic.breezeGain, now, 0.55);
      }
      if (!this.state.isMuted && this.state.isPlaying) {
        this.startArpeggioLoop();
        if (clamped <= 3) {
          this.playPortalWhoosh(direction);
        }
      }
    }
    this.emit();
  }

  private playEntranceBloom() {
    if (!this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const notes = [293.66, 440.0, 587.33, 739.99];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxBus) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.0001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.06, now + i * 0.085 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 1.5);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 1.6);
    });
  }

  public playPortalWhoosh(direction: number = 1) {
    if (!this.ctx || !this.sfxBus || this.state.isMuted) return;
    const now = this.ctx.currentTime;
    const dur = 0.68;

    // Soft parchment / ink breeze whoosh
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.6;
    const startFreq = direction > 0 ? 220 : 1150;
    const endFreq = direction > 0 ? 1280 : 260;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + dur * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxBus);
    noise.start(now);
    noise.stop(now + dur + 0.04);
  }

  public playPinPluck(index: number = 0) {
    if (!this.ctx || !this.sfxBus || this.state.isMuted) return;
    const now = this.ctx.currentTime;
    const harmonic = REALM_HARMONICS[this.state.activeRealm] ?? REALM_HARMONICS[0];
    const freq = harmonic.scale[Math.abs(index) % harmonic.scale.length];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  public playSliderTick(normalizedValue: number = 0.5) {
    if (!this.ctx || !this.sfxBus || this.state.isMuted) return;
    const now = this.ctx.currentTime;
    const freq = 340 + Math.min(1, Math.max(0, normalizedValue)) * 520;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  public playCopyChime() {
    if (!this.ctx || !this.sfxBus || this.state.isMuted) return;
    const now = this.ctx.currentTime;
    [880, 1318.51].forEach((freq, i) => {
      if (!this.ctx || !this.sfxBus) return;
      const t = now + i * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.58);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + 0.62);
    });
  }
}

export const soundEngine = new StudioSoundEngine();
