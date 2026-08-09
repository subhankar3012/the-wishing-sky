/**
 * THE WISHING SKY — AUDIO MANIFEST & LICENSING DOCUMENTATION
 * 
 * Statement of Licensing & Compliance:
 * "No external copyrighted audio assets are required. All background music,
 *  ambience, and sound effects are generated at runtime using the Web Audio API,
 *  avoiding third-party music/SFX licensing dependencies."
 * 
 * Synthesized Audio Architecture:
 * 1. Generative Felt-Piano: Web Audio OscillatorNode (triangle/sine blend), 
 *    lowpass filter envelope (120Hz-1200Hz), gain decay (3.5s release).
 * 2. Ambient Pads: Dual detuned sine wave oscillators with slow LFO gain modulation 
 *    and algorithmic stereo delay.
 * 3. Night Ambience: Bandpass-filtered pink/white noise with low-frequency breeze LFO.
 * 4. Celestial Chimes: High-frequency pentatonic sine bell synth with exponential decay.
 * 5. Meteor Whooshes: Swept bandpass noise (200Hz - 2500Hz) with dynamic volume curves.
 * 6. Final Birthday Chime: Multi-harmonic crystalline bell cluster in Champagne Gold tone key (C# Major / F# Major pentatonic scale).
 */

export const AUDIO_MANIFEST = {
  licensingStatement: "No external copyrighted audio assets are required. All background music, ambience, and sound effects are generated at runtime using the Web Audio API, avoiding third-party music/SFX licensing dependencies.",
  synthesizers: [
    { name: "Felt Piano Engine", type: "Generative Polyphonic Web Audio Synth", scene: "All Scenes" },
    { name: "Ambient Night Breeze", type: "Filtered Noise Generator with LFO", scene: "Night & Wishing Scenes" },
    { name: "Star Sparkle & Chimes", type: "Pentatonic Sine Bell Resonators", scene: "Star & Wish Moments" },
    { name: "Meteor Pass-by Whoosh", type: "Swept Dynamic Bandpass Noise", scene: "Meteor Shower & Special Meteor" },
    { name: "Wish Star Birth Chime", type: "Harmonic Crystal Bell Cluster", scene: "Scene 10: Wish Star" }
  ]
};
