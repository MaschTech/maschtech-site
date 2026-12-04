import { BentoSection } from "@/components/BentoSection";
import { ClosingAndFooter } from "@/components/ClosingAndFooter";
import { DynamicNavPill } from "@/components/DynamicNavPill";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <DynamicNavPill />
      <main>
        <HeroSection />
        <BentoSection />
        <ProjectsShowcase />
      </main>
      <ClosingAndFooter />
    </div>
  );
}
