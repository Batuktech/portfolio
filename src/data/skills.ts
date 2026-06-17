export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Cinematic, performant interfaces.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Three.js / R3F",
      "shadcn/ui",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs and data that hold up under load.",
    items: ["Node.js", "Express", "GraphQL", "MongoDB", "REST APIs", "OAuth"],
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    blurb: "Runtimes, tools and assistant orchestration.",
    items: [
      "OpenClaw",
      "OpenCode agents",
      "Kimi",
      "Skills / Plugins",
      "Runtime adapters",
      "Assistant sessions",
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    blurb: "From bare metal to orchestrated pods.",
    items: [
      "Docker",
      "Kubernetes",
      "Docker Swarm",
      "Hetzner",
      "nginx",
      "Certbot",
      "PM2",
      "Linux",
    ],
  },
  {
    id: "product",
    title: "Product",
    blurb: "Systems that ship and sell.",
    items: [
      "SaaS workflows",
      "CMS",
      "Admin dashboards",
      "Multi-tenant systems",
      "Automation",
      "Product integrations",
    ],
  },
];
