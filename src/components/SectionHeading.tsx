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
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[--text-main] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-[--text-muted] sm:text-base">{description}</p>
    </div>
  );
}
