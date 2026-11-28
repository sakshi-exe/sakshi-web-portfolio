"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { currentWork } from "@/src/data/currentWork";

export function CurrentWork() {
  return (
    <section id="current-work" className="portfolio-section portfolio-section--current mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Currently working on" subtitle="Live projects and active research" />
      <div className="current-work-feature">
        <div className="current-work-image">
          <Image
            src="/images/editorial/research-studio.jpg"
            alt="Open plan collaborative workspace with glass meeting rooms"
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
          <span>Ideas take shape together</span>
        </div>
        <div className="current-work-note">
          <p className="eyebrow">A practice in progress</p>
          <h3>Research, product, and people — in the same frame.</h3>
          <p>Three active threads, each driven by curiosity and a desire to make technology more useful.</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {currentWork.map((item) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] border border-[#f3e8ff] bg-[var(--surface)] p-6 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-[#111827]">{item.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#4b5563]">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
