export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  caption: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "community-night",
    title: "Community Night",
    category: "Events",
    caption: "Tech mentorship evening with student leaders.",
  },
  {
    id: "hackathon-stage",
    title: "Hackathon Stage",
    category: "Hackathons",
    caption: "Coding sprints, strategy sessions, and team demos.",
  },
  {
    id: "certificate-wall",
    title: "Certificate Showcase",
    category: "Certificates",
    caption: "Learning milestones from AI and web training.",
  },
  {
    id: "speaker-session",
    title: "Speaker Session",
    category: "Speaking",
    caption: "Sharing research and product design insights.",
  },
  {
    id: "workshop-circle",
    title: "Workshop Circle",
    category: "Workshops",
    caption: "Hands-on AI sessions with student partners.",
  },
  {
    id: "launch-moment",
    title: "Launch Moment",
    category: "Projects",
    caption: "Final product demo in a curated showcase.",
  },
];
