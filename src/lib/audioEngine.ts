/**
 * Pure Web Audio engine — zero grain, zero noise, zero hiss.
 * Strictly sine oscillators only, no Math.random(), no ConvolverNode,
 * no DynamicsCompressorNode, latencyHint: 'playback', gentle low-pass echo,
 * 16-voice cap, 30ms lookahead, and full automatic node cleanup.
 */

type MusicMode = 'none' | 'ambient' | 'manuscript';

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

// Soft nocturnal piano loop (F major 9 / Dm9 / Bbmaj7 / C9sus4)
const AMBIENT_LOOP: NoteStep[] = [
  // Measure 1 — Fmaj9
  { midi: 53, beat: 0.0, dur: 2.8, vel: 0.048 },
  { midi: 60, beat: 0.5, dur: 2.2, vel: 0.036 },
  { midi: 64, beat: 1.0, dur: 2.0, vel: 0.034 },
  { midi: 67, beat: 1.5, dur: 2.0, vel: 0.032 },
  { midi: 69, beat: 2.5, dur: 1.8, vel: 0.030 },
  // Measure 2 — Dm9
  { midi: 50, beat: 4.0, dur: 2.8, vel: 0.046 },
  { midi: 57, beat: 4.5, dur: 2.2, vel: 0.034 },
  { midi: 60, beat: 5.0, dur: 2.0, vel: 0.034 },
  { midi: 64, beat: 5.5, dur: 2.0, vel: 0.032 },
  { midi: 65, beat: 6.5, dur: 1.8, vel: 0.028 },
  // Measure 3 — Bbmaj7
  { midi: 46, beat: 8.0, dur: 2.8, vel: 0.044 },
  { midi: 53, beat: 8.5, dur: 2.2, vel: 0.034 },
  { midi: 57, beat: 9.0, dur: 2.0, vel: 0.032 },
  { midi: 62, beat: 9.5, dur: 2.0, vel: 0.030 },
  { midi: 65, beat: 10.5, dur: 1.8, vel: 0.030 },
  // Measure 4 — C6/9
  { midi: 48, beat: 12.0, dur: 2.8, vel: 0.045 },
  { midi: 55, beat: 12.5, dur: 2.2, vel: 0.032 },
  { midi: 59, beat: 13.0, dur: 2.0, vel: 0.030 },
  { midi: 62, beat: 13.5, dur: 2.0, vel: 0.030 },
  { midi: 64, beat: 14.5, dur: 1.9, vel: 0.032 },
];

// Romantic waltz-like ballad for the Secret Manuscript
const MANUSCRIPT_LOOP: NoteStep[] = [
  // Eb major tender melody
  { midi: 51, beat: 0.0, dur: 2.6, vel: 0.05 },
  { midi: 58, beat: 0.5, dur: 1.9, vel: 0.032 },
  { midi: 63, beat: 1.0, dur: 1.8, vel: 0.030 },
  { midi: 70, beat: 0.0, dur: 1.6, vel: 0.046 },
  { midi: 72, beat: 1.5, dur: 1.2, vel: 0.044 },
  { midi: 70, beat: 2.5, dur: 1.4, vel: 0.040 },

  // Cm9
  { midi: 48, beat: 3.5, dur: 2.6, vel: 0.048 },
  { midi: 55, beat: 4.0, dur: 1.9, vel: 0.032 },
  { midi: 62, beat: 4.5, dur: 1.8, vel: 0.030 },
  { midi: 67, beat: 3.5, dur: 1.7, vel: 0.045 },
  { midi: 70, beat: 5.0, dur: 1.4, vel: 0.042 },
  { midi: 67, beat: 6.0, dur: 1.4, vel: 0.038 },

  // Abmaj7
  { midi: 44, beat: 7.0, dur: 2.6, vel: 0.046 },
  { midi: 51, beat: 7.5, dur: 1.9, vel: 0.030 },
  { midi: 56, beat: 8.0, dur: 1.8, vel: 0.030 },
  { midi: 63, beat: 7.0, dur: 1.6, vel: 0.044 },
  { midi: 65, beat: 8.5, dur: 1.2, vel: 0.042 },
  { midi: 63, beat: 9.5, dur: 1.3, vel: 0.038 },

  // Bb9sus4 -> Bb7
  { midi: 46, beat: 10.5, dur: 2.8, vel: 0.048 },
  { midi: 53, beat: 11.0, dur: 1.9, vel: 0.030 },
  { midi: 58, beat: 11.5, dur: 1.9, vel: 0.030 },
  { midi: 62, beat: 10.5, dur: 1.5, vel: 0.042 },
  { midi: 60, beat: 12.0, dur: 1.2, vel: 0.040 },
  { midi: 58, beat: 13.0, dur: 1.6, vel: 0.036 },
];

