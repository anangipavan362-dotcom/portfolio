import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Eye, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { certificatesData } from '../data/certificates';
import CertificateModal from './CertificateModal';
import CardTilt from './CardTilt';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-14">
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff]" />
          <span>04 // CREDENTIALS & ACADEMICS</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
          REAL 3D <span className="text-gradient-purple">CERTIFICATES</span>
        </h2>
        <p className="text-slate-400 font-mono text-xs md:text-sm mt-2 max-w-xl">
          Verified academic and professional certifications in Artificial Intelligence, C++ Systems, and Intensive Computer Programming.
        </p>
      </div>

      {/* 3D Certificate Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {certificatesData.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <CardTilt
              onClick={() => setSelectedCert(cert)}
              maxTilt={8}
              className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_20px_50px_rgba(0,240,255,0.15)] transition-all duration-500 group cursor-pointer flex flex-col justify-between h-full"
              data-cursor="view"
              data-cursor-text="INSPECT"
            >
              {/* Certificate Preview Frame */}
              <div className="relative w-full aspect-[4/3] bg-slate-950/80 p-3 overflow-hidden border-b border-white/5 flex items-center justify-center">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay Sheen */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity pointer-events-none" />

                <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full glass-panel border border-white/10 text-slate-300 group-hover:text-cyan-400 group-hover:scale-110 transition-all">
                  <Eye className="w-4 h-4" />
                </div>
              </div>

              {/* Content info */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{cert.issuer}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed font-light mb-4">
                    {cert.description}
                  </p>
                </div>

                <div>
                  {/* Date / Duration Badge */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" />
                      <span>{cert.completionDate || cert.issueDate}</span>
                    </div>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </span>
                  </div>
                </div>
              </div>
            </CardTilt>
          </motion.div>
        ))}
      </div>

      {/* Interactive Modal */}
      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}
