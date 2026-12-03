import { ChevronDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-brand-500/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 right-1/4 h-80 w-80 rounded-full bg-accent-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full glass border-brand-400/30 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-brand-300">
              <span className="h-2 w-2 rounded-full bg-accent-400 shadow-[0_0_8px_#34d399]" />
              <span>{profile.status}</span>
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                {profile.firstName}{' '}
                <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
                  {profile.lastName}
                </span>
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-medium text-slate-300">
                {profile.role}
              </p>
            </div>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-400">
              {profile.heroBio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition hover:bg-brand-400"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl glass glass-hover px-5 py-3 text-sm font-semibold text-white"
              >
                <Mail className="h-4 w-4 text-brand-400" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-400">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-brand-300"
              >
                <Linkedin className="h-4 w-4 text-brand-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-brand-300"
              >
                <Github className="h-4 w-4 text-brand-400" />
                <span>GitHub</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent-400" />
                <span>{profile.locationShort}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-brand-500/25 via-brand-400/10 to-accent-400/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full p-1.5 bg-gradient-to-br from-brand-400/70 via-brand-500/25 to-accent-400/70 shadow-2xl shadow-brand-500/15">
                <div className="h-full w-full overflow-hidden rounded-full bg-ink-900/95 border border-white/10">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="absolute bottom-3 right-0 sm:right-2 inline-flex items-center gap-2 rounded-full glass border-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
                <span className="h-2 w-2 rounded-full bg-accent-400" />
                <span>{profile.badgeRole}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 lg:mt-16 flex justify-center">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 transition hover:text-brand-400"
        >
          <span>SCROLL</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
