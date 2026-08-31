import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectModal from './ProjectModal';
import { ErrorBoundary } from './ErrorBoundary';
import CardTilt from './CardTilt';
import SectionHeader from './SectionHeader';
import Ecommerce3D from '../3d/project-scenes/Ecommerce3D';
import Sensor3D from '../3d/project-scenes/Sensor3D';
import VoiceAssistant3D from '../3d/project-scenes/VoiceAssistant3D';
import CarRacing3D from '../3d/project-scenes/CarRacing3D';

const miniSceneMap = {
  ecommerce: Ecommerce3D,
  sensor: Sensor3D,
  voice: VoiceAssistant3D,
  racing: CarRacing3D
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <SectionHeader
        tag="03 // FEATURED WORK"
        title="SELECTED"
        highlight="PROJECTS"
        description="Engineered full-stack platforms, embedded biosensor telemetry, speech-driven AI automation, and interactive game physics engines."
      />

      {/* Projects Grid with Staggered Directional Depth Entrances */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project, index) => {
          const MiniScene = miniSceneMap[project.modelType] || Ecommerce3D;
          // Alternate entry directions: Project 1 (index 0) from right (+40), Project 2 (index 1) from left (-40), etc.
          const xInitial = index % 2 === 0 ? 40 : -40;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: xInitial, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <CardTilt
                onClick={() => setSelectedProject(project)}
                maxTilt={8}
                className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_20px_50px_rgba(0,240,255,0.14)] transition-all duration-500 group cursor-pointer flex flex-col justify-between h-full"
                data-cursor="view"
                data-cursor-text="VIEW"
              >
                {/* 3D Mini Canvas Preview with Layered Parallax Container */}
                <div className="relative w-full h-64 bg-slate-950/70 border-b border-white/5 overflow-hidden group-hover:bg-slate-950/50 transition-colors">
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 font-mono text-xs font-bold text-cyan-400 bg-slate-900/80 px-3 py-1 rounded-full border border-cyan-500/30">
                    <span>PROJECT {project.number}</span>
                  </div>

                  <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full glass-panel border border-white/10 text-slate-300 group-hover:text-cyan-400 group-hover:border-cyan-400 group-hover:scale-110 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                    <ErrorBoundary>
                      <MiniScene />
                    </ErrorBoundary>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                      {project.category}
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 group-hover:text-slate-200 leading-relaxed font-light mb-6 transition-colors">
                      {project.description}
                    </p>
                  </div>

                  {/* Features & Tech */}
                  <div>
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-300 bg-white/5 border border-white/5 group-hover:border-cyan-500/20 group-hover:text-cyan-200 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
