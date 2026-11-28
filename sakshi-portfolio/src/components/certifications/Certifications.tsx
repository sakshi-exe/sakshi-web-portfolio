"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { CertificateCard } from "@/src/components/certifications/CertificateCard";
import { certifications } from "@/src/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="portfolio-section portfolio-section--credentials mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Certifications" subtitle="Credible credentials and learning achievements" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {certifications.map((item) => (
          <CertificateCard key={item.title} title={item.title} issuer={item.issuer} year={item.year} category={item.category} />
        ))}
      </div>
    </section>
  );
}
