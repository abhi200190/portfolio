import { Award, CalendarDays, MapPin } from 'lucide-react';
import { education } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="EDUCATION"
            title="Academic Background"
            subtitle="A consistent track record across secondary and higher education."
          />
        </Reveal>

        <div className="relative space-y-6">
          <div
            className="hidden sm:block absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-brand-400/60 via-brand-400/20 to-transparent"
            aria-hidden="true"
          />

          {education.map((item, idx) => (
            <Reveal key={item.level} delayMs={idx * 70}>
              <div className="relative flex gap-5 sm:gap-7">
                <div
                  className="hidden sm:flex relative z-10 h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-900 border border-brand-400/30 text-lg shadow-lg shadow-brand-500/10"
                  aria-hidden="true"
                >
                  {item.emoji}
                </div>

                <div className="flex-1 glass glass-hover rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.level}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-brand-400">
                      {item.institution}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-brand-400" />
                        <span>{item.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-accent-400" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full border border-accent-400/35 bg-accent-500/10 px-3.5 py-1.5 text-xs font-semibold text-accent-300 shrink-0">
                    <Award className="h-3.5 w-3.5" />
                    <span>{item.score}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
