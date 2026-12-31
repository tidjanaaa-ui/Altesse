/**
 * Pure Web Audio engine — zero grain, zero noise, zero hiss.
 * Strictly sine oscillators only, no Math.random(), no ConvolverNode,
 * no DynamicsCompressorNode, latencyHint: 'playback', gentle low-pass echo,
 * 16-voice cap, 30ms lookahead, and full automatic node cleanup.
 */

interface NoteStep {
  midi: number;
  beat: number;
  dur: number;
  vel: number;
}

const MAX_VOICES = 16;
const LOOKAHEAD_SEC = 0.03;

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Warm felt-piano arrangement of "Vive le vent" (Jingle Bells) refrain in C major
 * with gentle left-hand accompaniment chords.
 */
const CHRISTMAS_LOOP: NoteStep[] = [
  // Measure 1 (C)
  { midi: 76, beat: 0.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 1.0, dur: 0.95, vel: 0.054 },
  { midi: 76, beat: 2.0, dur: 1.9, vel: 0.060 },
  { midi: 48, beat: 0.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 1.0, dur: 2.6, vel: 0.026 },
  { midi: 60, beat: 2.0, dur: 1.8, vel: 0.024 },

  // Measure 2 (C)
  { midi: 76, beat: 4.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 5.0, dur: 0.95, vel: 0.054 },
  { midi: 76, beat: 6.0, dur: 1.9, vel: 0.060 },
  { midi: 48, beat: 4.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 5.0, dur: 2.6, vel: 0.026 },
  { midi: 64, beat: 6.0, dur: 1.8, vel: 0.024 },

  // Measure 3 (C)
  { midi: 76, beat: 8.0, dur: 0.95, vel: 0.058 },
  { midi: 79, beat: 9.0, dur: 0.95, vel: 0.062 },
  { midi: 72, beat: 10.0, dur: 1.45, vel: 0.058 },
  { midi: 74, beat: 11.5, dur: 0.48, vel: 0.052 },
  { midi: 48, beat: 8.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 10.0, dur: 1.8, vel: 0.026 },

  // Measure 4 (C)
  { midi: 76, beat: 12.0, dur: 3.6, vel: 0.062 },
  { midi: 48, beat: 12.0, dur: 3.6, vel: 0.042 },
  { midi: 55, beat: 12.5, dur: 3.0, vel: 0.026 },
  { midi: 60, beat: 13.0, dur: 2.6, vel: 0.024 },
  { midi: 64, beat: 14.0, dur: 1.8, vel: 0.022 },

  // Measure 5 (F)
  { midi: 77, beat: 16.0, dur: 0.95, vel: 0.060 },
  { midi: 77, beat: 17.0, dur: 0.95, vel: 0.056 },
  { midi: 77, beat: 18.0, dur: 1.45, vel: 0.058 },
  { midi: 77, beat: 19.5, dur: 0.48, vel: 0.052 },
  { midi: 53, beat: 16.0, dur: 3.6, vel: 0.040 },
  { midi: 60, beat: 18.0, dur: 1.8, vel: 0.026 },

  // Measure 6 (F -> C)
  { midi: 77, beat: 20.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 21.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 22.0, dur: 0.95, vel: 0.056 },
  { midi: 76, beat: 23.0, dur: 0.48, vel: 0.050 },
  { midi: 76, beat: 23.5, dur: 0.48, vel: 0.050 },
  { midi: 48, beat: 20.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 22.0, dur: 1.8, vel: 0.026 },

  // Measure 7 (D7 / Dm)
  { midi: 76, beat: 24.0, dur: 0.95, vel: 0.058 },
  { midi: 74, beat: 25.0, dur: 0.95, vel: 0.056 },
  { midi: 74, beat: 26.0, dur: 0.95, vel: 0.056 },
  { midi: 76, beat: 27.0, dur: 0.95, vel: 0.058 },
  { midi: 50, beat: 24.0, dur: 3.6, vel: 0.038 },
  { midi: 57, beat: 26.0, dur: 1.8, vel: 0.024 },

  // Measure 8 (G7)
  { midi: 74, beat: 28.0, dur: 1.9, vel: 0.060 },
  { midi: 79, beat: 30.0, dur: 1.9, vel: 0.062 },
  { midi: 43, beat: 28.0, dur: 3.6, vel: 0.038 },
  { midi: 50, beat: 29.0, dur: 2.6, vel: 0.026 },
  { midi: 53, beat: 30.0, dur: 1.8, vel: 0.024 },
  { midi: 59, beat: 31.0, dur: 1.0, vel: 0.022 },

  // Measure 9 (C)
  { midi: 76, beat: 32.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 33.0, dur: 0.95, vel: 0.054 },
  { midi: 76, beat: 34.0, dur: 1.9, vel: 0.060 },
  { midi: 48, beat: 32.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 34.0, dur: 1.8, vel: 0.026 },

  // Measure 10 (C)
  { midi: 76, beat: 36.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 37.0, dur: 0.95, vel: 0.054 },
  { midi: 76, beat: 38.0, dur: 1.9, vel: 0.060 },
  { midi: 48, beat: 36.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 38.0, dur: 1.8, vel: 0.026 },

  // Measure 11 (C)
  { midi: 76, beat: 40.0, dur: 0.95, vel: 0.058 },
  { midi: 79, beat: 41.0, dur: 0.95, vel: 0.062 },
  { midi: 72, beat: 42.0, dur: 1.45, vel: 0.058 },
  { midi: 74, beat: 43.5, dur: 0.48, vel: 0.052 },
  { midi: 48, beat: 40.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 42.0, dur: 1.8, vel: 0.026 },

  // Measure 12 (C)
  { midi: 76, beat: 44.0, dur: 3.6, vel: 0.062 },
  { midi: 48, beat: 44.0, dur: 3.6, vel: 0.042 },
  { midi: 55, beat: 44.5, dur: 3.0, vel: 0.026 },
  { midi: 60, beat: 45.0, dur: 2.6, vel: 0.024 },
  { midi: 64, beat: 46.0, dur: 1.8, vel: 0.022 },

  // Measure 13 (F)
  { midi: 77, beat: 48.0, dur: 0.95, vel: 0.060 },
  { midi: 77, beat: 49.0, dur: 0.95, vel: 0.056 },
  { midi: 77, beat: 50.0, dur: 1.45, vel: 0.058 },
  { midi: 77, beat: 51.5, dur: 0.48, vel: 0.052 },
  { midi: 53, beat: 48.0, dur: 3.6, vel: 0.040 },
  { midi: 60, beat: 50.0, dur: 1.8, vel: 0.026 },

  // Measure 14 (F -> C)
  { midi: 77, beat: 52.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 53.0, dur: 0.95, vel: 0.058 },
  { midi: 76, beat: 54.0, dur: 0.95, vel: 0.056 },
  { midi: 76, beat: 55.0, dur: 0.48, vel: 0.050 },
  { midi: 76, beat: 55.5, dur: 0.48, vel: 0.050 },
  { midi: 48, beat: 52.0, dur: 3.6, vel: 0.040 },
  { midi: 55, beat: 54.0, dur: 1.8, vel: 0.026 },

  // Measure 15 (G7)
  { midi: 79, beat: 56.0, dur: 0.95, vel: 0.064 },
  { midi: 79, beat: 57.0, dur: 0.95, vel: 0.060 },
  { midi: 77, beat: 58.0, dur: 0.95, vel: 0.058 },
  { midi: 74, beat: 59.0, dur: 0.95, vel: 0.056 },
  { midi: 43, beat: 56.0, dur: 3.6, vel: 0.038 },
  { midi: 50, beat: 57.0, dur: 2.6, vel: 0.026 },
  { midi: 53, beat: 58.0, dur: 1.8, vel: 0.024 },

  // Measure 16 (C resolution)
  { midi: 72, beat: 60.0, dur: 3.9, vel: 0.066 },
  { midi: 48, beat: 60.0, dur: 4.0, vel: 0.044 },
  { midi: 55, beat: 60.4, dur: 3.6, vel: 0.028 },
  { midi: 60, beat: 60.8, dur: 3.2, vel: 0.024 },
  { midi: 64, beat: 61.2, dur: 2.8, vel: 0.022 },
];

