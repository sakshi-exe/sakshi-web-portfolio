"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";

const testimonials = [
  {
    quote:
      "It has been a pleasure working with you. Your creativity, dedication, and professionalism have been truly appreciated. Thank you for creating opportunities for everyone to grow. Wishing you continued success and all the very best for your future endeavours!",
    author: "Prathmesh, Partnership and Outreach Lead, INNOVANTA",
  },
  {
    quote:
      "It’s been a great experience working with you. Your creativity, dedication, and professionalism truly stand out. Wishing you all the best for your future!",
    author: "Tushar, Founder, MINDMADE",
  },
  {
    quote:
      "Working with Sakshi has been a genuinely wonderful experience. As the founder of Innovanta, she brings not only strong leadership but also a warm, approachable, and considerate attitude to the team. She values everyone's ideas and perspectives, makes people feel heard and appreciated, and truly believes in the power of teamwork and collaboration. What I admire most is the way she creates a positive and welcoming environment where everyone feels encouraged to contribute, learn, and grow together. It has been a pleasure working with someone who leads with both vision and empathy.",
    author: "Samiksha Thakre, Team Member, Innovanta",
  },
  {
    quote:
      "I really enjoy working with you! It's a great experience, and I get to learn so much along the way. You're always kind, helpful and easy to approach, which makes working together even better. Looking forward to learning and working together more!",
    author: "Sharwari Nimkar, Event and Community Lead at Innovanta",
  },
   {
    quote:
      "I genuinely appreciate your vision, dedication, and the passion you bring towards building Innovanta. Being a part of this journey as a Media Associate has been a great learning experience, giving us opportunities to explore, create, and grow. Your enthusiasm motivates us to push our limits and contribute beyond our roles. Keep inspiring us to dream bigger and build something meaningful. Looking forward to being a part of everything Innovanta becomes!",
    author: "SamJuna, Media and Video Associate at Innovanta",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="portfolio-section portfolio-section--testimonials mt-16 rounded-[40px] bg-[var(--surface)] p-8 shadow-soft sm:p-10 lg:p-12">
      <SectionHeading title="Testimonials" subtitle="What collaborators say" />
      <div className="testimonials-marquee" role="region" aria-label="Testimonials" aria-roledescription="carousel">
        <div className="testimonials-track">
          {[0, 1].map((copy) => (
            <div className="testimonials-group" key={copy} aria-hidden={copy === 1}>
              {testimonials.map((item) => (
                <article
                  key={`${copy}-${item.author}`}
                  className="testimonial-card rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-sm"
                >
                  <p className="text-sm leading-7 text-[#4b5563]">{item.quote}</p>
                  <p className="mt-6 text-sm font-semibold text-[#111827]">{item.author}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
