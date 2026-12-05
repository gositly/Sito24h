import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, UserRound, X } from "lucide-react";

const AREA_CLIENTI_URL = "https://clienti.sito24h.com";
import logo from "@/assets/logo-header.webp.asset.json";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  const navLinks = [
    { label: "Come funziona", href: "#come-funziona" },
    { label: "Cosa include", href: "#cosa-include" },
    { label: "Domande frequenti", href: "#faq" },
    { label: "Inizia ora", href: "#contatti" },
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
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/20" style={{ backgroundColor: '#f8f8f8' }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18 md:h-24">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={() => { if (isHomePage) window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2" 
            style={{ backgroundColor: '#f8f8f8' }}
          >
            <img 
              alt="Sito24h" 
              className="h-14 md:h-16 w-auto object-contain" 
              src={logo.url}
              width={250}
              height={127} 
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

          {/* Area clienti + CTA Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button asChild variant="outline" size="lg" className="hidden lg:inline-flex px-5 text-base font-semibold">
              <a href={AREA_CLIENTI_URL} target="_blank" rel="noopener noreferrer">
                <UserRound className="mr-1" aria-hidden="true" />
                Area clienti
              </a>
            </Button>
            <Button
              onClick={() => scrollToSection("#contatti")}
              size="lg"
              variant="accessible"
              className="px-6 py-3 text-base font-semibold border-2 border-primary-foreground/20 shadow-glow transition-all duration-150 hover:scale-105"
            >
              Voglio il mio sito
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
              Inizia ora
            </Button>
            <button
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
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
                Voglio il mio sito
                <ArrowRight className="ml-1" />
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full font-semibold">
                <a href={AREA_CLIENTI_URL} target="_blank" rel="noopener noreferrer">
                  <UserRound className="mr-1" aria-hidden="true" />
                  Area clienti
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
