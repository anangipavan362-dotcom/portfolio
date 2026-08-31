import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import PageIntro from './components/PageIntro';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AudioToggle from './components/AudioToggle';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const scrollProgress = useScrollProgress();
  const [mounted, setMounted] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans antialiased">
      {/* 1. Cinematic Page Intro Sequence (Plays strictly once) */}
      <PageIntro onComplete={handleIntroComplete} />

      {/* 2. Scroll Progress Bar Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* 3. Custom Desktop Spring Cursor */}
      <CustomCursor />

      {/* 4. Optional Ambient Sound Effects Toggle */}
      <AudioToggle />

      {/* 5. Dynamic Atmospheric Lighting & Section Background Shifts */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top Hero Glow */}
        <div className="absolute -top-[12%] left-1/2 -translate-x-1/2 w-[900px] h-[580px] bg-cyan-500/10 rounded-full blur-[150px]" />
        {/* Mid-Section Purple Glow */}
        <div className="absolute top-[32%] right-[-12%] w-[700px] h-[700px] bg-purple-500/6 rounded-full blur-[170px]" />
        {/* Lower Projects/Certificates Cyan Glow */}
        <div className="absolute top-[60%] left-[-12%] w-[700px] h-[700px] bg-blue-500/6 rounded-full blur-[170px]" />
        {/* Contact Hub Purple Flare */}
        <div className="absolute bottom-[5%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[160px]" />
      </div>

      {/* 6. Navigation Bar */}
      <Navbar />

      {/* 7. Main Continuous 3D Content Sections */}
      <main className="relative z-10 flex flex-col gap-14">
        <Hero isMobile={isMobile} />
        <About isMobile={isMobile} />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
        <Achievements />
        <Contact />
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
