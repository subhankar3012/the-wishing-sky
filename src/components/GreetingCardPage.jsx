import React, { useState } from 'react';
import { audioController } from '../audio/AudioController';

export const GreetingCardPage = ({ renderEngine, onCardCompleted }) => {
  const [cardOpened, setCardOpened] = useState(false);

  const handleOpenLetter = () => {
    audioController.triggerStarSparkle();
    if (renderEngine) {
      renderEngine.openBirthdayLetter();
    }
    setCardOpened(true);
  };

  const handleContinueToFinal = () => {
    if (renderEngine) {
      renderEngine.letter.close();
      renderEngine.lantern.closeDoor();
      renderEngine.camera.setTarget(0, 1.0, 0, 0.04);
    }
    if (onCardCompleted) onCardCompleted();
  };

  return (
    <div className="greeting-card-overlay">
      {!cardOpened ? (
        <button
          onClick={handleOpenLetter}
          className="world-hint-button world-hint-button--fixed-bottom"
        >
          <span className="world-hint-glow"></span>
          <span className="world-hint-text">💌 Open the Letter ✨</span>
        </button>
      ) : (
        <div className="greeting-card-continue-container">
          <button onClick={handleContinueToFinal} className="world-final-button world-final-button--primary">
            ✨ Continue
          </button>
        </div>
      )}
    </div>
  );
};
