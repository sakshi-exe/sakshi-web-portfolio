"use client";

import { motion } from "framer-motion";
import type { Project } from "@/src/types/project";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: "spring", stiffness: 150, damping: 20 },
        },
      }}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="project-card group cursor-pointer overflow-hidden rounded-[32px] border border-white/80 bg-white/90 shadow-soft"
      onClick={() => onSelect(project)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-haspopup="dialog"
      aria-label={`View ${project.title} project details`}
    >
      <div className={`project-art aspect-[4/3] bg-gradient-to-br ${project.accent} p-6`} data-project={project.id}>
        <div className="flex h-full flex-col justify-between rounded-[28px] bg-white/10 p-5 text-white backdrop-blur-xl">
          <span className="self-start rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/85">
            {project.category}
          </span>
          <div className="space-y-3">
            <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            <p className="text-sm leading-6 text-white/90">{project.summary}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full bg-[#f8f5f2] px-3 py-1 text-xs font-medium text-[#6b7280]">
              {tag}
            </span>
          ))}
        </div>
        <p className="text-sm leading-7 text-[#4b5563]">Click to explore details, design approach, and launch context.</p>
      </div>
    </motion.article>
  );
}