// Gentle "Joyeux Anniversaire" piano arrangement in F major
const BIRTHDAY_MELODY: NoteStep[] = [
  { midi: 60, beat: 0.0, dur: 0.45, vel: 0.055 },
  { midi: 60, beat: 0.48, dur: 0.35, vel: 0.050 },
  { midi: 62, beat: 0.9, dur: 0.85, vel: 0.062 },
  { midi: 60, beat: 1.85, dur: 0.85, vel: 0.060 },
  { midi: 65, beat: 2.8, dur: 0.9, vel: 0.068 },
  { midi: 64, beat: 3.8, dur: 1.5, vel: 0.060 },
  { midi: 53, beat: 0.9, dur: 2.6, vel: 0.036 },
  { midi: 57, beat: 1.85, dur: 1.9, vel: 0.030 },
  { midi: 48, beat: 3.8, dur: 1.6, vel: 0.034 },

  { midi: 60, beat: 5.5, dur: 0.45, vel: 0.055 },
  { midi: 60, beat: 5.98, dur: 0.35, vel: 0.050 },
  { midi: 62, beat: 6.4, dur: 0.85, vel: 0.062 },
  { midi: 60, beat: 7.35, dur: 0.85, vel: 0.060 },
  { midi: 67, beat: 8.3, dur: 0.9, vel: 0.070 },
  { midi: 65, beat: 9.3, dur: 1.5, vel: 0.062 },
  { midi: 48, beat: 6.4, dur: 2.6, vel: 0.034 },
  { midi: 55, beat: 7.35, dur: 1.9, vel: 0.028 },
  { midi: 53, beat: 9.3, dur: 1.6, vel: 0.036 },

  { midi: 60, beat: 11.0, dur: 0.45, vel: 0.058 },
  { midi: 60, beat: 11.48, dur: 0.35, vel: 0.052 },
  { midi: 72, beat: 11.9, dur: 0.9, vel: 0.072 },
  { midi: 69, beat: 12.9, dur: 0.9, vel: 0.065 },
  { midi: 65, beat: 13.9, dur: 0.85, vel: 0.062 },
  { midi: 64, beat: 14.8, dur: 0.85, vel: 0.058 },
  { midi: 62, beat: 15.7, dur: 1.25, vel: 0.060 },
  { midi: 53, beat: 11.9, dur: 2.6, vel: 0.036 },
  { midi: 46, beat: 15.7, dur: 1.4, vel: 0.034 },

  { midi: 70, beat: 17.2, dur: 0.45, vel: 0.064 },
  { midi: 70, beat: 17.68, dur: 0.35, vel: 0.056 },
  { midi: 69, beat: 18.1, dur: 0.9, vel: 0.066 },
  { midi: 65, beat: 19.1, dur: 0.9, vel: 0.062 },
  { midi: 67, beat: 20.1, dur: 0.95, vel: 0.065 },
  { midi: 65, beat: 21.15, dur: 2.2, vel: 0.072 },
  { midi: 48, beat: 18.1, dur: 2.5, vel: 0.034 },
  { midi: 53, beat: 21.15, dur: 2.5, vel: 0.042 },
  { midi: 60, beat: 21.15, dur: 2.4, vel: 0.030 },
];

