import { MessageSquare, Phone, Mail, MapPin, ArrowRight, ShieldCheck, Clock, FileCheck } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export default function EnquiriesCTASection() {
  const { navigate } = useNavigation();

  return (
    <section id="contact" className="relative isolate bg-white py-24 sm:py-32 overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main callout container */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand-navy to-brand-navy/90 p-8 sm:p-14 lg:p-16 text-white shadow-2xl">
          {/* Subtle bridge background pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none">
              <path d="M0,300 Q500,20 1000,300" stroke="#1e88e5" strokeWidth="8" />
              <path d="M150,300 Q500,80 850,300" stroke="#ffffff" strokeWidth="4" />
            </svg>
          </div>

          <div className="relative max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue/30 border border-brand-blue/40 text-brand-skyblue text-xs font-semibold tracking-wide uppercase mb-6">
              <MessageSquare className="w-3.5 h-3.5" />
              Start Your Project Consultation
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
              Ready to Bridge the Gap Between Dreams and Reality?
            </h2>

            <p className="mt-6 text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl mx-auto">
              We have dedicated an independent online portal for all project requests, quotations, and
              engineering evaluations. Provide your details and our team will get in touch within 24 hours.
            </p>

            {/* Feature Highlights Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-2xl mx-auto">
              <div className="rounded-2xl bg-white/5 backdrop-blur-md p-4 border border-white/10">
                <FileCheck className="w-5 h-5 text-brand-skyblue mb-2" />
                <h4 className="font-semibold text-sm text-white">Itemized Quotes</h4>
                <p className="text-xs text-blue-200 mt-1">Accurate estimates and bill of quantities tailored to your site.</p>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-md p-4 border border-white/10">
                <Clock className="w-5 h-5 text-brand-skyblue mb-2" />
                <h4 className="font-semibold text-sm text-white">Fast Response</h4>
                <p className="text-xs text-blue-200 mt-1">Direct feedback and consultation within 24 business hours.</p>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-md p-4 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-brand-skyblue mb-2" />
                <h4 className="font-semibold text-sm text-white">Quality Work</h4>
                <p className="text-xs text-blue-200 mt-1">Decades of combined engineering experience across Zambia.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate("/enquiries")}
                id="cta-launch-enquiries-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-brand-skyblue transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <span>Launch Enquiries Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:+260977128929"
                id="cta-call-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white hover:bg-white/15 transition-all"
              >
                <Phone className="w-4 h-4 text-brand-skyblue" />
                <span>Call: +260 977 128 929</span>
              </a>
            </div>

            {/* Quick Contact Footer Bar inside Card */}
            <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-blue-200">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-skyblue" />
                <span>Head Office: Lusaka, Zambia</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-skyblue" />
                <a href="mailto:chikazambialimited@gmail.com" className="hover:text-white transition-colors">
                  chikazambialimited@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
