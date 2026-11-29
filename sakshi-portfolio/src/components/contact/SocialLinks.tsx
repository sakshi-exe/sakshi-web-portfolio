import { Camera, GitBranch, Link } from "lucide-react";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sakshi-rakhade-9081a332a/", icon: Link },
  { label: "GitHub", href: "https://github.com/sakshi-exe", icon: GitBranch },
  { label: "Instagram", href: "https://www.instagram.com/ll.sakshiii.ll/", icon: Camera },
];

export function SocialLinks() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="social-link flex items-center gap-3 rounded-[28px] border border-[var(--border)] bg-[var(--glass)] px-5 py-4 text-sm font-medium text-[var(--text)] transition hover:border-[var(--primary)] hover:bg-white"
          >
            <Icon size={18} className="text-[var(--primary)]" />
            {link.label}
          </a>
        );
      })}
    </div>
  );
}
