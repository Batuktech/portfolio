export type StoryStep = {
  id: string;
  index: string;
  layer: string;
  title: string;
  body: string;
};

export const storySteps: StoryStep[] = [
  {
    id: "idea",
    index: "01",
    layer: "Product / CMS",
    title: "It starts as a product worth shipping",
    body: "A CMS and SaaS platform where a team manages content, customers and AI-powered workflows — and where an assistant needs to actually do work, not just chat.",
  },
  {
    id: "backend",
    index: "02",
    layer: "Backend / API",
    title: "Data, contracts and APIs",
    body: "agent_api over GraphQL, MongoDB models and runtime diagnostics — the durable core that agent_ui and every runtime binds to.",
  },
  {
    id: "gateway",
    index: "03",
    layer: "Gateway",
    title: "One door, many tenants",
    body: "The Erxes AI Assistant Gateway authenticates, maps tenant → assistant → runtime, and routes every command to the right place.",
  },
  {
    id: "runtime",
    index: "04",
    layer: "Runtime / Skills",
    title: "Assistants that run real jobs",
    body: "Managed OpenClaw runtimes provision on demand, search/install/enable skills and plugins at runtime, and keep sessions alive across long-running work.",
  },
  {
    id: "interface",
    index: "05",
    layer: "Discord / Web UI",
    title: "Where people actually work",
    body: "Discord slash commands and web dashboards — isolated threads, session continuity, and a clean admin wizard.",
  },
  {
    id: "cloud",
    index: "06",
    layer: "Cloud infrastructure",
    title: "Scale it, then make it cheap",
    body: "Hetzner, Docker and Kubernetes pods — consolidating fleets into orchestrated clusters that scale without runaway cost.",
  },
];
