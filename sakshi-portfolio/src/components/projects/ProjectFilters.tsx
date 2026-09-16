"use client";

interface ProjectFiltersProps {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export function ProjectFilters({ categories, active, onSelect }: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`rounded-full border px-5 py-2 text-sm transition ${
            active === category
              ? "border-[#a78bfa] bg-[#f5f3ff] text-[#5b21b6]"
              : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8f5f2]"
          }`}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
