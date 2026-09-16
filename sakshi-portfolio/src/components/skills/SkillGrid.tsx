import type { SkillCategory } from "@/src/types/skill";
import { SkillCard } from "@/src/components/skills/SkillCard";

interface SkillGridProps {
  category: SkillCategory;
}

export function SkillGrid({ category }: SkillGridProps) {
  return (
    <div className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-[#111827]">{category.category}</h3>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {category.items.map((skill) => (
          <SkillCard key={skill} skill={skill} />
        ))}
      </ul>
    </div>
  );
}
