import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageIntro({ onComplete }) {
  const [stage, setStage] = useState(0); // 0: Logo PA, 1: Full Name, 2: Role, 3: Exit

  useEffect(() => {
    // Stage 0 -> Stage 1 after 500ms
    const t1 = setTimeout(() => setStage(1), 500);
    // Stage 1 -> Stage 2 after 1100ms
    const t2 = setTimeout(() => setStage(2), 1100);
    // Stage 2 -> Exit after 1700ms
    const t3 = setTimeout(() => {
      setStage(3);
      if (onComplete) onComplete();
    }, 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 3 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(12px)',
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[99999] bg-[#020617] flex flex-col items-center justify-center pointer-events-none select-none"
        >
          {/* Subtle Ambient Background Flare */}
          <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Step 1: PA Monogram Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, filter: 'blur(8px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/30 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-display font-black text-2xl shadow-[0_0_30px_rgba(0,240,255,0.3)] mb-6"
          >
            PA
          </motion.div>

          {/* Step 2: Name Reveal */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={stage >= 1 ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white text-center"
            >
              PAVAN <span className="text-gradient-purple">ANANGI</span>
            </motion.h1>
          </div>

          {/* Step 3: Role Subtitle */}
          <div className="overflow-hidden mt-2">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={stage >= 2 ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs sm:text-sm text-cyan-400 tracking-widest uppercase text-center"
            >
              B.Tech CSE (AI & ML) • Digital Workspace
            </motion.p>
          </div>

          {/* Minimal Bottom Loading Bar */}
          <div className="absolute bottom-12 w-48 h-[2px] bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.7, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_#00f0ff]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
