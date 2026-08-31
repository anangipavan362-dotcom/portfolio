import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/education';
import CardTilt from './CardTilt';

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-16">
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>05 // ACADEMIC PATHWAY</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
          FUTURISTIC <span className="text-gradient-purple">TIMELINE</span>
        </h2>
        <p className="text-slate-400 font-mono text-xs md:text-sm mt-2 max-w-xl">
          Structured academic education in Computer Science & Engineering (AI/ML) and distinguished secondary foundations.
        </p>
      </div>

      {/* 3D Vertical Cyber Timeline */}
      <div className="relative pl-6 md:pl-10 border-l-2 border-cyan-500/20 space-y-12">
        {educationData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative group"
          >
            {/* Timeline Node Point with Ping Aura */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-[0_0_15px_#00f0ff]">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
            </div>

            {/* Timeline Content Card with 3D Tilt */}
            <CardTilt
              className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300"
              maxTilt={6}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                    {item.score}
                  </span>
                  {item.current && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold animate-pulse">
                      CURRENT
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-display font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                {item.institution}
              </h3>

              <div className="text-sm md:text-base font-semibold text-purple-400 mb-2">
                {item.degree}
              </div>

              <p className="text-xs font-mono text-slate-400 mb-4">
                Specialization: {item.specialization}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed font-light mb-6">
                {item.description}
              </p>

              {/* Coursework list */}
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Core Subjects & Domains:
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-300 bg-slate-900/60 border border-white/5"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </CardTilt>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
