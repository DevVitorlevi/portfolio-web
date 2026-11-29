import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skills } from "@/constants/skills";
import type { SkillCategory } from "@/types";

function CategoryRow({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const isMethodologies = category.category === "methodologies";
  const items = category.methodologies ?? [];
  const count = isMethodologies ? items.length : category.techs.length;
  const headingId = `skills-${category.category}`;

  return (
    <Reveal delay={index * 100}>
      <div className="group grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="flex items-baseline justify-between lg:col-span-4 lg:flex-col lg:justify-start lg:gap-3">
          <h3
            id={headingId}
            className="font-mono text-micro uppercase tracking-widest text-muted transition-colors duration-300 group-hover:text-fg"
          >
            {category.label}
          </h3>
          <span
            aria-hidden="true"
            className="font-mono text-micro text-muted transition-colors duration-300 group-hover:text-accent"
          >
            {String(count).padStart(2, "0")}
          </span>
        </div>

        {isMethodologies ? (
          <ul
            aria-labelledby={headingId}
            className="flex flex-wrap gap-x-6 gap-y-3 lg:col-span-8"
          >
            {items.map((method) => (
              <li
                key={method}
                className="text-lead font-medium text-soft transition-colors duration-200 hover:text-fg not-last:after:ml-6 not-last:after:text-line-strong not-last:after:content-['/']"
              >
                {method}
              </li>
            ))}
          </ul>
        ) : (
          <ul
            aria-labelledby={headingId}
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-8 xl:grid-cols-4"
          >
            {category.techs.map((tech) => (
              <li
                key={tech.name}
                className="group/tech flex cursor-default items-center gap-3"
              >
                <img
                  src={tech.icon}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  className="size-10 shrink-0 object-contain transition-[translate] duration-300 group-hover/tech:-translate-y-0.5"
                />
                <span className="text-small text-soft transition-colors duration-200 group-hover/tech:text-fg">
                  {tech.name}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-20">
        <SectionHeading
          index="02"
          label="Skills"
          align="start"
          light="Minha"
          strong="Stack"
          description="Ferramentas e tecnologias que uso no dia a dia para construir aplicações completas e escaláveis."
        />

        <div className="border-b border-line">
          {skills.map((category, index) => (
            <CategoryRow
              key={category.category}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
