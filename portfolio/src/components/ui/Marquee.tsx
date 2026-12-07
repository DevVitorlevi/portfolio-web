import type { CSSProperties } from "react";
import type { Skill } from "@/types";

interface MarqueeProps {
  items: readonly Skill[];
  label: string;
  /** Quantas vezes a lista se repete em cada grupo (cobre telas largas). */
  repeat?: number;
}

export function Marquee({ items, label, repeat = 4 }: MarqueeProps) {
  const total = items.length * repeat;

  // ~80px por ícone (32px + gap) a ~40px/s, então 2s por ícone.
  const style = {
    "--marquee-duration": `${Math.max(total * 2, 30)}s`,
  } as CSSProperties;

  return (
    <div className="marquee" role="group" aria-label={label} style={style}>
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <ul
            key={group}
            className="marquee-group"
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {Array.from({ length: repeat }).flatMap((_, r) =>
              items.map((tech) => (
                <li key={`${r}-${tech.name}`} className="shrink-0">
                  <img
                    src={tech.icon}
                    alt={group === 0 && r === 0 ? tech.name : ""}
                    title={tech.name}
                    width={32}
                    height={32}
                    decoding="async"
                    className="size-8 object-contain"
                  />
                </li>
              )),
            )}
          </ul>
        ))}
      </div>
    </div>
  );
}
