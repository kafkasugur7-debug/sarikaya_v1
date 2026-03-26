"use client";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/905065063001?text=Merhaba%2C%20sigorta%20teklifi%20almak%20istiyorum."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-accent-green rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce"
      style={{ boxShadow: "0 8px 30px rgba(34, 197, 94, 0.3)" }}
      aria-label="WhatsApp ile iletişime geç"
    >
      <MessageCircle size={32} className="text-white" fill="white" />
    </a>
  );
}
