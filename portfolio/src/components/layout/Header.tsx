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

export function Header() {
  const progress = useScrollProgress();
  const { isOpen, close, toggle } = useMobileMenu();
  const active = useActiveSection(sectionIds);

  const scrolled = progress > 0.5;

  const goTo = (href: string) => {
    close();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const goTop = () => {
    close();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
          scrolled
            ? "border-line bg-bg/80"
            : "border-transparent bg-transparent"
        }`}
        style={{ height: "var(--header-h)" }}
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
            <ul className="flex items-center gap-9">
              {navLinks.map((link) => {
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
                      className={`link text-xl ${
                        isActive ? "text-fg" : "text-muted"
                      }`}
                      style={
                        isActive ? { backgroundSize: "100% 1px" } : undefined
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={toggle}
            className="btn btn-ghost size-11 min-h-0! px-0! lg:hidden"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div
          className="absolute -bottom-px left-0 h-px w-full origin-left bg-fg/70"
          style={{ transform: `scaleX(${progress / 100})` }}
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
        id="mobile-menu"
        className="fixed right-0 top-0 z-60 flex h-full w-[min(20rem,85%)] flex-col border-l border-line bg-surface transition-transform duration-300 lg:hidden"
        style={{
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transitionTimingFunction: "var(--ease-out)",
        }}
        inert={!isOpen}
      >
        <div
          className="flex items-center justify-end border-b border-line px-5"
          style={{ height: "var(--header-h)" }}
        >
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
                    className={`mobile-nav-item${isOpen ? " animate" : ""} block rounded-lg px-4 py-3.5 text-heading transition-colors duration-200 hover:bg-raised ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                    style={{
                      animationDelay: isOpen ? `${index * 50 + 80}ms` : "0ms",
                    }}
                  >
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
