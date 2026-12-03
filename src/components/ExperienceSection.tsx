import { Briefcase, CalendarDays, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="EXPERIENCE"
            title="Professional Journey"
            subtitle="Where I've applied AI engineering in real-world settings."
          />
        </Reveal>

        <div className="relative space-y-8">
          <div
            className="hidden sm:block absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-brand-400/60 via-brand-400/20 to-transparent"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <Reveal key={`${exp.role}-${exp.company}`} delayMs={idx * 80}>
              <div className="relative flex gap-5 sm:gap-7">
                <div className="hidden sm:flex relative z-10 h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-900 border border-brand-400/30 text-brand-400 shadow-lg shadow-brand-500/10">
                  <Briefcase className="h-5 w-5" />
                </div>

                <div className="flex-1 glass glass-hover rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-brand-400">{exp.company}</p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-brand-400" />
                        <span>{exp.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-accent-400" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
