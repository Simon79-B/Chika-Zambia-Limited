import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "Lusaka, Zambia",
    href: null,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+260 977 128 929",
    href: "tel:+260977128929",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@chikazambia.com",
    href: "mailto:info@chikazambia.com",
  },
];

export default function ContactSection() {
  const [status, setStatus] = useState("idle");
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setFormData({ full_name: "", email: "", phone: "", service: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 1200);
  };

  const inputClass =
    "block w-full rounded-lg border-0 px-4 py-3 text-brand-charcoal bg-brand-light shadow-sm ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-brand-blue sm:text-sm transition";

  return (
    <section id="contact" className="relative isolate bg-white py-24 sm:py-32">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-blue mb-3">
            Get In Touch
          </h2>
          <p className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Ready to Start Your Project?
          </p>
          <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
            Fill out the form and our team will get back to you within 24 hours to discuss your construction needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left — Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Info cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-5 rounded-xl bg-brand-light border border-gray-100 hover:border-brand-blue/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand-blue/10">
                  <Icon className="h-5 w-5 text-brand-blue" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-brand-navy font-medium hover:text-brand-blue transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-brand-navy font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Tagline card */}
            <div className="rounded-xl bg-gradient-to-br from-brand-navy to-brand-blue p-6 text-white">
              <p className="font-display font-bold text-lg mb-2">Bridging the Gap</p>
              <p className="text-sm text-blue-100 leading-relaxed">
                Between Dreams and Reality — Chika Zambia Limited delivers the highest-quality
                construction workmanship for successful projects.
              </p>
            </div>
          </div>

          {/* Right — Contact form */}
          <form
            onSubmit={handleSubmit}
            id="contact-form"
            className="lg:col-span-3 bg-white rounded-2xl shadow-xl ring-1 ring-gray-100 p-8 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {/* Full name */}
              <div className="sm:col-span-2">
                <label htmlFor="full_name" className="block text-sm font-semibold text-brand-navy mb-2">
                  Full Name <span className="text-brand-blue">*</span>
                </label>
                <input
                  type="text"
                  name="full_name"
                  id="full_name"
                  required
                  placeholder="John Banda"
                  value={formData.full_name}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-brand-navy mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-brand-navy mb-2">
                  Phone Number <span className="text-brand-blue">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  placeholder="+260 XXX XXX XXX"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Service */}
              <div className="sm:col-span-2">
                <label htmlFor="service" className="block text-sm font-semibold text-brand-navy mb-2">
                  Service Required
                </label>
                <select
                  name="service"
                  id="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select a service...</option>
                  <option value="building_construction">Building Construction Works</option>
                  <option value="civil_mechanical">Civil &amp; Mechanical Works</option>
                  <option value="project_supervision">Project Supervision</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-brand-navy mb-2">
                  Project Details <span className="text-brand-blue">*</span>
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project — location, size, timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-6 flex items-center justify-between gap-4">
              {status === "success" && (
                <span className="flex items-center gap-2 text-sm text-green-600 font-medium animate-fade-in">
                  <CheckCircle className="w-4 h-4" /> Message sent! We'll be in touch shortly.
                </span>
              )}
              {status !== "success" && <span />}
              <button
                type="submit"
                id="contact-submit-btn"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow hover:bg-brand-navy transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Enquiry
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
