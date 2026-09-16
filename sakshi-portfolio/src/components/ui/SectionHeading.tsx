"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
      className="mb-10 max-w-3xl"
    >
      <p className="mb-4 text-sm uppercase tracking-[0.32em] text-[#6b7280]">{subtitle}</p>
      <h2 className="section-heading text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
        {title}
      </h2>
    </motion.div>
  );
}
