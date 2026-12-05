import { useState } from 'react';
import { CheckCircle2, GraduationCap, MapPin, Target } from 'lucide-react';
import { education, profile, roleLenses } from '../data/portfolioData';
import Reveal from './Reveal';

export default function AboutSection({ onOpenProfile }) {
  const [selectedLens, setSelectedLens] = useState(roleLenses[0].id);
  const activeLens = roleLenses.find((r) => r.id === selectedLens) || roleLenses[0];

  return (
    <section id="about" className="py-20 sm:py-24 bg-[#0b0b0b] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-2 py-0.5 rounded bg-[#E50914] text-white font-mono text-[11px] font-semibold">
              SYNOPSIS
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
              01 · About Me
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-10">
            The Story Behind the Builder
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Netflix Synopsis + Role Lenses */}
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="rounded-2xl p-6 sm:p-8 bg-[#121212] border border-white/10 space-y-6 shadow-xl shadow-black/40">
              <div className="space-y-3">
                <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">{profile.bio}</p>
                <div className="rounded-xl p-4 bg-white/[0.03] border border-white/10 flex items-start gap-3">
                  <Target className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Career Goal
                    </p>
                    <p className="text-sm text-zinc-200 mt-1 leading-relaxed">
                      {profile.careerGoals}
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Role Lens Switcher */}
              <div className="rounded-xl p-5 bg-[#080808] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    View Profile As:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {roleLenses.map((lens) => (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setSelectedLens(lens.id)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                          selectedLens === lens.id
                            ? 'bg-[#E50914] text-white'
                            : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 border border-white/10'
                        }`}
                      >
                        {lens.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div key={activeLens.id} className="space-y-3 animate-role-in">
                  <p className="text-sm font-bold text-red-300">{activeLens.tagline}</p>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {activeLens.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {activeLens.proofPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E50914] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Netflix "Cast & Title Metadata" Panel */}
          <Reveal className="lg:col-span-5 space-y-4" delay={150}>
            <button
              type="button"
              onClick={onOpenProfile}
              className="w-full text-left rounded-2xl p-5 bg-[#121212] border border-white/10 hover:border-[#E50914]/60 flex items-center gap-4 transition-all group cursor-pointer"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-[#E50914]/70 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src={profile.avatarPath}
                  alt="Ramya K"
                  className="w-full h-full object-cover object-top bg-zinc-100"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-white group-hover:text-[#E50914] transition-colors">
                  {profile.name}
                </p>
                <p className="text-xs text-red-300 font-medium">{profile.yearBadge}</p>
                <span className="inline-block mt-1.5 text-xs font-mono text-zinc-400 group-hover:text-white underline underline-offset-4">
                  Open Full Profile Modal →
                </span>
              </div>
            </button>

            <div className="rounded-2xl p-6 bg-[#121212] border border-white/10 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-400">Education: </span>
                  <span className="text-white font-medium">
                    {education.degree} in {education.department}
                  </span>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {education.institution} ({education.status})
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs sm:text-sm">
                <p>
                  <span className="text-zinc-500">Core Interests: </span>
                  <span className="text-zinc-200">
                    Software Engineering, Full-Stack Web, Data Science, AI &amp; Machine Learning
                  </span>
                </p>
                <p>
                  <span className="text-zinc-500">Academic Focus: </span>
                  <span className="text-zinc-200">{education.focus.join(' · ')}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                  <span className="text-zinc-500">Location &amp; Mode: </span>
                  <span className="text-zinc-200">
                    {profile.location} ({profile.workPreference})
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
