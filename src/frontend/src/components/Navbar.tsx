import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { href } of NAV_LINKS) {
      const el = document.getElementById(href.replace("#", ""));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        data-ocid="navbar"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-card/95 backdrop-blur-xl border-b border-border shadow-elevated-md"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
              aria-label="TechCore home"
            >
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-md transition-shadow duration-300">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="1"
                    y="1"
                    width="6"
                    height="6"
                    rx="1"
                    fill="white"
                    opacity="0.9"
                  />
                  <rect
                    x="9"
                    y="1"
                    width="6"
                    height="6"
                    rx="1"
                    fill="white"
                    opacity="0.6"
                  />
                  <rect
                    x="1"
                    y="9"
                    width="6"
                    height="6"
                    rx="1"
                    fill="white"
                    opacity="0.6"
                  />
                  <rect
                    x="9"
                    y="9"
                    width="6"
                    height="6"
                    rx="1"
                    fill="white"
                    opacity="0.9"
                  />
                </svg>
              </div>
              <span className="font-display text-xl font-bold text-foreground tracking-tight">
                Tech<span className="gradient-text">Core</span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={href}
                  type="button"
                  onClick={() => scrollTo(href)}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-md transition-smooth relative",
                    activeSection === href.replace("#", "")
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                  {activeSection === href.replace("#", "") && (
                    <span className="absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full bg-accent animate-fade-in" />
                  )}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                data-ocid="nav-cta"
                type="button"
                onClick={() => scrollTo("#contact")}
                className="gradient-primary text-white border-0 shadow-glow-sm hover:shadow-glow-md transition-all duration-300 font-medium"
              >
                Get Started
              </Button>
            </div>

            {/* Hamburger */}
            <button
              type="button"
              data-ocid="nav-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              onKeyUp={(e) => {
                if (e.key === "Enter" || e.key === " ") setMenuOpen(!menuOpen);
              }}
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={cn(
                  "w-5 h-0.5 bg-foreground rounded-full transition-all duration-300",
                  menuOpen && "rotate-45 translate-y-2",
                )}
              />
              <span
                className={cn(
                  "w-5 h-0.5 bg-foreground rounded-full transition-all duration-300",
                  menuOpen && "opacity-0 scale-x-0",
                )}
              />
              <span
                className={cn(
                  "w-5 h-0.5 bg-foreground rounded-full transition-all duration-300",
                  menuOpen && "-rotate-45 -translate-y-2",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-300",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      >
        <div
          role="presentation"
          className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
          onKeyUp={(e) => {
            if (e.key === "Escape") setMenuOpen(false);
          }}
        />
        <nav
          className={cn(
            "absolute top-16 left-0 right-0 bg-card border-b border-border px-4 py-6 flex flex-col gap-1 transition-all duration-300",
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
          )}
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ label, href }, i) => (
            <button
              key={href}
              type="button"
              onClick={() => {
                scrollTo(href);
                setMenuOpen(false);
              }}
              style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
              className={cn(
                "w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-smooth",
                activeSection === href.replace("#", "")
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40",
              )}
            >
              {label}
            </button>
          ))}
          <div className="pt-4 border-t border-border mt-2">
            <Button
              data-ocid="nav-mobile-cta"
              type="button"
              onClick={() => {
                scrollTo("#contact");
                setMenuOpen(false);
              }}
              className="w-full gradient-primary text-white border-0 shadow-glow-sm font-medium"
            >
              Get Started
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
