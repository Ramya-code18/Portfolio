import { useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  Building2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

const bugStages = ['Report', 'Triage', 'Assign', 'Develop', 'Test', 'Resolve', 'Close'];

const bugSamples = [
  {
    text: 'JWT token expires early on refresh endpoint (500 error)',
    severity: 'High',
    role: 'Backend Developer',
    duplicateRisk: 'Low (Unique)',
  },
  {
    text: 'Typo in footer copyright year on mobile screen',
    severity: 'Low',
    role: 'Frontend Developer',
    duplicateRisk: 'Medium (Similar UI ticket)',
  },
  {
    text: 'Database pool exhaustion during concurrent file upload',
    severity: 'Critical',
    role: 'Manager → Lead Dev',
    duplicateRisk: 'Low (Unique)',
  },
];

const spectralBands = [
  { band: '450nm (Blue)', signal: 72, note: 'Surface scattering & initial optical baseline' },
  { band: '550nm (Green)', signal: 86, note: 'Mid-spectrum reflectance sensitivity check' },
  { band: '680nm (Red)', signal: 64, note: 'Absorption feature extraction for ML vector' },
  { band: '850nm (NIR)', signal: 91, note: 'Near-infrared penetration & composition cue' },
];

const mlDatasets = [
  {
    id: 'leave',
    name: 'Employee Leave',
    rows: 'Attrition & Leave Patterns',
    steps: ['Missing value imputation', 'Categorical encoding', 'Classification model + Joblib export'],
  },
  {
    id: 'zomato',
    name: 'Zomato Dataset',
    rows: 'Restaurant Ratings & Costs',
    steps: ['Outlier & currency cleanup', 'Matplotlib trend plots', 'Rating prediction workflow'],
  },
  {
    id: 'covid',
    name: 'COVID-19 Dataset',
    rows: 'Time-Series & Case Metrics',
    steps: ['Date normalization', 'Trend visualization', 'SQLite persistence & interactive view'],
  },
];

export default function ProjectInteractiveDemo({ projectId }) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [stageIdx, setStageIdx] = useState(1);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [ecoMode, setEcoMode] = useState('insect');
  const [bandIdx, setBandIdx] = useState(1);
  const [datasetIdx, setDatasetIdx] = useState(0);
  const [leadStage, setLeadStage] = useState('New Inquiry');

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="rounded-2xl bg-[#060608] border border-red-500/25 p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-red-300">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Sandbox Preview
        </span>
        <span className="text-[11px] font-mono text-zinc-400">Click controls below</span>
      </div>

      {projectId === 'study-sphere' && (
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">Study Focus Timer</span>
              <span className="text-lg font-mono font-bold text-red-300">
                {mins}:{secs}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-600 hover:bg-red-500 text-white cursor-pointer"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Pause' : 'Start Focus'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(25 * 60);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="rounded-xl bg-gradient-to-br from-red-600/15 to-zinc-900 border border-red-500/30 p-3.5 text-left transition-all hover:border-red-400 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-red-300 mb-1.5">
              <span>AI FLASHCARD · {flipped ? 'ANSWER' : 'QUESTION'}</span>
              <span>Click to flip</span>
            </div>
            <p className="text-xs sm:text-sm text-white font-medium leading-snug">
              {flipped
                ? 'Active recall + spaced intervals strengthen long-term memory retention.'
                : 'Why does Study Sphere combine timers, streaks & flashcards?'}
            </p>
          </button>
        </div>
      )}

      {projectId === 'bugflow' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {bugStages.map((stage, i) => (
              <button
                key={stage}
                type="button"
                onClick={() => setStageIdx(i)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                  i === stageIdx
                    ? 'bg-red-600 text-white shadow'
                    : i < stageIdx
                    ? 'bg-red-500/20 text-red-200 border border-red-400/30'
                    : 'bg-white/5 text-zinc-400 border border-white/10'
                }`}
              >
                {i + 1}. {stage}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-zinc-400">Sample Bug Triage Simulation:</span>
              <div className="flex gap-1.5">
                {bugSamples.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSampleIdx(idx)}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                      sampleIdx === idx
                        ? 'bg-red-500/30 text-red-200 border border-red-400/45'
                        : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    Ticket #{idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white font-medium">
              &ldquo;{bugSamples[sampleIdx].text}&rdquo;
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-200 border border-red-400/30">
                Severity: {bugSamples[sampleIdx].severity}
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-zinc-200 border border-white/15">
                Route: {bugSamples[sampleIdx].role}
              </span>
              <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-200 border border-rose-400/25">
                NLP Dup Check: {bugSamples[sampleIdx].duplicateRisk}
              </span>
            </div>
          </div>
        </div>
      )}

      {projectId === 'ecoear' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            {[
              { id: 'ambient', label: 'Quiet Field Baseline' },
              { id: 'insect', label: 'Insect Activity Pattern' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setEcoMode(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  ecoMode === m.id
                    ? 'bg-red-600/30 text-red-200 border border-red-400/45'
                    : 'bg-white/5 text-zinc-400 border border-white/10'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex items-center justify-between gap-4">
            <div className="flex items-end gap-1.5 h-12 flex-1">
              {(ecoMode === 'insect'
                ? [42, 85, 64, 95, 58, 88, 76, 92, 60, 82, 54, 70]
                : [18, 22, 16, 24, 19, 21, 15, 20, 17, 23, 18, 16]
              ).map((val, i) => (
                <div
                  key={i}
                  style={{ height: `${val}%` }}
                  className={`flex-1 rounded-full transition-all duration-300 ${
                    ecoMode === 'insect'
                      ? 'bg-gradient-to-t from-red-600 to-rose-300'
                      : 'bg-zinc-600/60'
                  }`}
                />
              ))}
            </div>
            <div className="text-right">
              <p className="text-xs font-mono text-red-300">
                {ecoMode === 'insect' ? 'Pattern Flagged' : 'Normal Ambient'}
              </p>
              <p className="text-[11px] text-zinc-400">Conceptual AI Sensing</p>
            </div>
          </div>
        </div>
      )}

      {projectId === 'milksense' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {spectralBands.map((b, i) => (
              <button
                key={b.band}
                type="button"
                onClick={() => setBandIdx(i)}
                className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                  bandIdx === i
                    ? 'bg-red-600/25 border-red-400/50 text-white'
                    : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <p className="text-[11px] font-mono text-red-300">{b.band}</p>
                <p className="text-xs font-semibold mt-0.5">{b.signal}% rel.</p>
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center gap-2.5 text-xs text-zinc-300">
            <Activity className="w-4 h-4 text-red-400 shrink-0" />
            <span>
              <strong className="text-white">{spectralBands[bandIdx].band}:</strong>{' '}
              {spectralBands[bandIdx].note}
            </span>
          </div>
        </div>
      )}

      {projectId === 'ml-dashboard' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {mlDatasets.map((ds, i) => (
              <button
                key={ds.id}
                type="button"
                onClick={() => setDatasetIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  datasetIdx === i
                    ? 'bg-red-600 text-white'
                    : 'bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10'
                }`}
              >
                {ds.name}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white inline-flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-red-400" />
                {mlDatasets[datasetIdx].rows}
              </span>
              <span className="font-mono text-[11px] text-rose-300">Streamlit + Joblib</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {mlDatasets[datasetIdx].steps.map((st, idx) => (
                <span
                  key={st}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-zinc-300"
                >
                  {idx + 1}. {st}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {projectId === 'real-estate-leads' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {['New Inquiry', 'Qualified Lead', 'Site Visit Scheduled'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setLeadStage(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  leadStage === st
                    ? 'bg-red-600 text-white'
                    : 'bg-white/5 text-zinc-300 border border-white/10'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 text-zinc-200">
              <Building2 className="w-4 h-4 text-red-400" />
              Active Pipeline Stage: <strong className="text-white">{leadStage}</strong>
            </span>
            <span className="font-mono text-[11px] text-rose-300">Organized Lead Flow</span>
          </div>
        </div>
      )}
    </div>
  );
}
