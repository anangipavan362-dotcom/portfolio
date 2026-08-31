import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on non-touch devices with fine pointers
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const handlePointerOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const type = target.getAttribute('data-cursor');
        setCursorType(type);
        setCursorText(target.getAttribute('data-cursor-text') || '');
      } else if (e.target.closest('a, button, input, textarea, select, [role="button"]')) {
        setCursorType('hover');
        setCursorText('');
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', handlePointerOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', handlePointerOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block">
      {/* Outer Spring Ring */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full border border-cyan-400/60 pointer-events-none flex items-center justify-center transition-colors duration-200 ${
          cursorType === 'hover'
            ? 'w-12 h-12 -ml-6 -mt-6 bg-cyan-500/10 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.4)]'
            : cursorType === 'view'
            ? 'w-16 h-16 -ml-8 -mt-8 bg-purple-500/20 border-purple-400 shadow-[0_0_25px_rgba(139,92,246,0.5)]'
            : 'w-8 h-8 -ml-4 -mt-4 bg-transparent'
        }`}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{
          type: "spring",
          damping: 28,
          stiffness: 400,
          mass: 0.2
        }}
      >
        {cursorText && (
          <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-300 uppercase">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center Precise Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-cyan-400 rounded-full pointer-events-none shadow-[0_0_10px_#00f0ff]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{
          type: "spring",
          damping: 50,
          stiffness: 1000,
          mass: 0.05
        }}
      />
    </div>
  );
}
