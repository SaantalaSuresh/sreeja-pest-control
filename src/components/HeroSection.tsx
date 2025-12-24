import { Phone, MessageCircle, MapPin, CheckCircle2, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/pest-control-hero.png";

const services = [
  "Termite Control",
  "Cockroach Control", 
  "Bed Bug Control",
  "Mosquito Control",
  "Flies Control",
  "Rat Control",
];

const HeroSection = () => {
  const phoneNumber = "9885271305";
  const whatsappNumber = "919885271305";
  const whatsappMessage = encodeURIComponent("Hi! I'm interested in your pest control services.");

  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-card/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-card/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-card/5 rounded-full blur-2xl" />
      </div>

      <div className="container mx-auto px-4 pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-card/90 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-card">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Specialist in Termite Piping System
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 leading-tight">
              Sreeja Pest Control
              <span className="block text-primary">Services</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0">
              Professional & Reliable Pest Control Solutions for your home and business in Tirupati & Tiruchanoor
            </p>

            {/* Services List */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8 max-w-lg mx-auto lg:mx-0">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-2 bg-card/60 backdrop-blur-sm rounded-lg px-3 py-2 text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{service}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button variant="cta" size="lg" asChild>
                <a href={`tel:${phoneNumber}`} className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button variant="whatsapp" size="lg" asChild>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
              </Button>
            </div>

            {/* Address */}
            <div className="flex items-center gap-2 justify-center lg:justify-start text-foreground/70">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm">8-52, Samajam Street, Tiruchanoor, Tirupati</span>
            </div>
          </div>

          {/* Right - Hero Illustration */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Main Circle */}
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-card/90 backdrop-blur-sm shadow-2xl flex items-center justify-center overflow-hidden">
                <img
                  src={heroImage}
                  alt="Professional pest control technician ready to help with your pest problems"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Pest Icons */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary rounded-full shadow-lg flex items-center justify-center animate-float">
                <span className="text-2xl">🪳</span>
              </div>
              <div className="absolute top-8 -right-6 w-14 h-14 bg-accent rounded-full shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: "0.5s" }}>
                <span className="text-xl">🦟</span>
              </div>
              <div className="absolute -bottom-2 left-8 w-12 h-12 bg-primary rounded-full shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                <span className="text-lg">🐀</span>
              </div>
              <div className="absolute bottom-16 -right-8 w-14 h-14 bg-yellow rounded-full shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: "1.5s" }}>
                <span className="text-xl">🐜</span>
              </div>
              <div className="absolute top-1/2 -left-10 w-12 h-12 bg-green-light rounded-full shadow-lg flex items-center justify-center animate-float" style={{ animationDelay: "0.8s" }}>
                <span className="text-lg">🪰</span>
              </div>

              {/* Phone Badge */}
              <div className="absolute -top-8 right-4 md:right-0 bg-card rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                <span className="font-heading font-bold text-foreground">98852 71305</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
