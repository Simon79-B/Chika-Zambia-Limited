import { Building2, HardHat, Ruler } from "lucide-react";

const services = [
  {
    title: "Building Construction",
    description: "Residential, commercial, and institutional construction work.",
    icon: Building2
  },
  {
    title: "Project Supervision",
    description: "Site coordination, quality checks, and progress tracking.",
    icon: HardHat
  },
  {
    title: "Planning and Estimates",
    description: "Material planning, measurements, and construction estimates.",
    icon: Ruler
  }
];

export default function App() {
  return (
    <main className="min-h-screen bg-stone-50 text-brand-charcoal">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-gold">
            Construction company
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-normal text-brand-green sm:text-6xl">
            Chika Zambia Limited
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
            A modern web platform for showcasing construction services, managing
            project enquiries, and supporting future business operations.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
              >
                <Icon className="h-8 w-8 text-brand-green" aria-hidden="true" />
                <h2 className="mt-5 text-xl font-semibold">{service.title}</h2>
                <p className="mt-3 leading-7 text-stone-600">{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

