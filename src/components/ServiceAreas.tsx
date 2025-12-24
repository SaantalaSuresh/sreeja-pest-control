import { MapPin, CheckCircle2 } from "lucide-react";

const serviceAreas = [
  { name: "Tirupati City", description: "Full city coverage including all residential and commercial areas" },
  { name: "Tiruchanoor", description: "Our home base with fastest response times" },
  { name: "Chandragiri", description: "Complete pest control services for homes and businesses" },
  { name: "Renigunta", description: "Residential and industrial pest management" },
  { name: "Srikalahasti", description: "Extended service area with scheduled visits" },
  { name: "Nearby Villages", description: "All surrounding areas within 30km radius" },
];

const ServiceAreas = () => {
  return (
    <section id="areas" className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Service Areas
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            We Cover Tirupati & Beyond
          </h2>
          <p className="text-muted-foreground text-lg">
            Our pest control services extend throughout Tirupati, Tiruchanoor, and all nearby areas. Contact us to check availability in your location.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Areas List */}
          <div className="space-y-4 animate-fade-up">
            {serviceAreas.map((area, index) => (
              <div
                key={area.name}
                className="flex items-start gap-4 bg-card rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                    {area.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{area.description}</p>
                </div>
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 ml-auto" />
              </div>
            ))}
          </div>

          {/* Map Embed */}
          <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="bg-card rounded-3xl overflow-hidden shadow-card-hover">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31017.24889563498!2d79.40!3d13.62!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b0e3f1d5c5f%3A0x8b0b8b8b8b8b8b8b!2sTiruchanoor%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area Map"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm">8-52, Samajam Street, Tiruchanoor, Tirupati - 517503</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
