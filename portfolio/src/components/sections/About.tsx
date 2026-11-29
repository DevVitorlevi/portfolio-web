import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight } from "@/components/ui/Highlight";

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
      <div className="wrap-section flex flex-col gap-16 lg:gap-24">
        <SectionHeading
          index="01"
          label="Sobre"
          align="start"
          light="Quem sou"
          strong="Eu?"
        />

        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-x-16">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal delay={0}>
              <p className="text-body text-muted">
                Sou <Highlight delay={300}>Vitor Levi</Highlight>, desenvolvedor
                Full Stack. Estou no primeiro semestre de Engenharia de Software
                na Universidade Federal do Ceará.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-body text-muted">
                Já atuei em projetos para organizações internacionais e
                aplicações governamentais, sempre focado em soluções que geram
                impacto real e mensurável. Construo aplicações completas com{" "}
                {stack.map((tech, i) => (
                  <span key={tech}>
                    <Highlight delay={400 + i * 120}>{tech}</Highlight>
                    {i < stack.length - 2
                      ? ", "
                      : i === stack.length - 2
                        ? " e "
                        : "."}
                  </span>
                ))}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-body text-muted">
                Arquitetura limpa e código bem estruturado não são opcionais
                para mim, são o padrão. Priorizo performance, segurança e
                experiência do usuário em cada decisão técnica.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="lg:col-span-5">
            <dl className="border-t border-line">
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="group flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-mono text-micro uppercase tracking-widest text-muted transition-colors duration-300 group-hover:text-accent">
                    {item.label}
                  </dt>
                  <dd className="text-body font-medium text-fg sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="border-t border-line pt-10">
          <p
            className="font-extralight text-dim"
            style={{
              fontSize: "clamp(1.5rem, 0.5rem + 3.2vw, 3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.035em",
            }}
          >
            Sempre aprendendo,{" "}
            <span className="font-extrabold text-fg">sempre construindo.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
