import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { StickyPricingBar } from "@/components/StickyPricingBar";
import { PaymentBanner } from "@/components/PaymentBanner";
import { Hero } from "@/components/sections/Hero";
import { TrustBanner } from "@/components/sections/TrustBanner";
import { Pricing } from "@/components/sections/Pricing";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ValueSection } from "@/components/sections/ValueSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <PaymentBanner />
      <Navbar />
      <main>
        <Hero />
        <TrustBanner />
        <Pricing />
        <Features />
        <HowItWorks />
        <ValueSection />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <StickyPricingBar />
    </>
  );
}
