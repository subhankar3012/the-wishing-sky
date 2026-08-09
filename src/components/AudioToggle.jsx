import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioController } from '../audio/AudioController';
import { STORY_STATES } from '../story/storyStates';

export const AudioToggle = ({ currentScene }) => {
  const [isMuted, setIsMuted] = useState(false);

  const handleToggle = () => {
    const muted = audioController.toggleMute();
    setIsMuted(muted);
  };

  // Make toggle extremely subtle/near-invisible from SILENCE scene onward
  const isEmotionalScene = [
    STORY_STATES.THINK_OF_WISH,
    STORY_STATES.SILENCE,
    STORY_STATES.LOOK_UP,
    STORY_STATES.SPECIAL_METEOR,
    STORY_STATES.WISH_STAR,
    STORY_STATES.EMOTIONAL_MESSAGE,
    STORY_STATES.BIRTHDAY_REVEAL
  ].includes(currentScene);

  return (
    <button
      onClick={handleToggle}
      aria-label={isMuted ? "Unmute experience audio" : "Mute experience audio"}
      className={`audio-toggle ${isEmotionalScene ? 'audio-toggle--subtle' : ''}`}
      title={isMuted ? "Unmute Sound" : "Mute Sound"}
    >
      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
    </button>
  );
};
