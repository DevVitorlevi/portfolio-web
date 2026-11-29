import { useState, useEffect, type CSSProperties } from "react";
import Ferrofluid from "@/components/ui/Ferrofluid";
import Lanyard from "@/components/ui/Lanyard";
import Me from "@/assets/card-front.png";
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
      className="relative flex min-h-svh items-center overflow-hidden bg-bg pt-(--header-h)"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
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

      <div className="pointer-events-auto absolute z-40 hidden lg:right-[-2%] lg:top-[-11%] lg:block lg:h-[80%] lg:w-[50%]">
        <Lanyard
          frontImage={Me}
          imageFit="cover"
          position={[0, -1, 30]}
          gravity={[0, -40, 0]}
          fov={9}
          transparent={true}
          lanyardWidth={2}
        />
      </div>

      <div className="wrap pointer-events-none relative z-30 py-16">
        <div className="pointer-events-auto max-lg:portrait:text-center">
          <h1 id="hero-title" className="enter text-display" style={stagger(0)}>
            <span className="font-extralight text-dim">Vitor</span>{" "}
            <span className="font-extrabold text-fg">Levi</span>
          </h1>

          <p
            className="enter mt-8 max-w-xl text-lead text-soft max-lg:portrait:mx-auto"
            style={stagger(1)}
          >
            Dois anos criando aplicações escaláveis, de organizações
            internacionais a sistemas governamentais, com foco em entregar
            resultado que dá para medir.
          </p>

          <div
            className="enter mt-10 flex flex-wrap items-center gap-3 max-lg:portrait:justify-center"
            style={stagger(2)}
          >
            <a href="#projects" className="btn btn-primary">
              Ver projetos
            </a>
            <a href="#contact" className="btn btn-ghost">
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
