import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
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

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans antialiased">
      {/* 1. Scroll Progress Bar Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* 2. Custom Desktop Dual-Ring Cursor */}
      <CustomCursor />

      {/* 3. Optional Audio Sound Effects Toggle */}
      <AudioToggle />

      {/* 4. Soft Ambient Atmospheric Lighting Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-cyan-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-[35%] right-[-10%] w-[650px] h-[650px] bg-purple-500/5 rounded-full blur-[160px]" />
        <div className="absolute top-[70%] left-[-10%] w-[650px] h-[650px] bg-blue-500/5 rounded-full blur-[160px]" />
      </div>

      {/* 5. Navigation Bar */}
      <Navbar />

      {/* 6. Main Portfolio Content Sections */}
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

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}
