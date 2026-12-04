import {
  Activity,
  BarChart3,
  BookOpen,
  Bug,
  Building2,
  CheckCircle2,
  Cpu,
  Radio,
} from 'lucide-react';

export default function ProjectVisual({ type, accent }) {
  return (
    <div
      className={`relative h-44 sm:h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br ${accent} border border-white/10 p-4 flex flex-col justify-between`}
    >
      {/* Subtle glow circle */}
      <div className="pointer-events-none absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />

      {type === 'study-sphere' && (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-200/90">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10">
              <BookOpen className="w-3.5 h-3.5 text-violet-300" />
              StudyWorkspace
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/25">
              12-Day Streak
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div className="col-span-2 rounded-xl bg-[#090b18]/80 border border-white/10 p-2.5 space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-300">
                <span>AI Flashcards &amp; Notes</span>
                <span className="text-violet-300">84%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400" />
              </div>
              <div className="flex gap-1.5 pt-0.5">
                <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-slate-300">
                  Timer 25:00
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-slate-300">
                  Reminders
                </span>
              </div>
            </div>
            <div className="rounded-xl bg-[#090b18]/80 border border-white/10 p-2.5 flex flex-col justify-center items-center text-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-1" />
              <span className="text-[10px] text-slate-300 leading-tight">JWT Secured</span>
            </div>
          </div>
        </>
      )}

      {type === 'bugflow' && (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-blue-200/90">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10">
              <Bug className="w-3.5 h-3.5 text-cyan-300" />
              Triage Pipeline
            </span>
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-200 border border-blue-400/25">
              RBAC + NLP
            </span>
          </div>
          <div className="rounded-xl bg-[#090b18]/85 border border-white/10 p-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
              <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-200">Report</span>
              <span>→</span>
              <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-200">Triage</span>
              <span>→</span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200">Test</span>
              <span>→</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200">Close</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-white/10">
              <span>XGBoost Severity Predictor</span>
              <span className="text-amber-300 font-mono">High Priority</span>
            </div>
          </div>
        </>
      )}

      {type === 'ecoear' && (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-purple-200">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10">
              <Radio className="w-3.5 h-3.5 text-emerald-300" />
              EcoEar Sensor AI
            </span>
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-200 border border-purple-400/25">
              AgriTech Concept
            </span>
          </div>
          <div className="rounded-xl bg-[#090b18]/80 border border-white/10 p-3 flex items-center justify-between gap-3">
            <div className="flex items-end gap-1 h-11 flex-1">
              {[35, 68, 45, 90, 55, 78, 40, 86, 62, 48, 72, 38].map((h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-full bg-gradient-to-t from-emerald-400/70 via-blue-400/80 to-violet-400"
                />
              ))}
            </div>
            <div className="text-right">
              <p className="text-[10px] font-mono text-emerald-300">Pattern Match</p>
              <p className="text-[11px] text-slate-300">Early Detection</p>
            </div>
          </div>
        </>
      )}

      {type === 'milksense' && (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-indigo-200">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10">
              <Cpu className="w-3.5 h-3.5 text-sky-300" />
              Multispectral AI
            </span>
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/25">
              Research
            </span>
          </div>
          <div className="rounded-xl bg-[#090b18]/80 border border-white/10 p-3 space-y-2">
            <div className="flex items-center gap-2 text-[10px] text-slate-300">
              <Activity className="w-4 h-4 text-sky-300" />
              <span>Spectral Signature &amp; ML Classification</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {['450nm', '550nm', '680nm', '850nm'].map((band, i) => (
                <div
                  key={band}
                  className="rounded-lg bg-white/5 border border-white/10 py-1.5 text-center"
                >
                  <p className="text-[10px] font-mono text-sky-300">{band}</p>
                  <div className="mx-auto mt-1 h-1 w-6 rounded-full bg-gradient-to-r from-violet-400 to-sky-400 opacity-80" style={{ opacity: 0.45 + i * 0.16 }} />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {type === 'ml-dashboard' && (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-blue-200">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10">
              <BarChart3 className="w-3.5 h-3.5 text-blue-300" />
              Streamlit ML Workbench
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/25">
              Joblib + SQLite
            </span>
          </div>
          <div className="rounded-xl bg-[#090b18]/80 border border-white/10 p-3 flex items-center justify-between text-[11px]">
            <div className="space-y-1">
              <p className="text-slate-200 font-medium">3 Real-World Datasets</p>
              <p className="text-[10px] text-slate-400">Employee Leave · Zomato · COVID-19</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-200 font-mono text-[10px]">
              Scikit-learn
            </span>
          </div>
        </>
      )}

      {type === 'real-estate' && (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-violet-200">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10">
              <Building2 className="w-3.5 h-3.5 text-violet-300" />
              Property &amp; Lead Hub
            </span>
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-200 border border-blue-400/25">
              Full-Stack
            </span>
          </div>
          <div className="rounded-xl bg-[#090b18]/80 border border-white/10 p-3 flex items-center justify-between text-[11px]">
            <div className="space-y-1">
              <p className="text-slate-200 font-medium">Listings &amp; Client Inquiries</p>
              <p className="text-[10px] text-slate-400">Structured Lead Generation Workflow</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 text-violet-200 font-mono text-[10px]">
              Deployable
            </span>
          </div>
        </>
      )}
    </div>
  );
}

