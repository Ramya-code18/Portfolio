import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import ProjectInteractiveDemo from './ProjectInteractiveDemo';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c0c10] border border-red-500/25 p-6 sm:p-8 shadow-2xl shadow-red-950/50 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Close project details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-red-600/20 text-red-200 border border-red-500/30">
              {project.category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 text-zinc-200 border border-white/15">
              {project.status}
            </span>
          </div>
          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-red-300 font-medium">{project.subtitle}</p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060608] h-52 sm:h-60">
          <img
            src={project.imagePath}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
          />
        </div>

        <ProjectInteractiveDemo projectId={project.id} />

        <div className="space-y-2">
          <h4 className="text-sm font-mono uppercase tracking-wider text-zinc-400">Overview</h4>
          <p className="text-zinc-200 text-sm sm:text-base leading-relaxed">{project.summary}</p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-red-400" />
            Key Contributions &amp; Highlights
          </h4>
          <ul className="space-y-2.5">
            {project.contributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm font-mono uppercase tracking-wider text-zinc-400">
            Technologies &amp; Focus
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-colors"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </a>
          ) : (
            <span className="text-xs font-mono text-zinc-400">
              Private / Academic Project
            </span>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-red-600 to-red-700 text-white"
            >
              <ExternalLink className="w-4 h-4" />
              Open Live Demo
            </a>
          ) : (
            <span className="text-xs text-zinc-400">
              Add a live URL anytime in{' '}
              <code className="text-red-300 font-mono">portfolioData.js</code>.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
