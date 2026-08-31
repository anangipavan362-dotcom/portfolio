import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle() {
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('pavan_audio_muted');
    if (saved !== null) {
      setIsMuted(saved === 'true');
    }
  }, []);

  const toggleAudio = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    localStorage.setItem('pavan_audio_muted', String(nextState));
  };

  return (
    <button
      onClick={toggleAudio}
      aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
      className="fixed bottom-6 left-6 z-50 p-3 rounded-full glass-panel border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-all duration-300 shadow-xl group backdrop-blur-xl"
      data-cursor="hover"
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-slate-400 group-hover:text-cyan-400" />
      ) : (
        <Volume2 className="w-5 h-5 text-cyan-400 animate-pulse" />
      )}
      <span className="sr-only">{isMuted ? "Sound Muted" : "Sound Enabled"}</span>
    </button>
  );
}
