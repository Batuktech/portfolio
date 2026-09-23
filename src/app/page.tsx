import Hero from "@/components/Hero";
import StoryTimeline from "@/components/StoryTimeline";
import WhatIBuild from "@/components/WhatIBuild";
import Projects from "@/components/Projects";
import ArchitectureMap from "@/components/ArchitectureMap";
import TechnicalDepth from "@/components/TechnicalDepth";
import SkillsGrid from "@/components/SkillsGrid";
import Philosophy from "@/components/Philosophy";
import ContactCTA from "@/components/ContactCTA";
import SeoAbout from "@/components/SeoAbout";
import { site } from "@/data/site";

export const metadata = {
  title:
    "Batzorig (Batuukka) — Mongolian Full-Stack Developer | SaaS, AI Agents & Cloud",
  description:
    "Batzorig, known as Batuukka, is an experienced Mongolian full-stack developer building AI-powered SaaS, CMS platforms, AI assistant gateways, OpenClaw runtimes & Kubernetes cloud systems. Based in Mongolia, working worldwide.",
  alternates: { canonical: site.url },
};

export default function Home() {
  return (
    <>
      <Hero />
      <SeoAbout />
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
