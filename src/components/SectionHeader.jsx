import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({
  tag = "01 // SYSTEM",
  title = "SECTION",
  highlight = "TITLE",
  description = "",
  className = "mb-14",
  align = "left"
}) {
  const isCenter = align === "center";

  return (
    <div className={`${className} ${isCenter ? 'text-center max-w-2xl mx-auto' : ''}`}>
      {/* 1. Tag / HUD Index Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`inline-flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff]" />
        <span>{tag}</span>
      </motion.div>

      {/* 2. Main Title (Blur -> Sharp, translateY 30px -> 0) */}
      <motion.h2
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight"
      >
        {title} <span className="text-gradient-purple">{highlight}</span>
      </motion.h2>

      {/* 3. Subtitle / Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`text-slate-400 font-mono text-xs md:text-sm mt-3 ${
            isCenter ? 'max-w-xl mx-auto' : 'max-w-xl'
          } leading-relaxed`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
