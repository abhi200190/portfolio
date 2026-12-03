import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  const contactItems = [
    {
      label: 'EMAIL',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: 'PHONE',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      icon: Phone,
    },
    {
      label: 'LOCATION',
      value: profile.locationFull,
      icon: MapPin,
    },
    {
      label: 'LINKEDIN',
      value: profile.linkedinHandle,
      href: profile.linkedinUrl,
      external: true,
      icon: Linkedin,
    },
    {
      label: 'GITHUB',
      value: profile.githubHandle,
      href: profile.githubUrl,
      external: true,
      icon: Github,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="CONTACT"
            title="Let's Work Together"
            subtitle="Open to AI engineering roles, internships, and collaborations. Reach out — I respond promptly."
          />
        </Reveal>

        <Reveal delayMs={80}>
          <div className="relative overflow-hidden glass rounded-2xl p-6 sm:p-8 border-white/10">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-500/15 blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative grid gap-5 sm:grid-cols-2">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex items-center gap-4 rounded-xl bg-white/[0.02] border border-white/[0.06] p-4 transition hover:bg-white/[0.04] hover:border-brand-400/30">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 border border-brand-400/20 text-brand-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                    >
                      {inner}
                    </a>
                  );
                }

                return <div key={item.label}>{inner}</div>;
              })}
            </div>

            <div className="relative mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] pt-6">
              <p className="text-sm text-slate-400">
                Prefer email? Drop a message and I&apos;ll get back to you.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition hover:bg-brand-400"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
