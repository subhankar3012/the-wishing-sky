export const WISH_SCENE_STATES = {
  SCENE_1_LANTERN: 'SCENE_1_LANTERN',
  SCENE_2_CRYSTAL: 'SCENE_2_CRYSTAL',
  WISH_MOMENT: 'WISH_MOMENT',
  CONFIRM_WISH: 'CONFIRM_WISH',
  SCENE_3_SILENCE: 'SCENE_3_SILENCE',
  LOOK_UP: 'LOOK_UP',
  SCENE_4_FIRST_METEORS: 'SCENE_4_FIRST_METEORS',
  SCENE_5_METEOR_SHOWER: 'SCENE_5_METEOR_SHOWER',
  GOLDEN_METEOR: 'GOLDEN_METEOR',
  SCENE_6_WISH_STAR: 'SCENE_6_WISH_STAR'
};

export const WISH_SCENE_ORDER = [
  WISH_SCENE_STATES.SCENE_1_LANTERN,
  WISH_SCENE_STATES.SCENE_2_CRYSTAL,
  WISH_SCENE_STATES.WISH_MOMENT,
  WISH_SCENE_STATES.CONFIRM_WISH,
  WISH_SCENE_STATES.SCENE_3_SILENCE,
  WISH_SCENE_STATES.LOOK_UP,
  WISH_SCENE_STATES.SCENE_4_FIRST_METEORS,
  WISH_SCENE_STATES.SCENE_5_METEOR_SHOWER,
  WISH_SCENE_STATES.GOLDEN_METEOR,
  WISH_SCENE_STATES.SCENE_6_WISH_STAR
];

export const WISH_SCENE_CONFIG = {
  [WISH_SCENE_STATES.SCENE_1_LANTERN]: {
    cameraY: 0,
    cameraZoom: 1.0,
    audioIntensity: 0.15,
    hintText: "Touch the lantern ✨"
    // NO autoAdvanceDuration — WAITS FOR USER TAP
  },
  [WISH_SCENE_STATES.SCENE_2_CRYSTAL]: {
    cameraY: -80,
    cameraZoom: 1.25,
    audioIntensity: 0.45,
    hintText: "Touch the crystal ✨"
    // NO autoAdvanceDuration — WAITS FOR USER TAP
  },
  [WISH_SCENE_STATES.WISH_MOMENT]: {
    cameraY: -100,
    cameraZoom: 1.3,
    audioIntensity: 0.05,
    sequentialLines: [
      { text: "Take a moment…", delay: 600, duration: 3000 },
      { text: "Think of something you truly wish for.", delay: 3800, duration: 4000 },
      { text: "You don’t have to say it.", delay: 8000, duration: 4500 }
    ],
    quietReflectionPause: 12500, // 4.5s quiet reflection pause after text before button appears
    followUpText: "Just keep it in your heart.",
    hintText: "✨ I HAVE MY WISH"
    // NO autoAdvanceDuration — WAITS FOR USER TAP ON "✨ I HAVE MY WISH"
  },
  [WISH_SCENE_STATES.CONFIRM_WISH]: {
    cameraY: -100,
    cameraZoom: 1.3,
    audioIntensity: 0.03,
    autoAdvanceDuration: 2500 // Auto-advances to SCENE_3_SILENCE after glow locks
  },
  [WISH_SCENE_STATES.SCENE_3_SILENCE]: {
    cameraY: 100,
    cameraZoom: 1.1,
    audioIntensity: 0.02,
    sequentialLines: [
      { text: "Keep it with you.", delay: 600, duration: 3000 },
      { text: "Because this moment belongs to you.", delay: 3800, duration: 3800 },
      { text: "Now…", delay: 8000, duration: 2500 },
      { text: "Look up.", delay: 10800, duration: 3500 }
    ],
    autoAdvanceDuration: 14500 // Auto-advances to LOOK_UP
  },
  [WISH_SCENE_STATES.LOOK_UP]: {
    cameraY: 420,
    cameraZoom: 1.2,
    audioIntensity: 0.25,
    autoAdvanceDuration: 5500 // Auto-advances to SCENE_4_FIRST_METEORS
  },
  [WISH_SCENE_STATES.SCENE_4_FIRST_METEORS]: {
    cameraY: 450,
    cameraZoom: 1.2,
    audioIntensity: 0.35,
    autoAdvanceDuration: 8500 // Auto-advances to SCENE_5_METEOR_SHOWER
  },
  [WISH_SCENE_STATES.SCENE_5_METEOR_SHOWER]: {
    cameraY: 450,
    cameraZoom: 1.25,
    audioIntensity: 0.8,
    autoAdvanceDuration: 13000 // Auto-advances to GOLDEN_METEOR
  },
  [WISH_SCENE_STATES.GOLDEN_METEOR]: {
    cameraY: 450,
    cameraZoom: 1.3,
    audioIntensity: 0.6,
    autoAdvanceDuration: 9000 // Auto-advances to SCENE_6_WISH_STAR
  },
  [WISH_SCENE_STATES.SCENE_6_WISH_STAR]: {
    audioIntensity: 0.75,
    autoAdvanceDuration: 15000 // Continuous tracking shot -> auto-advances to GREETING_CARD
  }
};
