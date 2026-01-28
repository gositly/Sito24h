import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import WhatIncludes from "@/components/landing/WhatIncludes";
import Features from "@/components/landing/Features";
import Guarantee from "@/components/landing/Guarantee";
import ContactForm from "@/components/landing/ContactForm";
import Pricing from "@/components/landing/Pricing";
import Footer from "@/components/landing/Footer";
import CookieBanner from "@/components/landing/CookieBanner";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <WhatIncludes />
        <Features />
        <Guarantee />
        <ContactForm />
        <Pricing />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default Index;
