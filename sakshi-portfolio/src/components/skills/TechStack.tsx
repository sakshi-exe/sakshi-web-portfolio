"use client";

import { motion } from "framer-motion";

const highlights = [
  {
    title: "AI & Machine Learning",
    description: "Machine Learning, Deep Learning, Neural Networks, Generative AI, and Prompt Engineering.",
  },
  {
    title: "Computer Vision & Research",
    description: "Computer Vision, OpenCV, Optical Flow, RAFT, PyTorch, and Remote Sensing.",
  },
  {
    title: "Full Stack Development",
    description: "React, Next.js, Node.js, Express.js, TypeScript, JavaScript, and REST APIs.",
  },
  {
    title: "Data & Databases",
    description: "SQL, MySQL, MongoDB, and SQLite.",
  },
  {
    title: "Product & UI/UX",
    description: "UI/UX, Figma, Responsive Design, Product Development, and Technical Documentation.",
  },
  {
    title: "Community & Technical Leadership",
    description: "Community Building, Technical Events, Hackathons, Workshops, Team Management, and Mentoring.",
  },
];

export function TechStack() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="rounded-[32px] border border-[var(--border)] bg-[var(--accent-tint)] p-6 shadow-sm"
    >
      <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Core expertise</p>
      <div className="mt-5 space-y-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-3xl bg-white/90 px-4 py-3 text-sm text-[#4b5563] shadow-sm">
            {item.title}: {item.description}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
