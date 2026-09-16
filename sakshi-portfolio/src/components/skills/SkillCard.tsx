"use client";

import { motion } from "framer-motion";

interface SkillCardProps {
  skill: string;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <motion.li
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-[#e5e7eb] bg-white/90 px-5 py-4 text-sm text-[#4b5563] shadow-sm transition"
    >
      {skill}
    </motion.li>
  );
}
