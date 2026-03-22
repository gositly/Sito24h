import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import CookiePolicyDialog from "./CookiePolicyDialog";
import mastercardLogo from "@/assets/mastercard.png";
import visaLogo from "@/assets/visa.png";
import amexLogo from "@/assets/amex.png";
import applePayLogo from "@/assets/apple-pay.png";
import googlePayLogo from "@/assets/google-pay.png";

// Configurazione testi modificabili
const footerContent = {
  companyName: "Sito24h",
  poweredBy: "Sito24h powered by MS HOLDING SRLS",
  legalInfo: "© 2025 MS HOLDING SRLS | All Right Reserved. C.F. e P.IVA 17947571000 Sede Legale: Via Giacomo Peroni 130, Roma Rm 00131",
  email: "info@sito24h.com",
  description: "Il tuo sito web pronto in 24 ore. Design professionale, veloce e garantito.",
  copyright: `© ${new Date().getFullYear()} Sito24h. Tutti i diritti riservati.`,
  socialLinks: {
    instagram: "https://www.instagram.com/sito.24h?igsh=aGZxMms5YTdpeml2",
    facebook: "https://www.facebook.com/share/1C2PP84JdT/?mibextid=wwXIfr"
  }
};

const Footer = () => {
  return (
    <footer id="footer" className="bg-navy py-12 md:py-16 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Main Content */}
        <div className="flex flex-col items-center text-center mb-10">
          {/* Logo */}
          <div className="mb-6 transition-transform duration-200 hover:scale-105">
            <img 
              alt={footerContent.companyName} 
              className="h-20 md:h-24 w-auto object-contain" 
              src="/lovable-uploads/7c784668-c692-43c2-bbd8-b0881a7aa668.jpg" 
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
            className="flex items-center gap-2 text-navy-foreground hover:text-primary transition-colors duration-200 text-base font-medium mb-6"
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
              className="w-12 h-12 rounded-full bg-navy-foreground/10 flex items-center justify-center hover:bg-primary transition-all duration-200 hover:scale-110 group" 
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-navy-foreground group-hover:text-primary-foreground" />
            </a>
            <a 
              href={footerContent.socialLinks.facebook} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-12 h-12 rounded-full bg-navy-foreground/10 flex items-center justify-center hover:bg-primary transition-all duration-200 hover:scale-110 group" 
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-navy-foreground group-hover:text-primary-foreground" />
            </a>
          </div>

          {/* Pagamenti sicuri */}
          <div className="mb-2">
            <Link
              to="/pagamenti"
              className="text-navy-foreground font-semibold hover:text-primary transition-colors duration-200 text-sm"
            >
              Pagamenti sicuri
            </Link>
          </div>
        </div>

        {/* Payment logos - full width white strip */}
        <div className="bg-white -mx-4 px-4 py-4 mb-10 mt-3" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', paddingLeft: 0, paddingRight: 0 }}>
          <div className="flex items-center justify-center gap-6">
            <img src={mastercardLogo} alt="Mastercard" className="h-8 w-auto object-contain" />
            <img src={visaLogo} alt="Visa" className="h-8 w-auto object-contain" />
            <img src={amexLogo} alt="American Express" className="h-8 w-auto object-contain" />
            <img src={applePayLogo} alt="Apple Pay" className="h-8 w-auto object-contain" />
            <img src={googlePayLogo} alt="Google Pay" className="h-8 w-auto object-contain" />
          </div>
        </div>

        <div className="flex flex-col items-center text-center">

          {/* Powered By */}
          <p className="text-navy-foreground/50 text-sm my-0 mb-[5px]">
            {footerContent.poweredBy}
          </p>
          <p className="text-navy-foreground/50 text-xs mt-2 my-[10px]">
            © 2025 MS HOLDING SRLS | All Right Reserved.
            <br />
            C.F. e P.IVA 17947571000 Sede Legale: Via Giacomo Peroni 130, Roma Rm 00131
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-navy-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-navy-foreground/50">
            <p>{footerContent.copyright}</p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="hover:text-navy-foreground transition-colors duration-200">
                Privacy Policy
              </Link>
              <CookiePolicyDialog>
                <button className="hover:text-navy-foreground transition-colors duration-200">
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
