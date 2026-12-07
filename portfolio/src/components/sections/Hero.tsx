import { useState, useEffect, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import Ferrofluid from "@/components/ui/Ferrofluid";
import { Marquee } from "@/components/ui/Marquee";
import { HERO_STATS } from "@/constants/hero";
import { skills } from "@/constants/skills";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

// Roxos do Ferrofluid: exclusivos do Hero (ver DESIGN.md). O WebGL exige hex.
const FERROFLUID_COLORS = [
  "#440399",
  "#5f07a7",
  "#3e0580",
  "#7009b4",
  "#6b07bd",
];

const stagger = (i: number): CSSProperties => ({ "--i": i }) as CSSProperties;

// Principais techs (mesmos ícones da seção Skills). A ordem da lista é a ordem na faixa.
const HERO_TECH_KEYS = [
  "typescript",
  "react",
  "next",
  "node",
  "postgres",
  "docker",
  "tailwind",
  "javascript",
];

const ALL_TECHS = skills.flatMap((c) => c.techs);

const HERO_TECHS = HERO_TECH_KEYS.flatMap((key) => {
  const tech = ALL_TECHS.find((t) => t.name.toLowerCase().includes(key));
  return tech ? [tech] : [];
});

export function Hero() {
  const { ref, isVisible } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: false,
  });

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col overflow-hidden bg-bg pt-(--header-h)"
    >
      <div className="hero-fade absolute inset-0 z-0" aria-hidden="true">
        <Ferrofluid
          colors={FERROFLUID_COLORS}
          speed={0.3}
          scale={1.6}
          turbulence={1}
          fluidity={0.1}
          rimWidth={0.2}
          sharpness={3}
          shimmer={1.5}
          glow={2}
          flowDirection="down"
          opacity={0.5}
          paused={!isVisible || reducedMotion}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 bg-linear-to-b from-transparent to-bg"
        aria-hidden="true"
      />

      <div className="wrap relative z-30 flex flex-1 items-center justify-center py-12">
        <div className="flex w-full flex-col items-center text-center">
          <p
            className="enter font-mono text-small uppercase tracking-widest text-soft"
            style={stagger(0)}
          >
            Desenvolvedor Full Stack · Include Jr.
          </p>

          <h1 id="hero-title" className="mt-5 text-display">
            <span className="line-mask">
              <span
                className="line-rise font-extralight text-dim"
                style={stagger(1)}
              >
                Vitor
              </span>
            </span>{" "}
            <span className="line-mask">
              <span
                className="line-rise font-extrabold text-fg"
                style={stagger(2)}
              >
                Levi
              </span>
            </span>
          </h1>

          <p
            className="enter mx-auto mt-8 max-w-2xl text-heading font-light text-soft"
            style={stagger(3)}
          >
            Construo APIs REST e aplicações web do levantamento de requisitos
            ao deploy, com Clean Architecture e testes automatizados, para
            entregar{" "}
            <span className="font-normal text-fg">
              resultado que dá para medir
            </span>
            .
          </p>

          <div
            className="enter mt-9 flex flex-wrap items-center justify-center gap-3"
            style={stagger(4)}
          >
            <a href="#projects" className="btn btn-primary">
              Ver projetos
            </a>
            <a href="#contact" className="btn btn-ghost">
              Entrar em contato
            </a>
          </div>

          <dl
            className="enter mt-12 grid w-full max-w-4xl grid-cols-2 border-y border-line sm:grid-cols-4 [&>div]:border-line [&>div:nth-child(even)]:border-l [&>div:nth-child(n+3)]:border-t sm:[&>div]:border-l sm:[&>div:first-child]:border-l-0 sm:[&>div:nth-child(n+3)]:border-t-0"
            style={stagger(5)}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-6 text-center">
                <dd className="text-title font-extrabold text-fg">
                  {stat.value}
                </dd>
                <dt className="mt-3 font-mono text-micro uppercase tracking-widest text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="wrap relative z-30 pb-8">
        <div
          className="enter flex flex-col items-center gap-4"
          style={stagger(6)}
        >
          <a
            href="#about"
            aria-label="Rolar para a seção Sobre"
            className="nudge inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowDown size={18} aria-hidden="true" />
          </a>

          <div className="w-full border-t border-line pt-5">
            <Marquee items={HERO_TECHS} label="Stack principal" />
          </div>
        </div>
      </div>
    </section>
  );
}
