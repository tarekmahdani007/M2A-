import { MessageCircle } from "lucide-react";

export function StickyWhatsApp() {
  return (
    <a
      href="https://wa.me/213000000000?text=I%20want%20to%20order%20the%20M2A%20Elharach%20sneakers!"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg shadow-black/50 hover:scale-110 transition-transform flex items-center justify-center"
      aria-label="Order via WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </a>
  );
}
