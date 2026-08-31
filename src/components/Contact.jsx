import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Copy, Check, Linkedin, Github, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import MagneticButton from './MagneticButton';
import CardTilt from './CardTilt';
import { personalInfo } from '../data/personal';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    // Trigger celebratory confetti effect
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 }
      });
    } catch (e) {}

    // Open mailto link with pre-filled fields
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-14 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-widest uppercase mb-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span>07 // TRANSMISSION HUB</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          LET'S BUILD <span className="text-gradient-purple">TOGETHER</span>
        </h2>
        <p className="text-slate-300 font-light text-base leading-relaxed">
          Have a project idea, internship opportunity, software development role, or just want to connect? Feel free to reach out.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Details & Links */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {/* Email Card with 1-click copy */}
          <CardTilt
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-center justify-between group"
            maxTilt={6}
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Direct Email
                </div>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-cyan-300 transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(personalInfo.email, 'email')}
              className="p-2.5 rounded-xl glass-panel border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
              title="Copy Email"
              aria-label="Copy Email"
              data-cursor="hover"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </CardTilt>

          {/* Phone Card with 1-click copy */}
          <CardTilt
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-center justify-between group"
            maxTilt={6}
          >
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Phone Number
                </div>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-purple-300 transition-colors"
                >
                  {personalInfo.phoneFormatted}
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
              className="p-2.5 rounded-xl glass-panel border border-white/10 text-slate-400 hover:text-purple-300 hover:border-purple-400 transition-colors"
              title="Copy Phone"
              aria-label="Copy Phone"
              data-cursor="hover"
            >
              {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </CardTilt>

          {/* Social Profiles */}
          <div className="grid grid-cols-2 gap-4">
            <CardTilt maxTilt={8}>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyan-400/50 flex items-center gap-3 group transition-all h-full"
                data-cursor="hover"
              >
                <Linkedin className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-xs font-mono text-slate-400">CONNECT</div>
                  <div className="text-sm font-bold text-white group-hover:text-cyan-300">LinkedIn</div>
                </div>
              </a>
            </CardTilt>

            <CardTilt maxTilt={8}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-white/40 flex items-center gap-3 group transition-all h-full"
                data-cursor="hover"
              >
                <Github className="w-5 h-5 text-slate-200 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-xs font-mono text-slate-400">EXPLORE</div>
                  <div className="text-sm font-bold text-white group-hover:text-cyan-300">GitHub</div>
                </div>
              </a>
            </CardTilt>
          </div>
        </motion.div>

        {/* Right Column: Interactive Glass Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-panel p-8 md:p-10 rounded-3xl border border-cyan-500/20 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-6 font-mono text-xs text-cyan-400">
            <MessageSquare className="w-4 h-4" />
            <span>SEND TRANSMISSION // MAILTO LAUNCHER</span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Your Full Name
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="e.g. Alex Morgan"
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm font-sans transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="alex@company.com"
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm font-sans transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                Message Content
              </label>
              <textarea
                required
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Hi Pavan, I would love to discuss a developer opportunity with our engineering team..."
                className="w-full px-4 py-3.5 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm font-sans resize-none transition-colors"
              />
            </div>

            <MagneticButton className="w-full">
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-mono text-sm font-bold tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all duration-300 flex items-center justify-center gap-2 group"
                data-cursor="hover"
              >
                <span>SEND MESSAGE VIA DEFAULT CLIENT</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </MagneticButton>

            {submitted && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Default mail client initiated. Thank you for connecting!</span>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
