import ContactSection from "@/components/section/contact-section";
import { CompetitionsSection } from "@/components/section/competitions-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import HeroSection from "@/components/section/hero-section";
import AboutSection from "@/components/section/about-section";
import { EducationSection } from "@/components/section/education-section";
import { SkillsSection } from "@/components/section/skills-section";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";

export default function Page() {
  return (
    <main className="relative w-full bg-background min-h-screen font-sans">

      {/* Main Content (Scrolls over the footer) */}
      <div className="relative z-10 w-full flex flex-col bg-background mb-[100vh] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] rounded-b-[2rem] md:rounded-b-[3rem] overflow-hidden">

        <HeroSection />

        <AboutSection />

        {/* Education Section */}
        <EducationSection />

        {/* Work Section */}
        <Container id="experience" className="py-16 md:py-24 lg:py-32">
          <div className="flex flex-col gap-12">
            <SectionHeader
              eyebrow="Karya pilihan"
              title="Proyek Profesional."
              description="Menampilkan proyek-proyek yang saya kembangkan dari kebutuhan nyata, mulai dari proses perancangan hingga implementasi solusi yang fungsional dan berdampak"
            />
            <WorkSection />
          </div>
        </Container>

        {/* Projects Section */}
        <ProjectsSection />

        {/* Competitions Section */}
        <div className="w-full mx-auto">
          <CompetitionsSection />
        </div>

        {/* Skills Section */}
        <SkillsSection />

        {/* Add some padding at the bottom of skills so it breathes before the cut */}
        <div className="h-16 md:h-24 bg-background w-full"></div>
      </div>

      {/* Footer (Curtain Reveal) */}
      <div className="fixed bottom-0 left-0 w-full h-screen z-0">
        <ContactSection />
      </div>

    </main>
  );
}
