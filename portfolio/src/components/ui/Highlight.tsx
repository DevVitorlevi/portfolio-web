import type { ReactNode, RefObject } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

interface HighlightProps {
  children: ReactNode;
  delay?: number;
}

export function Highlight({ children, delay = 0 }: HighlightProps) {
  const { ref, isVisible } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "0px 0px -10% 0px",
  });

  return (
    <mark
      ref={ref as RefObject<HTMLElement>}
      data-on={isVisible}
      className="mark"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </mark>
  );
}
