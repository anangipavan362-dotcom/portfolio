import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Terminal, Code2, Cpu } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { ErrorBoundary } from './ErrorBoundary';
import NeuralSphere from '../3d/NeuralSphere';
import ParticleField from '../3d/ParticleField';
import { personalInfo } from '../data/personal';

export default function Hero({ isMobile = false }) {
  return (
    <section id="home" className="relative min-h-[96vh] flex items-center justify-center pt-28 pb-16 px-4 md:px-8 overflow-hidden">
      {/* Editorial HUD Header Telemetry */}
      <div className="absolute top-24 left-6 md:left-12 hidden md:flex items-center gap-3 font-mono text-[11px] text-cyan-400/80 tracking-widest pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>SYS.STATUS // ACTIVE [2026.AI_WORKSPACE]</span>
      </div>

      <div className="absolute top-24 right-6 md:right-12 hidden md:flex items-center gap-4 font-mono text-[11px] text-slate-400 tracking-wider pointer-events-none">
        <span>LOC: LPU // PUNJAB</span>
        <span className="text-slate-600">•</span>
        <span className="text-cyan-400/80">LAT: 31.2536° N</span>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Bold Editorial Typography & Actions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 bg-cyan-500/5 mb-5 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
            <span className="text-xs md:text-sm font-mono text-cyan-300 tracking-wider font-semibold">
              {personalInfo.tagline}
            </span>
          </div>

          {/* Hero Name Header */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-white mb-3 drop-shadow-2xl">
            <span className="text-white">PAVAN </span>
            <span className="text-gradient-purple">ANANGI</span>
          </h1>

          {/* Subheading Title */}
          <div className="text-sm sm:text-base md:text-lg font-mono text-cyan-300 font-semibold tracking-widest uppercase mb-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span>ASPIRING SOFTWARE DEVELOPER</span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-purple-400">AI/ML ENTHUSIAST</span>
          </div>

          {/* Bio Description */}
          <p className="max-w-xl text-base md:text-lg text-slate-300 font-light leading-relaxed mb-8 text-balance">
            "{personalInfo.heroDescription}"
          </p>

          {/* Call to Actions & Social Links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-9">
            <MagneticButton>
              <a
                href="#projects"
                className="px-7 py-3.5 rounded-xl font-mono text-sm font-bold tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] transition-all duration-300 flex items-center gap-2 group"
                data-cursor="hover"
              >
                <span>EXPLORE MY WORK</span>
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

            {/* Verified Social Connect Buttons */}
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
          </div>

          {/* Floating Technical Telemetry Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            {personalInfo.hudTags.map((tag) => (
              <div
                key={tag.label}
                className="px-3.5 py-1.5 rounded-lg glass-panel border border-white/5 bg-slate-900/40 flex items-center gap-2 text-xs font-mono tracking-wider text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tag.color }} />
                <span>{tag.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Dedicated 3D Procedural Neural Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 h-[390px] sm:h-[470px] lg:h-[550px] w-full relative flex items-center justify-center"
        >
          {/* Subtle Ambient Radial Backlight */}
          <div className="absolute inset-0 bg-radial-gradient from-cyan-500/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="w-full h-full relative z-10">
            <ErrorBoundary>
              <Canvas
                camera={{ position: [0, 0, isMobile ? 8.2 : 7.2], fov: 45 }}
                dpr={[1, isMobile ? 1.5 : 2]}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              >
                <Suspense fallback={null}>
                  <ambientLight intensity={0.75} />
                  <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
                  <pointLight position={[-4, 4, 3]} color="#00f0ff" intensity={3} distance={15} />
                  <pointLight position={[4, -3, 2]} color="#8b5cf6" intensity={3} distance={15} />

                  <NeuralSphere isMobile={isMobile} />
                  <ParticleField count={isMobile ? 50 : 120} isMobile={isMobile} />
                </Suspense>
              </Canvas>
            </ErrorBoundary>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
