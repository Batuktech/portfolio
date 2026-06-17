export type ArchNode = {
  id: string;
  label: string;
  sub: string;
  /** Position in the 1000x520 SVG viewBox. */
  x: number;
  y: number;
};

export type ArchEdge = { from: string; to: string };

export const archNodes: ArchNode[] = [
  { id: "user", label: "User", sub: "Operator", x: 70, y: 260 },
  { id: "ui", label: "Discord / Web UI", sub: "Commands", x: 270, y: 130 },
  { id: "ui2", label: "Admin Dashboard", sub: "Wizard", x: 270, y: 390 },
  { id: "gateway", label: "Erxes AI Gateway", sub: "Routing", x: 500, y: 260 },
  { id: "mapping", label: "Tenant Mapping", sub: "Bindings", x: 690, y: 130 },
  { id: "runtime", label: "OpenClaw Runtime", sub: "Execution", x: 760, y: 320 },
  { id: "tools", label: "Skills · Plugins · Tools", sub: "Capabilities", x: 940, y: 320 },
];

export const archEdges: ArchEdge[] = [
  { from: "user", to: "ui" },
  { from: "user", to: "ui2" },
  { from: "ui", to: "gateway" },
  { from: "ui2", to: "gateway" },
  { from: "gateway", to: "mapping" },
  { from: "mapping", to: "runtime" },
  { from: "gateway", to: "runtime" },
  { from: "runtime", to: "tools" },
];
