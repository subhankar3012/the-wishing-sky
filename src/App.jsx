import React from 'react';
import { WishExperience } from './components/WishExperience';

export default function App() {
  const handleComplete = () => {
    console.log('The Wishing Sky 4-part experience complete!');
  };

  const handleReplay = () => {
    console.log('Replay requested');
  };

  return (
    <main className="app-root">
      <WishExperience
        onComplete={handleComplete}
        onReplay={handleReplay}
      />
    </main>
  );
}
