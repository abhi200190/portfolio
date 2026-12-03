import { BadgeCheck } from 'lucide-react';
import { certifications } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="CERTIFICATIONS"
            title="Verified Credentials"
            subtitle="Industry-recognized certifications in AI, cloud, and full-stack development."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((cert, idx) => {
            const isBrand = cert.tone === 'brand';
            return (
              <Reveal key={cert.title} delayMs={idx * 65}>
                <article
                  className={`glass glass-hover rounded-2xl p-5 flex items-start gap-4 h-full ring-1 ring-inset ${
                    isBrand ? 'ring-brand-400/30' : 'ring-accent-400/30'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                      isBrand
                        ? 'bg-brand-500/15 text-brand-400 border-brand-400/25'
                        : 'bg-accent-500/15 text-accent-400 border-accent-400/25'
                    }`}
                  >
                    <BadgeCheck className="h-6 w-6" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-white">
                      {cert.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-medium ${
                        isBrand ? 'text-brand-400' : 'text-accent-400'
                      }`}
                    >
                      Issued by {cert.issuer}
                    </p>
                    <p
                      className={`mt-2 text-xs font-medium ${
                        isBrand ? 'text-brand-300/90' : 'text-accent-300/90'
                      }`}
                    >
                      {cert.completed}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
