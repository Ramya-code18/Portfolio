import { ExternalLink, FileDown, FileText, Sparkles } from 'lucide-react';
import { education, internships, profile } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ResumeSection() {
  return (
    <section id="resume" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-red-950/45 via-[#0c0c10] to-zinc-950 border border-red-500/25 shadow-2xl shadow-red-950/30">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left info */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-xs font-mono text-red-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  Ready-to-Share Resume Attached
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Download my{' '}
                  <span className="bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                    Resume (PDF)
                  </span>
                </h2>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-xl">
                  Includes a concise summary of my B.Tech CSBS education, four internships and
                  bootcamps, technical skills across Data Science, AI/ML &amp; Full-Stack
                  Development, featured projects, and certifications—formatted cleanly for
                  recruiters and ATS screening.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href={profile.resumePath}
                    download="Ramya_K_Resume.pdf"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm sm:text-base bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg shadow-red-900/35 transition-all hover:-translate-y-0.5"
                  >
                    <FileDown className="w-4 h-4" />
                    Download PDF Resume
                  </a>
                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm sm:text-base bg-white/5 hover:bg-white/10 text-zinc-100 border border-white/15 hover:border-red-500/40 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-red-400" />
                    Preview PDF
                  </a>
                </div>
              </div>

              {/* Right Mini Resume Preview */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#070709] border border-white/15 p-5 sm:p-6 space-y-4 shadow-inner">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-5 h-5 text-red-400" />
                      <div>
                        <p className="text-sm font-bold text-white">Ramya_K_Resume.pdf</p>
                        <p className="text-[11px] font-mono text-zinc-400">Single-Page A4 · PDF</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-300 text-[10px] font-mono border border-red-500/25">
                      Updated
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-red-400">
                        Education
                      </p>
                      <p className="text-zinc-200 font-medium mt-0.5">
                        {education.degree} CSBS · {education.institution}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                        Experience Snapshot
                      </p>
                      <p className="text-zinc-300 mt-0.5">
                        {internships.map((i) => i.organization).join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-red-300">
                        Key Focus
                      </p>
                      <p className="text-zinc-300 mt-0.5">
                        Python, React, FastAPI, Node.js, PostgreSQL, Scikit-learn, NLP
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
