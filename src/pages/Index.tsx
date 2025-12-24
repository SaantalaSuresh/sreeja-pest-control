import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import TermitePipeSystem from "@/components/TermitePipeSystem";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import ServiceAreas from "@/components/ServiceAreas";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const Index = () => {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Sreeja Pest Control Services",
    "image": "",
    "telephone": "+91-98852-71305",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "8-52, Samajam Street",
      "addressLocality": "Tiruchanoor",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "517503",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.62,
      "longitude": 79.40
    },
    "url": "https://sreejapestcontrol.com",
    "priceRange": "₹₹",
    "openingHours": "Mo-Su 08:00-20:00",
    "areaServed": ["Tirupati", "Tiruchanoor", "Chandragiri", "Renigunta", "Srikalahasti"],
    "serviceType": ["Pest Control", "Termite Control", "Cockroach Control", "Bed Bug Control", "Mosquito Control", "Rat Control", "Anti Termite Porous Pipe System"]
  };

  return (
    <>
      <Helmet>
        <title>Sreeja Pest Control Services | Best Pest Control in Tirupati & Tiruchanoor</title>
        <meta name="description" content="Professional pest control services in Tirupati, Tiruchanoor & nearby areas. Specialist in Anti Termite Porous Pipe System, Cockroach, Bed Bug, Mosquito & Rat Control. Call 98852 71305 for free inspection." />
        <meta name="keywords" content="pest control Tirupati, termite control Tiruchanoor, anti termite porous pipe system, best pest control near me, cockroach control, bed bug treatment, mosquito control, rat control, eco-friendly pest control, pre construction termite treatment" />
        <link rel="canonical" href="https://sreejapestcontrol.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Sreeja Pest Control Services | Tirupati & Tiruchanoor" />
        <meta property="og:description" content="Professional & reliable pest control solutions. Specialist in Anti Termite Porous Pipe System. Call 98852 71305." />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(businessSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <TermitePipeSystem />
          <ServicesSection />
          
          <WhyChooseUs />
          <AboutSection />
          <Testimonials />
          <ServiceAreas />
          <FAQ />
          <ContactSection />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </>
  );
};

export default Index;
