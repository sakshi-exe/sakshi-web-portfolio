"use client";

import { motion } from "framer-motion";

const highlights = ["Tailwind CSS", "AI prototyping", "Data-driven UI", "Polished interactions"];

export function TechStack() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="rounded-[32px] border border-[#f3e8ff] bg-[#faf5ff] p-6 shadow-sm"
    >
      <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Core expertise</p>
      <div className="mt-5 space-y-3">
        {highlights.map((item) => (
          <div key={item} className="rounded-3xl bg-white/90 px-4 py-3 text-sm text-[#4b5563] shadow-sm">
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
