import type { ReactNode } from "react";
import { Code2, Settings2, Wrench, BookOpen } from "lucide-react";
import GlareHover from "@/components/ui/GlareHover";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skills } from "@/constants/skills";
import type { SkillCategory } from "@/types";

const categoryIcons: Record<string, ReactNode> = {
  frontend: <Code2 size={18} />,
  backend: <Settings2 size={18} />,
  tools: <Wrench size={18} />,
  methodologies: <BookOpen size={18} />,
};

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Ferramentas",
  methodologies: "Práticas e arquitetura",
};

function CategoryCard({
  category,
  blockIndex,
}: {
  category: SkillCategory;
  blockIndex: number;
}) {
  const label = categoryLabels[category.category] ?? category.label;
  const icon = categoryIcons[category.category];
  const isMethodologies = category.category === "methodologies";

  const base = blockIndex * 120 + 200;

  return (
    <Reveal delay={blockIndex * 120} className="h-full">
      <GlareHover
        width="100%"
        height="100%"
        background="var(--color-surface)"
        borderRadius="1rem"
        borderColor="var(--color-line)"
        glareColor="#ffffff"
        glareOpacity={0.05}
        glareSize={350}
        transitionDuration={700}
        className="cursor-default! transition-[translate] duration-300 hover:-translate-y-0.5"
      >
        <div className="flex h-full w-full flex-col gap-5 p-6">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <div className="flex size-9 items-center justify-center rounded-lg border border-line bg-raised text-muted">
              {icon}
            </div>
            <h3 className="text-body font-semibold text-fg">{label}</h3>
          </div>

          {!isMethodologies && (
            <div className="flex flex-wrap gap-3">
              {category.techs.map((tech, i) => (
                <Reveal
                  key={tech.name}
                  delay={base + i * 45}
                  distance={14}
                  duration={650}
                >
                  <div className="flex size-20 cursor-default flex-col items-center justify-center gap-2 rounded-xl border border-line-strong bg-raised/70 p-2 transition-[transform,border-color] duration-200 hover:scale-110 hover:border-muted">
                    <img
                      src={tech.icon}
                      alt=""
                      width={36}
                      height={36}
                      loading="lazy"
                      className="object-contain"
                    />
                    <span className="text-center text-[11px] font-medium leading-none text-soft">
                      {tech.name}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {isMethodologies && category.methodologies && (
            <div className="flex flex-wrap gap-2">
              {category.methodologies.map((method, i) => (
                <Reveal
                  key={method}
                  delay={base + i * 60}
                  distance={14}
                  duration={650}
                >
                  <span className="inline-block cursor-default rounded-lg border border-line-strong bg-raised/70 px-3.5 py-1.5 text-small text-muted transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-muted hover:text-fg">
                    {method}
                  </span>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </GlareHover>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-20">
        <SectionHeading
          light="Minha"
          strong="Stack"
          description="Ferramentas e tecnologias que uso no dia a dia para construir aplicações completas e escaláveis."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((category, index) => (
            <CategoryCard
              key={category.category}
              category={category}
              blockIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
