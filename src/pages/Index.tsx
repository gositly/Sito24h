import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import AboutUs from "@/components/landing/AboutUs";
import SocialProof from "@/components/landing/SocialProof";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Guarantee from "@/components/landing/Guarantee";
import Comparison from "@/components/landing/Comparison";
import Projects from "@/components/landing/Projects";
import Reviews from "@/components/landing/Reviews";
import DigitalServices from "@/components/landing/DigitalServices";
import Pricing from "@/components/landing/Pricing";
import ContactForm from "@/components/landing/ContactForm";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";
import CookieBanner from "@/components/landing/CookieBanner";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useScrollAnimations } from "@/hooks/useReveal";

const Index = () => {
  useScrollAnimations();
  const { hash } = useLocation();

  // Arrivando da un'altra pagina con /#sezione (menu, "Inizia ora"), scorre fino alla sezione.
  useEffect(() => {
    if (!hash) return;
    let tries = 0;
    let frame = 0;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else if (tries++ < 20) frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">

      <Header />
      <main>
        <Hero />
        <AboutUs />
        <SocialProof />
        <HowItWorks />
        <Features />
        <Guarantee />
        <Comparison />
        <Projects />
        <Reviews />
        <DigitalServices />
        <Pricing />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default Index;
