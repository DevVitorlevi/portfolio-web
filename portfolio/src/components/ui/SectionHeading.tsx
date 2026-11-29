import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  light: string;
  strong: string;
  description?: string;
  index?: string;
  label?: string;
  align?: "center" | "start";
}

export function SectionHeading({
  light,
  strong,
  description,
  index,
  label,
  align = "center",
}: SectionHeadingProps) {
  const isStart = align === "start";

  return (
    <div
      className={
        isStart
          ? "flex flex-col gap-8 border-t border-line pt-6"
          : "flex flex-col items-center gap-6 text-center"
      }
    >
      {label && (
        <Reveal>
          <p className="font-mono text-micro uppercase tracking-widest text-muted">
            {index && (
              <>
                <span className="text-accent">{index}</span>
                {" — "}
              </>
            )}
            {label}
          </p>
        </Reveal>
      )}

      <div
        className={
          isStart
            ? "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
            : "flex flex-col items-center gap-6"
        }
      >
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
            <p
              className={`text-body text-muted ${
                isStart ? "max-w-sm" : "max-w-lg"
              }`}
            >
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
