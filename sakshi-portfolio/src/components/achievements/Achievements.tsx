"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { AchievementCard } from "@/src/components/achievements/AchievementCard";
import { Counters } from "@/src/components/achievements/Counters";
import { achievements } from "@/src/data/achievements";

export function Achievements() {
  return (
    <section id="achievements" className="portfolio-section portfolio-section--achievements mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Achievements and milestones" subtitle="A record of impact, awards, and growth" />
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.title} title={achievement.title} detail={achievement.detail} />
          ))}
        </div>
        <Counters />
      </div>
    </section>
  );
}
