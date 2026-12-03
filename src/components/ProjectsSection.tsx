import { CalendarDays, CheckCircle2, Github, Lock } from 'lucide-react';
import { projects } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const techToneClass = {
  brand: 'border-brand-400/30 bg-brand-500/10 text-brand-300',
  accent: 'border-accent-400/30 bg-accent-500/10 text-accent-300',
  slate: 'border-white/10 bg-white/[0.04] text-slate-300',
};

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="PROJECTS"
            title="Featured Work"
            subtitle="A selection of AI systems I've designed and shipped."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.title} delayMs={idx * 70}>
              <article className="glass glass-hover rounded-2xl p-6 flex flex-col h-full">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 border border-brand-400/25 font-display text-sm font-bold text-brand-300">
                    {project.monogram}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <CalendarDays className="h-3.5 w-3.5 text-brand-400" />
                    <span>{project.period}</span>
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    KEY FEATURES
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    TECHNOLOGIES
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech.label}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${techToneClass[tech.tone]}`}
                      >
                        {tech.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-500/15 border border-brand-400/30 px-4 py-2 text-xs font-semibold text-brand-300 transition hover:bg-brand-500/25"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 px-4 py-2 text-xs font-medium text-slate-500">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Code on request</span>
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
