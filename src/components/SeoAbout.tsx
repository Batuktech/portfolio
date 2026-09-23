import { site } from "@/data/site";

/**
 * Keyword-targeted SEO copy. Visually subtle, semantically rich:
 * targets "mongolian developer", "batzorig developer",
 * "fullstack mongolian developer", "experienced mongolian developer", "batzorig".
 */
const FAQS = [
  {
    q: "Who is Batzorig?",
    a: "Batzorig, known online as Batuukka, is an experienced Mongolian full-stack developer building AI-powered SaaS products, CMS and admin platforms, AI assistant gateways, OpenClaw runtimes, and Kubernetes cloud infrastructure. Based in Mongolia, working worldwide.",
  },
  {
    q: "Who is Batuukka developer?",
    a: "Batuukka is the developer handle of Batzorig — a Mongolian developer specializing in Next.js, TypeScript, Node.js, AI agents, SaaS, and cloud infrastructure. Every project on this site was designed, built, and shipped by Batzorig (Batuukka).",
  },
  {
    q: "What does this experienced Mongolian developer build?",
    a: "As a full-stack Mongolian developer, Batzorig builds production systems end to end: SaaS products, CMS platforms, admin dashboards, Discord AI gateways, OpenClaw runtimes, skills & plugins ecosystems, and Kubernetes deployments — from idea to production.",
  },
  {
    q: "How do I hire Mongolian full-stack developer Batzorig?",
    a: `Email Batzorig directly at ${site.email}, or connect on GitHub and LinkedIn. He works with startups and teams worldwide, remotely from Mongolia.`,
  },
];

export default function SeoAbout() {
  return (
    <section
      id="about-batzorig"
      aria-label="About Batzorig — Mongolian full-stack developer"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-core-bright/70">
          About
        </p>
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Batzorig (Batuukka) — experienced Mongolian full-stack developer
        </h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-sage-200/70">
          <p>
            I&apos;m <strong className="text-white">Batzorig</strong>, known as{" "}
            <strong className="text-white">Batuukka</strong> — a{" "}
            <strong className="text-white">
              Mongolian full-stack developer
            </strong>{" "}
            based in Mongolia, working with teams worldwide. I specialize in
            SaaS products, AI agents, CMS platforms, admin dashboards, and
            cloud infrastructure with Next.js, React, TypeScript, Node.js, and
            Kubernetes.
          </p>
          <p>
            If you searched for{" "}
            <em>
              &ldquo;Mongolian developer&rdquo;, &ldquo;Batzorig
              developer&rdquo;, &ldquo;fullstack Mongolian developer&rdquo;, or
              &ldquo;experienced Mongolian developer&rdquo;
            </em>{" "}
            — you&apos;re in the right place. This portfolio documents the
            production systems I design, build, deploy, and scale.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {FAQS.map((f) => (
            <div
              key={f.q}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
            >
              <h3 className="text-sm font-semibold text-white">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sage-200/70">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
