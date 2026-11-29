import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { FormField } from "@/components/ui/FormField";
import { FormMessage } from "@/components/ui/FormMessage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactItems } from "@/constants/contact";
import { sendEmail } from "@/lib/emailjs";
import {
  contactSchema,
  type ContactFormData,
} from "@/lib/validations/contactSchema";

type Status = "idle" | "success" | "error";

const statusMessages: Record<Status, string | undefined> = {
  idle: undefined,
  success: "Mensagem enviada com sucesso!",
  error: "Erro ao enviar. Tente novamente.",
};

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("idle");
    try {
      await sendEmail(data);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-pad bg-bg">
      <div className="wrap-section flex flex-col gap-16 lg:gap-24">
        <SectionHeading
          index="05"
          label="Contato"
          align="start"
          light="Vamos"
          strong="Trabalhar Juntos"
        />

        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-x-16">
          <Reveal className="lg:col-span-5">
            <ul className="border-t border-line">
              {contactItems.map((item) => (
                <li key={item.label} className="border-b border-line">
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 py-5"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5 shrink-0 object-contain"
                    />
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="font-mono text-micro uppercase tracking-widest text-muted transition-colors duration-300 group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="break-words text-body text-fg">
                        {item.value}
                      </span>
                    </span>
                    {item.external && (
                      <span className="sr-only">(abre em nova aba)</span>
                    )}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form
              noValidate
              aria-label="Envie uma mensagem"
              onSubmit={handleSubmit(onSubmit)}
              onChange={() => setStatus("idle")}
              className="flex flex-col gap-8"
            >
              <div className="grid items-start gap-8 sm:grid-cols-2">
                <FormField
                  id="contact-name"
                  label="Nome completo"
                  required
                  error={errors.name?.message}
                >
                  {(control) => (
                    <input
                      {...control}
                      {...register("name")}
                      aria-required="true"
                      autoComplete="name"
                      placeholder="Seu nome"
                    />
                  )}
                </FormField>

                <FormField
                  id="contact-email"
                  label="Email"
                  required
                  error={errors.email?.message}
                >
                  {(control) => (
                    <input
                      {...control}
                      {...register("email")}
                      type="email"
                      aria-required="true"
                      autoComplete="email"
                      placeholder="voce@exemplo.com"
                    />
                  )}
                </FormField>
              </div>

              <FormField
                id="contact-subject"
                label="Assunto"
                error={errors.subject?.message}
              >
                {(control) => (
                  <input
                    {...control}
                    {...register("subject")}
                    placeholder="Colaboração em projeto..."
                  />
                )}
              </FormField>

              <FormField
                id="contact-message"
                label="Mensagem"
                required
                error={errors.message?.message}
              >
                {(control) => (
                  <textarea
                    {...control}
                    {...register("message")}
                    aria-required="true"
                    rows={5}
                    placeholder="Me conte sobre seu projeto..."
                    className={`${control.className} resize-y`}
                  />
                )}
              </FormField>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full disabled:transform-none disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </button>
                <FormMessage
                  message={statusMessages[status]}
                  tone={status === "success" ? "success" : "error"}
                />
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
