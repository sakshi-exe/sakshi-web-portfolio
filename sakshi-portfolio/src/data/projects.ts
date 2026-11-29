
import type { Project } from "@/src/types/project";

export const projects: Project[] = [
  {
    id: "safarnama",
    title: "Safarnama",
    summary: "AI-guided travel planning that blends dreams with logistics.",
    description:
      "Safarnama is an intelligent travel planner that curates personalized journeys with weather-aware routes, cultural highlights, and local recommendations.",
    highlights: [
      "AI itinerary synthesis from travel preferences.",
      "Responsive design with immersive destination previews.",
      "Smart route suggestions that adapt to comfort and discovery.",
    ],
    tags: ["AI", "Next.js", "Tailwind", "Figma"],
    repo: "https://github.com/sakshi-exe/Safarnamasafarnama",
    demo: "https://safarnama.example.com",
    category: "AI",
    accent: "from-[var(--primary)]/80 via-[var(--accent-soft)]/80 to-[var(--accent-dark)]/80",
  },
  {
    id: "signalless",
    title: "SignalLess",
    summary:
      "Offline-first communication beyond traditional network infrastructure.",
    description:
      "SignalLess explores a decentralized peer-to-peer communication system where nearby devices can discover, relay, store, and forward messages without depending on traditional cellular or internet connectivity.",
    highlights: [
      "Explores offline P2P communication through nearby devices.",
      "Multi-hop relay and store-and-forward architecture for intermittent networks.",
      "Research-driven approach to routing, security, device discovery, and emergency communication.",
    ],
    tags: ["P2P", "Networking", "Cybersecurity", "Research"],
    repo: "https://github.com/sakshi-exe/SignalLess",
    demo: "https://signalless.example.com",
    category: "Research",
    accent: "from-[var(--accent-dark)]/80 via-[var(--primary)]/80 to-[var(--accent-soft)]/80",
  },
  {
    id: "satellite-ai",
    title: "Satellite Temporal Interpolation",
    summary: "ISRO challenge entry synthesizing time-aware satellite observations.",
    description:
      "This research-driven project models temporal changes across remote sensing imagery to improve environmental monitoring and early warning analysis.",
    highlights: [
      "Temporal interpolation for satellite data sequencing.",
      "PyTorch pipelines and advanced vision models.",
      "Collaborative research with an emphasis on service design.",
    ],
    tags: ["PyTorch", "Computer Vision", "Research", "Python"],
    repo: "https://github.com/sakshi-exe/satellite-temporal-interpolation",
    demo: "https://satellite-ai.example.com",
    category: "AI",
    accent: "from-[var(--accent-soft)]/80 via-[var(--accent-dark)]/80 to-[var(--primary)]/80",
  },
  {
    id: "civicfix",
    title: "CivicFix",
    summary: "A smart complaint management platform for thoughtful governance.",
    description:
      "CivicFix connects citizens, administrators, and analytics through a sleek interface that makes public service requests easier to track and resolve.",
    highlights: [
      "Real-time status tracking for civic issues.",
      "Smart categories, location-aware reporting, and moderation tools.",
      "Designed for fast adoption by communities and organizers.",
    ],
    tags: ["Next.js", "Express", "MongoDB", "UX"],
    repo: "https://github.com/sakshi-exe/Civic-Fix",
    demo: "https://civicfix.example.com",
    category: "Web",
    accent: "from-[var(--accent-soft)]/80 via-[var(--primary)]/80 to-[var(--accent-dark)]/80",
  },
];

