import { Leaf, Baby, Clock, IndianRupee, Award, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Eco-Friendly Chemicals",
    description: "We use environmentally safe products that are effective yet gentle on nature.",
  },
  {
    icon: Baby,
    title: "Safe for Family & Pets",
    description: "All treatments are carefully selected to be safe around children and pets.",
  },
  {
    icon: Award,
    title: "Experienced Technicians",
    description: "Our skilled team has years of experience handling all types of pest problems.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description: "Quality pest control services at competitive prices with no hidden costs.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Quick service response – we understand pest problems need urgent attention.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description: "We're not happy until you're 100% satisfied with our service results.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Trusted Pest Control Experts
          </h2>
          <p className="text-muted-foreground text-lg">
            With years of experience serving Tirupati and Tiruchanoor, we've built our reputation on quality, safety, and customer satisfaction.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="flex gap-4 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
