interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-4xl">
      <div className="mb-4 flex items-center gap-4">
        <span className="inline-flex rounded-full border border-[--border-strong] bg-[--panel-soft] px-3 py-1 text-[10px] uppercase tracking-[0.32em] text-[--accent-gold]">
          {eyebrow}
        </span>
        <span className="h-px flex-1 bg-[linear-gradient(90deg,var(--accent-gold),transparent)]" />
      </div>
      <h2 className="max-w-3xl text-4xl font-semibold leading-none tracking-[-0.04em] text-[--text-main] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-3xl text-sm leading-8 text-[--text-muted] sm:text-base">{description}</p>
    </div>
  );
}
