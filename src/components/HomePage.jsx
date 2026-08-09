import React from 'react';
import { requestFullscreenAndLandscape } from '../utils/fullscreenUtils';
import { audioController } from '../audio/AudioController';

export const HomePage = ({ onStartJourney }) => {
  const handleStart = async () => {
    audioController.ensureStarted();
    audioController.setSceneIntensity(0.2, 2.0);
    await requestFullscreenAndLandscape();
    if (onStartJourney) onStartJourney();
  };

  return (
    <div className="home-page-overlay">
      <div className="home-title-card">
        <h1 className="home-title">The Wishing Sky</h1>
        <p className="home-subtitle">A little journey beneath the stars awaits you…</p>
      </div>

      <div className="home-action-container">
        <button onClick={handleStart} className="home-journey-button">
          <span className="home-journey-glow"></span>
          <span className="home-journey-text">✨ Continue Your Wish Journey</span>
        </button>
      </div>
    </div>
  );
};
