import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingButtons = () => {
  const phoneNumber = "9885271305";
  const whatsappNumber = "919885271305";
  const whatsappMessage = encodeURIComponent("Hi! I'm interested in your pest control services. Please provide more details.");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <Button
          variant="whatsapp"
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl animate-bounce-soft"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </a>
      <a href={`tel:${phoneNumber}`} aria-label="Call us">
        <Button
          variant="call"
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl"
        >
          <Phone className="h-6 w-6" />
        </Button>
      </a>
    </div>
  );
};

export default FloatingButtons;
