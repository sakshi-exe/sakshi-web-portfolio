"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

const storyCards = [
  {
    title: "AI & ML Student",
    description:
      "Exploring intelligent systems, research, and practical applications that create real-world impact.",
  },
  {
    title: "Full Stack Developer",
    description:
      "Building polished, accessible products with thoughtful frontend and backend execution.",
  },
  {
    title: "Community Leader",
    description:
      "Leading student initiatives, mentoring peers, and shaping inclusive technical communities.",
  },
  {
    title: "Technical Event Manager",
    description:
      "Organizing hackathons, workshops, and collaborative events that strengthen learning ecosystems.",
  },
];

export function About() {
  return (
    <section
      id="my-story"
      className="portfolio-section portfolio-section--story mt-24 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12"
    >
      <SectionHeading
        title="My story in motion"
        subtitle="AIML, leadership, and thoughtful product making"
      />

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.8fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft"
        >
          {/* Profile */}
          <div className="flex items-center gap-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-soft">
              <Image
                src="/images/profile/Sakshi.png"
                alt="Sakshi Rakhade"
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>

            <div>
              <p className="font-medium uppercase tracking-[0.28em] text-[#6b7280]">
                Story
              </p>
              <p className="mt-1 text-sm text-[#9ca3af]">
                AI/ML • Research • Leadership
              </p>
            </div>
          </div>

          {/* Main Story */}
          <h3 className="text-3xl font-semibold text-[#111827]">
            I wrote my first line of Python code in 2020, and since then I’ve
            grown into a multidisciplinary builder.
          </h3>

          <p className="leading-8 text-[#4b5563]">
            I’m an AI & ML student, full stack developer, researcher, and
            community leader focused on building meaningful products, leading
            technical initiatives, and creating opportunities for others
            through hackathons, workshops, and open collaboration.
          </p>

          {/* Story Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {storyCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[28px] border border-[var(--border)] bg-[var(--accent-tint)] p-5 shadow-sm"
              >
                <h4 className="text-lg font-semibold text-[#111827]">
                  {card.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-[#6b7280]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-[32px] border border-[var(--border)] bg-gradient-to-br from-[var(--accent-tint)] to-[var(--primary-soft)] p-8 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.32em] text-[#6b7280]">
              Perspective
            </p>

            <p className="mt-4 text-lg leading-8 text-[#4b5563]">
              I build with curiosity for AI and research, empathy for the
              people around me, and the discipline to turn complex ideas into
              thoughtful, practical solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft"
          >
            <p className="text-sm uppercase tracking-[0.32em] text-[#6b7280]">
              Featured focus
            </p>

            <ul className="mt-5 space-y-4 text-sm leading-7 text-[#4b5563]">
              <li>
                • AI & ML grounded in research, experimentation, and problem
                solving.
              </li>

              <li>
                • Community-led initiatives shaped around mentorship and
                growth.
              </li>

              <li>
                • Full stack products with thoughtful user experience and
                strong execution.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}