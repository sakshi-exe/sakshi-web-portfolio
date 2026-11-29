"use client";

import { motion } from "framer-motion";

const highlights = [
  "Leading technical communities and building long-term student initiatives.",
  "Organizing hackathons, workshops, and community-driven events.",
  "Mentoring students, building partnerships, and driving community growth.",
];

export function Responsibilities() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75 }}
      className="rounded-[32px] border border-[var(--border)] bg-[var(--accent-tint)] p-8 shadow-sm"
    >
      <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Beyond coding</p>
      <h3 className="mt-3 text-2xl font-semibold text-[#111827]">Leadership, design, and impact work.</h3>
      <div className="mt-5 space-y-3 text-sm leading-7 text-[#4b5563]">
        {highlights.map((item) => (
          <p key={item}>• {item}</p>
        ))}
      </div>
    </motion.div>
  );
}
