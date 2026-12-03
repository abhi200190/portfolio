import { Boxes, Cloud, Code2, Cpu, Database, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  code: Code2,
  boxes: Boxes,
  cpu: Cpu,
  wrench: Wrench,
  database: Database,
  cloud: Cloud,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="SKILLS"
            title="Technical Expertise"
            subtitle="A focused toolkit for building production AI applications."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon];
            const isBrand = category.accent === 'brand';
            return (
              <Reveal key={category.title} delayMs={idx * 60}>
                <div className="glass glass-hover rounded-2xl p-6 h-full">
                  <div className="flex items-center gap-3.5 mb-5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isBrand
                          ? 'bg-brand-500/15 text-brand-400 border-brand-400/20'
                          : 'bg-accent-500/15 text-accent-400 border-accent-400/20'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
