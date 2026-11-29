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
          aria-pressed={active === category}
          data-active={active === category}
          className="project-filter-button"
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
