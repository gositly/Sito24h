import { Instagram, Facebook, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-sito24h.png";
import CookiePolicyDialog from "./CookiePolicyDialog";

const Footer = () => {
  return (
    <footer id="footer" className="bg-navy py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-lg p-1.5">
                <img src={logo} alt="Sito24H" className="h-10 w-auto object-contain" />
              </div>
              <span className="text-2xl font-bold text-navy-foreground">Sito24H</span>
            </div>
            <p className="text-navy-foreground/70 text-sm">
              Il tuo sito web pronto in 24 ore. Design professionale, veloce e garantito.
            </p>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="text-lg font-semibold text-navy-foreground mb-4">
              Contatti
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@sito24h.com"
                  className="flex items-center gap-2 text-navy-foreground/70 hover:text-navy-foreground transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  info@sito24h.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+390123456789"
                  className="flex items-center gap-2 text-navy-foreground/70 hover:text-navy-foreground transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  +39 012 345 6789
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold text-navy-foreground mb-4">
              Seguici
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/sito24h"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-navy-foreground/10 flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-navy-foreground group-hover:text-primary-foreground" />
              </a>
              <a
                href="https://facebook.com/sito24h"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-navy-foreground/10 flex items-center justify-center hover:bg-primary transition-colors group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-navy-foreground group-hover:text-primary-foreground" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-navy-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-navy-foreground/50">
            <p>© {new Date().getFullYear()} Sito24H. Tutti i diritti riservati.</p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="hover:text-navy-foreground transition-colors">
                Privacy Policy
              </Link>
              <CookiePolicyDialog>
                <button className="hover:text-navy-foreground transition-colors">
                  Cookie Policy
                </button>
              </CookiePolicyDialog>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
