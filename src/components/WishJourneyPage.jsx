import React, { useEffect, useState } from 'react';
import { WISH_SCENE_STATES, WISH_SCENE_ORDER, WISH_SCENE_CONFIG } from '../story/wishSceneStates';
import { audioController } from '../audio/AudioController';

export const WishJourneyPage = ({
  renderEngine,
  currentScene,
  setCurrentScene,
  onJourneyCompleted
}) => {
  const [hintPos, setHintPos] = useState({ x: 0, y: 0 });
  const [showHint, setShowHint] = useState(false);
  const [activeLine, setActiveLine] = useState('');

  const sceneConfig = WISH_SCENE_CONFIG[currentScene] || {};

  // Auto-advance logic ONLY for non-interactive cinematic scenes
  useEffect(() => {
    const config = WISH_SCENE_CONFIG[currentScene] || {};
    if (renderEngine) {
      renderEngine.setScene(currentScene, {
        onMeteorWhoosh: (intensity) => audioController.triggerMeteorWhoosh(intensity),
        onCrystalFlare: () => audioController.triggerWishStarChime(),
        onStarBirth: () => audioController.triggerWishStarChime(),
        onCompleteWishStar: () => {
          // Automatic transition to GREETING_CARD after Wish Star sequence completes
          if (onJourneyCompleted) onJourneyCompleted();
        }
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
    } else if (currentScene === WISH_SCENE_STATES.SCENE_6_WISH_STAR) {
      if (onJourneyCompleted) onJourneyCompleted();
    }
  };

  // ONE-MESSAGE-AT-A-TIME Sequential Text Engine
  useEffect(() => {
    setActiveLine('');
    setShowHint(false);

    if (sceneConfig.sequentialLines) {
      const timers = [];

      sceneConfig.sequentialLines.forEach((lineObj) => {
        // Show line
        const showTimer = setTimeout(() => {
          setActiveLine(lineObj.text);
        }, lineObj.delay);
        timers.push(showTimer);

        // Hide line before next one appears
        const hideTimer = setTimeout(() => {
          setActiveLine(prev => (prev === lineObj.text ? '' : prev));
        }, lineObj.delay + lineObj.duration);
        timers.push(hideTimer);
      });

      return () => timers.forEach(t => clearTimeout(t));
    }
  }, [currentScene]);

  // 4.5s quiet reflection pause + follow-up text for WISH_MOMENT
  useEffect(() => {
    if (currentScene !== WISH_SCENE_STATES.WISH_MOMENT) return;

    const timers = [];

    // Show follow-up line "Just keep it in your heart." after 12.5s
    const followUpShow = setTimeout(() => {
      setActiveLine(sceneConfig.followUpText);
    }, 12500);
    timers.push(followUpShow);

    // Clear text completely at 16.5s
    const followUpHide = setTimeout(() => {
      setActiveLine('');
    }, 16500);
    timers.push(followUpHide);

    // THEN reveal "✨ I HAVE MY WISH" button in lower safe area at 16.8s
    const hintShow = setTimeout(() => {
      setShowHint(true);
    }, 16800);
    timers.push(hintShow);

    return () => timers.forEach(t => clearTimeout(t));
  }, [currentScene]);

  // General hint timing for interactive scenes
  useEffect(() => {
    if (currentScene === WISH_SCENE_STATES.WISH_MOMENT) return;
    if (!sceneConfig.hintText) return;

    setShowHint(false);
    const delayTimer = setTimeout(() => {
      setShowHint(true);
    }, 600);

    return () => clearTimeout(delayTimer);
  }, [currentScene]);

  // Update position of floating interaction hints
  useEffect(() => {
    if (!showHint || !renderEngine) return;

    const interval = setInterval(() => {
      let objType = 'LANTERN';
      if (currentScene === WISH_SCENE_STATES.SCENE_2_CRYSTAL || currentScene === WISH_SCENE_STATES.WISH_MOMENT) {
        objType = 'CRYSTAL';
      }

      const pos = renderEngine.getObjectScreenPos(objType);
      setHintPos(pos);
    }, 16);

    return () => clearInterval(interval);
  }, [showHint, currentScene, renderEngine]);

  const handleHintClick = () => {
    audioController.ensureStarted();

    if (currentScene === WISH_SCENE_STATES.SCENE_1_LANTERN) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.SCENE_2_CRYSTAL);
    } else if (currentScene === WISH_SCENE_STATES.SCENE_2_CRYSTAL) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.WISH_MOMENT);
    } else if (currentScene === WISH_SCENE_STATES.WISH_MOMENT) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.CONFIRM_WISH);
    }
  };

  return (
    <div className="cinematic-overlay-layer">
      {/* 1. UPPER TEXT SAFE ZONE */}
      {activeLine && (
        <div className="story-text-safe-zone">
          <p key={activeLine} className="cinematic-single-line">
            {activeLine}
          </p>
        </div>
      )}

      {/* 2. LOWER INTERACTION SAFE ZONE */}
      {showHint && sceneConfig.hintText && (
        <button
          onClick={handleHintClick}
          style={
            currentScene === WISH_SCENE_STATES.WISH_MOMENT
              ? {} // Centered in lower safe zone
              : { left: `${hintPos.x}px`, top: `${hintPos.y}px` } // Positioned over canvas object
          }
          className={`world-hint-button ${currentScene === WISH_SCENE_STATES.WISH_MOMENT ? 'world-hint-button--centered-bottom' : ''}`}
        >
          <span className="world-hint-glow"></span>
          <span className="world-hint-text">{sceneConfig.hintText}</span>
        </button>
      )}
    </div>
  );
};
