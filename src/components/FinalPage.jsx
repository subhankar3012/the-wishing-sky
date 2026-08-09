import React from 'react';
import { exitFullscreenAndUnlockOrientation } from '../utils/fullscreenUtils';

export const FinalPage = ({ onRestartWish, onBackToHome }) => {
  const handleBackToHome = async () => {
    await exitFullscreenAndUnlockOrientation();
    if (onBackToHome) onBackToHome();
  };

  return (
    <div className="final-page-overlay">
      <div className="final-faint-line-container">
        <p className="faint-cinematic-line">
          Some wishes are meant to stay between you and the stars.
        </p>
      </div>

      <div className="final-page-actions">
        <button onClick={onRestartWish} className="final-action-btn">
          🔄 Restart the Wish
        </button>

        <button onClick={handleBackToHome} className="final-action-btn final-action-btn--secondary">
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
};
