import { useState } from 'react';
import { BrainCircuit, Code2, Globe, Sparkles } from 'lucide-react';
import { skillCategories, skillConnections } from '../data/portfolioData';
import Reveal from './Reveal';

const iconMap = {
  Code2,
  Globe,
  BrainCircuit,
  Sparkles,
};

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState('Python');
  const connectedItems = skillConnections[selectedSkill];

  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-400 mb-2">
                04 · Interactive Skills Explorer
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Technologies &amp; strengths I{' '}
                <span className="bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                  build with
                </span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-mono">
              Click any skill badge to see where I&apos;ve applied it
            </p>
          </div>
        </Reveal>

        {/* Live Skill Connection Inspector */}
        <Reveal delay={40}>
          <div className="mb-7 rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-red-950/50 via-[#0c0c10] to-zinc-950 border border-red-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-xl text-xs font-mono font-semibold bg-red-600/25 text-red-200 border border-red-500/40">
                {selectedSkill}
              </span>
              <span className="text-xs sm:text-sm text-zinc-300">
                {connectedItems
                  ? 'Applied in:'
                  : 'Core foundational strength across coursework, teams & projects.'}
              </span>
            </div>

            {connectedItems && (
              <div className="flex flex-wrap gap-2">
                {connectedItems.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.06] border border-white/10 text-rose-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 80}>
                <div className="h-full rounded-3xl p-6 sm:p-7 bg-[#0c0c10]/90 border border-white/10 hover:border-red-500/40 transition-all duration-300 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${category.accent} p-[1px]`}
                      >
                        <div className="w-full h-full rounded-[15px] bg-[#08080b] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-red-300" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs text-zinc-400">{category.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {category.skills.map((skill) => {
                        const isSelected = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-gradient-to-r from-red-600 to-red-700 border-red-400/60 text-white shadow-md shadow-red-900/35 scale-[1.03]'
                                : 'bg-white/[0.04] hover:bg-red-500/15 border-white/10 hover:border-red-500/40 text-zinc-200 hover:text-white'
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
