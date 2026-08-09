/**
 * Utility helper for requesting cross-browser fullscreen & mobile landscape orientation lock
 */

export const requestFullscreenAndLandscape = async (element = document.documentElement) => {
  try {
    // 1. Request Fullscreen
    if (element.requestFullscreen) {
      await element.requestFullscreen();
    } else if (element.webkitRequestFullscreen) {
      await element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      await element.msRequestFullscreen();
    }
  } catch (err) {
    console.warn('Fullscreen request bypassed or rejected:', err);
  }

  // 2. Request Mobile Landscape Orientation if supported
  try {
    if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
      await window.screen.orientation.lock('landscape');
    }
  } catch (err) {
    console.warn('Orientation lock bypassed or rejected:', err);
  }
};

export const exitFullscreenAndUnlockOrientation = async () => {
  try {
    if (document.exitFullscreen) {
      await document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      await document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      await document.msExitFullscreen();
    }
  } catch (err) {
    console.warn('Exit fullscreen bypassed or rejected:', err);
  }

  try {
    if (window.screen && window.screen.orientation && window.screen.orientation.unlock) {
      window.screen.orientation.unlock();
    }
  } catch (err) {
    console.warn('Orientation unlock bypassed or rejected:', err);
  }
};
