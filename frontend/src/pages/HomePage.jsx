import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import EnquiriesCTASection from "../components/EnquiriesCTASection";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <ServicesSection />
      <AboutSection />
      <ProjectsSection />
      <EnquiriesCTASection />
    </div>
  );
}
