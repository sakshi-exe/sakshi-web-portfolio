"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "Sakshi brings a rare combination of AI curiosity and thoughtful product craft. Her work is polished, user-focused, and built with strong community purpose.",
    author: "Priya B., Event Lead",
  },
  {
    quote:
      "Her leadership style makes learning feel inviting. Sakshi designs workshops and projects that help people feel confident exploring new technical areas.",
    author: "Aarav S., Workshop Partner",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="portfolio-section portfolio-section--testimonials mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Testimonials" subtitle="What collaborators say" />
      <div className="grid gap-6 lg:grid-cols-2">
        {testimonials.map((item) => (
          <motion.article
            key={item.author}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-sm"
          >
            <p className="text-lg leading-8 text-[#4b5563]">“{item.quote}”</p>
            <p className="mt-6 text-sm font-semibold text-[#111827]">{item.author}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
