"use client";

import { motion } from "framer-motion";

interface ExperienceCardProps {
  role: string;
  organization: string;
  period: string;
  description: string;
  tags: string[];
}

export function ExperienceCard({ role, organization, period, description, tags }: ExperienceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-[#111827]">{role}</p>
          <p className="text-sm text-[#6b7280]">{organization}</p>
        </div>
        <span className="rounded-full bg-[#f8f5f2] px-3 py-1 text-xs uppercase tracking-[0.24em] text-[#6b7280]">
          {period}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[#4b5563]">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs text-[var(--primary)]">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
