import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  light: string;
  strong: string;
  description?: string;
}

export function SectionHeading({
  light,
  strong,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <Reveal>
        <h2
          className="font-light text-dim"
          style={{
            fontSize: "clamp(3rem, 1.5rem + 5.5vw, 6rem)",
            lineHeight: 1,
            letterSpacing: "-0.035em",
          }}
        >
          {light} <span className="font-extrabold text-fg">{strong}</span>
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={140}>
          <p className="max-w-lg text-body text-muted">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
