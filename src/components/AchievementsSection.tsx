import { Dumbbell, Medal, Trophy } from 'lucide-react';
import { achievements } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  trophy: Trophy,
  medal: Medal,
  dumbbell: Dumbbell,
};

const toneStyles = {
  amber: 'bg-amber-500/15 text-amber-400 border-amber-400/25',
  brand: 'bg-brand-500/15 text-brand-400 border-brand-400/25',
  accent: 'bg-accent-500/15 text-accent-400 border-accent-400/25',
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="ACHIEVEMENTS"
            title="Milestones & Recognition"
            subtitle="Recognition across academics, competitions, and extracurriculars."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delayMs={idx * 70}>
                <article className="glass glass-hover rounded-2xl p-6 flex flex-col h-full">
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${toneStyles[item.tone]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-brand-400">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400 flex-1">
                    {item.description}
                  </p>
                  <p className="mt-5 text-xs font-medium text-slate-500">{item.date}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
