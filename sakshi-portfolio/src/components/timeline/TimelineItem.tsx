"use client";

import { motion } from "framer-motion";
import type { TimelineEvent } from "@/src/types/timeline";

export function TimelineItem({ event }: { event: TimelineEvent }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
      className="group rounded-[32px] border border-[var(--border)] bg-white/95 p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">{event.year}</p>
          <h4 className="mt-2 text-xl font-semibold text-[#111827]">{event.title}</h4>
        </div>
      </div>
      <ul className="mt-5 space-y-2 text-sm leading-7 text-[#4b5563]">
        {event.details.map((detail) => (
          <li key={detail}>• {detail}</li>
        ))}
      </ul>
    </motion.article>
  );
}
