import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import AboutUs from "@/components/landing/AboutUs";
import SocialProof from "@/components/landing/SocialProof";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Guarantee from "@/components/landing/Guarantee";
import Comparison from "@/components/landing/Comparison";
import Pricing from "@/components/landing/Pricing";
import ContactForm from "@/components/landing/ContactForm";
import Footer from "@/components/landing/Footer";
import CookieBanner from "@/components/landing/CookieBanner";

const Index = () => {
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
        <Pricing />
        <ContactForm />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default Index;
