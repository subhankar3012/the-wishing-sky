export const WORLD_STORY_STATES = {
  ARRIVE: '00_ARRIVE',                     // Scene 00: Arrival & Lantern Discovery
  LIGHT_LANTERN: '01_LIGHT_LANTERN',         // Scene 01: Light Lantern & Ascending Particle
  DISCOVER_CRYSTAL: '02_DISCOVER_CRYSTAL',   // Scene 02: Wishing Stone Discovery
  WISH_MOMENT: '03_WISH_MOMENT',             // Scene 03: Quiet Wish Reflection
  CONFIRM_WISH: '04_CONFIRM_WISH',           // Scene 04: Confirm Wish
  SILENCE: '05_SILENCE',                     // Scene 05: The Silence & Camera Rise
  LOOK_UP: '06_LOOK_UP',                     // Scene 06: Sky Zenith Reach
  FIRST_METEORS: '07_FIRST_METEORS',         // Scene 07: 3 Anticipation Meteors
  METEOR_SHOWER: '08_METEOR_SHOWER',         // Scene 08: Full Meteor Shower
  GOLDEN_METEOR: '09_GOLDEN_METEOR',         // Scene 09: Special Golden Meteor
  STAR_CONNECTION: '10_STAR_CONNECTION',     // Scene 10: Continuous Stardust → Crystal → Star Birth
  WISH_STAR: '11_WISH_STAR',                 // Scene 11: Wish Star & Constellation
  RETURN_LANTERN: '12_RETURN_LANTERN',       // Scene 12: Return to Lantern & Birthday Letter
  FINAL_WIDE: '13_FINAL_WIDE'                // Scene 13: Final Wide Hero Shot & Ending
};

export const WORLD_SCENE_ORDER = [
  WORLD_STORY_STATES.ARRIVE,
  WORLD_STORY_STATES.LIGHT_LANTERN,
  WORLD_STORY_STATES.DISCOVER_CRYSTAL,
  WORLD_STORY_STATES.WISH_MOMENT,
  WORLD_STORY_STATES.CONFIRM_WISH,
  WORLD_STORY_STATES.SILENCE,
  WORLD_STORY_STATES.LOOK_UP,
  WORLD_STORY_STATES.FIRST_METEORS,
  WORLD_STORY_STATES.METEOR_SHOWER,
  WORLD_STORY_STATES.GOLDEN_METEOR,
  WORLD_STORY_STATES.STAR_CONNECTION,
  WORLD_STORY_STATES.WISH_STAR,
  WORLD_STORY_STATES.RETURN_LANTERN,
  WORLD_STORY_STATES.FINAL_WIDE
];

export const WORLD_STORY_CONFIG = {
  [WORLD_STORY_STATES.ARRIVE]: {
    cameraY: 0,
    cameraZoom: 1.0,
    audioIntensity: 0.15,
    hintText: "Touch the lantern ✨"
  },
  [WORLD_STORY_STATES.LIGHT_LANTERN]: {
    cameraY: -30,
    cameraZoom: 1.15,
    audioIntensity: 0.4,
    autoAdvanceDuration: 6500
  },
  [WORLD_STORY_STATES.DISCOVER_CRYSTAL]: {
    cameraY: -80,
    cameraZoom: 1.25,
    audioIntensity: 0.45,
    hintText: "Touch the crystal ✨"
  },
  [WORLD_STORY_STATES.WISH_MOMENT]: {
    cameraY: -100,
    cameraZoom: 1.3,
    audioIntensity: 0.05, // Quiet audio ducking for wish reflection
    quietReflectionPause: 4500, // 4.5s uninterrupted quiet pause before "I HAVE MY WISH ✨" hint appears
    hintText: "I HAVE MY WISH ✨"
  },
  [WORLD_STORY_STATES.CONFIRM_WISH]: {
    cameraY: -100,
    cameraZoom: 1.3,
    audioIntensity: 0.03,
    autoAdvanceDuration: 3000
  },
  [WORLD_STORY_STATES.SILENCE]: {
    cameraY: 100,
    cameraZoom: 1.1,
    audioIntensity: 0.02,
    faintText: "Keep it with you.",
    autoAdvanceDuration: 6500
  },
  [WORLD_STORY_STATES.LOOK_UP]: {
    cameraY: 420,
    cameraZoom: 1.2,
    audioIntensity: 0.25,
    autoAdvanceDuration: 6000
  },
  [WORLD_STORY_STATES.FIRST_METEORS]: {
    cameraY: 450,
    cameraZoom: 1.2,
    audioIntensity: 0.35,
    autoAdvanceDuration: 8500
  },
  [WORLD_STORY_STATES.METEOR_SHOWER]: {
    cameraY: 450,
    cameraZoom: 1.25,
    audioIntensity: 0.8,
    autoAdvanceDuration: 13000
  },
  [WORLD_STORY_STATES.GOLDEN_METEOR]: {
    cameraY: 450,
    cameraZoom: 1.3,
    audioIntensity: 0.6,
    autoAdvanceDuration: 9000
  },
  [WORLD_STORY_STATES.STAR_CONNECTION]: {
    // Continuous tracking shot Y dynamically updated by RenderEngine (450 -> -100 -> 450)
    audioIntensity: 0.75,
    autoAdvanceDuration: 14000
  },
  [WORLD_STORY_STATES.WISH_STAR]: {
    cameraY: 450,
    cameraZoom: 1.25,
    audioIntensity: 0.7,
    autoAdvanceDuration: 7000
  },
  [WORLD_STORY_STATES.RETURN_LANTERN]: {
    cameraY: -20,
    cameraZoom: 1.4,
    audioIntensity: 0.65,
    hintText: "Open the letter ✨"
  },
  [WORLD_STORY_STATES.FINAL_WIDE]: {
    cameraY: 0,
    cameraZoom: 1.0,
    audioIntensity: 0.35,
    faintText: "Some wishes are meant to stay between you and the stars."
  }
};
