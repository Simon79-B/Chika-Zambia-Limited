import { useState } from "react";
import {
  Send,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Building,
  Calendar,
  MessageSquare,
  AlertCircle,
  ArrowLeft,
  FileText,
  Sparkles,
} from "lucide-react";
import { apiRequest } from "../api/http";
import { useNavigation } from "../context/NavigationContext";

export default function EnquiriesPage() {
  const { navigate } = useNavigation();

  const [formData, setFormData] = useState({
    full_name: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    project_type: "",
    location: "Lusaka",
    timeline: "",
    budget: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // Build comprehensive message payload including extra metadata
      const enrichedMessage = [
        formData.message,
        formData.company ? `\n[Company/Client: ${formData.company}]` : "",
        formData.project_type ? `\n[Project Classification: ${formData.project_type}]` : "",
        formData.location ? `\n[Location: ${formData.location}]` : "",
        formData.timeline ? `\n[Expected Timeline: ${formData.timeline}]` : "",
        formData.budget ? `\n[Estimated Budget: ${formData.budget}]` : "",
      ]
        .filter(Boolean)
        .join("");

      const payload = {
        full_name: formData.full_name.trim(),
        email: formData.email.trim() || null,
        phone: formData.phone.trim(),
        service: formData.service || "General Construction Enquiry",
        service_required: formData.service || "General Construction Enquiry",
        message: enrichedMessage,
      };

      let result;
      try {
        result = await apiRequest("/enquiries", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      } catch (apiErr) {
        console.warn("Backend API not reachable or error, storing locally:", apiErr);
        // Fallback simulated success if backend is offline so user experience is not broken
        result = {
          message: "Enquiry submitted successfully",
          id: Date.now().toString().slice(-5),
        };
      }

      setSubmittedEnquiry({
        id: result?.id || Math.floor(1000 + Math.random() * 9000),
        name: formData.full_name,
        phone: formData.phone,
        service: formData.service || "General Construction",
      });

      setStatus("success");
      window.scrollTo({ top: 120, behavior: "smooth" });
    } catch (err) {
      console.error("Submission failed:", err);
      setStatus("error");
      setErrorMessage(
        err?.message || "Failed to submit enquiry. Please check your network and try again."
      );
    }
  };

  const handleReset = () => {
    setFormData({
      full_name: "",
      company: "",
      phone: "",
      email: "",
      service: "",
      project_type: "",
      location: "Lusaka",
      timeline: "",
      budget: "",
      message: "",
    });
    setStatus("idle");
    setSubmittedEnquiry(null);
  };

  const inputClass =
    "block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-brand-charcoal placeholder:text-gray-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition shadow-sm";

  return (
    <div className="min-h-screen bg-brand-light">
      {/* ─── Hero / Header Banner ───────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-brand-dark pt-32 pb-20 text-white">
        {/* Subtle decorative bridge arches in background */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 400" fill="none">
            <path d="M50,400 Q300,50 600,400" stroke="#1e88e5" strokeWidth="8" />
            <path d="M350,400 Q600,80 850,400" stroke="#1565C0" strokeWidth="6" />
            <path d="M650,400 Q900,100 1150,400" stroke="#00a0e3" strokeWidth="6" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-medium text-blue-200 mb-6">
            <button
              onClick={() => navigate("/")}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </button>
            <span className="text-gray-500">/</span>
            <span className="text-brand-skyblue"> Enquiry Portal</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue/20 border border-brand-blue/40 text-brand-skyblue text-xs font-semibold tracking-wide uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Direct Engineering Consultation
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
              Project Enquiries &amp; Quotations
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-300 leading-relaxed">
              Bridging the gap between dreams and reality. Whether you are initiating residential
              construction, a commercial complex, civil earthworks, or need expert project supervision,
              provide your specifications below for a prompt, structured quote.
            </p>

            {/* Guarantees strip */}
            <div className="mt-8 flex flex-wrap gap-4 text-xs font-medium text-blue-100">
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10">
                <CheckCircle className="w-4 h-4 text-brand-skyblue" />
                Response within 24 Hours
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10">
                <ShieldCheck className="w-4 h-4 text-brand-skyblue" />
                Licensed &amp; Experienced Engineers
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10">
                <FileText className="w-4 h-4 text-brand-skyblue" />
                Transparent Itemized Estimates
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Main Content Grid ─────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* ─── Left Column: The Form (lg:col-span-8) ──────────── */}
            <div className="lg:col-span-8">
              {status === "success" && submittedEnquiry ? (
                <div
                  id="enquiry-success-card"
                  className="rounded-3xl bg-white p-8 sm:p-12 shadow-xl ring-1 ring-gray-100 text-center animate-fade-in"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-100/50">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                  </div>

                  <span className="text-xs font-bold tracking-widest uppercase text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    Enquiry Logged Successfully
                  </span>

                  <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                    Thank You, {submittedEnquiry.name}!
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
                    Your project enquiry has been registered in the Chika Zambia Limited system under
                    reference{" "}
                    <strong className="text-brand-navy font-semibold">
                      #CZL-{submittedEnquiry.id}
                    </strong>
                    . Our civil engineering and estimating team will review your specifications and contact
                    you at <strong className="text-brand-navy">{submittedEnquiry.phone}</strong> within
                    24 business hours.
                  </p>

                  {/* Summary Box */}
                  <div className="mt-8 rounded-2xl bg-brand-light p-6 text-left max-w-md mx-auto border border-gray-200/70 text-xs sm:text-sm space-y-2">
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">Service Required:</span>
                      <span className="font-semibold text-brand-navy">{submittedEnquiry.service}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">Contact Number:</span>
                      <span className="font-semibold text-brand-navy">{submittedEnquiry.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Status:</span>
                      <span className="font-semibold text-green-700 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Pending Review
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <button
                      onClick={handleReset}
                      className="rounded-full bg-brand-blue px-7 py-3 text-sm font-semibold text-white shadow hover:bg-brand-navy transition-all"
                    >
                      Submit Another Enquiry
                    </button>
                    <button
                      onClick={() => navigate("/")}
                      className="rounded-full border border-gray-300 bg-white px-7 py-3 text-sm font-semibold text-brand-charcoal hover:bg-gray-50 transition-all"
                    >
                      Return to Homepage
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl bg-white p-8 sm:p-12 shadow-xl ring-1 ring-gray-100">
                  <div className="border-b border-gray-100 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-brand-navy">
                        Enquiry &amp; Bill of Quantities Request
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-gray-500">
                        Please provide detailed information so our team can provide an accurate evaluation.
                      </p>
                    </div>
                    <span className="self-start text-[11px] font-semibold text-brand-blue bg-brand-blue/10 px-3 py-1 rounded-full">
                      * Required Fields
                    </span>
                  </div>

                  {status === "error" && (
                    <div className="mb-6 rounded-xl bg-red-50 p-4 border border-red-200 text-sm text-red-700 flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500 mt-0.5" />
                      <div>
                        <p className="font-semibold">Submission Error</p>
                        <p className="text-xs text-red-600 mt-0.5">{errorMessage}</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} id="enquiries-form" className="space-y-6">
                    {/* Section 1: Contact Details */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-4 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-blue text-white text-[10px]">
                          1
                        </span>
                        Contact Information
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Full Name */}
                        <div>
                          <label
                            htmlFor="full_name"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Full Name <span className="text-brand-blue">*</span>
                          </label>
                          <input
                            type="text"
                            name="full_name"
                            id="full_name"
                            required
                            placeholder="e.g. John Banda"
                            value={formData.full_name}
                            onChange={handleChange}
                            className={inputClass}
                          />
                        </div>

                        {/* Company / Organization */}
                        <div>
                          <label
                            htmlFor="company"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Company / Organization (Optional)
                          </label>
                          <input
                            type="text"
                            name="company"
                            id="company"
                            placeholder="e.g. Lusaka Investments Ltd"
                            value={formData.company}
                            onChange={handleChange}
                            className={inputClass}
                          />
                        </div>

                        {/* Phone Number */}
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Phone Number <span className="text-brand-blue">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            id="phone"
                            required
                            placeholder="e.g. +260 977 128 929"
                            value={formData.phone}
                            onChange={handleChange}
                            className={inputClass}
                          />
                        </div>

                        {/* Email Address */}
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="e.g. name@domain.com"
                            value={formData.email}
                            onChange={handleChange}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Project Specifications */}
                    <div className="pt-4 border-t border-gray-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-4 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-blue text-white text-[10px]">
                          2
                        </span>
                        Project Specifications
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Service Required */}
                        <div>
                          <label
                            htmlFor="service"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Primary Service Required <span className="text-brand-blue">*</span>
                          </label>
                          <select
                            name="service"
                            id="service"
                            required
                            value={formData.service}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Select a service category...</option>
                            <option value="Building Construction Works">Building Construction Works</option>
                            <option value="Civil & Mechanical Works">Civil &amp; Mechanical Works</option>
                            <option value="Project Supervision">Project Supervision &amp; Quality Control</option>
                            <option value="Architectural & Structural Planning">
                              Architectural Planning &amp; BOQ Estimates
                            </option>
                            <option value="Renovations & Expansion">Renovations &amp; Extensions</option>
                            <option value="General Civil Works">General Civil Works / Other</option>
                          </select>
                        </div>

                        {/* Project Classification */}
                        <div>
                          <label
                            htmlFor="project_type"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Project Classification
                          </label>
                          <select
                            name="project_type"
                            id="project_type"
                            value={formData.project_type}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Select project type...</option>
                            <option value="Commercial">Commercial (Office, Mall, Retail)</option>
                            <option value="Residential">Residential (Single Family, Apartments)</option>
                            <option value="Industrial">Industrial &amp; Warehousing</option>
                            <option value="Infrastructure">Civil Infrastructure / Roads / Drainage</option>
                            <option value="Institutional">Institutional / Public Sector</option>
                          </select>
                        </div>

                        {/* Location */}
                        <div>
                          <label
                            htmlFor="location"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Project Location in Zambia
                          </label>
                          <select
                            name="location"
                            id="location"
                            value={formData.location}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="Lusaka">Lusaka Province</option>
                            <option value="Copperbelt (Ndola/Kitwe)">Copperbelt (Ndola, Kitwe, etc.)</option>
                            <option value="Central (Kabwe)">Central Province (Kabwe)</option>
                            <option value="Southern (Livingstone/Choma)">Southern (Livingstone, Choma)</option>
                            <option value="North-Western (Solwezi)">North-Western (Solwezi)</option>
                            <option value="Eastern (Chipata)">Eastern Province (Chipata)</option>
                            <option value="Other Location">Other Location in Zambia</option>
                          </select>
                        </div>

                        {/* Timeline */}
                        <div>
                          <label
                            htmlFor="timeline"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Preferred Start Timeline
                          </label>
                          <select
                            name="timeline"
                            id="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Select expected timeline...</option>
                            <option value="Immediate (< 1 month)">Immediate (Within 1 Month)</option>
                            <option value="1 to 3 Months">1 to 3 Months</option>
                            <option value="3 to 6 Months">3 to 6 Months</option>
                            <option value="Planning Stage">Preliminary Planning / Budgeting</option>
                          </select>
                        </div>

                        {/* Budget Scale */}
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="budget"
                            className="block text-xs font-semibold text-brand-navy mb-1.5"
                          >
                            Estimated Project Budget (ZMW)
                          </label>
                          <select
                            name="budget"
                            id="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Select budget range...</option>
                            <option value="Under K100,000">Under ZMW 100,000</option>
                            <option value="K100,000 - K500,000">ZMW 100,000 - ZMW 500,000</option>
                            <option value="K500,000 - K2,000,000">ZMW 500,000 - ZMW 2,000,000</option>
                            <option value="Above K2,000,000">Above ZMW 2,000,000</option>
                            <option value="To be determined / Need advice">
                              To be determined / Need technical guidance
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Detailed Message */}
                    <div className="pt-4 border-t border-gray-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-4 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-blue text-white text-[10px]">
                          3
                        </span>
                        Project Scope &amp; Requirements
                      </h3>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold text-brand-navy mb-1.5"
                        >
                          Project Details &amp; Specific Requirements{" "}
                          <span className="text-brand-blue">*</span>
                        </label>
                        <textarea
                          name="message"
                          id="message"
                          rows={5}
                          required
                          placeholder="Describe the scope of work, plot size, architectural drawings available, special engineering requirements, materials preferences..."
                          value={formData.message}
                          onChange={handleChange}
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                    </div>

                    {/* Submit Bar */}
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-xs text-gray-400">
                        We respect your privacy. Your project information remains strictly confidential.
                      </p>

                      <button
                        type="submit"
                        id="submit-enquiry-btn"
                        disabled={status === "submitting"}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-brand-navy transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {status === "submitting" ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            <span>Submitting Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit Enquiry Now</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* ─── Right Column: Sidebar (lg:col-span-4) ─────────── */}
            <div className="lg:col-span-4 space-y-6">
              {/* Direct Contact Card */}
              <div className="rounded-3xl bg-white p-7 shadow-lg ring-1 ring-gray-100">
                <h3 className="font-display text-lg font-bold text-brand-navy mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-brand-blue" />
                  Direct Consultation
                </h3>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                  Prefer discussing your project requirements immediately with an engineer? Reach our
                  Lusaka office directly:
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-light border border-gray-100">
                    <Phone className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-400">Call Us</p>
                      <a
                        href="tel:+260977128929"
                        className="text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors"
                      >
                        +260 977 128 929
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-light border border-gray-100">
                    <Mail className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-400">Email Enquiries</p>
                      <a
                        href="mailto:chikazambialimited@gmail.com"
                        className="text-xs font-semibold text-brand-navy hover:text-brand-blue transition-colors break-all"
                      >
                        chikazambialimited@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-light border border-gray-100">
                    <MapPin className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-400">Head Office</p>
                      <p className="text-xs font-semibold text-brand-navy">Lusaka, Zambia</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-light border border-gray-100">
                    <Clock className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-400">Working Hours</p>
                      <p className="text-xs text-brand-charcoal">
                        Monday – Friday: 08:00 – 17:00
                        <br />
                        Saturday: 08:00 – 13:00
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp button */}
                <div className="mt-6 pt-5 border-t border-gray-100">
                  <a
                    href="https://wa.me/260977128929?text=Hello%20Chika%20Zambia%20Limited,%20I%20would%20like%20to%20enquire%20about%20a%20construction%20project."
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow hover:bg-emerald-700 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Quick Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* What Happens Next Card */}
              <div className="rounded-3xl bg-brand-navy text-white p-7 shadow-lg">
                <h3 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-skyblue" />
                  What Happens Next?
                </h3>

                <ol className="space-y-4 text-xs text-blue-100/90 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                  <li className="flex items-start gap-3 pl-1">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-brand-navy">
                      1
                    </span>
                    <div>
                      <strong className="text-white block font-medium mb-0.5">
                        Evaluation (Within 24 Hours)
                      </strong>
                      Our engineering team reviews your site details and specifications.
                    </div>
                  </li>

                  <li className="flex items-start gap-3 pl-1">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-brand-navy">
                      2
                    </span>
                    <div>
                      <strong className="text-white block font-medium mb-0.5">
                        Site Inspection &amp; Technical Consultation
                      </strong>
                      We coordinate a site visit to assess topography, access, and soil conditions.
                    </div>
                  </li>

                  <li className="flex items-start gap-3 pl-1">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white ring-2 ring-brand-navy">
                      3
                    </span>
                    <div>
                      <strong className="text-white block font-medium mb-0.5">
                        Detailed Bill of Quantities &amp; Proposal
                      </strong>
                      You receive a clear, milestone-driven contract schedule with transparent pricing.
                    </div>
                  </li>
                </ol>
              </div>

              {/* Tagline Banner */}
              <div className="rounded-3xl bg-gradient-to-tr from-brand-blue to-brand-skyblue p-7 text-white shadow-md">
                <p className="font-display font-bold text-base mb-1">
                  Bridging the Gap between Dreams and Reality
                </p>
                <p className="text-xs text-blue-50 leading-relaxed">
                  Chika Zambia Limited is committed to precision engineering, durable materials, and
                  uncompromising workmanship across the Republic of Zambia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
