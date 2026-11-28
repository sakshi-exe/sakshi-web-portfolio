"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ProjectCard } from "@/src/components/projects/ProjectCard";
import { ProjectFilters } from "@/src/components/projects/ProjectFilters";
import { ProjectModal } from "@/src/components/projects/ProjectModal";
import { projects } from "@/src/data/projects";

const categories = ["All", "AI", "Web", "Systems"];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);

  const filteredProjects = useMemo(
    () => projects.filter((project) => activeCategory === "All" || project.category === activeCategory),
    [activeCategory],
  );

  return (
    <section id="work" className="portfolio-section portfolio-section--projects mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Things I’ve built" subtitle="Projects that balance AI, product, and community" />
      <ProjectFilters categories={categories} active={activeCategory} onSelect={setActiveCategory} />
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
        ))}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
