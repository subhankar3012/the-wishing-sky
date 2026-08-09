import React, { useEffect, useRef, useState } from 'react';
import { APP_STATES } from '../story/appStates';
import { WISH_SCENE_STATES } from '../story/wishSceneStates';
import { RenderEngine } from '../canvas/RenderEngine';
import { audioController } from '../audio/AudioController';
import { exitFullscreenAndUnlockOrientation } from '../utils/fullscreenUtils';
import { HomePage } from './HomePage';
import { WishJourneyPage } from './WishJourneyPage';
import { GreetingCardPage } from './GreetingCardPage';
import { FinalPage } from './FinalPage';
import { AudioToggle } from './AudioToggle';
import { Preloader } from './Preloader';

export const WishExperience = ({ onComplete, onReplay }) => {
  const canvasRef = useRef(null);
  const renderEngineRef = useRef(null);

  const [appState, setAppState] = useState(APP_STATES.HOME);
  const [currentScene, setCurrentScene] = useState(WISH_SCENE_STATES.SCENE_1_LANTERN);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize master Canvas 2D engine
  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new RenderEngine(canvasRef.current);
    renderEngineRef.current = engine;

    engine.onObjectTouchHandler = (objType) => {
      handleCanvasTouch(objType);
    };

    engine.start();
    setIsLoaded(true);

    return () => {
      engine.destroy();
    };
  }, []);

  const handleCanvasTouch = (objType) => {
    audioController.ensureStarted();
    if (objType === 'LANTERN' && currentScene === WISH_SCENE_STATES.SCENE_1_LANTERN) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.SCENE_2_CRYSTAL);
    } else if (objType === 'CRYSTAL' && currentScene === WISH_SCENE_STATES.SCENE_2_CRYSTAL) {
      audioController.triggerStarSparkle();
      setCurrentScene(WISH_SCENE_STATES.WISH_MOMENT);
    }
  };

  // Transition from Part 1 (HOME) to Part 2 (WISH_JOURNEY)
  const handleStartJourney = () => {
    setAppState(APP_STATES.WISH_JOURNEY);
    setCurrentScene(WISH_SCENE_STATES.SCENE_1_LANTERN);
  };

  // Transition from Part 2 (WISH_JOURNEY) to Part 3 (GREETING_CARD)
  const handleJourneyCompleted = () => {
    const engine = renderEngineRef.current;
    if (engine) {
      engine.lantern.setMiniWishStar(true);
    }
    setAppState(APP_STATES.GREETING_CARD);
  };

  // Transition from Part 3 (GREETING_CARD) to Part 4 (FINAL_PAGE)
  const handleCardCompleted = () => {
    setAppState(APP_STATES.FINAL_PAGE);
  };

  // Option 1 on Final Page: Restart Wish Journey from Scene 1 (Lantern)
  const handleRestartWish = () => {
    if (onReplay) onReplay();
    const engine = renderEngineRef.current;
    if (engine) {
      engine.resetExperienceState();
    }
    setAppState(APP_STATES.WISH_JOURNEY);
    setCurrentScene(WISH_SCENE_STATES.SCENE_1_LANTERN);
  };

  // Option 2 on Final Page: Return to Home Page
  const handleBackToHome = async () => {
    await exitFullscreenAndUnlockOrientation();
    const engine = renderEngineRef.current;
    if (engine) {
      engine.resetExperienceState();
    }
    setAppState(APP_STATES.HOME);
    setCurrentScene(WISH_SCENE_STATES.SCENE_1_LANTERN);
    if (onComplete) onComplete();
    if (typeof window !== 'undefined' && typeof window.onWishExperienceComplete === 'function') {
      window.onWishExperienceComplete();
    }
  };

  return (
    <div className="wishing-sky-container">
      {!isLoaded && <Preloader />}

      <canvas ref={canvasRef} className="wishing-sky-canvas" />

      <AudioToggle currentScene={currentScene} />

      {/* PART 1: HOME PAGE */}
      {appState === APP_STATES.HOME && (
        <HomePage onStartJourney={handleStartJourney} />
      )}

      {/* PART 2: WISH JOURNEY PAGE */}
      {appState === APP_STATES.WISH_JOURNEY && (
        <WishJourneyPage
          renderEngine={renderEngineRef.current}
          currentScene={currentScene}
          setCurrentScene={setCurrentScene}
          onJourneyCompleted={handleJourneyCompleted}
        />
      )}

      {/* PART 3: GREETING CARD */}
      {appState === APP_STATES.GREETING_CARD && (
        <GreetingCardPage
          renderEngine={renderEngineRef.current}
          onCardCompleted={handleCardCompleted}
        />
      )}

      {/* PART 4: FINAL PAGE */}
      {appState === APP_STATES.FINAL_PAGE && (
        <FinalPage
          onRestartWish={handleRestartWish}
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
};
