"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { currentWork } from "@/src/data/currentWork";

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

export function CurrentWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="current-work" className="portfolio-section portfolio-section--current mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Currently working on" subtitle="Live projects and active research" />
      <div className="current-work-feature">
        <motion.div
          className="current-work-image"
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? { opacity: 1 } : "visible"}
          variants={reduceMotion ? undefined : revealVariants}
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div className="current-work-image-reveal" variants={reduceMotion ? undefined : revealMaskVariants}>
            <Image
              src="/images/editorial/research-studio.jpg"
              alt="Open plan collaborative workspace with glass meeting rooms"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <span>Ideas take shape together</span>
          </motion.div>
        </motion.div>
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
            className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-[#111827]">{item.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#4b5563]">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
