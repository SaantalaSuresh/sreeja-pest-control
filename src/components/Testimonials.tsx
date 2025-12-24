import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ramesh Kumar",
    location: "Tirupati",
    rating: 5,
    text: "Excellent service! They completely eliminated the termite problem in my house. The piping system installation was professional and effective.",
  },
  {
    name: "Lakshmi Devi",
    location: "Tiruchanoor",
    rating: 5,
    text: "Very satisfied with their cockroach control treatment. The team was punctual and courteous. My kitchen is pest-free now!",
  },
  {
    name: "Venkata Rao",
    location: "Chandragiri",
    rating: 5,
    text: "Best pest control service in the area. Affordable prices and great results. Highly recommend Sreeja Pest Control!",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 gradient-hero">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 bg-card/90 text-primary rounded-full text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-foreground/80 text-lg">
            Don't just take our word for it – hear from our satisfied customers across Tirupati and Tiruchanoor.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-3xl p-6 lg:p-8 shadow-card-hover animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="h-10 w-10 text-primary/30 mb-4" />
              
              <p className="text-foreground/80 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>

              <div>
                <p className="font-heading font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
