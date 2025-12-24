import { Bug, Home, Shield, Leaf, Zap, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: "🪲",
    title: "Termite Control",
    description: "Complete protection with advanced termite piping system and soil treatment for long-lasting results.",
    highlight: "Specialist Service",
  },
  {
    icon: "🪳",
    title: "Cockroach Control",
    description: "Effective gel baiting and spray treatment to eliminate cockroaches from kitchens and bathrooms.",
  },
  {
    icon: "🛏️",
    title: "Bed Bug Control",
    description: "Thorough inspection and treatment to remove bed bugs from mattresses, furniture, and crevices.",
  },
  {
    icon: "🦟",
    title: "Mosquito Control",
    description: "Indoor and outdoor fogging, larvicidal treatment to reduce mosquito breeding and bites.",
  },
  {
    icon: "🪰",
    title: "Fly Control",
    description: "UV traps, baiting, and sanitation solutions to keep flies away from homes and businesses.",
  },
  {
    icon: "🐀",
    title: "Rat Control",
    description: "Strategic baiting, trapping, and exclusion methods to eliminate rats and prevent re-entry.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Complete Pest Control Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer comprehensive pest management services for residential and commercial properties in Tirupati and surrounding areas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card rounded-3xl p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {service.highlight && (
                <span className="absolute -top-3 left-6 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {service.highlight}
                </span>
              )}
              
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">{service.icon}</span>
              </div>
              
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <Button variant="outline" size="sm" asChild className="group-hover:bg-primary group-hover:text-primary-foreground">
                <a href="#contact">Book Service</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
