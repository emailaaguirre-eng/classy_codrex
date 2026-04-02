import type { HomepageData, SiteSettingsData } from "./types";

/** Used when Sanity is empty or not configured */
export const FALLBACK_SLUG = "home";

export const fallbackSiteSettings: SiteSettingsData = {
  siteTitle: "CoDre-X",
  defaultSeo: {
    metaTitle: "CoDre-X — Digital maker’s mark",
    metaDescription:
      "A signature of exceptional digital work. Precision, atmosphere, and structure—where interfaces, systems, and operations meet craft.",
    keywords: [
      "digital craft",
      "web systems",
      "automation",
      "interfaces",
      "CoDre-X",
    ],
  },
  footer: {
    inscription: "Built to be remembered. Structured to endure.",
    sealPhrase: "The mark appears where craft meets consequence.",
    poweredPrefix: "Powered by",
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
        eyebrow: "Digital maker’s mark",
        headline: "Where systems become signature.",
        subheadline: "Crafted in code. Marked by intent.",
        supportingText:
          "CoDre-X is the quiet seal on work that demands both beauty and backbone—surfaces you want to linger on, systems you never have to fight, and the invisible architecture that holds it all together.",
        ctaLabel: "Read the mark",
        ctaHref: "#meaning",
        motifCaption: "Precision · Atmosphere · Structure",
      },
    },
    {
      _key: "mean1",
      _type: "meaningSection",
      eyebrow: "What CoDre-X means",
      title: "Not a byline. A standard.",
      body: "When “Powered by CoDre-X” appears, it signals more than production—it signals authorship. Custom thinking, disciplined execution, and a refusal to ship anything that feels borrowed or rushed.\n\nIt is the mark of someone who treats digital work as both instrument and inscription: measurable, felt, and built to last beyond the launch date.",
      quote: {
        quote:
          "The best digital work is both invisible and unforgettable—the frame you never notice and the detail you never forget.",
      },
    },
    {
      _key: "cap1",
      _type: "capabilitiesSection",
      eyebrow: "Constellation",
      title: "Disciplines, not deliverables.",
      introduction:
        "Work clusters where strategy, interface, and infrastructure overlap—without collapsing into a generic services grid.",
      groups: [
        {
          title: "Digital Surfaces",
          summary: "Premium sites, branded experiences, and interfaces with atmosphere.",
          signals: [
            "Editorial rhythm & typographic discipline",
            "Responsive systems with intentional motion",
            "Brand-native components, not theme residue",
          ],
        },
        {
          title: "Intelligent Systems",
          summary: "AI-assisted utilities, decision support, and human-centered automation.",
          signals: [
            "Assisted workflows that preserve judgment",
            "Structured prompts and guard-railed tools",
            "Interfaces that teach as they perform",
          ],
        },
        {
          title: "Workflow Architecture",
          summary: "Portals, handoffs, and operational clarity across teams.",
          signals: [
            "Role-aware journeys",
            "Status, ownership, and auditability",
            "Reduced friction without reduced rigor",
          ],
        },
        {
          title: "Automation & Precision",
          summary: "Repeatable processes encoded with care for edge cases.",
          signals: [
            "Notifications that respect attention",
            "Integration seams you can trust",
            "Documentation as part of the build",
          ],
        },
        {
          title: "Interfaces with Atmosphere",
          summary: "Dashboards and internal tools that feel considered, not utilitarian by accident.",
          signals: [
            "Density without noise",
            "Hierarchy you can scan in seconds",
            "Dark-mode calm where it matters",
          ],
        },
        {
          title: "Operational Design",
          summary: "Infrastructure, cleanup, and modernization with taste.",
          signals: [
            "Technical debt addressed, not disguised",
            "Migration paths that protect uptime",
            "Environments that invite maintenance",
          ],
        },
      ],
    },
    {
      _key: "sig1",
      _type: "signalsSection",
      eyebrow: "Selected signals",
      title: "Authorship without the case-study theater.",
      introduction:
        "No fabricated logos. No hollow metrics. Only signals—kinds of work where CoDre-X is the caliber of thinking behind the screen.",
      signals: [
        {
          title: "High-trust service presence",
          category: "Surface",
          descriptor:
            "A flagship site for a premium service business—clarity first, warmth second, conversion woven into the narrative rather than bolted on.",
        },
        {
          title: "Operations dashboard",
          category: "System",
          descriptor:
            "A branded internal console where state, responsibility, and next actions are obvious at a glance.",
        },
        {
          title: "Interactive portal",
          category: "Portal",
          descriptor:
            "A client-facing gateway with progressive disclosure—simple until it needs to be deep.",
        },
        {
          title: "Automation-heavy workflow",
          category: "Automation",
          descriptor:
            "Handoffs, reminders, and validations encoded so teams stop improvising the process.",
        },
        {
          title: "Conversion landing",
          category: "Surface",
          descriptor:
            "A single-scenario page with editorial tension: one story, one action, no clutter.",
        },
        {
          title: "AI-assisted utility",
          category: "Intelligence",
          descriptor:
            "A focused tool that accelerates judgment instead of replacing it—guardrails included.",
        },
      ],
    },
    {
      _key: "phi1",
      _type: "buildPhilosophySection",
      content: {
        eyebrow: "Build philosophy",
        title: "Structure is a form of care.",
        introduction:
          "CoDre-X treats every layer of the stack as part of the experience—from the first pixel to the last log line.",
        pillars: [
          {
            title: "Structure matters",
            body: "Order in the codebase becomes calm in the product. Naming, boundaries, and contracts are part of the interface.",
          },
          {
            title: "Details matter",
            body: "Micro-interactions, loading states, and error copy are not polish—they are the product admitting it respects the user.",
          },
          {
            title: "Invisible systems matter",
            body: "Caching, queues, and permissions should feel inevitable. Nobody should see the scaffolding shake.",
          },
          {
            title: "Tools should feel good",
            body: "Internal software deserves the same empathy as customer-facing work—especially because it is used daily.",
          },
          {
            title: "Beauty and utility are allies",
            body: "Atmosphere without function is decoration. Function without atmosphere is fatigue. CoDre-X pursues both.",
          },
        ],
        quote: {
          quote: "Luxury is not excess. It is the absence of friction you did not earn.",
          attribution: "",
        },
      },
    },
    {
      _key: "exp1",
      _type: "experimentsSection",
      eyebrow: "Forward signal",
      title: "Experiments in motion.",
      lead: "CoDre-X continues in prototypes, private interfaces, and systems that never see a marketing page—work that sharpens the next public build.",
      items: [
        { title: "Living design tokens", note: "Cross-surface theming with runtime discipline." },
        { title: "Narrative CMS patterns", note: "Editorial layouts driven by structured content, not rigid templates." },
        { title: "Operational copilots", note: "Human-in-the-loop assistants scoped to real tasks." },
      ],
    },
  ],
};
