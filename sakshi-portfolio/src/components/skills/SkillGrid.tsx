import { motion } from "framer-motion";
import type { SkillCategory } from "@/src/types/skill";
import { SkillCard } from "@/src/components/skills/SkillCard";

interface SkillGridProps {
  category: SkillCategory;
}

export function SkillGrid({ category }: SkillGridProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 12, scale: 0.98 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.42 } },
      }}
      className="skill-category rounded-[24px] border border-white/80 bg-white/90 p-5 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-[#111827]">{category.category}</h3>
      {category.description ? (
        <p className="mt-2 text-sm leading-6 text-[#6b7280]">{category.description}</p>
      ) : null}
      <ul className="mt-4 flex flex-wrap gap-2">
        {category.items.map((skill) => (
          <SkillCard key={skill} skill={skill} />
        ))}
      </ul>
    </motion.article>
  );
}
