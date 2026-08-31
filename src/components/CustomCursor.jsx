import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default'); // 'default', 'link', 'button', 'view', 'open'
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable completely on touch devices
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
        const customText = target.getAttribute('data-cursor-text') || '';
        
        if (type === 'view') {
          setCursorType('view');
          setCursorText('VIEW');
        } else if (type === 'open') {
          setCursorType('open');
          setCursorText('OPEN');
        } else if (type === 'button') {
          setCursorType('button');
          setCursorText(customText);
        } else {
          setCursorType('hover');
          setCursorText(customText);
        }
      } else if (e.target.closest('button, .btn, [role="button"]')) {
        setCursorType('button');
        setCursorText('');
      } else if (e.target.closest('a, input, textarea, select')) {
        setCursorType('link');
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

  const getRingStyles = () => {
    switch (cursorType) {
      case 'link':
        return 'w-10 h-10 -ml-5 -mt-5 bg-cyan-500/10 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.35)]';
      case 'button':
        return 'w-14 h-14 -ml-7 -mt-7 bg-cyan-500/15 border-cyan-300 shadow-[0_0_25px_rgba(0,240,255,0.45)]';
      case 'view':
        return 'w-16 h-16 -ml-8 -mt-8 bg-cyan-500/20 border-cyan-400 shadow-[0_0_30px_rgba(0,240,255,0.5)]';
      case 'open':
        return 'w-16 h-16 -ml-8 -mt-8 bg-purple-500/20 border-purple-400 shadow-[0_0_30px_rgba(139,92,246,0.5)]';
      default:
        return 'w-8 h-8 -ml-4 -mt-4 bg-transparent border-cyan-400/50';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden hidden md:block">
      {/* Outer Spring Follower Ring */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full border pointer-events-none flex items-center justify-center transition-colors duration-200 ${getRingStyles()}`}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{
          type: "spring",
          damping: 26,
          stiffness: 380,
          mass: 0.18
        }}
      >
        {cursorText && (
          <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center Pinpoint Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-cyan-400 rounded-full pointer-events-none shadow-[0_0_10px_#00f0ff]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{
          type: "spring",
          damping: 45,
          stiffness: 900,
          mass: 0.04
        }}
      />
    </div>
  );
}
