import React, { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Code2, BrainCircuit, Wrench, Sparkles, Terminal, Database, GitBranch, Cpu } from 'lucide-react';
import { skillCategories } from '../data/skills';
import CardTilt from './CardTilt';
import SectionHeader from './SectionHeader';
import SkillsCore from '../3d/SkillsCore';
import { ErrorBoundary } from './ErrorBoundary';

const iconMap = {
  Code2: Code2,
  BrainCircuit: BrainCircuit,
  Wrench: Wrench,
  Sparkles: Sparkles
};

// Custom micro-animation classes / styles per skill type
function getSkillIcon(name, categoryId) {
  if (name.includes('Python')) return 'group-hover:rotate-12 transition-transform duration-300';
  if (name.includes('C++') || name.includes('C')) return 'group-hover:scale-125 transition-transform duration-300';
  if (name.includes('SQL') || name.includes('DBMS') || name.includes('MySQL') || name.includes('MongoDB')) return 'group-hover:-translate-y-1 transition-transform duration-300';
  if (name.includes('Intelligence') || name.includes('Learning') || name.includes('AI')) return 'group-hover:animate-pulse';
  if (name.includes('Git') || name.includes('GitHub')) return 'group-hover:rotate-45 transition-transform duration-300';
  return 'group-hover:scale-110 transition-transform duration-300';
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id);

  const currentCategory = skillCategories.find(c => c.id === activeTab) || skillCategories[0];
  const IconComponent = iconMap[currentCategory.icon] || Code2;

  const cardGridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="skills" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Header with Integrated 3D Core Hub */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
        <SectionHeader
          tag="02 // CAPABILITIES MATRIX"
          title="3D SKILLS"
          highlight="SYSTEM"
          description="Verified technical disciplines, core algorithmic knowledge, developer toolchains, and collaborative proficiencies."
          className="mb-0"
        />

        {/* Mini 3D AI Technology Core Canvas */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl glass-panel border border-cyan-500/30 p-1 shrink-0 relative overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.15)] hidden sm:block">
          <ErrorBoundary>
            <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
              <Suspense fallback={null}>
                <SkillsCore />
              </Suspense>
            </Canvas>
          </ErrorBoundary>
        </div>
      </div>

      {/* Category Navigation Tabs */}
      <div className="flex flex-wrap gap-2 md:gap-3 mb-10">
        {skillCategories.map((category) => {
          const TabIcon = iconMap[category.icon] || Code2;
          const isActive = activeTab === category.id;
          return (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-5 py-3 rounded-xl font-mono text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 flex items-center gap-2.5 border ${
                isActive
                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.25)]'
                  : 'glass-panel border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
              data-cursor="hover"
            >
              <TabIcon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Skill Category Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="glass-panel p-6 md:p-10 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                  {currentCategory.name}
                </h3>
                <p className="text-xs md:text-sm font-mono text-slate-400">
                  {currentCategory.description}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-cyan-400 hidden sm:inline tracking-wider bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              {currentCategory.skills.length} NODES LOADED
            </span>
          </div>

          {/* Interactive Skill Cards Grid with 3D Tilt & Micro-Animations */}
          <motion.div
            variants={cardGridVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {currentCategory.skills.map((skill) => (
              <motion.div key={skill.name} variants={cardVariants}>
                <CardTilt
                  className="p-5 rounded-2xl bg-slate-900/70 border border-white/5 hover:border-cyan-400/40 transition-all duration-300 group relative overflow-hidden shadow-lg h-full flex flex-col justify-between"
                  maxTilt={10}
                  data-cursor="hover"
                >
                  <div
                    className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                    style={{ backgroundColor: skill.color }}
                  />

                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2 ${getSkillIcon(skill.name, activeTab)}`}>
                        {skill.name}
                      </div>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider border font-medium"
                        style={{
                          borderColor: `${skill.color}55`,
                          backgroundColor: `${skill.color}15`,
                          color: skill.color
                        }}
                      >
                        {skill.level}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      {skill.desc}
                    </p>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
