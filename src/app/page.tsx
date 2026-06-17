import Hero from "@/components/Hero";
import StoryTimeline from "@/components/StoryTimeline";
import WhatIBuild from "@/components/WhatIBuild";
import Projects from "@/components/Projects";
import ArchitectureMap from "@/components/ArchitectureMap";
import TechnicalDepth from "@/components/TechnicalDepth";
import SkillsGrid from "@/components/SkillsGrid";
import Philosophy from "@/components/Philosophy";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StoryTimeline />
      <WhatIBuild />
      <Projects />
      <ArchitectureMap />
      <TechnicalDepth />
      <SkillsGrid />
      <Philosophy />
      <ContactCTA />
    </>
  );
}
