import React, { useEffect, useState } from 'react';
import { WISH_SCENE_STATES, WISH_SCENE_ORDER, WISH_SCENE_CONFIG } from '../story/wishSceneStates';
import { audioController } from '../audio/AudioController';

export const WishExperiencePage = ({
  renderEngine,
  currentScene,
  setCurrentScene,
  onJourneyCompleted
}) => {
  const [hintPos, setHintPos] = useState({ x: 0, y: 0 });
  const [showHint, setShowHint] = useState(false);

  const sceneConfig = WISH_SCENE_CONFIG[currentScene] || {};

  // Auto-advance logic for internal scene state machine
  useEffect(() => {
    const config = WISH_SCENE_CONFIG[currentScene] || {};
    if (renderEngine) {
      renderEngine.setScene(currentScene, {
        onMeteorWhoosh: (intensity) => audioController.triggerMeteorWhoosh(intensity),
        onCrystalFlare: () => audioController.triggerWishStarChime(),
        onStarBirth: () => audioController.triggerWishStarChime()
      });
    }

    if (config.audioIntensity !== undefined) {
      audioController.setSceneIntensity(config.audioIntensity, 2.5);
    }

    let autoTimer = null;
    if (config.autoAdvanceDuration) {
      autoTimer = setTimeout(() => {
        advanceNextScene();
      }, config.autoAdvanceDuration);
    }

    return () => {
      if (autoTimer) clearTimeout(autoTimer);
    };
  }, [currentScene, renderEngine]);

  const advanceNextScene = () => {
    const currentIndex = WISH_SCENE_ORDER.indexOf(currentScene);
    if (currentIndex >= 0 && currentIndex < WISH_SCENE_ORDER.length - 1) {
      setCurrentScene(WISH_SCENE_ORDER[currentIndex + 1]);
    } else if (currentScene === WISH_SCENE_STATES.RETURN_LANTERN) {
      // Transition from WISH_EXPERIENCE to GREETING_CARD top-level state
      if (onJourneyCompleted) onJourneyCompleted();
    }
  };

  // 4.5s quiet reflection pause handling for WISH_MOMENT (Scene 04)
  useEffect(() => {
    setShowHint(false);
    if (!sceneConfig.hintText) return;

    const initialDelay = sceneConfig.quietReflectionPause || 600;
    const delayTimer = setTimeout(() => {
      setShowHint(true);
    }, initialDelay);

    return () => clearTimeout(delayTimer);
  }, [currentScene]);

  // Update in-world floating hint position over canvas object
  useEffect(() => {
    if (!showHint || !renderEngine) return;

    const interval = setInterval(() => {
      let objType = 'LANTERN';
      if (currentScene === WISH_SCENE_STATES.DISCOVER_CRYSTAL || currentScene === WISH_SCENE_STATES.WISH_MOMENT) {
        objType = 'CRYSTAL';
      }

      const pos = renderEngine.getObjectScreenPos(objType);
      setHintPos(pos);
    }, 16);

    return () => clearInterval(interval);
  }, [showHint, currentScene, renderEngine]);

  const handleHintClick = () => {
    audioController.ensureStarted();

    if (currentScene === WISH_SCENE_STATES.ARRIVAL) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.LIGHT_LANTERN);
    } else if (currentScene === WISH_SCENE_STATES.DISCOVER_CRYSTAL) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.WISH_MOMENT);
    } else if (currentScene === WISH_SCENE_STATES.WISH_MOMENT) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.CONFIRM_WISH);
    }
  };

  return (
    <div className="wish-experience-page-overlay">
      {sceneConfig.faintText && (
        <div className="world-faint-text-container">
          <p className="faint-cinematic-line">{sceneConfig.faintText}</p>
        </div>
      )}

      {showHint && sceneConfig.hintText && (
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
      )}
    </div>
  );
};
