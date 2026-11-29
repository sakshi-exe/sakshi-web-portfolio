"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  { label: "Projects", value: 14 },
  { label: "Events", value: 26 },
  { label: "Hackathons", value: 11 },
  { label: "Communities", value: 5 },
  { label: "Technologies", value: 28 },
  { label: "Certificates", value: 18 },
];

export function Stats() {
  return (
    <section className="mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-[32px] bg-[var(--surface)] p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.32em] text-[#6b7280]">Momentum</p>
          <h3 className="mt-4 text-3xl font-semibold text-[#111827]">Numbers that shape my work.</h3>
          <p className="mt-4 text-sm leading-7 text-[#4b5563]">
            Every project, event, and collaboration is an invitation to learn, iterate, and elevate systems with a human-centered design.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="rounded-[28px] border border-[var(--border)] bg-[var(--accent-tint)] p-6"
            >
              <p className="text-4xl font-semibold text-[#111827]">
                <CountUp end={item.value} duration={1.8} />+
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.28em] text-[#6b7280]">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
