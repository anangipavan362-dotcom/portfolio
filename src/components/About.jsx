import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { GraduationCap, Award, BrainCircuit, Code, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { ErrorBoundary } from './ErrorBoundary';
import HolographicCore from '../3d/HolographicCore';
import CardTilt from './CardTilt';
import SectionHeader from './SectionHeader';
import { personalInfo } from '../data/personal';

export default function About({ isMobile = false }) {
  const cardContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const cardItemVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Animated Section Header */}
      <SectionHeader
        tag="01 // DIGITAL PROFILE"
        title="ABOUT"
        highlight="ME"
        description="Academic profile, cognitive focus, and practical development specializations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Glass Profile Bio */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          {/* Main Glass Panel */}
          <div className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="font-mono text-xs text-slate-400 ml-2 tracking-wider">
                PROFILE.AI // CORE_STATEMENT
              </span>
            </div>

            <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-light mb-6">
              "{personalInfo.aboutDescription}"
            </p>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Lovely Professional University</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-purple-400" />
                <span>B.Tech CSE (AI & ML)</span>
              </div>
            </div>
          </div>

          {/* 4 Metric Information Cards with Staggered Entrance & 3D Tilt */}
          <motion.div
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {personalInfo.metrics.map((m) => (
              <motion.div key={m.label} variants={cardItemVariants}>
                <CardTilt
                  className="glass-panel p-4 rounded-2xl border border-white/5 hover:border-cyan-500/40 transition-all duration-300 group h-full flex flex-col justify-between"
                  maxTilt={8}
                  data-cursor="hover"
                >
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                    {m.label}
                  </div>
                  <div className="text-base sm:text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {m.value}
                  </div>
                  <div className="text-[10px] font-mono text-cyan-400/80 mt-1 truncate">
                    {m.highlight}
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: 3D Holographic AI Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 h-[360px] md:h-[460px] rounded-3xl glass-panel relative overflow-hidden border border-cyan-500/20 p-2 flex flex-col justify-between shadow-2xl"
        >
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-[11px] text-cyan-400 tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOLOGRAPHIC AI CORE // ACTIVE</span>
          </div>

          <div className="w-full h-full">
            <ErrorBoundary>
              <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
                <Suspense fallback={null}>
                  <HolographicCore isMobile={isMobile} />
                </Suspense>
              </Canvas>
            </ErrorBoundary>
          </div>

          <div className="absolute bottom-4 right-4 z-10 font-mono text-[10px] text-slate-500 tracking-widest">
            3D INTERACTIVE CORE // ROTATING
          </div>
        </motion.div>
      </div>
    </section>
  );
}
