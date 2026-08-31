import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, BookOpenCheck, Award, GraduationCap, CheckCircle2 } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import CardTilt from './CardTilt';
import SectionHeader from './SectionHeader';

const iconMap = {
  Cpu: Cpu,
  BookOpenCheck: BookOpenCheck,
  Award: Award,
  GraduationCap: GraduationCap
};

export default function Achievements() {
  return (
    <section className="relative py-20 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <SectionHeader
        tag="06 // KEY HIGHLIGHTS"
        title="TECHNICAL"
        highlight="COMPETENCIES"
        description="Hands-on academic projects, multi-disciplinary coding proficiencies, and verified learning milestones."
        className="mb-12"
      />

      {/* Grid with Staggered Viewport Entrance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsData.map((item, idx) => {
          const Icon = iconMap[item.icon] || Award;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <CardTilt
                className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex items-start gap-5 group h-full"
                maxTilt={6}
                data-cursor="hover"
              >
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-500/30 text-cyan-400 shrink-0 group-hover:scale-115 group-hover:rotate-6 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest mb-1">
                    {item.category}
                  </div>
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </CardTilt>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
