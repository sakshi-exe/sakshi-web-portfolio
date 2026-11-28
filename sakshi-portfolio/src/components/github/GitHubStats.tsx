import { ArrowUpRight, GitBranch } from "lucide-react";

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
    <section id="github" className="portfolio-section portfolio-section--github mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <div className="github-intro">
        <p className="eyebrow"><GitBranch size={16} aria-hidden="true" /> Open source / GitHub</p>
        <h2>Work in progress,<br /><span>out in the open.</span></h2>
        <p>A few repositories at the intersection of AI, research, and useful technology.</p>
        <a href="https://github.com/sakshi-exe" target="_blank" rel="noreferrer">
          Visit my GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="github-repositories">
        {repositories.map((repo) => (
          <a
            key={repo.name}
            href={repo.link}
            target="_blank"
            rel="noreferrer"
            className="github-repository"
          >
            <span className="github-repository-icon"><GitBranch size={17} aria-hidden="true" /></span>
            <span className="github-repository-copy">
              <span>{repo.name}</span>
              <span>{repo.description}</span>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
