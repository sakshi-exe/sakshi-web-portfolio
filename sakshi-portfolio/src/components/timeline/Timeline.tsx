import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { TimelineItem } from "@/src/components/timeline/TimelineItem";
import { JourneyCard } from "@/src/components/timeline/JourneyCard";
import { timeline } from "@/src/data/timeline";

export function Timeline() {
  return (
    <section id="journey" className="portfolio-section portfolio-section--journey mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Journey" subtitle="An interactive timeline of growth and ambition" />
      <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <div className="grid gap-6">
          {timeline.slice(0, 4).map((event) => (
            <TimelineItem key={event.year} event={event} />
          ))}
        </div>
        <div className="grid gap-6">
          {timeline.slice(4).map((event) => (
            <JourneyCard key={event.year} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
