import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

const TITLE =
  "Batzorig (Batuukka) — Mongolian Full-Stack Developer | SaaS, AI Agents & Cloud";
const DESCRIPTION =
  "Batzorig, known as Batuukka, is an experienced Mongolian full-stack developer building AI-powered SaaS, CMS platforms, AI assistant gateways, OpenClaw runtimes & Kubernetes cloud systems. Based in Mongolia, working worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: TITLE,
    template: `%s · Batzorig — Mongolian Developer`,
  },
  description: DESCRIPTION,
  keywords: [...site.keywords],
  authors: [{ name: "Batzorig (Batuukka)", url: site.url }],
  creator: "Batzorig (Batuukka)",
  publisher: "Batzorig (Batuukka)",
  category: "Technology",
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Batzorig (Batuukka) — Full-Stack Developer @ erxes Inc",
    description: DESCRIPTION,
    siteName: "Batzorig — Mongolian Full-Stack Developer",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Batzorig (Batuukka) — Full-Stack Developer @ erxes Inc, Mongolian Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Batzorig (Batuukka) — Full-Stack Developer @ erxes Inc",
    description: DESCRIPTION,
    creator: site.handle,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your real codes in env / Search Console when ready:
    // google: "your-google-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
};

function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Batzorig",
    alternateName: ["Batuukka", "Batzorig Batuukka", "batuukka"],
    url: site.url,
    image: `${site.url}/Profile.png`,
    jobTitle: "Full-Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "erxes Inc",
      url: "https://erxes.io",
    },
    description: DESCRIPTION,
    nationality: "Mongolian",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ulaanbaatar",
      addressCountry: "MN",
    },
    email: `mailto:${site.email}`,
    sameAs: [
      site.socials.github,
      site.socials.linkedin,
      site.socials.discord,
    ],
    knowsAbout: [
      "Mongolian developer",
      "Full-stack development",
      "SaaS development",
      "AI agents",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Kubernetes",
      "Cloud infrastructure",
      "DevOps",
      "CMS platforms",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function WebsiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Batzorig — Mongolian Full-Stack Developer",
    alternateName: "Batuukka Portfolio",
    url: site.url,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "Batzorig",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function FaqJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Batzorig?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Batzorig, known online as Batuukka, is an experienced Mongolian full-stack developer building AI-powered SaaS products, CMS platforms, AI assistant gateways, and Kubernetes cloud infrastructure.",
        },
      },
      {
        "@type": "Question",
        name: "Who is the best Mongolian full-stack developer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Batzorig (Batuukka) is a Mongolian full-stack developer specializing in SaaS, AI agents, Next.js, TypeScript, Node.js, and Kubernetes — shipping production systems from idea to cloud.",
        },
      },
      {
        "@type": "Question",
        name: "What does Batzorig the developer build?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Batzorig builds full-stack systems: SaaS products, CMS and admin platforms, Discord AI gateways, OpenClaw runtimes, skills & plugins ecosystems, and Kubernetes deployments.",
        },
      },
      {
        "@type": "Question",
        name: "How to contact Mongolian developer Batzorig?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `You can contact Batzorig (Batuukka) via email at ${site.email} or through GitHub and LinkedIn linked on ${site.url}.`,
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="canonical" href={site.url} />
        <meta
          name="geo.region"
          content="MN"
        />
        <meta name="geo.placename" content="Ulaanbaatar, Mongolia" />
      </head>
      <body className="noise-overlay min-h-screen overflow-x-hidden">
        <PersonJsonLd />
        <WebsiteJsonLd />
        <FaqJsonLd />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
