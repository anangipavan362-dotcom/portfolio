import React from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

/*
  Isolates the high-frequency scroll state.
  Previously App consumed useScrollProgress directly, so every scroll frame
  re-rendered App and its entire tree (including all 3D sections). Keeping the
  scroll state inside this tiny leaf component means only the progress bar
  re-renders on scroll — the 3D sections stay untouched.
*/
export default function ScrollProgressBar() {
  const scrollProgress = useScrollProgress();

  return (
    <div
      className="scroll-progress-bar"
      style={{ transform: `scaleX(${scrollProgress})` }}
    />
  );
}
