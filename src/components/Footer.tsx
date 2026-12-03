import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-950/80 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-white">
              {profile.fullName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {profile.role} · {profile.locationShort}
            </p>
          </div>

          <nav className="flex flex-wrap gap-5 text-sm text-slate-400" aria-label="Footer">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-brand-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass glass-hover text-slate-300 hover:text-brand-400"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass glass-hover text-slate-300 hover:text-brand-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg glass glass-hover text-slate-300 hover:text-brand-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-brand-400"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
