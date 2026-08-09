import React, { useEffect, useState } from 'react';
import { WORLD_STORY_STATES, WORLD_STORY_CONFIG } from '../story/worldStoryStates';

export const WorldInteractionOverlay = ({
  currentScene,
  renderEngine,
  onInteraction
}) => {
  const [hintPos, setHintPos] = useState({ x: 0, y: 0 });
  const [showHint, setShowHint] = useState(false);

  const sceneConfig = WORLD_STORY_CONFIG[currentScene] || {};

  useEffect(() => {
    setShowHint(false);

    if (!sceneConfig.hintText) return;

    // Handle 4.5s quiet reflection pause for Scene 03 (WISH_MOMENT)
    let delayTimer = null;
    const initialDelay = sceneConfig.quietReflectionPause || 600;

    delayTimer = setTimeout(() => {
      setShowHint(true);
    }, initialDelay);

    return () => {
      if (delayTimer) clearTimeout(delayTimer);
    };
  }, [currentScene]);

  // Continuously update floating hint position over canvas object
  useEffect(() => {
    if (!showHint || !renderEngine) return;

    const interval = setInterval(() => {
      let objType = 'LANTERN';
      if (currentScene === WORLD_STORY_STATES.DISCOVER_CRYSTAL || currentScene === WORLD_STORY_STATES.WISH_MOMENT) {
        objType = 'CRYSTAL';
      } else if (currentScene === WORLD_STORY_STATES.RETURN_LANTERN) {
        objType = 'LETTER';
      }

      const pos = renderEngine.getObjectScreenPos(objType);
      setHintPos(pos);
    }, 16);

    return () => clearInterval(interval);
  }, [showHint, currentScene, renderEngine]);

  const handleHintClick = () => {
    if (currentScene === WORLD_STORY_STATES.RETURN_LANTERN && renderEngine) {
      // Trigger physical lantern door open & letter unfold
      renderEngine.openBirthdayLetter();
    }
    onInteraction(currentScene);
  };

  if (!showHint || !sceneConfig.hintText) {
    return (
      <div className="world-faint-text-container">
        {sceneConfig.faintText && (
          <p className="faint-cinematic-line">{sceneConfig.faintText}</p>
        )}

        {currentScene === WORLD_STORY_STATES.FINAL_WIDE && (
          <div className="final-ending-actions">
            <button onClick={() => onInteraction('BACK_TO_ADVENTURE')} className="world-final-button world-final-button--primary">
              BACK TO THE ADVENTURE
            </button>
            <button onClick={() => onInteraction('REPLAY')} className="world-final-button world-final-button--secondary">
              EXPERIENCE AGAIN
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="world-interaction-overlay">
      <button
        onClick={handleHintClick}
        style={{
          left: `${hintPos.x}px`,
          top: `${hintPos.y}px`
        }}
        className="world-hint-button"
      >
        <span className="world-hint-glow"></span>
        <span className="world-hint-text">{sceneConfig.hintText}</span>
      </button>

      {currentScene === WORLD_STORY_STATES.FINAL_WIDE && (
        <div className="final-ending-actions">
          <button onClick={() => onInteraction('BACK_TO_ADVENTURE')} className="world-final-button world-final-button--primary">
            BACK TO THE ADVENTURE
          </button>
          <button onClick={() => onInteraction('REPLAY')} className="world-final-button world-final-button--secondary">
            EXPERIENCE AGAIN
          </button>
        </div>
      )}
    </div>
  );
};
