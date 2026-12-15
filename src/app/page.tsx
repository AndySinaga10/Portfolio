import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import EducationSection from "@/components/sections/EducationSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  // overflow-x-clip hides sideways overflow without making a scroll container,
  // which overflow-x-hidden would, and that would stop the sticky hero.
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-clip">
      <Navbar />
      <main className="flex-1 w-full">
        <HeroSection />
        {/* On large screens the hero stays put and everything after it slides up over it. */}
        <div className="relative z-10">
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
