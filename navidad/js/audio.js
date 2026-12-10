/**
 * 8-track MP3 Holiday Audio Engine (intro.mp3 + 7 genre tracks)
 * with smooth volume fading and an automatic Web Audio fallback
 * whenever an MP3 file has not been added to /audio/ yet.
 */

export const AUDIO_TRACK_FILES = {
  intro: 'audio/Intro.mp3',
  jazz: 'audio/Jazz.mp3',
  rock: 'audio/Rock.mp3',
  pop: 'audio/Pop.mp3',
  classical: 'audio/Clasical.mp3',
  latin: 'audio/Latin.mp3',
  lofi: 'audio/Electronic.mp3',
  acoustic: 'audio/Folk.mp3',
};

const SYNTH_FALLBACK_PATTERNS = {
  intro: {
    tempoMs: 490,
    wave: 'sine',
    filterHz: 1900,
    chords: [
      [261.63, 329.63, 392.0, 523.25],
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 493.88, 587.33],
  },
  jazz: {
    tempoMs: 520,
    wave: 'triangle',
    filterHz: 1100,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [293.66, 349.23, 440.0, 523.25],
      [196.0, 246.94, 349.23, 440.0],
    ],
    melody: [523.25, 659.25, 587.33, 493.88, 523.25, 440.0, 587.33, 659.25],
  },
  rock: {
    tempoMs: 360,
    wave: 'sawtooth',
    filterHz: 950,
    chords: [
      [196.0, 293.66, 392.0],
      [164.81, 246.94, 329.63],
      [261.63, 329.63, 392.0],
      [293.66, 369.99, 440.0],
    ],
    melody: [392.0, 493.88, 587.33, 493.88, 523.25, 493.88, 440.0, 587.33],
  },
  pop: {
    tempoMs: 380,
    wave: 'sine',
    filterHz: 1800,
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    melody: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25],
  },
  classical: {
    tempoMs: 460,
    wave: 'sine',
    filterHz: 2100,
    chords: [
      [261.63, 329.63, 392.0],
      [246.94, 293.66, 392.0],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    melody: [783.99, 659.25, 523.25, 587.33, 659.25, 523.25, 440.0, 523.25],
  },
  latin: {
    tempoMs: 340,
    wave: 'triangle',
    filterHz: 1450,
    chords: [
      [293.66, 349.23, 440.0, 523.25],
      [196.0, 246.94, 349.23, 440.0],
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 277.18, 329.63, 392.0],
    ],
    melody: [587.33, 659.25, 587.33, 523.25, 493.88, 523.25, 659.25, 440.0],
  },
  lofi: {
    tempoMs: 560,
    wave: 'sine',
    filterHz: 780,
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63],
      [130.81, 164.81, 196.0, 246.94],
    ],
    melody: [440.0, 392.0, 329.63, 392.0, 523.25, 493.88, 440.0, 392.0],
  },
  acoustic: {
    tempoMs: 430,
    wave: 'triangle',
    filterHz: 1300,
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [146.83, 220.0, 293.66, 369.99],
      [164.81, 246.94, 329.63, 392.0],
      [130.81, 196.0, 261.63, 329.63],
    ],
    melody: [392.0, 440.0, 493.88, 587.33, 493.88, 440.0, 392.0, 329.63],
  },
};

class HolidayAudioEngine {
  constructor() {
    this.assetBase = './';
    this.ctx = null;
    this.synthTimer = null;
    this.htmlAudio = null;
    this.fadeTimer = null;
    this.playing = false;
    this.mutedByUser = false;
    this.currentTrack = 'intro';
    this.step = 0;
    this.missingMp3Cache = new Set();
    this.requestId = 0;
  }

  configure({ assetBase = './' } = {}) {
    this.assetBase = assetBase;
  }

  getTrackUrl(track) {
    const rel = AUDIO_TRACK_FILES[track] || AUDIO_TRACK_FILES.intro;
    return `${this.assetBase}${rel}`;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  stopHtmlAudio() {
    if (this.fadeTimer) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.htmlAudio) {
      try {
        this.htmlAudio.pause();
        this.htmlAudio.src = '';
      } catch {
        // ignore
      }
      this.htmlAudio = null;
    }
  }

  stopSynth() {
    if (this.synthTimer) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
  }

