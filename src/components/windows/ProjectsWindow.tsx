import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Project } from '../../types';
import { soundFx } from '../../utils/soundEffects';

interface ProjectsWindowProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsWindow: React.FC<ProjectsWindowProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Web Application', 'UI/UX Design', 'Mobile App', 'AI Integration'];

  const filtered = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="flex flex-col gap-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-white/10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              soundFx.playClick();
              setFilter(cat);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              filter === cat
                ? 'bg-red-500 text-white shadow-[0_0_12px_#ff1e38]'
                : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project) => (
          <div
            key={project.id}
            onClick={() => {
              soundFx.playClick();
              onSelectProject(project);
            }}
            className="group cursor-pointer liquid-glass rounded-3xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:scale-[1.02] shadow-xl flex flex-col justify-between"
          >
            {/* Project Cover Image */}
            <div className="relative aspect-video overflow-hidden border-b border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-black/60 backdrop-blur-md border border-white/20 text-red-400">
                {project.category}
              </span>

              {project.featured && (
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-red-500 text-white shadow-[0_0_10px_#ff1e38] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Featured
                </span>
              )}
            </div>

            {/* Content Details */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-base font-extrabold text-white group-hover:text-red-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-xs text-gray-400 line-clamp-2">
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-lg text-[10px] font-mono bg-white/5 border border-white/10 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-bold text-red-400 group-hover:translate-x-1 transition-transform">
                <span>View Full Case Study →</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
