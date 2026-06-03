import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = [
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand column */}
          <div className="md:col-span-1">
            {/* SVG Logo */}
            <div className="flex items-center gap-3 mb-4">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 28 Q18 6 32 28" stroke="#1e88e5" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                <path d="M8 28 Q18 12 28 28" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <line x1="4" y1="28" x2="32" y2="28" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold tracking-tight text-white">CHIKA ZAMBIA</span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-brand-skyblue">Limited</span>
              </div>
            </div>

            <p className="text-sm text-blue-200 leading-relaxed max-w-xs">
              Bridging the Gap between Dreams and Reality. Zambia's trusted partner
              for quality construction and civil works.
            </p>

            {/* Contact mini-list */}
            <ul className="mt-6 space-y-2">
              <li className="flex items-center gap-2 text-sm text-blue-200">
                <MapPin className="w-4 h-4 text-brand-skyblue flex-shrink-0" /> Lusaka, Zambia
              </li>
              <li className="flex items-center gap-2 text-sm text-blue-200">
                <Phone className="w-4 h-4 text-brand-skyblue flex-shrink-0" />
                <a href="tel:+260000000000" className="hover:text-white transition-colors">+260 XXX XXX XXX</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-blue-200">
                <Mail className="w-4 h-4 text-brand-skyblue flex-shrink-0" />
                <a href="mailto:info@chikazambia.com" className="hover:text-white transition-colors">info@chikazambia.com</a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-skyblue mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-skyblue group-hover:w-3 transition-all duration-300 inline-block" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-skyblue mb-5">Services</h4>
            <ul className="space-y-3">
              {[
                "Building Construction Works",
                "Civil & Mechanical Works",
                "Project Supervision",
                "Planning & Estimates",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-blue-200 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-skyblue group-hover:w-3 transition-all duration-300 inline-block" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-blue-300 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Chika Zambia Limited. All rights reserved.
          </p>
          <p className="text-xs text-blue-400 italic">
            "Bridging the Gap between Dreams and Reality"
          </p>
        </div>
      </div>
    </footer>
  );
}
