import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQAndCTA from "@/components/FAQndCTA";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main style={{
      background: "linear-gradient(180deg, #FFF 34.08%, #EEF7FF 56.94%, #BCE3FF 89.79%)",
      minHeight: "100vh",
      width: "100%"
    }}>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks /> 
<Benefits />
<Testimonials />
<Pricing />
<FAQAndCTA />
<Footer />
    </main>
  );
}