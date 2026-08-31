import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, Cpu, Code2, ExternalLink } from 'lucide-react';
import Ecommerce3D from '../3d/project-scenes/Ecommerce3D';
import Sensor3D from '../3d/project-scenes/Sensor3D';
import VoiceAssistant3D from '../3d/project-scenes/VoiceAssistant3D';
import CarRacing3D from '../3d/project-scenes/CarRacing3D';
import { ErrorBoundary } from './ErrorBoundary';

const sceneMap = {
  ecommerce: Ecommerce3D,
  sensor: Sensor3D,
  voice: VoiceAssistant3D,
  racing: CarRacing3D
};

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const SceneComponent = sceneMap[project.modelType] || Ecommerce3D;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-y-auto bg-black/85 backdrop-blur-2xl">
        {/* Backdrop click to close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel bg-slate-950/95 border border-cyan-500/30 rounded-3xl p-6 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-full glass-panel border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400 transition-colors z-20"
            aria-label="Close Project Modal"
            data-cursor="hover"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider mb-2">
              <span>PROJECT {project.number} //</span>
              <span className="uppercase text-slate-400">{project.category}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
              {project.title}
            </h2>
            <p className="text-sm font-mono text-cyan-300 mt-1">
              {project.tagline}
            </p>
          </div>

          {/* 3D Visual Showcase Container */}
          <div className="w-full h-64 md:h-80 rounded-2xl bg-slate-900/80 border border-white/10 relative overflow-hidden mb-8">
            <div className="absolute top-3 left-3 z-10 font-mono text-[11px] text-cyan-400 bg-slate-950/70 px-2.5 py-1 rounded-md border border-white/5">
              3D INTERACTIVE SCENE
            </div>
            <ErrorBoundary>
              <SceneComponent />
            </ErrorBoundary>
          </div>

          {/* Overview & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-display font-bold text-white mb-3 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>Project Description</span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4 font-light">
                {project.extendedDescription || project.description}
              </p>
              <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
                <div className="text-xs font-mono font-semibold text-cyan-300 mb-1">
                  Key Technical Highlight
                </div>
                <div className="text-xs text-slate-300">
                  {project.highlights}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-display font-bold text-white mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>System Architecture</span>
              </h3>
              <div className="flex flex-col gap-2.5">
                {project.architectureLayers?.map((layer, idx) => (
                  <div key={layer.name} className="p-3 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="text-xs font-mono font-bold text-cyan-400">
                      Layer {idx + 1}: {layer.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5 font-light">
                      {layer.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="mb-8">
            <h3 className="text-lg font-display font-bold text-white mb-4">
              Core Capabilities & Modules
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 text-xs md:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="text-xs font-mono text-slate-400">
              Status: {project.status}
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
