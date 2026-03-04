import Header from "../components/header";
import Hero from "../sections/hero";
import Features from "../sections/features";
import Testimonials from "../sections/testimonials";
import CTASection from "../sections/cta";
import Footer from "../components/footer";
import FAQSection from "../sections/faq";
// import FAQ from "../sections/faq";
// import CTA from "../sections/cta";
// import Contact from "../sections/contact";


export default function LandingPage() {
  return (
      <>
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <FAQSection />
      <CTASection />
      <Footer />
      </>
  );
}
