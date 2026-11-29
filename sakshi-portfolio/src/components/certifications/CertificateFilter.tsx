"use client";

import { useMemo, useState } from "react";
import { certifications } from "@/src/data/certifications";

const categories = ["All", "AI", "Web", "Cloud", "Leadership", "Design"];

export function CertificateFilter() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => certifications.filter((item) => active === "All" || item.category === active),
    [active],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            data-active={active === category}
            className="certificate-filter-button rounded-full border px-4 py-2 text-sm transition"
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.title}
            className="rounded-[32px] border border-[var(--border)] bg-white/95 p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-[#111827]">{item.title}</h3>
              <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[var(--primary)]">
                {item.year}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-[#4b5563]">{item.issuer}</p>
            <div className="mt-4 inline-flex rounded-full bg-[var(--accent-tint)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#6b7280]">
              {item.category}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
