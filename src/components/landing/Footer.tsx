import { Instagram, Facebook, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import footerLogo from "@/assets/logo-footer-trasparente.webp";
import CookiePolicyDialog from "./CookiePolicyDialog";
import mastercardLogo from "@/assets/mastercard.webp.asset.json";
import visaLogo from "@/assets/visa.webp.asset.json";
import amexLogo from "@/assets/amex.webp.asset.json";
import applePayLogo from "@/assets/apple-pay.webp.asset.json";
import googlePayLogo from "@/assets/google-pay.webp.asset.json";

// Configurazione testi modificabili
const footerContent = {
  companyName: "Sito24h",
  description: "Il tuo sito web pronto in 24 ore. Design professionale, veloce e garantito.",
  email: "info@sito24h.com",
  legalInfo: "MS HOLDING SRLS · C.F. e P.IVA 17947571000 · Via Giacomo Peroni 130, 00131 Roma",
  socialLinks: {
    instagram: "https://www.instagram.com/sito.24h?igsh=aGZxMms5YTdpeml2",
    facebook: "https://www.facebook.com/share/1C2PP84JdT/?mibextid=wwXIfr",
  },
};

const paymentLogos = [
  { src: visaLogo.url, alt: "Visa", width: 144 },
  { src: mastercardLogo.url, alt: "Mastercard", width: 96 },
  { src: amexLogo.url, alt: "American Express", width: 171 },
  { src: applePayLogo.url, alt: "Apple Pay", width: 96 },
  { src: googlePayLogo.url, alt: "Google Pay", width: 96 },
];

const socialClass =
  "w-9 h-9 rounded-full border border-navy-foreground/15 flex items-center justify-center text-navy-foreground/80 hover:text-navy-foreground hover:border-primary hover:bg-primary transition-colors duration-200";

const Footer = () => {
  return (
    <footer id="footer" className="bg-navy py-8 md:py-10">
      <div className="container mx-auto px-4">
        {/* Riga 1: logo e descrizione, contatti e social */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <img
              alt={footerContent.companyName}
              src={footerLogo}
              width={520}
              height={181}
              loading="lazy"
              decoding="async"
              className="h-10 md:h-11 w-auto"
            />
            <p className="text-navy-foreground/60 text-sm max-w-xs">{footerContent.description}</p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <a
              href={`mailto:${footerContent.email}`}
              className="flex items-center gap-2 text-sm font-medium text-navy-foreground/80 hover:text-navy-foreground transition-colors duration-200"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {footerContent.email}
            </a>
            <a
              href={footerContent.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={socialClass}
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={footerContent.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={socialClass}
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Riga 2: dati legali, link e pagamenti */}
        <div className="mt-6 pt-6 border-t border-navy-foreground/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-center lg:text-left">
          <p className="text-xs text-navy-foreground/50">
            © {new Date().getFullYear()} {footerContent.legalInfo}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <div className="flex items-center gap-4 text-xs text-navy-foreground/60">
              <Link to="/privacy-policy" className="hover:text-navy-foreground transition-colors duration-200">
                Privacy Policy
              </Link>
              <CookiePolicyDialog>
                <button type="button" className="hover:text-navy-foreground transition-colors duration-200">
                  Cookie Policy
                </button>
              </CookiePolicyDialog>
            </div>

            <Link
              to="/pagamenti"
              className="group flex items-center gap-2"
              aria-label="Pagamenti sicuri: Visa, Mastercard, American Express, Apple Pay, Google Pay"
            >
              <span className="flex items-center gap-1 text-xs text-navy-foreground/60 group-hover:text-navy-foreground transition-colors duration-200">
                <Lock className="w-3 h-3" aria-hidden="true" />
                Pagamenti sicuri
              </span>
              <span className="flex items-center gap-1.5">
                {paymentLogos.map((logo) => (
                  <span
                    key={logo.alt}
                    className="h-6 w-9 rounded bg-white flex items-center justify-center px-1 shadow-sm"
                  >
                    <img
                      src={logo.src}
                      alt=""
                      width={logo.width}
                      height={96}
                      loading="lazy"
                      decoding="async"
                      className="max-h-4 w-auto object-contain"
                    />
                  </span>
                ))}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
