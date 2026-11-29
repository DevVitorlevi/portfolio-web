import type { ReactNode } from "react";
import { FormMessage } from "@/components/ui/FormMessage";

interface ControlProps {
  id: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: (control: ControlProps) => ReactNode;
}

const controlClass =
  "w-full rounded-none border-b border-line-strong bg-transparent py-3 text-body text-fg outline-hidden transition-[border-color,box-shadow] duration-300 placeholder:text-muted aria-invalid:border-danger focus:border-accent focus:shadow-[0_1px_0_0_var(--color-accent)]";

export function FormField({
  id,
  label,
  required = false,
  error,
  children,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="group flex flex-col">
      <label
        htmlFor={id}
        className="font-mono text-micro uppercase tracking-widest text-muted transition-colors duration-300 group-focus-within:text-accent"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children({
        id,
        className: controlClass,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      <FormMessage id={errorId} message={error} />
    </div>
  );
}
