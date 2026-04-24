import type { HomepageData, SiteSettingsData } from "./types";

/** Used when Sanity is empty or not configured */
export const FALLBACK_SLUG = "home";

export const fallbackSiteSettings: SiteSettingsData = {
  siteTitle: "CoDre-X",
  defaultSeo: {
    metaTitle: "CoDre-X — Premium development mark by B&D Servicing",
    metaDescription:
      "CoDre-X is the premium development mark of B&D Servicing, delivering high-trust websites, web applications, automation, and operational systems.",
    keywords: [
      "digital craft",
      "web systems",
      "automation",
      "interfaces",
      "CoDre-X",
    ],
  },
  footer: {
    inscription: "Premium digital systems, authored with precision.",
    sealPhrase: "CoDre-X is the premium development mark of B&D Servicing.",
    poweredPrefix: "A mark of",
    brandName: "CoDre-X",
    glyphLabel: "CoDre-X monogram",
  },
};

export const fallbackHomepage: HomepageData = {
  title: "Homepage",
  slug: { current: FALLBACK_SLUG },
  seo: fallbackSiteSettings.defaultSeo,
  sections: [
    {
      _key: "hero1",
      _type: "heroSection",
      hero: {
        eyebrow: "Premium development services",
        headline: "CoDre-X is where premium digital development meets business clarity.",
        subheadline: "The signature standard of B&D Servicing.",
        supportingText:
          "CoDre-X is B&D Servicing’s premium development standard for high-trust websites, web applications, automation, and operational systems built to perform and endure.",
        ctaLabel: "Book a discovery call",
        ctaHref: "#meaning",
        motifCaption: "Precision · Atmosphere · Structure",
      },
    },
    {
      _key: "mean1",
      _type: "meaningSection",
      eyebrow: "What the mark means",
      title: "A premium standard inside B&D Servicing.",
      body: "CoDre-X is not a separate agency; it is B&D Servicing’s quality standard across every delivery.\n\nClients can expect thoughtful design, disciplined engineering, and dependable execution from discovery through launch and support.",
      quote: {
        quote: "Premium work should feel clear on day one and stay reliable long after launch.",
      },
    },
    {
      _key: "cap1",
      _type: "capabilitiesSection",
      eyebrow: "Capabilities",
      title: "Full-stack services built for outcomes.",
      introduction:
        "From customer-facing surfaces to internal systems, each engagement is shaped around measurable outcomes: faster delivery, stronger conversion, operational efficiency, maintainability, and reliability.",
      groups: [
        {
          title: "Websites & Digital Experiences",
          summary: "Premium web presence designed to strengthen trust and increase qualified conversion.",
          signals: [
            "Clear messaging architecture that guides decisions",
            "Responsive UI systems with intentional motion and speed",
            "Conversion-focused page structure without visual compromise",
          ],
        },
        {
          title: "Web Applications",
          summary: "Custom applications that reduce process friction and improve team velocity.",
          signals: [
            "Role-aware workflows and secure access models",
            "Frontend and backend architecture aligned to growth",
            "Maintainable codebases with clear boundaries and handoff readiness",
          ],
        },
        {
          title: "Operational Systems & Portals",
          summary: "Internal tools and client portals that make status, ownership, and next actions obvious.",
          signals: [
            "Structured handoffs and audit-friendly process visibility",
            "Dashboards that improve daily clarity and accountability",
            "Reduced manual overhead without sacrificing control",
          ],
        },
        {
          title: "Automation & Integrations",
          summary: "Reliable automations and integrations that remove repetitive work and reduce errors.",
          signals: [
            "Event-driven flows, notifications, and validation logic",
            "API and data integrations built for stability",
            "Operational documentation included as part of delivery",
          ],
        },
        {
          title: "Local & Specialized Software",
          summary: "Purpose-built software for teams that need tighter workflows beyond browser-first defaults.",
          signals: [
            "Task-focused interfaces designed for operational speed",
            "Systems tailored to real environments and edge cases",
            "Long-term maintainability with practical deployment strategy",
          ],
        },
        {
          title: "Modernization & Reliability",
          summary: "Legacy cleanup and platform hardening that improve uptime, confidence, and change velocity.",
          signals: [
            "Technical debt reduction with staged migration plans",
            "Performance and reliability tuning across the stack",
            "Environments that are easier to maintain and extend",
          ],
        },
      ],
    },
    {
      _key: "sig1",
      _type: "signalsSection",
      eyebrow: "Representative work",
      title: "Selected engagements.",
      introduction:
        "Examples of where the CoDre-X standard is applied through B&D Servicing engagements, with a focus on measurable business value.",
      signals: [
        {
          title: "High-trust service presence",
          category: "Surface",
          descriptor:
            "A premium service website structured to build trust quickly and improve qualified lead conversion.",
        },
        {
          title: "Operations dashboard",
          category: "System",
          descriptor:
            "An internal dashboard that makes ownership, status, and priorities clear in seconds.",
        },
        {
          title: "Interactive portal",
          category: "Portal",
          descriptor:
            "A client portal with guided complexity, improving service transparency and reducing support load.",
        },
        {
          title: "Automation-heavy workflow",
          category: "Automation",
          descriptor:
            "Workflow automation that standardizes handoffs, cuts manual repetition, and improves consistency.",
        },
        {
          title: "Conversion landing",
          category: "Surface",
          descriptor:
            "A focused landing experience engineered around one story, one action, and one measurable conversion goal.",
        },
        {
          title: "AI-assisted utility",
          category: "Intelligence",
          descriptor:
            "An AI-assisted internal utility that speeds decisions with practical guardrails and human oversight.",
        },
      ],
    },
    {
      _key: "phi1",
      _type: "buildPhilosophySection",
      content: {
        eyebrow: "How we build",
        title: "Premium delivery is process plus craft.",
        introduction:
          "Every engagement follows a clear full-stack approach: strategy, architecture, implementation, launch, and continuous improvement.",
        pillars: [
          {
            title: "Clarity before complexity",
            body: "Scope, constraints, and success criteria are defined early so teams move faster with fewer surprises.",
          },
          {
            title: "Design that performs",
            body: "Visual quality and UX precision are tied to outcomes such as trust, usability, and conversion.",
          },
          {
            title: "Engineering for reliability",
            body: "Architecture, permissions, integrations, and data flows are built for stability under real operating conditions.",
          },
          {
            title: "Operational efficiency",
            body: "Automation and tooling reduce repetitive effort, increase consistency, and protect team focus.",
          },
          {
            title: "Maintainable by design",
            body: "Documentation, code structure, and deployment decisions are planned for long-term maintainability.",
          },
        ],
        quote: {
          quote: "The premium standard is simple: clear outcomes, refined execution, and dependable systems.",
          attribution: "",
        },
      },
    },
    {
      _key: "exp1",
      _type: "experimentsSection",
      eyebrow: "Next step",
      title: "Start the right build.",
      lead: "Whether you need a premium website, a custom application, or operational automation, B&D Servicing can scope the right path under the CoDre-X standard.",
      items: [
        { title: "Book a discovery call", note: "Align goals, constraints, and timeline with a senior full-stack perspective." },
        { title: "Request a scope brief", note: "Receive a structured recommendation for architecture, phases, and investment." },
        { title: "Discuss your build", note: "Review your current stack and identify the fastest path to durable improvement." },
      ],
    },
  ],
};
