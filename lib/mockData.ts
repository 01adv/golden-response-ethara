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
];

