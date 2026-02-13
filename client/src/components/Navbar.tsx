/*
  DESIGN: Editorial Contemporâneo
  - Navbar fixa com backdrop-blur
  - Logo com Playfair Display
  - Links com Source Sans 3
  - CTA coral vibrante
*/
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { trackNavbarCTA } from "@/lib/analytics";

const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Pacotes", href: "#pacotes" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-cream/90 backdrop-blur-md shadow-sm border-b border-cream-dark"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between h-18 lg:h-20">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2"
        >
          <span className="font-display text-xl lg:text-2xl font-bold tracking-tight">
            <span className={cn(isScrolled ? "text-charcoal" : "text-white")}>Pedro</span>
            <span className="text-coral"> Tiago</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={cn(
                "font-body text-sm font-medium tracking-wide uppercase transition-colors duration-200 hover:text-coral",
                isScrolled ? "text-charcoal/70" : "text-white/80"
              )}
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => { trackNavbarCTA(); handleNavClick("#contato"); }}
            className="bg-coral hover:bg-coral-light text-white font-body font-semibold px-6 rounded-sm shadow-md hover:shadow-lg transition-all duration-300"
          >
            Solicitar Orçamento
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={cn(
            "lg:hidden p-2 transition-colors",
            isScrolled ? "text-charcoal" : "text-white"
          )}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 bg-cream/95 backdrop-blur-md",
          isMobileOpen ? "max-h-96 border-b border-cream-dark" : "max-h-0"
        )}
      >
        <div className="container py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-body text-sm font-medium text-charcoal/80 uppercase tracking-wide text-left py-2 hover:text-coral transition-colors"
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => { trackNavbarCTA(); handleNavClick("#contato"); }}
            className="bg-coral hover:bg-coral-light text-white font-body font-semibold rounded-sm mt-2 w-full"
          >
            Solicitar Orçamento
          </Button>
        </div>
      </div>
    </nav>
  );
}
