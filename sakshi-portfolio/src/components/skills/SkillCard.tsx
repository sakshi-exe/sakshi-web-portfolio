"use client";

import { motion } from "framer-motion";

interface SkillCardProps {
  skill: string;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <motion.li
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="skill-chip rounded-full border border-[#e5e7eb] bg-white/90 px-3 py-1.5 text-xs font-medium text-[#4b5563] transition"
    >
      {skill}
    </motion.li>
  );
}
