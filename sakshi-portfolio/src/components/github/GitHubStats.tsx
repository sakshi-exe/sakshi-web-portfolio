import { GitBranch, Star, Sparkles } from "lucide-react";
import { ContributionGraph } from "@/src/components/github/ContributionGraph";
import { Languages } from "@/src/components/github/Languages";

const repositories = [
  {
    name: "safarnama",
    description: "AI travel planner for elegant journeys.",
    link: "https://github.com/sakshi-rakhade/safarnama",
  },
  {
    name: "satellite-ai",
    description: "Temporal satellite interpolation research project.",
    link: "https://github.com/sakshi-exe/satellite-temporal-interpolation",
  },
  {
    name: "civicfix",
    description: "Smart civic complaint management experience.",
    link: "https://github.com/sakshi-exe/Civic-Fix",
  },
];

export function GitHubStats() {
  return (
    <section id="github" className="mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <div className="grid gap-8 lg:grid-cols-[0.65fr_0.95fr]">
        <div className="rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.32em] text-[#6b7280]">GitHub</p>
          <h2 className="mt-4 text-3xl font-semibold text-[#111827]">Code, collaboration, and contributions.</h2>
          <p className="mt-4 text-sm leading-7 text-[#4b5563]">
            A curated snapshot of the repositories, languages, and contributions that guide my design and engineering craft.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-[#faf5ff] p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Commits</p>
              <p className="mt-3 text-3xl font-semibold text-[#111827]">1.2k+</p>
            </div>
            <div className="rounded-[28px] bg-[#eff6ff] p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-[#6b7280]">Stars</p>
              <p className="mt-3 text-3xl font-semibold text-[#111827]">240+</p>
            </div>
          </div>
        </div>
        <div className="grid gap-6">
          <div className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#6b7280]">
              <GitBranch size={18} />
              Top Languages
            </div>
            <div className="mt-6">
              <Languages />
            </div>
          </div>
          <div className="rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-[#6b7280]">
              <Sparkles size={18} />
              Contribution Graph
            </div>
            <div className="mt-6 overflow-hidden rounded-[28px] border border-[#e5e7eb] p-4">
              <ContributionGraph />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {repositories.map((repo) => (
          <a
            key={repo.name}
            href={repo.link}
            target="_blank"
            rel="noreferrer"
            className="rounded-[28px] border border-[#f3e8ff] bg-[#faf5ff] p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center gap-3 text-sm font-semibold text-[#111827]">
              <Star size={18} className="text-[#a78bfa]" />
              {repo.name}
            </div>
            <p className="mt-4 text-sm leading-7 text-[#4b5563]">{repo.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
