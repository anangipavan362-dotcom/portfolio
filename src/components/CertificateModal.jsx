import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw, Award, CheckCircle, Calendar, Building } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  const [scale, setScale] = useState(1);

  if (!certificate) return null;

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setScale(1);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-2xl">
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
          className="relative z-10 w-full max-w-5xl max-h-[92vh] flex flex-col glass-panel bg-slate-950/95 border border-cyan-500/30 rounded-3xl p-5 md:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 shrink-0">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>VERIFIED CREDENTIAL // {certificate.issuer.toUpperCase()}</span>
              </div>
              <h2 className="text-xl md:text-2xl font-display font-bold text-white mt-1">
                {certificate.title}
              </h2>
            </div>

            {/* Zoom Controls & Close Button */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleZoomIn}
                className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
                title="Zoom In"
                aria-label="Zoom In"
                data-cursor="hover"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={handleZoomOut}
                className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
                title="Zoom Out"
                aria-label="Zoom Out"
                data-cursor="hover"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={handleResetZoom}
                className="p-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-colors"
                title="Reset Zoom"
                aria-label="Reset Zoom"
                data-cursor="hover"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-2 ml-2 rounded-xl glass-panel border border-white/10 text-slate-300 hover:text-white hover:border-red-400 transition-colors"
                aria-label="Close Certificate Viewer"
                data-cursor="hover"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Certificate Image Canvas / Viewer (Preserving 100% aspect ratio) */}
          <div className="flex-1 overflow-auto bg-slate-900/60 rounded-2xl border border-white/10 p-2 sm:p-4 flex items-center justify-center min-h-[300px] max-h-[58vh]">
            <div
              className="transition-transform duration-200 ease-out origin-center"
              style={{ transform: `scale(${scale})` }}
            >
              <img
                src={certificate.image}
                alt={certificate.title}
                className="max-w-full max-h-[54vh] w-auto h-auto object-contain rounded-lg shadow-2xl border border-white/10"
              />
            </div>
          </div>

          {/* Certificate Metadata Footer */}
          <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono shrink-0">
            <div className="flex flex-wrap items-center gap-4 text-slate-400">
              <div className="flex items-center gap-1.5">
                <Building className="w-4 h-4 text-cyan-400" />
                <span className="text-white">{certificate.issuer}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>
                  {certificate.completionDate || certificate.issueDate || certificate.courseDuration}
                </span>
              </div>
              {certificate.durationHours && (
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-semibold">
                  {certificate.durationHours}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <CheckCircle className="w-4 h-4" />
              <span>Authentic Credential Verified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
