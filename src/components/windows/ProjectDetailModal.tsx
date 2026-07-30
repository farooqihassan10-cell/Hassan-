import React, { useState } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Clock, User, Briefcase, Sparkles, Layers } from 'lucide-react';
import { Project } from '../../types';
import { soundFx } from '../../utils/soundEffects';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const [activeImage, setActiveImage] = useState<string>(project.image);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto liquid-glass rounded-3xl border border-red-500/40 shadow-[0_0_60px_rgba(255,30,56,0.3)] glass-droplets p-6 md:p-8 flex flex-col gap-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                {project.category}
              </span>
              <span className="text-xs text-gray-400 font-mono">{project.duration}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white">{project.title}</h2>
            <p className="text-xs md:text-sm text-gray-400 mt-1">{project.tagline}</p>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-2 rounded-full bg-white/10 hover:bg-red-500 text-white transition-all shadow-[0_0_15px_#ff1e38]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Featured Image Viewer */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src={activeImage}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Gallery Thumbnails */}
          {project.gallery && project.gallery.length > 1 && (
            <div className="flex items-center gap-3">
              {project.gallery.map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => {
                    soundFx.playClick();
                    setActiveImage(imgUrl);
                  }}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden border transition-all ${
                    activeImage === imgUrl ? 'border-red-500 scale-105 shadow-[0_0_12px_#ff1e38]' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt=""
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick Project Meta Pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase">Client</span>
            <div className="text-xs font-bold text-white">{project.client}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase">Role</span>
            <div className="text-xs font-bold text-white">{project.role}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase">Duration</span>
            <div className="text-xs font-bold text-white">{project.duration}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase">Status</span>
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
            </div>
          </div>
        </div>

        {/* Problem & Solution Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-red-950/20 border border-red-500/20">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-red-400 mb-2">
              The Challenge / Problem
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">{project.problem}</p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/20">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-2">
              The Architectural Solution
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Key Features & Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Features */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-3">
              Key Features
            </h4>
            <ul className="flex flex-col gap-2">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack & Impact Metrics */}
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-2">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-xl text-xs font-mono bg-red-500/20 text-red-300 border border-red-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-2">
                Measurable Impact & Results
              </h4>
              <div className="flex flex-col gap-1.5">
                {project.metrics.map((met, idx) => (
                  <span key={idx} className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> {met}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs flex items-center gap-2 transition-all"
            >
              <Github className="w-4 h-4" /> View GitHub Repo
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs shadow-[0_0_20px_#ff1e38] flex items-center gap-2 transition-all hover:scale-105"
            >
              <ExternalLink className="w-4 h-4" /> Launch Live Preview
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
