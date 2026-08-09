import React, { useEffect, useState } from 'react';
import { STORY_STATES } from '../story/storyStates';
import { STORY_CONTENT } from '../story/storyContent';
import { MagicalButton } from './MagicalButton';

export const StoryOverlay = ({ currentScene, onButtonClick, onSecondaryButtonClick }) => {
  const [visibleLines, setVisibleLines] = useState([]);
  const [showButton, setShowButton] = useState(false);

  const sceneConfig = STORY_CONTENT[currentScene] || {};

  useEffect(() => {
    setVisibleLines([]);
    setShowButton(false);

    if (!sceneConfig.lines && !sceneConfig.titleText) return;

    // Handle line timing
    const timers = [];

    if (sceneConfig.lines) {
      sceneConfig.lines.forEach((lineObj, index) => {
        const timer = setTimeout(() => {
          setVisibleLines(prev => [...prev, lineObj]);
        }, lineObj.delay);
        timers.push(timer);
      });
    }

    // Handle button timing
    if (sceneConfig.buttonText) {
      const buttonTimer = setTimeout(() => {
        setShowButton(true);
      }, sceneConfig.buttonDelay || 1000);
      timers.push(buttonTimer);
    }

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, [currentScene]);

  return (
    <div className="story-overlay">
      {/* 1. Standard Story Lines */}
      {sceneConfig.lines && (
        <div className="story-lines-container">
          {visibleLines.map((lineObj, i) => (
            <p
              key={`${currentScene}-${i}`}
              className={`story-line ${lineObj.highlightGold ? 'story-line--gold' : ''}`}
            >
              {lineObj.text}
            </p>
          ))}
        </div>
      )}

      {/* 2. Birthday Reveal Special Typography (Scene 12) */}
      {currentScene === STORY_STATES.BIRTHDAY_REVEAL && (
        <div className="birthday-reveal-container">
          <h1 className="birthday-title">{sceneConfig.titleText}</h1>
          <p className="birthday-subtitle">{sceneConfig.subtitleText}</p>
        </div>
      )}

      {/* 3. Ending Card (Scene 14) */}
      {currentScene === STORY_STATES.ENDING && (
        <div className="ending-container">
          <h2 className="ending-title">{sceneConfig.titleText}</h2>
          <div className="ending-actions">
            <MagicalButton onClick={onButtonClick} variant="primary">
              {sceneConfig.primaryButtonText}
            </MagicalButton>
            <MagicalButton onClick={onSecondaryButtonClick} variant="secondary">
              {sceneConfig.secondaryButtonText}
            </MagicalButton>
          </div>
        </div>
      )}

      {/* 4. Interactive Scene Buttons (Scene 00 & Scene 04) */}
      {showButton && sceneConfig.buttonText && currentScene !== STORY_STATES.ENDING && (
        <div className="scene-button-container">
          <MagicalButton onClick={onButtonClick}>
            {sceneConfig.buttonText}
          </MagicalButton>
        </div>
      )}
    </div>
  );
};
