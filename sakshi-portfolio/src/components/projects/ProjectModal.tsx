"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, GitBranch, X } from "lucide-react";
import type { Project } from "@/src/types/project";
import { Button } from "@/src/components/ui/Button";
import { useAccessibleDialog } from "@/src/hooks/useAccessibleDialog";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useAccessibleDialog({ isOpen: Boolean(project), onClose });

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="project-modal-panel w-full max-w-3xl rounded-[32px] border border-white/10 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Featured project</p>
                <h3 id="project-modal-title" className="mt-3 text-2xl font-semibold text-[#111827] sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                className="project-modal-close rounded-full border border-[var(--border)] bg-[var(--accent-tint)] p-3 text-[var(--text)] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]/40"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_auto] lg:items-start">
              <div className="space-y-5">
                <p className="text-lg leading-8 text-[#4b5563]">{project.description}</p>
                <ul className="space-y-3 text-sm leading-7 text-[#4b5563]">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[var(--primary)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="project-modal-tech space-y-3 rounded-[28px] border border-[var(--border)] bg-[var(--accent-tint)] p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Tech stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs text-[#4b5563] shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="space-y-3 pt-4">
                  <Button href={project.repo} variant="secondary" className="w-full justify-center gap-2">
                    <GitBranch size={16} /> GitHub
                  </Button>
                  {project.demo && !project.demo.includes(".example.com") ? (
                    <Button href={project.demo} variant="primary" className="w-full justify-center gap-2">
                      <ExternalLink size={16} /> Live Demo
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-[#6b7280]">
              <ArrowRight size={18} />
              <p>Explore the project experience across product, AI, and community impact.</p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
