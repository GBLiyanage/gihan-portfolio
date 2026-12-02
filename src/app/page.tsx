import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSkillsSection } from "@/components/AboutSkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#06080d] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <AboutSkillsSection />
        <ExperienceSection />
        <ContactFooter />
      </main>
    </div>
  );
}
