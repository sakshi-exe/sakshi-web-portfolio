import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ExperienceCard } from "@/src/components/leadership/ExperienceCard";
import { Responsibilities } from "@/src/components/leadership/Responsibilities";
import { leadership } from "@/src/data/leadership";

export function Leadership() {
  return (
    <section id="leadership" className="portfolio-section portfolio-section--leadership mt-16 rounded-[40px] bg-white/90 p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Beyond coding" subtitle="Leadership experience, event design, and community growth" />
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-6">
          {leadership.map((item) => (
            <ExperienceCard
              key={item.role}
              role={item.role}
              organization={item.organization}
              period={item.period}
              description={item.description}
              tags={item.tags}
            />
          ))}
        </div>
        <Responsibilities />
      </div>
    </section>
  );
}
