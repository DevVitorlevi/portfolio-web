import type { CSSProperties, ReactNode, RefObject } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  distance?: number;
  duration?: number;
  className?: string;
}

const offset = (direction: Direction, d: number): string => {
  switch (direction) {
    case "up":
      return `translate3d(0, ${d}px, 0)`;
    case "down":
      return `translate3d(0, ${-d}px, 0)`;
    case "left":
      return `translate3d(${-d}px, 0, 0)`;
    case "right":
      return `translate3d(${d}px, 0, 0)`;
    default:
      return "translate3d(0, 0, 0)";
  }
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  distance = 28,
  duration = 900,
  className,
}: RevealProps) {
  const { ref, isVisible } = useIntersectionObserver({
    threshold: 0.15,
    rootMargin: "0px 0px -8% 0px",
  });

  const style: CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translate3d(0, 0, 0)" : offset(direction, distance),
    filter: isVisible ? "blur(0px)" : "blur(6px)",
    transition: `opacity ${duration}ms var(--ease-out) ${delay}ms, transform ${duration}ms var(--ease-out) ${delay}ms, filter ${duration * 0.8}ms var(--ease-out) ${delay}ms`,
    willChange: isVisible ? "auto" : "opacity, transform, filter",
  };

  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      className={className}
      style={style}
    >
      {children}
    </div>
  );
}
