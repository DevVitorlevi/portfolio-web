import type { ReactNode, RefObject } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { experiences } from "@/constants/experience";
import type { ExperienceItem } from "@/types";
function Timeline({
  children,
  lineClassName,
  className,
}: {
  children: ReactNode;
  lineClassName: string;
  className: string;
}) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });

  return (
    <div ref={ref as RefObject<HTMLDivElement>} className={className}>
      <div
        aria-hidden="true"
        className={`absolute top-0 bottom-0 w-px origin-top bg-line-strong ${lineClassName}`}
        style={{
          transform: `scaleY(${isVisible ? 1 : 0})`,
          transition: "transform 1800ms var(--ease-in-out)",
        }}
      />
      {children}
    </div>
  );
}

function ItemCard({ item }: { item: ExperienceItem }) {
  return (
    <div className="card card-interactive flex flex-col gap-3 px-5 py-6">
      <span className="text-small text-muted">{item.period}</span>

      <h3 className="text-body font-semibold leading-snug text-fg">
        {item.title}
      </h3>

      <p className="text-small text-soft">{item.institution}</p>

      {item.bullets.length > 0 && (
        <ul className="mt-1 flex flex-col gap-2.5">
          {item.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-small leading-relaxed text-muted"
            >
              <span
                className="mt-[0.6em] size-1 shrink-0 rounded-full bg-line-strong"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {item.stack.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-raised px-2 py-1 text-[11px] leading-none text-muted transition-[border-color,color] duration-200 hover:border-muted hover:text-fg"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function TimelineNode({
  type,
  size,
}: {
  type: ExperienceItem["type"];
  size: "md" | "sm";
}) {
  const Icon = type === "work" ? Briefcase : GraduationCap;
  return (
    <div
      className={`relative z-10 grid shrink-0 place-items-center rounded-full border border-line-strong bg-bg text-muted ${
        size === "md" ? "size-9" : "size-8"
      }`}
    >
      <Icon size={size === "md" ? 14 : 12} />
    </div>
  );
}

function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: ExperienceItem;
  index: number;
  isLast: boolean;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`grid grid-cols-[1fr_2.25rem_1fr] items-start gap-x-8 ${
        isLast ? "" : "mb-12"
      }`}
    >
      <div>
        {isLeft && (
          <Reveal direction="left" distance={40} duration={800}>
            <ItemCard item={item} />
          </Reveal>
        )}
      </div>

      <div className="pt-4">
        <Reveal direction="none" delay={150} duration={700}>
          <TimelineNode type={item.type} size="md" />
        </Reveal>
      </div>

      <div>
        {!isLeft && (
          <Reveal direction="right" distance={40} duration={800}>
            <ItemCard item={item} />
          </Reveal>
        )}
      </div>
    </div>
  );
}

function MobileTimelineItem({ item }: { item: ExperienceItem }) {
  return (
    <div className="mb-6 flex items-start gap-4 last:mb-0">
      <Reveal direction="none" duration={700}>
        <TimelineNode type={item.type} size="sm" />
      </Reveal>

      <div className="min-w-0 flex-1">
        <Reveal direction="right" distance={20} duration={700}>
          <ItemCard item={item} />
        </Reveal>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-20">
        <SectionHeading
          light="Minha"
          strong="Jornada"
          description="Experiências profissionais e acadêmicas que moldaram minha trajetória."
        />

        <Timeline
          className="relative hidden md:block"
          lineClassName="left-1/2 -translate-x-1/2"
        >
          {experiences.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </Timeline>

        {/* mobile */}
        <Timeline
          className="relative flex flex-col md:hidden"
          lineClassName="left-4"
        >
          {experiences.map((item) => (
            <MobileTimelineItem key={item.id} item={item} />
          ))}
        </Timeline>
      </div>
    </section>
  );
}
