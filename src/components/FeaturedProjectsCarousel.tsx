import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { soundFx } from '../utils/soundEffects';

interface FeaturedProjectsCarouselProps {
  onSelectProject: (project: Project) => void;
  onOpenAllProjects: () => void;
}

export const FeaturedProjectsCarousel: React.FC<FeaturedProjectsCarouselProps> = ({
  onSelectProject,
  onOpenAllProjects
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    soundFx.playClick();
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 my-10">
      {/* Header with Nav Arrows */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-extrabold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-red-400" />
            <span>FEATURED PROJECTS</span>
          </h3>
          <p className="text-[10px] text-gray-400 font-mono">
            Horizontal snap carousel · Click any card to launch interactive case study
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenAllProjects();
            }}
            className="text-xs font-mono font-bold text-red-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <span>View All Projects →</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-gray-300 hover:text-white transition-all active:scale-95"
              title="Previous Projects"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-gray-300 hover:text-white transition-all active:scale-95"
              title="Next Projects"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Snap Scrollable Horizontal Container */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 pt-1"
      >
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            onClick={() => {
              soundFx.playClick();
              onSelectProject(project);
            }}
            className="snap-start shrink-0 w-[320px] sm:w-[380px] cursor-pointer liquid-glass rounded-3xl overflow-hidden border border-red-500/20 hover:border-red-500/60 glass-droplets hover:scale-[1.02] transition-all duration-300 group shadow-2xl flex flex-col justify-between"
          >
            {/* Image Preview */}
            <div className="relative aspect-video overflow-hidden border-b border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/60 backdrop-blur-md border border-white/20 text-red-400">
                {project.category}
              </span>
            </div>

            {/* Title & Info */}
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-black text-white group-hover:text-red-400 transition-colors">
                  {project.title}
                </h4>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors" />
              </div>

              <p className="text-xs text-gray-300 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-lg text-[10px] font-mono bg-white/5 border border-white/10 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-red-400">
                <span>View Case Study →</span>
                <span className="text-[10px] font-mono text-gray-400 font-normal">
                  {project.client}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
