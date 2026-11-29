"use client";

import { motion } from "framer-motion";

interface AchievementCardProps {
  title: string;
  detail: string;
}

export function AchievementCard({ title, detail }: AchievementCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="rounded-[28px] border border-[var(--border)] bg-white/90 p-6 shadow-sm"
    >
      <p className="text-lg font-semibold text-[#111827]">{title}</p>
      <p className="mt-3 text-sm leading-7 text-[#4b5563]">{detail}</p>
    </motion.article>
  );
}
