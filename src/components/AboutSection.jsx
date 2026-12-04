import { useState } from 'react';
import { CheckCircle2, Compass, GraduationCap, Lightbulb, MapPin } from 'lucide-react';
import { education, profile, roleLenses } from '../data/portfolioData';
import Reveal from './Reveal';

export default function AboutSection({ onOpenProfile }) {
  const [selectedLens, setSelectedLens] = useState(roleLenses[0].id);
  const activeLens = roleLenses.find((r) => r.id === selectedLens) || roleLenses[0];

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-400 mb-2">
              01 · About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Driven by curiosity, grounded in{' '}
              <span className="bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                practical building
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Bio & Interactive Role Lens Card */}
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="rounded-3xl p-7 sm:p-8 bg-[#0c0c10]/90 border border-white/10 space-y-6 shadow-xl shadow-black/35">
              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">{profile.bio}</p>

              {/* Interactive Role Lens Switcher */}
              <div className="rounded-2xl p-5 bg-[#070709] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Explore My Focus As:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {roleLenses.map((lens) => (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setSelectedLens(lens.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          selectedLens === lens.id
                            ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md shadow-red-900/30'
                            : 'bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 border border-white/10'
                        }`}
                      >
                        {lens.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div key={activeLens.id} className="space-y-3 animate-role-in">
                  <p className="text-sm font-semibold text-red-300">{activeLens.tagline}</p>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {activeLens.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {activeLens.proofPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Hands-On Experimentation</p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Learning deeply by building real full-stack &amp; ML prototypes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/25">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Continuous Growth</p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Always ready for hackathons, internships, and collaborative teams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clickable Portrait Badge + Education + Location */}
          <Reveal className="lg:col-span-5 space-y-4" delay={160}>
            <button
              type="button"
              onClick={onOpenProfile}
              className="w-full text-left rounded-2xl p-5 bg-gradient-to-br from-red-950/35 via-[#0c0c10]/95 to-zinc-950 border border-white/10 hover:border-red-500/45 flex items-center gap-4 transition-all group cursor-pointer"
            >
              <div className="w-24 h-24 rounded-2xl p-[2.5px] bg-gradient-to-br from-red-500 to-red-800 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src={profile.avatarPath}
                  alt="Ramya K"
                  className="w-full h-full rounded-[14px] object-cover object-top bg-zinc-100"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-white group-hover:text-red-300 transition-colors">
                  {profile.name}
                </p>
                <p className="text-xs text-red-300 font-medium">{profile.yearBadge}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  Combining CS fundamentals with Business Systems thinking.
                </p>
                <span className="inline-block mt-1.5 text-xs font-mono text-rose-300 underline underline-offset-4">
                  Click to view full details →
                </span>
              </div>
            </button>

            <div className="rounded-2xl p-5 bg-[#0c0c10]/90 border border-white/10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-red-300">
                  Current Degree
                </p>
                <p className="text-base font-semibold text-white mt-0.5">
                  {education.degree} · CSBS
                </p>
                <p className="text-sm text-zinc-300">{education.institution}</p>
                <p className="text-xs text-zinc-400 mt-1">{education.status}</p>
              </div>
            </div>

            <div className="rounded-2xl p-5 bg-[#0c0c10]/90 border border-white/10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/25 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-rose-300">
                  Location &amp; Availability
                </p>
                <p className="text-base font-semibold text-white mt-0.5">{profile.location}</p>
                <p className="text-sm text-zinc-300 mt-0.5">{profile.workPreference}</p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {profile.availability}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
