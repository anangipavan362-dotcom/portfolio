import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ArrowDown, Github, Linkedin, Mail, FileDown, Sparkles, Terminal, Code2, Cpu } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { ErrorBoundary } from './ErrorBoundary';
import NeuralSphere from '../3d/NeuralSphere';
import ParticleField from '../3d/ParticleField';
import DigitalGrid from '../3d/DigitalGrid';
import FloatingLabels from '../3d/FloatingLabels';
import { personalInfo } from '../data/personal';

export default function Hero({ isMobile = false }) {
  // Container stagger variant
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="home" className="relative min-h-[96vh] flex items-center justify-center pt-28 pb-16 px-4 md:px-8 overflow-hidden">
      {/* Editorial HUD Header Telemetry */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute top-24 left-6 md:left-12 hidden md:flex items-center gap-3 font-mono text-[11px] text-cyan-400/80 tracking-widest pointer-events-none z-10"
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>SYS.STATUS // ACTIVE [2026.AI_WORKSPACE]</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute top-24 right-6 md:right-12 hidden md:flex items-center gap-4 font-mono text-[11px] text-slate-400 tracking-wider pointer-events-none z-10"
      >
        <span>LOC: LPU // PUNJAB</span>
        <span className="text-slate-600">•</span>
        <span className="text-cyan-400/80">LAT: 31.2536° N</span>
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Staggered Editorial Typography & Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Step 1: Subtitle Badge */}
          <motion.div variants={itemVariants} className="mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 bg-cyan-500/5 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
              <span className="text-xs md:text-sm font-mono text-cyan-300 tracking-wider font-semibold">
                {personalInfo.tagline}
              </span>
            </div>
          </motion.div>

          {/* Step 2: Hero Name Header */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white mb-3 drop-shadow-2xl"
          >
            <span className="text-white">PAVAN </span>
            <span className="text-gradient-purple">ANANGI</span>
          </motion.h1>

          {/* Step 3: Degree Subtitle */}
          <motion.div
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg font-mono text-cyan-300 font-semibold tracking-widest uppercase mb-2 flex flex-wrap items-center justify-center lg:justify-start gap-2"
          >
            <span>B.Tech CSE (AI & ML)</span>
          </motion.div>

          {/* Step 4: Role Specialization Focus */}
          <motion.div
            variants={itemVariants}
            className="text-xs sm:text-sm md:text-base font-mono text-slate-300 font-medium tracking-wider uppercase mb-5 flex flex-wrap items-center justify-center lg:justify-start gap-2"
          >
            <span className="text-cyan-400">ASPIRING SOFTWARE DEVELOPER</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-purple-400">AI/ML ENTHUSIAST</span>
          </motion.div>

          {/* Step 5: Bio Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base md:text-lg text-slate-300 font-light leading-relaxed mb-8 text-balance"
          >
            "{personalInfo.heroDescription}"
          </motion.p>

          {/* Step 6: Call to Actions & Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-9"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="px-7 py-3.5 rounded-xl font-mono text-sm font-bold tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] transition-all duration-300 flex items-center gap-2 group"
                data-cursor="hover"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-xl font-mono text-sm font-semibold tracking-wider text-slate-200 glass-panel border border-white/10 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all duration-300 flex items-center gap-2"
                data-cursor="hover"
              >
                <span>CONTACT ME</span>
                <Mail className="w-4 h-4 text-cyan-400" />
              </a>
            </MagneticButton>

            {/* Social Connect Icons */}
            <div className="flex items-center gap-2">
              <MagneticButton>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass-panel border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
                  aria-label="Pavan Anangi LinkedIn"
                  data-cursor="hover"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass-panel border border-white/10 text-slate-400 hover:text-white hover:border-white/40 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all"
                  aria-label="Pavan Anangi GitHub"
                  data-cursor="hover"
                >
                  <Github className="w-5 h-5" />
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Step 7: Floating Technical Telemetry Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
          >
            {personalInfo.hudTags.map((tag) => (
              <div
                key={tag.label}
                className="px-3.5 py-1.5 rounded-lg glass-panel border border-white/5 bg-slate-900/40 flex items-center gap-2 text-xs font-mono tracking-wider text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tag.color }} />
                <span>{tag.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: 3D Procedural Neural Sphere with Digital Grid & Floating Labels */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 h-[390px] sm:h-[480px] lg:h-[560px] w-full relative flex items-center justify-center"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="w-full h-full relative z-10">
            <ErrorBoundary>
              <Canvas
                camera={{ position: [0, 0, isMobile ? 8.2 : 7.2], fov: 45 }}
                dpr={[1, isMobile ? 1.5 : 2]}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              >
                <Suspense fallback={null}>
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
                  <pointLight position={[-4, 4, 3]} color="#00f0ff" intensity={3.2} distance={15} />
                  <pointLight position={[4, -3, 2]} color="#8b5cf6" intensity={3.2} distance={15} />

                  {/* 1. Procedural Neural Sphere */}
                  <NeuralSphere isMobile={isMobile} />

                  {/* 2. Floating 3D Holographic AI Labels */}
                  <FloatingLabels isMobile={isMobile} />

                  {/* 3. Ambient Particle Field */}
                  <ParticleField count={isMobile ? 50 : 120} isMobile={isMobile} />

                  {/* 4. Perspective 3D Digital Grid */}
                  <DigitalGrid isMobile={isMobile} />
                </Suspense>
              </Canvas>
            </ErrorBoundary>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
