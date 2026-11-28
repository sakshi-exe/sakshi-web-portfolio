"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SkillGrid } from "@/src/components/skills/SkillGrid";
import { TechStack } from "@/src/components/skills/TechStack";
import { skills } from "@/src/data/skills";

export function Skills() {
  return (
    <section id="skills" className="portfolio-section portfolio-section--expertise mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="What I know" subtitle="Core tools, languages, and systems" />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-6">
          {skills.map((category) => (
            <SkillGrid key={category.category} category={category} />
          ))}
        </div>
        <TechStack />
      </div>
    </section>
  );
}
