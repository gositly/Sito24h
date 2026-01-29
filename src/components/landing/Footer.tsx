import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-sito24h.png";
import CookiePolicyDialog from "./CookiePolicyDialog";

// Configurazione testi modificabili
const footerContent = {
  companyName: "Sito24H",
  poweredBy: "Sito24h powered by MS HOLDING SRLS",
  email: "info@sito24h.com",
  description: "Il tuo sito web pronto in 24 ore. Design professionale, veloce e garantito.",
  copyright: `© ${new Date().getFullYear()} Sito24H. Tutti i diritti riservati.`,
  socialLinks: {
    instagram: "https://instagram.com/sito24h",
    facebook: "https://facebook.com/sito24h",
  },
};

const Footer = () => {
  return (
    <footer id="footer" className="bg-navy py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Main Content */}
        <div className="flex flex-col items-center text-center mb-10">
          {/* Logo - Più visibile */}
          <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
            <img 
              src={logo} 
              alt={footerContent.companyName} 
              className="h-16 md:h-20 w-auto object-contain" 
            />
          </div>
          
          {/* Company Name */}
          <h3 className="text-2xl md:text-3xl font-bold text-navy-foreground mb-3">
            {footerContent.companyName}
          </h3>
          
          {/* Description */}
          <p className="text-navy-foreground/70 text-sm max-w-md mb-6">
            {footerContent.description}
          </p>

          {/* Email - Cliccabile */}
          <a
            href={`mailto:${footerContent.email}`}
            className="flex items-center gap-2 text-navy-foreground hover:text-primary transition-colors text-base font-medium mb-6"
          >
            <Mail className="w-5 h-5" />
            {footerContent.email}
          </a>

          {/* Social Icons */}
          <div className="flex gap-4 mb-8">
            <a
              href={footerContent.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-navy-foreground/10 flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110 group"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-navy-foreground group-hover:text-primary-foreground" />
            </a>
            <a
              href={footerContent.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-navy-foreground/10 flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110 group"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-navy-foreground group-hover:text-primary-foreground" />
            </a>
          </div>

          {/* Powered By */}
          <p className="text-navy-foreground/50 text-sm">
            {footerContent.poweredBy}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-navy-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-navy-foreground/50">
            <p>{footerContent.copyright}</p>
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
