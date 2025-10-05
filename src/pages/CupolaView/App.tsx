import React from 'react';
import { ThreePhaseISSExperience } from './components/ThreePhaseISSExperience';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="relative shadow-2xl rounded-lg overflow-hidden">
        <ThreePhaseISSExperience />
      </div>
    </div>
  );
}
