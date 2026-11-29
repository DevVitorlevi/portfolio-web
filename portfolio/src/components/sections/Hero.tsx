import { useState, useEffect, useRef, type CSSProperties } from "react";
import Ferrofluid from "@/components/ui/Ferrofluid";
import Lanyard from "@/components/ui/Lanyard";
import Me from "@/assets/card-front.png";

const stagger = (i: number): CSSProperties => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ferrofluidPaused, setFerrofluidPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFerrofluidPaused(!entry.isIntersecting),
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-svh items-center overflow-hidden bg-bg"
      style={{ paddingTop: "var(--header-h)" }}
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Ferrofluid
          colors={["#440399", "#5f07a7", "#3e0580", "#7009b4", "#6b07bd"]}
          speed={0.3}
          scale={1.6}
          turbulence={1}
          fluidity={0.1}
          rimWidth={0.2}
          sharpness={3}
          shimmer={1.5}
          glow={2}
          flowDirection="down"
          opacity={0.85}
          paused={ferrofluidPaused}
        />
      </div>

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
        <div className="pointer-events-auto mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h1
            className="enter font-medium text-fg"
            style={{
              ...stagger(0),
              fontSize: "clamp(3.25rem, 7.5vw, 8rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
            }}
          >
            Vitor Levi
          </h1>

          <p className="enter mt-6 text-heading text-soft" style={stagger(1)}>
            Desenvolvedor Full Stack
          </p>

          <p
            className="enter mx-auto mt-4 max-w-136 text-lead text-muted lg:mx-0"
            style={stagger(2)}
          >
            Dois anos criando aplicações escaláveis, de organizações
            internacionais a sistemas governamentais, com foco em entregar
            resultado que dá para medir.
          </p>

          <div
            className="enter mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            style={stagger(3)}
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
