import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Home, Building2, Briefcase, Info, MessageSquare } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentPath, navigate } = useNavigation();

  const isEnquiriesPage = currentPath === "/enquiries";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (item.path === "/enquiries") {
      navigate("/enquiries");
      return;
    }

    if (item.hash) {
      if (isEnquiriesPage) {
        navigate("/", item.hash);
      } else {
        const el = document.querySelector(item.hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
      return;
    }

    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Services", hash: "#services", icon: Building2 },
    { name: "Projects", hash: "#projects", icon: Briefcase },
    { name: "About", hash: "#about", icon: Info },
    { name: "Enquiries", path: "/enquiries", icon: MessageSquare },
  ];

  // If scrolled, always light navbar with dark logo
  // If not scrolled: both Home and Enquiries page have dark hero sections at top, so transparent with white logo
  const isLightNav = isScrolled;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isLightNav
          ? "bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-gray-100"
          : "bg-brand-dark/40 backdrop-blur-sm py-4 border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, { path: "/" })}
          className="flex items-center gap-2 group transition-transform duration-200 hover:scale-102"
          id="navbar-logo"
          title="Chika Zambia Limited"
        >
          {isLightNav ? (
            <img
              src="/logo.png"
              alt="Chika Zambia Limited"
              className="h-10 sm:h-12 w-auto object-contain transition-all duration-300"
            />
          ) : (
            <div className="bg-white px-3 py-1.5 rounded-xl shadow-lg border border-white/50 backdrop-blur-md flex items-center transition-all duration-300 group-hover:shadow-white/20">
              <img
                src="/logo.png"
                alt="Chika Zambia Limited"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
          )}
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive =
              (link.path === "/enquiries" && isEnquiriesPage) ||
              (link.path === "/" && !isEnquiriesPage && !window.location.hash);

            return (
              <a
                key={link.name}
                href={link.path || link.hash}
                onClick={(e) => handleNavClick(e, link)}
                className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                  isActive
                    ? isLightNav
                      ? "text-brand-blue font-semibold"
                      : "text-brand-skyblue font-semibold"
                    : isLightNav
                    ? "text-brand-charcoal hover:text-brand-blue"
                    : "text-gray-200 hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                      isLightNav ? "bg-brand-blue" : "bg-brand-skyblue"
                    }`}
                  />
                )}
              </a>
            );
          })}

          {/* CTA: Get a Quote -> Goes to independent enquiries page */}
          <button
            onClick={() => navigate("/enquiries")}
            id="navbar-cta"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 ${
              isEnquiriesPage
                ? "bg-brand-navy text-white hover:bg-brand-blue"
                : "bg-brand-blue text-white hover:bg-brand-skyblue"
            }`}
          >
            <span>{isEnquiriesPage ? "Request a Quote" : "Get a Quote"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          id="navbar-mobile-toggle"
          className={`md:hidden p-1.5 rounded-lg transition-colors ${
            isLightNav ? "text-brand-navy hover:bg-gray-100" : "text-white hover:bg-white/10"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-6 flex flex-col gap-3 animate-fade-in">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              (link.path === "/enquiries" && isEnquiriesPage) ||
              (link.path === "/" && !isEnquiriesPage && !window.location.hash);

            return (
              <a
                key={link.name}
                href={link.path || link.hash}
                onClick={(e) => handleNavClick(e, link)}
                className={`flex items-center gap-3 text-base font-medium py-2.5 px-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-brand-blue/10 text-brand-blue font-semibold"
                    : "text-brand-charcoal hover:bg-gray-50 hover:text-brand-blue"
                }`}
              >
                <Icon className="w-5 h-5 text-brand-blue" />
                <span>{link.name}</span>
              </a>
            );
          })}

          <div className="pt-2 border-t border-gray-100">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate("/enquiries");
              }}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow hover:bg-brand-navy transition-all"
            >
              <span>Get a Quote / Enquire</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
