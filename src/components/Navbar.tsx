"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";

const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Neden Biz", href: "#neden-biz" },
  { label: "Şirketler", href: "#sirketler" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "İletişim", href: "#iletisim" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Logo size="sm" />

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-heading font-medium text-sm transition-colors ${
                  activeSection === link.href
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-neutral-700 hover:text-primary"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="tel:+905065063001"
            className="hidden lg:flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-body font-semibold hover:bg-primary-dark transition-colors"
          >
            <Phone size={18} />
            Hemen Ara
          </a>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menüyü aç/kapat"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`block px-6 py-3 font-heading font-medium hover:bg-neutral-50 ${
                activeSection === link.href
                  ? "text-primary"
                  : "text-neutral-700 hover:text-primary"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="px-6 pt-4">
            <a
              href="tel:+905065063001"
              className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-body font-semibold w-full"
            >
              <Phone size={18} />
              Hemen Ara
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
