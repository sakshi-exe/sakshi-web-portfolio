import type { SkillCategory } from "@/src/types/skill";

export const skills: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    description: "Machine Learning, Deep Learning, Neural Networks, Generative AI, and Prompt Engineering.",
    items: ["Machine Learning", "Deep Learning", "Neural Networks", "Generative AI", "Prompt Engineering"],
  },
  {
    category: "Computer Vision & Research",
    description: "Computer Vision, OpenCV, Optical Flow, RAFT, PyTorch, and Remote Sensing.",
    items: ["Computer Vision", "OpenCV", "Optical Flow", "RAFT", "PyTorch", "Remote Sensing"],
  },
  {
    category: "Full Stack Development",
    description: "React, Next.js, Node.js, Express.js, TypeScript, JavaScript, and REST APIs.",
    items: ["React", "Next.js", "Node.js", "Express.js", "TypeScript", "JavaScript", "REST APIs", "Tailwind CSS"],
  },
  {
    category: "Programming Languages",
    items: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Databases & Tools",
    description: "SQL, MySQL, MongoDB, and SQLite.",
    items: ["SQL", "MySQL", "MongoDB", "SQLite", "Git", "GitHub", "VS Code", "Postman", "Docker", "Vercel"],
  },
  {
    category: "Product & UI/UX",
    description: "UI/UX, Figma, Responsive Design, Product Development, and Technical Documentation.",
    items: ["UI/UX", "Figma", "Canva", "Responsive Design", "Product Development", "Technical Documentation"],
  },
  {
    category: "Community & Leadership",
    description: "Community Building, Technical Events, Hackathons, Workshops, Team Management, and Mentoring.",
    items: ["Community Building", "Technical Events", "Hackathons", "Workshops", "Team Management", "Mentoring"],
  },
];
