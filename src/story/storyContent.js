import { STORY_STATES } from './storyStates';

export const STORY_CONTENT = {
  [STORY_STATES.ENTRY]: {
    lines: [
      { text: "Before this journey ends…", delay: 800, duration: 3200 },
      { text: "There is one last little thing.", delay: 3500, duration: 3500 },
      { text: "A wish.", delay: 6800, duration: 4500, highlightGold: true }
    ],
    buttonText: "ENTER THE NIGHT ✨",
    buttonDelay: 10000,
    cameraTargetY: 0,
    cameraTargetZoom: 1.0,
    audioIntensity: 0.1
  },
  [STORY_STATES.ENTER_NIGHT]: {
    autoAdvanceDuration: 7000,
    cameraTargetY: 0,
    cameraTargetZoom: 1.05,
    audioIntensity: 0.35
  },
  [STORY_STATES.LISTENING]: {
    lines: [
      { text: "Tonight…", delay: 800, duration: 2500 },
      { text: "the sky is listening.", delay: 3200, duration: 3500 },
      { text: "Not for words.", delay: 6800, duration: 2800 },
      { text: "For wishes.", delay: 9600, duration: 4500, highlightGold: true }
    ],
    autoAdvanceDuration: 14500,
    cameraTargetY: 0,
    cameraTargetZoom: 1.05,
    audioIntensity: 0.45
  },
  [STORY_STATES.WISHING_PLACE]: {
    lines: [
      { text: "Take a moment.", delay: 800, duration: 3000 },
      { text: "Think of something you truly wish for.", delay: 3800, duration: 4000 },
      { text: "Something only you know.", delay: 8000, duration: 4000 },
      { text: "You don't have to say it.", delay: 12200, duration: 4500, highlightGold: true }
    ],
    autoAdvanceDuration: 17000,
    cameraTargetY: 0,
    cameraTargetZoom: 1.0,
    audioIntensity: 0.5
  },
  [STORY_STATES.THINK_OF_WISH]: {
    lines: [
      { text: "Just close your eyes…", delay: 800, duration: 3800 },
      { text: "and keep that wish in your heart.", delay: 4500, duration: 5000 }
    ],
    buttonText: "I HAVE MY WISH ✨",
    buttonDelay: 9500,
    cameraTargetY: 0,
    cameraTargetZoom: 1.0,
    audioIntensity: 0.4
  },
  [STORY_STATES.SILENCE]: {
    lines: [
      { text: "Keep it with you.", delay: 600, duration: 3200 },
      { text: "Because this moment belongs to you.", delay: 3800, duration: 4000 }
    ],
    autoAdvanceDuration: 10500, // Includes 2.5s complete silence at end
    cameraTargetY: 0,
    cameraTargetZoom: 1.0,
    audioIntensity: 0.03 // Almost muted for silence
  },
  [STORY_STATES.LOOK_UP]: {
    lines: [
      { text: "Now…", delay: 600, duration: 2500 },
      { text: "look up.", delay: 2800, duration: 4000, highlightGold: true }
    ],
    autoAdvanceDuration: 7500,
    cameraTargetY: 350, // Cinematic upward tilt
    cameraTargetZoom: 1.15,
    audioIntensity: 0.25
  },
  [STORY_STATES.FIRST_METEOR]: {
    autoAdvanceDuration: 9000,
    cameraTargetY: 420,
    cameraTargetZoom: 1.2,
    audioIntensity: 0.35
  },
  [STORY_STATES.METEOR_SHOWER]: {
    autoAdvanceDuration: 14000,
    cameraTargetY: 450,
    cameraTargetZoom: 1.25,
    audioIntensity: 0.8
  },
  [STORY_STATES.SPECIAL_METEOR]: {
    autoAdvanceDuration: 9500,
    cameraTargetY: 450,
    cameraTargetZoom: 1.3,
    audioIntensity: 0.65
  },
  [STORY_STATES.WISH_STAR]: {
    lines: [
      { text: "A place among the stars.", delay: 2500, duration: 4500, highlightGold: true }
    ],
    autoAdvanceDuration: 7500,
    cameraTargetY: 450,
    cameraTargetZoom: 1.3,
    audioIntensity: 0.7
  },
  [STORY_STATES.EMOTIONAL_MESSAGE]: {
    lines: [
      { text: "Whatever you wished for…", delay: 800, duration: 3800 },
      { text: "I hope the universe finds a way to bring it to you.", delay: 4600, duration: 4800 },
      { text: "And if it takes a little time…", delay: 9600, duration: 3800 },
      { text: "don't stop believing in it.", delay: 13500, duration: 4800, highlightGold: true }
    ],
    autoAdvanceDuration: 18800,
    cameraTargetY: 450,
    cameraTargetZoom: 1.25,
    audioIntensity: 0.75
  },
  [STORY_STATES.BIRTHDAY_REVEAL]: {
    titleText: "Happy Birthday, Priyanka ✨",
    subtitleText: "May this year give you a thousand more reasons to wish.",
    autoAdvanceDuration: 10000,
    cameraTargetY: 400,
    cameraTargetZoom: 1.2,
    audioIntensity: 0.85
  },
  [STORY_STATES.FINAL_STORY]: {
    lines: [
      { text: "And somewhere among the stars…", delay: 800, duration: 4000 },
      { text: "your wish has begun its journey.", delay: 4800, duration: 5500, highlightGold: true }
    ],
    autoAdvanceDuration: 10500,
    cameraTargetY: 300,
    cameraTargetZoom: 1.1,
    audioIntensity: 0.5
  },
  [STORY_STATES.ENDING]: {
    titleText: "THE END",
    primaryButtonText: "RETURN TO THE ADVENTURE",
    secondaryButtonText: "WATCH THE SKY AGAIN",
    cameraTargetY: 0,
    cameraTargetZoom: 1.0,
    audioIntensity: 0.3
  }
};
