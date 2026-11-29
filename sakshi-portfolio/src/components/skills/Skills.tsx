"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SkillGrid } from "@/src/components/skills/SkillGrid";
import { skills } from "@/src/data/skills";

const skillGridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

export function Skills() {
  return (
    <section id="skills" className="portfolio-section portfolio-section--expertise mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="What I know" subtitle="Core tools, languages, and systems" />
      <motion.div
        className="skills-grid"
        variants={skillGridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        {skills.map((category) => (
          <SkillGrid key={category.category} category={category} />
        ))}
      </motion.div>
    </section>
  );
}