const CHRISTMAS_BEAT_SEC = 0.44;
const CHRISTMAS_TOTAL_BEATS = 65.0;

class PureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private echoSend: GainNode | null = null;
  private activeVoices = 0;
  private ambientWanted = true;
  private ambientRunning = false;
  private pendingFreshPass = false;
  private loopTimer: number | null = null;
  private noteTimers: number[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx({ latencyHint: 'playback' });

      const master = this.ctx.createGain();
      master.gain.value = 0.68;
      master.connect(this.ctx.destination);
      this.masterGain = master;

      // Gentle low-pass filtered echo bus (no ConvolverNode, no Compressor)
      const send = this.ctx.createGain();
      send.gain.value = 0.28;

      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.36;

      const lpFilter = this.ctx.createBiquadFilter();
      lpFilter.type = 'lowpass';
      lpFilter.frequency.value = 1400;
      lpFilter.Q.value = 0.5;

      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.30;

      const wetOut = this.ctx.createGain();
      wetOut.gain.value = 0.56;

      send.connect(delay);
      delay.connect(lpFilter);
      lpFilter.connect(feedback);
      feedback.connect(delay);
      lpFilter.connect(wetOut);
      wetOut.connect(master);

      this.echoSend = send;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx
        .resume()
        .then(() => {
          if (this.ambientWanted && this.pendingFreshPass && this.ctx?.state === 'running') {
            this.pendingFreshPass = false;
            this.startChristmasLoop();
          }
        })
        .catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.ambientWanted && (!this.ambientRunning || (this.pendingFreshPass && ctx.state === 'running'))) {
      this.pendingFreshPass = false;
      this.startChristmasLoop();
    }
  }

  /** Plays a single warm felt-piano pure sine voice with soft envelope and auto-disconnect. */
  private playSineVoice(
    freq: number,
    startOffset: number,
    duration: number,
    peakGain: number,
    sendEcho: boolean
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.echoSend) return;
    if (this.activeVoices >= MAX_VOICES) return;

    const now = ctx.currentTime + LOOKAHEAD_SEC + Math.max(0, startOffset);
    const attack = 0.014;
    const releaseStart = now + attack + Math.max(0.12, duration * 0.48);
    const stopTime = now + duration + 0.18;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + attack);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain * 0.42), releaseStart);
    gain.gain.exponentialRampToValueAtTime(0.0001, stopTime);

    osc.connect(gain);
    gain.connect(this.masterGain);
    if (sendEcho) {
      gain.connect(this.echoSend);
    }

    this.activeVoices += 1;
    osc.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
      osc.disconnect();
      gain.disconnect();
    };

    osc.start(now);
    osc.stop(stopTime + 0.02);

    // Subtle pure-sine 2nd harmonic for warm felt-piano body
    if (this.activeVoices < MAX_VOICES && freq >= 120 && freq <= 1200) {
      const overtone = ctx.createOscillator();
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overGain = ctx.createGain();
      const overPeak = peakGain * 0.16;
      const overStop = now + Math.min(duration * 0.55, 0.52);
      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.linearRampToValueAtTime(overPeak, now + 0.008);
      overGain.gain.exponentialRampToValueAtTime(0.0001, overStop);

      overtone.connect(overGain);
      overGain.connect(this.masterGain);
      if (sendEcho) {
        overGain.connect(this.echoSend);
      }

      this.activeVoices += 1;
      overtone.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        overtone.disconnect();
        overGain.disconnect();
      };

      overtone.start(now);
      overtone.stop(overStop + 0.02);
    }
  }

  // All non-"Vive le vent" sound effects are intentionally silent so only the piano loop plays.
  public playFireworkChime(): void {}
  public playEnvelopeArpeggio(): void {}
  public playLanternTone(): void {}
  public playCandleWishChord(): void {}
  public playSealCrack(_step: 1 | 2 | 3): void {}
  public playLockedChime(): void {}
  public playScratchGlint(): void {}
  public playRevealLoveChord(): void {}

  private clearChristmasTimers(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    this.noteTimers.forEach((id) => window.clearTimeout(id));
    this.noteTimers = [];
    this.ambientRunning = false;
  }

  private scheduleChristmasPass(): void {
    if (!this.ambientWanted) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Clear stale note timers before scheduling the fresh pass
    this.noteTimers.forEach((id) => window.clearTimeout(id));
    this.noteTimers = [];

    CHRISTMAS_LOOP.forEach((step) => {
      const id = window.setTimeout(() => {
        if (!this.ambientWanted) return;
        if (typeof document !== 'undefined' && document.hidden) return;
        this.playSineVoice(
          midiToFreq(step.midi),
          0,
          step.dur * CHRISTMAS_BEAT_SEC,
          step.vel,
          true
        );
      }, Math.round(step.beat * CHRISTMAS_BEAT_SEC * 1000));
      this.noteTimers.push(id);
    });
  }

  public startChristmasLoop(): void {
    this.ambientWanted = true;
    this.clearChristmasTimers();
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.ambientRunning = true;
    if (ctx.state === 'suspended') {
      this.pendingFreshPass = true;
    }
    const loopMs = CHRISTMAS_TOTAL_BEATS * CHRISTMAS_BEAT_SEC * 1000;
    this.scheduleChristmasPass();
    this.loopTimer = window.setInterval(() => {
      this.scheduleChristmasPass();
    }, loopMs);
  }

  public isAmbientPlaying(): boolean {
    return this.ambientWanted;
  }

  public toggleAmbient(): boolean {
    if (this.ambientWanted) {
      this.ambientWanted = false;
      this.clearChristmasTimers();
    } else {
      this.startChristmasLoop();
    }
    return this.ambientWanted;
  }

  /** Keep Christmas music flowing continuously when opening the Secret Manuscript. */
  public startManuscriptMusic(): void {
    if (this.ambientWanted && !this.ambientRunning) {
      this.startChristmasLoop();
    }
  }

  public stopManuscriptMusic(): void {
    // Intentionally keep the Christmas sound active permanently unless user mutes.
  }

  /** Intentionally silent so only "Vive le vent" plays across the entire site. */
  public playBirthdayMelody(): void {}

  public dispose(): void {
    this.clearChristmasTimers();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.echoSend = null;
    }
  }
}

export const audioEngine = new PureAudioEngine();
