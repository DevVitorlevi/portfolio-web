import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const infoItems = [
  { label: "Cargo", value: "Desenvolvedor Full Stack" },
  { label: "Curso", value: "Engenharia de Software" },
  { label: "Faculdade", value: "Universidade Federal do Ceará" },
];

const stack = [
  "TypeScript",
  "Node.js",
  "React",
  "Next.js",
  "PostgreSQL",
  "Docker",
];

export function About() {
  return (
    <section id="about" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-20">
        <SectionHeading
          light="Quem sou"
          strong="Eu?"
          description="Um Desenvolvedor Full Stack que transforma requisitos complexos em aplicações escaláveis, seguras e de alto impacto."
        />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-x-16">
          <div className="flex flex-col gap-6">
            <Reveal direction="left" delay={0}>
              <p className="text-lead text-soft">
                Sou{" "}
                <strong className="font-semibold text-fg">Vitor Levi</strong>,
                desenvolvedor Full Stack. Estou no primeiro semestre de
                Engenharia de Software na Universidade Federal do Ceará.
              </p>
            </Reveal>

            <Reveal direction="left" delay={120}>
              <p className="text-body text-muted">
                Já atuei em projetos para organizações internacionais e
                aplicações governamentais, sempre focado em soluções que geram
                impacto real e mensurável. Construo aplicações completas com{" "}
                {stack.map((tech, i) => (
                  <span key={tech}>
                    <strong className="font-medium text-soft">{tech}</strong>
                    {i < stack.length - 2
                      ? ", "
                      : i === stack.length - 2
                        ? " e "
                        : "."}
                  </span>
                ))}
              </p>
            </Reveal>

            <Reveal direction="left" delay={240}>
              <p className="text-body text-muted">
                Arquitetura limpa e código bem estruturado não são opcionais
                para mim, são o padrão. Priorizo performance, segurança e
                experiência do usuário em cada decisão técnica.
              </p>
            </Reveal>

            <Reveal direction="left" delay={360}>
              <p className="mt-4 text-heading text-fg">
                Sempre aprendendo, sempre construindo.
              </p>
            </Reveal>
          </div>

          <Reveal direction="right" delay={200}>
            <dl className="card overflow-hidden">
              {infoItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col gap-1 px-6 py-5 transition-colors duration-300 hover:bg-raised sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                    index < infoItems.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="text-small text-muted">{item.label}</dt>
                  <dd className="text-body font-medium text-fg sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
