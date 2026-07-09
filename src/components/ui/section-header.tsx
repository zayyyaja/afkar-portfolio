
export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col gap-4 md:max-w-none">
      <p data-reveal="ui" className="text-base md:text-lg lg:text-xl font-semibold text-muted-foreground">
        {eyebrow}
      </p>
      <h2 data-reveal="heading" className="text-[clamp(2.5rem,5vw,4.5rem)] font-sans font-semibold tracking-tighter text-foreground leading-[1.05]">
        {title}
      </h2>
      {description ? (
        <p data-reveal="paragraph" className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
