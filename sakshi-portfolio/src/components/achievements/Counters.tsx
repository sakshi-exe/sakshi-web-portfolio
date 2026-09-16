"use client";

import { MotionConfig, motion } from "framer-motion";

const badges = [
  { label: "Impact", value: "Community-led projects" },
  { label: "Recognition", value: "Campus and research awards" },
  { label: "Growth", value: "Team mentorship and workshops" },
];

export function Counters() {
  return (
    <MotionConfig transition={{ duration: 0.65, ease: "easeOut" }}>
      <div className="grid gap-4 sm:grid-cols-3">
        {badges.map((item) => (
          <motion.div
            key={item.label}
            whileInView={{ y: 0, opacity: 1 }}
            initial={{ y: 16, opacity: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="rounded-[32px] bg-[var(--surface)] p-6 text-sm text-[#4b5563]"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#6b7280]">{item.label}</p>
            <p className="mt-4 text-base font-semibold text-[#111827]">{item.value}</p>
          </motion.div>
        ))}
      </div>
    </MotionConfig>
  );
}
