import { Mail, Phone, MapPin, ArrowRight, Clock } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export default function Footer() {
  const { currentPath, navigate } = useNavigation();

  const handleLink = (e, target, hash = "") => {
    e.preventDefault();
    if (target === "/enquiries") {
      navigate("/enquiries");
      return;
    }
    if (hash) {
      if (currentPath === "/enquiries") {
        navigate("/", hash);
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    navigate("/");
  };

  const quickLinks = [
    { name: "Home", target: "/" },
    { name: "Our Services", target: "/", hash: "#services" },
    { name: "Featured Projects", target: "/", hash: "#projects" },
    { name: "About Chika Zambia", target: "/", hash: "#about" },
    { name: "Project Enquiries", target: "/enquiries" },
  ];

  const servicesList = [
    "Building Construction Works",
    "Civil & Mechanical Works",
    "Project Supervision",
    "Architectural Planning & BOQ",
    "Commercial & Residential Builds",
  ];

  return (
    <footer className="bg-brand-navy text-white relative isolate overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,100 C30,30 70,30 100,100 Z" fill="white" />
        </svg>
      </div>

      {/* Main footer content */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, "/")}
              className="inline-block transition-transform duration-200 hover:scale-102"
              title="Chika Zambia Limited"
            >
              <div className="bg-white px-3.5 py-2 rounded-2xl shadow-md border border-white/20 inline-flex items-center">
                <img
                  src="/logo.png"
                  alt="Chika Zambia Limited"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </a>

            <p className="text-sm text-blue-100/80 leading-relaxed">
              Bridging the Gap between Dreams and Reality. Zambia's premier partner for
              superior building construction, civil engineering, and infrastructure solutions.
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate("/enquiries")}
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-xs font-semibold text-white shadow hover:bg-brand-skyblue transition-colors"
              >
                <span>Submit an Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-skyblue mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.target + (link.hash || "")}
                    onClick={(e) => handleLink(e, link.target, link.hash)}
                    className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-skyblue group-hover:w-3 transition-all duration-200 inline-block" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-skyblue mb-5">
              Core Capabilities
            </h4>
            <ul className="space-y-3">
              {servicesList.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleLink(e, "/", "#services")}
                    className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-skyblue group-hover:w-3 transition-all duration-200 inline-block" />
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-skyblue mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-sm text-blue-200">
                <MapPin className="w-4 h-4 text-brand-skyblue flex-shrink-0 mt-1" />
                <span>Lusaka, Zambia</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-blue-200">
                <Phone className="w-4 h-4 text-brand-skyblue flex-shrink-0" />
                <a href="tel:+260977128929" className="hover:text-white transition-colors">
                  +260 977 128 929
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-blue-200">
                <Mail className="w-4 h-4 text-brand-skyblue flex-shrink-0" />
                <a
                  href="mailto:chikazambialimited@gmail.com"
                  className="hover:text-white transition-colors text-xs sm:text-sm break-all"
                >
                  chikazambialimited@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-blue-200">
                <Clock className="w-4 h-4 text-brand-skyblue flex-shrink-0 mt-0.5" />
                <span className="text-xs">Mon - Fri: 08:00 - 17:00<br />Sat: 08:00 - 13:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-blue-200/80 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Chika Zambia Limited. All rights reserved.
          </p>
          <p className="text-xs text-blue-300 italic font-medium">
            "Bridging the Gap between Dreams and Reality"
          </p>
        </div>
      </div>
    </footer>
  );
}
