import { useState } from 'react';
import { Briefcase, Compass, PlayCircle } from 'lucide-react';
import { internships, journeyMilestones } from '../data/portfolioData';
import Reveal from './Reveal';

export default function JourneySection() {
  const [selectedEp, setSelectedEp] = useState(0);

  return (
    <section id="journey" className="py-20 sm:py-24 bg-[#0b0b0b] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2 py-0.5 rounded bg-[#E50914] text-white font-mono text-[11px] font-semibold">
                EPISODES &amp; SEASONS
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                05 · My Journey
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Internships, Technical Growth &amp; Milestones
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Internships Episode List */}
          <Reveal className="lg:col-span-7 space-y-4" delay={60}>
            <div className="flex items-center gap-2.5 mb-2">
              <Briefcase className="w-5 h-5 text-[#E50914]" />
              <h3 className="text-xl font-bold text-white">
                Internships &amp; Training Episodes
              </h3>
            </div>

            <div className="space-y-3">
              {internships.map((item, idx) => {
                const active = selectedEp === idx;
                return (
                  <button
                    key={item.organization + item.role}
                    type="button"
                    onClick={() => setSelectedEp(idx)}
                    className={`w-full text-left rounded-xl p-5 border transition-all cursor-pointer flex items-start gap-4 ${
                      active
                        ? 'bg-[#161616] border-[#E50914] shadow-lg shadow-black/50'
                        : 'bg-[#111111] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="hidden sm:flex flex-col items-center justify-center w-16 h-16 rounded-lg bg-[#080808] border border-white/10 shrink-0">
                      <PlayCircle
                        className={`w-5 h-5 mb-1 ${active ? 'text-[#E50914]' : 'text-zinc-500'}`}
                      />
                      <span className="text-[10px] font-mono text-zinc-400">{item.episode}</span>
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base sm:text-lg font-bold text-white">
                          {item.organization} — <span className="text-red-300">{item.role}</span>
                        </h4>
                        <span className="px-2.5 py-0.5 rounded bg-[#E50914]/15 text-red-200 border border-[#E50914]/30 text-[11px] font-mono">
                          {item.mode}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {item.highlight}
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-[11px] font-mono text-zinc-400">
                          {item.milestoneType}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-[11px] font-mono text-[#E50914]">{item.tag}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: 4-Season Growth Arc */}
          <Reveal className="lg:col-span-5 space-y-4" delay={140}>
            <div className="flex items-center gap-2.5 mb-2">
              <Compass className="w-5 h-5 text-[#E50914]" />
              <h3 className="text-xl font-bold text-white">Career Growth Seasons</h3>
            </div>

            <div className="space-y-3">
              {journeyMilestones.map((m) => (
                <div
                  key={m.phase}
                  className="rounded-xl p-5 bg-[#121212] border border-white/10 hover:border-[#E50914]/45 transition-colors space-y-1.5"
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-[#E50914]">
                    {m.phase}
                  </p>
                  <h4 className="text-base font-bold text-white">{m.title}</h4>
                  <p className="text-xs font-medium text-zinc-400">{m.place}</p>
                  <p className="text-xs sm:text-sm text-zinc-300 pt-1 leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

