import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/constants/experience";
import type { ExperienceItem } from "@/types";

const typeLabels: Record<ExperienceItem["type"], string> = {
  work: "Trabalho",
  education: "Formação",
};

function ExperienceRow({ item }: { item: ExperienceItem }) {
  const isCurrent = item.period.includes("Presente");

  return (
    <div className="group grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-x-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-micro uppercase tracking-widest lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-4 lg:flex-col lg:justify-start lg:gap-3 lg:self-start">
        <p className="flex items-center gap-2 text-muted transition-colors duration-300 group-hover:text-fg">
          {isCurrent && (
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-accent"
            />
          )}
          {item.period}
        </p>
        <p className="text-muted">{typeLabels[item.type]}</p>
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
        <div className="flex flex-col gap-1">
          <h3 className="text-heading font-semibold text-fg">{item.title}</h3>
          <p className="text-body text-soft">{item.institution}</p>
        </div>

        {item.bullets.length > 0 && (
          <ul className="flex max-w-2xl flex-col gap-4">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-4 text-body text-muted">
                <span
                  aria-hidden="true"
                  className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-line-strong"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {item.stack.length > 0 && (
          <ul
            aria-label={`Tecnologias: ${item.title}`}
            className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-micro text-soft"
          >
            {item.stack.map((tech) => (
              <li
                key={tech}
                className="not-last:after:ml-3 not-last:after:text-line-strong not-last:after:content-['/']"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-20">
        <SectionHeading
          index="03"
          label="Experiência"
          align="start"
          light="Minha"
          strong="Jornada"
          description="Experiências profissionais e acadêmicas que moldaram minha trajetória."
        />

        <ol className="border-b border-line">
          {experiences.map((item) => (
            <li key={item.id}>
              <Reveal>
                <ExperienceRow item={item} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