  playTone(freq, duration, { wave = 'sine', volume = 0.04, filterHz = 1400, delay = 0 } = {}) {
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterHz, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  startSynthFallback(track) {
    this.stopSynth();
    if (!this.playing) return;
    if (!this.ensureContext()) return;
    const pattern = SYNTH_FALLBACK_PATTERNS[track] || SYNTH_FALLBACK_PATTERNS.intro;
    this.step = 0;

    const tick = () => {
      if (!this.playing) return;
      const beat = this.step % 8;
      const chordIdx = Math.floor(this.step / 4) % pattern.chords.length;

      if (this.step % 4 === 0) {
        pattern.chords[chordIdx].forEach((note, i) => {
          this.playTone(note, (pattern.tempoMs * 4) / 1000, {
            wave: pattern.wave,
            volume: 0.02,
            filterHz: pattern.filterHz,
            delay: i * 0.028,
          });
        });
      }

      const melodyNote = pattern.melody[beat];
      if (melodyNote && (beat % 2 === 0 || track === 'latin' || track === 'pop')) {
        this.playTone(melodyNote, (pattern.tempoMs * 1.6) / 1000, {
          wave: 'sine',
          volume: 0.038,
          filterHz: pattern.filterHz + 450,
        });
      }
      this.step += 1;
    };

    tick();
    this.synthTimer = window.setInterval(tick, pattern.tempoMs);
  }

  async playTrack(track) {
    const reqId = ++this.requestId;
    this.currentTrack = track || 'intro';
    this.playing = true;
    this.stopHtmlAudio();
    this.stopSynth();

    // If we already know this MP3 is not yet placed in /audio/, jump straight to synth fallback
    if (this.missingMp3Cache.has(this.currentTrack)) {
      this.startSynthFallback(this.currentTrack);
      return true;
    }

    const url = this.getTrackUrl(this.currentTrack);
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.02;
    audio.src = url;
    this.htmlAudio = audio;

    try {
      await audio.play();
      if (reqId !== this.requestId || !this.playing) {
        audio.pause();
        return false;
      }
      // Smooth fade-in
      const targetVol = 0.55;
      this.fadeTimer = window.setInterval(() => {
        if (!this.htmlAudio || this.htmlAudio !== audio) {
          window.clearInterval(this.fadeTimer);
          return;
        }
        const next = Math.min(targetVol, audio.volume + 0.05);
        audio.volume = next;
        if (next >= targetVol) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
      }, 60);
      return true;
    } catch {
      if (reqId !== this.requestId || !this.playing) return false;
      // Check if file failed to load (404 / unsupported) -> cache & fallback gracefully
      if (audio.error) {
        this.missingMp3Cache.add(this.currentTrack);
      }
      this.stopHtmlAudio();
      this.startSynthFallback(this.currentTrack);
      return true;
    }
  }

  stop({ byUser = false } = {}) {
    this.requestId += 1;
    this.playing = false;
    if (byUser) this.mutedByUser = true;
    this.stopHtmlAudio();
    this.stopSynth();
  }

  setTrack(track) {
    if (!track) return;
    const changed = this.currentTrack !== track;
    this.currentTrack = track;
    if (this.playing && changed) {
      this.playTrack(track);
    }
  }

  toggle(track) {
    if (this.playing) {
      this.stop({ byUser: true });
      return false;
    }
    this.mutedByUser = false;
    this.playTrack(track || this.currentTrack);
    return true;
  }

  tryAutoStart(track) {
    if (this.playing || this.mutedByUser) return false;
    this.playTrack(track || this.currentTrack);
    return true;
  }

  playChime() {
    if (this.mutedByUser) return;
    if (!this.ensureContext()) return;
    [783.99, 1046.5, 1318.5].forEach((freq, idx) => {
      this.playTone(freq, 0.5, {
        wave: 'sine',
        volume: 0.028,
        filterHz: 2500,
        delay: idx * 0.055,
      });
    });
  }

  playRevealFanfare() {
    if (this.mutedByUser) return;
    if (!this.ensureContext()) return;
    // Magical ascending holiday celesta/glockenspiel arpeggio timed with bow untying
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093.0];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.85, {
        wave: 'sine',
        volume: 0.036,
        filterHz: 3400,
        delay: 0.35 + idx * 0.075,
      });
    });
  }
}

export const audioEngine = new HolidayAudioEngine();
