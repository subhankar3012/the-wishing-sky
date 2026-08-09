import React, { useEffect, useState } from 'react';
import { WORLD_SCENE_ORDER } from '../story/worldStoryStates';
import { audioController } from '../audio/AudioController';

export const DebugOverlay = ({
  currentScene,
  fps,
  renderEngine,
  onSceneSelect
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (import.meta.env.PROD) {
    return null;
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="debug-toggle-btn"
        title="Development Debug (Shift+D)"
      >
        ⚙️ DEBUG
      </button>
    );
  }

  const currentIndex = WORLD_SCENE_ORDER.indexOf(currentScene);

  const goToPrev = () => {
    if (currentIndex > 0) {
      onSceneSelect(WORLD_SCENE_ORDER[currentIndex - 1]);
    }
  };

  const goToNext = () => {
    if (currentIndex < WORLD_SCENE_ORDER.length - 1) {
      onSceneSelect(WORLD_SCENE_ORDER[currentIndex + 1]);
    }
  };

  return (
    <div className="debug-overlay">
      <div className="debug-header">
        <h3>🛠️ WORLD DEV DEBUG</h3>
        <button onClick={() => setIsOpen(false)} className="debug-close-btn">✕</button>
      </div>

      <div className="debug-stats">
        <p><strong>Scene:</strong> {currentScene} ({currentIndex + 1}/{WORLD_SCENE_ORDER.length})</p>
        <p><strong>FPS:</strong> {fps}</p>
        <p><strong>Low-End Mode:</strong> {renderEngine?.lowPerformanceMode ? 'ENABLED' : 'DISABLED'}</p>
        <p><strong>Audio State:</strong> {audioController.ctx?.state || 'uninitialized'}</p>
      </div>

      <div className="debug-controls">
        <button onClick={goToPrev} disabled={currentIndex === 0}>
          ◀ Prev Scene
        </button>
        <button onClick={goToNext} disabled={currentIndex === WORLD_SCENE_ORDER.length - 1}>
          Next Scene ▶
        </button>
      </div>

      <div className="debug-scene-select">
        <label>Jump to Scene:</label>
        <select
          value={currentScene}
          onChange={(e) => onSceneSelect(e.target.value)}
        >
          {WORLD_SCENE_ORDER.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="debug-actions">
        <button onClick={() => renderEngine?.meteorSystem.spawnMeteor({
          x: window.innerWidth * 0.7,
          y: -window.innerHeight * 0.3,
          dx: -5,
          dy: 4,
          length: 180,
          speed: 9,
          color: '#F3E5AB',
          width: 2.5
        })}>
          ☄️ Trigger Meteor
        </button>
        <button onClick={() => renderEngine?.meteorSystem.startMeteorShower()}>
          🌌 Trigger Shower
        </button>
        <button onClick={() => {
          renderEngine?.meteorSystem.activateWishStar();
          audioController.triggerWishStarChime();
        }}>
          ✨ Trigger Wish Star
        </button>
      </div>
    </div>
  );
};
