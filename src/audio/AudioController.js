/**
 * Web Audio API Generative Engine for "The Wishing Sky"
 * Zero external audio files required — 100% runtime synthesis.
 */

class AudioController {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.masterGain = null;
    this.musicGain = null;
    this.ambienceGain = null;
    this.sfxGain = null;
    this.isStarted = false;
    
    // Generative loop timer
    this.chordTimer = null;
    this.currentChordIndex = 0;
    this.targetIntensity = 0.5;
    
    // Compatible soothing pentatonic/diatonic chord frequencies (Hz)
    // Keys: Db major / Bb minor (Db, Eb, F, Ab, Bb, C) - warm, dreamy, celestial
    this.chords = [
      [138.59, 174.61, 207.65, 261.63, 311.13], // Dbmaj9 (Db3, F3, Ab3, C4, Eb4)
      [116.54, 174.61, 207.65, 277.18, 349.23], // Bbm9  (Bb2, F3, Ab3, Db4, F4)
      [92.50,  146.83, 174.61, 220.00, 277.18], // Gbmaj7(Gb2, D#3, F3, A3, Db4)
      [103.83, 155.56, 207.65, 261.63, 311.13]  // Ab6/9 (Ab2, Eb3, Ab3, C4, Eb4)
    ];

    // High music box notes (Db5, Eb5, F5, Ab5, Bb5, C6, Db6)
    this.celestialNotes = [554.37, 622.25, 698.46, 830.61, 932.33, 1046.50, 1108.73];
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    
    this.ctx = new AudioCtx();
    
    // Master Bus
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
    
    // Music Bus
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    this.musicGain.connect(this.masterGain);
    
    // Ambience Bus
    this.ambienceGain = this.ctx.createGain();
    this.ambienceGain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    this.ambienceGain.connect(this.masterGain);
    
    // SFX Bus
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.setValueAtTime(0.6, this.ctx.currentTime);
    this.sfxGain.connect(this.masterGain);
    
    this.startAmbience();
    this.startGenerativeMusic();
    this.isStarted = true;
  }

  ensureStarted() {
    if (!this.ctx) {
      this.init();
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // --- AMBIENCE GENERATOR ---
  startAmbience() {
    if (!this.ctx) return;
    
    // Create Pink/White Noise Buffer for soft night wind
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0=0, b1=0, b2=0, b3=0, b4=0, b5=0, b6=0;
    
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.03; // Soft volume
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter to make wind gentle & low
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, this.ctx.currentTime);

    // LFO for subtle wind modulation
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // 1 cycle per 8 seconds
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(150, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    whiteNoise.connect(filter);
    filter.connect(this.ambienceGain);

    whiteNoise.start();
    lfo.start();
  }

  // --- GENERATIVE FELT PIANO & PAD ENGINE ---
  startGenerativeMusic() {
    this.playNextChord();
  }

  playNextChord() {
    if (!this.ctx) return;

    const chord = this.chords[this.currentChordIndex];
    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;

    const now = this.ctx.currentTime;
    
    // Play warm pad layer
    chord.forEach((freq, idx) => {
      // Warm felt piano note
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Lowpass filter for soft felt piano warmth
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400 + idx * 120, now);
      filter.frequency.exponentialRampToValueAtTime(180, now + 3.0);

      // Soft attack & long decay
      const startTime = now + idx * 0.12 + Math.random() * 0.05;
      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.linearRampToValueAtTime(0.12 * this.targetIntensity, startTime + 0.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 4.5);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.musicGain);

      osc.start(startTime);
      osc.stop(startTime + 5.0);
    });

    // Occasional celestial music box note
    if (Math.random() > 0.3) {
      const noteIndex = Math.floor(Math.random() * this.celestialNotes.length);
      const noteFreq = this.celestialNotes[noteIndex];
      const noteTime = now + 1.2 + Math.random() * 2.0;

      const celOsc = this.ctx.createOscillator();
      const celGain = this.ctx.createGain();
      celOsc.type = 'sine';
      celOsc.frequency.setValueAtTime(noteFreq, noteTime);

      celGain.gain.setValueAtTime(0.0001, noteTime);
      celGain.gain.linearRampToValueAtTime(0.08 * this.targetIntensity, noteTime + 0.03);
      celGain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 2.5);

      celOsc.connect(celGain);
      celGain.connect(this.musicGain);

      celOsc.start(noteTime);
      celOsc.stop(noteTime + 2.8);
    }

    // Schedule next chord in 5.5 to 7.0 seconds
    const delay = 5800 + Math.random() * 1200;
    this.chordTimer = setTimeout(() => this.playNextChord(), delay);
  }

  // --- SOUND EFFECTS ---
  triggerMeteorWhoosh(intensity = 1.0) {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    // Noise source for airy whoosh
    const bufferSize = this.ctx.sampleRate * 1.5;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // Filter sweep (creates moving air sound)
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(3.0, now);
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(1400 * intensity, now + 0.4);
    filter.frequency.exponentialRampToValueAtTime(180, now + 1.2);

    // Gain envelope
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.25 * intensity, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    noise.start(now);
    noise.stop(now + 1.4);
  }

  triggerStarSparkle() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    const freqs = [1046.50, 1318.51, 1567.98]; // C6, E6, G6
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.06);

      gain.gain.setValueAtTime(0.001, now + i * 0.06);
      gain.gain.linearRampToValueAtTime(0.06, now + i * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.8);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.9);
    });
  }

  triggerWishStarChime() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    // Resonant pentatonic crystal chord (Db5, Ab5, Db6, F6)
    const freqs = [554.37, 830.61, 1108.73, 1396.91];
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.1);

      gain.gain.setValueAtTime(0.001, now + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.18, now + i * 0.1 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 4.5);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 4.8);
    });
  }

  // --- SCENE INTENSITY CONTROL ---
  setSceneIntensity(intensity, duration = 2.0) {
    this.targetIntensity = intensity;
    if (!this.ctx || !this.musicGain) return;

    const now = this.ctx.currentTime;
    // Target music volume based on scene intensity
    const targetVol = Math.max(0.001, intensity * 0.35);
    
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.linearRampToValueAtTime(targetVol, now + duration);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.7, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  destroy() {
    if (this.chordTimer) clearTimeout(this.chordTimer);
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioController = new AudioController();
