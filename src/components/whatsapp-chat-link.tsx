import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const whatsappUrl =
  "https://wa.me/919262659028?text=Hi%2C%20I%E2%80%99m%20interested%20in%20AI%20automation.%20I%E2%80%99d%20like%20to%20know%20more.";

export function WhatsAppChatLink() {
  return (
    <Button
      asChild
      size="lg"
      className="fixed right-5 bottom-5 z-40 gap-2 rounded-full bg-accent text-accent-foreground shadow-soft hover:bg-accent/90"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PYROTASK on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle className="size-5" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </Button>
  );
}