# 🌌 The Wishing Sky — Complete Independent Experience

A self-contained, cinematic magical night-time birthday experience created for **Priyanka**.

The core emotional philosophy of the experience:
> *The website does not need to know her wish.*
> *The wish belongs only to her.*
> *The sky simply answers.*

---

## 🌟 Core Features & Technical Highlights

1. **Pure Canvas 2D Engine**:
   - 60 FPS Canvas 2D rendering loop with `requestAnimationFrame` and high-DPI `devicePixelRatio` scaling.
   - Adaptive star density (Desktop 1,500-2,200, Tablet 900-1,500, Mobile 500-1,000, Low-end 300-600) with automatic quality scaling.
   - Layers: Deep Night Sky → Milky Way Nebula → Drifting Cloud Layer → Stars & Stardust → Choreographed Meteors → Hill Silhouette.
2. **Virtual Camera Model**:
   - Smooth `cameraX`, `cameraY`, `cameraZoom` lerp easing for cinematic camera tilts during Scene 06 ("LOOK UP").
3. **Runtime Web Audio Generative Engine**:
   - Real-time Web Audio API synthesis for felt-piano chords, warm ambient pads, night wind ambience, meteor whooshes, and crystalline chimes.
   - Zero external copyrighted audio files required.
4. **Choreographed Meteor & Wish Star Engine**:
   - Deterministic multi-stage meteor sequence (Scene 07 First Meteors → Scene 08 Meteor Shower → Scene 09 Special Golden Meteor → Scene 10 Wish Star birth & abstract constellation).
5. **Standalone Integration API**:
   - Exposes both React component props `<WishExperience onComplete={...} onReplay={...} />` and fallback window event `window.onWishExperienceComplete?.()`.
6. **Development-Only Debug Overlay**:
   - Press `Shift+D` during development to open stats panel with FPS counter, scene selector, meteor triggers, and low-performance toggles (stripped in production).

---

## 🚀 How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production bundle
npm run build
```

---

## 🔌 Integration API Specs

### React Component Integration
```jsx
import { WishExperience } from './components/WishExperience';

function BirthdayAdventureApp() {
  const handleWishComplete = () => {
    // Navigate to next section of main birthday website
  };

  const handleWishReplay = () => {
    // Optional replay handler
  };

  return (
    <WishExperience
      onComplete={handleWishComplete}
      onReplay={handleWishReplay}
    />
  );
}
```

### Global Window Callback Integration
```javascript
window.onWishExperienceComplete = function() {
  console.log("Priyanka completed the Wishing Sky experience!");
  // Host application routing logic
};
```

---

## 📜 Audio Licensing Manifest

> "No external copyrighted audio assets are required. All background music, ambience, and sound effects are generated at runtime using the Web Audio API, avoiding third-party music/SFX licensing dependencies."
