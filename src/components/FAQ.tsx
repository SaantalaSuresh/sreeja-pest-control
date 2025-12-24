import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does a pest control treatment take?",
    answer: "Most treatments take 1-3 hours depending on the size of the property and type of pest problem. For termite piping system installation, it may take a full day.",
  },
  {
    question: "Are your chemicals safe for children and pets?",
    answer: "Yes! We use eco-friendly, government-approved chemicals that are safe for your family and pets. We recommend staying out for 2-3 hours after treatment as a precaution.",
  },
  {
    question: "Do you provide a warranty on your services?",
    answer: "Yes, we offer warranty periods depending on the service. Termite treatments come with extended warranty, and we provide free follow-up visits if pests return during the warranty period.",
  },
  {
    question: "How often should I get pest control done?",
    answer: "For general pest prevention, we recommend quarterly treatments. For active infestations, monthly visits may be needed initially. We'll create a customized plan based on your needs.",
  },
  {
    question: "What is the Termite Piping System?",
    answer: "It's an advanced pre-construction and post-construction termite control method where specialized pipes are installed around and under your building. These allow for periodic treatment without disturbing your property.",
  },
  {
    question: "Do you offer free inspections?",
    answer: "Yes! We provide free pest inspections for all residential and commercial properties. Our technician will assess the situation and provide a detailed quote with no obligation.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Got questions? We've got answers. Here are the most common questions about our pest control services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl shadow-card overflow-hidden animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <button
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="font-heading font-semibold text-foreground pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`h-5 w-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-5 lg:px-6 pb-5 lg:pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
