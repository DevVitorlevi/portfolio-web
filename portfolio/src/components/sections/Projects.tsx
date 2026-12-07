import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/constants/projects";
import type { Project } from "@/types";
import GithubIcon from "@/assets/github.png";

const iconName = (url: string) => new URL(url).searchParams.get("i") ?? "";

function ProjectMedia({ project }: { project: Project }) {
  return project.image ? (
    <>
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="block h-auto w-full transition-transform duration-500 ease-(--ease-out) group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px bg-linear-to-t from-bg/80 via-bg/25 to-transparent transition-opacity duration-500 ease-(--ease-out) group-hover:opacity-0 group-focus-visible:opacity-0"
      />
    </>
  ) : (
    <span className="flex aspect-2/1 items-center justify-center font-mono text-micro uppercase tracking-widest text-muted">
      {project.title}
    </span>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const frame =
    "group relative isolate block self-start transform-gpu overflow-hidden rounded-(--radius-card) border border-line bg-surface lg:col-span-7";

  return (
    <article className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:items-start lg:gap-x-12">
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className={frame}
        >
          <ProjectMedia project={project} />
        </a>
      ) : (
        <div aria-hidden="true" className={frame}>
          <ProjectMedia project={project} />
        </div>
      )}

      <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
        <h3 className="text-heading font-semibold text-fg">{project.title}</h3>
        <p className="max-w-2xl text-body text-muted">{project.description}</p>

        <ul
          aria-label={`Tecnologias: ${project.title}`}
          className="flex flex-wrap items-center gap-3"
        >
          {project.stack.map((tech) => (
            <li key={tech.icon}>
              <img
                src={tech.icon}
                alt={iconName(tech.icon)}
                width={20}
                height={20}
                loading="lazy"
                className="size-8 object-contain"
              />
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visite ${project.title} (abre em nova aba)`}
              className="btn btn-primary"
            >
              Visite
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub do ${project.title} (abre em nova aba)`}
              className="btn btn-ghost"
            >
              <img
                src={GithubIcon}
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                className="size-4"
              />
              GitHub
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-20">
        <SectionHeading
          index="04"
          label="Projetos"
          align="start"
          light="Meus"
          strong="Projetos"
        />

        <ul className="border-b border-line">
          {projects.map((project) => (
            <li key={project.id}>
              <Reveal>
                <ProjectRow project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
