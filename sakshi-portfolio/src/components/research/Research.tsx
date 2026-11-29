"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { researchCards } from "@/src/data/research";

const revealVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const revealMaskVariants: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Research() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="research" className="portfolio-section portfolio-section--research mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Research" subtitle="Current focus areas and future directions" />
      <div className="research-feature">
        <motion.div
          className="research-feature-image"
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? { opacity: 1 } : "visible"}
          variants={reduceMotion ? undefined : revealVariants}
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div className="research-feature-image-reveal" variants={reduceMotion ? undefined : revealMaskVariants}>
            <Image
              src="/images/editorial/satellite-earth.jpg"
              alt="Satellite view of Earth at night from orbit"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
            />
            <span className="research-image-label">Remote sensing / 01</span>
          </motion.div>
        </motion.div>
        <div className="research-feature-copy">
          <p className="eyebrow">Looking at the bigger picture</p>
          <h3>Signals, systems, and the world they serve.</h3>
          <p>Research is a way to ask better questions, test ideas carefully, and make complex systems more useful to people.</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {researchCards.map((item) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold text-[#111827]">{item.title}</h3>
              <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs uppercase tracking-[0.3em] text-[var(--primary)]">
                {item.status}
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#4b5563]">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
