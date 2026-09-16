"use client";

import { motion } from "framer-motion";
import type { TimelineEvent } from "@/src/types/timeline";

export function JourneyCard({ event }: { event: TimelineEvent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="rounded-[32px] border border-white/80 bg-[var(--surface)] p-6 shadow-sm"
    >
      <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">{event.year}</p>
      <h4 className="mt-3 text-2xl font-semibold text-[#111827]">{event.title}</h4>
      <div className="mt-4 space-y-2 text-sm leading-7 text-[#4b5563]">
        {event.details.map((detail) => (
          <p key={detail}>{detail}</p>
        ))}
      </div>
    </motion.div>
  );
}
