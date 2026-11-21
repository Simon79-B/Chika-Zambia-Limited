import { MapPin, CheckCircle, Clock } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const projects = [
  {
    id: 1,
    title: "Lusaka Commercial Centre",
    location: "Lusaka, Zambia",
    category: "Commercial Construction",
    imageUrl: "/project-1.jpg",
    status: "completed",
  },
  {
    id: 2,
    title: "Ndola Residential Complex",
    location: "Ndola, Zambia",
    category: "Residential Construction",
    imageUrl: "/project-2.jpg",
    status: "active",
  },
  {
    id: 3,
    title: "Kitwe Municipal Building",
    location: "Kitwe, Zambia",
    category: "Civil Works",
    imageUrl: "/project-3.jpg",
    status: "completed",
  },
];

const statusConfig = {
  completed: {
    label: "Completed",
    icon: CheckCircle,
    classes: "bg-brand-blue text-white",
  },
  active: {
    label: "In Progress",
    icon: Clock,
    classes: "bg-brand-navy text-white",
  },
};

export default function ProjectsSection() {
  const { navigate } = useNavigation();
  return (
    <section id="projects" className="py-24 sm:py-32 bg-brand-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-blue mb-3">
            Portfolio
          </h2>
          <p className="font-display mt-2 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Featured Projects
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            A showcase of our workmanship from residential builds to large scale civil works across Zambia.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const { label, icon: StatusIcon, classes } = statusConfig[project.status];
            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="group relative overflow-hidden rounded-2xl bg-gray-200 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <div className="aspect-[4/3] w-full">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentNode.style.background =
                        "linear-gradient(135deg, #1a2540 0%, #1565C0 100%)";
                    }}
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/50 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Top badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-medium text-white/80 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${classes}`}>
                      <StatusIcon className="w-3 h-3" />
                      {label}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white font-display">{project.title}</h3>
                  <p className="flex items-center gap-1.5 text-gray-300 text-sm mt-2">
                    <MapPin className="w-3.5 h-3.5 text-brand-skyblue flex-shrink-0" />
                    {project.location}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <button
            onClick={() => navigate("/enquiries")}
            id="projects-enquire-btn"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-blue text-brand-blue px-8 py-3 text-sm font-semibold hover:bg-brand-blue hover:text-white transition-all duration-300 cursor-pointer"
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
