export type Project = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  detail: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "erxes-platform",
    title: "Erxes CMS & SaaS Platform",
    kicker: "Product platform",
    description:
      "CMS, admin dashboards, SaaS workflows, plugin architecture, and enterprise product integration.",
    detail:
      "I work on CMS and SaaS systems that help teams manage content, customers, automation and AI-powered workflows from one platform — plugin-based, multi-tenant, and production-grade.",
    tags: ["CMS", "SaaS", "React", "GraphQL", "Plugins", "Admin UI"],
    metrics: [
      { label: "Architecture", value: "Plugin-based" },
      { label: "Tenancy", value: "Multi-tenant" },
      { label: "Surface", value: "Admin UI" },
    ],
    accent: "#66FF66",
  },
  {
    id: "erxes-gateway",
    title: "Erxes AI Assistant Gateway",
    kicker: "Multi-tenant routing",
    description:
      "Multi-tenant Discord gateway connecting one shared bot to many SaaS AI assistants.",
    detail:
      "One official Discord bot routes /assistant commands to the correct assistant runtime per tenant — OAuth install, signature verification, tenant/guild/channel/thread mapping, session continuity, thread isolation and long-running jobs over secure runtime forwarding.",
    tags: ["Discord", "OAuth", "Express", "TypeScript", "MongoDB", "OpenClaw"],
    metrics: [
      { label: "Bot", value: "One shared" },
      { label: "Routing", value: "Per-tenant" },
      { label: "Sessions", value: "Persistent" },
    ],
    accent: "#00FF40",
  },
  {
    id: "openclaw-deployer",
    title: "Managed OpenClaw Deployer",
    kicker: "Cloud provisioning",
    description:
      "Automated cloud provisioning system for OpenClaw assistant runtimes with health checks, diagnostics, and runtime management.",
    detail:
      "Provisions runtimes on Hetzner, approves runtime URLs, runs health checks, wires the OpenClaw gateway and adapters, propagates Kimi model auth, and exposes diagnostics plus skills/plugins management endpoints.",
    tags: ["OpenClaw", "Hetzner", "Node.js", "Kimi", "Runtime APIs", "DevOps"],
    metrics: [
      { label: "Provision", value: "Automated" },
      { label: "Health", value: "Verified" },
      { label: "Hosting", value: "Scalable" },
    ],
    accent: "#32CD32",
  },
  {
    id: "openclaw-agents",
    title: "OpenCode / OpenClaw Agents",
    kicker: "Tool-using agents",
    description:
      "Tool-using AI agents with runtime sessions, web/Discord parity, sub-agent workflows, and coding-agent style automation.",
    detail:
      "Agent systems that reason, use tools, install capabilities, connect to SaaS data and operate through web or Discord — runtime adapters, persistent sessions, sub-agents and chat-to-action workflows.",
    tags: ["Agents", "OpenClaw", "OpenCode", "Tools", "Runtime", "Automation"],
    metrics: [
      { label: "Interface", value: "Web + Discord" },
      { label: "Tools", value: "Runtime" },
      { label: "Workflows", value: "Chat-to-action" },
    ],
    accent: "#00FF40",
  },
  {
    id: "skills-ecosystem",
    title: "Skills & Plugin Ecosystem",
    kicker: "Capability runtime",
    description:
      "Runtime capability system for searching, installing, enabling, inspecting, and managing assistant skills/plugins.",
    detail:
      "Capabilities aren't hardcoded — they're searched, installed, enabled, inspected and managed at runtime. Plugin doctor/inspect flows, ClawHub publishing and secure plugin handling let assistants gain new abilities safely.",
    tags: ["Skills", "Plugins", "ClawHub", "Runtime Management", "Security"],
    metrics: [
      { label: "Lifecycle", value: "Runtime" },
      { label: "Source", value: "ClawHub" },
      { label: "Handling", value: "Secure" },
    ],
    accent: "#74C365",
  },
  {
    id: "erxes-integration",
    title: "Erxes AI Backend & UI Integration",
    kicker: "Backend + UI depth",
    description:
      "GraphQL APIs, agent_api, agent_ui, managed deployment wizard, diagnostics UI, and Discord connection flows.",
    detail:
      "agent_api and agent_ui wired through GraphQL queries and mutations — a managed assistant deployment wizard, runtime diagnostics UI, skills/plugins UI, Discord install/connect, channel binding and owner/admin flows.",
    tags: ["GraphQL", "React", "TypeScript", "SaaS", "Admin Dashboard"],
    metrics: [
      { label: "APIs", value: "GraphQL" },
      { label: "Wizard", value: "Guided" },
      { label: "Flows", value: "Owner/Admin" },
    ],
    accent: "#66FF66",
  },
  {
    id: "cost-optimization",
    title: "Cloud Cost Optimization / Kubernetes",
    kicker: "Infra consolidation",
    description:
      "Moving from many separate assistant servers toward Kubernetes pods on large Hetzner machines for lower cost and better scale.",
    detail:
      "Consolidating fleets of OpenClaw servers into pod clusters on large Hetzner nodes — Docker, nginx, health checks and orchestration tuned for density, scale and predictable cost.",
    tags: ["Kubernetes", "Docker", "Hetzner", "nginx", "MongoDB", "Scaling"],
    metrics: [
      { label: "Cost", value: "Lower" },
      { label: "Density", value: "Higher" },
      { label: "Isolation", value: "Kept" },
    ],
    accent: "#32CD32",
  },
  {
    id: "creative-3d",
    title: "Creative 3D Frontend Systems",
    kicker: "Cinematic frontend",
    description:
      "Cinematic landing pages, GSAP storytelling, 3D infrastructure maps, and premium dark SaaS interfaces.",
    detail:
      "Design-to-code cinematic web — 3D landing pages, GSAP scroll storytelling, animated infrastructure maps and premium UI prototypes. This site is one of them.",
    tags: ["Next.js", "GSAP", "Three.js", "Tailwind", "Motion"],
    metrics: [
      { label: "Style", value: "Cinematic" },
      { label: "Build", value: "Design-to-code" },
      { label: "Motion", value: "GSAP + 3D" },
    ],
    accent: "#66FF66",
  },
];
