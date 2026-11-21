import { ArrowRight } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export default function Hero() {
  const { navigate } = useNavigation();
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-brand-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-construction.jpg"
          alt="Chika Zambia Limited construction site"
          className="w-full h-full object-cover opacity-35"
        />
        {/* Dual-tone gradient overlay matching brand colors */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark via-brand-navy/90 to-brand-blue/30"></div>
      </div>

      {/* Decorative arch shape (echoing the logo) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <svg
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-10 w-[900px]"
          viewBox="0 0 900 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M50 380 Q450 20 850 380" stroke="#1565C0" strokeWidth="8" fill="none"/>
          <path d="M130 380 Q450 80 770 380" stroke="#1e88e5" strokeWidth="5" fill="none"/>
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center animate-slide-up">
        {/* Tagline badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue/20 border border-brand-blue/40 mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-skyblue animate-pulse"></span>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-skyblue">
            Bridging the Gap between Dreams and Reality
          </p>
        </div>

        <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-7xl mb-6 leading-tight">
          Excellence in <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-skyblue">
            Construction
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300 mb-10">
          Chika Zambia Limited provides the highest-quality construction workmanship
          for residential, commercial, and civil projects across Zambia.
          We are the company of choice for value-minded clients.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            id="hero-view-work-btn"
            className="rounded-full bg-brand-blue px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-brand-skyblue transition-all hover:-translate-y-1 hover:shadow-brand-blue/40 hover:shadow-xl"
          >
            View Our Work
          </a>
          <button
            onClick={() => navigate("/enquiries")}
            id="hero-contact-btn"
            className="group flex items-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 hover:border-white/60 transition-all cursor-pointer"
          >
            <span>Request an Enquiry</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Stats strip */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "10+", label: "Years Experience" },
            { value: "50+", label: "Projects Completed" },
            { value: "100%", label: "Quality Assured" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-white font-display">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
