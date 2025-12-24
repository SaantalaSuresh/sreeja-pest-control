import { CheckCircle2, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image/Stats */}
          <div className="relative animate-fade-up">
            <div className="relative z-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 lg:p-12">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card rounded-2xl p-6 shadow-card text-center">
                  <span className="block font-heading font-bold text-4xl text-primary mb-2">15+</span>
                  <span className="text-muted-foreground text-sm">Years Experience</span>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-card text-center">
                  <span className="block font-heading font-bold text-4xl text-primary mb-2">5000+</span>
                  <span className="text-muted-foreground text-sm">Happy Customers</span>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-card text-center">
                  <span className="block font-heading font-bold text-4xl text-primary mb-2">100%</span>
                  <span className="text-muted-foreground text-sm">Satisfaction</span>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-card text-center">
                  <span className="block font-heading font-bold text-4xl text-primary mb-2">24/7</span>
                  <span className="text-muted-foreground text-sm">Support</span>
                </div>
              </div>
              
              {/* Owner Info */}
              <div className="mt-8 bg-card rounded-2xl p-6 shadow-card flex items-center gap-4">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">S. Amaranadha Reddy</p>
                  <p className="text-sm text-muted-foreground">Owner & Lead Technician</p>
                </div>
              </div>
            </div>
            
            {/* Decorative */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-secondary rounded-full blur-xl opacity-50" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/30 rounded-full blur-xl opacity-50" />
          </div>

          {/* Right - Content */}
          <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              About Us
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
              Your Trusted Partner for Pest-Free Living
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Sreeja Pest Control Services has been protecting homes and businesses in Tirupati and Tiruchanoor for over 15 years. Led by S. Amaranadha Reddy, our team brings expertise, dedication, and a commitment to excellence in every service we provide.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We specialize in the advanced Termite Piping System, offering long-term protection against termites. Our eco-friendly approach ensures your family's safety while effectively eliminating pests from your property.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Licensed and insured pest control professionals",
                "Advanced termite piping system installation",
                "Eco-friendly and family-safe treatments",
                "Guaranteed results with follow-up services",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button variant="cta" size="lg" asChild>
              <a href="#contact">Get a Free Quote</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
