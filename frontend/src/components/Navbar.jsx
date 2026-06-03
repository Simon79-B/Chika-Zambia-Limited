import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2" id="navbar-logo">
          {/* SVG Bridge/Arch logo matching company colors */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 28 Q18 6 32 28" stroke="#1565C0" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
            <path d="M8 28 Q18 12 28 28" stroke="#1a2540" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="4" y1="28" x2="32" y2="28" stroke="#1a2540" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <div className="flex flex-col leading-tight">
            <span className={`font-display text-lg font-bold tracking-tight ${isScrolled ? "text-brand-navy" : "text-white"}`}>
              CHIKA ZAMBIA
            </span>
            <span className={`text-[10px] font-medium tracking-widest uppercase ${isScrolled ? "text-brand-blue" : "text-brand-skyblue"}`}>
              Limited
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-brand-charcoal hover:text-brand-blue"
                  : "text-gray-200 hover:text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            id="navbar-cta"
            className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-skyblue transition-all hover:shadow-md"
          >
            Get a Quote
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          id="navbar-mobile-toggle"
          className={`md:hidden ${isScrolled ? "text-brand-navy" : "text-white"}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-6 flex flex-col gap-4 animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-brand-charcoal hover:text-brand-blue py-2 border-b border-gray-50"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white text-center mt-2"
          >
            Get a Quote
          </a>
        </div>
      )}
    </header>
  );
}
