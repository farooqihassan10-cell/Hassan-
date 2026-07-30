import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';

export const ExperienceWindow: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="relative border-l-2 border-red-500/30 ml-4 pl-6 flex flex-col gap-8">
        {EXPERIENCES.map((exp) => (
          <div key={exp.id} className="relative group">
            {/* Timeline Pulsing Node */}
            <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-red-500 border-4 border-black shadow-[0_0_12px_#ff1e38] group-hover:scale-125 transition-transform" />

            <div className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-red-500/40 transition-all group-hover:bg-red-500/5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-base font-extrabold text-white group-hover:text-red-400 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="text-xs font-bold text-red-400 mt-0.5">{exp.company}</div>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    <Calendar className="w-3 h-3 text-red-400" /> {exp.period}
                  </span>
                  <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    <MapPin className="w-3 h-3 text-red-400" /> {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed mb-4">{exp.description}</p>

              {/* Responsibilities list */}
              <div className="flex flex-col gap-2 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  Key Responsibilities
                </span>
                {exp.responsibilities.map((resp, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                    <ChevronRight className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Used */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono bg-white/5 border border-white/10 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
