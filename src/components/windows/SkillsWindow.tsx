import React, { useState } from 'react';
import { Code, PenTool, Sparkles, Cpu, CheckCircle } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { soundFx } from '../../utils/soundEffects';

export const SkillsWindow: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const iconsMap: Record<string, any> = {
    PenTool: PenTool,
    Code: Code,
    Sparkles: Sparkles,
    Cpu: Cpu
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-white/10">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const Icon = iconsMap[cat.icon] || Code;
          const isActive = activeCategory === idx;

          return (
            <button
              key={cat.title}
              onClick={() => {
                soundFx.playClick();
                setActiveCategory(idx);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-red-500 text-white shadow-[0_0_15px_#ff1e38]'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Category Skill Meters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_CATEGORIES[activeCategory].skills.map((skill) => (
          <div
            key={skill.name}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-red-500/30 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                {skill.name}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-400">{skill.experience}</span>
                <span className="text-xs font-mono font-extrabold text-red-400">
                  {skill.level}%
                </span>
              </div>
            </div>

            {/* Meter Bar */}
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden p-0.5 border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-red-800 via-red-500 to-red-400 rounded-full shadow-[0_0_10px_#ff1e38] transition-all duration-1000 ease-out"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tech Stack Pills Matrix */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 mt-2">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-2">
          <CheckCircle className="w-3.5 h-3.5 text-red-400" />
          <span>Core Technologies & Frameworks</span>
        </h4>

        <div className="flex flex-wrap gap-2">
          {[
            'React 19',
            'Next.js',
            'TypeScript',
            'Tailwind CSS v4',
            'Framer Motion',
            'GSAP',
            'Three.js',
            'WebGL',
            'Node.js',
            'Express',
            'Google Gemini API',
            'D3.js',
            'Figma',
            'Spline 3D',
            'Web Audio API',
            'Git',
            'Docker',
            'Firebase'
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/40 text-xs font-mono text-gray-300 hover:text-white transition-all hover:scale-105"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
