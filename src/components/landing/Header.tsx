import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-sito24h.png";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [{
    label: "Chi siamo",
    href: "#chi-siamo"
  }, {
    label: "Come funziona",
    href: "#come-funziona"
  }, {
    label: "Vantaggi",
    href: "#vantaggi"
  }, {
    label: "Pricing",
    href: "#pricing"
  }, {
    label: "Contatti",
    href: "#footer"
  }];
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
    setIsMenuOpen(false);
  };
  return <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="items-center justify-between h-16 md:h-20 border-primary-foreground px-0 pl-0 mx-0 flex flex-row gap-0 border-0 bg-secondary">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="rounded-lg p-1.5 shadow-sm bg-primary-foreground">
              <img alt="Sito24H" className="h-10 md:h-12 w-auto object-contain" src="/lovable-uploads/49a9b9f6-b7da-4f0b-a3e3-17cd2011172e.jpg" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-foreground">Sito24H</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => <button key={link.href} onClick={() => scrollToSection(link.href)} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
                {link.label}
              </button>)}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button onClick={() => scrollToSection("#form")} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 text-base font-semibold border-2 border-primary-foreground/20 shadow-glow transition-all hover:scale-105">
              Richiedi informazioni
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <nav className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map(link => <button key={link.href} onClick={() => scrollToSection(link.href)} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium text-left py-2">
                  {link.label}
                </button>)}
              <Button onClick={() => scrollToSection("#form")} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full mt-2 border-2 border-primary-foreground/20 font-semibold">
                Richiedi informazioni
              </Button>
            </div>
          </nav>}
      </div>
    </header>;
};
export default Header;