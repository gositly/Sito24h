import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import footerLogo from "@/assets/logo-footer-scritta.webp";
import CookiePolicyDialog from "./CookiePolicyDialog";
import mastercardLogo from "@/assets/mastercard.webp.asset.json";
import visaLogo from "@/assets/visa.webp.asset.json";
import amexLogo from "@/assets/amex.webp.asset.json";
import applePayLogo from "@/assets/apple-pay.webp.asset.json";
import googlePayLogo from "@/assets/google-pay.webp.asset.json";

// Configurazione testi modificabili
const footerContent = {
  companyName: "Sito24h",
  poweredBy: "Sito24h powered by MS HOLDING SRLS",
  legalInfo: `© ${new Date().getFullYear()} MS HOLDING SRLS | All Right Reserved. C.F. e P.IVA 17947571000 Sede Legale: Via Giacomo Peroni 130, Roma Rm 00131`,
  email: "info@sito24h.com",
  description: "Il tuo sito web pronto in 24 ore. Design professionale, veloce e garantito.",
  copyright: `© ${new Date().getFullYear()} Sito24h. Tutti i diritti riservati.`,
  socialLinks: {
    instagram: "https://www.instagram.com/sito.24h/",
    facebook: "https://www.facebook.com/people/Sito-24h/61587591976121/"
  }
};

const Footer = ({ stickyCtaSpace = false }: { stickyCtaSpace?: boolean }) => {
  return (
    <footer id="footer" className={`bg-navy pt-6 ${stickyCtaSpace ? "pb-24" : "pb-6"} md:py-8 overflow-hidden`}>
      <div className="container mx-auto px-4">
        {/* Main Content */}
        <div className="flex flex-col items-center text-center mb-3">
          {/* Logo: solo scritta Sito24h */}
          <img
            alt={footerContent.companyName}
            src={footerLogo}
            width={330}
            height={71}
            loading="lazy"
            decoding="async"
            className="h-9 md:h-10 w-auto mb-4"
          />

          {/* Description */}
          <p className="text-navy-foreground/70 text-sm max-w-md mb-3">
            {footerContent.description}
          </p>

          {/* Email - Cliccabile */}
          <a 
            href={`mailto:${footerContent.email}`} 
            className="flex items-center gap-2 text-navy-foreground hover:text-primary transition-colors duration-200 text-base font-medium mb-3"
          >
            <Mail className="w-5 h-5" />
            {footerContent.email}
          </a>

          {/* Social Icons: colori originali */}
          <div className="flex gap-3 mb-4">
            <a
              href={footerContent.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110"
              style={{ background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" }}
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-white" />
            </a>
            <a
              href={footerContent.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110"
              style={{ backgroundColor: "#1877F2" }}
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 text-white" />
            </a>
          </div>

          {/* Pagamenti sicuri */}
          <div>
            <Link
              to="/pagamenti"
              className="text-navy-foreground font-semibold hover:text-primary transition-colors duration-200 text-sm"
            >
              Pagamenti sicuri
            </Link>
          </div>
        </div>

        {/* Loghi dei pagamenti: monocromatici, in palette con il blu */}
        <div className="flex flex-wrap items-center justify-center gap-5 md:gap-7 mb-6">
          {[
            { src: visaLogo.url, width: 144, alt: "Visa" },
            { src: mastercardLogo.url, width: 96, alt: "Mastercard" },
            { src: amexLogo.url, width: 171, alt: "American Express" },
            { src: applePayLogo.url, width: 96, alt: "Apple Pay" },
            { src: googlePayLogo.url, width: 96, alt: "Google Pay" },
          ].map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              width={logo.width}
              height={96}
              loading="lazy"
              decoding="async"
              alt={logo.alt}
              className="h-5 md:h-6 w-auto object-contain brightness-0 invert opacity-60 hover:opacity-90 transition-opacity duration-200"
            />
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-navy-foreground/10 pt-6">
          <div className="flex flex-col items-center text-center gap-3 text-sm text-navy-foreground/50">
            {/* Dati societari */}
            <div>
              <p className="text-sm my-0 mb-[5px]">
                {footerContent.poweredBy}
              </p>
              <p className="text-xs">
                © {new Date().getFullYear()} MS HOLDING SRLS | All Right Reserved.
                <br />
                C.F. e P.IVA 17947571000 Sede Legale: Via Giacomo Peroni 130, Roma Rm 00131
              </p>
            </div>

            <p>{footerContent.copyright}</p>

            <div className="flex gap-6">
              <Link to="/privacy-policy" className="py-2 hover:text-navy-foreground transition-colors duration-200">
                Privacy Policy
              </Link>
              <CookiePolicyDialog>
                <button className="py-2 hover:text-navy-foreground transition-colors duration-200">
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
