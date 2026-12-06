import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";
import logo from "@/assets/logo-header-scritta.webp";
import logoSmall from "@/assets/logo-header-scritta-330.webp";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  const navLinks = [
    { label: "Come funziona", href: "#come-funziona" },
    { label: "Progetti", href: "#progetti" },
    { label: "Dicono di noi", href: "#recensioni" },
    { label: "Piani", href: "#pricing" },
  ];

  const scrollToSection = (href: string) => {
    if (isHomePage) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/" + href);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/20" style={{ backgroundColor: 'hsl(var(--background))' }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18 md:h-24">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={() => { if (isHomePage) window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2" 
            style={{ backgroundColor: 'hsl(var(--background))' }}
          >
            <img 
              alt="Sito24h" 
              className="h-6 md:h-8 w-auto object-contain"
              src={logoSmall}
              srcSet={`${logoSmall} 330w, ${logo} 989w`}
              sizes="160px"
              width={989}
              height={211}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={isHomePage ? link.href : `/${link.href}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-foreground hover:text-accessible-link transition-colors duration-150 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("#contatti")}
              size="lg"
              variant="accessible"
              className="btn-shine px-6 py-3 text-base font-semibold border-2 border-primary-foreground/20 shadow-glow transition-all duration-150 hover:scale-105"
            >
              Ricevi la bozza gratuita
              <ArrowRight className="ml-1" />
            </Button>
          </div>

          {/* Mobile: CTA + Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              onClick={() => scrollToSection("#contatti")}
              size="sm"
              variant="accessible"
              className="text-xs font-semibold px-3 py-2"
            >
              Bozza gratuita
            </Button>
            <button
              className="p-2.5 -mr-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Chiudi il menu" : "Apri il menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-foreground" />
              ) : (
                <Menu className="h-6 w-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={isHomePage ? link.href : `/${link.href}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-foreground hover:text-accessible-link transition-colors duration-150 text-sm font-medium text-left py-2"
                >
                  {link.label}
                </a>
              ))}
              <Button
                onClick={() => scrollToSection("#contatti")}
                size="lg"
                variant="accessible"
                className="w-full mt-2 border-2 border-primary-foreground/20 font-semibold"
              >
                Ricevi la bozza gratuita
                <ArrowRight className="ml-1" />
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
