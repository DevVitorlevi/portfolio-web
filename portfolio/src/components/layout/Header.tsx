import { Menu, X } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { useActiveSection } from "@/hooks/useActiveSection";

const navLinks = [
  { label: "Sobre", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experiência", href: "#experience" },
  { label: "Projetos", href: "#projects" },
  { label: "Contato", href: "#contact" },
];

const sectionIds = navLinks.map((l) => l.href.slice(1));

const pad = (n: number) => String(n + 1).padStart(2, "0");

// "instant" é necessário: "auto" herdaria o scroll-behavior: smooth do CSS
const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";

export function Header() {
  const { ref: headerRef, scrolled } = useScrollProgress<HTMLElement>();
  const { isOpen, close, toggle, menuRef, triggerRef } = useMobileMenu();
  const active = useActiveSection(sectionIds);

  const goTo = (href: string) => {
    close();
    requestAnimationFrame(() => {
      document
        .querySelector(href)
        ?.scrollIntoView({ behavior: scrollBehavior() });
    });
  };

  const goTop = () => {
    close();
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 h-(--header-h) border-b transition-colors duration-300 ${
          scrolled
            ? "border-line bg-bg/80 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex h-full items-center justify-between">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              goTop();
            }}
            className="font-mono text-xl text-fg transition-opacity duration-200 hover:opacity-70"
            aria-label="Vitor Levi — voltar ao início"
          >
            {"<Vitor/>"}
          </a>

          <nav className="hidden lg:block" aria-label="Navegação principal">
            <ul className="flex items-center gap-10">
              {navLinks.map((link, index) => {
                const isActive = active === link.href.slice(1);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(link.href);
                      }}
                      aria-current={isActive ? "true" : undefined}
                      data-active={isActive ? "" : undefined}
                      className="nav-link"
                    >
                      <span className="nav-index" aria-hidden="true">
                        {pad(index)}
                      </span>
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={triggerRef}
            type="button"
            onClick={toggle}
            className="btn btn-ghost size-11 min-h-0! px-0! lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={20} />
          </button>
        </div>

        <div
          className="absolute -bottom-px left-0 h-px w-full origin-left bg-accent will-change-transform [transform:scaleX(var(--progress,0))]"
          aria-hidden="true"
        />
      </header>

      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden="true"
      />

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed right-0 top-0 z-60 flex h-full w-[min(20rem,85%)] flex-col border-l border-line bg-surface transition-transform duration-300 ease-(--ease-out) lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        inert={!isOpen}
      >
        <div className="flex h-(--header-h) items-center justify-end border-b border-line px-5">
          <button
            type="button"
            onClick={close}
            className="btn btn-ghost size-11 min-h-0! px-0!"
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-6" aria-label="Navegação mobile">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(link.href);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`mobile-nav-item${isOpen ? " animate" : ""} flex items-baseline gap-4 rounded-lg px-4 py-3.5 text-heading font-light transition-colors duration-200 hover:bg-raised ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                    style={{
                      animationDelay: isOpen ? `${index * 50 + 80}ms` : "0ms",
                    }}
                  >
                    <span
                      className={`font-mono text-micro ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                      aria-hidden="true"
                    >
                      {pad(index)}
                    </span>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
