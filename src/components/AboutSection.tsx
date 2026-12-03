import { Brain, Code2, Layers, Zap } from 'lucide-react';
import { aboutHighlights, profile } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  brain: Brain,
  code: Code2,
  layers: Layers,
  zap: Zap,
};

const aboutTags = ['Open to Work', 'AI Research', 'LLM Engineering'];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader eyebrow="ABOUT ME" title="Building the Future with AI" />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5 text-sm sm:text-base leading-relaxed text-slate-400">
            <p>
              I am <strong className="font-semibold text-white">{profile.fullName}</strong>, an
              Artificial Intelligence Engineer with a{' '}
              <span className="font-medium text-brand-400">
                B.Tech in Computer Science Engineering
              </span>{' '}
              from Dr. A.P.J. Abdul Kalam Technical University, focused on building intelligent AI
              solutions for real-world problems.
            </p>
            <p>
              Through my internship at <strong className="font-semibold text-white">Infosys</strong>{' '}
              and independent engineering projects, I specialize in{' '}
              <span className="font-medium text-brand-400">multi-agent AI pipelines</span>,{' '}
              <span className="font-medium text-brand-400">
                Retrieval-Augmented Generation
              </span>
              , and conversational systems with memory, tool calling, and human-in-the-loop
              control.
            </p>
            <p>
              Using Python, LangGraph, LangChain, Streamlit, and modern LLM APIs, I enjoy turning
              complex workflows into reliable, autonomous applications.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {aboutTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full glass border-brand-400/20 px-3.5 py-1.5 text-xs font-medium text-brand-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
            {aboutHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.title} delayMs={idx * 75}>
                  <div className="glass glass-hover rounded-2xl p-5 h-full">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 border border-brand-400/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
