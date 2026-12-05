import { useState } from 'react';
import {
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { skillCategories, skillConnections } from '../data/portfolioData';
import Reveal from './Reveal';

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
};

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState('Python');
  const connectedItems = skillConnections[selectedSkill];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#0b0b0b] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="px-2 py-0.5 rounded bg-[#E50914] text-white font-mono text-[11px] font-semibold">
                  TECH STACK
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                  03 · My Skills Universe
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Six Disciplines, One Cohesive Toolkit
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-mono">
              Click any skill to inspect where I&apos;ve applied it
            </p>
          </div>
        </Reveal>

        {/* Live Skill Connection Inspector */}
        <Reveal delay={40}>
          <div className="mb-8 rounded-xl p-4 sm:p-5 bg-[#121212] border border-[#E50914]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded bg-[#E50914] text-white text-xs font-mono font-bold">
                {selectedSkill}
              </span>
              <span className="text-xs sm:text-sm text-zinc-300">
                {connectedItems
                  ? 'Verified in:'
                  : 'Core strength practiced across internships, coursework, and hackathons.'}
              </span>
            </div>

            {connectedItems && (
              <div className="flex flex-wrap gap-2">
                {connectedItems.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded bg-white/[0.06] border border-white/10 text-xs text-zinc-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 70}>
                <div className="h-full rounded-2xl p-6 bg-[#121212] border border-white/10 hover:border-[#E50914]/50 transition-all duration-300 flex flex-col justify-between space-y-5 group">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.accent} p-[1px] shrink-0`}
                      >
                        <div className="w-full h-full rounded-[11px] bg-[#0c0c0c] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#E50914]" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-red-300 transition-colors">
                          {category.title}
                        </h3>
                        <p className="text-xs text-zinc-400">{category.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => {
                        const isSelected = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#E50914] border-[#E50914] text-white shadow-md shadow-[#E50914]/30'
                                : 'bg-white/[0.04] hover:bg-[#E50914]/15 border-white/10 hover:border-[#E50914]/45 text-zinc-200 hover:text-white'
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Honest qualitative activity bar (no fabricated percentage levels) */}
                  <div className="pt-3 border-t border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-400">{category.indicatorLabel}</span>
                      <span className="text-red-300">{category.skills.length} skills</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-[#831010] via-[#E50914] to-rose-400 animate-pulse-bar" />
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
