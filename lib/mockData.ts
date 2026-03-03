import type { Conference } from "./types";

export const mockConferences: Conference[] = [
  {
    id: "react-summit-2026",
    title: "React Summit 2026",
    tagline: "The Future of React & Frontend Engineering",
    description:
      "Join industry leaders to explore the next wave of React innovation and modern frontend architectures.",
    location: "San Francisco, CA",
    date: "2026-05-12",
    tags: ["React", "Frontend", "JavaScript"],
    agenda: [
      "Opening Keynote",
      "React Performance Deep Dive",
      "State Management in 2026",
      "Networking Session",
    ],
    ticketTiers: [
      {
        id: "standard",
        name: "Standard",
        price: 199,
        description: "Full conference access",
      },
      {
        id: "vip",
        name: "VIP",
        price: 399,
        description: "Priority seating and speaker dinner",
      },
    ],
  },
  {
    id: "ai-agents-automation-2026",
    title: "AI Agents & Automation Summit",
    tagline: "From copilots to fully autonomous systems in production",
    description:
      "A deep dive into building, deploying, and operating AI agents that automate real workflows across product, ops, and customer support.",
    location: "New York, NY",
    date: "2026-06-20",
    tags: ["AI Agents", "Automation", "LLMs", "Workflows"],
    agenda: [
      "Designing reliable agentic workflows",
      "When to automate vs. augment humans",
      "Routing, tools, and guardrails in production",
      "Real-world case studies and networking",
    ],
    ticketTiers: [
      {
        id: "builders",
        name: "Builder",
        price: 249,
        description: "Full access for engineers and product builders",
      },
      {
        id: "leaders",
        name: "Leadership",
        price: 449,
        description: "Includes executive roundtables and strategy sessions",
      },
    ],
  },
  {
    id: "infra-scale-automation-2026",
    title: "Scaling Infrastructure & Automation",
    tagline: "Operate resilient systems at planetary scale",
    description:
      "Learn modern patterns for autoscaling, observability, and self-healing infrastructure across Kubernetes, serverless, and multi-cloud environments.",
    location: "London, UK",
    date: "2026-09-03",
    tags: ["Infrastructure", "Scaling", "DevOps", "SRE"],
    agenda: [
      "Keynote: The future of platform engineering",
      "Autoscaling strategies for spiky workloads",
      "Building reliable deployment pipelines",
      "Incident response and game days",
    ],
    ticketTiers: [
      {
        id: "infra-standard",
        name: "Standard",
        price: 299,
        description: "All talks, labs, and recordings",
      },
      {
        id: "infra-team-pack",
        name: "Team Pack (5 seats)",
        price: 1299,
        description: "Discounted access for platform & SRE teams",
      },
    ],
  },
  {
    id: "genai-scale-2026",
    title: "GenAI at Scale",
    tagline: "Ship generative AI products with robust infra and governance",
    description:
      "Best practices for taking generative AI from prototype to production, covering infra, cost controls, evaluation, and alignment.",
    location: "Remote",
    date: "2026-11-15",
    tags: ["GenAI", "Scaling", "MLOps", "Governance"],
    agenda: [
      "Architectures for high-traffic GenAI apps",
      "Caching, routing, and cost optimization",
      "Evaluation, monitoring, and safety guardrails",
      "Panel: Lessons from large-scale deployments",
    ],
    ticketTiers: [
      {
        id: "remote-standard",
        name: "Remote Standard",
        price: 149,
        description: "Live access plus recordings",
      },
      {
        id: "remote-plus",
        name: "Remote Plus",
        price: 279,
        description: "Includes small-group clinics with experts",
      },
    ],
  },
];

