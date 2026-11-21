import { Eye, Target, CheckCircle } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export default function AboutSection() {
  const { navigate } = useNavigation();
  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section label */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-blue mb-3">
            Who We Are
          </h2>
          <p className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Bridging the Gap Between Dreams and Reality
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Vision & Mission cards */}
          <div className="space-y-8">
            {/* Vision */}
            <div
              id="about-vision"
              className="group relative rounded-2xl bg-brand-light border border-gray-200 p-8 hover:border-brand-blue/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 group-hover:bg-brand-blue transition-colors duration-300">
                  <Eye className="h-6 w-6 text-brand-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy font-display">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Chika Zambia Limited's vision is to be the <strong className="text-brand-navy">company of choice</strong> for
                value minded clients by virtue of bridging that important gap between dreams and reality.
              </p>
            </div>

            {/* Mission */}
            <div
              id="about-mission"
              className="group relative rounded-2xl bg-brand-light border border-gray-200 p-8 hover:border-brand-blue/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/10 group-hover:bg-brand-navy transition-colors duration-300">
                  <Target className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy font-display">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Chika Zambia Limited's mission is to provide the{" "}
                <strong className="text-brand-navy">highest quality construction workmanship</strong> possible to deliver
                successful projects.
              </p>
            </div>
          </div>

          {/* Right — Key values / why choose us */}
          <div>
            <h3 className="font-display text-2xl font-bold text-brand-navy mb-8">
              Why Choose Chika Zambia?
            </h3>
            <ul className="space-y-5">
              {[
                "Proven track record across residential, commercial & civil projects",
                "Committed to delivering on time and within budget",
                "Highly skilled workforce with decades of combined experience",
                "Full transparency from project inception to handover",
                "Zambia's trusted partner for quality construction",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-brand-blue flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10">
              <button
                onClick={() => navigate("/enquiries")}
                id="about-cta"
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3 text-sm font-semibold text-white shadow hover:bg-brand-blue transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
              >
                Start Your Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
