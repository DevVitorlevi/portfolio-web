import { useState } from "react";

interface FormMessageProps {
  id?: string;
  message?: string;
  tone?: "success" | "error";
}

export function FormMessage({ id, message, tone = "error" }: FormMessageProps) {
  const [last, setLast] = useState({ message, tone });

  if (message && (message !== last.message || tone !== last.tone)) {
    setLast({ message, tone });
  }

  const isOpen = Boolean(message);

  return (
    <>
      <span id={id} aria-live="polite" className="sr-only">
        {message}
      </span>
      <div
        aria-hidden="true"
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
          isOpen
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`flex items-center gap-2 pt-2 font-mono text-micro ${
              last.tone === "error" ? "text-danger" : "text-fg"
            }`}
          >
            {last.tone === "success" && (
              <span className="size-1.5 shrink-0 rounded-full bg-accent" />
            )}
            {last.message}
          </p>
        </div>
      </div>
    </>
  );
}
