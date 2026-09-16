import type { SkillCategory } from "@/src/types/skill";

export const skills: SkillCategory[] = [
  {
    category: "Programming",
    items: ["Python", "C", "C++", "Java", "JavaScript", "SQL"],
  },
  {
    category: "AI & ML",
    items: ["Machine Learning", "Deep Learning", "Computer Vision", "OpenCV", "PyTorch", "Optical Flow", "Prompt Engineering"],
  },
  {
    category: "Full Stack",
    items: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "SQLite", "Tailwind CSS"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Canva", "Docker"],
  },
];
