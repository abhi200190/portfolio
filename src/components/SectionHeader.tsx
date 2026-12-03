interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <div className="section-eyebrow">
        <span className="h-px w-8 bg-brand-400/60" aria-hidden="true" />
        <span>{eyebrow}</span>
        <span className="h-px w-8 bg-brand-400/60" aria-hidden="true" />
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}
