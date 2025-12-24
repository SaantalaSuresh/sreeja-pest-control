import { Phone, MessageCircle, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = "9885271305";
  const whatsappNumber = "919885271305";

  return (
    <footer className="bg-foreground text-background py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-lg">S</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">Sreeja Pest Control</h3>
              </div>
            </div>
            <p className="text-background/70 mb-4 leading-relaxed">
              Professional pest control services in Tirupati & Tiruchanoor. Trusted by thousands of customers for over 15 years.
            </p>
            <div className="flex gap-3">
              <a
                href={`tel:${phoneNumber}`}
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Call us"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-[hsl(142,70%,45%)] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {["Termite Control", "Cockroach Control", "Bed Bug Control", "Mosquito Control", "Fly Control", "Rat Control"].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-background/70 hover:text-background transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "#", label: "Home" },
                { href: "#services", label: "Services" },
                { href: "#why-us", label: "Why Choose Us" },
                { href: "#about", label: "About Us" },
                { href: "#areas", label: "Service Areas" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">98852 71305</p>
                  <p className="text-sm text-background/70">Call anytime</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">8-52, Samajam Street</p>
                  <p className="text-sm text-background/70">Tiruchanoor, Tirupati - 517503</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 text-center">
          <p className="text-background/60 text-sm">
            © {currentYear} Sreeja Pest Control Services. All rights reserved. | Serving Tirupati, Tiruchanoor & nearby areas
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
