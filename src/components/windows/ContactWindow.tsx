import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Copy, Sparkles, MapPin, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundFx } from '../../utils/soundEffects';

export const ContactWindow: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSent, setIsSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playClick();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const handleCopyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Contact Info Sidebar */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-mono font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Direct Contact
          </div>

          <h3 className="text-xl font-black text-white mb-2">Let's Build Something Exceptional</h3>
          <p className="text-xs text-gray-300 leading-relaxed mb-6">
            Have an innovative project, design system need, or creative vision? Reach out directly or fill out the OS form.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-gray-400 block">Email Address</span>
                <span className="text-xs font-bold text-white truncate block">{PERSONAL_INFO.email}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-400 block">Location</span>
                <span className="text-xs font-bold text-white block">{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleCopyEmail}
          className="w-full mt-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
        >
          {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-red-400" />}
          <span>{copied ? 'Email Copied to Clipboard!' : 'Copy Email Address'}</span>
        </button>
      </div>

      {/* Form Area */}
      <div className="md:col-span-2 p-6 rounded-3xl bg-white/5 border border-white/10">
        {isSent ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 gap-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shadow-[0_0_30px_#10b981]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-white">Transmission Received!</h3>
            <p className="text-xs text-gray-300 max-w-sm">
              Thank you for reaching out. Hassan will respond to your message within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Vance"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-red-500 text-xs text-white outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex@cybersound.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-red-500 text-xs text-white outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block mb-1">Subject</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. UI/UX Design Project Proposal"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-red-500 text-xs text-white outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block mb-1">Message</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your vision, goals, and timeline..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-red-500 text-xs text-white outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs shadow-[0_0_20px_#ff1e38] transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
