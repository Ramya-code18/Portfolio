import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Sparkles } from 'lucide-react';
import { additionalProjects, featuredProjects } from '../data/portfolioData';
import Reveal from './Reveal';

const statusBadgeStyles = {
  crimson: 'bg-red-600/25 text-red-200 border-red-500/40',
  scarlet: 'bg-red-500/20 text-rose-200 border-red-400/35',
  rose: 'bg-rose-600/25 text-rose-200 border-rose-500/40',
};

const filterTabs = [
  { id: 'all', label: 'All Featured (4)' },
  { id: 'fullstack', label: 'Full-Stack & Backend' },
  { id: 'ai', label: 'AI / ML & Research' },
];

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'fullstack') {
    return project.id === 'study-sphere' || project.id === 'bugflow';
  }
  if (filterId === 'ai') {
    return project.id === 'bugflow' || project.id === 'ecoear' || project.id === 'milksense';
  }
  return true;
}

function ProjectCard({ project, onOpenDetails }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <button
      type="button"
      onClick={() => onOpenDetails(project)}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="relative group w-full text-left flex flex-col rounded-3xl bg-[#0c0c10]/92 border border-white/10 hover:border-red-500/55 transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/40 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
      aria-label={`Open details for ${project.title}`}
    >
      {/* Interactive cursor spotlight inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(220, 38, 38, 0.16), transparent 65%)`,
        }}
      />

      {/* Project Cover Image */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#060608]">
        <img
          src={project.imagePath}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/25 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-mono bg-black/65 backdrop-blur-md text-red-200 border border-white/15">
            {project.category}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md border ${
              statusBadgeStyles[project.statusTone] || statusBadgeStyles.crimson
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Minimal Title Footer — Details shown ONLY when clicked */}
      <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-red-300 transition-colors truncate">
            {project.title}
          </h3>
          <p className="text-sm text-rose-300/90 mt-0.5 truncate">{project.subtitle}</p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/5 group-hover:bg-gradient-to-r group-hover:from-red-600 group-hover:to-red-700 text-zinc-200 group-hover:text-white border border-white/10 group-hover:border-transparent transition-all shrink-0">
          View Details
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleFeatured = featuredProjects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Featured Projects */}
        <div>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-400 mb-2">
                  02 · Featured Projects
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Flagship builds across{' '}
                  <span className="bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
                    AI/ML &amp; Full-Stack
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 mt-2">
                  Click any project card to reveal its full details, contributions, and interactive
                  preview.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      activeFilter === tab.id
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md shadow-red-900/30'
                        : 'bg-white/5 text-zinc-300 hover:text-white border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-7">
            {visibleFeatured.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 70}>
                <ProjectCard project={project} onOpenDetails={onSelectProject} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Additional Projects Section */}
        <div>
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    More Applied Projects
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Additional data science and full-stack web builds
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-red-300 bg-red-500/10 border border-red-500/25 px-3 py-1.5 rounded-full self-start sm:self-auto">
                <Sparkles className="w-3.5 h-3.5" />
                Click any project image to open details
              </span>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-7">
            {additionalProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 80}>
                <ProjectCard project={project} onOpenDetails={onSelectProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
