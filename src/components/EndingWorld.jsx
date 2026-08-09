import React, { useEffect, useState } from 'react';
import { exitFullscreenAndUnlockOrientation } from '../utils/fullscreenUtils';

export const EndingWorld = ({ onReplay, onReturnHome, onExit }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 800);  // Reveal "EXPERIENCE AGAIN"
    const t2 = setTimeout(() => setStep(2), 2000); // Reveal "RETURN TO THE BEGINNING"
    const t3 = setTimeout(() => setStep(3), 3200); // Reveal "BACK TO THE ADVENTURE"

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleExit = async () => {
    await exitFullscreenAndUnlockOrientation();
    if (onExit) onExit();
  };

  return (
    <div className="ending-world-overlay">
      <div className="ending-faint-line-container">
        <p className="faint-cinematic-line">
          Some wishes are meant to stay between you and the stars.
        </p>
      </div>

      <div className="ending-staggered-actions">
        {step >= 1 && (
          <button onClick={onReplay} className="ending-option-btn ending-option-btn--fade">
            🌟 EXPERIENCE AGAIN
          </button>
        )}

        {step >= 2 && (
          <button onClick={onReturnHome} className="ending-option-btn ending-option-btn--fade">
            🏠 RETURN TO THE BEGINNING
          </button>
        )}

        {step >= 3 && (
          <button onClick={handleExit} className="ending-option-btn ending-option-btn--primary ending-option-btn--fade">
            ✨ BACK TO THE ADVENTURE
          </button>
        )}
      </div>
    </div>
  );
};
