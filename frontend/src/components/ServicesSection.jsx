import { Building2, HardHat, Wrench, ChevronRight } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const services = [
  {
    id: 1,
    title: "Building Construction Works",
    description:
      "Full-cycle residential, commercial, and institutional construction — from foundations to finishing with uncompromising quality.",
    icon: Building2,
  },
  {
    id: 2,
    title: "Civil & Mechanical Works",
    description:
      "Infrastructure development, civil engineering solutions, and mechanical installations built to the highest industry standards.",
    icon: Wrench,
  },
  {
    id: 3,
    title: "Project Supervision",
    description:
      "Expert on-site oversight, quality control, and coordination to ensure your project is delivered on time and within budget.",
    icon: HardHat,
  },
];

export default function ServicesSection() {
  const { navigate } = useNavigation();
  return (
    <section id="services" className="bg-brand-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-blue mb-3">
            Our Expertise
          </h2>
          <p className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Everything You Need to Build Better
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            From initial planning through to final handover, we provide comprehensive
            construction services across Zambia bridging the gap between dreams and reality.
          </p>
        </div>

        {/* Service cards */}
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className="flex flex-col group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:ring-brand-blue/30"
                >
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-brand-navy">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 group-hover:bg-brand-blue transition-colors duration-300">
                      <Icon
                        className="h-6 w-6 text-brand-blue group-hover:text-white transition-colors duration-300"
                        aria-hidden="true"
                      />
                    </div>
                    {service.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{service.description}</p>
                    <p className="mt-6">
                      <button
                        onClick={() => navigate("/enquiries")}
                        className="text-sm font-semibold leading-6 text-brand-blue flex items-center gap-1 hover:text-brand-navy transition-colors cursor-pointer"
                      >
                        <span>Enquire now</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </p>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
