/** Concise "What I Actually Build" cards — the overview before the case studies. */
export type BuildCard = {
  id: string;
  title: string;
  blurb: string;
};

export const whatIBuild: BuildCard[] = [
  {
    id: "cms-saas",
    title: "CMS & SaaS platforms",
    blurb: "Content, customers, automation and AI workflows from one platform.",
  },
  {
    id: "gateways",
    title: "AI assistant gateways",
    blurb: "One shared bot, many tenants, the correct assistant every time.",
  },
  {
    id: "runtime-infra",
    title: "Managed runtime infrastructure",
    blurb: "Provision, health-check and operate assistant runtimes in the cloud.",
  },
  {
    id: "agent-tools",
    title: "Agent tools & skills",
    blurb: "Reasoning agents that use tools and install new capabilities.",
  },
  {
    id: "discord",
    title: "Discord product integrations",
    blurb: "OAuth, channel binding and thread-aware assistant sessions.",
  },
  {
    id: "cloud-deploy",
    title: "Cloud deployment systems",
    blurb: "Containers, certs, scaling and cost — from code to production.",
  },
  {
    id: "creative-web",
    title: "3D animated product websites",
    blurb: "Cinematic, premium dark interfaces that actually ship.",
  },
];

/** "Technical Depth" — proof the work runs deeper than UI. */
export type DepthItem = { label: string; detail: string };

export const technicalDepth: DepthItem[] = [
  { label: "OAuth flows", detail: "Install, consent and guild authorization." },
  { label: "Tenant / channel binding", detail: "Mapping tenants, guilds and channels to runtimes." },
  { label: "Runtime health verification", detail: "URL approval and live health checks." },
  { label: "Provider auth", detail: "Propagating model and gateway credentials securely." },
  { label: "Model configuration", detail: "Kimi setup, adapters and runtime config." },
  { label: "Secure forwarding", detail: "Signed, isolated request routing to runtimes." },
  { label: "GraphQL API design", detail: "agent_api queries and mutations for agent_ui." },
  { label: "Plugin / skill lifecycle", detail: "Search, install, enable, inspect, manage." },
  { label: "Docker / Kubernetes deployment", detail: "Containers and pods on Hetzner nodes." },
  { label: "Production debugging", detail: "Logs, certs, domains, runtime and auth failures." },
];