const CHIME_PENTATONIC_MIDIS = [72, 74, 77, 79, 81, 84, 86, 89];

class PureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private echoSend: GainNode | null = null;
  private activeVoices = 0;
  private musicMode: MusicMode = 'none';
  private ambientWanted = false;
  private loopTimer: number | null = null;
  private birthdayTimers: number[] = [];
  private chimeCursor = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx({ latencyHint: 'playback' });

      const master = this.ctx.createGain();
      master.gain.value = 0.65;
      master.connect(this.ctx.destination);
      this.masterGain = master;

      // Gentle low-pass filtered echo bus (no ConvolverNode, no Compressor)
      const send = this.ctx.createGain();
      send.gain.value = 0.24;

      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.34;

      const lpFilter = this.ctx.createBiquadFilter();
      lpFilter.type = 'lowpass';
      lpFilter.frequency.value = 1150;
      lpFilter.Q.value = 0.5;

      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.28;

      const wetOut = this.ctx.createGain();
      wetOut.gain.value = 0.55;

      send.connect(delay);
      delay.connect(lpFilter);
      lpFilter.connect(feedback);
      feedback.connect(delay);
      lpFilter.connect(wetOut);
      wetOut.connect(master);

      this.echoSend = send;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  /** Plays a single pure sine piano/bell voice with soft envelope and auto-disconnect. */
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
    const attack = 0.028;
    const releaseStart = now + attack + Math.max(0.12, duration * 0.62);
    const stopTime = now + duration + 0.14;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + attack);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain * 0.36), releaseStart);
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
  }

  /** Soft pure harmonic chime on screen tap or firework burst (zero noise). */
  public playFireworkChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const idx = this.chimeCursor % CHIME_PENTATONIC_MIDIS.length;
    this.chimeCursor += 1;
    const rootMidi = CHIME_PENTATONIC_MIDIS[idx];
    const fifthMidi = rootMidi + 7;

    this.playSineVoice(midiToFreq(rootMidi), 0.0, 1.45, 0.042, true);
    this.playSineVoice(midiToFreq(fifthMidi), 0.055, 1.25, 0.024, true);
  }

  /** Soft rising piano arpeggio for opening the envelope. */
  public playEnvelopeArpeggio(): void {
    const notes = [53, 60, 64, 67, 72, 76, 79];
    notes.forEach((midi, i) => {
      this.playSineVoice(midiToFreq(midi), i * 0.095, 2.35, 0.042 - i * 0.002, true);
    });
  }

  /** Gentle ascending interval when launching a wish lantern. */
  public playLanternTone(): void {
    this.playSineVoice(midiToFreq(65), 0.0, 1.5, 0.042, true);
    this.playSineVoice(midiToFreq(72), 0.14, 1.7, 0.036, true);
    this.playSineVoice(midiToFreq(76), 0.28, 1.9, 0.030, true);
  }

  /** Warm resolution chord after blowing out the birthday candle. */
  public playCandleWishChord(): void {
    const chord = [53, 60, 65, 69, 72, 77];
    chord.forEach((midi, i) => {
      this.playSineVoice(midiToFreq(midi), i * 0.06, 2.8, 0.038, true);
    });
  }

  /** Progressive pure harmonic tap/chime as the wax seal cracks across 3 clicks. */
  public playSealCrack(step: 1 | 2 | 3): void {
    if (step === 1) {
      this.playSineVoice(midiToFreq(69), 0.0, 0.65, 0.048, true);
      this.playSineVoice(midiToFreq(76), 0.03, 0.5, 0.028, true);
    } else if (step === 2) {
      this.playSineVoice(midiToFreq(72), 0.0, 0.75, 0.052, true);
      this.playSineVoice(midiToFreq(79), 0.03, 0.65, 0.034, true);
      this.playSineVoice(midiToFreq(84), 0.07, 0.85, 0.024, true);
    } else {
      this.playEnvelopeArpeggio();
    }
  }

  /** Mysterious soft descending interval when tapping the locked January 5 seal early. */
  public playLockedChime(): void {
    this.playSineVoice(midiToFreq(69), 0.0, 0.9, 0.042, true);
    this.playSineVoice(midiToFreq(64), 0.14, 1.1, 0.036, true);
    this.playSineVoice(midiToFreq(60), 0.28, 1.3, 0.026, true);
  }

  /** Delicate pure metallic-sine glint played softly as gold foil is scratched. */
  public playScratchGlint(): void {
    const idx = this.chimeCursor % CHIME_PENTATONIC_MIDIS.length;
    this.chimeCursor += 1;
    this.playSineVoice(midiToFreq(CHIME_PENTATONIC_MIDIS[idx] + 12), 0.0, 0.14, 0.012, false);
  }

  /** Tender warm chord played when "Je t'aime" is fully revealed under the foil. */
  public playRevealLoveChord(): void {
    const notes = [57, 64, 69, 73, 76, 81];
    notes.forEach((midi, i) => {
      this.playSineVoice(midiToFreq(midi), i * 0.075, 2.6, 0.036, true);
    });
  }

  private clearLoopTimer(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private clearBirthdayTimers(): void {
    this.birthdayTimers.forEach((id) => window.clearTimeout(id));
    this.birthdayTimers = [];
  }

  private startLoop(mode: 'ambient' | 'manuscript'): void {
    this.clearLoopTimer();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const sequence = mode === 'ambient' ? AMBIENT_LOOP : MANUSCRIPT_LOOP;
    const beatDurSec = mode === 'ambient' ? 0.92 : 0.78;
    const totalBeats = mode === 'ambient' ? 16 : 14;
    const loopMs = totalBeats * beatDurSec * 1000;

    const schedulePass = () => {
      if (this.musicMode !== mode) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      sequence.forEach((step) => {
        this.playSineVoice(
          midiToFreq(step.midi),
          step.beat * beatDurSec,
          step.dur * beatDurSec,
          step.vel,
          true
        );
      });
    };

    schedulePass();
    this.loopTimer = window.setInterval(schedulePass, loopMs);
  }

  public isAmbientPlaying(): boolean {
    return this.ambientWanted;
  }

  public toggleAmbient(): boolean {
    this.ambientWanted = !this.ambientWanted;
    if (this.ambientWanted) {
      this.musicMode = 'ambient';
      this.startLoop('ambient');
    } else if (this.musicMode === 'ambient') {
      this.musicMode = 'none';
      this.clearLoopTimer();
    }
    return this.ambientWanted;
  }

  public startManuscriptMusic(): void {
    this.clearLoopTimer();
    this.musicMode = 'manuscript';
    this.startLoop('manuscript');
  }

  public stopManuscriptMusic(): void {
    if (this.musicMode === 'manuscript') {
      this.clearLoopTimer();
      if (this.ambientWanted) {
        this.musicMode = 'ambient';
        this.startLoop('ambient');
      } else {
        this.musicMode = 'none';
      }
    }
  }

  /** Plays "Joyeux Anniversaire" softly on pure sine piano tones. */
  public playBirthdayMelody(): void {
    this.clearBirthdayTimers();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const beatSec = 0.56;
    BIRTHDAY_MELODY.forEach((step) => {
      const id = window.setTimeout(() => {
        if (typeof document !== 'undefined' && document.hidden) return;
        this.playSineVoice(
          midiToFreq(step.midi),
          0,
          step.dur * beatSec,
          step.vel,
          true
        );
      }, Math.round(step.beat * beatSec * 1000));
      this.birthdayTimers.push(id);
    });
  }

  public dispose(): void {
    this.clearLoopTimer();
    this.clearBirthdayTimers();
    this.musicMode = 'none';
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.echoSend = null;
    }
  }
}

export const audioEngine = new PureAudioEngine();
